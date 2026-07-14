ALTER TABLE "video_comments" ADD COLUMN IF NOT EXISTS "is_read" boolean DEFAULT false NOT NULL;
ALTER TABLE "video_comments" ADD COLUMN IF NOT EXISTS "read_at" timestamp;
ALTER TABLE "video_comments" ADD COLUMN IF NOT EXISTS "read_by" uuid;
ALTER TABLE "video_comments" ADD COLUMN IF NOT EXISTS "replied_by" uuid;
ALTER TABLE "video_comments" ADD COLUMN IF NOT EXISTS "reply_updated_at" timestamp;
ALTER TABLE "video_comments" ADD COLUMN IF NOT EXISTS "updated_at" timestamp DEFAULT now() NOT NULL;

DO $$ BEGIN
 ALTER TABLE "video_comments" ADD CONSTRAINT "video_comments_read_by_users_id_fk" FOREIGN KEY ("read_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
 ALTER TABLE "video_comments" ADD CONSTRAINT "video_comments_replied_by_users_id_fk" FOREIGN KEY ("replied_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

UPDATE "video_comments"
SET
  "updated_at" = COALESCE("updated_at", "created_at", now()),
  "admin_replied_at" = CASE
    WHEN NULLIF(BTRIM("admin_reply"), '') IS NOT NULL THEN COALESCE("admin_replied_at", "created_at", now())
    ELSE "admin_replied_at"
  END,
  "is_read" = CASE
    WHEN NULLIF(BTRIM("admin_reply"), '') IS NOT NULL THEN true
    ELSE "is_read"
  END,
  "read_at" = CASE
    WHEN NULLIF(BTRIM("admin_reply"), '') IS NOT NULL THEN COALESCE("read_at", "admin_replied_at", "created_at", now())
    ELSE "read_at"
  END;

CREATE INDEX IF NOT EXISTS "video_comments_video_idx" ON "video_comments" ("video_id");
CREATE INDEX IF NOT EXISTS "video_comments_user_idx" ON "video_comments" ("user_id");
CREATE INDEX IF NOT EXISTS "video_comments_created_idx" ON "video_comments" ("created_at");
CREATE INDEX IF NOT EXISTS "video_comments_unread_idx" ON "video_comments" ("created_at" DESC) WHERE "is_read" = false;
CREATE INDEX IF NOT EXISTS "video_comments_unanswered_idx" ON "video_comments" ("created_at" DESC) WHERE "admin_replied_at" IS NULL;
