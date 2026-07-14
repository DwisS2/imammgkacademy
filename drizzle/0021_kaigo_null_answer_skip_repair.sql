UPDATE "user_answers"
SET "is_skipped" = true,
    "is_correct" = false,
    "updated_at" = now()
WHERE "chosen_choice_id" IS NULL
  AND "is_skipped" = false;

WITH aggregates AS (
  SELECT
    "session_id",
    count(*) FILTER (WHERE "is_skipped" = false)::integer AS answered,
    count(*) FILTER (WHERE "is_skipped" = true)::integer AS skipped,
    count(*) FILTER (WHERE "is_correct" = true)::integer AS correct
  FROM "user_answers"
  GROUP BY "session_id"
)
UPDATE "tryout_sessions" s
SET "answered" = coalesce(a."answered", 0),
    "skipped" = coalesce(a."skipped", 0),
    "correct" = coalesce(a."correct", 0),
    "score_percent" = CASE
      WHEN s."total_questions" > 0 THEN round((coalesce(a."correct", 0)::numeric / s."total_questions") * 100)::integer
      ELSE 0
    END,
    "last_activity_at" = s."last_activity_at"
FROM aggregates a
WHERE s."id" = a."session_id";
