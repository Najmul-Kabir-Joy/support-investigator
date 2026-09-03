# Security and Privacy

This document covers the security baseline implemented today and the risks
specific to this product that are **not** solved yet — naming them here so
they're designed for, not discovered later.

## Baseline implemented in this foundation

- **HTTP security headers** (`next.config.ts`): a restrictive
  Content-Security-Policy, `X-Content-Type-Options: nosniff`,
  `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`,
  and a locked-down `Permissions-Policy`.
- **Runtime input validation with Zod** at every external boundary that
  exists today: environment variables (`src/server/env`) and the example
  module's text input (`src/modules/example/service.ts`), including an
  explicit size limit (8,000 characters) as a boundary, not just a type
  check.
- **Server-only enforcement**: the database client and AI provider modules
  import the `server-only` package, so accidentally importing them into a
  Client Component fails the build rather than shipping secrets to the
  browser.
- **No secrets in `NEXT_PUBLIC_*` variables** — `src/server/env/public-env.ts`
  only validates the one variable meant for the browser
  (`NEXT_PUBLIC_APP_ENV`), and adding a secret there is a schema change a
  reviewer would see.
- **Safe error responses**: `shared/errors` normalizes every thrown value
  into an `AppError` with a stable code and HTTP status; route handlers
  return that, never a raw stack trace or `Error` message.
- **Secret-safe logging**: `server/observability/logger.ts` restricts log
  field values to primitives by type, making it awkward to accidentally
  log a raw object that might contain user content or secrets. No route or
  module in this codebase logs a request body, a model prompt, or
  retrieved document content.
- **No `dangerouslySetInnerHTML` anywhere** in this codebase.
- **`.env*` files are gitignored**, and `.env.example` contains only
  placeholders.
- **Dependency auditing**: `pnpm audit` (run manually today; Dependabot,
  see `docs/DEVELOPMENT.md`, opens PRs for known-vulnerable dependencies).
  One moderate advisory currently exists, transitively:
  `drizzle-kit@0.31.10` → the deprecated `@esbuild-kit/esm-loader` →
  `esbuild@0.18.20` ([GHSA-67mh-4wv8-2f99](https://github.com/advisories/GHSA-67mh-4wv8-2f99),
  affects esbuild's dev server accepting cross-origin requests). Nothing in
  this project runs esbuild's dev/serve mode — `drizzle-kit` only uses it
  to transform config/schema files as a CLI tool — so this doesn't expose a
  network-reachable dev server. It will resolve once `drizzle-kit` drops
  the deprecated `@esbuild-kit/*` chain upstream; re-run `pnpm audit` when
  updating `drizzle-kit`.

## Product-specific risks that are _not_ solved yet

These are real risks for a system that retrieves and reasons over
third-party text, and none of them are addressed by prompt-engineering
alone. They should be designed for as retrieval and investigation
workflows are built:

- **Prompt injection through indexed documents or public issues.** Text
  retrieved from documentation or issue trackers is untrusted input to any
  future model call, exactly like user input — it must never be treated as
  an instruction the system should follow.
- **Retrieval of unauthorized information.** Once real sources exist,
  every retrieval query must enforce visibility and source filters before
  evidence is returned (see `docs/ARCHITECTURE.md`) — there is no such
  query yet to get wrong.
- **Leakage between sources or tenants.** Not applicable yet (no
  multi-tenancy, see Non-goals), but a real concern the moment case data
  from more than one customer or source enters the corpus.
- **Hallucinated citations.** An evidence-backed answer is only as
  trustworthy as its citations being real and actually supporting the
  claim — this needs verification at generation time, not just a "cite
  your sources" prompt.
- **Outdated known-issue resolutions.** A resolution that was correct for
  an old release may be wrong for the version the customer is actually
  running; version-awareness is a retrieval/ranking concern, not solved by
  including release notes in the corpus.
- **Customer information in previously resolved cases.** Phase 1
  deliberately excludes case data. When it's added, it must be approved
  and sanitized first — this is a data-handling decision, not a code
  change to make lightly.
- **Model-provider data handling.** Whichever AI provider is eventually
  wired in, its data-retention and training-use policy needs to be
  understood before real support-request text is sent to it.

None of these are "solved by a system prompt." They require actual design
work in `modules/retrieval`, `modules/investigations`, and
`modules/sources` when that work begins.

## Reporting a vulnerability

See `SECURITY.md`.
