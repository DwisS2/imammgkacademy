import { router, adminProcedure } from "../trpc";
import type { db as dbClient } from "@/db";
import { users } from "@/db/schema/users";
import { kokushiPdfs } from "@/db/schema/kokushi_pdfs";
import { kokushiSubjects } from "@/db/schema/kokushi_subjects";
import { kokushiPdfProgress } from "@/db/schema/kokushi_pdf_progress";
import { and, asc, count, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { sanitizeCsvCell } from "@/lib/kaigofukushi/csv";
import {
  resolvePdfActivityStatus,
  resolvePdfProgressStatus,
  type PdfStudentProgressStatus,
} from "@/lib/kokushi-navi/monitoring";

type DbClient = typeof dbClient;

function rowsOf<T>(result: unknown): T[] {
  if (Array.isArray(result)) return result as T[];
  const rows = (result as { rows?: T[] } | null)?.rows;
  return Array.isArray(rows) ? rows : [];
}

function toNumber(value: unknown) {
  if (typeof value === "number") return value;
  if (typeof value === "bigint") return Number(value);
  if (typeof value === "string") return Number(value);
  return 0;
}

function toNullableDateValue(value: unknown): Date | string | null {
  return value instanceof Date || typeof value === "string" ? value : null;
}

function toIsoDate(value: unknown) {
  const dateValue = toNullableDateValue(value);
  return dateValue ? new Date(dateValue).toISOString() : "";
}

function formatSeconds(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return `${hours}j ${minutes}m`;
}

const pdfStudentStatuses: PdfStudentProgressStatus[] = [
  "Belum mulai",
  "Baru mulai",
  "Sedang berkembang",
  "Tertinggal",
  "Progres baik",
  "Selesai seluruh materi",
];

const monitoringListInput = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  search: z.string().trim().optional(),
  activity: z.enum(["all", "not_started", "in_progress", "completed", "active_7d", "inactive_7d", "below_target"]).default("all"),
  subjectId: z.string().uuid().optional(),
  documentId: z.string().uuid().optional(),
  progressStatus: z.string().optional(),
  sortBy: z.enum(["name", "lastActivityAt", "progressPercent", "completedDocuments", "activeReadingSeconds"]).default("lastActivityAt"),
  sortDir: z.enum(["asc", "desc"]).default("desc"),
});

type MonitoringListInput = z.infer<typeof monitoringListInput>;

async function totalPublishedDocuments(ctx: { db: DbClient }, subjectId?: string, documentId?: string) {
  const conditions = [eq(kokushiPdfs.status, "published"), eq(kokushiSubjects.status, "published")];
  if (subjectId) conditions.push(eq(kokushiPdfs.subjectId, subjectId));
  if (documentId) conditions.push(eq(kokushiPdfs.id, documentId));
  const [row] = await ctx.db
    .select({ count: count() })
    .from(kokushiPdfs)
    .innerJoin(kokushiSubjects, eq(kokushiPdfs.subjectId, kokushiSubjects.id))
    .where(and(...conditions));
  return Number(row?.count ?? 0);
}

async function queryMonitoringStudents(ctx: { db: DbClient }, input: MonitoringListInput) {
  const totalDocuments = await totalPublishedDocuments(ctx, input.subjectId, input.documentId);
  const offset = (input.page - 1) * input.limit;
  const conditions = [sql`u.role = 'user'`];
  if (input.search) conditions.push(sql`(u.name ilike ${`%${input.search}%`} or u.email ilike ${`%${input.search}%`})`);

  const progressJoin = [sql`p.user_id = u.id`];
  if (input.subjectId) progressJoin.push(sql`p.subject_id = ${input.subjectId}`);
  if (input.documentId) progressJoin.push(sql`p.document_id = ${input.documentId}`);

  const having = [];
  if (input.activity === "not_started") having.push(sql`count(p.id) = 0`);
  if (input.activity === "in_progress") having.push(sql`count(p.id) > 0 and count(p.id) filter (where p.completed_at is not null) < ${totalDocuments}`);
  if (input.activity === "completed") having.push(sql`${totalDocuments} > 0 and count(p.id) filter (where p.completed_at is not null) >= ${totalDocuments}`);
  if (input.activity === "active_7d") having.push(sql`max(p.last_activity_at) >= now() - interval '7 days'`);
  if (input.activity === "inactive_7d") having.push(sql`count(p.id) > 0 and max(p.last_activity_at) < now() - interval '7 days'`);
  if (input.activity === "below_target") having.push(sql`count(p.id) > 0 and coalesce(round(100.0 * count(p.id) filter (where p.completed_at is not null) / nullif(${totalDocuments}, 0)), 0) < 30`);

  const orderSql = {
    name: sql`u.name`,
    lastActivityAt: sql`last_activity_at`,
    progressPercent: sql`progress_percent`,
    completedDocuments: sql`completed_documents`,
    activeReadingSeconds: sql`active_reading_seconds`,
  }[input.sortBy];

  const baseQuery = sql`
    select
      u.id,
      u.name,
      u.email,
      u.created_at,
      max(p.last_activity_at) as last_activity_at,
      count(p.id)::integer as started_documents,
      count(p.id) filter (where p.completed_at is not null)::integer as completed_documents,
      coalesce(sum(p.active_reading_seconds), 0)::integer as active_reading_seconds,
      coalesce(round(100.0 * count(p.id) filter (where p.completed_at is not null) / nullif(${totalDocuments}, 0)), 0)::integer as progress_percent
    from users u
    left join kokushi_pdf_progress p on ${sql.join(progressJoin, sql` and `)}
    where ${sql.join(conditions, sql` and `)}
    group by u.id
    ${having.length > 0 ? sql`having ${sql.join(having, sql` and `)}` : sql``}
  `;

  const [rowsResult, countResult] = await Promise.all([
    ctx.db.execute(sql`${baseQuery} order by ${orderSql} ${input.sortDir === "asc" ? sql`asc` : sql`desc`} nulls last limit ${input.limit} offset ${offset}`),
    ctx.db.execute(sql`select count(*)::integer as total from (${baseQuery}) x`),
  ]);

  let items = rowsOf<Record<string, unknown>>(rowsResult).map((row) => {
    const completedDocuments = toNumber(row.completed_documents);
    const progressPercent = toNumber(row.progress_percent);
    const lastActivityAt = toNullableDateValue(row.last_activity_at);
    return {
      ...row,
      totalDocuments,
      activityStatus: resolvePdfActivityStatus({
        firstOpenedAt: toNumber(row.started_documents) > 0 ? toNullableDateValue(row.created_at) : null,
        lastActivityAt,
        completedAt: totalDocuments > 0 && completedDocuments >= totalDocuments ? lastActivityAt : null,
      }),
      progressStatus: resolvePdfProgressStatus({
        progressPercent,
        completedDocuments,
        totalDocuments,
        lastActivityAt,
      }),
    };
  });

  if (input.progressStatus && pdfStudentStatuses.includes(input.progressStatus as PdfStudentProgressStatus)) {
    items = items.filter((item) => item.progressStatus === input.progressStatus);
  }

  const total = toNumber(rowsOf<Record<string, unknown>>(countResult)[0]?.total);
  return { items, total, page: input.page, limit: input.limit, totalPages: Math.ceil(total / input.limit) };
}

export const adminKokushiMonitoringRouter = router({
  options: adminProcedure.query(async ({ ctx }) => {
    const [subjects, documents] = await Promise.all([
      ctx.db
        .select({ id: kokushiSubjects.id, name: kokushiSubjects.name, nameId: kokushiSubjects.nameId })
        .from(kokushiSubjects)
        .orderBy(asc(kokushiSubjects.orderIndex), asc(kokushiSubjects.createdAt)),
      ctx.db
        .select({ id: kokushiPdfs.id, title: kokushiPdfs.title, subjectId: kokushiPdfs.subjectId })
        .from(kokushiPdfs)
        .orderBy(asc(kokushiPdfs.orderIndex), asc(kokushiPdfs.createdAt)),
    ]);
    return { subjects, documents };
  }),

  dashboard: adminProcedure.query(async ({ ctx }) => {
    const [totalStudentsRow] = await ctx.db.select({ count: count() }).from(users).where(eq(users.role, "user"));
    const totalDocuments = await totalPublishedDocuments(ctx);

    const [summaryResult, subjectResult, documentLowResult, documentOpenResult, dailyResult, distributionResult] = await Promise.all([
      ctx.db.execute(sql`
        with student_progress as (
          select
            u.id,
            count(p.id)::integer as started,
            count(p.id) filter (where p.completed_at is not null)::integer as completed,
            coalesce(avg(p.progress_percent), 0)::integer as avg_progress,
            coalesce(sum(p.active_reading_seconds), 0)::integer as active_seconds,
            max(p.last_activity_at) as last_activity_at
          from users u
          left join kokushi_pdf_progress p on p.user_id = u.id
          where u.role = 'user'
          group by u.id
        )
        select
          count(*) filter (where started > 0)::integer as started_students,
          count(*) filter (where started = 0)::integer as not_started_students,
          count(*) filter (where last_activity_at >= now() - interval '7 days')::integer as active_7d_students,
          count(*) filter (where started > 0 and last_activity_at < now() - interval '7 days')::integer as inactive_7d_students,
          coalesce(round(avg(case when ${totalDocuments} > 0 then 100.0 * completed / ${totalDocuments} else 0 end)), 0)::integer as avg_progress,
          coalesce(round(avg(active_seconds)), 0)::integer as avg_active_seconds,
          coalesce(sum(completed), 0)::integer as total_completed_documents
        from student_progress
      `),
      ctx.db.execute(sql`
        select
          s.id,
          s.name,
          count(d.id)::integer as total_documents,
          coalesce(round(avg(p.progress_percent)), 0)::integer as avg_progress,
          coalesce(round(avg(p.active_reading_seconds)), 0)::integer as avg_active_seconds
        from kokushi_subjects s
        left join kokushi_pdfs d on d.subject_id = s.id and d.status = 'published'
        left join kokushi_pdf_progress p on p.document_id = d.id
        where s.status = 'published'
        group by s.id
        order by avg_progress asc, s.order_index asc
        limit 8
      `),
      ctx.db.execute(sql`
        select
          d.id,
          d.title,
          s.name as subject_name,
          count(p.id)::integer as started,
          count(p.id) filter (where p.completed_at is not null)::integer as completed,
          coalesce(round(100.0 * count(p.id) filter (where p.completed_at is not null) / nullif(count(p.id), 0)), 0)::integer as completion_rate
        from kokushi_pdfs d
        inner join kokushi_subjects s on s.id = d.subject_id
        left join kokushi_pdf_progress p on p.document_id = d.id
        where d.status = 'published' and s.status = 'published'
        group by d.id, s.name
        order by completion_rate asc, started desc
        limit 6
      `),
      ctx.db.execute(sql`
        select
          d.id,
          d.title,
          count(p.id)::integer as open_count
        from kokushi_pdfs d
        left join kokushi_pdf_progress p on p.document_id = d.id
        group by d.id
        order by coalesce(sum(p.open_count), 0) desc, open_count desc
        limit 6
      `),
      ctx.db.execute(sql`
        select date_trunc('day', last_activity_at)::date as day, count(*)::integer as activity_count
        from kokushi_pdf_progress
        where last_activity_at >= now() - interval '14 days'
        group by 1
        order by 1 asc
      `),
      ctx.db.execute(sql`
        select
          count(*) filter (where completed_at is null and progress_percent = 0)::integer as not_started,
          count(*) filter (where completed_at is null and progress_percent > 0 and progress_percent < 100)::integer as in_progress,
          count(*) filter (where completed_at is not null)::integer as completed
        from kokushi_pdf_progress
      `),
    ]);

    const summary = rowsOf<Record<string, unknown>>(summaryResult)[0] ?? {};
    const dist = rowsOf<Record<string, unknown>>(distributionResult)[0] ?? {};
    const totalStudents = Number(totalStudentsRow?.count ?? 0);
    const startedStudents = toNumber(summary.started_students);
    const completedDocs = toNumber(summary.total_completed_documents);

    return {
      stats: {
        totalStudents,
        startedStudents,
        notStartedStudents: toNumber(summary.not_started_students),
        active7dStudents: toNumber(summary.active_7d_students),
        inactive7dStudents: toNumber(summary.inactive_7d_students),
        totalDocuments,
        completedDocuments: completedDocs,
        avgProgress: toNumber(summary.avg_progress),
        avgActiveSeconds: toNumber(summary.avg_active_seconds),
        completionRate: totalStudents * totalDocuments > 0 ? Math.round((completedDocs / (totalStudents * totalDocuments)) * 100) : 0,
      },
      subjects: rowsOf<Record<string, unknown>>(subjectResult),
      lowCompletionDocuments: rowsOf<Record<string, unknown>>(documentLowResult),
      mostOpenedDocuments: rowsOf<Record<string, unknown>>(documentOpenResult),
      dailyActivity: rowsOf<Record<string, unknown>>(dailyResult),
      statusDistribution: [
        { label: "Belum mulai", count: toNumber(dist.not_started) },
        { label: "Sedang dibaca", count: toNumber(dist.in_progress) },
        { label: "Selesai", count: toNumber(dist.completed) },
      ],
    };
  }),

  monitoringStudents: adminProcedure.input(monitoringListInput).query(async ({ ctx, input }) => {
    return queryMonitoringStudents(ctx, input);
  }),

  studentDetail: adminProcedure.input(z.object({ userId: z.string().uuid() })).query(async ({ ctx, input }) => {
    const [student] = await ctx.db
      .select({ id: users.id, name: users.name, email: users.email, createdAt: users.createdAt })
      .from(users)
      .where(eq(users.id, input.userId))
      .limit(1);
    if (!student) throw new TRPCError({ code: "NOT_FOUND", message: "Siswa tidak ditemukan" });

    const totalDocuments = await totalPublishedDocuments(ctx);
    const [summaryResult, subjectResult, documentRows] = await Promise.all([
      ctx.db.execute(sql`
        select
          max(last_activity_at) as last_activity_at,
          count(id)::integer as started_documents,
          count(id) filter (where completed_at is not null)::integer as completed_documents,
          coalesce(sum(viewed_pages_count), 0)::integer as viewed_pages,
          coalesce(sum(active_reading_seconds), 0)::integer as active_seconds,
          coalesce(round(avg(progress_percent)), 0)::integer as avg_progress
        from kokushi_pdf_progress
        where user_id = ${input.userId}
      `),
      ctx.db.execute(sql`
        select
          s.id,
          s.name,
          s.name_id,
          count(d.id)::integer as total_documents,
          count(p.id)::integer as started_documents,
          count(p.id) filter (where p.completed_at is not null)::integer as completed_documents,
          coalesce(round(avg(p.progress_percent)), 0)::integer as progress_percent,
          coalesce(sum(p.active_reading_seconds), 0)::integer as active_seconds,
          max(p.last_activity_at) as last_activity_at
        from kokushi_subjects s
        left join kokushi_pdfs d on d.subject_id = s.id and d.status = 'published'
        left join kokushi_pdf_progress p on p.document_id = d.id and p.user_id = ${input.userId}
        where s.status = 'published'
        group by s.id
        order by s.order_index asc
      `),
      ctx.db
        .select({
          id: kokushiPdfs.id,
          title: kokushiPdfs.title,
          titleId: kokushiPdfs.titleId,
          subjectId: kokushiSubjects.id,
          subjectName: kokushiSubjects.name,
          pageCount: kokushiPdfs.pageCount,
          status: kokushiPdfProgress.status,
          lastPage: kokushiPdfProgress.lastPage,
          totalPages: kokushiPdfProgress.totalPages,
          viewedPagesCount: kokushiPdfProgress.viewedPagesCount,
          progressPercent: kokushiPdfProgress.progressPercent,
          activeReadingSeconds: kokushiPdfProgress.activeReadingSeconds,
          firstOpenedAt: kokushiPdfProgress.firstOpenedAt,
          lastActivityAt: kokushiPdfProgress.lastActivityAt,
          completedAt: kokushiPdfProgress.completedAt,
        })
        .from(kokushiPdfs)
        .innerJoin(kokushiSubjects, eq(kokushiPdfs.subjectId, kokushiSubjects.id))
        .leftJoin(kokushiPdfProgress, and(eq(kokushiPdfProgress.documentId, kokushiPdfs.id), eq(kokushiPdfProgress.userId, input.userId)))
        .where(and(eq(kokushiPdfs.status, "published"), eq(kokushiSubjects.status, "published")))
        .orderBy(asc(kokushiSubjects.orderIndex), asc(kokushiPdfs.orderIndex)),
    ]);

    const summary = rowsOf<Record<string, unknown>>(summaryResult)[0] ?? {};
    const completedDocuments = toNumber(summary.completed_documents);
    const lastActivityAt = toNullableDateValue(summary.last_activity_at);
    return {
      student,
      summary: {
        totalDocuments,
        startedDocuments: toNumber(summary.started_documents),
        completedDocuments,
        viewedPages: toNumber(summary.viewed_pages),
        activeSeconds: toNumber(summary.active_seconds),
        avgProgress: toNumber(summary.avg_progress),
        lastActivityAt,
        activityStatus: resolvePdfActivityStatus({
          firstOpenedAt: toNumber(summary.started_documents) > 0 ? student.createdAt : null,
          lastActivityAt,
          completedAt: totalDocuments > 0 && completedDocuments >= totalDocuments ? lastActivityAt : null,
        }),
        progressStatus: resolvePdfProgressStatus({
          progressPercent: totalDocuments > 0 ? Math.round((completedDocuments / totalDocuments) * 100) : 0,
          completedDocuments,
          totalDocuments,
          lastActivityAt,
        }),
      },
      subjects: rowsOf<Record<string, unknown>>(subjectResult),
      documents: documentRows.map((item) => ({
        ...item,
        status: item.completedAt ? "completed" : item.status ?? "not_started",
        lastPage: item.lastPage ?? 0,
        totalPages: item.totalPages ?? item.pageCount ?? 0,
        viewedPagesCount: item.viewedPagesCount ?? 0,
        progressPercent: item.progressPercent ?? 0,
        activeReadingSeconds: item.activeReadingSeconds ?? 0,
      })),
      activity: documentRows
        .filter((item) => item.lastActivityAt)
        .slice(0, 30)
        .map((item) => ({
          date: item.lastActivityAt,
          documentTitle: item.title,
          event: item.completedAt ? "Selesai" : item.firstOpenedAt === item.lastActivityAt ? "Membuka dokumen" : "Aktivitas terakhir",
          page: item.lastPage ?? 0,
          status: item.completedAt ? "completed" : item.status ?? "in_progress",
        })),
    };
  }),

  documentAnalytics: adminProcedure.input(z.object({ documentId: z.string().uuid().optional() }).optional()).query(async ({ ctx, input }) => {
    const documents = await ctx.db
      .select({ id: kokushiPdfs.id, title: kokushiPdfs.title, subjectName: kokushiSubjects.name })
      .from(kokushiPdfs)
      .innerJoin(kokushiSubjects, eq(kokushiPdfs.subjectId, kokushiSubjects.id))
      .where(eq(kokushiPdfs.status, "published"))
      .orderBy(asc(kokushiSubjects.orderIndex), asc(kokushiPdfs.orderIndex));
    const targetId = input?.documentId ?? documents[0]?.id;
    if (!targetId) return { documents, selected: null, incompleteStudents: [], distribution: [] };

    const selected = documents.find((item) => item.id === targetId) ?? null;
    const [statsResult, incompleteStudents, distributionResult] = await Promise.all([
      ctx.db.execute(sql`
        select
          count(*)::integer as started,
          count(*) filter (where completed_at is not null)::integer as completed,
          coalesce(round(avg(progress_percent)), 0)::integer as avg_progress,
          coalesce(round(avg(last_page)), 0)::integer as avg_last_page,
          coalesce(round(avg(viewed_pages_count)), 0)::integer as avg_viewed_pages,
          coalesce(round(avg(active_reading_seconds)), 0)::integer as avg_active_seconds,
          coalesce(sum(open_count), 0)::integer as open_count
        from kokushi_pdf_progress
        where document_id = ${targetId}
      `),
      ctx.db
        .select({
          id: users.id,
          name: users.name,
          email: users.email,
          progressPercent: kokushiPdfProgress.progressPercent,
          lastActivityAt: kokushiPdfProgress.lastActivityAt,
        })
        .from(kokushiPdfProgress)
        .innerJoin(users, eq(kokushiPdfProgress.userId, users.id))
        .where(and(eq(kokushiPdfProgress.documentId, targetId), sql`${kokushiPdfProgress.completedAt} is null`))
        .orderBy(asc(kokushiPdfProgress.progressPercent))
        .limit(30),
      ctx.db.execute(sql`
        select
          count(*) filter (where progress_percent = 0)::integer as p0,
          count(*) filter (where progress_percent between 1 and 25)::integer as p1_25,
          count(*) filter (where progress_percent between 26 and 50)::integer as p26_50,
          count(*) filter (where progress_percent between 51 and 75)::integer as p51_75,
          count(*) filter (where progress_percent between 76 and 99)::integer as p76_99,
          count(*) filter (where progress_percent = 100)::integer as p100
        from kokushi_pdf_progress
        where document_id = ${targetId}
      `),
    ]);
    const stats = rowsOf<Record<string, unknown>>(statsResult)[0] ?? {};
    const dist = rowsOf<Record<string, unknown>>(distributionResult)[0] ?? {};
    const started = toNumber(stats.started);
    const completed = toNumber(stats.completed);
    return {
      documents,
      selected: {
        ...selected,
        started,
        completed,
        completionRate: started > 0 ? Math.round((completed / started) * 100) : 0,
        avgProgress: toNumber(stats.avg_progress),
        avgLastPage: toNumber(stats.avg_last_page),
        avgViewedPages: toNumber(stats.avg_viewed_pages),
        avgActiveSeconds: toNumber(stats.avg_active_seconds),
        openCount: toNumber(stats.open_count),
      },
      incompleteStudents,
      distribution: [
        { label: "0%", count: toNumber(dist.p0) },
        { label: "1-25%", count: toNumber(dist.p1_25) },
        { label: "26-50%", count: toNumber(dist.p26_50) },
        { label: "51-75%", count: toNumber(dist.p51_75) },
        { label: "76-99%", count: toNumber(dist.p76_99) },
        { label: "100%", count: toNumber(dist.p100) },
      ],
    };
  }),

  subjectAnalytics: adminProcedure.input(z.object({ subjectId: z.string().uuid().optional() }).optional()).query(async ({ ctx, input }) => {
    const subjects = await ctx.db
      .select({ id: kokushiSubjects.id, name: kokushiSubjects.name })
      .from(kokushiSubjects)
      .where(eq(kokushiSubjects.status, "published"))
      .orderBy(asc(kokushiSubjects.orderIndex));
    const targetId = input?.subjectId ?? subjects[0]?.id;
    if (!targetId) return { subjects, selected: null, documents: [], laggingStudents: [] };

    const [statsResult, documentsResult, laggingResult] = await Promise.all([
      ctx.db.execute(sql`
        with sd as (select id from kokushi_pdfs where subject_id = ${targetId} and status = 'published')
        select
          (select count(*) from sd)::integer as total_documents,
          (select count(*) from users where role = 'user')::integer as total_students,
          count(distinct p.user_id)::integer as started_students,
          count(distinct p.user_id) filter (
            where (select count(*) from sd) > 0 and (
              select count(*) from kokushi_pdf_progress cp
              where cp.user_id = p.user_id and cp.document_id in (select id from sd) and cp.completed_at is not null
            ) >= (select count(*) from sd)
          )::integer as completed_students,
          coalesce(round(avg(p.progress_percent)), 0)::integer as avg_progress,
          coalesce(round(avg(p.active_reading_seconds)), 0)::integer as avg_active_seconds
        from kokushi_pdf_progress p
        where p.document_id in (select id from sd)
      `),
      ctx.db.execute(sql`
        select
          d.id,
          d.title,
          count(p.id)::integer as started,
          count(p.id) filter (where p.completed_at is not null)::integer as completed,
          coalesce(round(100.0 * count(p.id) filter (where p.completed_at is not null) / nullif(count(p.id), 0)), 0)::integer as completion_rate,
          coalesce(round(avg(p.progress_percent)), 0)::integer as avg_progress
        from kokushi_pdfs d
        left join kokushi_pdf_progress p on p.document_id = d.id
        where d.subject_id = ${targetId} and d.status = 'published'
        group by d.id
        order by completion_rate asc, d.order_index asc
      `),
      ctx.db.execute(sql`
        with subject_docs as (select id from kokushi_pdfs where subject_id = ${targetId} and status = 'published')
        select
          u.id,
          u.name,
          u.email,
          count(p.id) filter (where p.completed_at is not null)::integer as completed_documents,
          max(p.last_activity_at) as last_activity_at,
          coalesce(round(100.0 * count(p.id) filter (where p.completed_at is not null) / nullif((select count(*) from subject_docs), 0)), 0)::integer as progress_percent
        from users u
        left join kokushi_pdf_progress p on p.user_id = u.id and p.document_id in (select id from subject_docs)
        where u.role = 'user'
        group by u.id
        having coalesce(round(100.0 * count(p.id) filter (where p.completed_at is not null) / nullif((select count(*) from subject_docs), 0)), 0) < 60
        order by progress_percent asc, last_activity_at asc nulls first
        limit 30
      `),
    ]);
    const stats = rowsOf<Record<string, unknown>>(statsResult)[0] ?? {};
    return {
      subjects,
      selected: {
        ...(subjects.find((item) => item.id === targetId) ?? null),
        totalDocuments: toNumber(stats.total_documents),
        totalStudents: toNumber(stats.total_students),
        startedStudents: toNumber(stats.started_students),
        completedStudents: toNumber(stats.completed_students),
        avgProgress: toNumber(stats.avg_progress),
        avgActiveSeconds: toNumber(stats.avg_active_seconds),
      },
      documents: rowsOf<Record<string, unknown>>(documentsResult),
      laggingStudents: rowsOf<Record<string, unknown>>(laggingResult),
    };
  }),

  exportMonitoringStudentsCsv: adminProcedure.input(monitoringListInput.omit({ page: true, limit: true }).extend({
    limit: z.number().int().min(1).max(5000).default(5000),
  })).mutation(async ({ ctx, input }) => {
    const rows = await queryMonitoringStudents(ctx, {
      ...input,
      page: 1,
      limit: input.limit,
    } as MonitoringListInput);
    const header = [
      "nama",
      "email",
      "dokumen_dimulai",
      "dokumen_selesai",
      "total_dokumen",
      "progress",
      "total_active_reading_time",
      "last_activity",
      "status_aktivitas",
      "status_progres",
    ];
    const lines = rows.items.map((item: Record<string, unknown>) => [
      item.name,
      item.email,
      item.started_documents,
      item.completed_documents,
      item.totalDocuments,
      `${item.progress_percent}%`,
      formatSeconds(toNumber(item.active_reading_seconds)),
      toIsoDate(item.last_activity_at),
      item.activityStatus,
      item.progressStatus,
    ].map(sanitizeCsvCell).join(","));
    return {
      filename: `pdf-monitoring-siswa-${new Date().toISOString().slice(0, 10)}.csv`,
      content: `\uFEFF${[header.join(","), ...lines].join("\n")}`,
    };
  }),
});
