import { z } from "zod";

/**
 * Public, browser-safe configuration. Next.js inlines `NEXT_PUBLIC_*`
 * variables at build time, which requires referencing `process.env.X`
 * statically (not through a loop or computed key) so the compiler can find
 * and replace it. Never add a server secret to this schema.
 */
const publicEnvSchema = z.object({
  NEXT_PUBLIC_APP_ENV: z.enum(["development", "test", "production"]).default("development"),
});

export type PublicEnv = z.infer<typeof publicEnvSchema>;

function parsePublicEnv(): PublicEnv {
  // Next.js's build-time inliner only recognizes literal dot-access on
  // `process.env.NEXT_PUBLIC_*`; bracket access here would silently stop
  // being inlined and read as `undefined` in the browser.
  // @ts-expect-error -- TS4111: dot access into an index signature is required for Next.js inlining, not a mistake.
  const NEXT_PUBLIC_APP_ENV = process.env.NEXT_PUBLIC_APP_ENV;
  const result = publicEnvSchema.safeParse({ NEXT_PUBLIC_APP_ENV });
  if (!result.success) {
    throw new Error(`Invalid public environment variables:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}

/** Validated, typed access to `NEXT_PUBLIC_*` environment variables. Safe for client components. */
export const publicEnv: PublicEnv = parsePublicEnv();
