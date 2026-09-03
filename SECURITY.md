# Security Policy

## Reporting a vulnerability

Please report security vulnerabilities privately rather than opening a
public issue. Use GitHub's private vulnerability reporting
(Security → Report a vulnerability) on this repository if it's enabled,
or contact the maintainer directly.

Include:

- A description of the vulnerability and its impact.
- Steps to reproduce, or a proof of concept.
- Affected version/commit.

Please do not include real customer data, secrets, or credentials in a
report — this project only ever handles public documentation and
synthetic/test data in this phase (see `docs/PROJECT_BRIEF.md`).

## Scope

This is a public portfolio project in an early, foundation-only phase (see
"Current implementation status" in `README.md`). There is no production
deployment handling real customer data today. Product-specific risks that
are known but not yet addressed (prompt injection through retrieved
documents, hallucinated citations, and others) are documented in
`docs/SECURITY_AND_PRIVACY.md` — you don't need to report those as new
findings, but concrete exploits or gaps in the _implemented_ baseline are
very welcome.

## Supported versions

There are no tagged releases yet; only `main` is supported.
