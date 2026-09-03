# Git and change-safety practices

- **Never run `git commit` unless the user explicitly asks for it in that
  turn.** Making file changes is expected; committing them is a separate,
  explicit request every time.
- Before any command that could discard uncommitted work
  (`git checkout`/`restore`/`reset`/`clean`, `rm -rf` inside the repo),
  run `git status` first. Stash (`git stash -u` to include untracked
  files) or otherwise preserve anything that isn't yours to discard.
- Never force-push, rewrite published history, or skip hooks (`--no-verify`,
  `--no-gpg-sign`) unless the user explicitly asks for that specific
  action in that turn.
- When staging changes, review what's actually included
  (`git status`/`git diff` after a broad `git add`) — don't stage a `.env`
  file, a credential, or an unrelated file swept up by a wildcard add.
- Ask before: replacing a core dependency (framework, ORM, test runner),
  a migration with any data-loss risk, deleting a committed migration
  file, or any broad rewrite spanning many files without the user having
  asked for that scope.
- If you find unfamiliar files, branches, or uncommitted state you didn't
  create, investigate before deleting or overwriting it — it may be the
  user's in-progress work.
- Keep changes scoped to what was asked. If you notice something else
  worth fixing while working, mention it rather than folding it into the
  current change.
