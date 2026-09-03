import { describe, expect, it } from "vitest";

import { AppError } from "./app-error";

describe("AppError", () => {
  it("maps each error code to a stable HTTP status", () => {
    expect(new AppError("VALIDATION_ERROR", "bad input").httpStatus).toBe(400);
    expect(new AppError("UNAUTHORIZED", "nope").httpStatus).toBe(401);
    expect(new AppError("NOT_FOUND", "missing").httpStatus).toBe(404);
    expect(new AppError("INTERNAL_ERROR", "oops").httpStatus).toBe(500);
  });

  it("preserves a cause without exposing it via message", () => {
    const cause = new Error("low-level detail");
    const error = new AppError("INTERNAL_ERROR", "safe public message", { cause });

    expect(error.message).toBe("safe public message");
    expect(error.cause).toBe(cause);
  });

  it("carries optional structured context", () => {
    const error = new AppError("VALIDATION_ERROR", "bad input", {
      context: { field: "email" },
    });

    expect(error.context).toEqual({ field: "email" });
  });
});
