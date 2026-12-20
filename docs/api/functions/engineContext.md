[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / engineContext

# Function: engineContext()

> **engineContext**(`bot`, `services`, `opts?`): [`BotContext`](../interfaces/BotContext.md)

Defined in: [src/context.ts:39](https://github.com/keyvanarasteh/bot-engine/blob/master/src/context.ts#L39)

One engine context per webhook request / task run / schedule tick.

## Parameters

### bot

[`Bot`](../interfaces/Bot.md)

### services

[`EngineServices`](../interfaces/EngineServices.md)

### opts?

#### update?

`Update`

#### waitUntil?

(`p`) => `void`

## Returns

[`BotContext`](../interfaces/BotContext.md)
