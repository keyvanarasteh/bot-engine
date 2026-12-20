/** The engine-level context: what handlers, tasks and schedules get. Ported from workers-lab
 * `lib/context.ts` — `env` + D1 become the `BotCore` service bag; `useBot`/`currentBot` keep
 * the one-bot-per-worker contract for worker setups (tests set their own).
 */
import type { BotApi, BotCore, Update } from '@tgstack/bot-core';
import type { Bot } from './bot';
import { enqueue as queueEnqueue, type EnqueueOptions, type TaskQueue } from './queue';

/** A task/schedule context: everything an update handler gets, plus the bot and the queue
 * (absent when the consumer configured no queue — handlers check before promising a run). */
export interface BotContext extends BotCore {
  readonly bot: Bot;
  enqueue?(name: string, input: unknown, opts?: EnqueueOptions): Promise<void>;
}

/** Engine service bag: the pieces a consumer assembles once (or per request) and hands to `engineContext`. */
export interface EngineServices {
  api: BotApi;
  sessions: BotCore['sessions'];
  limiter?: BotCore['limiter'];
  users?: BotCore['users'];
  adminUserIds?: readonly (number | string)[];
  /** Background task queue; without it `enqueue` exists but refuses (logs a warning). */
  queue?: TaskQueue;
}

/**
 * The bot this worker runs. A worker script hosts exactly one bot: the entry point sets it once,
 * at startup, before any request. Tests set their own with `useBot(createBot([...]))`.
 */
let current: Bot | null = null;
export function useBot(bot: Bot): void { current = bot; }
export function currentBot(): Bot {
  if (!current) throw new Error('No bot: call useBot(createBot([...])) first');
  return current;
}

/** One engine context per webhook request / task run / schedule tick. */
export function engineContext(
  bot: Bot,
  services: EngineServices,
  opts: { waitUntil?: (p: Promise<unknown>) => void; update?: Update } = {},
): BotContext {
  return {
    api: services.api,
    botUsername: undefined,
    sessions: services.sessions,
    limiter: services.limiter,
    users: services.users,
    adminUserIds: services.adminUserIds,
    botInfo: bot.descriptor,
    // absent when no queue is configured — handlers check before promising a background run
    ...(services.queue ? { enqueue: (name: string, input: unknown, o?: EnqueueOptions) => queueEnqueue(services.queue!, name, input, o) } : {}),
    waitUntil: opts.waitUntil ?? (() => {}),
    update: opts.update,
    bot,
  };
}

/** Unix seconds, like every time in the Bot API. */
export const nowSec = () => Math.floor(Date.now() / 1000);
