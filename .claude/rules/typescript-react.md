# TypeScript and React standards

## TypeScript

- Strict mode is on (`tsconfig.json`) including
  `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, and
  `noPropertyAccessFromIndexSignature`. Don't turn any strict flag off to
  make an error go away — fix the type.
- No implicit `any`, and no explicit `any` without a one-line comment
  explaining the specific interop reason it's unavoidable. Prefer
  `unknown` and narrow it (a type guard, a Zod schema, an `instanceof`
  check).
- Validate all external input at runtime with Zod — environment
  variables, route params/query/body/headers, anything crossing a module
  boundary from outside this codebase. A TypeScript type alone is not
  validation.
- No unsafe type assertions (`as` to force an incompatible type) and no
  non-null assertions (`!`) to bypass real uncertainty — if something can
  genuinely be null/undefined at that point, handle it; if it can't,
  narrow the type so TypeScript knows that too.
- Prefer discriminated unions for meaningful state (see
  `src/modules/example/types.ts` and `src/shared/errors` for the pattern
  already in use) over booleans/optional-field soup. Make invalid states
  hard to represent.
- Prefer immutable values (`readonly`, `as const`) for data that shouldn't
  change after creation.
- Use exhaustive checks (a `default: return assertNever(x)`-style guard,
  or a switch with no `default` and `noFallthroughCasesInSwitch`) on
  unions where every case matters — e.g. adding a new `AppErrorCode` or
  `AIMessageRole` should be a compile error everywhere it's not handled.
- Public/exported functions should have types a reader can understand
  without chasing generics. Avoid clever type-level programming when a
  straightforward type is equally correct.
- Normalize errors at boundaries: route handlers and server actions catch
  with `toAppError` (`src/shared/errors/normalize.ts`), not a raw
  `try/catch` that leaks an `Error`'s internals to a response.

## React and components

- Server Components by default. Add `"use client"` only when the
  component genuinely needs browser state, effects, or event handlers
  (see `src/app/error.tsx` for a required case).
- Don't fetch data via a client-side `useEffect` when it can be loaded in
  a Server Component instead.
- Don't use `useEffect` to derive state from props/state that could be
  computed directly during render.
- Avoid introducing global client state (no state-management library is
  installed, and none should be added without a real requirement). Prefer
  URL state for anything shareable/navigable.
- Keep Client Components small and focused on the interactive part; don't
  wrap a whole page in `"use client"` because one child needs it.
- Presentational primitives go in `src/components/ui/`, following the
  shadcn shape already established by `button.tsx` (a `cva` variant
  config + a typed prop wrapper) — don't hand-roll a different pattern for
  a new primitive.
