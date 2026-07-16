import { pgTable, text, timestamp, uuid, integer } from "drizzle-orm/pg-core";
import { videoPlaylists } from "./video_playlists";

export const videos = pgTable("videos", {
  id: uuid("id").defaultRandom().primaryKey(),
  playlistId: uuid("playlist_id").references(() => videoPlaylists.id, { onDelete: "cascade" }).notNull(),
  title: text("title").notNull(),
  description: text("description"),
  youtubeUrl: text("youtube_url").notNull(),
  youtubeId: text("youtube_id").notNull(),
  durationSeconds: integer("duration_seconds"),
  durationSource: text("duration_source"),
  durationUpdatedAt: timestamp("duration_updated_at"),
  orderIndex: integer("order_index").notNull().default(0),
  attachmentUrl: text("attachment_url"),
  attachmentName: text("attachment_name"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
