import { sql } from "drizzle-orm";
import { index, integer, jsonb, pgTable, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";
import { users } from "./users";
import { flashcardSets } from "./flashcard_sets";

export const flashcardSessions = pgTable("flashcard_sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  setId: uuid("set_id").references(() => flashcardSets.id, { onDelete: "set null" }),
  startedAt: timestamp("started_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
  lastActivityAt: timestamp("last_activity_at").defaultNow().notNull(),
  status: text("status").notNull().default("active"),
  cardsReviewed: integer("cards_reviewed").notNull().default(0),
  correctCount: integer("correct_count").notNull().default(0),
  incorrectCount: integer("incorrect_count").notNull().default(0),
  durationSeconds: integer("duration_seconds").notNull().default(0),
  mode: text("mode").notNull().default("all_cards"),
  currentCardIndex: integer("current_card_index").notNull().default(0),
  currentCardId: uuid("current_card_id"),
  cardOrder: jsonb("card_order").$type<string[]>(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (t) => ({
  userIdx: index("flashcard_sessions_user_idx").on(t.userId),
  setIdx: index("flashcard_sessions_set_idx").on(t.setId),
  statusIdx: index("flashcard_sessions_status_idx").on(t.status),
  startedIdx: index("flashcard_sessions_started_idx").on(t.startedAt),
  userSetStartedIdx: index("flashcard_sessions_user_set_started_idx").on(t.userId, t.setId, t.startedAt),
  activeUserSetModeIdx: uniqueIndex("flashcard_sessions_active_user_set_mode_idx").on(t.userId, t.setId, t.mode).where(sql`status = 'active'`),
}));
