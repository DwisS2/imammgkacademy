import { boolean, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { users } from "./users";
import { videos } from "./videos";

export const videoComments = pgTable("video_comments", {
  id: uuid("id").defaultRandom().primaryKey(),
  videoId: uuid("video_id").references(() => videos.id, { onDelete: "cascade" }).notNull(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  content: text("content").notNull(),
  adminReply: text("admin_reply"),
  adminRepliedAt: timestamp("admin_replied_at"),
  isRead: boolean("is_read").default(false).notNull(),
  readAt: timestamp("read_at"),
  readBy: uuid("read_by").references(() => users.id, { onDelete: "set null" }),
  repliedBy: uuid("replied_by").references(() => users.id, { onDelete: "set null" }),
  replyUpdatedAt: timestamp("reply_updated_at"),
  replyUpdatedBy: uuid("reply_updated_by").references(() => users.id, { onDelete: "set null" }),
  studentReplyReadAt: timestamp("student_reply_read_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
