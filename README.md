# Public npm / Bun Plan: `@tgstack/bot-engine`

- **Source**: `packages/bot-engine`
- **Tier**: 2 (Bot framework ecosystem)
- **Internal dependencies**: `@tgstack/bot-core`
- **Exports**: `.`, `./adapters/d1`

## Why publish
Adds modular bot composition (`defineModule`/`createBot`), task queue + runner, cron fan-out, broadcast/cleanup, and D1 adapters on top of `@tgstack/bot-core`.

## Publish checklist
- [ ] Publish `@tgstack/bot-core` first and pin its semver range in `publish-prep.mjs`.
- [ ] Write a dedicated `packages/bot-engine/README.md`.
- [ ] Add `license` (`MIT`), `keywords`, `homepage`, and `description` in `tools/publish-prep.mjs`.
- [ ] Emit `dist/*.js` + `dist/*.d.ts` for `.` and `./adapters/d1`.
- [ ] Set `publishConfig: { "registry": "https://registry.npmjs.org", "access": "public" }`.
