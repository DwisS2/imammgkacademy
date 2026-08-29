ALTER TABLE "video_progress"
ADD COLUMN IF NOT EXISTS "watched_ranges" jsonb NOT NULL DEFAULT '[]'::jsonb;
