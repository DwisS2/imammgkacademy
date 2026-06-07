import { pgTable, text, boolean, integer, timestamp, uuid } from "drizzle-orm/pg-core";
import { users } from "./users";
import { questions } from "./questions";
import { tryoutSessions } from "./tryout_sessions";

export const userAnswers = pgTable("user_answers", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  sessionId: text("session_id").references(() => tryoutSessions.id, { onDelete: "cascade" }).notNull(),
  questionId: text("question_id").references(() => questions.id, { onDelete: "cascade" }).notNull(),
  chosenChoiceId: text("chosen_choice_id"), // Null if skipped/not chosen
  isCorrect: boolean("is_correct").notNull(),
  isSkipped: boolean("is_skipped").default(false).notNull(),
  timeSpentSeconds: integer("time_spent_seconds"), // duration to answer this question
  answeredAt: timestamp("answered_at").defaultNow().notNull(),
});
