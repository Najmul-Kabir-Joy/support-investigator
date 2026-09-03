// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";

import { logger } from "./logger";

describe("logger", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("writes a structured JSON line with level and message", () => {
    const spy = vi.spyOn(console, "info").mockImplementation(() => undefined);

    logger.info("investigation started", { requestId: "abc-123", sourceCount: 3 });

    expect(spy).toHaveBeenCalledOnce();
    const [line] = spy.mock.calls[0] as [string];
    const parsed = JSON.parse(line) as Record<string, unknown>;

    expect(parsed["level"]).toBe("info");
    expect(parsed["message"]).toBe("investigation started");
    expect(parsed["requestId"]).toBe("abc-123");
    expect(parsed["sourceCount"]).toBe(3);
    expect(typeof parsed["timestamp"]).toBe("string");
  });

  it("routes each level to its matching console method", () => {
    const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => undefined);
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);

    logger.debug("debug message");
    logger.warn("warn message");
    logger.error("error message");

    expect(debugSpy).toHaveBeenCalledOnce();
    expect(warnSpy).toHaveBeenCalledOnce();
    expect(errorSpy).toHaveBeenCalledOnce();
  });
});
