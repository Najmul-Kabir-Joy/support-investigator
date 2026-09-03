import "server-only";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import { serverEnv } from "@/server/env/env";

import * as schema from "./schema";

let pool: Pool | undefined;

/**
 * Returns a lazily created, process-wide connection pool. Nothing here runs
 * at module import time — the pool (and any real connection) is only
 * created the first time a caller actually needs the database, so `pnpm
 * build`, the health check, and most tests never touch Postgres.
 */
function getPool(): Pool {
  if (!serverEnv.DATABASE_URL) {
    throw new Error(
      "DATABASE_URL is not configured. Set it in your environment to use the database.",
    );
  }

  pool ??= new Pool({ connectionString: serverEnv.DATABASE_URL });
  return pool;
}

/** Returns a Drizzle client bound to the configured Postgres database. */
export function getDb(): NodePgDatabase<typeof schema> {
  return drizzle(getPool(), { schema });
}
