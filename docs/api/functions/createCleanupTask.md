[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / createCleanupTask

# Function: createCleanupTask()

> **createCleanupTask**(`sweeps?`): [`Task`](../type-aliases/Task.md)\<`Record`\<`string`, `never`\>\>

Defined in: [src/tasks.ts:59](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/tasks.ts#L59)

Nightly (the 03:00 UTC cron): run every module's `cleanup` plus the injected sweeps. One module
failing is logged; the others still run. TTL stores (KV) self-expire — pass sweeps only for
stores that need an explicit delete (D1 adapters ship `d1Sweeps`).

## Parameters

### sweeps?

[`Sweeps`](../type-aliases/Sweeps.md) = `{}`

## Returns

[`Task`](../type-aliases/Task.md)\<`Record`\<`string`, `never`\>\>
