import { pgTable, text, integer, timestamp } from "drizzle-orm/pg-core";
import { mogiExams } from "./mogi_exams";

export const mogiSections = pgTable("mogi_sections", {
  id: text("id").primaryKey(), // e.g. "kaigo-39-s1"
  examId: text("exam_id").references(() => mogiExams.id, { onDelete: "cascade" }).notNull(),
  sectionKey: text("section_key").notNull(), // original JSON key e.g. "s1"
  label: text("label").notNull(), // e.g. "人間の尊厳と自立"
  range: text("range").notNull(), // e.g. "問題1〜2"
  orderIndex: integer("order_index").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
