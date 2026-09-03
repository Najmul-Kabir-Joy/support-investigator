# Testing

## Layers

- **Unit tests** (Vitest) — pure utility and domain logic. Fast,
  deterministic, no network access. Colocated with source as `*.test.ts`.
- **Component tests** (Vitest + React Testing Library) — test behavior and
  accessibility (roles, labels, disabled state), not implementation
  details like class names or internal state. Colocated as `*.test.tsx`.
- **Integration tests** — route handlers are tested by importing and
  calling them directly (see `src/app/api/health/route.test.ts`); no test
  in this repository contacts a real database or a paid AI API.
  `msw` is installed and reserved for the point where a real network
  boundary (an AI provider call, an external retrieval source) needs
  mocking — it isn't wired into any test yet because nothing makes a real
  network call today.
- **End-to-end tests** (Playwright) — `tests/e2e/smoke.spec.ts` covers the
  landing page and the health endpoint against a real production build.
  Kept intentionally small; expand it as the investigation workflow
  becomes real.

## Running tests

```bash
pnpm test              # unit + component, single run
pnpm test:watch        # unit + component, watch mode
pnpm test:coverage     # unit + component, with coverage
pnpm test:e2e          # Playwright, builds and boots the app itself
pnpm test:e2e:ui       # Playwright's UI runner
```

## Environment note: `server-only` is mocked in tests

The `server-only` package throws unconditionally unless it's resolved
under Next.js's `"react-server"` export condition — that's a Next.js
build-time mechanism, not a `window`/jsdom check, and Vitest doesn't set
that condition up. `vitest.setup.ts` mocks `server-only` to a no-op so any
module guarded by `import "server-only"` stays unit-testable; the real
guard still applies wherever Next.js actually bundles the app. Files
touching Node-only APIs (like `crypto.randomUUID`, `pg`) still use
`// @vitest-environment node` as a matter of running the right environment
for non-DOM code, not to work around `server-only`.

## Coverage thresholds

v8 coverage thresholds are set to 60% lines/statements/functions and 50%
branches — a floor, not a target. The goal is catching regressions in code
that already has meaningful tests, not rewarding tests written to hit a
number. There is no 100% requirement: a support-engineer copilot's hardest
problems (retrieval quality, hallucination, prompt injection) aren't
caught by coverage percentage anyway — they need the evaluation harness in
`modules/evaluations`, which doesn't exist yet. Raise these thresholds as
real product modules land with their own test suites.

## Determinism and network isolation

- The `FakeAIProvider` is deterministic by construction (no randomness, no
  I/O) so any test exercising it is reproducible.
- `pnpm build`, `pnpm test`, and `pnpm test:coverage` all succeed with no
  `DATABASE_URL` and no AI provider credentials set — verified manually as
  part of this foundation's setup and enforced going forward by never
  making environment variables required in `server/env`.
- Tests are safe to run in parallel: no test writes to a shared file or
  database, and environment-variable-mutating tests restore what they
  changed in `afterEach`.
