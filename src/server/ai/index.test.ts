// @vitest-environment node
import { describe, expect, it } from "vitest";

import { FakeAIProvider, getAIProvider } from "./index";

describe("getAIProvider", () => {
  it("resolves to the fake provider today", () => {
    expect(getAIProvider()).toBeInstanceOf(FakeAIProvider);
  });
});
