# Testing standards

Full explanation in `docs/TESTING.md`. This file is the rule set for
writing new tests.

- Match the layer to what you're testing:
  - Pure logic / domain code → Vitest unit test, colocated (`*.test.ts`).
  - A component → Vitest + React Testing Library, colocated
    (`*.test.tsx`). Test roles, labels, and disabled/enabled state — not
    class names or internal component state.
  - A route handler or a boundary that touches infrastructure → an
    integration-style test that imports and calls it directly (see
    `src/app/api/health/route.test.ts`), not a real HTTP request against a
    running server.
  - A cross-page flow (landing page renders, health check responds) →
    Playwright, `tests/e2e/`. Keep this suite small; it's a smoke suite,
    not the primary coverage mechanism.
- **Never contact a real database or a paid AI API in a test.** The
  `FakeAIProvider` is the only AI dependency any test should use; database
  code should either be tested against pure logic (no connection) or, if
  it genuinely needs a live database, that test must be clearly separated
  and not part of the default `pnpm test` run.
- `server-only` is mocked to a no-op in `vitest.setup.ts` (it otherwise
  throws unconditionally outside Next's build) — don't re-implement that
  per test file. Use `// @vitest-environment node` on a file when it
  touches Node-only APIs, not to work around `server-only`. See
  `docs/TESTING.md` for the full explanation.
- Tests that mutate `process.env` must restore the original value in
  `afterEach` (see `src/server/env/env.test.ts` for the pattern) — tests
  must be parallel-safe and leave no state behind.
- Add a test for every new behavior change and every bug fix (a regression
  test that would have caught it). Don't add a test purely to move a
  coverage number — see the coverage-threshold reasoning in
  `docs/TESTING.md`.
- `msw` is installed for the point a test needs to mock a real network
  boundary (a wired-up AI provider, an external retrieval source). Don't
  wire it into a test for something that doesn't make a real network call.
