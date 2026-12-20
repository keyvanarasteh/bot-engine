[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / Sweeps

# Type Alias: Sweeps

> **Sweeps** = `Record`\<`string`, () => `Promise`\<`number` \| `Record`\<`string`, `number`\>\>\>

Defined in: [src/tasks.ts:52](https://github.com/keyvanarasteh/bot-engine/blob/master/src/tasks.ts#L52)

Optional per-store sweeps (counters, locks, seen rows…) that run before the module hooks.
