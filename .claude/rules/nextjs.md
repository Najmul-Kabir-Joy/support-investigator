# Next.js App Router standards

- Route handlers under `src/app/api/*` are for public HTTP APIs; keep them
  thin (see `src/app/api/health/route.ts`) — validate input, call into
  `modules/*`/`server/*`, shape the response, done.
- Validate route params, query params, headers, and request bodies with
  Zod before using them. Return a consistent, typed error shape — reuse
  `AppError`/`toAppError` (`src/shared/errors`), not an ad hoc error
  object per route.
- Add loading/empty/error/not-found states deliberately for any route that
  can be slow, empty, or fail (`loading.tsx`, `error.tsx`, `not-found.tsx`
  at the appropriate segment) — don't leave a route to render a blank
  screen or an unhandled exception.
- Use Next.js caching (`fetch` cache options, route segment config,
  `revalidate`) only when you can state _why_ and _for how long_ in a
  comment — undocumented caching is how user-specific or sensitive data
  ends up served to the wrong request. Nothing in this codebase should
  cache per-user data today (there are no per-user routes yet).
- `GET /api/health` must keep working without a live database connection
  or AI provider call — it exists specifically to prove the app can start
  and respond without either. Don't add a real dependency check to it
  without re-reading why it's designed this way
  (`docs/ARCHITECTURE.md`, `docs/DEPLOYMENT.md`).
- Security headers live centrally in `next.config.ts` — add a new header
  there, not per-route, unless a specific route genuinely needs a
  different policy (and if so, say why in a comment).
- Stay on a secure, current Next.js release; if a security advisory
  affects the pinned version, that's a reason to upgrade promptly, not to
  wait for an unrelated task.
