[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / runTask

# Function: runTask()

> **runTask**(`bot`, `services`, `m`, `attempts?`, `waitUntil?`): `Promise`\<`boolean`\>

Defined in: [src/runner.ts:31](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/runner.ts#L31)

Runs one task message against the bot. Returns true when a task handled it, false when the name is unknown.

## Parameters

### bot

[`Bot`](../interfaces/Bot.md)

### services

[`RunServices`](../interfaces/RunServices.md)

### m

[`TaskMessage`](../interfaces/TaskMessage.md)

### attempts?

`number` = `1`

### waitUntil?

(`p`) => `void`

## Returns

`Promise`\<`boolean`\>
