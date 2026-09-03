import "server-only";
import { z } from "zod";

/**
 * Server-only configuration. Everything except NODE_ENV is optional so that
 * `pnpm build`, health checks, and the default test run never require a live
 * database or an AI provider credential. Code paths that actually need one of
 * these values must check for its presence themselves and fail with a clear,
 * typed error at the point of use — not here.
 */
const serverEnvSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().url().optional(),
  AI_PROVIDER: z.enum(["fake"]).default("fake"),
  AI_MODEL: z.string().min(1).default("fake-model"),
  OPENAI_API_KEY: z.string().min(1).optional(),
  ANTHROPIC_API_KEY: z.string().min(1).optional(),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

function parseServerEnv(): ServerEnv {
  const result = serverEnvSchema.safeParse(process.env);
  if (!result.success) {
    throw new Error(`Invalid server environment variables:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

/** Validated, typed access to server-only environment variables. */
export const serverEnv: ServerEnv = parseServerEnv();
