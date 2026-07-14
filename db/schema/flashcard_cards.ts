import { boolean, index, integer, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { flashcardSets } from "./flashcard_sets";
import { users } from "./users";

export const flashcardCards = pgTable("flashcard_cards", {
  id: uuid("id").defaultRandom().primaryKey(),
  setId: uuid("set_id")
    .references(() => flashcardSets.id, { onDelete: "cascade" })
    .notNull(),
  term: text("term").notNull(),
  reading: text("reading"),
  definition: text("definition").notNull(),
  audioUrl: text("audio_url"),
  orderIndex: integer("order_index").notNull().default(0),
  isArchived: boolean("is_archived").notNull().default(false),
  archivedAt: timestamp("archived_at"),
  archivedBy: uuid("archived_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (t) => ({
  setActiveOrderIdx: index("flashcard_cards_set_active_order_idx").on(t.setId, t.isArchived, t.orderIndex),
  archivedIdx: index("flashcard_cards_archived_idx").on(t.isArchived),
}));
