[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / TaskQueue

# Interface: TaskQueue

Defined in: [src/queue.ts:32](https://github.com/keyvanarasteh/bot-engine/blob/master/src/queue.ts#L32)

Anything that delivers task messages. Cloudflare Queues: `(ns satisfies TaskQueue)` — its
`send(body, { delaySeconds })` matches this shape exactly.

## Methods

### send()

> **send**(`body`, `opts?`): `Promise`\<`void`\>

Defined in: [src/queue.ts:33](https://github.com/keyvanarasteh/bot-engine/blob/master/src/queue.ts#L33)

#### Parameters

##### body

[`TaskMessage`](TaskMessage.md)

##### opts?

###### delaySeconds?

`number`

#### Returns

`Promise`\<`void`\>
