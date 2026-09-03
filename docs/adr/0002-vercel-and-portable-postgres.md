# 0002 — Vercel + portable PostgreSQL/Supabase

## Status

Accepted.

## Context

The project needs an inexpensive, low-maintenance hosting story for a
portfolio project, plus a PostgreSQL database with pgvector for future
retrieval work. Supabase is the natural recommendation for hosted Postgres
with pgvector, but coupling directly to Supabase's client SDKs (Auth,
Storage, Realtime) would make the database provider a hard dependency
instead of a swappable detail.

## Decision

- Deploy the web application to Vercel.
- Use Supabase as the _recommended_ hosted PostgreSQL provider, accessed
  through a standard PostgreSQL connection string via `pg` and Drizzle ORM
  — not through `@supabase/supabase-js` or any Supabase-specific client.
- Do not use Supabase Auth, Storage, Edge Functions, or Realtime.
- Provide a Docker Compose PostgreSQL (with pgvector) service for local
  development so nothing requires a hosted account to develop against.

## Consequences

- Switching PostgreSQL providers later (Neon, RDS, self-hosted) is a
  connection-string change, not a rewrite.
- We give up Supabase-specific conveniences (e.g. built-in auth) — but
  those aren't needed today (see Non-goals in `docs/PROJECT_BRIEF.md`) and
  adopting them would be a deliberate future decision with its own ADR.
- Vercel's build must never require a live database connection (see
  `docs/DEPLOYMENT.md`); this is enforced by making every database-related
  environment variable optional at the schema level.
