import { pgTable, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";

export const mogiExams = pgTable("mogi_exams", {
  id: text("id").primaryKey(), // e.g. "kaigo-39"
  round: text("round").notNull(), // e.g. "第39回"
  title: text("title").notNull(), // e.g. "介護福祉士国家試験 模擬試験"
  source: text("source").notNull(), // e.g. "中央法規"
  totalQuestions: integer("total_questions").notNull().default(125),
  passingScore: integer("passing_score").notNull().default(75),
  isActive: boolean("is_active").notNull().default(false),
  isArchived: boolean("is_archived").notNull().default(false),
  archivedAt: timestamp("archived_at"),
  archivedBy: text("archived_by"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at"),
});
