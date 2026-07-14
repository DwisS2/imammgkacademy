import { pgTable, text, integer, jsonb, timestamp, uuid, unique, boolean } from "drizzle-orm/pg-core";
import { mogiExams } from "./mogi_exams";
import { mogiSections } from "./mogi_sections";

export type MogiOption = {
  no: number;
  text_ja: string;
  verdict: string;
  explanation_ja: string;
  explanation_id: string;
};

export type MogiExplanation = {
  inti_soal: string;
  keyword_kokushi: string[];
  jebakan_soal: string;
  cara_cepat: string;
  penjelasan_ja: string;
  penjelasan_id: string;
  materi_inti: string;
  hafalan_10detik: string;
};

export const mogiQuestions = pgTable("mogi_questions", {
  id: uuid("id").defaultRandom().primaryKey(),
  examId: text("exam_id").references(() => mogiExams.id, { onDelete: "cascade" }).notNull(),
  sectionId: text("section_id").references(() => mogiSections.id, { onDelete: "cascade" }).notNull(),
  number: integer("number").notNull(),
  part: integer("part").notNull().default(1),
  theme: text("theme").notNull().default(""),
  caseStudy: text("case_study"),
  questionJa: text("question_ja").notNull(),
  questionTranslationId: text("question_translation_id").notNull().default(""),
  options: jsonb("options").$type<MogiOption[]>().notNull(),
  answer: integer("answer").notNull(), // correct option number 1-5
  answerCircle: text("answer_circle").notNull().default(""),
  explanation: jsonb("explanation").$type<MogiExplanation>().notNull(),
  isArchived: boolean("is_archived").default(false).notNull(),
  archivedAt: timestamp("archived_at"),
  archivedBy: uuid("archived_by"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at"),
}, (t) => [
  unique("mogi_questions_exam_number_unique").on(t.examId, t.number),
]);
