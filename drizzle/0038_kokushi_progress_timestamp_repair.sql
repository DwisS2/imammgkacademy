UPDATE "kokushi_pdf_progress"
SET
  "first_opened_at" = CASE
    WHEN "first_opened_at" IS NOT NULL AND "first_opened_at" < "created_at" - interval '1 minute'
      THEN "created_at"
    ELSE "first_opened_at"
  END,
  "last_activity_at" = CASE
    WHEN "last_activity_at" IS NOT NULL AND "last_activity_at" < "created_at" - interval '1 minute'
      THEN "created_at"
    ELSE "last_activity_at"
  END,
  "completed_at" = CASE
    WHEN "completed_at" IS NOT NULL AND "completed_at" < "created_at" - interval '1 minute'
      THEN "created_at"
    ELSE "completed_at"
  END,
  "last_credited_at" = CASE
    WHEN "last_credited_at" IS NOT NULL AND "last_credited_at" < "created_at" - interval '1 minute'
      THEN "created_at"
    ELSE "last_credited_at"
  END,
  "last_heartbeat_at" = CASE
    WHEN "last_heartbeat_at" IS NOT NULL AND "last_heartbeat_at" < "created_at" - interval '1 minute'
      THEN "created_at"
    ELSE "last_heartbeat_at"
  END,
  "updated_at" = GREATEST("updated_at", "created_at")
WHERE
  ("first_opened_at" IS NOT NULL AND "first_opened_at" < "created_at" - interval '1 minute')
  OR ("last_activity_at" IS NOT NULL AND "last_activity_at" < "created_at" - interval '1 minute')
  OR ("completed_at" IS NOT NULL AND "completed_at" < "created_at" - interval '1 minute')
  OR ("last_credited_at" IS NOT NULL AND "last_credited_at" < "created_at" - interval '1 minute')
  OR ("last_heartbeat_at" IS NOT NULL AND "last_heartbeat_at" < "created_at" - interval '1 minute')
  OR "updated_at" < "created_at";

UPDATE "kokushi_pdf_progress_pages" pp
SET
  "first_viewed_at" = GREATEST(pp."first_viewed_at", p."created_at"),
  "last_viewed_at" = GREATEST(pp."last_viewed_at", p."created_at")
FROM "kokushi_pdf_progress" p
WHERE pp."progress_id" = p."id"
  AND (
    pp."first_viewed_at" < p."created_at" - interval '1 minute'
    OR pp."last_viewed_at" < p."created_at" - interval '1 minute'
  );
