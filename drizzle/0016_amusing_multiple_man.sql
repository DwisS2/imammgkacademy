CREATE TABLE "jlpt_mock_exam_rate_limits" (
	"user_id" uuid NOT NULL,
	"operation" text NOT NULL,
	"count" integer DEFAULT 0 NOT NULL,
	"reset_at" timestamp NOT NULL,
	CONSTRAINT "unq_jlpt_mock_rate_limit_user_operation" UNIQUE("user_id","operation")
);
--> statement-breakpoint
ALTER TABLE "jlpt_mock_exam_rate_limits" ADD CONSTRAINT "jlpt_mock_exam_rate_limits_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_jlpt_mock_rate_limits_reset_at" ON "jlpt_mock_exam_rate_limits" USING btree ("reset_at");