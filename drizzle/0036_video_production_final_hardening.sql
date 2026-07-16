ALTER TABLE "videos"
  ADD COLUMN IF NOT EXISTS "duration_seconds" integer,
  ADD COLUMN IF NOT EXISTS "duration_source" text,
  ADD COLUMN IF NOT EXISTS "duration_updated_at" timestamp;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'videos_duration_seconds_non_negative'
  ) THEN
    ALTER TABLE "videos"
      ADD CONSTRAINT "videos_duration_seconds_non_negative"
      CHECK ("duration_seconds" IS NULL OR ("duration_seconds" >= 0 AND "duration_seconds" <= 86400));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'videos_duration_source_valid'
  ) THEN
    ALTER TABLE "videos"
      ADD CONSTRAINT "videos_duration_source_valid"
      CHECK ("duration_source" IS NULL OR "duration_source" IN ('manual', 'player', 'metadata'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS "videos_playlist_order_idx" ON "videos" ("playlist_id", "order_index", "created_at");
CREATE INDEX IF NOT EXISTS "video_playlists_group_order_idx" ON "video_playlists" ("group_id", "order_index", "created_at");
CREATE INDEX IF NOT EXISTS "video_comments_video_created_id_idx" ON "video_comments" ("video_id", "created_at", "id");
CREATE INDEX IF NOT EXISTS "video_comments_video_student_reply_read_idx" ON "video_comments" ("video_id", "student_reply_read_at");
CREATE INDEX IF NOT EXISTS "video_progress_user_completed_activity_idx" ON "video_progress" ("user_id", "is_completed", "last_activity_at" DESC);
