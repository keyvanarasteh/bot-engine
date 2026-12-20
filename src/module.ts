/** One idea, as a module. Ported from workers-lab `engine/module.ts`; the module cannot
 * replace the webhook, its secret check or the core middleware (logging → track user →
 * ban check → language → rate limit), which always run first.
 */
import type { Dictionary, Registry } from '@tgstack/bot-core';
import type { BotContext } from './context';
import type { Task } from './queue';

/** A command for the menus (setMyCommands) and /help, with its description in each locale. */
export interface CommandSpec {
  /** 1–32 characters: a–z, 0–9, _ (Telegram's rule) */
  command: string;
  description: Record<string, string>;
  /** admin-only commands are left out of the public menu and /help */
  admin?: boolean;
}

/** A cron job. The key in `schedules` must also be listed in the bot's wrangler.jsonc `triggers.crons`, written the same way. */
export type Schedule = (c: BotContext) => Promise<void>;

/** The execution context a route handler gets; the Workers runtime's `ExecutionContext` fits structurally. */
export interface RouteExecutor {
  waitUntil(promise: Promise<unknown>): void;
}

/**
 * An HTTP route of a module, mounted by the consumer wherever it mounts routes
 * (with @tgstack/edge: `router.on(r.method, '/m/<module><r.path>', r.handler)`).
 * Authenticate it yourself. The env type is the consumer's — module closures carry their services.
 */
export interface ModuleRoute<E = unknown> {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE';
  path: string;
  handler: (req: Request, env: E, ctx: RouteExecutor, params: Record<string, string>) => Response | Promise<Response>;
}

/**
 * One idea, as a module. Everything is optional except the name: a module adds commands and buttons in
 * `register`, texts in `locales`, background work in `tasks`, cron jobs in `schedules`, and HTTP routes
 * in `routes`. Unlike workers-lab there is no `endpoints` map — Mini App call routing stays consumer-side.
 */
export interface BotModule {
  /** kebab-case, unique in the bot: `rce-watch` */
  name: string;
  commands?: CommandSpec[];
  register?(r: Registry): void;
  /** `{ tr: { key: 'metin' }, en: { key: 'text' } }` — merged into the bot's dictionaries */
  locales?: Record<string, Dictionary>;
  tasks?: Record<string, Task>;
  schedules?: Record<string, Schedule>;
  routes?: ModuleRoute<any>[];
  /** For /privacy: one sentence per locale saying what this module stores and for how long. */
  privacy?: Record<string, string>;
  /** For /forget: delete everything this module stores about the user. Must not throw for a user with no data. */
  forget?(userId: number): Promise<void>;
  /** Nightly (03:00 UTC): delete what has expired. Return counts for the log. */
  cleanup?(c: BotContext): Promise<Record<string, number> | void>;
}

/** Identity function that gives a module its types: `export default defineModule({ name: 'my-idea', ... })`. */
export const defineModule = <M extends BotModule>(m: M): M => m;
