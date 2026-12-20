/** The queue plumbing: a background task message, the enqueue path and the task runner's
 * contract. Ported from workers-lab `tasks/queue.ts`; Cloudflare Queues' `Queue<TaskMessage>`
 * satisfies `TaskQueue` structurally — no Cloudflare import.
 */
import type { BotContext } from './context';

/**
 * A background task message. The name is the key a module used in `tasks: { name: fn }`.
 * Inputs are JSON: keep them small (ids, not whole rows).
 */
export interface TaskMessage {
  name: string;
  input: unknown;
  enqueuedAt: number;
}

export interface EnqueueOptions {
  /** seconds; queue backends cap a delay (Cloudflare Queues: 12 h — longer waits belong in a store plus a cron) */
  delaySec?: number;
}

export interface TaskContext extends BotContext {
  task: { name: string; enqueuedAt: number; attempts: number };
}

export type Task<I = any> = (input: I, c: TaskContext) => Promise<void>;

export const MAX_DELAY_SECONDS = 12 * 60 * 60;

/** Anything that delivers task messages. Cloudflare Queues: `(ns satisfies TaskQueue)` — its
 * `send(body, { delaySeconds })` matches this shape exactly. */
export interface TaskQueue {
  send(body: TaskMessage, opts?: { delaySeconds?: number }): Promise<void>;
}

export async function enqueue(queue: TaskQueue, name: string, input: unknown, opts: EnqueueOptions = {}): Promise<void> {
  const delaySeconds = Math.max(0, Math.min(MAX_DELAY_SECONDS, Math.round(opts.delaySec ?? 0)));
  const body: TaskMessage = { name, input, enqueuedAt: Math.floor(Date.now() / 1000) };
  await queue.send(body, { delaySeconds });
}

/**
 * In-memory queue: tests, single-isolate dev, and bots without a real queue product.
 * `drain(runner)` delivers what is due now (delayed messages wait for their second), so a
 * bot on memory alone can still exercise its whole task flow.
 */
export class MemoryTaskQueue implements TaskQueue {
  readonly sent: { body: TaskMessage; delaySeconds: number }[] = [];

  async send(body: TaskMessage, opts?: { delaySeconds?: number }): Promise<void> {
    this.sent.push({ body, delaySeconds: opts?.delaySeconds ?? 0 });
  }

  /** Messages whose delay has passed, in send order. */
  due(nowSec = Math.floor(Date.now() / 1000)): TaskMessage[] {
    return this.sent.filter((s) => s.delaySeconds <= 0 || nowSec >= s.body.enqueuedAt + s.delaySeconds).map((s) => s.body);
  }

  /** Runs every due message through `runTask` (see runner.ts). Returns how many ran. */
  async drain(runner: (m: TaskMessage) => Promise<void>, nowSec?: number): Promise<number> {
    const due = this.due(nowSec);
    for (const m of due) await runner(m);
    return due.length;
  }
}
