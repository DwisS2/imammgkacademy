import { pgTable, text, timestamp, uuid, integer, index, boolean } from "drizzle-orm/pg-core";
import { kokushiSubjects } from "./kokushi_subjects";

export const kokushiPdfs = pgTable("kokushi_pdfs", {
  id: uuid("id").defaultRandom().primaryKey(),
  subjectId: uuid("subject_id").references(() => kokushiSubjects.id, { onDelete: "cascade" }).notNull(),
  title: text("title").notNull(),
  titleId: text("title_id").notNull(),
  description: text("description"),
  fileUrl: text("file_url").notNull(),
  fileName: text("file_name").notNull(),
  pageCount: integer("page_count"),
  pageCountSource: text("page_count_source").notNull().default("unknown"),
  pageCountVerifiedAt: timestamp("page_count_verified_at"),
  pageCountMismatch: boolean("page_count_mismatch").notNull().default(false),
  previousPageCount: integer("previous_page_count"),
  orderIndex: integer("order_index").notNull().default(0),
  status: text("status").notNull().default("draft"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (t) => [
  // M-1: index for subject PDF list query on every subject page load
  index("kokushi_pdfs_subject_order_idx").on(t.subjectId, t.orderIndex, t.createdAt),
]);
