import { pgTable, text, timestamp, uuid, integer } from "drizzle-orm/pg-core";
import { videoGroups } from "./video_groups";

export const videoPlaylists = pgTable("video_playlists", {
  id: uuid("id").defaultRandom().primaryKey(),
  groupId: uuid("group_id").references(() => videoGroups.id, { onDelete: "set null" }),
  title: text("title").notNull(),
  description: text("description"),
  status: text("status").notNull().default("draft"), // "draft" | "published"
  orderIndex: integer("order_index").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
