# Architecture

## Shape: a modular monolith

A single Next.js application, not a set of services. Modularity comes from
clear internal boundaries, not network boundaries — there is no separate
backend, queue, or cache to operate, deploy, or reason about failures
across. See [ADR 0001](adr/0001-modular-monolith.md).

## Layers

```
src/
  app/          delivery layer — routes, layouts, route handlers
  modules/      domain + application logic, one directory per feature area
  components/   shared, presentation-only UI (ui/ = shadcn primitives)
  server/       infrastructure: db, ai, env, observability
  shared/       genuinely cross-domain code (errors, small utils)
```

**`app` is the delivery layer, not the business-logic layer.** Route
handlers and Server Components call into `modules/*` and `server/*`; they
should stay thin — routing, request/response shaping, and composing calls,
not domain logic.

**`modules/*` owns domain and application logic**, one directory per
feature area (`sources`, `investigations`, `retrieval`, `evaluations`, plus
`example` as a template). Each module should be understandable on its own:
its types, its logic, its tests, and a short README stating what it owns
and what it explicitly does not do yet.

**`server/*` holds infrastructure implementations** — the database client,
the AI provider boundary, environment validation, and logging. Nothing
under `server/` should leak into a Client Component; server-only modules
import the `server-only` package to make that boundary enforced by the
bundler, not just by convention.

**`shared/*` is for code that is genuinely cross-domain** — normalized
errors, and small utilities like `cn()`. It is deliberately not a general
`utils` dumping ground; if something only serves one module, it belongs in
that module.

## Rules that keep the boundaries real

- Server Components are the default. Client Components exist only where
  browser state, effects, or event handlers require them (currently: none
  in the landing page; `error.tsx` is a client boundary because Next.js
  requires it).
- No circular dependencies between `modules/*` directories. If two modules
  need to share something, promote it to `shared/*` only if it's truly
  cross-domain, or make one module explicitly depend on the other via export.
- No broad barrel exports (e.g. a root `src/index.ts` re-exporting
  everything) — each module's `index.ts`, where present, exports only that
  module's intended public surface.
- Database and AI access are server-only. `src/server/db/client.ts` and
  everything under `src/server/ai/` guard themselves with `import
"server-only"`.

## Data flow (today)

The only end-to-end flow that exists today is the health check:
`GET /api/health` → `server/env` (configuration presence only) →
`server/observability` (request id) → JSON response. It does not touch the
database or an AI provider — see
[ADR 0002](adr/0002-vercel-and-portable-postgres.md) for why the database
layer is designed to stay decoupled from any specific host, and
[ADR 0004](adr/0004-bounded-ai-orchestration.md) for the AI boundary.

## Where product logic will go (not built yet)

- `modules/sources` — representing and (eventually) ingesting the Phase 1
  evidence corpus.
- `modules/retrieval` — vector/hybrid/issue-aware search over that corpus,
  enforcing visibility and source filters before returning evidence.
- `modules/investigations` — orchestrating retrieval + `server/ai` into one
  of the three outcomes, bounded and inspectable rather than an open-ended
  agent loop.
- `modules/evaluations` — comparing retrieval strategies against a labeled
  question set.
