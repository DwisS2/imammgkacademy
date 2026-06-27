CREATE TABLE "flashcard_groups" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"color_key" text DEFAULT 'orange' NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"status" text DEFAULT 'draft' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "flashcard_sets" ADD COLUMN "group_id" uuid;--> statement-breakpoint
CREATE INDEX "flashcard_groups_status_order_idx" ON "flashcard_groups" USING btree ("status","order_index");--> statement-breakpoint
ALTER TABLE "flashcard_sets" ADD CONSTRAINT "flashcard_sets_group_id_flashcard_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."flashcard_groups"("id") ON DELETE set null ON UPDATE no action;
