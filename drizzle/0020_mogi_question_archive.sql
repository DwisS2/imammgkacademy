ALTER TABLE "mogi_questions" ADD COLUMN IF NOT EXISTS "is_archived" boolean DEFAULT false NOT NULL;
ALTER TABLE "mogi_questions" ADD COLUMN IF NOT EXISTS "archived_at" timestamp;
ALTER TABLE "mogi_questions" ADD COLUMN IF NOT EXISTS "archived_by" uuid;
