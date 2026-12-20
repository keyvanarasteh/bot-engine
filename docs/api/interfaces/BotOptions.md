[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / BotOptions

# Interface: BotOptions

Defined in: [src/bot.ts:27](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/bot.ts#L27)

## Properties

### fallbackLocale?

> `optional` **fallbackLocale?**: `string`

Defined in: [src/bot.ts:31](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/bot.ts#L31)

the language used when the user's is not available; default 'en'

***

### rateLimit?

> `optional` **rateLimit?**: `object`

Defined in: [src/bot.ts:29](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/bot.ts#L29)

per user and update kind, per window; default 20 per 60 s

#### limit

> **limit**: `number`

#### windowSec

> **windowSec**: `number`
