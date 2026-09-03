# 0004 — Bounded AI orchestration

## Status

Accepted.

## Context

The eventual investigation workflow will call an AI provider, potentially
alongside retrieval steps. An unrestricted "agent loop" (a model deciding
its own tool calls and stopping condition) is explicitly excluded by the
project's requirements — for a support-investigation tool that must
produce one of exactly three outcomes, an open-ended loop is harder to
reason about, harder to test, and harder to keep from doing something
unintended with retrieved or user-provided text.

The Vercel AI SDK (`ai` package) is the intended long-term abstraction for
calling model providers, but it is a fast-moving SDK and no real provider
call exists yet in this phase.

## Decision

- Define a small internal `AIProvider` interface
  (`src/server/ai/provider.ts`) that callers depend on: `generate(request)
-> response`. It does not expose or depend on any specific SDK's
  internal model types.
- Ship a deterministic `FakeAIProvider` (`src/server/ai/fake-provider.ts`)
  as the only implementation today — no network access, no randomness.
- Defer wiring a real provider through the Vercel AI SDK until an actual
  model call is implemented, at which point it becomes an
  `AIProvider` implementation behind the same interface.
- Any future orchestration (`modules/investigations`) must call a bounded,
  explicit sequence of steps (retrieve → generate → decide outcome) —
  not a model-driven loop that decides its own next action.

## Consequences

- Tests and CI never depend on a real AI provider or network access.
- Swapping or adding a real provider later doesn't require changing
  `modules/investigations` call sites — only `server/ai`'s provider
  resolution.
- Retrieved documents, issue text, and user input must be treated as
  untrusted data when eventually passed into a real provider — this
  interface doesn't solve prompt injection by itself (see
  `docs/SECURITY_AND_PRIVACY.md`).
