# Documentation maintenance

- A behavior or architecture change updates the same-scope documentation
  in the same change — don't leave docs describing the old behavior.
  Likely targets: `README.md` (if it touches setup, commands, status, or
  roadmap), `docs/ARCHITECTURE.md` (boundary changes), `docs/DEVELOPMENT.md`
  / `docs/TESTING.md` / `docs/DEPLOYMENT.md` (workflow changes), and the
  affected module's own `README.md`.
- A meaningful architectural decision gets a new ADR
  (`docs/adr/NNNN-title.md`, next sequential number, following the
  Status/Context/Decision/Consequences shape already used by
  `docs/adr/0001-modular-monolith.md` etc.) — not a paragraph buried in a
  PR description that will be lost.
- Keep `docs/PROJECT_BRIEF.md`'s "Current implementation status" and
  "Known deviations" sections accurate — update them when what's
  implemented, or a version pin, changes.
- Don't write documentation for a feature that doesn't exist yet, or that
  describes intended future behavior as if it's already built — module
  READMEs under `src/modules/*` should say plainly what's not implemented
  yet (see the existing placeholders for the tone to match).
- Avoid duplicating the same explanation across multiple docs — link to
  the canonical source (e.g. the security baseline is documented once in
  `docs/SECURITY_AND_PRIVACY.md`; the README links to it rather than
  re-explaining it).
- Code comments stay rare and short: only where the _why_ isn't obvious
  from the code (a non-obvious constraint, a workaround, a subtlety a
  reader would otherwise miss) — not a restatement of what the code
  already says through naming.
