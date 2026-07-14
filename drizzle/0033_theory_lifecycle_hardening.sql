ALTER TABLE "theory_items" ADD COLUMN IF NOT EXISTS "position" integer DEFAULT 0 NOT NULL;
ALTER TABLE "theory_items" ADD COLUMN IF NOT EXISTS "status" text DEFAULT 'published' NOT NULL;
ALTER TABLE "theory_items" ADD COLUMN IF NOT EXISTS "is_archived" boolean DEFAULT false NOT NULL;
ALTER TABLE "theory_items" ADD COLUMN IF NOT EXISTS "archived_at" timestamp;
ALTER TABLE "theory_items" ADD COLUMN IF NOT EXISTS "archived_by" uuid;
ALTER TABLE "theory_items" ADD COLUMN IF NOT EXISTS "published_at" timestamp DEFAULT now() NOT NULL;
ALTER TABLE "theory_items" ADD COLUMN IF NOT EXISTS "content_version" integer DEFAULT 1 NOT NULL;

UPDATE "theory_items"
SET "status" = 'published',
    "is_archived" = false,
    "published_at" = COALESCE("published_at", now()),
    "content_version" = COALESCE("content_version", 1),
    "position" = COALESCE("position", COALESCE("item_id", 0))
WHERE "status" IS NULL
   OR "published_at" IS NULL
   OR "content_version" IS NULL
   OR "position" IS NULL;

DO $$ BEGIN
 ALTER TABLE "theory_items" ADD CONSTRAINT "theory_items_archived_by_users_id_fk" FOREIGN KEY ("archived_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN null; END $$;

CREATE TABLE IF NOT EXISTS "theory_quiz_attempt_questions" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "attempt_id" uuid NOT NULL,
  "question_id" text NOT NULL,
  "question_kind" text DEFAULT 'meaning' NOT NULL,
  "question_text" text NOT NULL,
  "correct_answer" text,
  "order_index" integer DEFAULT 0 NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  CONSTRAINT "theory_quiz_attempt_questions_attempt_id_question_id_unique" UNIQUE("attempt_id","question_id")
);

ALTER TABLE "theory_quiz_answers" ADD COLUMN IF NOT EXISTS "question_text" text DEFAULT '' NOT NULL;

DO $$ BEGIN
 ALTER TABLE "theory_quiz_attempt_questions" ADD CONSTRAINT "theory_quiz_attempt_questions_attempt_id_theory_quiz_attempts_id_fk" FOREIGN KEY ("attempt_id") REFERENCES "public"."theory_quiz_attempts"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN null; END $$;
DO $$ BEGIN
 ALTER TABLE "theory_quiz_attempt_questions" ADD CONSTRAINT "theory_quiz_attempt_questions_question_id_theory_items_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."theory_items"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN null; END $$;

INSERT INTO "theory_quiz_attempt_questions" ("attempt_id", "question_id", "question_kind", "question_text", "correct_answer", "order_index", "created_at")
SELECT a."attempt_id", a."question_id", a."question_kind", COALESCE(NULLIF(a."question_text", ''), ti."title", a."question_id"), a."correct_answer", row_number() over (partition by a."attempt_id" order by a."answered_at", a."question_id") - 1, a."answered_at"
FROM "theory_quiz_answers" a
LEFT JOIN "theory_items" ti ON ti."id" = a."question_id"
ON CONFLICT ("attempt_id","question_id") DO NOTHING;

UPDATE "theory_quiz_answers" a
SET "question_text" = COALESCE(NULLIF(a."question_text", ''), q."question_text", ti."title", a."question_id")
FROM "theory_quiz_attempt_questions" q
LEFT JOIN "theory_items" ti ON ti."id" = q."question_id"
WHERE q."attempt_id" = a."attempt_id"
  AND q."question_id" = a."question_id";

CREATE INDEX IF NOT EXISTS "theory_items_active_idx" ON "theory_items" ("level_number","type","unit","status","is_archived");
CREATE INDEX IF NOT EXISTS "theory_quiz_attempt_questions_attempt_idx" ON "theory_quiz_attempt_questions" ("attempt_id");
CREATE INDEX IF NOT EXISTS "theory_quiz_attempt_questions_question_idx" ON "theory_quiz_attempt_questions" ("question_id");
