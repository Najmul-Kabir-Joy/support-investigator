# AI Support Investigator

An internal copilot for technical-support engineers. It investigates a
customer's technical question against product documentation,
troubleshooting guides, release notes, known issues, and public issue
trackers, and produces one of three outcomes:

1. An evidence-backed suggested answer with citations.
2. Targeted clarifying questions when information is missing.
3. An engineering-ready escalation summary when the issue can't be
   resolved safely from available evidence.

**This is an early, public, open-source experiment — not production
software.** See `docs/PROJECT_BRIEF.md` for the full product context.

## Phase 1 scope

Phase 1 targets one public open-source developer product, using only its
publicly available documentation, release notes, known issues, and public
issue tracker. See `docs/PROJECT_BRIEF.md` and
`docs/adr/0005-public-oss-corpus-phase-1.md`.

## Non-goals

No authentication, billing, multi-tenancy, private-code integrations, or
ticketing-platform integrations — now or as a near-term plan. No
crawling, embeddings, retrieval, or investigation workflow exists yet: see
"Current implementation status" below.

## Architecture summary

A single Next.js modular monolith — one deployable, clear internal
boundaries (`app` delivery layer, `modules` domain logic, `server`
infrastructure, `shared` genuinely cross-cutting code). Full detail in
`docs/ARCHITECTURE.md`; the reasoning behind it in `docs/adr/`.

## Technology stack

Next.js 16 (App Router) · React 19 · TypeScript 5.9 (strict) · Tailwind
CSS 4 · shadcn/ui foundations · Lucide icons · PostgreSQL + pgvector ·
Drizzle ORM/Kit · Zod · Vercel AI SDK (interface only, not yet wired to a
real provider) · Vitest + React Testing Library · Playwright · ESLint
(flat config) + Prettier · Husky + lint-staged · GitHub Actions.

See `docs/PROJECT_BRIEF.md` for two deliberate version deviations from
"always newest": TypeScript pinned to 5.9.3 (not 7.x, for
`typescript-eslint` compatibility) and ESLint pinned to 9.39.5 (not 10.x,
because `eslint-config-next`'s bundled React/a11y plugins don't yet
support ESLint 10's rule-context API — confirmed by actually running the
linter, not just reading peer ranges).

## Local setup

```bash
corepack enable
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000. No environment variables are required to run
the landing page or the health check.

## Environment variables

See `.env.example` for the full list and `docs/DEVELOPMENT.md` for how
they're validated. Everything except `NODE_ENV` is optional — the app
builds and runs without a database or AI provider configured.

## Database setup

```bash
docker compose up -d   # local PostgreSQL + pgvector
pnpm db:migrate
```

See `docs/DEVELOPMENT.md#database-workflow` for the generate → review →
commit → migrate workflow, and `docs/adr/0003-drizzle-migrations.md` for
why migrations are generated and committed rather than pushed.

## Available commands

| Command                                                   | Purpose                                        |
| --------------------------------------------------------- | ---------------------------------------------- |
| `pnpm dev`                                                | Start the dev server                           |
| `pnpm build` / `pnpm start`                               | Production build / run                         |
| `pnpm lint` / `pnpm lint:fix`                             | ESLint                                         |
| `pnpm format` / `pnpm format:check`                       | Prettier                                       |
| `pnpm typecheck`                                          | `tsc --noEmit`                                 |
| `pnpm test` / `pnpm test:watch` / `pnpm test:coverage`    | Vitest                                         |
| `pnpm test:e2e` / `pnpm test:e2e:ui`                      | Playwright                                     |
| `pnpm db:generate` / `pnpm db:migrate` / `pnpm db:studio` | Drizzle                                        |
| `pnpm validate`                                           | Format check + lint + typecheck + test + build |

## Testing

Unit/component tests (Vitest + RTL), a small Playwright smoke suite, and
coverage thresholds set as a floor rather than a target. Full explanation,
including why some tests pin `// @vitest-environment node`, in
`docs/TESTING.md`.

## Deployment

Vercel (app) + Supabase or any standard PostgreSQL (database), via a
portable connection string — not Supabase-specific client APIs. Full
detail in `docs/DEPLOYMENT.md`.

## Security boundary

HTTP security headers, Zod validation at every external boundary,
server-only enforcement for database/AI modules, normalized error
responses with no stack traces, and secret-safe structured logging.
Product-specific risks that are **not** solved yet (prompt injection via
retrieved documents, hallucinated citations, and others) are documented
honestly in `docs/SECURITY_AND_PRIVACY.md` rather than hidden. Report
vulnerabilities per `SECURITY.md`.

## Current implementation status

Implemented in this foundation:

- Landing page (responsive, light/dark via `prefers-color-scheme`,
  accessible, honestly labeled as an early experiment).
- `GET /api/health` — reports process uptime and configuration presence,
  never opens a live database connection or calls an AI provider.
- Environment validation (`src/server/env`), split server/public.
- Database connection + migration plumbing, with one system table
  proving the workflow (`src/server/db`).
- `AIProvider` interface + deterministic `FakeAIProvider`
  (`src/server/ai`).
- Normalized error model (`src/shared/errors`).
- Structured logging boundary (`src/server/observability`).
- One example feature-module boundary (`src/modules/example`).
- Unit/component tests, a Playwright smoke test, and CI.

Not implemented: crawling, embeddings, retrieval, issue ingestion,
investigation workflow, authentication, a real AI provider call, and the
product database schema. See `docs/PROJECT_BRIEF.md` for the complete
list.

## Roadmap

1. Choose the Phase 1 open-source product and build `modules/sources`
   ingestion for its documentation.
2. Documentation-only vector retrieval in `modules/retrieval`.
3. Add release notes with hybrid (vector + full-text) retrieval.
4. Add public issues to retrieval.
5. Build `modules/evaluations` to compare the above against a labeled
   question set, and evaluate reranking.
6. Build the bounded `modules/investigations` orchestration and a real,
   functional investigation UI.

## Contributing

See `CONTRIBUTING.md`. This is currently a single-maintainer project; no
license has been chosen yet (see `LICENSE`).

## License

No license has been chosen yet — see `LICENSE`. All rights reserved until
that decision is made.
