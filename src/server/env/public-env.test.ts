import { afterEach, describe, expect, it, vi } from "vitest";

const original = process.env["NEXT_PUBLIC_APP_ENV"];

describe("publicEnv", () => {
  afterEach(() => {
    if (original === undefined) {
      delete process.env["NEXT_PUBLIC_APP_ENV"];
    } else {
      process.env["NEXT_PUBLIC_APP_ENV"] = original;
    }
    vi.resetModules();
  });

  it("defaults to development when unset", async () => {
    delete process.env["NEXT_PUBLIC_APP_ENV"];

    const { publicEnv } = await import("./public-env");

    expect(publicEnv.NEXT_PUBLIC_APP_ENV).toBe("development");
  });

  it("accepts a valid value", async () => {
    process.env["NEXT_PUBLIC_APP_ENV"] = "production";

    const { publicEnv } = await import("./public-env");

    expect(publicEnv.NEXT_PUBLIC_APP_ENV).toBe("production");
  });
});
