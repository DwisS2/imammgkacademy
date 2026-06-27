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
CREATE TABLE "flashcard_card_progress" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"card_id" uuid NOT NULL,
	"status" text NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "flashcard_card_progress_user_id_card_id_unique" UNIQUE("user_id","card_id")
);
--> statement-breakpoint
CREATE TABLE "flashcard_card_bookmarks" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"card_id" uuid NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "flashcard_card_bookmarks_user_id_card_id_unique" UNIQUE("user_id","card_id")
);
--> statement-breakpoint
ALTER TABLE "flashcard_sets" ADD COLUMN "group_id" uuid;--> statement-breakpoint
ALTER TABLE "flashcard_card_progress" ADD CONSTRAINT "flashcard_card_progress_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flashcard_card_progress" ADD CONSTRAINT "flashcard_card_progress_card_id_flashcard_cards_id_fk" FOREIGN KEY ("card_id") REFERENCES "public"."flashcard_cards"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flashcard_card_bookmarks" ADD CONSTRAINT "flashcard_card_bookmarks_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flashcard_card_bookmarks" ADD CONSTRAINT "flashcard_card_bookmarks_card_id_flashcard_cards_id_fk" FOREIGN KEY ("card_id") REFERENCES "public"."flashcard_cards"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "flashcard_sets" ADD CONSTRAINT "flashcard_sets_group_id_flashcard_groups_id_fk" FOREIGN KEY ("group_id") REFERENCES "public"."flashcard_groups"("id") ON DELETE set null ON UPDATE no action;