# 0001 — Modular monolith

## Status

Accepted.

## Context

AI Support Investigator will eventually orchestrate retrieval over several
evidence sources, call an AI provider, and serve an internal UI. It would
be easy to over-architect this early as separate services (an ingestion
service, a retrieval service, an API gateway) before any of them have a
real reason to scale or deploy independently.

## Decision

Build one Next.js application with internal module boundaries
(`app` / `modules` / `server` / `shared`), not multiple services. See
`docs/ARCHITECTURE.md` for the layer rules.

## Consequences

- One deployable, one CI pipeline, one place to reason about a request
  end-to-end — cheaper to operate and to understand for a single
  maintainer or small team.
- Module boundaries are enforced by code review and import discipline, not
  by network isolation — a real cost if boundaries aren't respected.
- If a genuine scaling or deployment-isolation need appears later (e.g. a
  crawling/ingestion job that needs to run on its own schedule, separate
  from the web app), splitting a well-bounded module out is a much smaller
  change than un-splitting a premature microservice architecture.
