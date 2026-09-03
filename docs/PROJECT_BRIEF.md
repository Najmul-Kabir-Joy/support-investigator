# Project Brief

## What this is

AI Support Investigator is an internal copilot for technical-support
engineers. It investigates a customer's technical question using official
product documentation, troubleshooting guides, release notes/changelogs,
known issues, and public issue trackers — and, eventually, approved and
sanitized previously resolved cases.

For each support request, the finished application will produce exactly one
of three outcomes:

1. An evidence-backed suggested answer with citations.
2. Targeted questions when important information is missing.
3. An engineering-ready escalation summary when the issue cannot be
   resolved safely from available evidence.

This is a public portfolio project. Its code, tests, documentation, and
architecture are meant to demonstrate professional engineering judgment —
not to ship a finished product quickly.

## Phase 1 scope

Phase 1 targets **one public open-source developer product** as the
evidence corpus. It uses only publicly available material for that
product: its documentation, release notes, known issues, and public issue
tracker. It does **not** use private source code, employer data, production
logs, private tickets, or customer information.

The eventual Phase 1 experiment compares four retrieval strategies against
a labeled set of support questions:

- Documentation-only vector retrieval.
- Documentation + release notes, hybrid retrieval (vector + full-text).
- Documentation + release notes + public issues.
- The above, optionally with reranking, if evaluation shows it earns its
  cost.

## Non-goals (this phase and this task)

- No crawling, embeddings generation, or retrieval implementation yet.
- No issue-tracker ingestion yet.
- No investigation/chat workflow yet.
- No authentication, billing, or multi-tenancy — ever, unless a real
  requirement appears.
- No production AI provider call. `server/ai` exposes an interface and a
  deterministic fake implementation only.
- No final product database schema — only enough to prove the migration
  workflow (see `docs/adr/0003-drizzle-migrations.md`).
- No private-code or ticketing-platform integrations.

## Current implementation status

This repository currently contains the **engineering foundation** only:
landing page, health endpoint, environment validation, database migration
plumbing (schema-less beyond a proof-of-workflow table), a bounded AI
provider interface with a fake implementation, normalized error handling,
structured logging, one example module boundary, and the test/CI/docs
scaffolding to build the real product on top of it incrementally. See the
README's "Current implementation status" section for the exact list.

## Known deviations from the original technology spec

- **TypeScript is pinned to 5.9.3, not the newest `7.0.2` release.**
  `typescript@latest` is now the Go-ported native-compiler line (TypeScript
  7), but `typescript-eslint@8.68.0` — required for the flat ESLint config
  this project uses — declares a hard peer dependency of
  `typescript >=4.8.4 <6.1.0`. Installing TypeScript 7 today would either
  break linting or run an unverified, unsupported combination. 5.9.3 is the
  newest release that satisfies every tool in the chain. Revisit this once
  typescript-eslint ships TypeScript 7 support.
- **ESLint is pinned to 9.39.5, not the newest `10.9.1` release.**
  `eslint-config-next@16.3.3`'s bundled plugins (`eslint-plugin-react`,
  `eslint-plugin-jsx-a11y`, `eslint-plugin-import`) do not yet support
  ESLint 10's updated rule-context API — linting under ESLint 10 threw a
  runtime error (`contextOrFilename.getFilename is not a function`) from
  `eslint-plugin-react`'s `display-name` rule, confirmed by actually
  running `pnpm lint`, not just reading peer-dependency ranges. 9.39.5 is
  the newest release that actually works with this plugin set. Separately,
  `eslint.config.mjs` uses `eslint-config-next`'s native flat-config
  exports (`eslint-config-next/core-web-vitals`,
  `eslint-config-next/typescript`) directly rather than bridging its
  legacy config through `@eslint/eslintrc`'s `FlatCompat`, which crashed
  with a circular-JSON error trying to format an unrelated validation
  issue. Revisit the ESLint pin once the plugin chain supports ESLint 10.
- **shadcn/ui's foundation files were hand-written**, not generated via
  `pnpm dlx shadcn init`, to keep the scaffold deterministic and
  non-interactive. The file shapes (`components.json`, `cn()` helper, CSS
  variables) match what the CLI would produce, so `shadcn add <component>`
  continues to work normally going forward.
