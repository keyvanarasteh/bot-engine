[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / Bot

# Interface: Bot

Defined in: [src/bot.ts:14](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/bot.ts#L14)

Everything the engine dispatches to, assembled once from the modules.

## Properties

### commands

> `readonly` **commands**: readonly [`CommandSpec`](CommandSpec.md)[]

Defined in: [src/bot.ts:18](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/bot.ts#L18)

***

### descriptor

> `readonly` **descriptor**: `BotDescriptor`

Defined in: [src/bot.ts:24](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/bot.ts#L24)

What rides on every `BotCore` as `botInfo` (/help, /privacy).

***

### locales

> `readonly` **locales**: `Locales`

Defined in: [src/bot.ts:17](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/bot.ts#L17)

***

### modules

> `readonly` **modules**: readonly [`BotModule`](BotModule.md)[]

Defined in: [src/bot.ts:15](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/bot.ts#L15)

***

### registry

> `readonly` **registry**: `Registry`

Defined in: [src/bot.ts:16](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/bot.ts#L16)

***

### routes

> `readonly` **routes**: readonly ([`ModuleRoute`](ModuleRoute.md)\<`unknown`\> & `object`)[]

Defined in: [src/bot.ts:22](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/bot.ts#L22)

***

### schedules

> `readonly` **schedules**: `ReadonlyMap`\<`string`, readonly [`Schedule`](../type-aliases/Schedule.md)[]\>

Defined in: [src/bot.ts:21](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/bot.ts#L21)

cron expression → every module job on it

***

### tasks

> `readonly` **tasks**: `ReadonlyMap`\<`string`, [`Task`](../type-aliases/Task.md)\>

Defined in: [src/bot.ts:19](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/bot.ts#L19)
