# 0003 — Drizzle migrations, generated and committed

## Status

Accepted.

## Context

Schema changes need to be reviewable, reproducible, and safe to apply to a
hosted production database without surprises. "Push"-based migration tools
(including Drizzle's own `db push`) infer and apply schema diffs directly
against a database — convenient for prototyping, but they skip the
review step and can behave unexpectedly against a database with existing
data.

## Decision

- Use Drizzle ORM for schema definition and querying.
- Use `drizzle-kit generate` to produce SQL migration files from schema
  changes; commit the generated SQL under `drizzle/`.
- Apply migrations explicitly via `pnpm db:migrate`
  (`src/server/db/migrate.ts`) — never automatically at application
  startup.
- Model `CREATE EXTENSION IF NOT EXISTS vector` as a hand-written "custom"
  migration, since PostgreSQL extensions aren't representable in Drizzle's
  TypeScript schema.
- Ship one minimal system table (`app_metadata`) purely to prove the
  generate → commit → migrate pipeline works end-to-end through Drizzle,
  not raw SQL — not as the start of the product schema.

## Consequences

- Every schema change has a reviewable SQL diff in version control.
- Production deploys can never accidentally run an unreviewed migration as
  a side effect of deploying — migrating is a deliberate, separate step.
- `db push` is intentionally not used or scripted anywhere in this
  repository, including for local development, so the generate/review
  habit is established from day one.
