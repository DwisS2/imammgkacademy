ALTER TABLE "kokushi_pdf_progress"
ADD COLUMN IF NOT EXISTS "highest_page_reached" integer DEFAULT 1 NOT NULL,
ADD COLUMN IF NOT EXISTS "last_credited_at" timestamp,
ADD COLUMN IF NOT EXISTS "last_heartbeat_at" timestamp,
ADD COLUMN IF NOT EXISTS "last_client_event_id" text,
ADD COLUMN IF NOT EXISTS "last_client_sequence" integer,
ADD COLUMN IF NOT EXISTS "last_client_session_id" text;

UPDATE "kokushi_pdf_progress"
SET
  "highest_page_reached" = GREATEST(COALESCE("highest_page_reached", 1), COALESCE("last_page", 1)),
  "last_credited_at" = COALESCE("last_credited_at", "last_activity_at", "first_opened_at", "created_at"),
  "last_heartbeat_at" = COALESCE("last_heartbeat_at", "last_activity_at")
WHERE
  "last_credited_at" IS NULL
  OR "last_heartbeat_at" IS NULL
  OR "highest_page_reached" < COALESCE("last_page", 1);

CREATE INDEX IF NOT EXISTS "kokushi_pdf_progress_last_credited_idx" ON "kokushi_pdf_progress" ("last_credited_at");
