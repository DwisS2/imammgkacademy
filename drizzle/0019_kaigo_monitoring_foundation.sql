ALTER TABLE "tryout_sessions" ADD COLUMN IF NOT EXISTS "exam_year" integer;
ALTER TABLE "tryout_sessions" ADD COLUMN IF NOT EXISTS "subject_id" integer;
ALTER TABLE "tryout_sessions" ADD COLUMN IF NOT EXISTS "subject_name" text;
ALTER TABLE "tryout_sessions" ADD COLUMN IF NOT EXISTS "attempt_number" integer DEFAULT 1 NOT NULL;

ALTER TABLE "user_answers" ADD COLUMN IF NOT EXISTS "explanation_viewed" boolean DEFAULT false NOT NULL;
ALTER TABLE "user_answers" ADD COLUMN IF NOT EXISTS "answer_changed_count" integer DEFAULT 0 NOT NULL;
ALTER TABLE "user_answers" ADD COLUMN IF NOT EXISTS "updated_at" timestamp;

UPDATE "tryout_sessions" s
SET "exam_year" = q."year"
FROM "session_questions" sq
JOIN "questions" q ON q."id" = sq."question_id"
WHERE s."id" = sq."session_id"
  AND s."exam_year" IS NULL
  AND s."mode" = 'year';

UPDATE "tryout_sessions" s
SET "subject_id" = q."subject_id",
    "subject_name" = q."subject_name"
FROM "session_questions" sq
JOIN "questions" q ON q."id" = sq."question_id"
WHERE s."id" = sq."session_id"
  AND s."subject_id" IS NULL
  AND s."mode" = 'subject';

DO $$
BEGIN
  DELETE FROM "user_answers" a
  USING "user_answers" b
  WHERE a."session_id" = b."session_id"
    AND a."question_id" = b."question_id"
    AND (
      a."answered_at" < b."answered_at"
      OR (a."answered_at" = b."answered_at" AND a.ctid < b.ctid)
    );

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'user_answers_session_question_unique'
  ) THEN
    ALTER TABLE "user_answers"
      ADD CONSTRAINT "user_answers_session_question_unique" UNIQUE ("session_id", "question_id");
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS "tryout_sessions_user_id_idx" ON "tryout_sessions" ("user_id");
CREATE INDEX IF NOT EXISTS "tryout_sessions_status_idx" ON "tryout_sessions" ("status");
CREATE INDEX IF NOT EXISTS "tryout_sessions_started_at_idx" ON "tryout_sessions" ("started_at");
CREATE INDEX IF NOT EXISTS "tryout_sessions_completed_at_idx" ON "tryout_sessions" ("completed_at");
CREATE INDEX IF NOT EXISTS "tryout_sessions_last_activity_at_idx" ON "tryout_sessions" ("last_activity_at");
CREATE INDEX IF NOT EXISTS "tryout_sessions_exam_year_idx" ON "tryout_sessions" ("exam_year");
CREATE INDEX IF NOT EXISTS "tryout_sessions_subject_id_idx" ON "tryout_sessions" ("subject_id");
CREATE INDEX IF NOT EXISTS "tryout_sessions_user_started_at_idx" ON "tryout_sessions" ("user_id", "started_at");

CREATE INDEX IF NOT EXISTS "user_answers_user_id_idx" ON "user_answers" ("user_id");
CREATE INDEX IF NOT EXISTS "user_answers_session_id_idx" ON "user_answers" ("session_id");
CREATE INDEX IF NOT EXISTS "user_answers_question_id_idx" ON "user_answers" ("question_id");
CREATE INDEX IF NOT EXISTS "user_answers_answered_at_idx" ON "user_answers" ("answered_at");
