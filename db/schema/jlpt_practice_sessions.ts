import { pgTable, text, integer, timestamp, uuid, index, jsonb } from "drizzle-orm/pg-core";
import { users } from "./users";

export const jlptPracticeSessions = pgTable("jlpt_practice_sessions", {
  id: text("id").primaryKey(), // nanoid or custom uuid string
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  level: text("level").notNull(), // e.g. "JLPT N3"
  sections: jsonb("sections").$type<string[]>().notNull(), // array of selected sections
  status: text("status").default("active").notNull(), // active, completed, abandoned
  totalQuestions: integer("total_questions").notNull(),
  answered: integer("answered").default(0).notNull(),
  correct: integer("correct").default(0).notNull(),
  skipped: integer("skipped").default(0).notNull(),
  scorePercent: integer("score_percent").default(0).notNull(),
  timeSpentSeconds: integer("time_spent_seconds").default(0).notNull(),
  startedAt: timestamp("started_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
  lastActivityAt: timestamp("last_activity_at").defaultNow().notNull(),
}, (t) => ({
  idxUser: index("idx_jlpt_sessions_user").on(t.userId),
  idxUserStatus: index("idx_jlpt_sessions_user_status").on(t.userId, t.status),
  idxLevel: index("idx_jlpt_sessions_level").on(t.level),
}));

// We need to import jsonb from drizzle-orm/pg-core
// Wait, is jsonb imported? Ah, in the imports I have "pgTable, text, integer, timestamp, uuid, index".
// I missed jsonb in the imports list! Let's correct it.
