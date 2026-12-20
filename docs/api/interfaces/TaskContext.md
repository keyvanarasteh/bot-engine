[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / TaskContext

# Interface: TaskContext

Defined in: [src/queue.ts:22](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/queue.ts#L22)

A task/schedule context: everything an update handler gets, plus the bot and the queue
(absent when the consumer configured no queue — handlers check before promising a run).

## Extends

- [`BotContext`](BotContext.md)

## Properties

### adminUserIds?

> `optional` **adminUserIds?**: readonly (`string` \| `number`)[]

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:54

Global admin ids (ownerOnly, isGlobalAdmin). Strings and numbers both work.

#### Inherited from

[`BotContext`](BotContext.md).[`adminUserIds`](BotContext.md#adminuserids)

***

### api

> **api**: `BotApi`

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:45

#### Inherited from

[`BotContext`](BotContext.md).[`api`](BotContext.md#api)

***

### bot

> `readonly` **bot**: [`Bot`](Bot.md)

Defined in: [src/context.ts:12](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L12)

#### Inherited from

[`BotContext`](BotContext.md).[`bot`](BotContext.md#bot)

***

### botInfo?

> `optional` **botInfo?**: `BotDescriptor`

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:56

Set by an assembler: the bot's commands + modules, for /help and /privacy.

#### Inherited from

[`BotContext`](BotContext.md).[`botInfo`](BotContext.md#botinfo)

***

### botUsername?

> `optional` **botUsername?**: `string`

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:47

The bot's @username; commands for another bot (@other/cmd) are ignored when set.

#### Inherited from

[`BotContext`](BotContext.md).[`botUsername`](BotContext.md#botusername)

***

### limiter?

> `optional` **limiter?**: `RateLimiter`

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:50

Backs `rateLimitMiddleware`; without it that middleware passes everything through.

#### Inherited from

[`BotContext`](BotContext.md).[`limiter`](BotContext.md#limiter)

***

### sessions

> **sessions**: `SessionStore`

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:48

#### Inherited from

[`BotContext`](BotContext.md).[`sessions`](BotContext.md#sessions)

***

### task

> **task**: `object`

Defined in: [src/queue.ts:23](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/queue.ts#L23)

#### attempts

> **attempts**: `number`

#### enqueuedAt

> **enqueuedAt**: `number`

#### name

> **name**: `string`

***

### update?

> `optional` **update?**: `Update`

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:61

The raw update, when the caller has it (webhook dispatch); handlers rarely need it.

#### Inherited from

[`BotContext`](BotContext.md).[`update`](BotContext.md#update)

***

### users?

> `optional` **users?**: `UserStore`

Defined in: node\_modules/@tgstack/bot-core/dist/context.d.ts:52

Backs `trackUserMiddleware` / `blockCheckMiddleware`; without them no user row is loaded.

#### Inherited from

[`BotContext`](BotContext.md).[`users`](BotContext.md#users)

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

#### Inherited from

[`BotContext`](BotContext.md).[`enqueue`](BotContext.md#enqueue)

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

[`BotContext`](BotContext.md).[`waitUntil`](BotContext.md#waituntil)
