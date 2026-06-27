import { pgTable, text, timestamp, uuid, integer } from "drizzle-orm/pg-core";

export const flashcardGroups = pgTable("flashcard_groups", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  description: text("description"),
  colorKey: text("color_key").notNull().default("orange"),
  orderIndex: integer("order_index").notNull().default(0),
  status: text("status").notNull().default("draft"), // "draft" | "published"
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
