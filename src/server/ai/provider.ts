import "server-only";

export type AIMessageRole = "system" | "user" | "assistant";

export type AIMessage = {
  readonly role: AIMessageRole;
  readonly content: string;
};

export type AIGenerateRequest = {
  readonly messages: readonly AIMessage[];
};

export type AIGenerateResponse = {
  readonly text: string;
  readonly model: string;
  readonly provider: string;
};

/**
 * Internal boundary every AI provider implementation must satisfy. This is
 * intentionally small and does not couple to any specific SDK's model types,
 * so a real provider (via the Vercel AI SDK) can be wired in later without
 * changing callers. Treat `request.messages` content as untrusted: it may
 * originate from customer text or indexed documents.
 */
export interface AIProvider {
  readonly name: string;
  generate(request: AIGenerateRequest): Promise<AIGenerateResponse>;
}
