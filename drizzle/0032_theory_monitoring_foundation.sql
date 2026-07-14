CREATE TABLE IF NOT EXISTS "theory_item_progress" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "item_id" text NOT NULL,
  "lesson_id" text NOT NULL,
  "level" text NOT NULL,
  "material_type" text NOT NULL,
  "first_opened_at" timestamp DEFAULT now() NOT NULL,
  "last_opened_at" timestamp DEFAULT now() NOT NULL,
  "last_activity_at" timestamp DEFAULT now() NOT NULL,
  "viewed_count" integer DEFAULT 1 NOT NULL,
  "active_learning_seconds" integer DEFAULT 0 NOT NULL,
  "completed_at" timestamp,
  "status" text DEFAULT 'viewed' NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL,
  CONSTRAINT "theory_item_progress_user_id_item_id_unique" UNIQUE("user_id","item_id")
);

CREATE TABLE IF NOT EXISTS "theory_lesson_progress" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "lesson_id" text NOT NULL,
  "level" text NOT NULL,
  "material_type" text NOT NULL,
  "unit" integer NOT NULL,
  "status" text DEFAULT 'belum_mulai' NOT NULL,
  "items_viewed" integer DEFAULT 0 NOT NULL,
  "total_items" integer DEFAULT 0 NOT NULL,
  "progress_percent" integer DEFAULT 0 NOT NULL,
  "last_item_id" text,
  "last_material_type" text,
  "first_started_at" timestamp,
  "last_activity_at" timestamp,
  "completed_at" timestamp,
  "mastered_at" timestamp,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL,
  CONSTRAINT "theory_lesson_progress_user_id_lesson_id_unique" UNIQUE("user_id","lesson_id")
);

CREATE TABLE IF NOT EXISTS "theory_quiz_attempts" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "lesson_id" text NOT NULL,
  "level" text NOT NULL,
  "material_type" text NOT NULL,
  "unit" integer NOT NULL,
  "status" text DEFAULT 'started' NOT NULL,
  "attempt_number" integer NOT NULL,
  "started_at" timestamp DEFAULT now() NOT NULL,
  "completed_at" timestamp,
  "total_questions" integer DEFAULT 0 NOT NULL,
  "answered_questions" integer DEFAULT 0 NOT NULL,
  "correct_answers" integer DEFAULT 0 NOT NULL,
  "wrong_answers" integer DEFAULT 0 NOT NULL,
  "skipped_answers" integer DEFAULT 0 NOT NULL,
  "score" integer DEFAULT 0 NOT NULL,
  "duration_seconds" integer DEFAULT 0 NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE IF NOT EXISTS "theory_quiz_answers" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "attempt_id" uuid NOT NULL,
  "question_id" text NOT NULL,
  "question_kind" text DEFAULT 'meaning' NOT NULL,
  "selected_answer" text,
  "correct_answer" text,
  "is_correct" boolean NOT NULL,
  "answered_at" timestamp DEFAULT now() NOT NULL,
  "duration_seconds" integer DEFAULT 0 NOT NULL,
  CONSTRAINT "theory_quiz_answers_attempt_id_question_id_unique" UNIQUE("attempt_id","question_id")
);

DO $$ BEGIN
 ALTER TABLE "theory_item_progress" ADD CONSTRAINT "theory_item_progress_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN null; END $$;
DO $$ BEGIN
 ALTER TABLE "theory_item_progress" ADD CONSTRAINT "theory_item_progress_item_id_theory_items_id_fk" FOREIGN KEY ("item_id") REFERENCES "public"."theory_items"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN null; END $$;
DO $$ BEGIN
 ALTER TABLE "theory_lesson_progress" ADD CONSTRAINT "theory_lesson_progress_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN null; END $$;
DO $$ BEGIN
 ALTER TABLE "theory_lesson_progress" ADD CONSTRAINT "theory_lesson_progress_last_item_id_theory_items_id_fk" FOREIGN KEY ("last_item_id") REFERENCES "public"."theory_items"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN null; END $$;
DO $$ BEGIN
 ALTER TABLE "theory_quiz_attempts" ADD CONSTRAINT "theory_quiz_attempts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN null; END $$;
DO $$ BEGIN
 ALTER TABLE "theory_quiz_answers" ADD CONSTRAINT "theory_quiz_answers_attempt_id_theory_quiz_attempts_id_fk" FOREIGN KEY ("attempt_id") REFERENCES "public"."theory_quiz_attempts"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN null; END $$;
DO $$ BEGIN
 ALTER TABLE "theory_quiz_answers" ADD CONSTRAINT "theory_quiz_answers_question_id_theory_items_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."theory_items"("id") ON DELETE restrict ON UPDATE no action;
EXCEPTION WHEN duplicate_object THEN null; END $$;

CREATE INDEX IF NOT EXISTS "theory_item_progress_user_idx" ON "theory_item_progress" ("user_id");
CREATE INDEX IF NOT EXISTS "theory_item_progress_item_idx" ON "theory_item_progress" ("item_id");
CREATE INDEX IF NOT EXISTS "theory_item_progress_lesson_idx" ON "theory_item_progress" ("lesson_id");
CREATE INDEX IF NOT EXISTS "theory_item_progress_level_type_idx" ON "theory_item_progress" ("level","material_type");
CREATE INDEX IF NOT EXISTS "theory_item_progress_activity_idx" ON "theory_item_progress" ("last_activity_at");
CREATE INDEX IF NOT EXISTS "theory_lesson_progress_user_idx" ON "theory_lesson_progress" ("user_id");
CREATE INDEX IF NOT EXISTS "theory_lesson_progress_lesson_idx" ON "theory_lesson_progress" ("lesson_id");
CREATE INDEX IF NOT EXISTS "theory_lesson_progress_level_type_idx" ON "theory_lesson_progress" ("level","material_type");
CREATE INDEX IF NOT EXISTS "theory_lesson_progress_status_idx" ON "theory_lesson_progress" ("status");
CREATE INDEX IF NOT EXISTS "theory_lesson_progress_activity_idx" ON "theory_lesson_progress" ("last_activity_at");
CREATE INDEX IF NOT EXISTS "theory_lesson_progress_completed_idx" ON "theory_lesson_progress" ("completed_at");
CREATE INDEX IF NOT EXISTS "theory_quiz_attempts_user_idx" ON "theory_quiz_attempts" ("user_id");
CREATE INDEX IF NOT EXISTS "theory_quiz_attempts_lesson_idx" ON "theory_quiz_attempts" ("lesson_id");
CREATE INDEX IF NOT EXISTS "theory_quiz_attempts_status_idx" ON "theory_quiz_attempts" ("status");
CREATE INDEX IF NOT EXISTS "theory_quiz_attempts_started_idx" ON "theory_quiz_attempts" ("started_at");
CREATE INDEX IF NOT EXISTS "theory_quiz_attempts_user_lesson_started_idx" ON "theory_quiz_attempts" ("user_id","lesson_id","started_at");
CREATE INDEX IF NOT EXISTS "theory_quiz_answers_attempt_idx" ON "theory_quiz_answers" ("attempt_id");
CREATE INDEX IF NOT EXISTS "theory_quiz_answers_question_idx" ON "theory_quiz_answers" ("question_id");
