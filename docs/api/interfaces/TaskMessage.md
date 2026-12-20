[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / TaskMessage

# Interface: TaskMessage

Defined in: [src/queue.ts:11](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/queue.ts#L11)

A background task message. The name is the key a module used in `tasks: { name: fn }`.
Inputs are JSON: keep them small (ids, not whole rows).

## Properties

### enqueuedAt

> **enqueuedAt**: `number`

Defined in: [src/queue.ts:14](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/queue.ts#L14)

***

### input

> **input**: `unknown`

Defined in: [src/queue.ts:13](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/queue.ts#L13)

***

### name

> **name**: `string`

Defined in: [src/queue.ts:12](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/queue.ts#L12)
