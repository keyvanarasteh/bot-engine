[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / ENGINE\_CRON

# Variable: ENGINE\_CRON

> `const` **ENGINE\_CRON**: `"0 3 * * *"` = `'0 3 * * *'`

Defined in: [src/schedules.ts:10](https://github.com/keyvanarasteh/bot-engine/blob/master/src/schedules.ts#L10)

The engine's own slot: on this cron it enqueues the `cleanup` task, if some module registered one.
