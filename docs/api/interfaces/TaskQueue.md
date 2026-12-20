[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / TaskQueue

# Interface: TaskQueue

Defined in: [src/queue.ts:32](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/queue.ts#L32)

Anything that delivers task messages. Cloudflare Queues: `(ns satisfies TaskQueue)` — its
`send(body, { delaySeconds })` matches this shape exactly.

## Methods

### send()

> **send**(`body`, `opts?`): `Promise`\<`void`\>

Defined in: [src/queue.ts:33](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/queue.ts#L33)

#### Parameters

##### body

[`TaskMessage`](TaskMessage.md)

##### opts?

###### delaySeconds?

`number`

#### Returns

`Promise`\<`void`\>
