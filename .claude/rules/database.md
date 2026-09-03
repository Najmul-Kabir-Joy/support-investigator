# Database and migration rules

Full workflow in `docs/DEVELOPMENT.md#database-workflow`; rationale in
`docs/adr/0003-drizzle-migrations.md`.

- Schema is defined in `src/server/db/schema.ts` (Drizzle). Never hand-edit
  a file under `drizzle/` after it's generated except for a deliberate
  "custom" migration (extensions, data backfills) created via
  `drizzle-kit generate --custom` — and say explicitly in the PR/commit
  that it's a custom migration and why.
- Every schema change: edit `schema.ts` → `pnpm db:generate` → read the
  generated SQL → commit it. Don't write migration SQL by hand for a
  schema change that Drizzle can generate.
- **Never use `drizzle-kit push` (schema push) as a migration strategy**,
  in this codebase or in instructions to a user — not for production, not
  as a local shortcut that becomes a habit.
- Application code must never run a migration automatically. Migrations
  run only via `pnpm db:migrate`
  (`src/server/db/migrate.ts`), invoked deliberately.
- Database access is server-only: only code under `src/server/db/` opens a
  connection, and it must `import "server-only"`. Don't reach for `pg` or
  Drizzle directly from `app/` or `modules/*` — go through
  `src/server/db/client.ts`'s `getDb()`.
- `getDb()`/the connection pool must stay lazy — created on first real use,
  not at module import time. This is what lets `pnpm build`, the health
  check, and most tests run without `DATABASE_URL` set. Don't refactor
  this into an eagerly-created singleton.
- All queries go through Drizzle's query builder (parameterized by
  construction) — never build SQL by string concatenation with
  interpolated user input.
- Store all timestamps in UTC (`timestamp(..., { withTimezone: true })`,
  as in `appMetadata.updatedAt`) — don't introduce a naive/local timestamp
  column.
- Add explicit constraints and indexes when a real query pattern justifies
  them — not speculatively for a table that doesn't have real read
  patterns yet.
- **Retrieval queries (once `modules/retrieval` exists) must enforce
  visibility and source filters before returning evidence** — this is a
  query-construction rule for that future code, not optional hardening
  added after the fact.
- No product schema is designed yet beyond `app_metadata` (a
  proof-of-workflow table, not a product table — see the ADR). Don't
  start modeling `sources`/`retrieval`/`investigations` tables without
  being asked to; that's a scope decision for whoever starts that module.
