/** Demonstrates a discriminated union for a validation-shaped result — no exceptions for expected failure modes. */
export type NormalizeResult =
  | { readonly ok: true; readonly text: string }
  | { readonly ok: false; readonly reason: "empty" | "too_long" };
