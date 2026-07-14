ALTER TABLE "flashcard_card_progress" ADD COLUMN IF NOT EXISTS "set_id" uuid;
ALTER TABLE "flashcard_card_progress" ADD COLUMN IF NOT EXISTS "first_seen_at" timestamp;
ALTER TABLE "flashcard_card_progress" ADD COLUMN IF NOT EXISTS "last_reviewed_at" timestamp;
ALTER TABLE "flashcard_card_progress" ADD COLUMN IF NOT EXISTS "mastered_at" timestamp;
ALTER TABLE "flashcard_card_progress" ADD COLUMN IF NOT EXISTS "review_count" integer DEFAULT 0 NOT NULL;
ALTER TABLE "flashcard_card_progress" ADD COLUMN IF NOT EXISTS "correct_count" integer DEFAULT 0 NOT NULL;
ALTER TABLE "flashcard_card_progress" ADD COLUMN IF NOT EXISTS "incorrect_count" integer DEFAULT 0 NOT NULL;
ALTER TABLE "flashcard_card_progress" ADD COLUMN IF NOT EXISTS "consecutive_correct" integer DEFAULT 0 NOT NULL;
ALTER TABLE "flashcard_card_progress" ADD COLUMN IF NOT EXISTS "last_result" text;
ALTER TABLE "flashcard_card_progress" ADD COLUMN IF NOT EXISTS "created_at" timestamp DEFAULT now() NOT NULL;

UPDATE "flashcard_card_progress" p
SET
  "set_id" = c."set_id",
  "first_seen_at" = COALESCE(p."first_seen_at", p."updated_at"),
  "last_reviewed_at" = COALESCE(p."last_reviewed_at", p."updated_at"),
  "review_count" = CASE WHEN p."review_count" <= 0 THEN 1 ELSE p."review_count" END,
  "correct_count" = CASE WHEN p."status" = 'dikuasai' AND p."correct_count" <= 0 THEN 1 ELSE p."correct_count" END,
  "incorrect_count" = CASE WHEN p."status" = 'masih_dipelajari' AND p."incorrect_count" <= 0 THEN 1 ELSE p."incorrect_count" END,
  "consecutive_correct" = CASE WHEN p."status" = 'dikuasai' AND p."consecutive_correct" <= 0 THEN 1 ELSE p."consecutive_correct" END,
  "last_result" = COALESCE(p."last_result", CASE WHEN p."status" = 'dikuasai' THEN 'correct' ELSE 'learning' END),
  "mastered_at" = CASE WHEN p."status" = 'dikuasai' THEN COALESCE(p."mastered_at", p."updated_at") ELSE p."mastered_at" END
FROM "flashcard_cards" c
WHERE c."id" = p."card_id";

DO $$ BEGIN
 ALTER TABLE "flashcard_card_progress" ADD CONSTRAINT "flashcard_card_progress_set_id_flashcard_sets_id_fk" FOREIGN KEY ("set_id") REFERENCES "public"."flashcard_sets"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS "flashcard_sessions" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "set_id" uuid,
  "started_at" timestamp DEFAULT now() NOT NULL,
  "completed_at" timestamp,
  "last_activity_at" timestamp DEFAULT now() NOT NULL,
  "status" text DEFAULT 'active' NOT NULL,
  "cards_reviewed" integer DEFAULT 0 NOT NULL,
  "correct_count" integer DEFAULT 0 NOT NULL,
  "incorrect_count" integer DEFAULT 0 NOT NULL,
  "duration_seconds" integer DEFAULT 0 NOT NULL,
  "mode" text DEFAULT 'all_cards' NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

DO $$ BEGIN
 ALTER TABLE "flashcard_sessions" ADD CONSTRAINT "flashcard_sessions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
DO $$ BEGIN
 ALTER TABLE "flashcard_sessions" ADD CONSTRAINT "flashcard_sessions_set_id_flashcard_sets_id_fk" FOREIGN KEY ("set_id") REFERENCES "public"."flashcard_sets"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS "flashcard_review_events" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "event_id" text NOT NULL,
  "session_id" uuid,
  "user_id" uuid NOT NULL,
  "set_id" uuid,
  "card_id" uuid NOT NULL,
  "result" text NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  CONSTRAINT "flashcard_review_events_event_id_unique" UNIQUE("event_id")
);

DO $$ BEGIN
 ALTER TABLE "flashcard_review_events" ADD CONSTRAINT "flashcard_review_events_session_id_flashcard_sessions_id_fk" FOREIGN KEY ("session_id") REFERENCES "public"."flashcard_sessions"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
DO $$ BEGIN
 ALTER TABLE "flashcard_review_events" ADD CONSTRAINT "flashcard_review_events_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
DO $$ BEGIN
 ALTER TABLE "flashcard_review_events" ADD CONSTRAINT "flashcard_review_events_set_id_flashcard_sets_id_fk" FOREIGN KEY ("set_id") REFERENCES "public"."flashcard_sets"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
DO $$ BEGIN
 ALTER TABLE "flashcard_review_events" ADD CONSTRAINT "flashcard_review_events_card_id_flashcard_cards_id_fk" FOREIGN KEY ("card_id") REFERENCES "public"."flashcard_cards"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

CREATE INDEX IF NOT EXISTS "flashcard_progress_user_idx" ON "flashcard_card_progress" ("user_id");
CREATE INDEX IF NOT EXISTS "flashcard_progress_card_idx" ON "flashcard_card_progress" ("card_id");
CREATE INDEX IF NOT EXISTS "flashcard_progress_set_idx" ON "flashcard_card_progress" ("set_id");
CREATE INDEX IF NOT EXISTS "flashcard_progress_status_idx" ON "flashcard_card_progress" ("status");
CREATE INDEX IF NOT EXISTS "flashcard_progress_last_reviewed_idx" ON "flashcard_card_progress" ("last_reviewed_at");
CREATE INDEX IF NOT EXISTS "flashcard_progress_mastered_idx" ON "flashcard_card_progress" ("mastered_at");
CREATE INDEX IF NOT EXISTS "flashcard_sessions_user_idx" ON "flashcard_sessions" ("user_id");
CREATE INDEX IF NOT EXISTS "flashcard_sessions_set_idx" ON "flashcard_sessions" ("set_id");
CREATE INDEX IF NOT EXISTS "flashcard_sessions_status_idx" ON "flashcard_sessions" ("status");
CREATE INDEX IF NOT EXISTS "flashcard_sessions_started_idx" ON "flashcard_sessions" ("started_at");
CREATE INDEX IF NOT EXISTS "flashcard_sessions_user_set_started_idx" ON "flashcard_sessions" ("user_id", "set_id", "started_at");
CREATE UNIQUE INDEX IF NOT EXISTS "flashcard_sessions_one_active_per_user_set_mode_idx"
  ON "flashcard_sessions" ("user_id", "set_id", "mode")
  WHERE "status" = 'active';
CREATE INDEX IF NOT EXISTS "flashcard_review_events_user_idx" ON "flashcard_review_events" ("user_id");
CREATE INDEX IF NOT EXISTS "flashcard_review_events_session_idx" ON "flashcard_review_events" ("session_id");
CREATE INDEX IF NOT EXISTS "flashcard_review_events_card_idx" ON "flashcard_review_events" ("card_id");
CREATE INDEX IF NOT EXISTS "flashcard_review_events_set_idx" ON "flashcard_review_events" ("set_id");
CREATE INDEX IF NOT EXISTS "flashcard_review_events_created_idx" ON "flashcard_review_events" ("created_at");
