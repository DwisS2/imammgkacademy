ALTER TABLE "video_progress"
ADD COLUMN IF NOT EXISTS "playlist_id" uuid,
ADD COLUMN IF NOT EXISTS "status" text DEFAULT 'not_started' NOT NULL,
ADD COLUMN IF NOT EXISTS "started_at" timestamp,
ADD COLUMN IF NOT EXISTS "last_activity_at" timestamp,
ADD COLUMN IF NOT EXISTS "last_position_seconds" integer DEFAULT 0 NOT NULL,
ADD COLUMN IF NOT EXISTS "watched_seconds" integer DEFAULT 0 NOT NULL,
ADD COLUMN IF NOT EXISTS "duration_seconds" integer DEFAULT 0 NOT NULL,
ADD COLUMN IF NOT EXISTS "progress_percent" integer DEFAULT 0 NOT NULL,
ADD COLUMN IF NOT EXISTS "play_count" integer DEFAULT 0 NOT NULL,
ADD COLUMN IF NOT EXISTS "updated_at" timestamp DEFAULT now() NOT NULL;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'video_progress_playlist_id_video_playlists_id_fk'
  ) THEN
    ALTER TABLE "video_progress"
    ADD CONSTRAINT "video_progress_playlist_id_video_playlists_id_fk"
    FOREIGN KEY ("playlist_id") REFERENCES "public"."video_playlists"("id") ON DELETE set null ON UPDATE no action;
  END IF;
END $$;

UPDATE "video_progress" vp
SET
  "playlist_id" = COALESCE(vp."playlist_id", v."playlist_id"),
  "status" = CASE
    WHEN vp."is_completed" = true THEN 'completed'
    WHEN vp."last_activity_at" IS NOT NULL THEN 'in_progress'
    ELSE vp."status"
  END,
  "started_at" = COALESCE(vp."started_at", vp."created_at"),
  "last_activity_at" = COALESCE(vp."last_activity_at", vp."completed_at", vp."created_at"),
  "progress_percent" = LEAST(GREATEST(vp."progress_percent", CASE WHEN vp."is_completed" = true THEN 100 ELSE 0 END), 100),
  "updated_at" = COALESCE(vp."updated_at", now())
FROM "videos" v
WHERE vp."video_id" = v."id";

CREATE INDEX IF NOT EXISTS "video_progress_user_idx" ON "video_progress" ("user_id");
CREATE INDEX IF NOT EXISTS "video_progress_video_idx" ON "video_progress" ("video_id");
CREATE INDEX IF NOT EXISTS "video_progress_playlist_idx" ON "video_progress" ("playlist_id");
CREATE INDEX IF NOT EXISTS "video_progress_status_idx" ON "video_progress" ("status");
CREATE INDEX IF NOT EXISTS "video_progress_last_activity_idx" ON "video_progress" ("last_activity_at");
CREATE INDEX IF NOT EXISTS "video_progress_completed_idx" ON "video_progress" ("completed_at");
