import { boolean, pgTable, text, integer, jsonb, timestamp, index, uuid } from "drizzle-orm/pg-core";
import { users } from "./users";

export const theoryItems = pgTable("theory_items", {
  id: text("id").primaryKey(), // e.g. "migii-kanji-n5-1"
  remoteId: text("remote_id"),
  source: text("source").notNull().default("migii"),
  sourceUrl: text("source_url").notNull().default(""),
  level: text("level").notNull(),         // "n1" | "n2" | ... | "n5"
  levelNumber: integer("level_number").notNull(), // 1–5
  type: text("type").notNull(),            // "kanji" | "javi" | "grammar"
  typeLabel: text("type_label").notNull(),
  unit: integer("unit").notNull(),
  itemId: integer("item_id"),
  title: text("title").notNull(),
  reading: text("reading"),
  meaning: text("meaning"),
  audioUrl: text("audio_url"),
  position: integer("position").default(0).notNull(),
  status: text("status").default("published").notNull(),
  isArchived: boolean("is_archived").default(false).notNull(),
  archivedAt: timestamp("archived_at"),
  archivedBy: uuid("archived_by").references(() => users.id, { onDelete: "set null" }),
  publishedAt: timestamp("published_at").defaultNow().notNull(),
  contentVersion: integer("content_version").default(1).notNull(),
  // nested data stored as JSONB
  data: jsonb("data").notNull().default({}),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (t) => ({
  levelTypeIdx: index("theory_items_level_type_idx").on(t.levelNumber, t.type),
  unitIdx: index("theory_items_unit_idx").on(t.levelNumber, t.type, t.unit),
  activeIdx: index("theory_items_active_idx").on(t.levelNumber, t.type, t.unit, t.status, t.isArchived),
}));
