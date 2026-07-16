ALTER TABLE "video_comments" ADD COLUMN IF NOT EXISTS "student_reply_read_at" timestamp;

UPDATE "video_comments"
SET "student_reply_read_at" = coalesce("reply_updated_at", "admin_replied_at")
WHERE "student_reply_read_at" IS NULL
  AND coalesce("reply_updated_at", "admin_replied_at") IS NOT NULL;

CREATE INDEX IF NOT EXISTS "video_comments_student_reply_read_idx"
  ON "video_comments" ("video_id", "user_id", "admin_replied_at", "reply_updated_at", "student_reply_read_at");
