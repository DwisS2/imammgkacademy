CREATE TABLE "course_packages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" text NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "course_packages_code_unique" UNIQUE("code")
);--> statement-breakpoint
CREATE TABLE "package_features" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"package_id" uuid NOT NULL,
	"feature" text NOT NULL,
	"enabled" boolean DEFAULT false NOT NULL,
	"daily_limit" integer,
	"input_token_limit" integer,
	"output_token_limit" integer,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	CONSTRAINT "package_features_package_id_feature_unique" UNIQUE("package_id","feature")
);--> statement-breakpoint
CREATE TABLE "user_package_assignments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"package_id" uuid NOT NULL,
	"starts_at" timestamp DEFAULT now() NOT NULL,
	"expires_at" timestamp,
	"source" text DEFAULT 'manual' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE TABLE "ai_audit_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"actor_id" uuid,
	"action" text NOT NULL,
	"target_type" text NOT NULL,
	"target_id" text,
	"before" jsonb,
	"after" jsonb,
	"created_at" timestamp DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE TABLE "ai_citations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"message_id" uuid NOT NULL,
	"chunk_id" uuid NOT NULL,
	"rank" integer NOT NULL,
	"score" numeric(8, 6),
	"quoted_span" text,
	"page" integer,
	"timestamp_seconds" integer,
	CONSTRAINT "ai_citations_message_id_rank_unique" UNIQUE("message_id","rank")
);--> statement-breakpoint
CREATE TABLE "ai_conversations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"feature" text NOT NULL,
	"title" text,
	"context" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"expires_at" timestamp NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE TABLE "ai_feature_configs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"feature" text NOT NULL,
	"package_id" uuid,
	"enabled" boolean DEFAULT false NOT NULL,
	"daily_limit" integer NOT NULL,
	"input_token_limit" integer NOT NULL,
	"output_token_limit" integer NOT NULL,
	"provider_config_id" uuid,
	"prompt_version_id" uuid,
	"model_override" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE TABLE "ai_feedback" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid,
	"message_id" uuid,
	"rating" integer NOT NULL,
	"reason" text,
	"consent_to_share" boolean DEFAULT false NOT NULL,
	"redacted_snapshot" jsonb,
	"status" text DEFAULT 'new' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"resolved_at" timestamp
);--> statement-breakpoint
CREATE TABLE "ai_generated_attempts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"exercise_id" uuid NOT NULL,
	"user_id" uuid NOT NULL,
	"answers" jsonb NOT NULL,
	"score" integer NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE TABLE "ai_generated_exercises" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"label" text DEFAULT 'Dibuat AI' NOT NULL,
	"validation_status" text NOT NULL,
	"source_citations" jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE TABLE "ai_generated_questions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"exercise_id" uuid NOT NULL,
	"order_index" integer NOT NULL,
	"prompt" text NOT NULL,
	"options" jsonb NOT NULL,
	"correct_answer" text NOT NULL,
	"explanation" text NOT NULL
);--> statement-breakpoint
CREATE TABLE "ai_index_jobs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"source_id" uuid NOT NULL,
	"status" text DEFAULT 'queued' NOT NULL,
	"cursor" text,
	"attempts" integer DEFAULT 0 NOT NULL,
	"lease_owner" text,
	"leased_until" timestamp,
	"error_summary" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"started_at" timestamp,
	"completed_at" timestamp,
	"updated_at" timestamp DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE TABLE "ai_knowledge_chunks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"source_id" uuid NOT NULL,
	"chunk_key" text NOT NULL,
	"parent_key" text,
	"text" text NOT NULL,
	"checksum" text NOT NULL,
	"language" text DEFAULT 'ja-id' NOT NULL,
	"jlpt_level" text,
	"category" text,
	"answer_visibility" text DEFAULT 'public' NOT NULL,
	"page_from" integer,
	"page_to" integer,
	"timestamp_from" integer,
	"timestamp_to" integer,
	"embedding" jsonb,
	"embedding_model" text,
	"embedding_dimension" integer,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ai_knowledge_chunks_source_id_chunk_key_unique" UNIQUE("source_id","chunk_key")
);--> statement-breakpoint
CREATE TABLE "ai_knowledge_sources" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"module" text NOT NULL,
	"source_type" text NOT NULL,
	"source_key" text NOT NULL,
	"title" text NOT NULL,
	"rights_status" text DEFAULT 'unverified' NOT NULL,
	"rights_evidence" text,
	"index_eligible" boolean DEFAULT false NOT NULL,
	"published" boolean DEFAULT false NOT NULL,
	"content_version" text NOT NULL,
	"checksum" text NOT NULL,
	"package_feature" text,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ai_knowledge_sources_module_source_type_source_key_unique" UNIQUE("module","source_type","source_key")
);--> statement-breakpoint
CREATE TABLE "ai_learning_profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"version" integer NOT NULL,
	"confidence" text NOT NULL,
	"evidence_from" timestamp,
	"evidence_to" timestamp,
	"facts" jsonb NOT NULL,
	"calculations" jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ai_learning_profiles_user_id_version_unique" UNIQUE("user_id","version")
);--> statement-breakpoint
CREATE TABLE "ai_messages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"conversation_id" uuid NOT NULL,
	"role" text NOT NULL,
	"content" text NOT NULL,
	"status" text DEFAULT 'complete' NOT NULL,
	"provider_config_id" uuid,
	"prompt_version_id" uuid,
	"expires_at" timestamp NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE TABLE "ai_prompt_versions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"feature" text NOT NULL,
	"version" integer NOT NULL,
	"prompt" text NOT NULL,
	"checksum" text NOT NULL,
	"status" text DEFAULT 'draft' NOT NULL,
	"author_id" uuid,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ai_prompt_versions_feature_version_unique" UNIQUE("feature","version")
);--> statement-breakpoint
CREATE TABLE "ai_provider_configs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"base_url" text NOT NULL,
	"model" text NOT NULL,
	"secret_env_key" text NOT NULL,
	"enabled" boolean DEFAULT false NOT NULL,
	"is_default" boolean DEFAULT false NOT NULL,
	"capabilities" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"price_card" jsonb,
	"price_card_version" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE TABLE "ai_question_locks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"attempt_type" text NOT NULL,
	"attempt_id" text NOT NULL,
	"question_id" text NOT NULL,
	"reason" text DEFAULT 'ask_ai' NOT NULL,
	"locked_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ai_question_locks_user_id_attempt_type_attempt_id_question_id_unique" UNIQUE("user_id","attempt_type","attempt_id","question_id")
);--> statement-breakpoint
CREATE TABLE "ai_recommendations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"profile_id" uuid NOT NULL,
	"source_id" uuid NOT NULL,
	"rank" integer NOT NULL,
	"reason_facts" jsonb NOT NULL,
	"narrative" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE TABLE "ai_study_plans" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"target_level" text NOT NULL,
	"target_date" text NOT NULL,
	"availability" jsonb NOT NULL,
	"schedule" jsonb NOT NULL,
	"narrative" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);--> statement-breakpoint
CREATE TABLE "ai_usage_buckets" (
	"bucket_date" text NOT NULL,
	"user_id" uuid NOT NULL,
	"feature" text NOT NULL,
	"requests" integer DEFAULT 0 NOT NULL,
	"input_tokens" integer DEFAULT 0 NOT NULL,
	"output_tokens" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "ai_usage_buckets_bucket_date_user_id_feature_pk" PRIMARY KEY("bucket_date","user_id","feature")
);--> statement-breakpoint
CREATE TABLE "ai_usage_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid,
	"request_id" uuid NOT NULL,
	"feature" text NOT NULL,
	"provider" text NOT NULL,
	"model" text NOT NULL,
	"input_tokens" integer DEFAULT 0 NOT NULL,
	"output_tokens" integer DEFAULT 0 NOT NULL,
	"usage_kind" text DEFAULT 'estimated' NOT NULL,
	"latency_ms" integer NOT NULL,
	"status" text NOT NULL,
	"error_class" text,
	"source_ids" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "ai_usage_events_request_id_unique" UNIQUE("request_id")
);--> statement-breakpoint
ALTER TABLE "package_features" ADD CONSTRAINT "package_features_package_id_course_packages_id_fk" FOREIGN KEY ("package_id") REFERENCES "public"."course_packages"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_package_assignments" ADD CONSTRAINT "user_package_assignments_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_package_assignments" ADD CONSTRAINT "user_package_assignments_package_id_course_packages_id_fk" FOREIGN KEY ("package_id") REFERENCES "public"."course_packages"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_audit_events" ADD CONSTRAINT "ai_audit_events_actor_id_users_id_fk" FOREIGN KEY ("actor_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_citations" ADD CONSTRAINT "ai_citations_message_id_ai_messages_id_fk" FOREIGN KEY ("message_id") REFERENCES "public"."ai_messages"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_citations" ADD CONSTRAINT "ai_citations_chunk_id_ai_knowledge_chunks_id_fk" FOREIGN KEY ("chunk_id") REFERENCES "public"."ai_knowledge_chunks"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_conversations" ADD CONSTRAINT "ai_conversations_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_feature_configs" ADD CONSTRAINT "ai_feature_configs_package_id_course_packages_id_fk" FOREIGN KEY ("package_id") REFERENCES "public"."course_packages"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_feature_configs" ADD CONSTRAINT "ai_feature_configs_provider_config_id_ai_provider_configs_id_fk" FOREIGN KEY ("provider_config_id") REFERENCES "public"."ai_provider_configs"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_feature_configs" ADD CONSTRAINT "ai_feature_configs_prompt_version_id_ai_prompt_versions_id_fk" FOREIGN KEY ("prompt_version_id") REFERENCES "public"."ai_prompt_versions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_feedback" ADD CONSTRAINT "ai_feedback_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_feedback" ADD CONSTRAINT "ai_feedback_message_id_ai_messages_id_fk" FOREIGN KEY ("message_id") REFERENCES "public"."ai_messages"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_generated_attempts" ADD CONSTRAINT "ai_generated_attempts_exercise_id_ai_generated_exercises_id_fk" FOREIGN KEY ("exercise_id") REFERENCES "public"."ai_generated_exercises"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_generated_attempts" ADD CONSTRAINT "ai_generated_attempts_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_generated_exercises" ADD CONSTRAINT "ai_generated_exercises_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_generated_questions" ADD CONSTRAINT "ai_generated_questions_exercise_id_ai_generated_exercises_id_fk" FOREIGN KEY ("exercise_id") REFERENCES "public"."ai_generated_exercises"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_index_jobs" ADD CONSTRAINT "ai_index_jobs_source_id_ai_knowledge_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."ai_knowledge_sources"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_knowledge_chunks" ADD CONSTRAINT "ai_knowledge_chunks_source_id_ai_knowledge_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."ai_knowledge_sources"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_learning_profiles" ADD CONSTRAINT "ai_learning_profiles_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_messages" ADD CONSTRAINT "ai_messages_conversation_id_ai_conversations_id_fk" FOREIGN KEY ("conversation_id") REFERENCES "public"."ai_conversations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_messages" ADD CONSTRAINT "ai_messages_provider_config_id_ai_provider_configs_id_fk" FOREIGN KEY ("provider_config_id") REFERENCES "public"."ai_provider_configs"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_messages" ADD CONSTRAINT "ai_messages_prompt_version_id_ai_prompt_versions_id_fk" FOREIGN KEY ("prompt_version_id") REFERENCES "public"."ai_prompt_versions"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_prompt_versions" ADD CONSTRAINT "ai_prompt_versions_author_id_users_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_question_locks" ADD CONSTRAINT "ai_question_locks_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_recommendations" ADD CONSTRAINT "ai_recommendations_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_recommendations" ADD CONSTRAINT "ai_recommendations_profile_id_ai_learning_profiles_id_fk" FOREIGN KEY ("profile_id") REFERENCES "public"."ai_learning_profiles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_recommendations" ADD CONSTRAINT "ai_recommendations_source_id_ai_knowledge_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."ai_knowledge_sources"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_study_plans" ADD CONSTRAINT "ai_study_plans_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_usage_buckets" ADD CONSTRAINT "ai_usage_buckets_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_usage_events" ADD CONSTRAINT "ai_usage_events_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_user_package_validity" ON "user_package_assignments" USING btree ("user_id","expires_at");--> statement-breakpoint
CREATE INDEX "idx_ai_audit_created" ON "ai_audit_events" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "idx_ai_conversations_user" ON "ai_conversations" USING btree ("user_id","updated_at");--> statement-breakpoint
CREATE INDEX "idx_ai_index_jobs_status" ON "ai_index_jobs" USING btree ("status","leased_until");--> statement-breakpoint
CREATE INDEX "idx_ai_chunks_source" ON "ai_knowledge_chunks" USING btree ("source_id");--> statement-breakpoint
CREATE INDEX "idx_ai_source_eligibility" ON "ai_knowledge_sources" USING btree ("rights_status","index_eligible","published");--> statement-breakpoint
CREATE INDEX "idx_ai_usage_quota" ON "ai_usage_events" USING btree ("user_id","feature","created_at");--> statement-breakpoint
CREATE INDEX "idx_ai_chunks_text_trgm" ON "ai_knowledge_chunks" USING gin ("text" gin_trgm_ops);
--> statement-breakpoint
CREATE UNIQUE INDEX "ai_feature_global_unique" ON "ai_feature_configs" ("feature") WHERE "package_id" IS NULL;
--> statement-breakpoint
CREATE UNIQUE INDEX "ai_feature_package_unique" ON "ai_feature_configs" ("feature", "package_id") WHERE "package_id" IS NOT NULL;
--> statement-breakpoint
CREATE UNIQUE INDEX "ai_provider_default_unique" ON "ai_provider_configs" ("is_default") WHERE "is_default" = true;
--> statement-breakpoint
CREATE OR REPLACE FUNCTION prevent_locked_jlpt_practice_answer_change() RETURNS trigger AS $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM ai_question_locks l
    WHERE l.user_id = OLD.user_id
      AND l.attempt_type = 'jlpt_practice'
      AND l.attempt_id = OLD.session_id
      AND l.question_id = OLD.question_id
  ) THEN
    RAISE EXCEPTION 'AI_QUESTION_LOCKED' USING ERRCODE = '23514';
  END IF;
  IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
CREATE TRIGGER jlpt_practice_ai_lock_guard
BEFORE UPDATE ON jlpt_user_answers
FOR EACH ROW EXECUTE FUNCTION prevent_locked_jlpt_practice_answer_change();
--> statement-breakpoint
CREATE OR REPLACE FUNCTION enforce_active_owned_jlpt_practice_answer() RETURNS trigger AS $$
DECLARE session_owner uuid;
DECLARE session_state text;
BEGIN
  SELECT user_id, status INTO session_owner, session_state
  FROM jlpt_practice_sessions WHERE id = NEW.session_id FOR UPDATE;
  IF session_owner IS NULL OR session_owner <> NEW.user_id THEN
    RAISE EXCEPTION 'JLPT_SESSION_NOT_OWNED' USING ERRCODE = '23514';
  END IF;
  IF session_state <> 'active' THEN
    RAISE EXCEPTION 'JLPT_SESSION_LOCKED' USING ERRCODE = '23514';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM jlpt_session_questions sq WHERE sq.session_id = NEW.session_id AND sq.question_id = NEW.question_id) THEN
    RAISE EXCEPTION 'JLPT_QUESTION_NOT_IN_SESSION' USING ERRCODE = '23514';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
CREATE TRIGGER jlpt_practice_session_integrity_guard
BEFORE INSERT OR UPDATE ON jlpt_user_answers
FOR EACH ROW EXECUTE FUNCTION enforce_active_owned_jlpt_practice_answer();
--> statement-breakpoint
CREATE OR REPLACE FUNCTION prevent_locked_jlpt_mock_answer_change() RETURNS trigger AS $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM ai_question_locks l
    JOIN jlpt_mock_exam_attempts a ON a.id = OLD.attempt_id
    JOIN jlpt_mock_exam_attempt_questions q ON q.id = OLD.attempt_question_id
    WHERE l.user_id = a.user_id
      AND l.attempt_type = 'jlpt_mock_practice'
      AND l.attempt_id = OLD.attempt_id::text
      AND l.question_id = q.source_question_id
  ) THEN
    RAISE EXCEPTION 'AI_QUESTION_LOCKED' USING ERRCODE = '23514';
  END IF;
  IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
--> statement-breakpoint
CREATE TRIGGER jlpt_mock_ai_lock_guard
BEFORE UPDATE ON jlpt_mock_exam_answers
FOR EACH ROW EXECUTE FUNCTION prevent_locked_jlpt_mock_answer_change();
