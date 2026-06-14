CREATE TABLE "mogi_exams" (
	"id" text PRIMARY KEY NOT NULL,
	"round" text NOT NULL,
	"title" text NOT NULL,
	"source" text NOT NULL,
	"total_questions" integer DEFAULT 125 NOT NULL,
	"passing_score" integer DEFAULT 75 NOT NULL,
	"is_active" boolean DEFAULT false NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "mogi_sections" (
	"id" text PRIMARY KEY NOT NULL,
	"exam_id" text NOT NULL,
	"section_key" text NOT NULL,
	"label" text NOT NULL,
	"range" text NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "mogi_questions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"exam_id" text NOT NULL,
	"section_id" text NOT NULL,
	"number" integer NOT NULL,
	"part" integer DEFAULT 1 NOT NULL,
	"theme" text DEFAULT '' NOT NULL,
	"case_study" text,
	"question_ja" text NOT NULL,
	"question_translation_id" text DEFAULT '' NOT NULL,
	"options" jsonb NOT NULL,
	"answer" integer NOT NULL,
	"answer_circle" text DEFAULT '' NOT NULL,
	"explanation" jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp
);
--> statement-breakpoint
CREATE TABLE "mogi_sessions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"exam_id" text NOT NULL,
	"status" text DEFAULT 'active' NOT NULL,
	"total_questions" integer NOT NULL,
	"answered" integer DEFAULT 0 NOT NULL,
	"correct" integer DEFAULT 0 NOT NULL,
	"skipped" integer DEFAULT 0 NOT NULL,
	"score_percent" integer DEFAULT 0 NOT NULL,
	"last_question_index" integer DEFAULT 0 NOT NULL,
	"started_at" timestamp DEFAULT now() NOT NULL,
	"completed_at" timestamp,
	"last_activity_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "mogi_user_answers" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"session_id" uuid NOT NULL,
	"user_id" uuid NOT NULL,
	"question_id" uuid NOT NULL,
	"question_number" integer NOT NULL,
	"selected_option" integer,
	"is_correct" boolean NOT NULL,
	"answered_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "mogi_sections" ADD CONSTRAINT "mogi_sections_exam_id_mogi_exams_id_fk" FOREIGN KEY ("exam_id") REFERENCES "public"."mogi_exams"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mogi_questions" ADD CONSTRAINT "mogi_questions_exam_id_mogi_exams_id_fk" FOREIGN KEY ("exam_id") REFERENCES "public"."mogi_exams"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mogi_questions" ADD CONSTRAINT "mogi_questions_section_id_mogi_sections_id_fk" FOREIGN KEY ("section_id") REFERENCES "public"."mogi_sections"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mogi_sessions" ADD CONSTRAINT "mogi_sessions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mogi_sessions" ADD CONSTRAINT "mogi_sessions_exam_id_mogi_exams_id_fk" FOREIGN KEY ("exam_id") REFERENCES "public"."mogi_exams"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mogi_user_answers" ADD CONSTRAINT "mogi_user_answers_session_id_mogi_sessions_id_fk" FOREIGN KEY ("session_id") REFERENCES "public"."mogi_sessions"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mogi_user_answers" ADD CONSTRAINT "mogi_user_answers_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "mogi_user_answers" ADD CONSTRAINT "mogi_user_answers_question_id_mogi_questions_id_fk" FOREIGN KEY ("question_id") REFERENCES "public"."mogi_questions"("id") ON DELETE cascade ON UPDATE no action;