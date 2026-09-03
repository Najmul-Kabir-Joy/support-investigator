# Development

## Prerequisites

- Node.js 24 (see `.nvmrc`)
- pnpm 9.15.0 (pinned via `packageManager` in `package.json`; run via
  `corepack enable` so the pinned version is used automatically)
- Docker (optional, for a local Postgres + pgvector database)

## Setup

```bash
corepack enable
pnpm install
cp .env.example .env.local
```

`pnpm install` alone is enough to run `pnpm dev` and the landing page — no
environment variables are required for the app to build or start.

## Local database

```bash
docker compose up -d
pnpm db:migrate
```

This starts `pgvector/pgvector:pg17` on `localhost:5432` with credentials
matching `.env.example`. See `docs/DEVELOPMENT.md#database-workflow` below
for the full migration workflow.

## Common commands

| Command                                                | Purpose                                                 |
| ------------------------------------------------------ | ------------------------------------------------------- |
| `pnpm dev`                                             | Start the dev server                                    |
| `pnpm build`                                           | Production build (no live DB/AI call required)          |
| `pnpm start`                                           | Run the production build                                |
| `pnpm lint` / `pnpm lint:fix`                          | ESLint                                                  |
| `pnpm format` / `pnpm format:check`                    | Prettier                                                |
| `pnpm typecheck`                                       | `tsc --noEmit`                                          |
| `pnpm test` / `pnpm test:watch` / `pnpm test:coverage` | Vitest                                                  |
| `pnpm test:e2e` / `pnpm test:e2e:ui`                   | Playwright                                              |
| `pnpm db:generate`                                     | Generate a SQL migration from `src/server/db/schema.ts` |
| `pnpm db:migrate`                                      | Apply committed migrations from `drizzle/`              |
| `pnpm db:studio`                                       | Drizzle Studio against your local database              |
| `pnpm validate`                                        | Everything CI runs, minus the Playwright job            |

## Database workflow

1. Change `src/server/db/schema.ts`.
2. Run `pnpm db:generate` — this writes a new, reviewable SQL file under
   `drizzle/`.
3. Read the generated SQL. Commit it alongside the schema change.
4. Apply it locally with `pnpm db:migrate`.
5. In hosted environments (including Supabase), run `pnpm db:migrate`
   yourself as a deliberate step — the application **never** runs
   migrations automatically at startup.

Extensions (like `vector`) aren't representable in Drizzle's TypeScript
schema, so they ship as a hand-written "custom" migration
(`drizzle-kit generate --custom`) rather than a generated one. See
`drizzle/0000_enable_pgvector.sql`.

## Dependency updates: Dependabot, not Renovate

Dependabot was chosen over Renovate because it needs no extra GitHub App
install and its grouping/scheduling is sufficient for a single-maintainer
repository. Renovate's extra configurability isn't worth its setup cost
here; revisit if that changes.

## Editor setup

Any editor with an ESLint + Prettier extension works. `.editorconfig`
covers the baseline (indentation, line endings) editors that don't run
Prettier will still respect.
