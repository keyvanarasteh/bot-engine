[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / createBroadcastTask

# Function: createBroadcastTask()

> **createBroadcastTask**(`source`): [`Task`](../type-aliases/Task.md)\<`BroadcastInput`\>

Defined in: [src/tasks.ts:25](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/tasks.ts#L25)

One batch per run; the task re-enqueues itself with a cursor until every user has the message.
A flood window pauses the whole run; a 403 marks the user blocked and keeps going.

## Parameters

### source

[`BroadcastSource`](../interfaces/BroadcastSource.md)

## Returns

[`Task`](../type-aliases/Task.md)\<`BroadcastInput`\>
