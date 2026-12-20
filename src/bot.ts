/** The bot assembly: modules in, one dispatchable whole out. Ported from workers-lab
 * `engine/bot.ts`; throws on bad or duplicate names so a mistake shows up in the first
 * test or `wrangler dev` run, not in production. The core middleware always comes first.
 */
import {
  Locales, Registry,
  blockCheckMiddleware, i18nMiddleware, loggingMiddleware, rateLimitMiddleware, trackUserMiddleware,
} from '@tgstack/bot-core';
import type { BotDescriptor, BotCore } from '@tgstack/bot-core';
import type { BotModule, CommandSpec, ModuleRoute, Schedule } from './module';
import type { Task } from './queue';

/** Everything the engine dispatches to, assembled once from the modules. */
export interface Bot {
  readonly modules: readonly BotModule[];
  readonly registry: Registry;
  readonly locales: Locales;
  readonly commands: readonly CommandSpec[];
  readonly tasks: ReadonlyMap<string, Task>;
  /** cron expression → every module job on it */
  readonly schedules: ReadonlyMap<string, readonly Schedule[]>;
  readonly routes: readonly (ModuleRoute & { module: string })[];
  /** What rides on every `BotCore` as `botInfo` (/help, /privacy). */
  readonly descriptor: BotDescriptor;
}

export interface BotOptions {
  /** per user and update kind, per window; default 20 per 60 s */
  rateLimit?: { limit: number; windowSec: number };
  /** the language used when the user's is not available; default 'en' */
  fallbackLocale?: string;
}

const MODULE_NAME = /^[a-z][a-z0-9-]{1,39}$/;
const COMMAND_NAME = /^[a-z0-9_]{1,32}$/;
const KEY = /^[A-Za-z][A-Za-z0-9_]{0,63}$/;

function addUnique<V>(map: Map<string, V>, key: string, value: V, what: string, module: string): void {
  if (map.has(key)) throw new Error(`${what} "${key}" from module "${module}" is already defined by another module`);
  map.set(key, value);
}

/** Builds the bot from its modules, in order. The order is the consumer's choice (basics first is customary). */
export function createBot(modules: readonly BotModule[], opts: BotOptions = {}): Bot {
  const locales = new Locales(opts.fallbackLocale ?? 'en');
  const registry = new Registry()
    .use(loggingMiddleware)
    .use(trackUserMiddleware)
    .use(blockCheckMiddleware)
    .use(i18nMiddleware(locales))
    .use(rateLimitMiddleware(opts.rateLimit ?? { limit: 20, windowSec: 60 }));

  const names = new Set<string>();
  const commands = new Map<string, CommandSpec>();
  const tasks = new Map<string, Task>();
  const schedules = new Map<string, Schedule[]>();
  const routes: (ModuleRoute & { module: string })[] = [];

  for (const m of modules) {
    if (!MODULE_NAME.test(m.name)) throw new Error(`module name "${m.name}" must be kebab-case, 2–40 characters`);
    if (names.has(m.name)) throw new Error(`module "${m.name}" is listed twice`);
    names.add(m.name);

    for (const c of m.commands ?? []) {
      if (!COMMAND_NAME.test(c.command)) throw new Error(`command "${c.command}" in "${m.name}": use 1–32 of a–z, 0–9, _`);
      addUnique(commands, c.command, c, 'command', m.name);
    }
    for (const [k, t] of Object.entries(m.tasks ?? {})) {
      if (!KEY.test(k)) throw new Error(`task name "${k}" in "${m.name}" is not a valid identifier`);
      addUnique(tasks, k, t, 'task', m.name);
    }
    for (const [cron, job] of Object.entries(m.schedules ?? {})) schedules.set(cron, [...(schedules.get(cron) ?? []), job]);
    for (const r of m.routes ?? []) {
      if (!r.path.startsWith('/')) throw new Error(`route "${r.path}" in "${m.name}" must start with /`);
      routes.push({ ...r, module: m.name });
    }
    for (const [locale, dict] of Object.entries(m.locales ?? {})) locales.extend(locale, dict);
    m.register?.(registry);
  }

  return {
    modules,
    registry,
    locales,
    commands: [...commands.values()],
    tasks,
    schedules,
    routes,
    descriptor: {
      commands: [...commands.values()],
      modules: modules.map((m) => ({
        name: m.name,
        ...(m.privacy ? { privacy: m.privacy } : {}),
        ...(m.forget ? { forget: m.forget } : {}),
      })),
      fallbackLocale: opts.fallbackLocale ?? 'en',
    },
  };
}

/** The `botInfo` every engine-built core carries — /help and /privacy read it. */
export const botInfoOf = (bot: Bot): BotDescriptor => bot.descriptor;

/** A core with the engine's `botInfo` wired in, for consumers that assemble cores by hand. */
export function withBotInfo(core: BotCore, bot: Bot): BotCore {
  return { ...core, botInfo: bot.descriptor };
}
