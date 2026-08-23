CREATE TABLE "ai_pilot_members" (
	"pilot_run_id" uuid NOT NULL,
	"user_id" uuid NOT NULL,
	"enrolled_at" timestamp DEFAULT now() NOT NULL,
	"removed_at" timestamp,
	CONSTRAINT "ai_pilot_members_pilot_run_id_user_id_pk" PRIMARY KEY("pilot_run_id","user_id")
);
--> statement-breakpoint
CREATE TABLE "ai_pilot_runs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"status" text DEFAULT 'active' NOT NULL,
	"starts_at" timestamp NOT NULL,
	"ends_at" timestamp NOT NULL,
	"created_by" uuid,
	"completed_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "ai_pilot_members" ADD CONSTRAINT "ai_pilot_members_pilot_run_id_ai_pilot_runs_id_fk" FOREIGN KEY ("pilot_run_id") REFERENCES "public"."ai_pilot_runs"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_pilot_members" ADD CONSTRAINT "ai_pilot_members_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ai_pilot_runs" ADD CONSTRAINT "ai_pilot_runs_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_ai_pilot_members_user" ON "ai_pilot_members" USING btree ("user_id","enrolled_at");--> statement-breakpoint
CREATE INDEX "idx_ai_pilot_runs_status" ON "ai_pilot_runs" USING btree ("status","starts_at");