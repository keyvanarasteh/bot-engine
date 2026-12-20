[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / Schedule

# Type Alias: Schedule

> **Schedule** = (`c`) => `Promise`\<`void`\>

Defined in: [src/module.ts:19](https://github.com/keyvanarasteh/bot-engine/blob/master/src/module.ts#L19)

A cron job. The key in `schedules` must also be listed in the bot's wrangler.jsonc `triggers.crons`, written the same way.

## Parameters

### c

[`BotContext`](../interfaces/BotContext.md)

## Returns

`Promise`\<`void`\>
