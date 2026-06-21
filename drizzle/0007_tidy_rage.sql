CREATE TABLE "theory_items" (
	"id" text PRIMARY KEY NOT NULL,
	"remote_id" text,
	"source" text DEFAULT 'migii' NOT NULL,
	"source_url" text DEFAULT '' NOT NULL,
	"level" text NOT NULL,
	"level_number" integer NOT NULL,
	"type" text NOT NULL,
	"type_label" text NOT NULL,
	"unit" integer NOT NULL,
	"item_id" integer,
	"title" text NOT NULL,
	"reading" text,
	"meaning" text,
	"audio_url" text,
	"data" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "theory_overrides" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"item_id" text NOT NULL,
	"updated_by" uuid,
	"fields" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "theory_overrides_item_id_unique" UNIQUE("item_id")
);
--> statement-breakpoint
CREATE TABLE "theory_bookmarks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"item_id" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "theory_bookmarks_user_id_item_id_unique" UNIQUE("user_id","item_id")
);
--> statement-breakpoint
CREATE TABLE "theory_unit_progress" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"level" text NOT NULL,
	"type" text NOT NULL,
	"unit" integer NOT NULL,
	"completed_via" text NOT NULL,
	"completed_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "theory_unit_progress_user_id_level_type_unit_unique" UNIQUE("user_id","level","type","unit")
);
--> statement-breakpoint
ALTER TABLE "theory_overrides" ADD CONSTRAINT "theory_overrides_item_id_theory_items_id_fk" FOREIGN KEY ("item_id") REFERENCES "public"."theory_items"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "theory_overrides" ADD CONSTRAINT "theory_overrides_updated_by_users_id_fk" FOREIGN KEY ("updated_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "theory_bookmarks" ADD CONSTRAINT "theory_bookmarks_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "theory_bookmarks" ADD CONSTRAINT "theory_bookmarks_item_id_theory_items_id_fk" FOREIGN KEY ("item_id") REFERENCES "public"."theory_items"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "theory_unit_progress" ADD CONSTRAINT "theory_unit_progress_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "theory_items_level_type_idx" ON "theory_items" USING btree ("level_number","type");--> statement-breakpoint
CREATE INDEX "theory_items_unit_idx" ON "theory_items" USING btree ("level_number","type","unit");