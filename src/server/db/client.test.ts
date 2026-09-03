// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";

const original = process.env["DATABASE_URL"];

describe("getDb", () => {
  afterEach(() => {
    if (original === undefined) {
      delete process.env["DATABASE_URL"];
    } else {
      process.env["DATABASE_URL"] = original;
    }
    vi.resetModules();
  });

  it("throws a clear, actionable error when DATABASE_URL is not configured", async () => {
    delete process.env["DATABASE_URL"];

    const { getDb } = await import("./client");

    expect(() => getDb()).toThrow(/DATABASE_URL is not configured/);
  });
});
