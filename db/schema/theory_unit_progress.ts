import { pgTable, text, integer, timestamp, uuid, unique } from "drizzle-orm/pg-core";
import { users } from "./users";

export const theoryUnitProgress = pgTable("theory_unit_progress", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  level: text("level").notNull(),       // "n1" | ... | "n5"
  type: text("type").notNull(),          // "kanji" | "javi" | "grammar"
  unit: integer("unit").notNull(),
  // "unit_test" = auto dari hasil unit-test, "manual" = user klik selesai
  completedVia: text("completed_via").notNull(),
  completedAt: timestamp("completed_at").defaultNow().notNull(),
}, (t) => ({
  unq: unique().on(t.userId, t.level, t.type, t.unit),
}));
