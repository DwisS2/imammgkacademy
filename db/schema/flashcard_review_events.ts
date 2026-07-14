import { index, pgTable, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";
import { users } from "./users";
import { flashcardCards } from "./flashcard_cards";
import { flashcardSets } from "./flashcard_sets";
import { flashcardSessions } from "./flashcard_sessions";

export const flashcardReviewEvents = pgTable("flashcard_review_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  eventId: text("event_id").notNull(),
  sessionId: uuid("session_id").references(() => flashcardSessions.id, { onDelete: "set null" }),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  setId: uuid("set_id").references(() => flashcardSets.id, { onDelete: "set null" }),
  cardId: uuid("card_id").references(() => flashcardCards.id, { onDelete: "cascade" }).notNull(),
  result: text("result").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (t) => ({
  unq: unique().on(t.eventId),
  userIdx: index("flashcard_review_events_user_idx").on(t.userId),
  sessionIdx: index("flashcard_review_events_session_idx").on(t.sessionId),
  cardIdx: index("flashcard_review_events_card_idx").on(t.cardId),
  setIdx: index("flashcard_review_events_set_idx").on(t.setId),
  createdIdx: index("flashcard_review_events_created_idx").on(t.createdAt),
}));
