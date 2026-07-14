CREATE TABLE IF NOT EXISTS "kaigo_units" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "subject_id" integer NOT NULL,
  "subject_name_snapshot" text NOT NULL,
  "code" text NOT NULL,
  "name_ja" text NOT NULL,
  "name_id" text,
  "slug" text NOT NULL,
  "description" text,
  "position" integer DEFAULT 0 NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "is_archived" boolean DEFAULT false NOT NULL,
  "archived_at" timestamp,
  "archived_by" uuid,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp,
  CONSTRAINT "kaigo_units_subject_code_unique" UNIQUE ("subject_id", "code"),
  CONSTRAINT "kaigo_units_subject_slug_unique" UNIQUE ("subject_id", "slug")
);

DO $$ BEGIN
  ALTER TABLE "kaigo_units" ADD CONSTRAINT "kaigo_units_archived_by_users_id_fk"
    FOREIGN KEY ("archived_by") REFERENCES "users"("id") ON DELETE SET NULL;
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

ALTER TABLE "questions" ADD COLUMN IF NOT EXISTS "unit_id" uuid;
ALTER TABLE "tryout_sessions" ADD COLUMN IF NOT EXISTS "unit_id" uuid;
ALTER TABLE "tryout_sessions" ADD COLUMN IF NOT EXISTS "unit_code" text;
ALTER TABLE "tryout_sessions" ADD COLUMN IF NOT EXISTS "unit_name_ja" text;
ALTER TABLE "tryout_sessions" ADD COLUMN IF NOT EXISTS "unit_name_id" text;
ALTER TABLE "user_answers" ADD COLUMN IF NOT EXISTS "subject_id" integer;
ALTER TABLE "user_answers" ADD COLUMN IF NOT EXISTS "subject_name" text;
ALTER TABLE "user_answers" ADD COLUMN IF NOT EXISTS "unit_id" uuid;
ALTER TABLE "user_answers" ADD COLUMN IF NOT EXISTS "unit_code" text;
ALTER TABLE "user_answers" ADD COLUMN IF NOT EXISTS "unit_name_ja" text;
ALTER TABLE "user_answers" ADD COLUMN IF NOT EXISTS "unit_name_id" text;

DO $$ BEGIN
  ALTER TABLE "questions" ADD CONSTRAINT "questions_unit_id_kaigo_units_id_fk"
    FOREIGN KEY ("unit_id") REFERENCES "kaigo_units"("id") ON DELETE RESTRICT;
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

CREATE INDEX IF NOT EXISTS "kaigo_units_subject_id_idx" ON "kaigo_units" ("subject_id");
CREATE INDEX IF NOT EXISTS "kaigo_units_active_idx" ON "kaigo_units" ("is_active");
CREATE INDEX IF NOT EXISTS "kaigo_units_archived_idx" ON "kaigo_units" ("is_archived");
CREATE INDEX IF NOT EXISTS "kaigo_units_subject_position_idx" ON "kaigo_units" ("subject_id", "position");
CREATE INDEX IF NOT EXISTS "questions_unit_id_idx" ON "questions" ("unit_id");
CREATE INDEX IF NOT EXISTS "questions_subject_unit_idx" ON "questions" ("subject_id", "unit_id");
CREATE INDEX IF NOT EXISTS "tryout_sessions_unit_id_idx" ON "tryout_sessions" ("unit_id");
CREATE INDEX IF NOT EXISTS "user_answers_unit_id_idx" ON "user_answers" ("unit_id");
