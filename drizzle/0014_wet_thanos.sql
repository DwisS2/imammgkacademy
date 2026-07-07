ALTER TABLE "jlpt_mock_exam_attempts" ADD COLUMN "played_audio_questions" jsonb DEFAULT '[]'::jsonb NOT NULL;--> statement-breakpoint
WITH ranked AS (
  SELECT "id", row_number() OVER (
    PARTITION BY "user_id", "exam_id"
    ORDER BY "last_activity_at" DESC, "started_at" DESC, "id" DESC
  ) AS position
  FROM "jlpt_mock_exam_attempts"
  WHERE "status" = 'active'
)
UPDATE "jlpt_mock_exam_attempts" AS attempt
SET "status" = 'abandoned', "abandoned_at" = now()
FROM ranked
WHERE attempt."id" = ranked."id" AND ranked.position > 1;--> statement-breakpoint
CREATE UNIQUE INDEX "unq_jlpt_mock_attempts_active_user_exam" ON "jlpt_mock_exam_attempts" USING btree ("user_id","exam_id") WHERE "jlpt_mock_exam_attempts"."status" = 'active';
