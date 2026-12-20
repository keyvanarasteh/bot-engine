/** The queue consumer side. Ported from workers-lab `tasks/index.ts`: a task runs at most once —
 * every message is acked, even when the task throws, because a blind retry could send the same
 * Telegram message twice. A task that must continue (flood control, long broadcast) enqueues
 * itself again with its progress in the input. The Cloudflare batch shape is structural.
 */
import { createLogger } from '@tgstack/bot-core';
import type { BotApi, SessionStore, RateLimiter, UserStore } from '@tgstack/bot-core';
import type { Bot } from './bot';
import { engineContext, type BotContext, type EngineServices } from './context';
import type { TaskMessage } from './queue';

/** One delivered message, as every queue product hands it over (Cloudflare Queues shape). */
export interface QueueMessage<T> {
  body: T;
  attempts: number;
  ack(): void;
  retry(): void;
  /** Cloudflare Queues also has `retry({ delaySeconds })`; the runner never uses it. */
}

export interface QueueBatch<T> {
  messages: QueueMessage<T>[];
}

export interface RunServices extends EngineServices {
  /** Logged with every failure, so a shared logger sink keeps task noise in one place. */
  loggerName?: string;
}

/** Runs one task message against the bot. Returns true when a task handled it, false when the name is unknown. */
export async function runTask(bot: Bot, services: RunServices, m: TaskMessage, attempts = 1, waitUntil: (p: Promise<unknown>) => void = () => {}): Promise<boolean> {
  const core: BotContext = engineContext(bot, services, { waitUntil });
  const logger = createLogger(services.loggerName ?? `task:${m.name}`);
  const task = bot.tasks.get(m.name);
  if (!task) {
    logger.warn('unknown task', { name: m.name });
    return false;
  }
  await task(m.input, { ...core, task: { name: m.name, enqueuedAt: m.enqueuedAt, attempts } });
  return true;
}

/**
 * Delivers a batch (Cloudflare Queues `MessageBatch<TaskMessage>` fits). Every message is acked,
 * even a failed one: at-most-once semantics, the task re-enqueues itself when it must continue.
 */
export async function runBatch(bot: Bot, services: RunServices, batch: QueueBatch<TaskMessage>, waitUntil: (p: Promise<unknown>) => void = () => {}): Promise<void> {
  for (const m of batch.messages) {
    try {
      await runTask(bot, services, m.body, m.attempts, waitUntil);
    } catch (err) {
      createLogger(services.loggerName ?? 'tasks').error('task failed', { name: m.body.name, error: err instanceof Error ? err.message : String(err) });
    } finally {
      m.ack();
    }
  }
}

// BotApi / SessionStore / RateLimiter / UserStore re-exported so consumers writing their own
// service bags do not need a second import.
export type { BotApi, SessionStore, RateLimiter, UserStore };
