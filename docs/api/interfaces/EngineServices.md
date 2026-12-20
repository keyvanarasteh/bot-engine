[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / EngineServices

# Interface: EngineServices

Defined in: [src/context.ts:17](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L17)

Engine service bag: the pieces a consumer assembles once (or per request) and hands to `engineContext`.

## Extended by

- [`RunServices`](RunServices.md)

## Properties

### adminUserIds?

> `optional` **adminUserIds?**: readonly (`string` \| `number`)[]

Defined in: [src/context.ts:22](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L22)

***

### api

> **api**: `BotApi`

Defined in: [src/context.ts:18](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L18)

***

### limiter?

> `optional` **limiter?**: `RateLimiter`

Defined in: [src/context.ts:20](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L20)

***

### queue?

> `optional` **queue?**: [`TaskQueue`](TaskQueue.md)

Defined in: [src/context.ts:24](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L24)

Background task queue; without it `enqueue` exists but refuses (logs a warning).

***

### sessions

> **sessions**: `SessionStore`

Defined in: [src/context.ts:19](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L19)

***

### users?

> `optional` **users?**: `UserStore`

Defined in: [src/context.ts:21](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/context.ts#L21)
