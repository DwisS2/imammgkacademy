import { router, publicProcedure, kokushiActiveProcedure } from "../trpc";
import type { db as dbClient } from "@/db";
import { kokushiSubjects } from "@/db/schema/kokushi_subjects";
import { kokushiPdfs } from "@/db/schema/kokushi_pdfs";
import { kokushiPdfProgress, kokushiPdfProgressPages } from "@/db/schema/kokushi_pdf_progress";
import { eq, asc, and, count, sql, desc } from "drizzle-orm";
import { getTableColumns } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import {
  calculateServerCreditedSeconds,
  clampPage,
  clampTotalPages,
  getMinimumReadingSeconds,
  PDF_PROGRESS_CONFIG,
  pdfProgressPercent,
  shouldCompletePdf,
} from "@/lib/kokushi-navi/monitoring";
import {
  resolveDocumentStatus,
  resolveSubjectStatus,
} from "@/lib/kokushi-navi/student-ui";

type DbClient = typeof dbClient;

// Columns returned to client — fileUrl excluded (M-4), hasFile derived instead
const PDF_COLS = {
  id: kokushiPdfs.id,
  subjectId: kokushiPdfs.subjectId,
  title: kokushiPdfs.title,
  titleId: kokushiPdfs.titleId,
  description: kokushiPdfs.description,
  pageCount: kokushiPdfs.pageCount,
  pageCountSource: kokushiPdfs.pageCountSource,
  pageCountVerifiedAt: kokushiPdfs.pageCountVerifiedAt,
  pageCountMismatch: kokushiPdfs.pageCountMismatch,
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
      pageCountSource: kokushiPdfs.pageCountSource,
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

async function reconcilePdfPageCount(ctx: { db: DbClient }, pdfId: string, actualTotalPages: number) {
  const totalPages = clampTotalPages(actualTotalPages);
  if (totalPages < 1) {
    throw new TRPCError({ code: "BAD_REQUEST", message: "Jumlah halaman aktual tidak valid" });
  }

  return ctx.db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${`kokushi-page-count:${pdfId}`}))`);
    const currentRows = rowsOf<{ page_count: number | null; page_count_source: string }>(await tx.execute(sql`
      select page_count, page_count_source
      from kokushi_pdfs
      where id = ${pdfId}
      for update
    `));
    const current = currentRows[0];
    if (!current) throw new TRPCError({ code: "NOT_FOUND", message: "Dokumen tidak ditemukan" });

    const previousTotalPages = clampTotalPages(current.page_count);
    if (previousTotalPages === totalPages && current.page_count_source === "pdfjs") {
      return { totalPages, previousTotalPages, reconciled: false };
    }

    await tx
      .update(kokushiPdfs)
      .set({
        pageCount: totalPages,
        pageCountSource: "pdfjs",
        pageCountVerifiedAt: sql`now()`,
        pageCountMismatch: false,
        previousPageCount: previousTotalPages > 0 && previousTotalPages !== totalPages ? previousTotalPages : null,
        updatedAt: sql`now()`,
      })
      .where(eq(kokushiPdfs.id, pdfId));

    await tx.execute(sql`
      update kokushi_pdf_progress_pages pp
      set excluded_by_page_count_reconciliation = pp.page_number > ${totalPages}
      from kokushi_pdf_progress p
      where pp.progress_id = p.id
        and p.document_id = ${pdfId}
    `);

    const minimumSeconds = getMinimumReadingSeconds(totalPages);
    await tx.execute(sql`
      with page_stats as (
        select
          p.id as progress_id,
          count(pp.page_number) filter (
            where pp.excluded_by_page_count_reconciliation = false
              and pp.page_number between 1 and ${totalPages}
          )::integer as viewed_pages_count,
          coalesce(max(pp.page_number) filter (
            where pp.excluded_by_page_count_reconciliation = false
              and pp.page_number between 1 and ${totalPages}
          ), 0)::integer as highest_valid_page
        from kokushi_pdf_progress p
        left join kokushi_pdf_progress_pages pp on pp.progress_id = p.id
        where p.document_id = ${pdfId}
        group by p.id
      ),
      reconciled as (
        select
          p.id,
          ps.viewed_pages_count,
          ps.highest_valid_page,
          least(100, greatest(0, round(100.0 * ps.viewed_pages_count / ${totalPages})::integer)) as progress_percent,
          (
            round(100.0 * ps.viewed_pages_count / ${totalPages}) >= ${PDF_PROGRESS_CONFIG.completionViewedPercent}
            and ps.highest_valid_page >= ${totalPages}
            and p.active_reading_seconds >= ${minimumSeconds}
          ) as qualifies_for_completion
        from kokushi_pdf_progress p
        inner join page_stats ps on ps.progress_id = p.id
      )
      update kokushi_pdf_progress p
      set
        total_pages = ${totalPages},
        viewed_pages_count = r.viewed_pages_count,
        progress_percent = case when r.qualifies_for_completion then 100 else r.progress_percent end,
        last_page = least(greatest(p.last_page, 1), ${totalPages}),
        highest_page_reached = least(greatest(r.highest_valid_page, 1), ${totalPages}),
        reached_end = r.highest_valid_page >= ${totalPages},
        status = case when r.qualifies_for_completion then 'completed' else 'in_progress' end,
        completed_at = case
          when r.qualifies_for_completion then coalesce(p.completed_at, now())
          else null
        end,
        updated_at = now()
      from reconciled r
      where p.id = r.id
    `);

    return {
      totalPages,
      previousTotalPages,
      reconciled: previousTotalPages !== totalPages,
    };
  });
}

export const kokushiRouter = router({
  // M-6: single LEFT JOIN query instead of 2 queries + in-memory join
  listSubjects: kokushiActiveProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db
      .select({
        ...getTableColumns(kokushiSubjects),
        pdfCount: sql<number>`COUNT(DISTINCT ${kokushiPdfs.id})::int`,
        totalDocuments: sql<number>`COUNT(DISTINCT ${kokushiPdfs.id})::int`,
        startedDocuments: sql<number>`COUNT(DISTINCT ${kokushiPdfProgress.id})::int`,
        completedDocuments: sql<number>`COUNT(DISTINCT ${kokushiPdfProgress.id}) FILTER (WHERE ${kokushiPdfProgress.completedAt} IS NOT NULL)::int`,
        progressPercent: sql<number>`COALESCE(ROUND(SUM(COALESCE(${kokushiPdfProgress.progressPercent}, 0))::numeric / NULLIF(COUNT(DISTINCT ${kokushiPdfs.id}), 0)), 0)::int`,
        lastActivityAt: sql<Date | null>`MAX(${kokushiPdfProgress.lastActivityAt})`,
        lastOpenedDocument: sql<{
          id: string;
          subjectId: string;
          title: string;
          titleId: string;
          lastPage: number;
          totalPages: number;
          progressPercent: number;
          lastActivityAt: string;
        } | null>`(
          ARRAY_AGG(
            jsonb_build_object(
              'id', ${kokushiPdfs.id},
              'subjectId', ${kokushiPdfs.subjectId},
              'title', ${kokushiPdfs.title},
              'titleId', ${kokushiPdfs.titleId},
              'lastPage', ${kokushiPdfProgress.lastPage},
              'totalPages', COALESCE(${kokushiPdfs.pageCount}, ${kokushiPdfProgress.totalPages}, 0),
              'progressPercent', ${kokushiPdfProgress.progressPercent},
              'lastActivityAt', ${kokushiPdfProgress.lastActivityAt}
            )
            ORDER BY ${kokushiPdfProgress.lastActivityAt} DESC NULLS LAST
          ) FILTER (WHERE ${kokushiPdfProgress.id} IS NOT NULL)
        )[1]`,
      })
      .from(kokushiSubjects)
      .leftJoin(
        kokushiPdfs,
        and(
          eq(kokushiPdfs.subjectId, kokushiSubjects.id),
          eq(kokushiPdfs.status, "published")
        )
      )
      .leftJoin(
        kokushiPdfProgress,
        and(
          eq(kokushiPdfProgress.documentId, kokushiPdfs.id),
          eq(kokushiPdfProgress.userId, ctx.user.id),
        ),
      )
      .where(eq(kokushiSubjects.status, "published"))
      .groupBy(kokushiSubjects.id)
      .orderBy(asc(kokushiSubjects.orderIndex), asc(kokushiSubjects.createdAt));

    return rows.map((row) => ({
      ...row,
      learningStatus: resolveSubjectStatus(row),
    }));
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
      const pdfRows = await ctx.db
        .select({
          ...PDF_COLS,
          progressId: kokushiPdfProgress.id,
          progressStatus: kokushiPdfProgress.status,
          lastPage: kokushiPdfProgress.lastPage,
          progressTotalPages: kokushiPdfProgress.totalPages,
          viewedPagesCount: kokushiPdfProgress.viewedPagesCount,
          progressPercent: kokushiPdfProgress.progressPercent,
          completedAt: kokushiPdfProgress.completedAt,
          lastActivityAt: kokushiPdfProgress.lastActivityAt,
        })
        .from(kokushiPdfs)
        .leftJoin(
          kokushiPdfProgress,
          and(
            eq(kokushiPdfProgress.documentId, kokushiPdfs.id),
            eq(kokushiPdfProgress.userId, ctx.user.id),
          ),
        )
        .where(and(
          eq(kokushiPdfs.subjectId, input.subjectId),
          eq(kokushiPdfs.status, "published")
        ))
        .orderBy(asc(kokushiPdfs.orderIndex), asc(kokushiPdfs.createdAt));

      const pdfs = pdfRows.map((pdf, index) => {
        const learningStatus = resolveDocumentStatus({
          started: Boolean(pdf.progressId),
          progressPercent: pdf.progressPercent,
          completedAt: pdf.completedAt,
        });
        return {
          ...pdf,
          learningStatus,
          lastPage: pdf.lastPage ?? 0,
          totalPages: pdf.pageCount ?? pdf.progressTotalPages ?? 0,
          viewedPagesCount: pdf.viewedPagesCount ?? 0,
          progressPercent: learningStatus === "completed" ? 100 : pdf.progressPercent ?? 0,
          isCompleted: learningStatus === "completed",
          previousDocument: index > 0
            ? { id: pdfRows[index - 1].id, title: pdfRows[index - 1].title }
            : null,
          nextDocument: index < pdfRows.length - 1
            ? { id: pdfRows[index + 1].id, title: pdfRows[index + 1].title }
            : null,
          position: index + 1,
          totalDocuments: pdfRows.length,
        };
      });

      return { ...subject, pdfs };
    }),

  getContinueReading: kokushiActiveProcedure.query(async ({ ctx }) => {
    const [row] = await ctx.db
      .select({
        id: kokushiPdfs.id,
        subjectId: kokushiPdfs.subjectId,
        title: kokushiPdfs.title,
        titleId: kokushiPdfs.titleId,
        subjectName: kokushiSubjects.name,
        subjectNameId: kokushiSubjects.nameId,
        lastPage: kokushiPdfProgress.lastPage,
        totalPages: kokushiPdfs.pageCount,
        progressPercent: kokushiPdfProgress.progressPercent,
        lastActivityAt: kokushiPdfProgress.lastActivityAt,
      })
      .from(kokushiPdfProgress)
      .innerJoin(kokushiPdfs, eq(kokushiPdfProgress.documentId, kokushiPdfs.id))
      .innerJoin(kokushiSubjects, eq(kokushiPdfs.subjectId, kokushiSubjects.id))
      .where(and(
        eq(kokushiPdfProgress.userId, ctx.user.id),
        sql`${kokushiPdfProgress.completedAt} IS NULL`,
        eq(kokushiPdfs.status, "published"),
        eq(kokushiSubjects.status, "published"),
        sql`${kokushiPdfs.fileUrl} != ''`,
        sql`${kokushiPdfProgress.lastPage} >= 1`,
        sql`COALESCE(${kokushiPdfs.pageCount}, ${kokushiPdfProgress.totalPages}, 0) >= 1`,
      ))
      .orderBy(desc(kokushiPdfProgress.lastActivityAt))
      .limit(1);

    if (!row) return null;
    return {
      ...row,
      totalPages: row.totalPages ?? 0,
    };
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

  reportPdfPageCount: kokushiActiveProcedure
    .input(z.object({
      pdfId: z.string().uuid(),
      actualTotalPages: z.number().int().min(1).max(PDF_PROGRESS_CONFIG.maxReasonablePages),
    }))
    .mutation(async ({ ctx, input }) => {
      await loadPublishedPdf(ctx, input.pdfId);
      return reconcilePdfPageCount(ctx, input.pdfId, input.actualTotalPages);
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

      const viewerTotalPages = clampTotalPages(input.totalPages);
      if (viewerTotalPages > 0 && (viewerTotalPages !== clampTotalPages(pdf.pageCount) || pdf.pageCountSource !== "pdfjs")) {
        await reconcilePdfPageCount(ctx, input.pdfId, viewerTotalPages);
      }
      const dbTotalPages = viewerTotalPages || clampTotalPages(pdf.pageCount);
      const seedTotalPages = dbTotalPages;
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
            firstOpenedAt: sql`now()`,
            lastActivityAt: sql`now()`,
            lastPage: 1,
            totalPages: seedTotalPages,
            viewedPagesCount: 0,
            progressPercent: 0,
            activeReadingSeconds: 0,
            openCount: 0,
            reachedEnd: false,
            highestPageReached: 1,
            lastCreditedAt: sql`now()`,
            lastHeartbeatAt: input.eventType === "heartbeat" ? sql`now()` : null,
            lastClientEventId: input.eventId ?? null,
            lastClientSequence: input.sequence ?? null,
            lastClientSessionId: input.sessionId ?? null,
            updatedAt: sql`now()`,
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
            extract(epoch from last_credited_at at time zone current_setting('TIMEZONE')) * 1000 as last_credited_at_ms,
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
        const totalPages = dbTotalPages || existingTotalPages;
        if (totalPages < 1) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Jumlah halaman dokumen belum valid" });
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
            firstViewedAt: sql`now()`,
            lastViewedAt: sql`now()`,
            activeSeconds: credit.creditedSeconds,
          })
          .onConflictDoUpdate({
            target: [kokushiPdfProgressPages.progressId, kokushiPdfProgressPages.pageNumber],
            set: {
              lastViewedAt: sql`now()`,
              activeSeconds: sql`${kokushiPdfProgressPages.activeSeconds} + ${credit.creditedSeconds}`,
            },
          });

        const [{ viewedPagesCount }] = await tx
          .select({ viewedPagesCount: count() })
          .from(kokushiPdfProgressPages)
          .where(and(
            eq(kokushiPdfProgressPages.progressId, existing.id),
            eq(kokushiPdfProgressPages.excludedByPageCountReconciliation, false),
            sql`${kokushiPdfProgressPages.pageNumber} between 1 and ${totalPages}`,
          ));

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
            completedAt: hasExistingCompletedAt ? sql`${kokushiPdfProgress.completedAt}` : (completed ? sql`now()` : null),
            lastActivityAt: sql`now()`,
            lastPage: staleSequence || input.eventType === "open" ? sql`${kokushiPdfProgress.lastPage}` : page,
            totalPages,
            viewedPagesCount: viewedCount,
            progressPercent: completed ? 100 : progressPercent,
            activeReadingSeconds,
            openCount: input.eventType === "open" ? sql`${kokushiPdfProgress.openCount} + 1` : sql`${kokushiPdfProgress.openCount}`,
            reachedEnd,
            highestPageReached,
            lastCreditedAt: sql`now()`,
            lastHeartbeatAt: input.eventType === "heartbeat" ? sql`now()` : sql`${kokushiPdfProgress.lastHeartbeatAt}`,
            lastClientEventId: input.eventId ?? existing.last_client_event_id,
            lastClientSequence: canUpdateClientSequence ? input.sequence : existing.last_client_sequence,
            lastClientSessionId: input.sessionId ?? existing.last_client_session_id,
            updatedAt: sql`now()`,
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
