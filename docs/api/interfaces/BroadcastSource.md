[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / BroadcastSource

# Interface: BroadcastSource

Defined in: [src/tasks.ts:12](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/tasks.ts#L12)

Where the broadcast gets its recipients: pages of `{ id, chatId }` in id order.

## Methods

### next()

> **next**(`afterId`, `limit`): `Promise`\<`object`[]\>

Defined in: [src/tasks.ts:14](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/tasks.ts#L14)

Users with `blocked = 0` and `id > afterId`, ascending by id, at most `limit` rows.

#### Parameters

##### afterId

`number`

##### limit

`number`

#### Returns

`Promise`\<`object`[]\>
