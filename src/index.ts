/**
 * @tgstack/bot-engine — the module system over @tgstack/bot-core: `defineModule`,
 * `createBot` (validation + assembly), the task queue, cron fan-out, the broadcast
 * and cleanup tasks, and setup helpers. Optional D1 adapters live at `./adapters/d1`.
 *
 * Ported from workers-lab `workers-engine` `engine/`, `tasks/`, `schedules/` and
 * `lib/`; the env + D1 coupling became the `EngineServices` bag, and Mini App
 * endpoints / web sign-in stay consumer-side (they belong to the app, not the engine).
 */
export const NAME = "@tgstack/bot-engine";
export const VERSION = "0.1.0";

// module system
export { defineModule, type BotModule, type CommandSpec, type ModuleRoute, type RouteExecutor, type Schedule } from "./module";

// bot assembly
export { createBot, withBotInfo, botInfoOf, type Bot, type BotOptions } from "./bot";

// context
export { engineContext, useBot, currentBot, nowSec, type BotContext, type EngineServices } from "./context";

// task queue + runner
export {
  enqueue, MemoryTaskQueue, MAX_DELAY_SECONDS,
  type Task, type TaskContext, type TaskMessage, type EnqueueOptions, type TaskQueue,
} from "./queue";
export { runTask, runBatch, type QueueBatch, type QueueMessage, type RunServices } from "./runner";

// schedules
export { runSchedules, ENGINE_CRON, ENGINE_CRONS, type ScheduleTick } from "./schedules";

// built-in task factories
export { createBroadcastTask, createCleanupTask, type BroadcastSource, type Sweeps } from "./tasks";

// setup (menus + webhook, fed from the assembled bot)
export { botCommandSpecs, setupBotCommands, setupBotWebhook, botWebhookInSync } from "./setup";
