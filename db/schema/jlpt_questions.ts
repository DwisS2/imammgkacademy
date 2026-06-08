import { pgTable, text, jsonb, timestamp, index } from "drizzle-orm/pg-core";

export const jlptQuestions = pgTable("jlpt_questions", {
  id: text("id").primaryKey(), // unique question ID, e.g. "ltw-55"
  level: text("level").notNull(), // e.g. "JLPT N5"
  section: text("section").notNull(), // e.g. "Kosakata"
  status: text("status").default("published").notNull(), // draft, published, archived
  questionText: text("question_text").notNull(),
  options: jsonb("options").$type<string[]>().notNull(),
  correctAnswer: text("correct_answer").notNull(),
  explanation: text("explanation").notNull(),
  course: text("course"),
  sourceUrl: text("source_url"),
  audioUrl: text("audio_url"),
  imageUrls: jsonb("image_urls").$type<string[]>(),
  dataSource: text("data_source").default("learntowork").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at"),
}, (t) => ({
  idxLevel: index("idx_jlpt_questions_level").on(t.level),
  idxSection: index("idx_jlpt_questions_section").on(t.section),
  idxLevelSection: index("idx_jlpt_questions_level_section").on(t.level, t.section),
  idxStatus: index("idx_jlpt_questions_status").on(t.status),
}));
