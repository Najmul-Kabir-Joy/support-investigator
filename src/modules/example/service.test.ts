// @vitest-environment node
import { describe, expect, it } from "vitest";

import { normalizeSupportRequestText } from "./service";

describe("normalizeSupportRequestText", () => {
  it("trims and accepts valid text", () => {
    const result = normalizeSupportRequestText("  How do I reset my password?  ");

    expect(result).toEqual({ ok: true, text: "How do I reset my password?" });
  });

  it("rejects empty input", () => {
    expect(normalizeSupportRequestText("   ")).toEqual({ ok: false, reason: "empty" });
  });

  it("rejects non-string input", () => {
    expect(normalizeSupportRequestText(42)).toEqual({ ok: false, reason: "empty" });
    expect(normalizeSupportRequestText(null)).toEqual({ ok: false, reason: "empty" });
    expect(normalizeSupportRequestText(undefined)).toEqual({ ok: false, reason: "empty" });
  });

  it("rejects text over the length boundary", () => {
    const tooLong = "a".repeat(8001);

    expect(normalizeSupportRequestText(tooLong)).toEqual({ ok: false, reason: "too_long" });
  });

  it("accepts text exactly at the length boundary", () => {
    const atLimit = "a".repeat(8000);

    const result = normalizeSupportRequestText(atLimit);

    expect(result.ok).toBe(true);
  });

  it("strips control characters but keeps newlines and tabs", () => {
    const bellCharCode = 7;
    const nulCharCode = 0;
    const controlChars = String.fromCharCode(bellCharCode) + String.fromCharCode(nulCharCode);
    const withControlChars = `line one\nline\ttwo${controlChars}done`;

    const result = normalizeSupportRequestText(withControlChars);

    expect(result).toEqual({ ok: true, text: "line one\nline\ttwodone" });
  });
});
