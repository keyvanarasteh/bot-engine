[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / NAME

# Variable: NAME

> `const` **NAME**: `"@tgstack/bot-engine"` = `"@tgstack/bot-engine"`

Defined in: [src/index.ts:10](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/index.ts#L10)

@tgstack/bot-engine — the module system over @tgstack/bot-core: `defineModule`,
`createBot` (validation + assembly), the task queue, cron fan-out, the broadcast
and cleanup tasks, and setup helpers. Optional D1 adapters live at `./adapters/d1`.

Ported from workers-lab `workers-engine` `engine/`, `tasks/`, `schedules/` and
`lib/`; the env + D1 coupling became the `EngineServices` bag, and Mini App
endpoints / web sign-in stay consumer-side (they belong to the app, not the engine).
