[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / MemoryTaskQueue

# Class: MemoryTaskQueue

Defined in: [src/queue.ts:47](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/queue.ts#L47)

In-memory queue: tests, single-isolate dev, and bots without a real queue product.
`drain(runner)` delivers what is due now (delayed messages wait for their second), so a
bot on memory alone can still exercise its whole task flow.

## Implements

- [`TaskQueue`](../interfaces/TaskQueue.md)

## Constructors

### Constructor

> **new MemoryTaskQueue**(): `MemoryTaskQueue`

#### Returns

`MemoryTaskQueue`

## Properties

### sent

> `readonly` **sent**: `object`[] = `[]`

Defined in: [src/queue.ts:48](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/queue.ts#L48)

#### body

> **body**: [`TaskMessage`](../interfaces/TaskMessage.md)

#### delaySeconds

> **delaySeconds**: `number`

## Methods

### drain()

> **drain**(`runner`, `nowSec?`): `Promise`\<`number`\>

Defined in: [src/queue.ts:60](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/queue.ts#L60)

Runs every due message through `runTask` (see runner.ts). Returns how many ran.

#### Parameters

##### runner

(`m`) => `Promise`\<`void`\>

##### nowSec?

`number`

#### Returns

`Promise`\<`number`\>

***

### due()

> **due**(`nowSec?`): [`TaskMessage`](../interfaces/TaskMessage.md)[]

Defined in: [src/queue.ts:55](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/queue.ts#L55)

Messages whose delay has passed, in send order.

#### Parameters

##### nowSec?

`number` = `...`

#### Returns

[`TaskMessage`](../interfaces/TaskMessage.md)[]

***

### send()

> **send**(`body`, `opts?`): `Promise`\<`void`\>

Defined in: [src/queue.ts:50](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/queue.ts#L50)

#### Parameters

##### body

[`TaskMessage`](../interfaces/TaskMessage.md)

##### opts?

###### delaySeconds?

`number`

#### Returns

`Promise`\<`void`\>

#### Implementation of

[`TaskQueue`](../interfaces/TaskQueue.md).[`send`](../interfaces/TaskQueue.md#send)
