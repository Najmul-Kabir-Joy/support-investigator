# Architecture and dependency boundaries

Full rationale in `docs/ARCHITECTURE.md`. This file is the enforceable
rule set.

## Layer rules

- `src/app/*` is the delivery layer only: routing, request/response
  shaping, composing calls into `modules/*` and `server/*`. No domain
  logic, no direct database queries, no direct AI provider calls in a
  route handler or Server Component body — call into `modules/*` or
  `server/*` instead.
- `src/modules/*` owns domain and application logic, one directory per
  feature area. A module should be understandable from its own README +
  types + service files without reading the rest of the app.
- `src/server/*` holds infrastructure implementations (db, ai, env,
  observability). Anything here that touches a secret, a database
  connection, or an AI credential must `import "server-only"` at the top
  of the file.
- `src/shared/*` is for code that is genuinely cross-domain (currently:
  `errors`, `utils/cn.ts`). Before adding something here, check whether it
  actually serves more than one module — if not, it belongs in that
  module.

## Dependency direction

- `app` → `modules` / `server` — never the reverse.
- `modules/*` may depend on `server/*` and `shared/*`. Avoid one
  `modules/*` directory importing from another unless there's a clear,
  named reason (e.g. `investigations` depending on `retrieval`); never a
  circular dependency between two module directories.
- `server/*` may depend on `shared/*`, not on `modules/*`.
- Client Components must not import from `server/*`. If you need
  server-only data in a Client Component, pass it as props from a Server
  Component parent.

## Adding a new directory or abstraction

- Don't create a new top-level directory under `src/` without updating
  `docs/ARCHITECTURE.md` and, if it changes a boundary, an ADR.
- Don't add a queue, cache, separate service, repository pattern, factory,
  or other structural abstraction without a concrete, current requirement
  driving it. "We might need this later" is not a reason — see the
  "Required technology" / "Do not add" lists in `docs/PROJECT_BRIEF.md`
  and the original spec they came from.
- Don't create a broad barrel export (a root `index.ts` re-exporting
  everything, or a barrel that would introduce a dependency cycle). A
  narrow `index.ts` for one module's intended public surface (e.g.
  `server/ai/index.ts`) is fine.
- Don't create an empty class, interface, or "placeholder" implementation
  just to satisfy a pattern. A module with nothing to implement yet gets a
  README explaining what it will own — not a stub.
