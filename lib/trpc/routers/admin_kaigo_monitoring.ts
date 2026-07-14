import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { and, asc, desc, eq, sql } from "drizzle-orm";
import { router, adminProcedure } from "../trpc";
import { users } from "@/db/schema/users";
import { questions } from "@/db/schema/questions";
import { tryoutSessions } from "@/db/schema/tryout_sessions";
import { userAnswers } from "@/db/schema/user_answers";
import { sessionQuestions } from "@/db/schema/session_questions";
import {
  normalizeTryoutMode,
  normalizeTryoutStatus,
  resolveKaigoActivityStatus,
  resolveKaigoPerformanceStatus,
  resolveKaigoStudentStatus,
  type StudentLearningStatus,
} from "@/lib/kaigofukushi/monitoring";
import { sanitizeCsvCell } from "@/lib/kaigofukushi/csv";
import { normalizeQuestionChoices } from "@/lib/kaigofukushi/choices";

const listInput = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  search: z.string().optional(),
  activity: z.enum(["all", "has_practiced", "not_started", "active_7d", "inactive_7d", "low_accuracy"]).default("all"),
  year: z.number().int().optional(),
  subjectId: z.number().int().optional(),
  status: z.string().optional(),
  sortBy: z.enum(["name", "lastActivityAt", "totalAttempts", "totalAnswered", "accuracy", "totalDurationSeconds"]).default("lastActivityAt"),
  sortDir: z.enum(["asc", "desc"]).default("desc"),
});

const attemptsInput = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  userId: z.string().uuid().optional(),
  search: z.string().optional(),
  mode: z.string().optional(),
  year: z.number().int().optional(),
  subjectId: z.number().int().optional(),
  status: z.string().optional(),
  minScore: z.number().int().min(0).max(100).optional(),
  maxScore: z.number().int().min(0).max(100).optional(),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
});

const studentStatuses: StudentLearningStatus[] = [
  "Belum mulai",
  "Baru mulai",
  "Aktif",
  "Tidak aktif",
  "Perlu perhatian",
  "Progres baik",
  "Siap ujian",
];

function toNumber(value: unknown) {
  if (typeof value === "number") return value;
  if (typeof value === "bigint") return Number(value);
  if (typeof value === "string") return Number(value);
  return 0;
}

function formatSeconds(seconds: number) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return `${hours}j ${minutes}m`;
}

async function totalSubjectsAvailable(db: any) {
  const rows = await db
    .selectDistinct({ subjectId: questions.subjectId })
    .from(questions)
    .where(eq(questions.isVerified, true));
  return rows.length;
}

function enrichStudentStatus<T extends {
  totalAttempts: number;
  totalAnswered: number;
  correctAnswers: number;
  incompleteAttempts: number;
  completedFullExams: number;
  totalSubjectsPracticed: number;
  weakSubjects: number;
  lastActivityAt: Date | null;
}>(row: T, totalSubjects: number) {
  const accuracy = row.totalAnswered > 0 ? Math.round((row.correctAnswers / row.totalAnswered) * 100) : 0;
  const statusInput = {
    totalAttempts: row.totalAnswered > 0 ? row.totalAttempts : 0,
    totalAnswered: row.totalAnswered,
    accuracy,
    completedFullExams: row.completedFullExams,
    totalSubjectsPracticed: row.totalSubjectsPracticed,
    totalSubjectsAvailable: totalSubjects,
    incompleteAttempts: row.incompleteAttempts,
    weakSubjects: row.weakSubjects,
    lastActivityAt: row.lastActivityAt,
  };
  return {
    ...row,
    accuracy,
    activityStatus: resolveKaigoActivityStatus(statusInput),
    performanceStatus: resolveKaigoPerformanceStatus(statusInput),
    status: resolveKaigoStudentStatus(statusInput),
  };
}

function rowsOf<T>(result: unknown): T[] {
  if (Array.isArray(result)) return result as T[];
  const rows = (result as { rows?: T[] } | null)?.rows;
  return Array.isArray(rows) ? rows : [];
}

function durationSqlForUser(year?: number, subjectId?: number) {
  const yearFilter = year !== undefined ? sql`and ts_duration.exam_year = ${year}` : sql``;
  const subjectFilter = subjectId !== undefined ? sql`and ts_duration.subject_id = ${subjectId}` : sql``;
  return sql<number>`coalesce((
    select sum(ts_duration.time_spent_seconds)
    from tryout_sessions ts_duration
    where ts_duration.user_id = ${users.id}
      ${yearFilter}
      ${subjectFilter}
  ), 0)`;
}

export const adminKaigoMonitoringRouter = router({
  dashboard: adminProcedure.query(async ({ ctx }) => {
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 86_400_000);
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 86_400_000);
    const sevenDaysAgoIso = sevenDaysAgo.toISOString();
    const thirtyDaysAgoIso = thirtyDaysAgo.toISOString();

    const [
      studentCountsResult,
      sessionStatsResult,
      dailyActivityResult,
      activeStudentsByDayResult,
      accuracyBySubjectResult,
      questionStatsResult,
      totalSubjects,
    ] = await Promise.all([
      ctx.db.execute(sql`
        with student_activity as (
          select
            "users"."id" as "user_id",
            count(distinct "user_answers"."id")::integer as "answer_count",
            max(greatest(
              coalesce("tryout_sessions"."last_activity_at", 'epoch'::timestamp),
              coalesce("user_answers"."updated_at", "user_answers"."answered_at", 'epoch'::timestamp)
            )) as "last_activity_at"
          from "users"
          left join "tryout_sessions" on "users"."id" = "tryout_sessions"."user_id"
          left join "user_answers" on "users"."id" = "user_answers"."user_id"
          where "users"."role" = 'user'
          group by "users"."id"
        )
        select
          count(*)::integer as "total_students",
          count(*) filter (where "answer_count" > 0)::integer as "practiced_students",
          count(*) filter (where "last_activity_at" >= ${sevenDaysAgoIso}::timestamp)::integer as "active_7d",
          count(*) filter (where "last_activity_at" >= ${thirtyDaysAgoIso}::timestamp)::integer as "active_30d",
          count(*) filter (where "answer_count" > 0 and "last_activity_at" < ${sevenDaysAgoIso}::timestamp)::integer as "inactive_7d"
        from student_activity
      `),
      ctx.db.execute(sql`
        with session_stats as (
          select
            count(*)::integer as "total_sessions",
            coalesce(avg("time_spent_seconds"), 0)::integer as "avg_duration"
          from "tryout_sessions"
        ),
        answer_stats as (
          select
            count(*)::integer as "total_answers",
            count(*) filter (where "is_correct" = true)::integer as "correct_answers"
          from "user_answers"
        )
        select *
        from session_stats cross join answer_stats
      `),
      ctx.db.execute(sql`
        select
          to_char(date_trunc('day', "tryout_sessions"."started_at"), 'YYYY-MM-DD') as "date",
          count(*)::integer as "sessions",
          coalesce(sum("tryout_sessions"."answered"), 0)::integer as "answers"
        from "tryout_sessions"
        where "tryout_sessions"."started_at" >= ${thirtyDaysAgoIso}::timestamp
        group by date_trunc('day', "tryout_sessions"."started_at")
        order by date_trunc('day', "tryout_sessions"."started_at")
      `),
      ctx.db.execute(sql`
        select
          to_char(date_trunc('day', "tryout_sessions"."last_activity_at"), 'YYYY-MM-DD') as "date",
          count(distinct "tryout_sessions"."user_id")::integer as "students"
        from "tryout_sessions"
        where "tryout_sessions"."last_activity_at" >= ${thirtyDaysAgoIso}::timestamp
        group by date_trunc('day', "tryout_sessions"."last_activity_at")
        order by date_trunc('day', "tryout_sessions"."last_activity_at")
      `),
      ctx.db.execute(sql`
        select
          "questions"."subject_id" as "subject_id",
          "questions"."subject_name" as "subject_name",
          count("user_answers"."id")::integer as "answered",
          coalesce(round(100.0 * count("user_answers"."id") filter (where "user_answers"."is_correct" = true) / nullif(count("user_answers"."id"), 0)), 0)::integer as "accuracy"
        from "user_answers"
        inner join "questions" on "user_answers"."question_id" = "questions"."id"
        group by "questions"."subject_id", "questions"."subject_name"
        order by "questions"."subject_id" asc
      `),
      ctx.db.execute(sql`
        select
          count(distinct "user_answers"."question_id")::integer as "attempted_questions",
          "user_answers"."question_id" as "most_wrong_question_id",
          count(*) filter (where "user_answers"."is_correct" = false)::integer as "wrong_count"
        from "user_answers"
        group by "user_answers"."question_id"
        order by count(*) filter (where "user_answers"."is_correct" = false) desc
        limit 1
      `),
      totalSubjectsAvailable(ctx.db),
    ]);

    const studentCounts = rowsOf<{
      total_students: number;
      practiced_students: number;
      active_7d: number;
      active_30d: number;
      inactive_7d: number;
    }>(studentCountsResult);
    const sessionStats = rowsOf<{
      total_sessions: number;
      total_answers: number;
      correct_answers: number;
      avg_duration: number;
    }>(sessionStatsResult);
    const dailyActivity = rowsOf<{ date: string; sessions: number; answers: number }>(dailyActivityResult);
    const activeStudentsByDay = rowsOf<{ date: string; students: number }>(activeStudentsByDayResult);
    const accuracyBySubject = rowsOf<{ subject_id: number; subject_name: string; answered: number; accuracy: number }>(accuracyBySubjectResult)
      .map((row) => ({
        subjectId: row.subject_id,
        subjectName: row.subject_name,
        answered: row.answered,
        accuracy: row.accuracy,
      }));
    const questionStats = rowsOf<{ attempted_questions: number; most_wrong_question_id: string | null; wrong_count: number }>(questionStatsResult)
      .map((row) => ({
        attemptedQuestions: row.attempted_questions,
        mostWrongQuestionId: row.most_wrong_question_id,
        wrongCount: row.wrong_count,
      }));

    const base = studentCounts[0] ?? { totalStudents: 0, practicedStudents: 0, active7d: 0, active30d: 0, inactive7d: 0 };
    const baseCamel = {
      totalStudents: Number((base as any).total_students ?? (base as any).totalStudents ?? 0),
      practicedStudents: Number((base as any).practiced_students ?? (base as any).practicedStudents ?? 0),
      active7d: Number((base as any).active_7d ?? (base as any).active7d ?? 0),
      active30d: Number((base as any).active_30d ?? (base as any).active30d ?? 0),
      inactive7d: Number((base as any).inactive_7d ?? (base as any).inactive7d ?? 0),
    };
    const sessionRow = sessionStats[0] ?? { total_sessions: 0, total_answers: 0, correct_answers: 0, avg_duration: 0 };
    const sessions = {
      totalSessions: Number(sessionRow.total_sessions ?? 0),
      totalAnswers: Number(sessionRow.total_answers ?? 0),
      correctAnswers: Number(sessionRow.correct_answers ?? 0),
      avgDuration: Number(sessionRow.avg_duration ?? 0),
    };
    const avgAccuracy =
      sessions.totalAnswers > 0 ? Math.round((sessions.correctAnswers / sessions.totalAnswers) * 100) : 0;

    return {
      summary: {
        ...baseCamel,
        notStartedStudents: baseCamel.totalStudents - baseCamel.practicedStudents,
        totalSessions: sessions.totalSessions,
        totalAnswers: sessions.totalAnswers,
        avgAccuracy,
        avgDurationSeconds: sessions.avgDuration,
        totalSubjects,
      },
      dailyActivity,
      activeStudentsByDay,
      accuracyBySubject,
      questionStats: questionStats[0] ?? null,
      statusDistribution: [
        { status: "Sudah latihan", count: baseCamel.practicedStudents },
        { status: "Belum mulai", count: baseCamel.totalStudents - baseCamel.practicedStudents },
        { status: "Aktif 7 hari", count: baseCamel.active7d },
        { status: "Tidak aktif > 7 hari", count: baseCamel.inactive7d },
      ],
    };
  }),

  listStudents: adminProcedure.input(listInput).query(async ({ ctx, input }) => {
    const totalSubjects = await totalSubjectsAvailable(ctx.db);
    const offset = (input.page - 1) * input.limit;
    const sevenDaysAgoIso = new Date(Date.now() - 7 * 86_400_000).toISOString();
    const conditions = [eq(users.role, "user")];

    if (input.search) {
      conditions.push(sql`(${users.name} ilike ${`%${input.search}%`} or ${users.email} ilike ${`%${input.search}%`})`);
    }

    const sessionJoinConditions = [eq(users.id, tryoutSessions.userId)];
    if (input.year !== undefined) sessionJoinConditions.push(eq(tryoutSessions.examYear, input.year));
    if (input.subjectId !== undefined) sessionJoinConditions.push(eq(tryoutSessions.subjectId, input.subjectId));

    const having = [];
    if (input.activity === "has_practiced") having.push(sql`count(${userAnswers.id}) > 0`);
    if (input.activity === "not_started") having.push(sql`count(${userAnswers.id}) = 0`);
    if (input.activity === "active_7d") having.push(sql`max(${tryoutSessions.lastActivityAt}) >= ${sevenDaysAgoIso}::timestamp`);
    if (input.activity === "inactive_7d") having.push(sql`count(${userAnswers.id}) > 0 and max(${tryoutSessions.lastActivityAt}) < ${sevenDaysAgoIso}::timestamp`);
    if (input.activity === "low_accuracy") {
      having.push(sql`coalesce(100.0 * count(${userAnswers.id}) filter (where ${userAnswers.isCorrect} = true) / nullif(count(${userAnswers.id}) filter (where ${userAnswers.isSkipped} = false), 0), 0) < 60`);
    }

    const durationForUser = durationSqlForUser(input.year, input.subjectId);
    const orderField = {
      name: users.name,
      lastActivityAt: sql`max(${tryoutSessions.lastActivityAt})`,
      totalAttempts: sql`count(distinct ${tryoutSessions.id})`,
      totalAnswered: sql`count(${userAnswers.id}) filter (where ${userAnswers.isSkipped} = false)`,
      accuracy: sql`coalesce(100.0 * count(${userAnswers.id}) filter (where ${userAnswers.isCorrect} = true) / nullif(count(${userAnswers.id}) filter (where ${userAnswers.isSkipped} = false), 0), 0)`,
      totalDurationSeconds: durationForUser,
    }[input.sortBy];

    const rows = await ctx.db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        createdAt: users.createdAt,
        lastActivityAt: sql<Date | null>`max(${tryoutSessions.lastActivityAt})`,
        totalAttempts: sql<number>`count(distinct ${tryoutSessions.id})::integer`,
        totalAnswered: sql<number>`count(${userAnswers.id}) filter (where ${userAnswers.isSkipped} = false)::integer`,
        correctAnswers: sql<number>`count(${userAnswers.id}) filter (where ${userAnswers.isCorrect} = true)::integer`,
        wrongAnswers: sql<number>`count(${userAnswers.id}) filter (where ${userAnswers.isCorrect} = false and ${userAnswers.isSkipped} = false)::integer`,
        completedPackages: sql<number>`count(distinct ${tryoutSessions.id}) filter (where ${tryoutSessions.status} = 'completed' and ${tryoutSessions.mode} = 'year')::integer`,
        totalDurationSeconds: sql<number>`${durationForUser}::integer`,
        incompleteAttempts: sql<number>`count(distinct ${tryoutSessions.id}) filter (where ${tryoutSessions.status} <> 'completed')::integer`,
        completedFullExams: sql<number>`count(distinct ${tryoutSessions.id}) filter (where ${tryoutSessions.status} = 'completed' and ${tryoutSessions.mode} = 'year')::integer`,
        totalSubjectsPracticed: sql<number>`count(distinct ${questions.subjectId})::integer`,
        weakSubjects: sql<number>`0::integer`,
      })
      .from(users)
      .leftJoin(tryoutSessions, and(...sessionJoinConditions))
      .leftJoin(userAnswers, eq(tryoutSessions.id, userAnswers.sessionId))
      .leftJoin(questions, eq(userAnswers.questionId, questions.id))
      .where(and(...conditions))
      .groupBy(users.id)
      .having(having.length > 0 ? and(...having) : undefined)
      .orderBy(input.sortDir === "asc" ? asc(orderField) : desc(orderField))
      .limit(input.limit)
      .offset(offset);

    const totalRows = await ctx.db
      .select({ id: users.id })
      .from(users)
      .leftJoin(tryoutSessions, and(...sessionJoinConditions))
      .leftJoin(userAnswers, eq(tryoutSessions.id, userAnswers.sessionId))
      .where(and(...conditions))
      .groupBy(users.id)
      .having(having.length > 0 ? and(...having) : undefined);

    let items = rows.map((row) => enrichStudentStatus(row, totalSubjects));
    if (input.status && studentStatuses.includes(input.status as StudentLearningStatus)) {
      items = items.filter((item) => item.status === input.status);
    }

    return {
      items,
      total: totalRows.length,
      page: input.page,
      limit: input.limit,
      totalPages: Math.ceil(totalRows.length / input.limit),
    };
  }),

  studentDetail: adminProcedure.input(z.object({ userId: z.string().uuid() })).query(async ({ ctx, input }) => {
    const [student] = await ctx.db
      .select({
        id: users.id,
        name: users.name,
        email: users.email,
        phone: users.phone,
        createdAt: users.createdAt,
      })
      .from(users)
      .where(eq(users.id, input.userId))
      .limit(1);

    if (!student) throw new TRPCError({ code: "NOT_FOUND", message: "Siswa tidak ditemukan" });

    const totalSubjects = await totalSubjectsAvailable(ctx.db);
    const [summary] = await ctx.db
      .select({
        lastActivityAt: sql<Date | null>`max(${tryoutSessions.lastActivityAt})`,
        totalAttempts: sql<number>`count(distinct ${tryoutSessions.id})::integer`,
        totalAnswered: sql<number>`count(${userAnswers.id}) filter (where ${userAnswers.isSkipped} = false)::integer`,
        correctAnswers: sql<number>`count(${userAnswers.id}) filter (where ${userAnswers.isCorrect} = true)::integer`,
        wrongAnswers: sql<number>`count(${userAnswers.id}) filter (where ${userAnswers.isCorrect} = false and ${userAnswers.isSkipped} = false)::integer`,
        skippedAnswers: sql<number>`count(${userAnswers.id}) filter (where ${userAnswers.isSkipped} = true)::integer`,
        totalDurationSeconds: sql<number>`coalesce((
          select sum(ts_duration.time_spent_seconds)
          from tryout_sessions ts_duration
          where ts_duration.user_id = ${input.userId}
        ), 0)::integer`,
        completedFullExams: sql<number>`count(distinct ${tryoutSessions.id}) filter (where ${tryoutSessions.status} = 'completed' and ${tryoutSessions.mode} = 'year')::integer`,
        incompleteAttempts: sql<number>`count(distinct ${tryoutSessions.id}) filter (where ${tryoutSessions.status} <> 'completed')::integer`,
        totalSubjectsPracticed: sql<number>`count(distinct ${questions.subjectId})::integer`,
        weakSubjects: sql<number>`count(distinct ${questions.subjectId}) filter (where ${userAnswers.isCorrect} = false)::integer`,
      })
      .from(tryoutSessions)
      .leftJoin(userAnswers, eq(tryoutSessions.id, userAnswers.sessionId))
      .leftJoin(questions, eq(userAnswers.questionId, questions.id))
      .where(eq(tryoutSessions.userId, input.userId));

    const safeSummary = summary ?? {
      lastActivityAt: null,
      totalAttempts: 0,
      totalAnswered: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      skippedAnswers: 0,
      totalDurationSeconds: 0,
      completedFullExams: 0,
      incompleteAttempts: 0,
      totalSubjectsPracticed: 0,
      weakSubjects: 0,
    };

    const enrichedSummary = enrichStudentStatus(safeSummary, totalSubjects);

    const [yearProgress, subjectAccuracy, attempts] = await Promise.all([
      ctx.db
        .select({
          year: questions.year,
          totalQuestions: sql<number>`count(distinct ${sessionQuestions.questionId})::integer`,
          answered: sql<number>`count(distinct ${userAnswers.questionId}) filter (where ${userAnswers.isSkipped} = false)::integer`,
          bestScore: sql<number>`coalesce(max(${tryoutSessions.scorePercent}), 0)::integer`,
          completed: sql<number>`count(distinct ${tryoutSessions.id}) filter (where ${tryoutSessions.status} = 'completed')::integer`,
        })
        .from(sessionQuestions)
        .innerJoin(tryoutSessions, eq(sessionQuestions.sessionId, tryoutSessions.id))
        .innerJoin(questions, eq(sessionQuestions.questionId, questions.id))
        .leftJoin(userAnswers, and(eq(userAnswers.sessionId, tryoutSessions.id), eq(userAnswers.questionId, questions.id)))
        .where(eq(tryoutSessions.userId, input.userId))
        .groupBy(questions.year)
        .orderBy(desc(questions.year)),
      ctx.db
        .select({
          subjectId: questions.subjectId,
          subjectName: questions.subjectName,
          answered: sql<number>`count(${userAnswers.id}) filter (where ${userAnswers.isSkipped} = false)::integer`,
          correct: sql<number>`count(${userAnswers.id}) filter (where ${userAnswers.isCorrect} = true)::integer`,
          wrong: sql<number>`count(${userAnswers.id}) filter (where ${userAnswers.isCorrect} = false and ${userAnswers.isSkipped} = false)::integer`,
          accuracy: sql<number>`coalesce(round(100.0 * count(${userAnswers.id}) filter (where ${userAnswers.isCorrect} = true) / nullif(count(${userAnswers.id}) filter (where ${userAnswers.isSkipped} = false), 0)), 0)::integer`,
        })
        .from(userAnswers)
        .innerJoin(questions, eq(userAnswers.questionId, questions.id))
        .where(eq(userAnswers.userId, input.userId))
        .groupBy(questions.subjectId, questions.subjectName)
        .orderBy(asc(questions.subjectId)),
      ctx.db
        .select({
          id: tryoutSessions.id,
          title: tryoutSessions.title,
          mode: tryoutSessions.mode,
          examYear: tryoutSessions.examYear,
          subjectName: tryoutSessions.subjectName,
          startedAt: tryoutSessions.startedAt,
          completedAt: tryoutSessions.completedAt,
          totalQuestions: tryoutSessions.totalQuestions,
          answered: tryoutSessions.answered,
          correct: tryoutSessions.correct,
          skipped: tryoutSessions.skipped,
          scorePercent: tryoutSessions.scorePercent,
          timeSpentSeconds: tryoutSessions.timeSpentSeconds,
          status: tryoutSessions.status,
        })
        .from(tryoutSessions)
        .where(eq(tryoutSessions.userId, input.userId))
        .orderBy(desc(tryoutSessions.startedAt))
        .limit(30),
    ]);

    return {
      student,
      summary: enrichedSummary,
      yearProgress,
      subjectAccuracy: subjectAccuracy.map((item) => ({ ...item, needsReview: item.accuracy < 60 })),
      attempts: attempts.map((attempt) => ({
        ...attempt,
        modeLabel: normalizeTryoutMode(attempt.mode),
        statusLabel: normalizeTryoutStatus(attempt.status),
      })),
    };
  }),

  listAttempts: adminProcedure.input(attemptsInput).query(async ({ ctx, input }) => {
    const offset = (input.page - 1) * input.limit;
    const conditions = [];
    if (input.userId) conditions.push(eq(tryoutSessions.userId, input.userId));
    if (input.mode) conditions.push(eq(tryoutSessions.mode, input.mode));
    if (input.year !== undefined) conditions.push(eq(tryoutSessions.examYear, input.year));
    if (input.subjectId !== undefined) conditions.push(eq(tryoutSessions.subjectId, input.subjectId));
    if (input.status) conditions.push(eq(tryoutSessions.status, input.status));
    if (input.minScore !== undefined) conditions.push(sql`${tryoutSessions.scorePercent} >= ${input.minScore}`);
    if (input.maxScore !== undefined) conditions.push(sql`${tryoutSessions.scorePercent} <= ${input.maxScore}`);
    if (input.dateFrom) conditions.push(sql`${tryoutSessions.startedAt} >= ${input.dateFrom.toISOString()}::timestamp`);
    if (input.dateTo) conditions.push(sql`${tryoutSessions.startedAt} <= ${input.dateTo.toISOString()}::timestamp`);
    if (input.search) conditions.push(sql`(${users.name} ilike ${`%${input.search}%`} or ${users.email} ilike ${`%${input.search}%`})`);

    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
    const [items, totalRows] = await Promise.all([
      ctx.db
        .select({
          id: tryoutSessions.id,
          userId: users.id,
          studentName: users.name,
          studentEmail: users.email,
          title: tryoutSessions.title,
          mode: tryoutSessions.mode,
          examYear: tryoutSessions.examYear,
          subjectName: tryoutSessions.subjectName,
          startedAt: tryoutSessions.startedAt,
          completedAt: tryoutSessions.completedAt,
          totalQuestions: tryoutSessions.totalQuestions,
          answered: tryoutSessions.answered,
          correct: tryoutSessions.correct,
          skipped: tryoutSessions.skipped,
          scorePercent: tryoutSessions.scorePercent,
          timeSpentSeconds: tryoutSessions.timeSpentSeconds,
          status: tryoutSessions.status,
        })
        .from(tryoutSessions)
        .innerJoin(users, eq(tryoutSessions.userId, users.id))
        .where(whereClause)
        .orderBy(desc(tryoutSessions.startedAt))
        .limit(input.limit)
        .offset(offset),
      ctx.db
        .select({ id: tryoutSessions.id })
        .from(tryoutSessions)
        .innerJoin(users, eq(tryoutSessions.userId, users.id))
        .where(whereClause),
    ]);

    return {
      items: items.map((item) => ({
        ...item,
        modeLabel: normalizeTryoutMode(item.mode),
        statusLabel: normalizeTryoutStatus(item.status),
      })),
      total: totalRows.length,
      page: input.page,
      limit: input.limit,
      totalPages: Math.ceil(totalRows.length / input.limit),
    };
  }),

  attemptDetail: adminProcedure
    .input(z.object({ attemptId: z.string(), page: z.number().int().min(1).default(1), limit: z.number().int().min(1).max(100).default(50) }))
    .query(async ({ ctx, input }) => {
      const [attempt] = await ctx.db
        .select({
          id: tryoutSessions.id,
          userId: users.id,
          studentName: users.name,
          studentEmail: users.email,
          title: tryoutSessions.title,
          mode: tryoutSessions.mode,
          startedAt: tryoutSessions.startedAt,
          completedAt: tryoutSessions.completedAt,
          totalQuestions: tryoutSessions.totalQuestions,
          answered: tryoutSessions.answered,
          correct: tryoutSessions.correct,
          skipped: tryoutSessions.skipped,
          scorePercent: tryoutSessions.scorePercent,
          timeSpentSeconds: tryoutSessions.timeSpentSeconds,
          status: tryoutSessions.status,
        })
        .from(tryoutSessions)
        .innerJoin(users, eq(tryoutSessions.userId, users.id))
        .where(eq(tryoutSessions.id, input.attemptId))
        .limit(1);

      if (!attempt) throw new TRPCError({ code: "NOT_FOUND", message: "Attempt tidak ditemukan" });

      const offset = (input.page - 1) * input.limit;
      const [answers, totalRows] = await Promise.all([
        ctx.db
          .select({
            orderIndex: sessionQuestions.orderIndex,
            questionId: questions.id,
            number: questions.number,
            year: questions.year,
            subjectName: questions.subjectName,
            promptHtml: questions.promptHtml,
            choices: questions.choices,
            correctChoiceId: questions.correctChoiceId,
            selectedChoiceId: userAnswers.chosenChoiceId,
            isCorrect: userAnswers.isCorrect,
            isSkipped: userAnswers.isSkipped,
            answeredAt: userAnswers.answeredAt,
            durationSeconds: userAnswers.timeSpentSeconds,
            explanationViewed: userAnswers.explanationViewed,
          })
          .from(sessionQuestions)
          .innerJoin(questions, eq(sessionQuestions.questionId, questions.id))
          .leftJoin(userAnswers, and(eq(userAnswers.sessionId, sessionQuestions.sessionId), eq(userAnswers.questionId, questions.id)))
          .where(eq(sessionQuestions.sessionId, input.attemptId))
          .orderBy(asc(sessionQuestions.orderIndex))
          .limit(input.limit)
          .offset(offset),
        ctx.db
          .select({ id: sessionQuestions.id })
          .from(sessionQuestions)
          .where(eq(sessionQuestions.sessionId, input.attemptId)),
      ]);

      return {
        attempt: {
          ...attempt,
          modeLabel: normalizeTryoutMode(attempt.mode),
          statusLabel: normalizeTryoutStatus(attempt.status),
        },
        answers: answers.map((answer) => ({
          ...answer,
          choices: normalizeQuestionChoices(answer.choices, {
            questionId: answer.questionId,
            warn: (message) => console.warn(`[kaigo choices] ${message}`),
          }),
        })),
        total: totalRows.length,
        page: input.page,
        limit: input.limit,
        totalPages: Math.ceil(totalRows.length / input.limit),
      };
    }),

  exportStudentsCsv: adminProcedure.input(listInput.omit({ page: true, limit: true }).extend({ limit: z.number().int().min(1).max(5000).default(5000) })).mutation(async ({ ctx, input }) => {
    const totalSubjects = await totalSubjectsAvailable(ctx.db);
    const sevenDaysAgoIso = new Date(Date.now() - 7 * 86_400_000).toISOString();
    const conditions = [eq(users.role, "user")];
    if (input.search) {
      conditions.push(sql`(${users.name} ilike ${`%${input.search}%`} or ${users.email} ilike ${`%${input.search}%`})`);
    }

    const sessionJoinConditions = [eq(users.id, tryoutSessions.userId)];
    if (input.year !== undefined) sessionJoinConditions.push(eq(tryoutSessions.examYear, input.year));
    if (input.subjectId !== undefined) sessionJoinConditions.push(eq(tryoutSessions.subjectId, input.subjectId));

    const having = [];
    if (input.activity === "has_practiced") having.push(sql`count(${userAnswers.id}) > 0`);
    if (input.activity === "not_started") having.push(sql`count(${userAnswers.id}) = 0`);
    if (input.activity === "active_7d") having.push(sql`max(${tryoutSessions.lastActivityAt}) >= ${sevenDaysAgoIso}::timestamp`);
    if (input.activity === "inactive_7d") having.push(sql`count(${userAnswers.id}) > 0 and max(${tryoutSessions.lastActivityAt}) < ${sevenDaysAgoIso}::timestamp`);
    if (input.activity === "low_accuracy") {
      having.push(sql`coalesce(100.0 * count(${userAnswers.id}) filter (where ${userAnswers.isCorrect} = true) / nullif(count(${userAnswers.id}) filter (where ${userAnswers.isSkipped} = false), 0), 0) < 60`);
    }

    const durationForUser = durationSqlForUser(input.year, input.subjectId);
    const rows = await ctx.db
      .select({
        name: users.name,
        email: users.email,
        lastActivityAt: sql<Date | null>`max(${tryoutSessions.lastActivityAt})`,
        totalAttempts: sql<number>`count(distinct ${tryoutSessions.id})::integer`,
        totalAnswered: sql<number>`count(${userAnswers.id}) filter (where ${userAnswers.isSkipped} = false)::integer`,
        correctAnswers: sql<number>`count(${userAnswers.id}) filter (where ${userAnswers.isCorrect} = true)::integer`,
        wrongAnswers: sql<number>`count(${userAnswers.id}) filter (where ${userAnswers.isCorrect} = false and ${userAnswers.isSkipped} = false)::integer`,
        completedPackages: sql<number>`count(distinct ${tryoutSessions.id}) filter (where ${tryoutSessions.status} = 'completed' and ${tryoutSessions.mode} = 'year')::integer`,
        totalDurationSeconds: sql<number>`${durationForUser}::integer`,
        incompleteAttempts: sql<number>`count(distinct ${tryoutSessions.id}) filter (where ${tryoutSessions.status} <> 'completed')::integer`,
        completedFullExams: sql<number>`count(distinct ${tryoutSessions.id}) filter (where ${tryoutSessions.status} = 'completed' and ${tryoutSessions.mode} = 'year')::integer`,
        totalSubjectsPracticed: sql<number>`count(distinct ${questions.subjectId})::integer`,
        weakSubjects: sql<number>`0::integer`,
      })
      .from(users)
      .leftJoin(tryoutSessions, and(...sessionJoinConditions))
      .leftJoin(userAnswers, eq(tryoutSessions.id, userAnswers.sessionId))
      .leftJoin(questions, eq(userAnswers.questionId, questions.id))
      .where(and(...conditions))
      .groupBy(users.id)
      .having(having.length > 0 ? and(...having) : undefined)
      .limit(input.limit);

    let items = rows.map((row) => enrichStudentStatus(row, totalSubjects));
    if (input.status && studentStatuses.includes(input.status as StudentLearningStatus)) {
      items = items.filter((item) => item.status === input.status);
    }

    const header = [
      "nama",
      "email",
      "terakhir_aktif",
      "jumlah_sesi",
      "jumlah_soal",
      "benar",
      "salah",
      "akurasi",
      "paket_selesai",
      "total_durasi",
      "status",
    ];

    const lines = items.map((item) =>
      [
        item.name,
        item.email,
        item.lastActivityAt ? new Date(item.lastActivityAt).toISOString() : "",
        item.totalAttempts,
        item.totalAnswered,
        item.correctAnswers,
        item.wrongAnswers,
        `${item.accuracy}%`,
        item.completedPackages,
        formatSeconds(item.totalDurationSeconds),
        item.status,
      ].map(sanitizeCsvCell).join(",")
    );

    return {
      filename: `kaigo-monitoring-siswa-${new Date().toISOString().slice(0, 10)}.csv`,
      content: `\uFEFF${[header.join(","), ...lines].join("\n")}`,
    };
  }),

  questionStats: adminProcedure.query(async ({ ctx }) => {
    const [summary, mostWrong, lowestSubjects] = await Promise.all([
      ctx.db.execute(sql`
        select
          count(distinct "user_answers"."question_id")::integer as "answered_questions",
          count("user_answers"."id")::integer as "total_answers",
          coalesce(round(100.0 * count("user_answers"."id") filter (where "user_answers"."is_correct" = true) / nullif(count("user_answers"."id"), 0)), 0)::integer as "correct_percentage",
          coalesce(round(100.0 * count("user_answers"."id") filter (where "user_answers"."is_correct" = false) / nullif(count("user_answers"."id"), 0)), 0)::integer as "wrong_percentage"
        from "user_answers"
      `),
      ctx.db.execute(sql`
        select
          "questions"."id" as "question_id",
          "questions"."number" as "number",
          "questions"."year" as "year",
          "questions"."subject_name" as "subject_name",
          count("user_answers"."id") filter (where "user_answers"."is_correct" = false)::integer as "wrong",
          count("user_answers"."id")::integer as "total"
        from "user_answers"
        inner join "questions" on "user_answers"."question_id" = "questions"."id"
        group by "questions"."id"
        order by count("user_answers"."id") filter (where "user_answers"."is_correct" = false) desc
        limit 10
      `),
      ctx.db.execute(sql`
        select
          "questions"."subject_id" as "subject_id",
          "questions"."subject_name" as "subject_name",
          coalesce(round(100.0 * count("user_answers"."id") filter (where "user_answers"."is_correct" = true) / nullif(count("user_answers"."id"), 0)), 0)::integer as "accuracy",
          count("user_answers"."id")::integer as "total"
        from "user_answers"
        inner join "questions" on "user_answers"."question_id" = "questions"."id"
        group by "questions"."subject_id", "questions"."subject_name"
        order by coalesce(100.0 * count("user_answers"."id") filter (where "user_answers"."is_correct" = true) / nullif(count("user_answers"."id"), 0), 0) asc
        limit 5
      `),
    ]);

    const summaryRows = rowsOf<{
      answered_questions: number;
      total_answers: number;
      correct_percentage: number;
      wrong_percentage: number;
    }>(summary);
    const mostWrongRows = rowsOf<{
      question_id: string;
      number: number;
      year: number;
      subject_name: string;
      wrong: number;
      total: number;
    }>(mostWrong).map((row) => ({
      questionId: row.question_id,
      number: row.number,
      year: row.year,
      subjectName: row.subject_name,
      wrong: row.wrong,
      total: row.total,
    }));
    const lowestSubjectRows = rowsOf<{
      subject_id: number;
      subject_name: string;
      accuracy: number;
      total: number;
    }>(lowestSubjects).map((row) => ({
      subjectId: row.subject_id,
      subjectName: row.subject_name,
      accuracy: row.accuracy,
      total: row.total,
    }));
    const firstSummary = summaryRows[0];

    return {
      summary: firstSummary
        ? {
            answeredQuestions: Number(firstSummary.answered_questions),
            totalAnswers: Number(firstSummary.total_answers),
            correctPercentage: Number(firstSummary.correct_percentage),
            wrongPercentage: Number(firstSummary.wrong_percentage),
          }
        : { answeredQuestions: 0, totalAnswers: 0, correctPercentage: 0, wrongPercentage: 0 },
      mostWrong: mostWrongRows,
      lowestSubjects: lowestSubjectRows,
    };
  }),
});
