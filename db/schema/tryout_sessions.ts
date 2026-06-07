import { pgTable, text, integer, timestamp, uuid } from "drizzle-orm/pg-core";
import { users } from "./users";

export const tryoutSessions = pgTable("tryout_sessions", {
  id: text("id").primaryKey(), // unique session ID, e.g. nanoid or custom uuid
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  title: text("title").notNull(),
  mode: text("mode").notNull(), // "year" | "subject" | "selection"
  status: text("status").default("active").notNull(), // active, completed, abandoned
  totalQuestions: integer("total_questions").notNull(),
  answered: integer("answered").default(0).notNull(),
  correct: integer("correct").default(0).notNull(),
  skipped: integer("skipped").default(0).notNull(),
  scorePercent: integer("score_percent").default(0).notNull(),
  timeLimitSeconds: integer("time_limit_seconds"), // null means no limit
  timeSpentSeconds: integer("time_spent_seconds").default(0).notNull(),
  startedAt: timestamp("started_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
  lastActivityAt: timestamp("last_activity_at").defaultNow().notNull(),
});
