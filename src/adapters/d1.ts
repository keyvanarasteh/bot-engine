/**
 * Optional D1 adapters — the app-side stores workers-lab kept inline, packaged here so a
 * Cloudflare bot gets them in one import. The D1 surface is declared structurally (the real
 * `D1Database`/`D1PreparedStatement` fit as-is); nothing Cloudflare is imported.
 *
 * Tables touched (see `SCHEMA_SQL`): users, profiles, events, sessions, counters, locks,
 * seen_updates — ported from workers-lab `migrations/0001_engine.sql` + `0002_seen_updates.sql`.
 * Web sessions / web identities stay consumer-side (they belong to sign-in, not the bot loop).
 */
import { nowUtc } from '@tgstack/bot-core';
import type { TrackedUser, User, RateLimiter, LockStore, UserStore } from '@tgstack/bot-core';
import type { BroadcastSource } from '../tasks';

// --- structural D1 surface (real @cloudflare/workers-types fit as-is) ---

export interface D1Meta {
  changes?: number | null;
}
export interface D1ExecResult {
  meta: D1Meta;
}
export interface D1Stmt<T = unknown> {
  bind(...values: unknown[]): D1Stmt<T>;
  first<U = T>(): Promise<U | null>;
  all<U = T>(): Promise<{ results?: U[]; meta: D1Meta }>;
  run(): Promise<D1ExecResult>;
}
export interface D1Like {
  prepare(query: string): D1Stmt;
  batch<T = unknown>(statements: D1Stmt[]): Promise<{ results?: T[]; meta: D1Meta }[]>;
}

/** The engine's own tables. Idempotent — run once at deploy (wrangler d1 execute --file). */
export const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS users (
  id          INTEGER PRIMARY KEY,
  chat_id     INTEGER NOT NULL,
  username    TEXT,
  first_name  TEXT,
  last_name   TEXT,
  language    TEXT,
  locale      TEXT,                          -- chosen in /settings; NULL = Telegram's language
  tz_offset   INTEGER NOT NULL DEFAULT 0,    -- minutes east of UTC, set with /tz
  blocked     INTEGER NOT NULL DEFAULT 0,    -- 1 after Telegram says the bot was blocked
  banned      INTEGER NOT NULL DEFAULT 0,    -- 1 = ignored by the bot (unlike blocked, which is the user's choice)
  created_at  INTEGER NOT NULL,              -- unix seconds, like every Bot API time
  seen_at     INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS profiles (
  user_id      INTEGER PRIMARY KEY,
  display_name TEXT,
  email        TEXT,
  settings     TEXT,            -- JSON
  updated_at   INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS events (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id    INTEGER NOT NULL,
  kind       TEXT NOT NULL,
  data       TEXT,              -- JSON
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS events_user ON events (user_id, created_at);
CREATE TABLE IF NOT EXISTS sessions (
  key        TEXT PRIMARY KEY,
  data       TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS counters (
  key  TEXT NOT NULL,
  win  INTEGER NOT NULL,
  hits INTEGER NOT NULL,
  PRIMARY KEY (key, win)
);
CREATE TABLE IF NOT EXISTS locks (
  key   TEXT PRIMARY KEY,
  until INTEGER NOT NULL
);
-- Telegram update ids already handled. Kept in D1, not KV: the free plan allows 100,000 D1 rows
-- written a day against 1,000 KV writes. Swept nightly.
CREATE TABLE IF NOT EXISTS seen_updates (
  update_id INTEGER PRIMARY KEY,
  seen_at   INTEGER NOT NULL
);
`;

// --- UserStore over D1 ---

export interface D1UserStoreOptions {
  /** Load `banned`/`tz_offset` too; default on — the middleware pair and /tz need them. */
  withFullRow?: boolean;
}

const rowToTracked = (r: Record<string, unknown>): TrackedUser => ({
  id: r['id'] as number,
  username: (r['username'] as string | null) ?? null,
  firstName: (r['first_name'] as string | null) ?? null,
  lastName: (r['last_name'] as string | null) ?? null,
  language: (r['language'] as string | null) ?? null,
  locale: (r['locale'] as string | null) ?? null,
  tzOffset: (r['tz_offset'] as number | null) ?? 0,
  blocked: (r['blocked'] as number | null) === 1,
  banned: (r['banned'] as number | null) === 1,
  seenAt: r['seen_at'] as number,
});

/**
 * The `users` table as a `UserStore`. chat_id is the user id: that is the user's private chat,
 * so a broadcast never lands in a group the user happened to write in. Writing to us clears `blocked`.
 */
export class D1UserStore implements UserStore {
  constructor(private readonly db: D1Like) {}

  async upsert(user: User): Promise<TrackedUser | null> {
    const now = nowUtc();
    const row = await this.db
      .prepare(
        `INSERT INTO users (id, chat_id, username, first_name, last_name, language, created_at, seen_at)
         VALUES (?1, ?1, ?2, ?3, ?4, ?5, ?6, ?6)
         ON CONFLICT (id) DO UPDATE SET username = ?2, first_name = ?3, last_name = ?4, language = ?5, seen_at = ?6, blocked = 0
         RETURNING *`,
      )
      .bind(user.id, user.username ?? null, user.first_name, user.last_name ?? null, user.language_code ?? null, now)
      .first<Record<string, unknown>>();
    return row ? rowToTracked(row) : null;
  }

  /** A user who signed in on the web (Login Widget): record or refresh them without touching `blocked`. */
  async ensure(user: User): Promise<TrackedUser | null> {
    const now = nowUtc();
    const row = await this.db
      .prepare(
        `INSERT INTO users (id, chat_id, username, first_name, last_name, created_at, seen_at)
         VALUES (?1, ?1, ?2, ?3, ?4, ?5, ?5)
         ON CONFLICT (id) DO UPDATE SET username = ?2, first_name = ?3, last_name = ?4, seen_at = ?5
         RETURNING *`,
      )
      .bind(user.id, user.username ?? null, user.first_name, user.last_name ?? null, now)
      .first<Record<string, unknown>>();
    return row ? rowToTracked(row) : null;
  }

  async markBlocked(id: number, blocked = true): Promise<void> {
    await this.db.prepare('UPDATE users SET blocked = ? WHERE id = ?').bind(blocked ? 1 : 0, id).run();
  }

  async setLocale(id: number, locale: string | null): Promise<void> {
    await this.db.prepare('UPDATE users SET locale = ? WHERE id = ?').bind(locale, id).run();
  }

  async setTzOffset(id: number, minutes: number): Promise<void> {
    await this.db.prepare('UPDATE users SET tz_offset = ? WHERE id = ?').bind(minutes, id).run();
  }

  async get(id: number): Promise<TrackedUser | null> {
    const row = await this.db.prepare('SELECT * FROM users WHERE id = ?').bind(id).first<Record<string, unknown>>();
    return row ? rowToTracked(row) : null;
  }
}

// --- RateLimiter over D1 (fixed window, atomic in one statement) ---

/** Fixed-window limiter in D1: one atomic upsert per hit. True when still under the limit. */
export class D1RateLimiter implements RateLimiter {
  constructor(private readonly db: D1Like) {}

  async limit(key: string, limit: number, windowSec: number): Promise<boolean> {
    const win = Math.floor(nowUtc() / windowSec);
    const row = await this.db
      .prepare('INSERT INTO counters (key, win, hits) VALUES (?, ?, 1) ON CONFLICT (key, win) DO UPDATE SET hits = hits + 1 RETURNING hits')
      .bind(key, win)
      .first<{ hits: number }>();
    return (row?.hits ?? 1) <= limit;
  }
}

// --- LockStore over D1 (one-shot lock; an expired lock can be taken again) ---

export class D1LockStore implements LockStore {
  constructor(private readonly db: D1Like) {}

  async acquire(key: string, ttlSec: number, nowSec: number): Promise<boolean> {
    const row = await this.db
      .prepare('INSERT INTO locks (key, until) VALUES (?1, ?2) ON CONFLICT (key) DO UPDATE SET until = ?2 WHERE locks.until <= ?3 RETURNING until')
      .bind(key, nowSec + ttlSec, nowSec)
      .first();
    return row !== null;
  }

  async release(key: string): Promise<void> {
    await this.db.prepare('DELETE FROM locks WHERE key = ?').bind(key).run();
  }
}

// --- update de-dup over D1 (atomic INSERT OR IGNORE, unlike the KV best-effort claim) ---

export class D1Seen {
  constructor(private readonly db: D1Like, private readonly ttlSeconds = 86_400) {}

  /** Claim an update id. false = it was handled before. A database error lets the update through. */
  async claim(updateId: number): Promise<boolean> {
    try {
      const res = await this.db
        .prepare('INSERT INTO seen_updates (update_id, seen_at) VALUES (?, ?) ON CONFLICT(update_id) DO NOTHING')
        .bind(updateId, nowUtc())
        .run();
      return (res.meta.changes ?? 0) > 0;
    } catch {
      return true;
    }
  }

  /** Nightly: Telegram retries for at most a day. */
  async sweep(): Promise<number> {
    const res = await this.db.prepare('DELETE FROM seen_updates WHERE seen_at < ?').bind(nowUtc() - this.ttlSeconds).run();
    return res.meta.changes ?? 0;
  }
}

// --- broadcast source + sweeps ---

/** `users WHERE blocked = 0 AND id > ?` — the broadcast task's recipient pages. */
export function d1BroadcastSource(db: D1Like): BroadcastSource {
  return {
    async next(afterId, limit) {
      const { results } = await db
        .prepare('SELECT id, chat_id FROM users WHERE blocked = 0 AND id > ? ORDER BY id LIMIT ?')
        .bind(afterId, limit)
        .all<{ id: number; chat_id: number }>();
      return (results ?? []).map((r) => ({ id: r.id, chatId: r.chat_id }));
    },
  };
}

/** Sweeps for `createCleanupTask`: old counters, expired locks, expired sessions, seen updates. */
export function d1Sweeps(db: D1Like, seen?: D1Seen): {
  counters: () => Promise<number>;
  locks: () => Promise<number>;
  sessions: () => Promise<number>;
  seen?: () => Promise<number>;
} {
  return {
    counters: async () => {
      const res = await db.prepare('DELETE FROM counters WHERE win < ?').bind(Math.floor(nowUtc() / 86_400) - 2).run(); // windows are never longer than a day
      return res.meta.changes ?? 0;
    },
    locks: async () => {
      const res = await db.prepare('DELETE FROM locks WHERE until <= ?').bind(nowUtc()).run();
      return res.meta.changes ?? 0;
    },
    sessions: async () => {
      const res = await db.prepare('DELETE FROM sessions WHERE expires_at <= ?').bind(nowUtc()).run();
      return res.meta.changes ?? 0;
    },
    ...(seen ? { seen: () => seen.sweep() } : {}),
  };
}
