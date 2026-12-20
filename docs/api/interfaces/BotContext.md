[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / BotContext

# Interface: BotContext

Defined in: [src/context.ts:11](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L11)

A task/schedule context: everything an update handler gets, plus the bot and the queue
(absent when the consumer configured no queue — handlers check before promising a run).

## Extends

- `BotCore`

## Extended by

- [`TaskContext`](TaskContext.md)

## Properties

### adminUserIds?

> `optional` **adminUserIds?**: readonly (`string` \| `number`)[]

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:54

Global admin ids (ownerOnly, isGlobalAdmin). Strings and numbers both work.

#### Inherited from

`BotCore.adminUserIds`

***

### api

> **api**: `BotApi`

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:45

#### Inherited from

`BotCore.api`

***

### bot

> `readonly` **bot**: [`Bot`](Bot.md)

Defined in: [src/context.ts:12](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L12)

***

### botInfo?

> `optional` **botInfo?**: `BotDescriptor`

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:56

Set by an assembler: the bot's commands + modules, for /help and /privacy.

#### Inherited from

`BotCore.botInfo`

***

### botUsername?

> `optional` **botUsername?**: `string`

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:47

The bot's @username; commands for another bot (@other/cmd) are ignored when set.

#### Inherited from

`BotCore.botUsername`

***

### limiter?

> `optional` **limiter?**: `RateLimiter`

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:50

Backs `rateLimitMiddleware`; without it that middleware passes everything through.

#### Inherited from

`BotCore.limiter`

***

### sessions

> **sessions**: `SessionStore`

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:48

#### Inherited from

`BotCore.sessions`

***

### update?

> `optional` **update?**: `Update`

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:61

The raw update, when the caller has it (webhook dispatch); handlers rarely need it.

#### Inherited from

`BotCore.update`

***

### users?

> `optional` **users?**: `UserStore`

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:52

Backs `trackUserMiddleware` / `blockCheckMiddleware`; without them no user row is loaded.

#### Inherited from

`BotCore.users`

## Methods

### enqueue()?

> `optional` **enqueue**(`name`, `input`, `opts?`): `Promise`\<`void`\>

Defined in: [src/context.ts:13](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L13)

Background task queue, when the consumer provides one (`/broadcast` and friends).

#### Parameters

##### name

`string`

##### input

`unknown`

##### opts?

[`EnqueueOptions`](EnqueueOptions.md)

#### Returns

`Promise`\<`void`\>

#### Overrides

`BotCore.enqueue`

***

### waitUntil()

> **waitUntil**(`promise`): `void`

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:59

#### Parameters

##### promise

`Promise`\<`unknown`\>

#### Returns

`void`

#### Inherited from

`BotCore.waitUntil`
