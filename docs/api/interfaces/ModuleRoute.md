[**@tgstack/bot-engine**](../README.md)

***

[@tgstack/bot-engine](../README.md) / ModuleRoute

# Interface: ModuleRoute\<E\>

Defined in: [src/module.ts:31](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L31)

An HTTP route of a module, mounted by the consumer wherever it mounts routes
(with @tgstack/edge: `router.on(r.method, '/m/<module><r.path>', r.handler)`).
Authenticate it yourself. The env type is the consumer's — module closures carry their services.

## Type Parameters

### E

`E` = `unknown`

## Properties

### handler

> **handler**: (`req`, `env`, `ctx`, `params`) => `Response` \| `Promise`\<`Response`\>

Defined in: [src/module.ts:34](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L34)

#### Parameters

##### req

`Request`

##### env

`E`

##### ctx

[`RouteExecutor`](RouteExecutor.md)

##### params

`Record`\<`string`, `string`\>

#### Returns

`Response` \| `Promise`\<`Response`\>

***

### method

> **method**: `"GET"` \| `"POST"` \| `"PUT"` \| `"DELETE"`

Defined in: [src/module.ts:32](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L32)

***

### path

> **path**: `string`

Defined in: [src/module.ts:33](https://github.com/keyvanarasteh/bot-engine/blob/65a90538b870ce7ee070bee2d1a28cd00f1e3803/src/module.ts#L33)
