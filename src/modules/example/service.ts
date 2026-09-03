import { z } from "zod";

import type { NormalizeResult } from "./types";

/** Upper bound for a single support-request submission. An explicit input-size boundary. */
const MAX_LENGTH = 8000;

/** Matches C0 control characters other than newline (\n) and tab (\t). */
const CONTROL_CHARACTERS = new RegExp("[\\u0000-\\u0008\\u000B\\u000C\\u000E-\\u001F]", "g");

const rawInputSchema = z.string();

/**
 * Validates and normalizes a raw support-request text field before it is
 * used anywhere else in the system. Treat `rawInput` as untrusted: it comes
 * directly from a user. This is a placeholder for the shape future
 * `investigations` input handling will take — it is not wired into any
 * route yet.
 */
export function normalizeSupportRequestText(rawInput: unknown): NormalizeResult {
  const parsed = rawInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    return { ok: false, reason: "empty" };
  }

  const trimmed = parsed.data.trim();
  if (trimmed.length === 0) {
    return { ok: false, reason: "empty" };
  }
  if (trimmed.length > MAX_LENGTH) {
    return { ok: false, reason: "too_long" };
  }

  const sanitized = trimmed.replace(CONTROL_CHARACTERS, "");
  return { ok: true, text: sanitized };
}
