import { pgTable, uuid, integer, boolean, timestamp, unique } from "drizzle-orm/pg-core";
import { users } from "./users";
import { mogiSessions } from "./mogi_sessions";
import { mogiQuestions } from "./mogi_questions";

export const mogiUserAnswers = pgTable("mogi_user_answers", {
  id: uuid("id").defaultRandom().primaryKey(),
  sessionId: uuid("session_id").references(() => mogiSessions.id, { onDelete: "cascade" }).notNull(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  questionId: uuid("question_id").references(() => mogiQuestions.id, { onDelete: "cascade" }).notNull(),
  questionNumber: integer("question_number").notNull(),
  selectedOption: integer("selected_option"),
  isCorrect: boolean("is_correct").notNull(),
  answeredAt: timestamp("answered_at").defaultNow().notNull(),
}, (t) => [
  unique("mogi_user_answers_session_question_unique").on(t.sessionId, t.questionId),
]);
