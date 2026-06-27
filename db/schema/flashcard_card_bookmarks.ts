import { pgTable, timestamp, uuid, unique } from "drizzle-orm/pg-core";
import { users } from "./users";
import { flashcardCards } from "./flashcard_cards";

export const flashcardCardBookmarks = pgTable("flashcard_card_bookmarks", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  cardId: uuid("card_id").references(() => flashcardCards.id, { onDelete: "cascade" }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (t) => ({
  unq: unique().on(t.userId, t.cardId),
}));
