import { pgTable, integer, uuid, unique, date } from "drizzle-orm/pg-core";
import { users } from "./users";

export const studyStreaks = pgTable("study_streaks", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  studyDate: date("study_date").notNull(), // format YYYY-MM-DD
  questionsDone: integer("questions_done").default(0).notNull(),
  correct: integer("correct").default(0).notNull(),
}, (t) => ({
  unq: unique().on(t.userId, t.studyDate),
}));
