import { pgTable, timestamp, uuid, unique, integer, text, boolean, index } from "drizzle-orm/pg-core";
import { users } from "./users";
import { kokushiSubjects } from "./kokushi_subjects";
import { kokushiPdfs } from "./kokushi_pdfs";

export const kokushiPdfProgress = pgTable("kokushi_pdf_progress", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  documentId: uuid("document_id").references(() => kokushiPdfs.id, { onDelete: "cascade" }).notNull(),
  subjectId: uuid("subject_id").references(() => kokushiSubjects.id, { onDelete: "set null" }),
  status: text("status").notNull().default("not_started"),
  firstOpenedAt: timestamp("first_opened_at"),
  lastActivityAt: timestamp("last_activity_at"),
  completedAt: timestamp("completed_at"),
  lastPage: integer("last_page").notNull().default(1),
  totalPages: integer("total_pages").notNull().default(0),
  viewedPagesCount: integer("viewed_pages_count").notNull().default(0),
  progressPercent: integer("progress_percent").notNull().default(0),
  activeReadingSeconds: integer("active_reading_seconds").notNull().default(0),
  openCount: integer("open_count").notNull().default(0),
  reachedEnd: boolean("reached_end").notNull().default(false),
  highestPageReached: integer("highest_page_reached").notNull().default(1),
  lastCreditedAt: timestamp("last_credited_at"),
  lastHeartbeatAt: timestamp("last_heartbeat_at"),
  lastClientEventId: text("last_client_event_id"),
  lastClientSequence: integer("last_client_sequence"),
  lastClientSessionId: text("last_client_session_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (t) => ({
  unq: unique().on(t.userId, t.documentId),
  userIdx: index("kokushi_pdf_progress_user_idx").on(t.userId),
  documentIdx: index("kokushi_pdf_progress_document_idx").on(t.documentId),
  subjectIdx: index("kokushi_pdf_progress_subject_idx").on(t.subjectId),
  statusIdx: index("kokushi_pdf_progress_status_idx").on(t.status),
  activityIdx: index("kokushi_pdf_progress_last_activity_idx").on(t.lastActivityAt),
  completedIdx: index("kokushi_pdf_progress_completed_idx").on(t.completedAt),
  creditIdx: index("kokushi_pdf_progress_last_credited_idx").on(t.lastCreditedAt),
}));

export const kokushiPdfProgressPages = pgTable("kokushi_pdf_progress_pages", {
  progressId: uuid("progress_id").references(() => kokushiPdfProgress.id, { onDelete: "cascade" }).notNull(),
  pageNumber: integer("page_number").notNull(),
  firstViewedAt: timestamp("first_viewed_at").defaultNow().notNull(),
  lastViewedAt: timestamp("last_viewed_at").defaultNow().notNull(),
  activeSeconds: integer("active_seconds").notNull().default(0),
  excludedByPageCountReconciliation: boolean("excluded_by_page_count_reconciliation").notNull().default(false),
}, (t) => ({
  unq: unique().on(t.progressId, t.pageNumber),
  progressIdx: index("kokushi_pdf_progress_pages_progress_idx").on(t.progressId),
}));
