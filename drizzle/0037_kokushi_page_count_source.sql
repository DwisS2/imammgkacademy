ALTER TABLE "kokushi_pdfs"
ADD COLUMN IF NOT EXISTS "page_count_source" text DEFAULT 'unknown' NOT NULL,
ADD COLUMN IF NOT EXISTS "page_count_verified_at" timestamp,
ADD COLUMN IF NOT EXISTS "page_count_mismatch" boolean DEFAULT false NOT NULL,
ADD COLUMN IF NOT EXISTS "previous_page_count" integer;

UPDATE "kokushi_pdfs"
SET "page_count_source" = CASE
  WHEN "page_count" IS NULL THEN 'unknown'
  ELSE 'legacy'
END
WHERE "page_count_source" = 'unknown';

ALTER TABLE "kokushi_pdf_progress_pages"
ADD COLUMN IF NOT EXISTS "excluded_by_page_count_reconciliation" boolean DEFAULT false NOT NULL;

CREATE INDEX IF NOT EXISTS "kokushi_pdfs_page_count_mismatch_idx"
ON "kokushi_pdfs" ("page_count_mismatch")
WHERE "page_count_mismatch" = true;
