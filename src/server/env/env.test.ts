// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";

const ENV_KEYS = ["DATABASE_URL", "AI_PROVIDER", "AI_MODEL"] as const;
const originalValues = new Map(ENV_KEYS.map((key) => [key, process.env[key]]));

function resetEnv(): void {
  for (const key of ENV_KEYS) {
    const original = originalValues.get(key);
    if (original === undefined) {
      delete process.env[key];
    } else {
      process.env[key] = original;
    }
  }
}

describe("serverEnv", () => {
  afterEach(() => {
    resetEnv();
    vi.resetModules();
  });

  it("defaults AI_PROVIDER and AI_MODEL, and leaves DATABASE_URL unset", async () => {
    delete process.env["DATABASE_URL"];
    delete process.env["AI_PROVIDER"];
    delete process.env["AI_MODEL"];

    const { serverEnv } = await import("./env");

    expect(serverEnv.AI_PROVIDER).toBe("fake");
    expect(serverEnv.AI_MODEL).toBe("fake-model");
    expect(serverEnv.DATABASE_URL).toBeUndefined();
  });

  it("accepts a valid DATABASE_URL when provided", async () => {
    process.env["DATABASE_URL"] = "postgresql://user:pass@localhost:5432/db";

    const { serverEnv } = await import("./env");

    expect(serverEnv.DATABASE_URL).toBe("postgresql://user:pass@localhost:5432/db");
  });

  it("throws a clear error for an invalid DATABASE_URL", async () => {
    process.env["DATABASE_URL"] = "not-a-valid-url";

    await expect(import("./env")).rejects.toThrow(/Invalid server environment variables/);
  });
});
