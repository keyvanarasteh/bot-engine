[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / runBatch

# Function: runBatch()

> **runBatch**(`bot`, `services`, `batch`, `waitUntil?`): `Promise`\<`void`\>

Defined in: [src/runner.ts:47](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/runner.ts#L47)

Delivers a batch (Cloudflare Queues `MessageBatch<TaskMessage>` fits). Every message is acked,
even a failed one: at-most-once semantics, the task re-enqueues itself when it must continue.

## Parameters

### bot

[`Bot`](../interfaces/Bot.md)

### services

[`RunServices`](../interfaces/RunServices.md)

### batch

[`QueueBatch`](../interfaces/QueueBatch.md)\<[`TaskMessage`](../interfaces/TaskMessage.md)\>

### waitUntil?

(`p`) => `void`

## Returns

`Promise`\<`void`\>
