import { router, publicProcedure, kokushiActiveProcedure } from "../trpc";
import type { db as dbClient } from "@/db";
import { kokushiSubjects } from "@/db/schema/kokushi_subjects";
import { kokushiPdfs } from "@/db/schema/kokushi_pdfs";
import { kokushiPdfProgress, kokushiPdfProgressPages } from "@/db/schema/kokushi_pdf_progress";
import { eq, asc, and, count, sql } from "drizzle-orm";
import { getTableColumns } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import {
  calculateServerCreditedSeconds,
  clampPage,
  clampTotalPages,
  PDF_PROGRESS_CONFIG,
  pdfProgressPercent,
  shouldCompletePdf,
} from "@/lib/kokushi-navi/monitoring";

type DbClient = typeof dbClient;

// Columns returned to client — fileUrl excluded (M-4), hasFile derived instead
const PDF_COLS = {
  id: kokushiPdfs.id,
  subjectId: kokushiPdfs.subjectId,
  title: kokushiPdfs.title,
  titleId: kokushiPdfs.titleId,
  description: kokushiPdfs.description,
  pageCount: kokushiPdfs.pageCount,
  orderIndex: kokushiPdfs.orderIndex,
  status: kokushiPdfs.status,
  hasFile: sql<boolean>`(${kokushiPdfs.fileUrl} != '')`,
  createdAt: kokushiPdfs.createdAt,
  updatedAt: kokushiPdfs.updatedAt,
};

const trackingEventSchema = z.enum(["open", "page_view", "heartbeat", "complete"]);
const PDF_PROGRESS_CONFIG_SAFE_MAX = PDF_PROGRESS_CONFIG.maxReasonableActiveSeconds;

type LockedProgressRow = {
  id: string;
  total_pages: number;
  active_reading_seconds: number;
  has_completed: boolean;
  reached_end: boolean;
  highest_page_reached: number;
  last_credited_at_ms: number | string | null;
  last_client_event_id: string | null;
  last_client_sequence: number | null;
  last_client_session_id: string | null;
};

function rowsOf<T>(result: unknown): T[] {
  if (Array.isArray(result)) return result as T[];
  const rows = (result as { rows?: T[] } | null)?.rows;
  return Array.isArray(rows) ? rows : [];
}

async function loadPublishedPdf(ctx: { db: DbClient }, pdfId: string) {
  const [pdf] = await ctx.db
    .select({
      id: kokushiPdfs.id,
      subjectId: kokushiPdfs.subjectId,
      pageCount: kokushiPdfs.pageCount,
      status: kokushiPdfs.status,
      subjectStatus: kokushiSubjects.status,
    })
    .from(kokushiPdfs)
    .innerJoin(kokushiSubjects, eq(kokushiPdfs.subjectId, kokushiSubjects.id))
    .where(eq(kokushiPdfs.id, pdfId))
    .limit(1);

  if (!pdf || pdf.status !== "published" || pdf.subjectStatus !== "published") {
    throw new TRPCError({ code: "NOT_FOUND", message: "Dokumen tidak ditemukan" });
  }

  return pdf;
}

export const kokushiRouter = router({
  // M-6: single LEFT JOIN query instead of 2 queries + in-memory join
  listSubjects: kokushiActiveProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db
      .select({
        ...getTableColumns(kokushiSubjects),
        pdfCount: sql<number>`COUNT(${kokushiPdfs.id})::int`,
      })
      .from(kokushiSubjects)
      .leftJoin(
        kokushiPdfs,
        and(
          eq(kokushiPdfs.subjectId, kokushiSubjects.id),
          eq(kokushiPdfs.status, "published")
        )
      )
      .where(eq(kokushiSubjects.status, "published"))
      .groupBy(kokushiSubjects.id)
      .orderBy(asc(kokushiSubjects.orderIndex), asc(kokushiSubjects.createdAt));

    return rows;
  }),

  getSubject: kokushiActiveProcedure
    .input(z.object({ subjectId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const [subject] = await ctx.db
        .select()
        .from(kokushiSubjects)
        .where(eq(kokushiSubjects.id, input.subjectId))
        .limit(1);

      if (!subject || subject.status !== "published") {
        throw new TRPCError({ code: "NOT_FOUND", message: "Bidang tidak ditemukan" });
      }

      // M-3: filter published in SQL; M-4: exclude fileUrl
      const pdfs = await ctx.db
        .select(PDF_COLS)
        .from(kokushiPdfs)
        .where(and(
          eq(kokushiPdfs.subjectId, input.subjectId),
          eq(kokushiPdfs.status, "published")
        ))
        .orderBy(asc(kokushiPdfs.orderIndex), asc(kokushiPdfs.createdAt));

      return { ...subject, pdfs };
    }),

  // M-4: fileUrl excluded from response — access PDFs via proxy only
  getPdf: kokushiActiveProcedure
    .input(z.object({ pdfId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const [pdf] = await ctx.db
        .select(PDF_COLS)
        .from(kokushiPdfs)
        .where(eq(kokushiPdfs.id, input.pdfId))
        .limit(1);

      if (!pdf || pdf.status !== "published") {
        throw new TRPCError({ code: "NOT_FOUND", message: "Dokumen tidak ditemukan" });
      }

      return pdf;
    }),

  getProgress: kokushiActiveProcedure
    .input(z.object({ pdfId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const pdf = await loadPublishedPdf(ctx, input.pdfId);

      const [progress] = await ctx.db
        .select()
        .from(kokushiPdfProgress)
        .where(and(eq(kokushiPdfProgress.userId, userId), eq(kokushiPdfProgress.documentId, input.pdfId)))
        .limit(1);

      if (!progress) return null;

      const authoritativeTotalPages = clampTotalPages(pdf.pageCount) || progress.totalPages;
      const resumePage = clampPage(progress.lastPage, authoritativeTotalPages || progress.totalPages || 1);

      return {
            status: progress.status,
            firstOpenedAt: progress.firstOpenedAt,
            lastActivityAt: progress.lastActivityAt,
            completedAt: progress.completedAt,
            lastPage: resumePage,
            totalPages: authoritativeTotalPages,
            viewedPagesCount: progress.viewedPagesCount,
            progressPercent: progress.progressPercent,
            activeReadingSeconds: progress.activeReadingSeconds,
            openCount: progress.openCount,
            reachedEnd: progress.reachedEnd,
            highestPageReached: progress.highestPageReached,
            lastCreditedAt: progress.lastCreditedAt,
          };
    }),

  trackPdfProgress: kokushiActiveProcedure
    .input(z.object({
      pdfId: z.string().uuid(),
      eventType: trackingEventSchema,
      page: z.number().int().min(1).max(2000),
      totalPages: z.number().int().min(1).max(2000).optional(),
      activeSeconds: z.number().min(0).max(300).default(0),
      isVisible: z.boolean().default(true),
      isIdle: z.boolean().default(false),
      sessionId: z.string().trim().min(1).max(128).optional(),
      eventId: z.string().trim().min(1).max(128).optional(),
      sequence: z.number().int().min(0).max(1_000_000_000).optional(),
      clientTimestamp: z.string().datetime().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const pdf = await loadPublishedPdf(ctx, input.pdfId);

      const dbTotalPages = clampTotalPages(pdf.pageCount);
      const viewerTotalPages = clampTotalPages(input.totalPages);
      const seedTotalPages = dbTotalPages || viewerTotalPages;
      if (seedTotalPages < 1) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Jumlah halaman dokumen belum valid" });
      }

      const updated = await ctx.db.transaction(async (tx) => {
        await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${`${userId}:${input.pdfId}`}))`);
        const now = new Date();

        await tx
          .insert(kokushiPdfProgress)
          .values({
            userId,
            documentId: input.pdfId,
            subjectId: pdf.subjectId,
            status: "in_progress",
            firstOpenedAt: now,
            lastActivityAt: now,
            lastPage: 1,
            totalPages: seedTotalPages,
            viewedPagesCount: 0,
            progressPercent: 0,
            activeReadingSeconds: 0,
            openCount: 0,
            reachedEnd: false,
            highestPageReached: 1,
            lastCreditedAt: now,
            lastHeartbeatAt: input.eventType === "heartbeat" ? now : null,
            lastClientEventId: input.eventId ?? null,
            lastClientSequence: input.sequence ?? null,
            lastClientSessionId: input.sessionId ?? null,
            updatedAt: now,
          })
          .onConflictDoNothing({ target: [kokushiPdfProgress.userId, kokushiPdfProgress.documentId] });

        const lockedRows = rowsOf<LockedProgressRow>(await tx.execute(sql`
          select
            id,
            total_pages,
            active_reading_seconds,
            completed_at is not null as has_completed,
            reached_end,
            highest_page_reached,
            extract(epoch from last_credited_at) * 1000 as last_credited_at_ms,
            last_client_event_id,
            last_client_sequence,
            last_client_session_id
          from kokushi_pdf_progress
          where user_id = ${userId} and document_id = ${input.pdfId}
          for update
        `));
        const existing = lockedRows[0];
        if (!existing) {
          throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Progress gagal dibuat" });
        }

        const existingTotalPages = clampTotalPages(existing.total_pages);
        const totalPages = dbTotalPages || existingTotalPages || viewerTotalPages;
        if (totalPages < 1) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Jumlah halaman dokumen belum valid" });
        }
        if (dbTotalPages > 0 && viewerTotalPages > 0 && dbTotalPages !== viewerTotalPages) {
          console.warn("kokushi pdf pageCount mismatch", {
            pdfId: input.pdfId,
            dbTotalPages,
            viewerTotalPages,
          });
        }

        const page = clampPage(input.page, totalPages);
        if (page !== input.page) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Nomor halaman tidak valid" });
        }

        const duplicateEvent = Boolean(input.eventId && input.eventId === existing.last_client_event_id);
        const staleSequence = Boolean(
          input.sessionId &&
          input.sessionId === existing.last_client_session_id &&
          input.sequence !== undefined &&
          existing.last_client_sequence !== null &&
          input.sequence < existing.last_client_sequence,
        );
        const shouldCredit = input.eventType !== "open" && !staleSequence;
        const credit = shouldCredit
          ? calculateServerCreditedSeconds({
              now,
              lastCreditedAt: existing.last_credited_at_ms ? new Date(Number(existing.last_credited_at_ms)) : null,
              isVisible: input.isVisible,
              isIdle: input.isIdle,
              isDuplicateEvent: duplicateEvent,
            })
          : { creditedSeconds: 0, nextLastCreditedAt: now };

        await tx
          .insert(kokushiPdfProgressPages)
          .values({
            progressId: existing.id,
            pageNumber: page,
            firstViewedAt: now,
            lastViewedAt: now,
            activeSeconds: credit.creditedSeconds,
          })
          .onConflictDoUpdate({
            target: [kokushiPdfProgressPages.progressId, kokushiPdfProgressPages.pageNumber],
            set: {
              lastViewedAt: now,
              activeSeconds: sql`${kokushiPdfProgressPages.activeSeconds} + ${credit.creditedSeconds}`,
            },
          });

        const [{ viewedPagesCount }] = await tx
          .select({ viewedPagesCount: count() })
          .from(kokushiPdfProgressPages)
          .where(eq(kokushiPdfProgressPages.progressId, existing.id));

        const viewedCount = Number(viewedPagesCount ?? 0);
        const hasExistingCompletedAt = Boolean(existing.has_completed);
        const activeReadingSeconds = Math.min(
          existing.active_reading_seconds + credit.creditedSeconds,
          PDF_PROGRESS_CONFIG_SAFE_MAX,
        );
        const highestPageReached = Math.max(existing.highest_page_reached ?? 1, page);
        const reachedEnd = Boolean(existing.reached_end || highestPageReached >= totalPages);
        const completed = Boolean(
          hasExistingCompletedAt ||
          shouldCompletePdf({
            viewedPagesCount: viewedCount,
            totalPages,
            reachedEnd,
            activeReadingSeconds,
          }),
        );
        const progressPercent = pdfProgressPercent(viewedCount, totalPages);
        const canUpdateClientSequence = input.sequence !== undefined && !staleSequence;

        const [progress] = await tx
          .update(kokushiPdfProgress)
          .set({
            subjectId: pdf.subjectId,
            status: completed ? "completed" : "in_progress",
            completedAt: hasExistingCompletedAt ? sql`${kokushiPdfProgress.completedAt}` : (completed ? now : null),
            lastActivityAt: now,
            lastPage: staleSequence ? sql`${kokushiPdfProgress.lastPage}` : page,
            totalPages,
            viewedPagesCount: viewedCount,
            progressPercent: completed ? 100 : progressPercent,
            activeReadingSeconds,
            openCount: input.eventType === "open" ? sql`${kokushiPdfProgress.openCount} + 1` : sql`${kokushiPdfProgress.openCount}`,
            reachedEnd,
            highestPageReached,
            lastCreditedAt: credit.nextLastCreditedAt,
            lastHeartbeatAt: input.eventType === "heartbeat" ? now : sql`${kokushiPdfProgress.lastHeartbeatAt}`,
            lastClientEventId: input.eventId ?? existing.last_client_event_id,
            lastClientSequence: canUpdateClientSequence ? input.sequence : existing.last_client_sequence,
            lastClientSessionId: input.sessionId ?? existing.last_client_session_id,
            updatedAt: now,
          })
          .where(eq(kokushiPdfProgress.id, existing.id))
          .returning();

        return progress;
      });

      return { success: true, progress: updated };
    }),

  guestListSubjects: publicProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db
      .select({
        ...getTableColumns(kokushiSubjects),
        pdfCount: sql<number>`COUNT(${kokushiPdfs.id})::int`,
      })
      .from(kokushiSubjects)
      .leftJoin(
        kokushiPdfs,
        and(
          eq(kokushiPdfs.subjectId, kokushiSubjects.id),
          eq(kokushiPdfs.status, "published")
        )
      )
      .where(eq(kokushiSubjects.status, "published"))
      .groupBy(kokushiSubjects.id)
      .orderBy(asc(kokushiSubjects.orderIndex), asc(kokushiSubjects.createdAt));

    return rows;
  }),

  guestGetSubject: publicProcedure
    .input(z.object({ subjectId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const [subject] = await ctx.db
        .select()
        .from(kokushiSubjects)
        .where(eq(kokushiSubjects.id, input.subjectId))
        .limit(1);

      if (!subject || subject.status !== "published") {
        throw new TRPCError({ code: "NOT_FOUND", message: "Bidang tidak ditemukan" });
      }

      const pdfs = await ctx.db
        .select(PDF_COLS)
        .from(kokushiPdfs)
        .where(and(
          eq(kokushiPdfs.subjectId, input.subjectId),
          eq(kokushiPdfs.status, "published")
        ))
        .orderBy(asc(kokushiPdfs.orderIndex), asc(kokushiPdfs.createdAt));

      return { ...subject, pdfs };
    }),
});
