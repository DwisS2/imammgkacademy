import { index, pgTable, text, integer, jsonb, timestamp, boolean, uuid } from "drizzle-orm/pg-core";
import { kaigoUnits } from "./kaigo_units";

export const questions = pgTable("questions", {
  id: text("id").primaryKey(), // unique question ID, e.g. "2025-001"
  source: text("source").notNull().default("kaigofukushi"), // e.g. "kaigofukushi", "jlpt"
  year: integer("year").notNull(),
  examRound: text("exam_round").notNull(),
  subjectId: integer("subject_id").notNull(),
  subjectName: text("subject_name").notNull(),
  number: integer("number").notNull(),
  promptHtml: text("prompt_html").notNull(),
  choices: jsonb("choices").$type<{ id: string; label: string; html: string }[]>().notNull(),
  correctChoiceId: text("correct_choice_id").notNull(),
  explanationHtml: text("explanation_html").notNull(),
  explanationId: text("explanation_id"), // Indonesian/bilingual explanation
  difficulty: text("difficulty"), // easy, medium, hard
  unitId: uuid("unit_id").references(() => kaigoUnits.id, { onDelete: "restrict" }),
  isVerified: boolean("is_verified").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at"),
}, (t) => ({
  unitIdx: index("questions_unit_id_idx").on(t.unitId),
  subjectUnitIdx: index("questions_subject_unit_idx").on(t.subjectId, t.unitId),
}));
