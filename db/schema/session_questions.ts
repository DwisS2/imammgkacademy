import { pgTable, text, integer, uuid, unique } from "drizzle-orm/pg-core";
import { tryoutSessions } from "./tryout_sessions";
import { questions } from "./questions";

export const sessionQuestions = pgTable("session_questions", {
  id: uuid("id").defaultRandom().primaryKey(),
  sessionId: text("session_id").references(() => tryoutSessions.id, { onDelete: "cascade" }).notNull(),
  questionId: text("question_id").references(() => questions.id, { onDelete: "cascade" }).notNull(),
  orderIndex: integer("order_index").notNull(),
}, (t) => ({
  unq: unique().on(t.sessionId, t.questionId),
}));
