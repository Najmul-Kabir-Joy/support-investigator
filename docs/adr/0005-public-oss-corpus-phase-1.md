# 0005 — Public open-source corpus for Phase 1

## Status

Accepted.

## Context

This is a public portfolio project. Using any employer data, private
source code, production logs, private support tickets, or real customer
information would be both an ethical and likely contractual problem, and
would make the repository impossible to publish honestly.

The product concept still needs a real, non-trivial corpus to prove
retrieval quality differences (documentation-only vs. hybrid vs.
hybrid+issues vs. reranking) rather than a toy dataset.

## Decision

Phase 1 targets exactly **one public open-source developer product**,
using only its publicly available documentation, release notes/changelog,
known issues, and public issue tracker. No case data, no private tickets,
no proprietary source.

The specific product is a choice to make when `modules/sources` work
begins — it should be popular enough to have a rich, real corpus (active
issue tracker, meaningful release cadence) but scoped enough that indexing
it is tractable for a portfolio project.

## Consequences

- Every artifact this project produces (docs, code, test fixtures, demo
  data) can be shared publicly without a data-handling review.
- The retrieval-strategy comparison this project is ultimately meant to
  demonstrate is scoped to one product's public corpus — results won't
  generalize to arbitrary products, and that limitation should be stated
  plainly wherever results are shown.
- Adding previously resolved cases later (per the product's stated
  long-term vision) requires a separate, explicit decision about sourcing,
  approval, and sanitization — not an extension of this ADR.
