import { describe, expect, it } from "vitest";

import { AppError } from "./app-error";
import { toAppError } from "./normalize";

describe("toAppError", () => {
  it("returns an AppError unchanged", () => {
    const original = new AppError("NOT_FOUND", "missing");

    expect(toAppError(original)).toBe(original);
  });

  it("wraps a native Error without leaking its message", () => {
    const result = toAppError(new Error("raw internal detail"));

    expect(result).toBeInstanceOf(AppError);
    expect(result.code).toBe("INTERNAL_ERROR");
    expect(result.message).not.toContain("raw internal detail");
  });

  it("normalizes a non-Error thrown value", () => {
    const result = toAppError("a plain string was thrown");

    expect(result).toBeInstanceOf(AppError);
    expect(result.code).toBe("INTERNAL_ERROR");
  });
});
