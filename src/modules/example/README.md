# modules/example

A minimal, real feature-module boundary, kept intentionally small. It exists
to demonstrate the shape every future module in `modules/` should follow —
not to implement a product feature.

- `types.ts` — a discriminated union describing the possible outcomes.
- `service.ts` — pure domain logic; validates untrusted input with Zod at
  the boundary and enforces an explicit size limit.
- `service.test.ts` — behavior-focused unit tests, no mocks needed.

Nothing in this module is imported by a route yet. When `modules/investigations`
starts handling real support-request submissions, this pattern (types →
service → tests, validated at the boundary) is the one to copy.
