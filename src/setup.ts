/** Setup helpers over the bot's own command list. Ported from workers-lab `bot/setup.ts` usage;
 * the primitives (menuFor, setMyCommandsForLocales, setupWebhook, webhookInSync) live in
 * @tgstack/bot-core — this file feeds them from the assembled `Bot`.
 */
import { setMyCommandsForLocales, setupWebhook, webhookInSync, allowedUpdates } from '@tgstack/bot-core';
import type { BotApi, BotCommandSpec } from '@tgstack/bot-core';
import type { Bot } from './bot';

/** The bot's own commands as `BotCommandSpec`s (same shape — mapped for clarity). */
export const botCommandSpecs = (bot: Bot): BotCommandSpec[] =>
  bot.commands.map((c) => ({ command: c.command, description: c.description, ...(c.admin ? { admin: c.admin } : {}) }));

/** Pushes the bot's menu per locale (every locale the modules contributed + the fallback). */
export function setupBotCommands(api: BotApi, bot: Bot, locales?: readonly string[]): Promise<void> {
  return setMyCommandsForLocales(api, botCommandSpecs(bot), [...(locales ?? [...new Set([...bot.locales.list(), bot.locales.fallback])])]);
}

/** Sets the webhook from the bot's registry (allowed_updates) + menus. */
export function setupBotWebhook(api: BotApi, bot: Bot, opts: { url: string; secretToken: string; locales?: readonly string[] }): Promise<void> {
  return setupWebhook(api, { url: opts.url, secretToken: opts.secretToken, registry: bot.registry, locales: [...(opts.locales ?? bot.locales.list())], specs: botCommandSpecs(bot) });
}

/** True when the live webhook matches what this bot would set (url + secret + allowed updates). */
export function botWebhookInSync(
  info: { url?: string; secret_token?: string; allowed_updates?: string[]; pending_update_count?: number },
  bot: Bot,
  expected: { url: string; secretToken?: string },
): boolean {
  return webhookInSync(info, {
    url: expected.url,
    ...(expected.secretToken ? { secretToken: expected.secretToken } : {}),
    allowedUpdates: allowedUpdates(bot.registry),
  });
}
