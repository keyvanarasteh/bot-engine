[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / QueueMessage

# Interface: QueueMessage\<T\>

Defined in: [src/runner.ts:13](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/runner.ts#L13)

One delivered message, as every queue product hands it over (Cloudflare Queues shape).

## Type Parameters

### T

`T`

## Properties

### attempts

> **attempts**: `number`

Defined in: [src/runner.ts:15](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/runner.ts#L15)

***

### body

> **body**: `T`

Defined in: [src/runner.ts:14](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/runner.ts#L14)

## Methods

### ack()

> **ack**(): `void`

Defined in: [src/runner.ts:16](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/runner.ts#L16)

#### Returns

`void`

***

### retry()

> **retry**(): `void`

Defined in: [src/runner.ts:17](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/runner.ts#L17)

#### Returns

`void`
