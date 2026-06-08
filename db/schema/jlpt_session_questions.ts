import { pgTable, integer, uuid, unique, text } from "drizzle-orm/pg-core";
import { jlptPracticeSessions } from "./jlpt_practice_sessions";
import { jlptQuestions } from "./jlpt_questions";

export const jlptSessionQuestions = pgTable("jlpt_session_questions", {
  id: uuid("id").defaultRandom().primaryKey(),
  sessionId: text("session_id").references(() => jlptPracticeSessions.id, { onDelete: "cascade" }).notNull(),
  questionId: text("question_id").references(() => jlptQuestions.id, { onDelete: "cascade" }).notNull(),
  orderIndex: integer("order_index").notNull(),
}, (t) => ({
  unq: unique().on(t.sessionId, t.questionId),
}));
