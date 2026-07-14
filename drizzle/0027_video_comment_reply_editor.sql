ALTER TABLE "video_comments" ADD COLUMN IF NOT EXISTS "reply_updated_by" uuid;

DO $$ BEGIN
 ALTER TABLE "video_comments" ADD CONSTRAINT "video_comments_reply_updated_by_users_id_fk" FOREIGN KEY ("reply_updated_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

CREATE INDEX IF NOT EXISTS "video_comments_replied_status_created_idx" ON "video_comments" ("admin_replied_at", "is_read", "created_at");
CREATE INDEX IF NOT EXISTS "video_comments_reply_updated_by_idx" ON "video_comments" ("reply_updated_by");
