ALTER TABLE "flashcard_cards"
ADD COLUMN IF NOT EXISTS "is_archived" boolean DEFAULT false NOT NULL,
ADD COLUMN IF NOT EXISTS "archived_at" timestamp,
ADD COLUMN IF NOT EXISTS "archived_by" uuid;

DO $$ BEGIN
 ALTER TABLE "flashcard_cards"
 ADD CONSTRAINT "flashcard_cards_archived_by_users_id_fk"
 FOREIGN KEY ("archived_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;

CREATE INDEX IF NOT EXISTS "flashcard_cards_set_active_order_idx"
ON "flashcard_cards" ("set_id", "is_archived", "order_index");

CREATE INDEX IF NOT EXISTS "flashcard_cards_archived_idx"
ON "flashcard_cards" ("is_archived");

ALTER TABLE "flashcard_sessions"
ADD COLUMN IF NOT EXISTS "current_card_index" integer DEFAULT 0 NOT NULL,
ADD COLUMN IF NOT EXISTS "current_card_id" uuid,
ADD COLUMN IF NOT EXISTS "card_order" jsonb;

CREATE UNIQUE INDEX IF NOT EXISTS "flashcard_sessions_active_user_set_mode_idx"
ON "flashcard_sessions" ("user_id", "set_id", "mode")
WHERE "status" = 'active';

CREATE INDEX IF NOT EXISTS "flashcard_monitoring_active_cards_idx"
ON "flashcard_cards" ("set_id", "id")
WHERE "is_archived" = false;

CREATE INDEX IF NOT EXISTS "flashcard_progress_user_set_status_idx"
ON "flashcard_card_progress" ("user_id", "set_id", "status");

CREATE INDEX IF NOT EXISTS "flashcard_review_events_event_user_session_card_idx"
ON "flashcard_review_events" ("event_id", "user_id", "session_id", "card_id");
