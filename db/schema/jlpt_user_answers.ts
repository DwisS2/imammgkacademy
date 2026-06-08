import { pgTable, text, boolean, integer, timestamp, uuid, index } from "drizzle-orm/pg-core";
import { users } from "./users";
import { jlptQuestions } from "./jlpt_questions";
import { jlptPracticeSessions } from "./jlpt_practice_sessions";

export const jlptUserAnswers = pgTable("jlpt_user_answers", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  sessionId: text("session_id").references(() => jlptPracticeSessions.id, { onDelete: "cascade" }).notNull(),
  questionId: text("question_id").references(() => jlptQuestions.id, { onDelete: "cascade" }).notNull(),
  chosenAnswer: text("chosen_answer"), // nullable if skipped
  isCorrect: boolean("is_correct").notNull(),
  isSkipped: boolean("is_skipped").default(false).notNull(),
  timeSpentSeconds: integer("time_spent_seconds"),
  answeredAt: timestamp("answered_at").defaultNow().notNull(),
}, (t) => ({
  idxUser: index("idx_jlpt_answers_user").on(t.userId),
  idxQuestion: index("idx_jlpt_answers_question").on(t.questionId),
  idxSession: index("idx_jlpt_answers_session").on(t.sessionId),
}));
