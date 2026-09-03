// @vitest-environment node
import { describe, expect, it } from "vitest";

import { FakeAIProvider } from "./fake-provider";

describe("FakeAIProvider", () => {
  it("is deterministic for the same input", async () => {
    const provider = new FakeAIProvider();
    const request = { messages: [{ role: "user" as const, content: "hello" }] };

    const first = await provider.generate(request);
    const second = await provider.generate(request);

    expect(first).toEqual(second);
  });

  it("reports the character count of the last user message", async () => {
    const provider = new FakeAIProvider();

    const result = await provider.generate({
      messages: [
        { role: "system", content: "be helpful" },
        { role: "user", content: "12345" },
      ],
    });

    expect(result.text).toContain("5 character(s)");
    expect(result.provider).toBe("fake");
  });

  it("handles a request with no user message", async () => {
    const provider = new FakeAIProvider();

    const result = await provider.generate({ messages: [] });

    expect(result.text).toBe("[fake-provider] no user message provided.");
  });
});
