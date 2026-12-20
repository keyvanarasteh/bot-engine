import { describe, expect, it, vi } from "vitest";
import { BotApi, MemorySessionStore, MemoryUserStore, MemoryRateLimiter, handleMessage } from "@tgstack/bot-core";
import { fakeFetch, msg, sentTexts, TEST_USER, type ApiCall } from "@tgstack/bot-core/testing";
import {
  defineModule, createBot, engineContext, useBot, currentBot,
  MemoryTaskQueue, enqueue, MAX_DELAY_SECONDS, runTask, runBatch,
  runSchedules, ENGINE_CRON, createBroadcastTask, createCleanupTask,
  botCommandSpecs, setupBotCommands,
} from "../src/index";
import type { Bot, BotContext, TaskMessage } from "../src/index";

// ---------------------------------------------------------------------------
// helpers — the shared kit lives in `@tgstack/bot-core/testing`

const stubTelegramFetch = (onCall?: (method: string, params: any) => { ok?: boolean; result?: unknown } | void): { calls: ApiCall[] } => {
  const fake = fakeFetch(onCall);
  vi.stubGlobal("fetch", vi.fn(fake.fetch));
  return { calls: fake.calls };
};

interface ServicesOverrides {
  queue?: MemoryTaskQueue;
}

function makeServices(over: ServicesOverrides = {}) {
  const queue = over.queue ?? new MemoryTaskQueue();
  return {
    api: new BotApi("111:TEST-NOT-A-REAL-TOKEN"),
    sessions: new MemorySessionStore(),
    limiter: new MemoryRateLimiter(),
    users: new MemoryUserStore(),
    queue,
    adminUserIds: ["2"],
    waitUntilCalls: [] as Promise<unknown>[],
    asEngine() {
      return {
        api: this.api,
        sessions: this.sessions,
        limiter: this.limiter,
        users: this.users,
        queue: this.queue,
        adminUserIds: this.adminUserIds,
      };
    },
  };
}

const dummyModule = (name: string) => defineModule({ name, register() {} });

const taskContext = (bot: Bot, services: ReturnType<typeof makeServices>): BotContext =>
  engineContext(bot, { ...services.asEngine(), queue: services.queue });

// ---------------------------------------------------------------------------
// createBot validation

describe("createBot validation", () => {
  it("rejects bad and duplicate module, command and task names", () => {
    expect(() => createBot([dummyModule("BadName")])).toThrow(/kebab-case/);
    expect(() => createBot([dummyModule("x")])).toThrow(/kebab-case/);
    expect(() => createBot([dummyModule("alpha"), dummyModule("alpha")])).toThrow(/listed twice/);
    expect(() =>
      createBot([defineModule({ name: "bad-cmd", commands: [{ command: "Bad-Cmd", description: { en: "a" } }] })]),
    ).toThrow(/command "Bad-Cmd"/);
    expect(() =>
      createBot([
        defineModule({ name: "m-one", commands: [{ command: "ping", description: { en: "a" } }] }),
        defineModule({ name: "m-two", commands: [{ command: "ping", description: { en: "b" } }] }),
      ]),
    ).toThrow(/command "ping"/);
    expect(() =>
      createBot([
        defineModule({ name: "t-one", tasks: { job: async () => {} } }),
        defineModule({ name: "t-two", tasks: { job: async () => {} } }),
      ]),
    ).toThrow(/task "job"/);
    expect(() => createBot([defineModule({ name: "bad-task", tasks: { "not-an-id": async () => {} } })])).toThrow(/task name/);
    expect(() => createBot([defineModule({ name: "bad-route", routes: [{ method: "GET", path: "no-slash", handler: () => new Response("x") }] })])).toThrow(/must start with/);
  });

  it("assembles commands, tasks, schedules, routes, locales and the descriptor", () => {
    const bot = createBot([
      defineModule({
        name: "mod-a",
        commands: [{ command: "ping", description: { en: "Ping", tr: "Pong" } }],
        locales: { tr: { hi: "selam" }, en: { hi: "hello" } },
        tasks: { sweep: async () => {} },
        schedules: { "*/5 * * * *": async () => {} },
        routes: [{ method: "GET", path: "/status", handler: () => new Response("ok") }],
        privacy: { en: "Stores nothing." },
        register(r) { r.onCommand("ping", (c) => c.reply("pong")); },
      }),
    ]);
    expect(bot.commands).toEqual([{ command: "ping", description: { en: "Ping", tr: "Pong" } }]);
    expect(bot.tasks.get("sweep")).toBeTypeOf("function");
    expect(bot.schedules.get("*/5 * * * *")).toHaveLength(1);
    expect(bot.routes).toEqual([expect.objectContaining({ module: "mod-a", path: "/status" })]);
    expect(bot.locales.t("tr", "hi")).toBe("selam");
    expect(bot.descriptor.commands).toHaveLength(1);
    expect(bot.descriptor.modules).toEqual([{ name: "mod-a", privacy: { en: "Stores nothing." } }]);
  });

  it("two modules' schedules on the same cron fan out into one list; locales merge without clobber", () => {
    const bot = createBot([
      defineModule({ name: "c1", locales: { en: { a: "1", shared: "first" } }, schedules: { "0 3 * * *": async () => {} } }),
      defineModule({ name: "c2", locales: { en: { b: "2", shared: "second" } }, schedules: { "0 3 * * *": async () => {} } }),
    ]);
    expect(bot.schedules.get("0 3 * * *")).toHaveLength(2);
    expect(bot.locales.t("en", "shared")).toBe("second"); // later module wins, like extend() promises
  });
});

// ---------------------------------------------------------------------------
// context

describe("engineContext / useBot", () => {
  it("wires botInfo + enqueue onto the core and currentBot throws before useBot", async () => {
    const services = makeServices();
    const bot = createBot([dummyModule("alpha")]);
    const c = engineContext(bot, services.asEngine());
    expect(c.botInfo?.commands).toEqual([]);
    expect(c.bot).toBe(bot);
    expect(engineContext(bot, { ...services.asEngine(), queue: undefined }).enqueue).toBeUndefined();

    const withQueue = engineContext(bot, { ...services.asEngine(), queue: services.queue });
    await withQueue.enqueue!("job", { a: 1 }, { delaySec: 5 });
    expect(services.queue.sent).toEqual([{ body: { name: "job", input: { a: 1 }, enqueuedAt: expect.any(Number) }, delaySeconds: 5 }]);

    expect(() => currentBot()).toThrow(/No bot/);
    useBot(bot);
    expect(currentBot()).toBe(bot);
  });
});

// ---------------------------------------------------------------------------
// queue + runner

describe("queue + runner", () => {
  it("enqueue caps the delay at MAX_DELAY_SECONDS", async () => {
    const q = new MemoryTaskQueue();
    await enqueue(q, "slow", {}, { delaySec: 999_999_999 });
    expect(q.sent[0]!.delaySeconds).toBe(MAX_DELAY_SECONDS);
    await enqueue(q, "now", {}, { delaySec: -5 });
    expect(q.sent[1]!.delaySeconds).toBe(0);
  });

  it("runBatch acks every message, even unknown tasks and throwing tasks", async () => {
    const services = makeServices();
    const bot = createBot([
      defineModule({ name: "tasks-mod", tasks: { boom: async () => { throw new Error("kaboom"); }, ok: async () => {} } }),
    ]);
    const acks: string[] = [];
    const mk = (name: string, input: unknown): TaskMessage => ({ name, input, enqueuedAt: 0 });
    await runBatch(bot, services.asEngine(), {
      messages: [
        { body: mk("ok", {}), attempts: 1, ack: () => acks.push("ok"), retry: () => {} },
        { body: mk("nonexistent-task", {}), attempts: 1, ack: () => acks.push("unknown"), retry: () => {} },
        { body: mk("boom", {}), attempts: 1, ack: () => acks.push("boom"), retry: () => {} },
      ],
    });
    expect(acks).toEqual(["ok", "unknown", "boom"]);
  });

  it("a task sees its meta and the shared services", async () => {
    const services = makeServices();
    const users = services.users as MemoryUserStore;
    await users.upsert(TEST_USER as never);
    let seen: unknown = null;
    const bot = createBot([
      defineModule({
        name: "meta-mod",
        tasks: {
          who: async (_input, c) => {
            seen = { name: c.task.name, attempts: c.task.attempts, userId: c.users ? (await Promise.resolve(c.users.upsert?.(TEST_USER as never)))?.id : null };
          },
        },
      }),
    ]);
    await runTask(bot, services.asEngine(), { name: "who", input: {}, enqueuedAt: 1 }, 3);
    expect(seen).toEqual({ name: "who", attempts: 3, userId: 7 });
  });

  it("MemoryTaskQueue.drain delivers only due messages", async () => {
    const q = new MemoryTaskQueue();
    await enqueue(q, "later", {}, { delaySec: 600 });
    await enqueue(q, "now", {});
    const ran: string[] = [];
    await q.drain(async (m) => { ran.push(m.name); }, Math.floor(Date.now() / 1000));
    expect(ran).toEqual(["now"]);
  });
});

// ---------------------------------------------------------------------------
// schedules

describe("runSchedules", () => {
  it("fans out to every module job on the cron and survives one failing job", async () => {
    let secondRan = false;
    const services = makeServices();
    const bot = createBot([
      defineModule({ name: "cron-a", schedules: { "*/5 * * * *": async () => { throw new Error("boom"); } } }),
      defineModule({ name: "cron-b", schedules: { "*/5 * * * *": async () => { secondRan = true; } } }),
    ]);
    await runSchedules(bot, services.asEngine(), { cron: "*/5 * * * *" });
    expect(secondRan).toBe(true);
  });

  it("the engine cron enqueues cleanup only when some module registered the task", async () => {
    const withCleanup = makeServices();
    const bot1 = createBot([defineModule({ name: "mm", tasks: { cleanup: async () => {} } })]);
    await runSchedules(bot1, withCleanup.asEngine(), { cron: ENGINE_CRON });
    expect(withCleanup.queue.sent.map((s) => s.body.name)).toEqual(["cleanup"]);

    const without = makeServices();
    const bot2 = createBot([dummyModule("m2")]);
    await runSchedules(bot2, without.asEngine(), { cron: ENGINE_CRON });
    expect(without.queue.sent).toEqual([]);
  });

  it("warns (and does nothing) when no job matches the cron", async () => {
    const services = makeServices();
    const bot = createBot([dummyModule("mm")]);
    await expect(runSchedules(bot, services.asEngine(), { cron: "0 0 31 2 *" })).resolves.toBeUndefined();
  });
});

// ---------------------------------------------------------------------------
// broadcast + cleanup tasks

describe("broadcast task", () => {
  const TEXT = "hello everyone";

  function memorySource(rows: { id: number; chatId: number }[]) {
    return {
      async next(afterId: number, limit: number) {
        return rows.filter((r) => r.id > afterId).slice(0, limit);
      },
    };
  }

  it("sends to every recipient in one batch", async () => {
    const { calls } = stubTelegramFetch();
    const services = makeServices();
    const source = memorySource([{ id: 1, chatId: 11 }, { id: 2, chatId: 22 }]);
    const bot = createBot([defineModule({ name: "bb", tasks: { broadcast: createBroadcastTask(source) } })]);
    await runTask(bot, services.asEngine(), { name: "broadcast", input: { text: TEXT }, enqueuedAt: 0 });
    expect(sentTexts(calls)).toEqual([TEXT, TEXT]);
    expect(services.queue.sent).toEqual([]); // nothing to continue
  });

  it("re-enqueues itself with a cursor for the next page", async () => {
    stubTelegramFetch();
    const services = makeServices();
    const rows = Array.from({ length: 30 }, (_, i) => ({ id: i + 1, chatId: 1000 + i }));
    const bot = createBot([defineModule({ name: "bb", tasks: { broadcast: createBroadcastTask(memorySource(rows)) } })]);
    await runTask(bot, services.asEngine(), { name: "broadcast", input: { text: TEXT }, enqueuedAt: 0 });
    expect(services.queue.sent).toEqual([{ body: { name: "broadcast", input: { text: TEXT, cursor: 25, sent: 25 }, enqueuedAt: expect.any(Number) }, delaySeconds: 1 }]);
  });

  it("pauses the whole run on a flood window and marks 403 users blocked", async () => {
    // chat 1 sent, chat 2 blocked (403), chat 3 flood (429 + retry_after 7)
    const realFetch = globalThis.fetch;
    (globalThis as { fetch: unknown }).fetch = vi.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body));
      if (body.chat_id === 2) return new Response(JSON.stringify({ ok: false, error_code: 403, description: "Forbidden: bot was blocked by the user" }), { status: 403 });
      if (body.chat_id === 3) return new Response(JSON.stringify({ ok: false, error_code: 429, description: "Too Many Requests: retry after 7", parameters: { retry_after: 7 } }), { status: 429 });
      return new Response(JSON.stringify({ ok: true, result: true }), { status: 200 });
    });
    const services = makeServices();
    const users = services.users as MemoryUserStore;
    await users.upsert({ id: 2, is_bot: false, first_name: "Bob" } as never); // markBlocked only touches known rows
    const source = memorySource([{ id: 1, chatId: 1 }, { id: 2, chatId: 2 }, { id: 3, chatId: 3 }]);
    const bot = createBot([defineModule({ name: "bb", tasks: { broadcast: createBroadcastTask(source) } })]);
    try {
      await runTask(bot, services.asEngine(), { name: "broadcast", input: { text: TEXT }, enqueuedAt: 0 });
    } finally {
      (globalThis as { fetch: unknown }).fetch = realFetch;
    }
    expect(users.rows.get(2)?.blocked).toBe(true);
    // flood stops the run: cursor = last processed id (2, the blocked user), delay = retry_after
    expect(services.queue.sent).toEqual([
      { body: { name: "broadcast", input: { text: TEXT, cursor: 2, sent: 1 }, enqueuedAt: expect.any(Number) }, delaySeconds: 7 },
    ]);
  });
});

describe("cleanup task", () => {
  it("runs sweeps and every module hook; a failing module does not stop the others", async () => {
    const logs: unknown[][] = [];
    const spy = vi.spyOn(console, "log").mockImplementation((...args: unknown[]) => { logs.push(args); });
    const services = makeServices();
    let swept = 0;
    const bot = createBot([
      defineModule({ name: "failing", cleanup: async () => { throw new Error("nope"); } }),
      defineModule({ name: "notes", cleanup: async () => ({ notes: 5 }) }),
      defineModule({ name: "engine-tasks", tasks: { cleanup: createCleanupTask({ counters: async () => { swept = 42; return swept; } }) } }),
    ]);
    await runTask(bot, services.asEngine(), { name: "cleanup", input: {}, enqueuedAt: 0 });
    spy.mockRestore();
    expect(swept).toBe(42);
    const line = String(logs.at(-1)?.[0] ?? "");
    expect(line).toContain('"counters":42');
    expect(line).toContain('"notes.notes":5');
  });
});

// ---------------------------------------------------------------------------
// setup helpers

describe("setup helpers", () => {
  it("botCommandSpecs + setupBotCommands push one menu per locale, admin commands included for menus", async () => {
    const { calls } = stubTelegramFetch();
    const bot = createBot([
      defineModule({
        name: "menu-mod",
        commands: [
          { command: "start", description: { en: "Start", tr: "Başla" } },
          { command: "secret", description: { en: "Secret" }, admin: true },
        ],
        locales: { tr: { x: "y" } },
      }),
    ]);
    await setupBotCommands(new BotApi("111:TEST-NOT-A-REAL-TOKEN"), bot);
    const menus = calls.filter((c) => c.method === "setMyCommands");
    expect(menus).toHaveLength(2); // tr + en fallback
    const trMenu = menus.find((c) => (c.params as { language_code?: string }).language_code === "tr");
    expect(trMenu).toBeDefined();
    expect(botCommandSpecs(bot)).toHaveLength(2);
  });
});

// ---------------------------------------------------------------------------
// full message loop through an engine-built bot (descriptor on the core)

describe("message loop", () => {
  it("handlers see botInfo and other modules' commands on the core", async () => {
    const { calls } = stubTelegramFetch();
    const services = makeServices();
    const bot = createBot([
      defineModule({
        name: "greeter",
        commands: [{ command: "hi", description: { en: "Say hi" } }],
        register(r) {
          r.onCommand("hi", (c) => c.reply(`commands: ${c.core.botInfo?.commands.length ?? "?"}`));
        },
      }),
      defineModule({ name: "other", commands: [{ command: "other", description: { en: "Other" } }] }),
    ]);
    const core = engineContext(bot, services.asEngine(), { update: undefined });
    await handleMessage(bot.registry, msg("/hi"), core);
    expect(sentTexts(calls)).toEqual(["commands: 2"]);
  });
});
