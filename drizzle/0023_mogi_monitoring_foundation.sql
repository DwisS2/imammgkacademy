ALTER TABLE "mogi_exams"
ADD COLUMN IF NOT EXISTS "is_archived" boolean DEFAULT false NOT NULL,
ADD COLUMN IF NOT EXISTS "archived_at" timestamp,
ADD COLUMN IF NOT EXISTS "archived_by" text;

CREATE INDEX IF NOT EXISTS "mogi_exams_active_archive_idx"
ON "mogi_exams" ("is_active", "is_archived");

CREATE INDEX IF NOT EXISTS "mogi_sessions_user_activity_idx"
ON "mogi_sessions" ("user_id", "last_activity_at");

CREATE INDEX IF NOT EXISTS "mogi_sessions_exam_status_idx"
ON "mogi_sessions" ("exam_id", "status");

CREATE INDEX IF NOT EXISTS "mogi_answers_user_question_idx"
ON "mogi_user_answers" ("user_id", "question_id");

CREATE INDEX IF NOT EXISTS "mogi_questions_exam_archive_idx"
ON "mogi_questions" ("exam_id", "is_archived");
