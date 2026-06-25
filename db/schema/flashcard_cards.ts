import { pgTable, text, timestamp, uuid, integer } from "drizzle-orm/pg-core";
import { flashcardSets } from "./flashcard_sets";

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
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
