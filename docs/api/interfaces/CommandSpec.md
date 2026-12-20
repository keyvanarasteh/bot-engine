[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / CommandSpec

# Interface: CommandSpec

Defined in: [src/module.ts:10](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L10)

A command for the menus (setMyCommands) and /help, with its description in each locale.

## Properties

### admin?

> `optional` **admin?**: `boolean`

Defined in: [src/module.ts:15](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L15)

admin-only commands are left out of the public menu and /help

***

### command

> **command**: `string`

Defined in: [src/module.ts:12](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L12)

1–32 characters: a–z, 0–9, _ (Telegram's rule)

***

### description

> **description**: `Record`\<`string`, `string`\>

Defined in: [src/module.ts:13](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L13)
