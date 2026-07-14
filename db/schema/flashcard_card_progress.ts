import { index, integer, pgTable, text, timestamp, uuid, unique } from "drizzle-orm/pg-core";
import { users } from "./users";
import { flashcardCards } from "./flashcard_cards";
import { flashcardSets } from "./flashcard_sets";

export const flashcardCardProgress = pgTable("flashcard_card_progress", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  cardId: uuid("card_id").references(() => flashcardCards.id, { onDelete: "cascade" }).notNull(),
  setId: uuid("set_id").references(() => flashcardSets.id, { onDelete: "set null" }),
  status: text("status").notNull(), // "masih_dipelajari" | "dikuasai"
  firstSeenAt: timestamp("first_seen_at"),
  lastReviewedAt: timestamp("last_reviewed_at"),
  masteredAt: timestamp("mastered_at"),
  reviewCount: integer("review_count").notNull().default(0),
  correctCount: integer("correct_count").notNull().default(0),
  incorrectCount: integer("incorrect_count").notNull().default(0),
  consecutiveCorrect: integer("consecutive_correct").notNull().default(0),
  lastResult: text("last_result"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (t) => ({
  unq: unique().on(t.userId, t.cardId),
  userIdx: index("flashcard_progress_user_idx").on(t.userId),
  cardIdx: index("flashcard_progress_card_idx").on(t.cardId),
  setIdx: index("flashcard_progress_set_idx").on(t.setId),
  statusIdx: index("flashcard_progress_status_idx").on(t.status),
  lastReviewedIdx: index("flashcard_progress_last_reviewed_idx").on(t.lastReviewedAt),
  masteredIdx: index("flashcard_progress_mastered_idx").on(t.masteredAt),
}));
