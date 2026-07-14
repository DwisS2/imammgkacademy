ALTER TABLE "nihonez_questions" ADD COLUMN "explanation_source" text;--> statement-breakpoint
ALTER TABLE "nihonez_questions" ADD COLUMN "explanation_scraped_at" timestamp;--> statement-breakpoint
ALTER TABLE "nihonez_questions" ADD COLUMN "explanation_status" text DEFAULT 'missing';