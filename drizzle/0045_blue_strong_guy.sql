CREATE TABLE "ai_agent_runs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"request_id" uuid NOT NULL,
	"user_id" uuid NOT NULL,
	"conversation_id" uuid,
	"mode" text NOT NULL,
	"message" text NOT NULL,
	"context_snapshot" jsonb NOT NULL,
	"status" text NOT NULL,
	"response" jsonb,
	"error_class" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"completed_at" timestamp,
	CONSTRAINT "unq_ai_agent_runs_request" UNIQUE("request_id")
);
--> statement-breakpoint
CREATE TABLE "ai_agent_suggestions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"run_id" uuid NOT NULL,
	"suggestion_key" text NOT NULL,
	"label" text NOT NULL,
	"description" text,
	"tool_name" text,
	"input" jsonb,
	"href" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "unq_ai_agent_suggestion_key" UNIQUE("run_id","suggestion_key")
);
--> statement-breakpoint
CREATE TABLE "ai_agent_tool_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"run_id" uuid NOT NULL,
	"call_id" text NOT NULL,
	"tool_name" text NOT NULL,
	"kind" text NOT NULL,
	"input" jsonb,
	"output" jsonb,
	"error_class" text,
	"idempotency_key" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "unq_ai_agent_tool_event_call" UNIQUE("run_id","call_id")
);
--> statement-breakpoint
ALTER TABLE "ai_agent_runs" ADD CONSTRAINT "ai_agent_runs_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_agent_runs" ADD CONSTRAINT "ai_agent_runs_conversation_id_ai_conversations_id_fk" FOREIGN KEY ("conversation_id") REFERENCES "public"."ai_conversations"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_agent_suggestions" ADD CONSTRAINT "ai_agent_suggestions_run_id_ai_agent_runs_id_fk" FOREIGN KEY ("run_id") REFERENCES "public"."ai_agent_runs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_agent_tool_events" ADD CONSTRAINT "ai_agent_tool_events_run_id_ai_agent_runs_id_fk" FOREIGN KEY ("run_id") REFERENCES "public"."ai_agent_runs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_ai_agent_runs_user_created" ON "ai_agent_runs" USING btree ("user_id","created_at");--> statement-breakpoint
CREATE INDEX "idx_ai_agent_tool_events_run" ON "ai_agent_tool_events" USING btree ("run_id","created_at");