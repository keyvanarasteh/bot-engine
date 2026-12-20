/** Cron fan-out. Ported from workers-lab `schedules/index.ts`: runs every job registered on this
 * cron, the engine's and the modules'. Each cron must also be listed in the bot's wrangler.jsonc
 * `triggers.crons`, written the same way; one job failing does not stop the others.
 */
import { createLogger } from '@tgstack/bot-core';
import type { Bot } from './bot';
import { engineContext, type EngineServices } from './context';

/** The engine's own slot: on this cron it enqueues the `cleanup` task, if some module registered one. */
export const ENGINE_CRON = '0 3 * * *';
export const ENGINE_CRONS = [ENGINE_CRON] as const;

export interface ScheduleTick {
  cron: string;
}

/** Runs every job on the cron, then the engine's own cleanup enqueue when it is the nightly slot. */
export async function runSchedules(bot: Bot, services: EngineServices, tick: ScheduleTick, waitUntil: (p: Promise<unknown>) => void = () => {}): Promise<void> {
  const c = engineContext(bot, services, { waitUntil });
  const logger = createLogger(`cron ${tick.cron}`);
  const engineJobs = tick.cron === ENGINE_CRON && bot.tasks.has('cleanup') && c.enqueue ? [() => c.enqueue?.('cleanup', {})] : [];
  const moduleJobs = (bot.schedules.get(tick.cron) ?? []).map((j) => () => j(c));
  const jobs = [...engineJobs, ...moduleJobs];
  if (!jobs.length) {
    logger.warn('no schedule for cron', { cron: tick.cron });
    return;
  }
  const results = await Promise.allSettled(jobs.map((j) => j()));
  for (const r of results) if (r.status === 'rejected') logger.error('schedule failed', { cron: tick.cron, error: r.reason instanceof Error ? r.reason.message : String(r.reason) });
}
