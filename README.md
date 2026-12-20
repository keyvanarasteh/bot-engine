<p align="center">
  <img src="assets/cover.png" alt="@tgstack/bot-engine" width="100%" />
</p>
<!-- COVER_IMAGE_PROMPT: Apple-style minimalist product hero cover (16:9, 1600x900) on a pure #000000 black background: small crisp eyebrow "MODULES & QUEUES" above a bold tight-tracked #F5F5F7 SF Pro sans-serif title "@tgstack/bot-engine", and below it minimalist vector modular tiles and a cron arc in crisp white hairlines and #0071E3 Apple blue accent, ultra-clean Apple keynote aesthetic -->

# @tgstack/bot-engine

[![PR checks](https://github.com/keyvanarasteh/bot-engine/actions/workflows/pr.yml/badge.svg)](https://github.com/keyvanarasteh/bot-engine/actions/workflows/pr.yml)
[![Publish](https://github.com/keyvanarasteh/bot-engine/actions/workflows/publish.yml/badge.svg)](https://github.com/keyvanarasteh/bot-engine/actions/workflows/publish.yml)
[![npm](https://img.shields.io/npm/v/@tgstack/bot-engine.svg)](https://www.npmjs.com/package/@tgstack/bot-engine)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![GitHub](https://img.shields.io/github/stars/keyvanarasteh/bot-engine?style=flat)](https://github.com/keyvanarasteh/bot-engine)

Modular bot engine on @tgstack/bot-core: defineModule/createBot, task queue + runner, cron fan-out, broadcast/cleanup, and D1 adapters.

## Why

Scaling a bot beyond a single command file requires isolated feature modules, background task queues, scheduled crons, and database adapters. @tgstack/bot-engine adds those seams cleanly on top of @tgstack/bot-core.

## Install

```bash
bun add @tgstack/bot-engine
# or
npm install @tgstack/bot-engine
```

## Abilities

| Module / Feature | Description |
| --- | --- |
| `Module System` | defineModule and createBot for composable bot features |
| `Task Queue & Cron` | Background job runner and cron fan-out scheduler |
| `Broadcast & Cleanup` | Throttled user broadcasts and stale-state cleanup |
| `./adapters/d1` | Cloudflare D1 storage adapters for sessions, users, and tasks |

## Development

```bash
bun install
bun run typecheck
bun run test
bun run build
```

## Publishing

```bash
npm login
npm publish --access public
```

Or trigger the **Publish Package** GitHub Actions workflow (`.github/workflows/publish.yml`) with npm Trusted Publishing (OIDC) or `NPM_TOKEN`.

## License

MIT License. See [LICENSE](LICENSE).
