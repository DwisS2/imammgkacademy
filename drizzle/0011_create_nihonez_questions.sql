CREATE TABLE "nihonez_questions" (
	"id" text PRIMARY KEY NOT NULL,
	"test_name" text NOT NULL,
	"test_url" text NOT NULL,
	"level" text NOT NULL,
	"section_name" text NOT NULL,
	"question_number" integer,
	"question_text" text NOT NULL,
	"options" jsonb NOT NULL,
	"correct_answer" text NOT NULL,
	"explanation" text,
	"image_urls" jsonb,
	"audio_url" text,
	"status" text DEFAULT 'imported' NOT NULL,
	"scraped_at" timestamp DEFAULT now() NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "idx_nihonez_questions_level" ON "nihonez_questions" USING btree ("level");--> statement-breakpoint
CREATE INDEX "idx_nihonez_questions_section" ON "nihonez_questions" USING btree ("section_name");--> statement-breakpoint
CREATE INDEX "idx_nihonez_questions_level_section" ON "nihonez_questions" USING btree ("level","section_name");--> statement-breakpoint
CREATE INDEX "idx_nihonez_questions_test_name" ON "nihonez_questions" USING btree ("test_name");--> statement-breakpoint
CREATE INDEX "idx_nihonez_questions_status" ON "nihonez_questions" USING btree ("status");