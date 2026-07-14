CREATE TABLE IF NOT EXISTS "kokushi_pdf_progress" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL,
  "document_id" uuid NOT NULL,
  "subject_id" uuid,
  "status" text DEFAULT 'not_started' NOT NULL,
  "first_opened_at" timestamp,
  "last_activity_at" timestamp,
  "completed_at" timestamp,
  "last_page" integer DEFAULT 1 NOT NULL,
  "total_pages" integer DEFAULT 0 NOT NULL,
  "viewed_pages_count" integer DEFAULT 0 NOT NULL,
  "progress_percent" integer DEFAULT 0 NOT NULL,
  "active_reading_seconds" integer DEFAULT 0 NOT NULL,
  "open_count" integer DEFAULT 0 NOT NULL,
  "reached_end" boolean DEFAULT false NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL,
  CONSTRAINT "kokushi_pdf_progress_user_id_document_id_unique" UNIQUE("user_id","document_id")
);

CREATE TABLE IF NOT EXISTS "kokushi_pdf_progress_pages" (
  "progress_id" uuid NOT NULL,
  "page_number" integer NOT NULL,
  "first_viewed_at" timestamp DEFAULT now() NOT NULL,
  "last_viewed_at" timestamp DEFAULT now() NOT NULL,
  "active_seconds" integer DEFAULT 0 NOT NULL,
  CONSTRAINT "kokushi_pdf_progress_pages_progress_id_page_number_unique" UNIQUE("progress_id","page_number")
);

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'kokushi_pdf_progress_user_id_users_id_fk') THEN
    ALTER TABLE "kokushi_pdf_progress"
    ADD CONSTRAINT "kokushi_pdf_progress_user_id_users_id_fk"
    FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'kokushi_pdf_progress_document_id_kokushi_pdfs_id_fk') THEN
    ALTER TABLE "kokushi_pdf_progress"
    ADD CONSTRAINT "kokushi_pdf_progress_document_id_kokushi_pdfs_id_fk"
    FOREIGN KEY ("document_id") REFERENCES "public"."kokushi_pdfs"("id") ON DELETE cascade ON UPDATE no action;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'kokushi_pdf_progress_subject_id_kokushi_subjects_id_fk') THEN
    ALTER TABLE "kokushi_pdf_progress"
    ADD CONSTRAINT "kokushi_pdf_progress_subject_id_kokushi_subjects_id_fk"
    FOREIGN KEY ("subject_id") REFERENCES "public"."kokushi_subjects"("id") ON DELETE set null ON UPDATE no action;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'kokushi_pdf_progress_pages_progress_fk') THEN
    ALTER TABLE "kokushi_pdf_progress_pages"
    ADD CONSTRAINT "kokushi_pdf_progress_pages_progress_fk"
    FOREIGN KEY ("progress_id") REFERENCES "public"."kokushi_pdf_progress"("id") ON DELETE cascade ON UPDATE no action;
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS "kokushi_pdf_progress_user_idx" ON "kokushi_pdf_progress" ("user_id");
CREATE INDEX IF NOT EXISTS "kokushi_pdf_progress_document_idx" ON "kokushi_pdf_progress" ("document_id");
CREATE INDEX IF NOT EXISTS "kokushi_pdf_progress_subject_idx" ON "kokushi_pdf_progress" ("subject_id");
CREATE INDEX IF NOT EXISTS "kokushi_pdf_progress_status_idx" ON "kokushi_pdf_progress" ("status");
CREATE INDEX IF NOT EXISTS "kokushi_pdf_progress_last_activity_idx" ON "kokushi_pdf_progress" ("last_activity_at");
CREATE INDEX IF NOT EXISTS "kokushi_pdf_progress_completed_idx" ON "kokushi_pdf_progress" ("completed_at");
CREATE INDEX IF NOT EXISTS "kokushi_pdf_progress_pages_progress_idx" ON "kokushi_pdf_progress_pages" ("progress_id");
