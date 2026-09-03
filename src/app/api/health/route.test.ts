// @vitest-environment node
import { describe, expect, it } from "vitest";

import { GET } from "./route";

describe("GET /api/health", () => {
  it("returns ok status without contacting a database or AI provider", async () => {
    const response = GET();

    expect(response.status).toBe(200);
    expect(response.headers.get("x-request-id")).toBeTruthy();

    const body = (await response.json()) as {
      status: string;
      requestId: string;
      checks: { databaseConfigured: boolean; aiProvider: string };
    };

    expect(body.status).toBe("ok");
    expect(body.requestId).toBeTruthy();
    expect(typeof body.checks.databaseConfigured).toBe("boolean");
    expect(body.checks.aiProvider).toBe("fake");
  });

  it("returns a fresh request id on every call", () => {
    const first = GET();
    const second = GET();

    expect(first.headers.get("x-request-id")).not.toBe(second.headers.get("x-request-id"));
  });
});
