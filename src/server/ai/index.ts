import "server-only";

import { FakeAIProvider } from "./fake-provider";
import type { AIProvider } from "./provider";

export type { AIGenerateRequest, AIGenerateResponse, AIMessage, AIProvider } from "./provider";
export { FakeAIProvider } from "./fake-provider";

/**
 * Resolves the configured AI provider. Only "fake" exists today; real
 * providers are added here as `AI_PROVIDER` grows new values, keeping
 * callers unaware of the switch.
 */
export function getAIProvider(): AIProvider {
  return new FakeAIProvider();
}
