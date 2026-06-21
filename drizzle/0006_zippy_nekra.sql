CREATE TABLE "kokushi_subjects" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"name_id" text NOT NULL,
	"description" text,
	"color_key" text DEFAULT 'orange' NOT NULL,
	"icon_path" text NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"status" text DEFAULT 'draft' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "kokushi_pdfs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"subject_id" uuid NOT NULL,
	"title" text NOT NULL,
	"title_id" text NOT NULL,
	"description" text,
	"file_url" text NOT NULL,
	"file_name" text NOT NULL,
	"page_count" integer,
	"order_index" integer DEFAULT 0 NOT NULL,
	"status" text DEFAULT 'draft' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "kokushi_pdfs" ADD CONSTRAINT "kokushi_pdfs_subject_id_kokushi_subjects_id_fk" FOREIGN KEY ("subject_id") REFERENCES "public"."kokushi_subjects"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "kokushi_subjects_status_order_idx" ON "kokushi_subjects" USING btree ("status","order_index","created_at");--> statement-breakpoint
CREATE INDEX "kokushi_pdfs_subject_order_idx" ON "kokushi_pdfs" USING btree ("subject_id","order_index","created_at");