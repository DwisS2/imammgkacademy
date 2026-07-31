import { TRPCError } from "@trpc/server";
import { sql } from "drizzle-orm";
import { z } from "zod";
import { adminProcedure, router } from "../trpc";
import {
  answerCounts,
  attemptModeLabel,
  attemptStatusLabel,
  durationBetween,
  jlptAccessStatus,
  resolveAdminJlptAttemptStatus,
  scoreOrNull,
  sectionLabel,
  type AdminJlptAttemptStatus,
} from "@/lib/jlpt/admin-monitoring";

const levelSchema = z.enum(["N1", "N2", "N3", "N4", "N5"]);
const statusSchema = z.enum(["active", "completed", "abandoned", "expired"]);
const activitySchema = z.enum(["all", "active", "inactive", "not_started", "needs_attention"]);
const sortDirectionSchema = z.enum(["asc", "desc"]);

const scopeInput = z.object({
  level: levelSchema.optional(),
  examId: z.string().trim().min(1).max(200).optional(),
  status: statusSchema.optional(),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
});

const studentListInput = scopeInput.extend({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(120).optional(),
  activity: activitySchema.default("all"),
  sortBy: z.enum(["name", "lastActivityAt", "totalAttempts", "completedAttempts", "averageScore", "bestScore"]).default("lastActivityAt"),
  sortDir: sortDirectionSchema.default("desc"),
});

const attemptListInput = scopeInput.extend({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  search: z.string().trim().max(120).optional(),
  completion: z.enum(["all", "completed", "unfinished"]).default("all"),
  sortBy: z.enum(["newest", "oldest", "score_high", "score_low"]).default("newest"),
});

const summaryInput = scopeInput.extend({
  accessScope: z.enum(["entitled", "all"]).default("entitled"),
});

type DbResult<T> = T[] | { rows?: T[] };

function rowsOf<T>(result: DbResult<T> | unknown): T[] {
  if (Array.isArray(result)) return result as T[];
  const rows = (result as { rows?: T[] } | null)?.rows;
  return Array.isArray(rows) ? rows : [];
}

function numberOf(value: unknown) {
  if (typeof value === "number") return value;
  if (typeof value === "bigint" || typeof value === "string") return Number(value);
  return 0;
}

function statusCondition(status?: AdminJlptAttemptStatus) {
  if (status === "expired") {
    return sql`and a.status = 'active' and a.mode = 'practice' and a.last_activity_at <= now() - interval '30 days'`;
  }
  if (status === "active") {
    return sql`and a.status = 'active' and not (a.mode = 'practice' and a.last_activity_at <= now() - interval '30 days')`;
  }
  return status ? sql`and a.status = ${status}` : sql``;
}

function attemptScopeCondition(input: z.infer<typeof scopeInput>) {
  const level = input.level ? sql`and e.level = ${input.level}` : sql``;
  const exam = input.examId ? sql`and a.exam_id = ${input.examId}` : sql``;
  const status = statusCondition(input.status);
  const from = input.dateFrom ? sql`and a.started_at >= ${input.dateFrom.toISOString()}::timestamp` : sql``;
  const to = input.dateTo ? sql`and a.started_at < ${new Date(input.dateTo.getTime() + 86_400_000).toISOString()}::timestamp` : sql``;
  return sql`${level} ${exam} ${status} ${from} ${to}`;
}

function attemptMediaUrl(input: {
  value: string;
  sourceQuestionId: string | null;
  kind: "image" | "audio";
  index: number;
  attemptId: string;
  attemptQuestionId: string;
}) {
  if (input.value.startsWith("r2://")) {
    if (!input.sourceQuestionId) return "";
    return `/api/jlpt-exam/media/${input.sourceQuestionId}/${input.kind}/${input.index}?attemptId=${encodeURIComponent(input.attemptId)}&attemptQuestionId=${encodeURIComponent(input.attemptQuestionId)}`;
  }
  if (!input.value.startsWith("/api/jlpt-exam/media/")) return input.value;
  const url = input.value;
  const separator = url.includes("?") ? "&" : "?";
  return `${url}${separator}attemptId=${encodeURIComponent(input.attemptId)}&attemptQuestionId=${encodeURIComponent(input.attemptQuestionId)}`;
}

export const adminJlptMonitoringRouter = router({
  filters: adminProcedure.query(async ({ ctx }) => {
    const result = await ctx.db.execute(sql`
      select id, title, level
      from jlpt_mock_exams
      order by level asc, order_index asc, title asc
    `);
    return rowsOf<{ id: string; title: string; level: string }>(result);
  }),

  summary: adminProcedure.input(summaryInput).query(async ({ ctx, input }) => {
    const scope = attemptScopeCondition(input);
    const activityFrom = input.dateFrom ?? new Date(Date.now() - 30 * 86_400_000);
    const activityFromIso = activityFrom.toISOString();
    const accessJoin = input.accessScope === "entitled"
      ? sql`inner join access_students access_user on access_user.id = a.user_id`
      : sql``;
    const result = await ctx.db.execute(sql`
      with access_students as (
        select id
        from users
        where role = 'user'
          and allowed_menus @> '["practice-test"]'::jsonb
      ),
      scoped_attempts as (
        select a.*
        from jlpt_mock_exam_attempts a
        inner join jlpt_mock_exams e on e.id = a.exam_id
        ${accessJoin}
        where true ${scope}
      )
      select
        (select count(*) from access_students)::integer as total_students,
        count(*)::integer as total_attempts,
        count(*) filter (where sa.status = 'completed')::integer as completed_attempts,
        count(*) filter (where sa.status = 'abandoned')::integer as abandoned_attempts,
        count(distinct sa.user_id) filter (where sa.last_activity_at >= ${activityFromIso}::timestamp)::integer as active_students,
        count(distinct sa.user_id) filter (
          where sa.status = 'active'
            and not (sa.mode = 'practice' and sa.last_activity_at <= now() - interval '30 days')
        )::integer as students_in_progress,
        count(distinct sa.user_id) filter (where sa.status = 'completed')::integer as completed_students,
        count(*) filter (where sa.status <> 'completed')::integer as unfinished_attempts,
        count(*) filter (
          where sa.status = 'active'
            and sa.mode = 'practice'
            and sa.last_activity_at <= now() - interval '30 days'
        )::integer as expired_attempts,
        round(avg(sa.score_percent) filter (where sa.status = 'completed'), 1) as average_score
      from scoped_attempts sa
    `);
    const row = rowsOf<Record<string, unknown>>(result)[0] ?? {};
    return {
      totalStudents: numberOf(row.total_students),
      totalAttempts: numberOf(row.total_attempts),
      completedAttempts: numberOf(row.completed_attempts),
      abandonedAttempts: numberOf(row.abandoned_attempts),
      activeStudents: numberOf(row.active_students),
      studentsInProgress: numberOf(row.students_in_progress),
      completedStudents: numberOf(row.completed_students),
      unfinishedAttempts: numberOf(row.unfinished_attempts),
      expiredAttempts: numberOf(row.expired_attempts),
      averageScore: row.average_score === null || row.average_score === undefined ? null : numberOf(row.average_score),
      activityFrom,
    };
  }),

  listStudents: adminProcedure.input(studentListInput).query(async ({ ctx, input }) => {
    const scope = attemptScopeCondition(input);
    const offset = (input.page - 1) * input.limit;
    const activityFrom = input.dateFrom ?? new Date(Date.now() - 30 * 86_400_000);
    const activityFromIso = activityFrom.toISOString();
    const search = input.search ? sql`and (u.name ilike ${`%${input.search}%`} or u.email ilike ${`%${input.search}%`})` : sql``;
    const requireAttempt = Boolean(input.level || input.examId || input.status || input.dateFrom || input.dateTo);
    const scopedOnly = requireAttempt ? sql`and coalesce(s.total_attempts, 0) > 0` : sql``;
    const activity = input.activity === "active"
      ? sql`and s.last_activity_at >= ${activityFromIso}::timestamp`
      : input.activity === "inactive"
        ? sql`and coalesce(s.total_attempts, 0) > 0 and (s.last_activity_at is null or s.last_activity_at < ${activityFromIso}::timestamp)`
        : input.activity === "not_started"
          ? sql`and coalesce(s.total_attempts, 0) = 0`
          : input.activity === "needs_attention"
            ? sql`and (coalesce(s.unfinished_attempts, 0) > 0 or (s.average_score is not null and s.average_score < 60))`
            : sql``;
    const sortColumns = {
      name: sql`u.name`,
      lastActivityAt: sql`u.last_activity_at`,
      totalAttempts: sql`u.total_attempts`,
      completedAttempts: sql`u.completed_attempts`,
      averageScore: sql`u.average_score`,
      bestScore: sql`u.best_score`,
    };
    const orderColumn = sortColumns[input.sortBy];
    const orderDirection = input.sortDir === "asc" ? sql`asc` : sql`desc`;

    const result = await ctx.db.execute(sql`
      with filtered_attempts as (
        select a.*, e.title as exam_title, e.level
        from jlpt_mock_exam_attempts a
        inner join jlpt_mock_exams e on e.id = a.exam_id
        where true ${scope}
      ),
      student_stats as (
        select
          fa.user_id,
          count(*)::integer as total_attempts,
          count(*) filter (where fa.status = 'completed')::integer as completed_attempts,
          count(*) filter (where fa.status <> 'completed')::integer as unfinished_attempts,
          max(fa.last_activity_at) as last_activity_at,
          round(avg(fa.score_percent) filter (where fa.status = 'completed'), 1) as average_score,
          max(fa.score_percent) filter (where fa.status = 'completed')::integer as best_score,
          (array_agg(fa.exam_title order by fa.last_activity_at desc))[1] as latest_exam,
          (array_agg(fa.level order by fa.last_activity_at desc))[1] as latest_level
        from filtered_attempts fa
        group by fa.user_id
      ),
      matching as (
        select
          u.id,
          u.name,
          u.email,
          u.allowed_menus,
          u.access_expiration_date,
          u.created_at,
          s.total_attempts,
          s.completed_attempts,
          s.unfinished_attempts,
          s.last_activity_at,
          s.average_score,
          s.best_score,
          s.latest_exam,
          s.latest_level,
          count(*) over()::integer as full_count
        from users u
        left join student_stats s on s.user_id = u.id
        where u.role = 'user'
          and u.allowed_menus @> '["practice-test"]'::jsonb
          ${search} ${scopedOnly} ${activity}
      )
      select *
      from matching u
      order by ${orderColumn} ${orderDirection} nulls last, u.name asc, u.id asc
      limit ${input.limit} offset ${offset}
    `);
    const rows = rowsOf<Record<string, unknown>>(result);
    const items = rows.map((row) => ({
      id: String(row.id),
      name: row.name ? String(row.name) : null,
      email: String(row.email),
      accessStatus: jlptAccessStatus({
        allowedMenus: (row.allowed_menus as string[]) ?? [],
        accessExpirationDate: row.access_expiration_date as Date | null,
      }),
      accessExpirationDate: row.access_expiration_date as Date | null,
      createdAt: row.created_at as Date,
      totalAttempts: numberOf(row.total_attempts),
      completedAttempts: numberOf(row.completed_attempts),
      unfinishedAttempts: numberOf(row.unfinished_attempts),
      lastActivityAt: (row.last_activity_at as Date | null) ?? null,
      averageScore: row.average_score === null || row.average_score === undefined ? null : numberOf(row.average_score),
      bestScore: row.best_score === null || row.best_score === undefined ? null : numberOf(row.best_score),
      latestExam: row.latest_exam ? String(row.latest_exam) : null,
      latestLevel: row.latest_level ? String(row.latest_level) : null,
    }));
    const total = numberOf(rows[0]?.full_count);
    return { items, total, page: input.page, limit: input.limit, totalPages: Math.ceil(total / input.limit) };
  }),

  studentDetail: adminProcedure.input(z.object({ userId: z.string().uuid() })).query(async ({ ctx, input }) => {
    const [studentResult, summaryResult, performanceResult, attemptsResult] = await Promise.all([
      ctx.db.execute(sql`
        select id, name, email, phone, allowed_menus, access_expiration_date, created_at
        from users
        where id = ${input.userId}
          and role = 'user'
          and allowed_menus @> '["practice-test"]'::jsonb
        limit 1
      `),
      ctx.db.execute(sql`
        select
          count(*)::integer as total_attempts,
          count(*) filter (where status = 'completed')::integer as completed_attempts,
          count(*) filter (where status <> 'completed')::integer as unfinished_attempts,
          max(last_activity_at) as last_activity_at,
          round(avg(score_percent) filter (where status = 'completed'), 1) as average_score,
          max(score_percent) filter (where status = 'completed')::integer as best_score,
          coalesce(sum(answered), 0)::integer as answered,
          coalesce(sum(correct), 0)::integer as correct,
          coalesce(sum(extract(epoch from (coalesce(completed_at, last_activity_at) - started_at))), 0)::integer as duration_seconds
        from jlpt_mock_exam_attempts
        where user_id = ${input.userId}
      `),
      ctx.db.execute(sql`
        select
          e.level,
          e.id as exam_id,
          e.title,
          count(a.id)::integer as attempts,
          count(a.id) filter (where a.status = 'completed')::integer as completed,
          round(avg(a.score_percent) filter (where a.status = 'completed'), 1) as average_score,
          max(a.score_percent) filter (where a.status = 'completed')::integer as best_score
        from jlpt_mock_exam_attempts a
        inner join jlpt_mock_exams e on e.id = a.exam_id
        where a.user_id = ${input.userId}
        group by e.level, e.id, e.title
        order by e.level asc, e.title asc
      `),
      ctx.db.execute(sql`
        select
          a.id, a.mode, a.status, a.total_questions, a.answered, a.correct, a.score_percent,
          a.started_at, a.last_activity_at, a.completed_at, a.abandoned_at,
          e.id as exam_id, e.title, e.level
        from jlpt_mock_exam_attempts a
        inner join jlpt_mock_exams e on e.id = a.exam_id
        where a.user_id = ${input.userId}
        order by a.started_at desc
        limit 20
      `),
    ]);
    const studentRow = rowsOf<Record<string, unknown>>(studentResult)[0];
    if (!studentRow) throw new TRPCError({ code: "NOT_FOUND", message: "Siswa JLPT tidak ditemukan" });
    const summaryRow = rowsOf<Record<string, unknown>>(summaryResult)[0] ?? {};
    const attempts = rowsOf<Record<string, unknown>>(attemptsResult).map((row) => {
      const status = resolveAdminJlptAttemptStatus({
        status: row.status as "active" | "completed" | "abandoned",
        mode: row.mode as "exam" | "practice",
        lastActivityAt: row.last_activity_at as Date,
      });
      const counts = answerCounts({
        totalQuestions: numberOf(row.total_questions),
        answered: numberOf(row.answered),
        correct: numberOf(row.correct),
      });
      return {
        id: String(row.id),
        examId: String(row.exam_id),
        examTitle: String(row.title),
        level: String(row.level),
        mode: row.mode as "exam" | "practice",
        modeLabel: attemptModeLabel(row.mode as "exam" | "practice"),
        status,
        statusLabel: attemptStatusLabel(status),
        ...counts,
        totalQuestions: numberOf(row.total_questions),
        score: scoreOrNull(status, numberOf(row.score_percent)),
        startedAt: row.started_at as Date,
        lastActivityAt: row.last_activity_at as Date,
        completedAt: (row.completed_at as Date | null) ?? null,
        durationSeconds: durationBetween(row.started_at as Date, row.completed_at as Date | null, row.last_activity_at as Date),
      };
    });
    return {
      student: {
        id: String(studentRow.id),
        name: studentRow.name ? String(studentRow.name) : null,
        email: String(studentRow.email),
        phone: studentRow.phone ? String(studentRow.phone) : null,
        createdAt: studentRow.created_at as Date,
        accessExpirationDate: (studentRow.access_expiration_date as Date | null) ?? null,
        accessStatus: jlptAccessStatus({
          allowedMenus: (studentRow.allowed_menus as string[]) ?? [],
          accessExpirationDate: studentRow.access_expiration_date as Date | null,
        }),
      },
      summary: {
        totalAttempts: numberOf(summaryRow.total_attempts),
        completedAttempts: numberOf(summaryRow.completed_attempts),
        unfinishedAttempts: numberOf(summaryRow.unfinished_attempts),
        lastActivityAt: (summaryRow.last_activity_at as Date | null) ?? null,
        averageScore: summaryRow.average_score === null || summaryRow.average_score === undefined ? null : numberOf(summaryRow.average_score),
        bestScore: summaryRow.best_score === null || summaryRow.best_score === undefined ? null : numberOf(summaryRow.best_score),
        answered: numberOf(summaryRow.answered),
        correct: numberOf(summaryRow.correct),
        durationSeconds: numberOf(summaryRow.duration_seconds),
      },
      performance: rowsOf<Record<string, unknown>>(performanceResult).map((row) => ({
        level: String(row.level),
        examId: String(row.exam_id),
        examTitle: String(row.title),
        attempts: numberOf(row.attempts),
        completed: numberOf(row.completed),
        averageScore: row.average_score === null || row.average_score === undefined ? null : numberOf(row.average_score),
        bestScore: row.best_score === null || row.best_score === undefined ? null : numberOf(row.best_score),
      })),
      attempts,
    };
  }),

  listAttempts: adminProcedure.input(attemptListInput).query(async ({ ctx, input }) => {
    const scope = attemptScopeCondition(input);
    const offset = (input.page - 1) * input.limit;
    const search = input.search ? sql`and (u.name ilike ${`%${input.search}%`} or u.email ilike ${`%${input.search}%`})` : sql``;
    const completion = input.completion === "completed"
      ? sql`and a.status = 'completed'`
      : input.completion === "unfinished"
        ? sql`and a.status <> 'completed'`
        : sql``;
    const order = input.sortBy === "oldest"
      ? sql`a.started_at asc`
      : input.sortBy === "score_high"
        ? sql`case when a.status = 'completed' then a.score_percent end desc nulls last, a.started_at desc`
        : input.sortBy === "score_low"
          ? sql`case when a.status = 'completed' then a.score_percent end asc nulls last, a.started_at desc`
          : sql`a.started_at desc`;
    const result = await ctx.db.execute(sql`
      select
        a.id, a.mode, a.status, a.total_questions, a.answered, a.correct, a.score_percent,
        a.started_at, a.last_activity_at, a.completed_at, a.abandoned_at,
        e.id as exam_id, e.title, e.level,
        u.id as user_id, u.name as student_name, u.email as student_email,
        count(*) over()::integer as full_count
      from jlpt_mock_exam_attempts a
      inner join jlpt_mock_exams e on e.id = a.exam_id
      inner join users u on u.id = a.user_id
      where true ${scope} ${search} ${completion}
      order by ${order}, a.id asc
      limit ${input.limit} offset ${offset}
    `);
    const rows = rowsOf<Record<string, unknown>>(result);
    const items = rows.map((row) => {
      const status = resolveAdminJlptAttemptStatus({
        status: row.status as "active" | "completed" | "abandoned",
        mode: row.mode as "exam" | "practice",
        lastActivityAt: row.last_activity_at as Date,
      });
      const counts = answerCounts({
        totalQuestions: numberOf(row.total_questions),
        answered: numberOf(row.answered),
        correct: numberOf(row.correct),
      });
      return {
        id: String(row.id),
        student: { id: String(row.user_id), name: row.student_name ? String(row.student_name) : null, email: String(row.student_email) },
        exam: { id: String(row.exam_id), title: String(row.title), level: String(row.level) },
        mode: row.mode as "exam" | "practice",
        modeLabel: attemptModeLabel(row.mode as "exam" | "practice"),
        status,
        statusLabel: attemptStatusLabel(status),
        totalQuestions: numberOf(row.total_questions),
        ...counts,
        score: scoreOrNull(status, numberOf(row.score_percent)),
        startedAt: row.started_at as Date,
        completedAt: (row.completed_at as Date | null) ?? null,
        lastActivityAt: row.last_activity_at as Date,
        durationSeconds: durationBetween(row.started_at as Date, row.completed_at as Date | null, row.last_activity_at as Date),
      };
    });
    const total = numberOf(rows[0]?.full_count);
    return { items, total, page: input.page, limit: input.limit, totalPages: Math.ceil(total / input.limit) };
  }),

  attemptDetail: adminProcedure.input(z.object({
    attemptId: z.string().uuid(),
    page: z.number().int().min(1).default(1),
    limit: z.number().int().min(1).max(100).default(20),
    section: z.string().trim().max(80).optional(),
    answerStatus: z.enum(["correct", "wrong", "blank"]).optional(),
    search: z.string().trim().max(80).optional(),
  })).query(async ({ ctx, input }) => {
    const questionOffset = (input.page - 1) * input.limit;
    const sectionFilter = input.section ? sql`and q.section_code = ${input.section}` : sql``;
    const answerStatusFilter = input.answerStatus === "correct"
      ? sql`and ans.chosen_answer is not null and ans.is_correct = true`
      : input.answerStatus === "wrong"
        ? sql`and ans.chosen_answer is not null and ans.is_correct = false`
        : input.answerStatus === "blank"
          ? sql`and ans.chosen_answer is null`
          : sql``;
    const questionSearch = input.search
      ? sql`and (q.question_text ilike ${`%${input.search}%`} or cast(q.question_number as text) = ${input.search})`
      : sql``;
    const [headerResult, sectionResult, questionsResult] = await Promise.all([
      ctx.db.execute(sql`
        select
          a.*, e.title, e.level,
          u.id as user_id, u.name as student_name, u.email as student_email
        from jlpt_mock_exam_attempts a
        inner join jlpt_mock_exams e on e.id = a.exam_id
        inner join users u on u.id = a.user_id
        where a.id = ${input.attemptId}
        limit 1
      `),
      ctx.db.execute(sql`
        select
          q.section_code, min(q.section_name) as section_name,
          count(*)::integer as total,
          count(ans.id)::integer as answered,
          count(ans.id) filter (where ans.is_correct = true)::integer as correct
        from jlpt_mock_exam_attempt_questions q
        left join jlpt_mock_exam_answers ans
          on ans.attempt_question_id = q.id and ans.attempt_id = q.attempt_id
        where q.attempt_id = ${input.attemptId}
        group by q.section_code
        order by min(q.order_index)
      `),
      ctx.db.execute(sql`
        select
          q.id, q.source_question_id, q.section_code, q.section_name, q.subsection_name,
          q.question_number, q.order_index, q.question_text, q.question_html, q.options,
          q.options_html, q.correct_answer, q.explanation, q.passage_html, q.image_urls, q.audio_url,
          ans.chosen_answer, ans.is_correct, ans.time_spent_seconds, ans.answered_at,
          count(*) over()::integer as full_count
        from jlpt_mock_exam_attempt_questions q
        left join jlpt_mock_exam_answers ans
          on ans.attempt_question_id = q.id and ans.attempt_id = q.attempt_id
        where q.attempt_id = ${input.attemptId}
          ${sectionFilter} ${answerStatusFilter} ${questionSearch}
        order by q.order_index
        limit ${input.limit} offset ${questionOffset}
      `),
    ]);
    const header = rowsOf<Record<string, unknown>>(headerResult)[0];
    if (!header) throw new TRPCError({ code: "NOT_FOUND", message: "Attempt JLPT tidak ditemukan" });
    const status = resolveAdminJlptAttemptStatus({
      status: header.status as "active" | "completed" | "abandoned",
      mode: header.mode as "exam" | "practice",
      lastActivityAt: header.last_activity_at as Date,
    });
    const counts = answerCounts({
      totalQuestions: numberOf(header.total_questions),
      answered: numberOf(header.answered),
      correct: numberOf(header.correct),
    });
    return {
      attempt: {
        id: String(header.id),
        student: { id: String(header.user_id), name: header.student_name ? String(header.student_name) : null, email: String(header.student_email) },
        exam: { id: String(header.exam_id), title: String(header.title), level: String(header.level) },
        mode: header.mode as "exam" | "practice",
        modeLabel: attemptModeLabel(header.mode as "exam" | "practice"),
        status,
        statusLabel: attemptStatusLabel(status),
        currentSection: header.current_section ? String(header.current_section) : null,
        totalQuestions: numberOf(header.total_questions),
        ...counts,
        score: scoreOrNull(status, numberOf(header.score_percent)),
        startedAt: header.started_at as Date,
        lastActivityAt: header.last_activity_at as Date,
        completedAt: (header.completed_at as Date | null) ?? null,
        durationSeconds: durationBetween(header.started_at as Date, header.completed_at as Date | null, header.last_activity_at as Date),
      },
      sections: rowsOf<Record<string, unknown>>(sectionResult).map((row) => {
        const sectionCounts = answerCounts({
          totalQuestions: numberOf(row.total),
          answered: numberOf(row.answered),
          correct: numberOf(row.correct),
        });
        return {
          code: String(row.section_code),
          label: sectionLabel(String(row.section_code), row.section_name ? String(row.section_name) : null),
          totalQuestions: numberOf(row.total),
          ...sectionCounts,
          accuracy: sectionCounts.answered ? Math.round((sectionCounts.correct / sectionCounts.answered) * 1000) / 10 : null,
        };
      }),
      questions: rowsOf<Record<string, unknown>>(questionsResult).map((row) => {
        const sourceQuestionId = row.source_question_id ? String(row.source_question_id) : null;
        const imageUrls = ((row.image_urls as string[] | null) ?? []).map((value, index) =>
          attemptMediaUrl({
            value,
            sourceQuestionId,
            kind: "image",
            index,
            attemptId: input.attemptId,
            attemptQuestionId: String(row.id),
          }),
        ).filter(Boolean);
        const audioUrl = row.audio_url
          ? attemptMediaUrl({
              value: String(row.audio_url),
              sourceQuestionId,
              kind: "audio",
              index: 0,
              attemptId: input.attemptId,
              attemptQuestionId: String(row.id),
            }) || null
          : null;
        const chosenAnswer = row.chosen_answer ? String(row.chosen_answer) : null;
        return {
          id: String(row.id),
          sourceQuestionId,
          sectionCode: String(row.section_code),
          sectionName: sectionLabel(String(row.section_code), row.section_name ? String(row.section_name) : null),
          subsectionName: row.subsection_name ? String(row.subsection_name) : null,
          questionNumber: row.question_number === null ? null : numberOf(row.question_number),
          orderIndex: numberOf(row.order_index),
          questionText: String(row.question_text),
          questionHtml: row.question_html ? String(row.question_html) : null,
          options: (row.options as string[]) ?? [],
          optionsHtml: (row.options_html as string[] | null) ?? null,
          correctAnswer: String(row.correct_answer),
          chosenAnswer,
          answerStatus: !chosenAnswer ? "blank" as const : row.is_correct ? "correct" as const : "wrong" as const,
          explanation: row.explanation ? String(row.explanation) : null,
          passageHtml: row.passage_html ? String(row.passage_html) : null,
          imageUrls,
          audioUrl,
          timeSpentSeconds: numberOf(row.time_spent_seconds),
          answeredAt: (row.answered_at as Date | null) ?? null,
        };
      }),
      questionPagination: {
        page: input.page,
        limit: input.limit,
        total: numberOf(rowsOf<Record<string, unknown>>(questionsResult)[0]?.full_count),
        totalPages: Math.ceil(numberOf(rowsOf<Record<string, unknown>>(questionsResult)[0]?.full_count) / input.limit),
      },
    };
  }),
});
