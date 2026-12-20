[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / runSchedules

# Function: runSchedules()

> **runSchedules**(`bot`, `services`, `tick`, `waitUntil?`): `Promise`\<`void`\>

Defined in: [src/schedules.ts:18](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/schedules.ts#L18)

Runs every job on the cron, then the engine's own cleanup enqueue when it is the nightly slot.

## Parameters

### bot

[`Bot`](../interfaces/Bot.md)

### services

[`EngineServices`](../interfaces/EngineServices.md)

### tick

[`ScheduleTick`](../interfaces/ScheduleTick.md)

### waitUntil?

(`p`) => `void`

## Returns

`Promise`\<`void`\>
