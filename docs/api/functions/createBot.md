[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / createBot

# Function: createBot()

> **createBot**(`modules`, `opts?`): [`Bot`](../interfaces/Bot.md)

Defined in: [src/bot.ts:44](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/bot.ts#L44)

Builds the bot from its modules, in order. The order is the consumer's choice (basics first is customary).

## Parameters

### modules

readonly [`BotModule`](../interfaces/BotModule.md)[]

### opts?

[`BotOptions`](../interfaces/BotOptions.md) = `{}`

## Returns

[`Bot`](../interfaces/Bot.md)
