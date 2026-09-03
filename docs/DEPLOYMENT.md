# Deployment

## Target platform

- **Web application:** Vercel.
- **Hosted database:** Supabase PostgreSQL (any standard PostgreSQL host
  works — see below).
- **CI:** GitHub Actions (`.github/workflows/ci.yml`).

## Why this isn't Supabase-locked

The application talks to PostgreSQL through `pg` (node-postgres) and
Drizzle ORM — a standard connection string, not a Supabase-specific SDK.
Supabase Auth, Storage, Edge Functions, and Realtime are not used or
required. Moving to a different PostgreSQL provider (Neon, RDS, a
self-hosted instance) means changing `DATABASE_URL` — no code changes.

## Deploying to Vercel

1. Import the repository into Vercel.
2. Set environment variables in the Vercel project settings (see
   `.env.example` for the full list). None are required for the build to
   succeed — `DATABASE_URL` and the AI provider keys are validated as
   optional in `src/server/env/env.ts`.
3. Deploy. The build runs `pnpm build`, which does not connect to a
   database or call an AI provider.

## Database migrations in production

Migrations are **never** run automatically at application startup. Run
`pnpm db:migrate` yourself — locally against the production connection
string, from a CI job you trigger deliberately, or from Vercel's CLI —
as its own reviewed step, separate from deploying the app. This avoids a
bad deploy silently running an unreviewed schema change.

## Supabase setup (recommended hosted provider)

1. Create a Supabase project.
2. Enable the `vector` extension from the Supabase dashboard, or rely on
   `drizzle/0000_enable_pgvector.sql` when you run `pnpm db:migrate`.
3. Copy the connection string (session mode, not the pooler's transaction
   mode, for running migrations) into `DATABASE_URL`.

## What's not deployment-ready yet

There is no retrieval, ingestion, or investigation workflow to deploy yet
— this phase ships the landing page, the health endpoint, and the
foundation described in `docs/PROJECT_BRIEF.md`. Deploying today gives you
a working health check and an honestly-labeled "early experiment" landing
page, nothing more.
