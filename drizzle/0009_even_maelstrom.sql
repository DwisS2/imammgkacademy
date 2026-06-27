CREATE TABLE "video_groups" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"color_key" text DEFAULT 'orange' NOT NULL,
	"icon_path" text DEFAULT 'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5' NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"status" text DEFAULT 'draft' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "video_playlists" ADD COLUMN "group_id" uuid;--> statement-breakpoint
CREATE INDEX "video_groups_status_order_idx" ON "video_groups" USING btree ("status","order_index");--> statement-breakpoint
ALTER TABLE "video_playlists" ADD CONSTRAINT "video_playlists_group_id_video_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."video_groups"("id") ON DELETE set null ON UPDATE no action;