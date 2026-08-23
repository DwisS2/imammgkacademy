CREATE TABLE "ai_agent_learning_sessions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"idempotency_key" text NOT NULL,
	"session_type" text NOT NULL,
	"topics" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"scenario" text,
	"question_count" integer DEFAULT 10 NOT NULL,
	"status" text DEFAULT 'created' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "unq_ai_agent_learning_session_idempotency" UNIQUE("idempotency_key")
);
--> statement-breakpoint
ALTER TABLE "ai_agent_learning_sessions" ADD CONSTRAINT "ai_agent_learning_sessions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_ai_agent_learning_sessions_user" ON "ai_agent_learning_sessions" USING btree ("user_id","created_at");