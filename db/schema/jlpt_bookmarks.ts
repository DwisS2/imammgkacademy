import { pgTable, text, timestamp, uuid, unique } from "drizzle-orm/pg-core";
import { users } from "./users";
import { jlptQuestions } from "./jlpt_questions";

export const jlptBookmarks = pgTable("jlpt_bookmarks", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  questionId: text("question_id").references(() => jlptQuestions.id, { onDelete: "cascade" }).notNull(),
  note: text("note"), // optional notes from user
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (t) => ({
  unq: unique().on(t.userId, t.questionId),
}));
