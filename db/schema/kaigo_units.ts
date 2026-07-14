import { boolean, index, integer, pgTable, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";
import { users } from "./users";

export const kaigoUnits = pgTable("kaigo_units", {
  id: uuid("id").defaultRandom().primaryKey(),
  subjectId: integer("subject_id").notNull(),
  subjectNameSnapshot: text("subject_name_snapshot").notNull(),
  code: text("code").notNull(),
  nameJa: text("name_ja").notNull(),
  nameId: text("name_id"),
  slug: text("slug").notNull(),
  description: text("description"),
  position: integer("position").default(0).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  isArchived: boolean("is_archived").default(false).notNull(),
  archivedAt: timestamp("archived_at"),
  archivedBy: uuid("archived_by").references(() => users.id, { onDelete: "set null" }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at"),
}, (t) => ({
  subjectCodeUnique: unique("kaigo_units_subject_code_unique").on(t.subjectId, t.code),
  subjectSlugUnique: unique("kaigo_units_subject_slug_unique").on(t.subjectId, t.slug),
  subjectIdx: index("kaigo_units_subject_id_idx").on(t.subjectId),
  activeIdx: index("kaigo_units_active_idx").on(t.isActive),
  archivedIdx: index("kaigo_units_archived_idx").on(t.isArchived),
  subjectPositionIdx: index("kaigo_units_subject_position_idx").on(t.subjectId, t.position),
}));
