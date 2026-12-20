[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / botWebhookInSync

# Function: botWebhookInSync()

> **botWebhookInSync**(`info`, `bot`, `expected`): `boolean`

Defined in: [src/setup.ts:24](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/setup.ts#L24)

True when the live webhook matches what this bot would set (url + secret + allowed updates).

## Parameters

### info

#### allowed_updates?

`string`[]

#### pending_update_count?

`number`

#### secret_token?

`string`

#### url?

`string`

### bot

[`Bot`](../interfaces/Bot.md)

### expected

#### secretToken?

`string`

#### url

`string`

## Returns

`boolean`
