CREATE TABLE "jlpt_mock_exam_answers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"attempt_id" uuid NOT NULL,
	"attempt_question_id" uuid NOT NULL,
	"chosen_answer" text,
	"is_correct" boolean DEFAULT false NOT NULL,
	"time_spent_seconds" integer DEFAULT 0 NOT NULL,
	"answered_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "unq_jlpt_mock_answer_question" UNIQUE("attempt_id","attempt_question_id")
);
--> statement-breakpoint
CREATE TABLE "jlpt_mock_exam_attempt_questions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"attempt_id" uuid NOT NULL,
	"source_question_id" text,
	"section_code" text NOT NULL,
	"section_name" text NOT NULL,
	"subsection_name" text,
	"question_number" integer,
	"order_index" integer NOT NULL,
	"question_text" text NOT NULL,
	"question_html" text,
	"options" jsonb NOT NULL,
	"options_html" jsonb,
	"correct_answer" text NOT NULL,
	"explanation" text,
	"passage_html" text,
	"image_urls" jsonb,
	"audio_url" text,
	CONSTRAINT "unq_jlpt_mock_attempt_question_order" UNIQUE("attempt_id","order_index")
);
--> statement-breakpoint
CREATE TABLE "jlpt_mock_exam_attempts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"exam_id" text NOT NULL,
	"mode" text NOT NULL,
	"status" text DEFAULT 'active' NOT NULL,
	"current_section" text,
	"section_started_at" timestamp,
	"section_deadline_at" timestamp,
	"break_started_at" timestamp,
	"break_deadline_at" timestamp,
	"section_durations" jsonb NOT NULL,
	"locked_sections" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"total_questions" integer NOT NULL,
	"answered" integer DEFAULT 0 NOT NULL,
	"correct" integer DEFAULT 0 NOT NULL,
	"score_percent" integer DEFAULT 0 NOT NULL,
	"focus_violations" integer DEFAULT 0 NOT NULL,
	"started_at" timestamp DEFAULT now() NOT NULL,
	"last_activity_at" timestamp DEFAULT now() NOT NULL,
	"completed_at" timestamp,
	"abandoned_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "jlpt_mock_exam_question_bookmarks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"question_id" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "unq_jlpt_mock_bookmark" UNIQUE("user_id","question_id")
);
--> statement-breakpoint
CREATE TABLE "jlpt_mock_exam_question_notes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"question_id" text NOT NULL,
	"content" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "unq_jlpt_mock_note" UNIQUE("user_id","question_id")
);
--> statement-breakpoint
CREATE TABLE "jlpt_mock_exam_question_overrides" (
	"question_id" text PRIMARY KEY NOT NULL,
	"question_text" text,
	"question_html" text,
	"options" jsonb,
	"options_html" jsonb,
	"correct_answer" text,
	"explanation" text,
	"passage_html" text,
	"image_urls" jsonb,
	"audio_url" text,
	"status" text,
	"updated_by" uuid,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "jlpt_mock_exam_question_reports" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"question_id" text NOT NULL,
	"category" text NOT NULL,
	"message" text,
	"status" text DEFAULT 'open' NOT NULL,
	"resolved_by" uuid,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"resolved_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "jlpt_mock_exams" (
	"id" text PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"source_url" text NOT NULL,
	"level" text NOT NULL,
	"status" text DEFAULT 'published' NOT NULL,
	"section_durations" jsonb NOT NULL,
	"question_count" integer DEFAULT 0 NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "jlpt_mock_exams_source_url_unique" UNIQUE("source_url")
);
--> statement-breakpoint
ALTER TABLE "nihonez_questions" ADD COLUMN "question_html" text;--> statement-breakpoint
ALTER TABLE "nihonez_questions" ADD COLUMN "options_html" jsonb;--> statement-breakpoint
ALTER TABLE "nihonez_questions" ADD COLUMN "source_image_urls" jsonb;--> statement-breakpoint
ALTER TABLE "nihonez_questions" ADD COLUMN "source_audio_url" text;--> statement-breakpoint
ALTER TABLE "nihonez_questions" ADD COLUMN "passage_html" text;--> statement-breakpoint
ALTER TABLE "nihonez_questions" ADD COLUMN "section_code" text;--> statement-breakpoint
ALTER TABLE "nihonez_questions" ADD COLUMN "subsection_name" text;--> statement-breakpoint
ALTER TABLE "nihonez_questions" ADD COLUMN "subsection_order" integer;--> statement-breakpoint
ALTER TABLE "nihonez_questions" ADD COLUMN "order_index" integer;--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_answers" ADD CONSTRAINT "jlpt_mock_exam_answers_attempt_id_jlpt_mock_exam_attempts_id_fk" FOREIGN KEY ("attempt_id") REFERENCES "public"."jlpt_mock_exam_attempts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_answers" ADD CONSTRAINT "jlpt_mock_exam_answers_attempt_question_id_jlpt_mock_exam_attempt_questions_id_fk" FOREIGN KEY ("attempt_question_id") REFERENCES "public"."jlpt_mock_exam_attempt_questions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_attempt_questions" ADD CONSTRAINT "jlpt_mock_exam_attempt_questions_attempt_id_jlpt_mock_exam_attempts_id_fk" FOREIGN KEY ("attempt_id") REFERENCES "public"."jlpt_mock_exam_attempts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_attempt_questions" ADD CONSTRAINT "jlpt_mock_exam_attempt_questions_source_question_id_nihonez_questions_id_fk" FOREIGN KEY ("source_question_id") REFERENCES "public"."nihonez_questions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_attempts" ADD CONSTRAINT "jlpt_mock_exam_attempts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_attempts" ADD CONSTRAINT "jlpt_mock_exam_attempts_exam_id_jlpt_mock_exams_id_fk" FOREIGN KEY ("exam_id") REFERENCES "public"."jlpt_mock_exams"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_question_bookmarks" ADD CONSTRAINT "jlpt_mock_exam_question_bookmarks_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_question_bookmarks" ADD CONSTRAINT "jlpt_mock_exam_question_bookmarks_question_id_nihonez_questions_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."nihonez_questions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_question_notes" ADD CONSTRAINT "jlpt_mock_exam_question_notes_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_question_notes" ADD CONSTRAINT "jlpt_mock_exam_question_notes_question_id_nihonez_questions_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."nihonez_questions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_question_overrides" ADD CONSTRAINT "jlpt_mock_exam_question_overrides_question_id_nihonez_questions_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."nihonez_questions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_question_overrides" ADD CONSTRAINT "jlpt_mock_exam_question_overrides_updated_by_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_question_reports" ADD CONSTRAINT "jlpt_mock_exam_question_reports_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_question_reports" ADD CONSTRAINT "jlpt_mock_exam_question_reports_question_id_nihonez_questions_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."nihonez_questions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_question_reports" ADD CONSTRAINT "jlpt_mock_exam_question_reports_resolved_by_users_id_fk" FOREIGN KEY ("resolved_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_jlpt_mock_answers_attempt" ON "jlpt_mock_exam_answers" USING btree ("attempt_id");--> statement-breakpoint
CREATE INDEX "idx_jlpt_mock_attempt_questions_attempt" ON "jlpt_mock_exam_attempt_questions" USING btree ("attempt_id");--> statement-breakpoint
CREATE INDEX "idx_jlpt_mock_attempts_user" ON "jlpt_mock_exam_attempts" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_jlpt_mock_attempts_user_status" ON "jlpt_mock_exam_attempts" USING btree ("user_id","status");--> statement-breakpoint
CREATE INDEX "idx_jlpt_mock_attempts_exam" ON "jlpt_mock_exam_attempts" USING btree ("exam_id");--> statement-breakpoint
CREATE INDEX "idx_jlpt_mock_reports_status" ON "jlpt_mock_exam_question_reports" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_jlpt_mock_reports_question" ON "jlpt_mock_exam_question_reports" USING btree ("question_id");--> statement-breakpoint
CREATE INDEX "idx_jlpt_mock_exams_level_status" ON "jlpt_mock_exams" USING btree ("level","status");--> statement-breakpoint
CREATE INDEX "idx_nihonez_questions_test_order" ON "nihonez_questions" USING btree ("test_url","order_index");