import { pgTable, timestamp, uuid, boolean, unique, integer, text, index, jsonb } from "drizzle-orm/pg-core";
import { users } from "./users";
import { videos } from "./videos";
import { videoPlaylists } from "./video_playlists";

export const videoProgress = pgTable("video_progress", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  videoId: uuid("video_id").references(() => videos.id, { onDelete: "cascade" }).notNull(),
  playlistId: uuid("playlist_id").references(() => videoPlaylists.id, { onDelete: "set null" }),
  status: text("status").notNull().default("not_started"),
  startedAt: timestamp("started_at"),
  lastActivityAt: timestamp("last_activity_at"),
  isCompleted: boolean("is_completed").notNull().default(false),
  completedAt: timestamp("completed_at"),
  lastPositionSeconds: integer("last_position_seconds").notNull().default(0),
  watchedSeconds: integer("watched_seconds").notNull().default(0),
  watchedRanges: jsonb("watched_ranges").$type<Array<[number, number]>>().notNull().default([]),
  highestPositionSeconds: integer("highest_position_seconds").notNull().default(0),
  durationSeconds: integer("duration_seconds").notNull().default(0),
  progressPercent: integer("progress_percent").notNull().default(0),
  playCount: integer("play_count").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (t) => ({
  unq: unique().on(t.userId, t.videoId),
  userIdx: index("video_progress_user_idx").on(t.userId),
  videoIdx: index("video_progress_video_idx").on(t.videoId),
  playlistIdx: index("video_progress_playlist_idx").on(t.playlistId),
  statusIdx: index("video_progress_status_idx").on(t.status),
  activityIdx: index("video_progress_last_activity_idx").on(t.lastActivityAt),
  completedIdx: index("video_progress_completed_idx").on(t.completedAt),
}));
