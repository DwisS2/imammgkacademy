ALTER TABLE "nihonez_questions" ADD COLUMN "explanation_id" text;--> statement-breakpoint
ALTER TABLE "nihonez_questions" ADD COLUMN "explanation_translated_at" timestamp;--> statement-breakpoint
ALTER TABLE "nihonez_questions" ADD COLUMN "explanation_translation_version" text;--> statement-breakpoint
ALTER TABLE "nihonez_questions" ADD COLUMN "explanation_translation_provider" text;