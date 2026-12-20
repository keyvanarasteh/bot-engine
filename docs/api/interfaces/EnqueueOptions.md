[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / EnqueueOptions

# Interface: EnqueueOptions

Defined in: [src/queue.ts:17](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/queue.ts#L17)

## Properties

### delaySec?

> `optional` **delaySec?**: `number`

Defined in: [src/queue.ts:19](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/queue.ts#L19)

seconds; queue backends cap a delay (Cloudflare Queues: 12 h — longer waits belong in a store plus a cron)
