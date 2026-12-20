/** The engine's two built-in tasks: broadcast (batched, self-re-enqueueing) and the nightly
 * cleanup. Ported from workers-lab `tasks/broadcast.ts` + `tasks/cleanup.ts`; the D1 user
 * scan becomes a `BroadcastSource` and the sweeps become injectable counters.
 */
import { TelegramError, createLogger } from '@tgstack/bot-core';
import type { UserStore } from '@tgstack/bot-core';
import type { Task } from './queue';

const errorText = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Where the broadcast gets its recipients: pages of `{ id, chatId }` in id order. */
export interface BroadcastSource {
  /** Users with `blocked = 0` and `id > afterId`, ascending by id, at most `limit` rows. */
  next(afterId: number, limit: number): Promise<{ id: number; chatId: number }[]>;
}

interface BroadcastInput { text: string; cursor?: number; sent?: number }

const BATCH = 25; // under Telegram's ~30 messages per second

/**
 * One batch per run; the task re-enqueues itself with a cursor until every user has the message.
 * A flood window pauses the whole run; a 403 marks the user blocked and keeps going.
 */
export function createBroadcastTask(source: BroadcastSource): Task<BroadcastInput> {
  return async ({ text, cursor = 0, sent = 0 }, c) => {
    const logger = createLogger('broadcast');
    const results = await source.next(cursor, BATCH);

    let last = cursor;
    for (const u of results) {
      try {
        await c.api.sendMessage({ chat_id: u.chatId, text });
        sent++;
      } catch (err) {
        if (err instanceof TelegramError && err.retryAfter) {
          await c.enqueue?.('broadcast', { text, cursor: last, sent }, { delaySec: err.retryAfter }); // a run implies a queue
          return;
        }
        if (err instanceof TelegramError && err.forbidden) await c.users?.markBlocked?.(u.id);
        else logger.warn('broadcast skip', { user: u.id, error: errorText(err) });
      }
      last = u.id;
    }

    if (results.length === BATCH) await c.enqueue?.('broadcast', { text, cursor: last, sent }, { delaySec: 1 });
    else logger.info('broadcast done', { sent });
  };
}

/** Optional per-store sweeps (counters, locks, seen rows…) that run before the module hooks. */
export type Sweeps = Record<string, () => Promise<number | Record<string, number>>>;

/**
 * Nightly (the 03:00 UTC cron): run every module's `cleanup` plus the injected sweeps. One module
 * failing is logged; the others still run. TTL stores (KV) self-expire — pass sweeps only for
 * stores that need an explicit delete (D1 adapters ship `d1Sweeps`).
 */
export function createCleanupTask(sweeps: Sweeps = {}): Task<Record<string, never>> {
  return async (_input, c) => {
    const logger = createLogger('cleanup');
    const counts: Record<string, unknown> = {};
    for (const [name, sweep] of Object.entries(sweeps)) {
      try {
        const r = await sweep();
        counts[name] = r;
      } catch (e) {
        logger.warn('sweep failed', { sweep: name, error: errorText(e) });
      }
    }
    for (const m of c.bot.modules) {
      if (!m.cleanup) continue;
      try {
        const r = await m.cleanup(c);
        if (r) for (const [k, v] of Object.entries(r)) counts[`${m.name}.${k}`] = v;
      } catch (e) {
        logger.warn('module cleanup failed', { module: m.name, error: errorText(e) });
      }
    }
    logger.info('cleanup', counts);
  };
}

/** Re-export for typing consumer service bags. */
export type { UserStore };
