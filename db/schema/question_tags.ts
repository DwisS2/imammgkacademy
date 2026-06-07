import { pgTable, text, uuid, unique } from "drizzle-orm/pg-core";
import { questions } from "./questions";

export const questionTags = pgTable("question_tags", {
  id: uuid("id").defaultRandom().primaryKey(),
  questionId: text("question_id").references(() => questions.id, { onDelete: "cascade" }).notNull(),
  tag: text("tag").notNull(),
}, (t) => ({
  unq: unique().on(t.questionId, t.tag),
}));
