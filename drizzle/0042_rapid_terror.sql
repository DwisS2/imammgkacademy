WITH ranked_feedback AS (
  SELECT id, row_number() OVER (PARTITION BY message_id ORDER BY created_at DESC, id DESC) AS duplicate_rank
  FROM ai_feedback
  WHERE message_id IS NOT NULL
)
DELETE FROM ai_feedback
WHERE id IN (SELECT id FROM ranked_feedback WHERE duplicate_rank > 1);
--> statement-breakpoint
ALTER TABLE "ai_feedback" ADD CONSTRAINT "unq_ai_feedback_message" UNIQUE("message_id");
