import { pgTable, text, timestamp } from "drizzle-orm/pg-core";

/**
 * Minimal system-level table that exists only to prove the Drizzle
 * generate → commit → migrate workflow end-to-end. It is intentionally not
 * part of the product schema — retrieval/investigation tables will be
 * designed and migrated separately once that work begins.
 */
export const appMetadata = pgTable("app_metadata", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
