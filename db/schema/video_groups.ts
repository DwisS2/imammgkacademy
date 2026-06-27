import { pgTable, text, timestamp, uuid, integer, index } from "drizzle-orm/pg-core";

export const videoGroups = pgTable("video_groups", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  colorKey: text("color_key").notNull().default("orange"),
  iconPath: text("icon_path").notNull().default("M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"),
  orderIndex: integer("order_index").notNull().default(0),
  status: text("status").notNull().default("draft"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (t) => [
  index("video_groups_status_order_idx").on(t.status, t.orderIndex),
]);
