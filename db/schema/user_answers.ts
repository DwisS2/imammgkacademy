import { boolean, index, integer, pgTable, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";
import { users } from "./users";
import { questions } from "./questions";
import { tryoutSessions } from "./tryout_sessions";

export const userAnswers = pgTable("user_answers", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  sessionId: text("session_id").references(() => tryoutSessions.id, { onDelete: "cascade" }).notNull(),
  questionId: text("question_id").references(() => questions.id, { onDelete: "cascade" }).notNull(),
  subjectId: integer("subject_id"),
  subjectName: text("subject_name"),
  unitId: uuid("unit_id"),
  unitCode: text("unit_code"),
  unitNameJa: text("unit_name_ja"),
  unitNameId: text("unit_name_id"),
  chosenChoiceId: text("chosen_choice_id"),
  isCorrect: boolean("is_correct").notNull(),
  isSkipped: boolean("is_skipped").default(false).notNull(),
  timeSpentSeconds: integer("time_spent_seconds"),
  explanationViewed: boolean("explanation_viewed").default(false).notNull(),
  answerChangedCount: integer("answer_changed_count").default(0).notNull(),
  answeredAt: timestamp("answered_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at"),
}, (t) => ({
  sessionQuestionUnique: unique("user_answers_session_question_unique").on(t.sessionId, t.questionId),
  userIdx: index("user_answers_user_id_idx").on(t.userId),
  sessionIdx: index("user_answers_session_id_idx").on(t.sessionId),
  questionIdx: index("user_answers_question_id_idx").on(t.questionId),
  unitIdx: index("user_answers_unit_id_idx").on(t.unitId),
  answeredAtIdx: index("user_answers_answered_at_idx").on(t.answeredAt),
}));
