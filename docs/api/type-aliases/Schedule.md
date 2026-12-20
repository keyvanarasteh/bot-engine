[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / Schedule

# Type Alias: Schedule

> **Schedule** = (`c`) => `Promise`\<`void`\>

Defined in: [src/module.ts:19](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L19)

A cron job. The key in `schedules` must also be listed in the bot's wrangler.jsonc `triggers.crons`, written the same way.

## Parameters

### c

[`BotContext`](../interfaces/BotContext.md)

## Returns

`Promise`\<`void`\>
