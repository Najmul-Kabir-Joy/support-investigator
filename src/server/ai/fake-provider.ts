import "server-only";

import type { AIGenerateRequest, AIGenerateResponse, AIProvider } from "./provider";

/**
 * Deterministic, offline `AIProvider` implementation. Used in tests and as
 * the default provider until a real one is wired up — this project must not
 * make a live AI call yet. Never add network access or randomness here.
 */
export class FakeAIProvider implements AIProvider {
  readonly name = "fake";

  async generate(request: AIGenerateRequest): Promise<AIGenerateResponse> {
    const lastUserMessage = [...request.messages].reverse().find((m) => m.role === "user");

    return {
      text: lastUserMessage
        ? `[fake-provider] received ${lastUserMessage.content.length} character(s) of input.`
        : "[fake-provider] no user message provided.",
      model: "fake-model",
      provider: this.name,
    };
  }
}
