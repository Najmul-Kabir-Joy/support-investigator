import { defineConfig } from "drizzle-kit";

/**
 * drizzle-kit runs as a standalone CLI, outside the Next.js app, so it reads
 * `DATABASE_URL` directly rather than through `server/env` (which requires
 * `server-only` and Next.js module resolution). The fallback matches
 * `docker-compose.yml` for local development.
 */
const databaseUrl =
  process.env["DATABASE_URL"] ??
  "postgresql://postgres:postgres@localhost:5432/support_investigator";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/server/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: databaseUrl,
  },
  strict: true,
  verbose: true,
});
