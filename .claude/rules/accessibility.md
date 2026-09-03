# Accessibility and UI rules

- Use semantic HTML first (`<main>`, `<header>`, `<nav>`, `<section>`,
  heading levels in document order) before reaching for ARIA — see
  `src/app/page.tsx` for the current baseline.
- Every interactive element needs an accessible name: a `<label>` (with
  `htmlFor`/`id`, as in the preview textarea) or `aria-label`, not a
  placeholder alone.
- A disabled/non-functional control (like the landing page's preview
  input) must be marked `disabled` and labeled as not-yet-functional in
  visible text — not just visually styled to look inactive.
- Preserve visible focus states (`focus-visible:ring-*` classes already in
  `src/components/ui/button.tsx`) on every interactive element — don't
  remove an outline/ring without providing an equally visible replacement.
- Icons that are purely decorative (paired with visible text, as in the
  outcomes list) get `aria-hidden="true"`; an icon that is the only label
  for a control needs an accessible name instead.
- Don't introduce a client-side theme toggle or any other new client state
  without checking whether the simpler option (the current
  `prefers-color-scheme`-only dark mode, no toggle, no JS) still covers
  the requirement — see `docs/adr` and `src/app/globals.css`.
- New UI should be responsive by default (Tailwind's responsive
  variants) and checked in both light and dark — don't hardcode a color
  that only works in one theme; use the CSS variables already defined in
  `globals.css`.
- No fake metrics, logos, testimonials, or performance claims anywhere in
  the UI — this project shows only what's actually true about its current
  state (see the landing page copy for the standard to match).
