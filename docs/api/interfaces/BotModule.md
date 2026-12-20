[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / BotModule

# Interface: BotModule

Defined in: [src/module.ts:42](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L42)

One idea, as a module. Everything is optional except the name: a module adds commands and buttons in
`register`, texts in `locales`, background work in `tasks`, cron jobs in `schedules`, and HTTP routes
in `routes`. Unlike workers-lab there is no `endpoints` map — Mini App call routing stays consumer-side.

## Properties

### commands?

> `optional` **commands?**: [`CommandSpec`](CommandSpec.md)[]

Defined in: [src/module.ts:45](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L45)

***

### locales?

> `optional` **locales?**: `Record`\<`string`, `Dictionary`\>

Defined in: [src/module.ts:48](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L48)

`{ tr: { key: 'metin' }, en: { key: 'text' } }` — merged into the bot's dictionaries

***

### name

> **name**: `string`

Defined in: [src/module.ts:44](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L44)

kebab-case, unique in the bot: `rce-watch`

***

### privacy?

> `optional` **privacy?**: `Record`\<`string`, `string`\>

Defined in: [src/module.ts:53](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L53)

For /privacy: one sentence per locale saying what this module stores and for how long.

***

### routes?

> `optional` **routes?**: [`ModuleRoute`](ModuleRoute.md)\<`any`\>[]

Defined in: [src/module.ts:51](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L51)

***

### schedules?

> `optional` **schedules?**: `Record`\<`string`, [`Schedule`](../type-aliases/Schedule.md)\>

Defined in: [src/module.ts:50](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L50)

***

### tasks?

> `optional` **tasks?**: `Record`\<`string`, [`Task`](../type-aliases/Task.md)\>

Defined in: [src/module.ts:49](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L49)

## Methods

### cleanup()?

> `optional` **cleanup**(`c`): `Promise`\<`void` \| `Record`\<`string`, `number`\>\>

Defined in: [src/module.ts:57](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L57)

Nightly (03:00 UTC): delete what has expired. Return counts for the log.

#### Parameters

##### c

[`BotContext`](BotContext.md)

#### Returns

`Promise`\<`void` \| `Record`\<`string`, `number`\>\>

***

### forget()?

> `optional` **forget**(`userId`): `Promise`\<`void`\>

Defined in: [src/module.ts:55](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L55)

For /forget: delete everything this module stores about the user. Must not throw for a user with no data.

#### Parameters

##### userId

`number`

#### Returns

`Promise`\<`void`\>

***

### register()?

> `optional` **register**(`r`): `void`

Defined in: [src/module.ts:46](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L46)

#### Parameters

##### r

`Registry`

#### Returns

`void`
