ALTER TABLE "video_progress"
ADD COLUMN IF NOT EXISTS "highest_position_seconds" integer DEFAULT 0 NOT NULL;

UPDATE "video_progress"
SET "highest_position_seconds" = GREATEST(
  COALESCE("highest_position_seconds", 0),
  COALESCE("last_position_seconds", 0),
  COALESCE("watched_seconds", 0)
);
