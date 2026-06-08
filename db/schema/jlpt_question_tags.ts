import { pgTable, text, uuid, unique } from "drizzle-orm/pg-core";
import { jlptQuestions } from "./jlpt_questions";

export const jlptQuestionTags = pgTable("jlpt_question_tags", {
  id: uuid("id").defaultRandom().primaryKey(),
  questionId: text("question_id").references(() => jlptQuestions.id, { onDelete: "cascade" }).notNull(),
  tag: text("tag").notNull(),
}, (t) => ({
  unq: unique().on(t.questionId, t.tag),
}));
