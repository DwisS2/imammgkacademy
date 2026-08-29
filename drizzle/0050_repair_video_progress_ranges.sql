-- Repair schema drift where migration 0049 is recorded in the ledger but the column is missing.
ALTER TABLE "video_progress"
ADD COLUMN IF NOT EXISTS "watched_ranges" jsonb NOT NULL DEFAULT '[]'::jsonb;
