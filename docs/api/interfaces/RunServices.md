[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / RunServices

# Interface: RunServices

Defined in: [src/runner.ts:25](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/runner.ts#L25)

Engine service bag: the pieces a consumer assembles once (or per request) and hands to `engineContext`.

## Extends

- [`EngineServices`](EngineServices.md)

## Properties

### adminUserIds?

> `optional` **adminUserIds?**: readonly (`string` \| `number`)[]

Defined in: [src/context.ts:22](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L22)

#### Inherited from

[`EngineServices`](EngineServices.md).[`adminUserIds`](EngineServices.md#adminuserids)

***

### api

> **api**: `BotApi`

Defined in: [src/context.ts:18](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L18)

#### Inherited from

[`EngineServices`](EngineServices.md).[`api`](EngineServices.md#api)

***

### limiter?

> `optional` **limiter?**: `RateLimiter`

Defined in: [src/context.ts:20](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L20)

#### Inherited from

[`EngineServices`](EngineServices.md).[`limiter`](EngineServices.md#limiter)

***

### loggerName?

> `optional` **loggerName?**: `string`

Defined in: [src/runner.ts:27](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/runner.ts#L27)

Logged with every failure, so a shared logger sink keeps task noise in one place.

***

### queue?

> `optional` **queue?**: [`TaskQueue`](TaskQueue.md)

Defined in: [src/context.ts:24](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L24)

Background task queue; without it `enqueue` exists but refuses (logs a warning).

#### Inherited from

[`EngineServices`](EngineServices.md).[`queue`](EngineServices.md#queue)

***

### sessions

> **sessions**: `SessionStore`

Defined in: [src/context.ts:19](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L19)

#### Inherited from

[`EngineServices`](EngineServices.md).[`sessions`](EngineServices.md#sessions)

***

### users?

> `optional` **users?**: `UserStore`

Defined in: [src/context.ts:21](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L21)

#### Inherited from

[`EngineServices`](EngineServices.md).[`users`](EngineServices.md#users)
