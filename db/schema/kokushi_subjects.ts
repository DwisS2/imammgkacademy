import { pgTable, text, timestamp, uuid, integer, index } from "drizzle-orm/pg-core";

export const kokushiSubjects = pgTable("kokushi_subjects", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  nameId: text("name_id").notNull(),
  description: text("description"),
  colorKey: text("color_key").notNull().default("orange"),
  iconPath: text("icon_path").notNull(),
  orderIndex: integer("order_index").notNull().default(0),
  status: text("status").notNull().default("draft"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (t) => [
  // M-1: index for the status+order query on every user page load
  index("kokushi_subjects_status_order_idx").on(t.status, t.orderIndex, t.createdAt),
]);
