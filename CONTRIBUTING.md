# Contributing

This is currently a single-maintainer public portfolio project. There is
no `CODEOWNERS` file because it wouldn't add anything with one maintainer
— every PR gets the same reviewer regardless. Revisit if that changes.

## Before you start

Read `docs/PROJECT_BRIEF.md` for scope and non-goals, `docs/ARCHITECTURE.md`
for the module boundaries, and any relevant ADR in `docs/adr/` before
proposing a design change. If you're not sure whether something is in
scope, open an issue first.

## Workflow

1. Fork/branch from `main`.
2. Make the smallest coherent change that solves the issue — avoid
   bundling unrelated refactoring into the same PR.
3. Add or update tests for any behavior change (`docs/TESTING.md`).
4. Update documentation if behavior or architecture changed.
5. Run `pnpm validate` locally before opening a PR.
6. Open a PR using the template — it asks for the same scope/testing
   checklist described here.

## Commit and code style

- Formatting and linting are enforced by Husky + lint-staged on commit,
  and by CI on every PR — don't disable either to get past a check.
- No license is currently attached to this repository (see `LICENSE`);
  by contributing, you're contributing to a project without an open-source
  license yet chosen. If that's a blocker for you, please wait until a
  license is chosen or raise it in an issue.

## Reporting security issues

Do not open a public issue for a security vulnerability — see
`SECURITY.md`.
