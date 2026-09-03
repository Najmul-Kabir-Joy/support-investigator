# Definition of done

A change is done when all of the following are true — check them for real,
don't assume:

1. It solves exactly the stated requirement, at the smallest coherent
   scope — no unrelated refactoring folded in.
2. It respects the architectural boundaries in
   `.claude/rules/architecture.md` — nothing silently moved across a
   layer.
3. Tests exist for the new/changed behavior (`.claude/rules/testing.md`)
   and you ran them and they passed.
4. `pnpm format:check`, `pnpm lint`, and `pnpm typecheck` all pass — you
   ran them, not assumed them.
5. `pnpm build` passes if the change could plausibly affect the build
   (anything under `src/app`, `next.config.ts`, dependencies, or
   environment schema changes).
6. Documentation affected by the change is updated
   (`.claude/rules/documentation.md`) — README, the relevant `docs/*.md`,
   module READMEs, and a new ADR if the decision warrants one.
7. No secret, credential, or `.env*` file was added, printed, or logged.
8. No check was weakened, skipped, or suppressed to get to a passing
   state.
9. `git status`/`git diff` reviewed for stray files, accidental
   inclusions, or leftover debug code before reporting completion.
10. The final report to the user states exactly what changed, exactly
    which commands were run and their actual result, and any remaining
    risk or follow-up — not a generic "all done."

If any of these can't be satisfied (a test genuinely can't run in this
environment, a command fails for a reason outside the change's scope),
say so explicitly rather than reporting success.
