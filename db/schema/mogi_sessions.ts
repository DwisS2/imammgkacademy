import { pgTable, uuid, text, integer, timestamp } from "drizzle-orm/pg-core";
import { users } from "./users";
import { mogiExams } from "./mogi_exams";

export const mogiSessions = pgTable("mogi_sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  examId: text("exam_id").references(() => mogiExams.id, { onDelete: "cascade" }).notNull(),
  status: text("status").default("active").notNull(), // "active" | "completed"
  totalQuestions: integer("total_questions").notNull(),
  answered: integer("answered").default(0).notNull(),
  correct: integer("correct").default(0).notNull(),
  skipped: integer("skipped").default(0).notNull(),
  scorePercent: integer("score_percent").default(0).notNull(),
  lastQuestionIndex: integer("last_question_index").default(0).notNull(),
  startedAt: timestamp("started_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
  lastActivityAt: timestamp("last_activity_at").defaultNow().notNull(),
});
