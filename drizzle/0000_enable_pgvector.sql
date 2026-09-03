-- Custom migration (not generated from src/server/db/schema.ts): PostgreSQL
-- extensions aren't representable in Drizzle's TypeScript schema. See
-- docs/adr/0003-drizzle-migrations.md.
CREATE EXTENSION IF NOT EXISTS vector;
