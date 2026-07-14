import { router, adminProcedure } from "../trpc";
import { mogiExams } from "@/db/schema/mogi_exams";
import { mogiSections } from "@/db/schema/mogi_sections";
import { mogiQuestions, type MogiOption, type MogiExplanation } from "@/db/schema/mogi_questions";
import { mogiSessions } from "@/db/schema/mogi_sessions";
import { mogiUserAnswers } from "@/db/schema/mogi_user_answers";
import { users } from "@/db/schema/users";
import { eq, and, ne, asc, desc, count, sql, inArray } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import sanitizeHtml from "sanitize-html";
import { sanitizeCsvCell } from "@/lib/kaigofukushi/csv";
import {
  formatMogiDuration,
  resolveMogiActivityStatus,
  resolveMogiPerformanceStatus,
} from "@/lib/mogi/monitoring";

const MogiOptionSchema = z.object({
  no: z.number(),
  text_ja: z.string(),
  verdict: z.string(),
  explanation_ja: z.string(),
  explanation_id: z.string(),
});

const MogiExplanationSchema = z.object({
  inti_soal: z.string().default(""),
  keyword_kokushi: z.array(z.string()).default([]),
  jebakan_soal: z.string().default(""),
  cara_cepat: z.string().default(""),
  penjelasan_ja: z.string().default(""),
  penjelasan_id: z.string().default(""),
  materi_inti: z.string().default(""),
  hafalan_10detik: z.string().default(""),
});

const MogiExplanationUpdateSchema = z.object({
  inti_soal: z.string().optional(),
  keyword_kokushi: z.array(z.string()).optional(),
  jebakan_soal: z.string().optional(),
  cara_cepat: z.string().optional(),
  penjelasan_ja: z.string().optional(),
  penjelasan_id: z.string().optional(),
  materi_inti: z.string().optional(),
  hafalan_10detik: z.string().optional(),
});

const monitorStudentInput = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  search: z.string().optional(),
  activity: z.enum(["all", "has_practiced", "not_started", "in_progress", "completed", "active_7d", "inactive_7d", "low_accuracy"]).default("all"),
  examId: z.string().optional(),
  status: z.string().optional(),
  sortBy: z.enum(["name", "lastActivityAt", "totalSessions", "completedSessions", "accuracy", "bestScore", "totalDurationSeconds"]).default("lastActivityAt"),
  sortDir: z.enum(["asc", "desc"]).default("desc"),
});

const attemptsInput = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  search: z.string().optional(),
  userId: z.string().uuid().optional(),
  examId: z.string().optional(),
  status: z.string().optional(),
  minScore: z.number().int().min(0).max(100).optional(),
  maxScore: z.number().int().min(0).max(100).optional(),
});

const examManagementInput = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  search: z.string().optional(),
  status: z.enum(["all", "active", "inactive", "archived"]).default("all"),
  year: z.string().optional(),
  sortBy: z.enum(["createdAt", "updatedAt", "round", "questionCount", "sessionCount", "avgScore"]).default("createdAt"),
  sortDir: z.enum(["asc", "desc"]).default("desc"),
});

const examParticipantsInput = z.object({
  examId: z.string().min(1),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  search: z.string().optional(),
  activity: z.enum(["all", "not_started", "in_progress", "completed", "active_7d", "inactive_7d", "low_score"]).default("all"),
  minScore: z.number().int().min(0).max(100).optional(),
  maxScore: z.number().int().min(0).max(100).optional(),
  sortBy: z.enum(["name", "lastActivityAt", "attemptCount", "scorePercent", "answered", "durationSeconds"]).default("lastActivityAt"),
  sortDir: z.enum(["asc", "desc"]).default("desc"),
});

const questionBankInput = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  search: z.string().optional(),
  examId: z.string().optional(),
  sectionId: z.string().optional(),
  status: z.enum(["active", "archived", "all"]).default("active"),
  explanation: z.enum(["all", "with", "without"]).default("all"),
  usage: z.enum(["all", "used", "unused"]).default("all"),
  sortBy: z.enum(["number", "updatedAt", "usage", "exam", "section"]).default("number"),
  sortDir: z.enum(["asc", "desc"]).default("asc"),
});

const createQuestionInput = z.object({
  examId: z.string().min(1),
  sectionId: z.string().min(1),
  number: z.number().int().min(1),
  part: z.number().int().min(1).default(1),
  theme: z.string().default(""),
  caseStudy: z.string().nullable().default(null),
  questionJa: z.string().min(1),
  questionTranslationId: z.string().default(""),
  options: z.array(MogiOptionSchema).min(2),
  answer: z.number().min(1).max(5),
  explanation: MogiExplanationSchema,
});

function sanitizeMogiRichHtml(value: string | null | undefined) {
  return sanitizeHtml(value ?? "", {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img", "ruby", "rt", "table", "thead", "tbody", "tr", "th", "td"]),
    allowedAttributes: {
      ...sanitizeHtml.defaults.allowedAttributes,
      a: ["href", "name", "target", "rel"],
      img: ["src", "alt", "title", "width", "height"],
      "*": ["class", "style"],
    },
    allowedSchemes: ["http", "https", "mailto", "data"],
  });
}

function sanitizeMogiPlainText(value: string | null | undefined) {
  return sanitizeHtml(value ?? "", { allowedTags: [], allowedAttributes: {} }).trim();
}

function sanitizeMogiOptions(options: MogiOption[]) {
  return options.map((option) => ({
    ...option,
    text_ja: sanitizeMogiPlainText(option.text_ja),
    verdict: sanitizeMogiPlainText(option.verdict),
    explanation_ja: sanitizeMogiRichHtml(option.explanation_ja),
    explanation_id: sanitizeMogiRichHtml(option.explanation_id),
  }));
}

function normalizeMogiExplanation(explanation: Partial<MogiExplanation> | null | undefined): MogiExplanation {
  return {
    inti_soal: explanation?.inti_soal ?? "",
    keyword_kokushi: Array.isArray(explanation?.keyword_kokushi) ? explanation.keyword_kokushi : [],
    jebakan_soal: explanation?.jebakan_soal ?? "",
    cara_cepat: explanation?.cara_cepat ?? "",
    penjelasan_ja: explanation?.penjelasan_ja ?? "",
    penjelasan_id: explanation?.penjelasan_id ?? "",
    materi_inti: explanation?.materi_inti ?? "",
    hafalan_10detik: explanation?.hafalan_10detik ?? "",
  };
}

function sanitizeMogiExplanation(explanation: Partial<MogiExplanation> | null | undefined) {
  const normalized = normalizeMogiExplanation(explanation);
  return {
    inti_soal: sanitizeMogiRichHtml(normalized.inti_soal),
    keyword_kokushi: normalized.keyword_kokushi.map(sanitizeMogiPlainText).filter(Boolean),
    jebakan_soal: sanitizeMogiRichHtml(normalized.jebakan_soal),
    cara_cepat: sanitizeMogiRichHtml(normalized.cara_cepat),
    penjelasan_ja: sanitizeMogiRichHtml(normalized.penjelasan_ja),
    penjelasan_id: sanitizeMogiRichHtml(normalized.penjelasan_id),
    materi_inti: sanitizeMogiRichHtml(normalized.materi_inti),
    hafalan_10detik: sanitizeMogiRichHtml(normalized.hafalan_10detik),
  };
}

type MogiStudentAggregate = {
  id: string;
  name: string | null;
  email: string;
  createdAt: Date;
  lastActivityAt: Date | null;
  totalSessions: number;
  inProgressSessions: number;
  completedSessions: number;
  abandonedSessions: number;
  totalAnswered: number;
  correctAnswers: number;
  wrongAnswers: number;
  skippedAnswers: number;
  bestScore: number;
  lastScore: number;
  totalDurationSeconds: number;
};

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

function enrichMogiStudent(row: MogiStudentAggregate) {
  const totalAnswered = toNumber(row.totalAnswered);
  const correctAnswers = toNumber(row.correctAnswers);
  const accuracy = totalAnswered > 0 ? Math.round((correctAnswers / totalAnswered) * 100) : 0;
  const input = {
    totalSessions: toNumber(row.totalSessions),
    inProgressSessions: toNumber(row.inProgressSessions),
    completedSessions: toNumber(row.completedSessions),
    abandonedSessions: toNumber(row.abandonedSessions),
    totalAnswered,
    accuracy,
    bestScore: toNumber(row.bestScore),
    lastScore: toNumber(row.lastScore),
    lastActivityAt: row.lastActivityAt,
  };

  return {
    ...row,
    totalSessions: input.totalSessions,
    inProgressSessions: input.inProgressSessions,
    completedSessions: input.completedSessions,
    abandonedSessions: input.abandonedSessions,
    totalAnswered,
    correctAnswers,
    wrongAnswers: toNumber(row.wrongAnswers),
    skippedAnswers: toNumber(row.skippedAnswers),
    bestScore: input.bestScore,
    lastScore: input.lastScore,
    totalDurationSeconds: toNumber(row.totalDurationSeconds),
    accuracy,
    activityStatus: resolveMogiActivityStatus(input),
    performanceStatus: resolveMogiPerformanceStatus(input),
  };
}

type MogiDashboardSummaryRow = {
  total_exams?: unknown;
  active_exams?: unknown;
  total_questions?: unknown;
  practiced_students?: unknown;
  active_7d?: unknown;
  not_started_students?: unknown;
  total_sessions?: unknown;
  total_answers?: unknown;
  avg_score?: unknown;
  avg_duration?: unknown;
};

type CountRow = { total?: unknown };

type MogiExamParticipantRow = {
  id: string;
  name: string | null;
  email: string;
  createdAt: Date;
  lastActivityAt: Date | null;
  totalSessions: number;
  inProgressSessions: number;
  completedSessions: number;
  abandonedSessions: number;
  totalAnswered: number;
  correctAnswers: number;
  wrongAnswers: number;
  skippedAnswers: number;
  bestScore: number;
  lastScore: number;
  totalDurationSeconds: number;
  latestAttemptId: string | null;
  latestStatus: string;
  latestAnswered: number;
  latestTotalQuestions: number;
  latestCorrect: number;
  latestSkipped: number;
  latestScore: number;
};

function buildExamParticipantsQuery(input: z.infer<typeof examParticipantsInput>, includeLimit: boolean) {
  const offset = (input.page - 1) * input.limit;
  const sevenDaysAgoIso = new Date(Date.now() - 7 * 86_400_000).toISOString();
  const searchWhere = input.search ? sql`and (u.name ilike ${`%${input.search}%`} or u.email ilike ${`%${input.search}%`})` : sql``;
  const havingParts = [];
  if (input.activity === "not_started") havingParts.push(sql`count(distinct ms.id) = 0`);
  if (input.activity === "in_progress") havingParts.push(sql`count(distinct ms.id) filter (where ms.status = 'active') > 0`);
  if (input.activity === "completed") havingParts.push(sql`count(distinct ms.id) filter (where ms.status = 'completed') > 0`);
  if (input.activity === "active_7d") havingParts.push(sql`max(ms.last_activity_at) >= ${sevenDaysAgoIso}::timestamp`);
  if (input.activity === "inactive_7d") havingParts.push(sql`count(distinct ms.id) > 0 and max(ms.last_activity_at) < ${sevenDaysAgoIso}::timestamp`);
  if (input.activity === "low_score") havingParts.push(sql`coalesce(max(ms.score_percent), 0) < 60 and count(distinct ms.id) > 0`);
  if (input.minScore !== undefined) havingParts.push(sql`coalesce(max(ms.score_percent), 0) >= ${input.minScore}`);
  if (input.maxScore !== undefined) havingParts.push(sql`coalesce(max(ms.score_percent), 0) <= ${input.maxScore}`);
  const havingSql = havingParts.length ? sql`having ${and(...havingParts)}` : sql``;

  const orderMap = {
    name: "name",
    lastActivityAt: '"lastActivityAt"',
    attemptCount: '"totalSessions"',
    scorePercent: '"lastScore"',
    answered: '"latestAnswered"',
    durationSeconds: '"totalDurationSeconds"',
  } satisfies Record<typeof input.sortBy, string>;
  const orderSql = sql.raw(`${orderMap[input.sortBy]} ${input.sortDir}`);

  const baseQuery = sql`
    select
      u.id,
      u.name,
      u.email,
      u.created_at as "createdAt",
      max(ms.last_activity_at) as "lastActivityAt",
      count(distinct ms.id)::integer as "totalSessions",
      count(distinct ms.id) filter (where ms.status = 'active')::integer as "inProgressSessions",
      count(distinct ms.id) filter (where ms.status = 'completed')::integer as "completedSessions",
      count(distinct ms.id) filter (where ms.status = 'abandoned')::integer as "abandonedSessions",
      count(mua.id)::integer as "totalAnswered",
      count(mua.id) filter (where mua.is_correct = true)::integer as "correctAnswers",
      count(mua.id) filter (where mua.is_correct = false)::integer as "wrongAnswers",
      coalesce(sum(ms.total_questions - ms.answered), 0)::integer as "skippedAnswers",
      coalesce(max(ms.score_percent), 0)::integer as "bestScore",
      coalesce((array_agg(ms.score_percent order by ms.started_at desc) filter (where ms.id is not null))[1], 0)::integer as "lastScore",
      coalesce(sum(extract(epoch from (coalesce(ms.completed_at, ms.last_activity_at, ms.started_at) - ms.started_at))), 0)::integer as "totalDurationSeconds",
      (array_agg(ms.id order by ms.started_at desc) filter (where ms.id is not null))[1] as "latestAttemptId",
      coalesce((array_agg(ms.status order by ms.started_at desc) filter (where ms.id is not null))[1], 'not_started') as "latestStatus",
      coalesce((array_agg(ms.answered order by ms.started_at desc) filter (where ms.id is not null))[1], 0)::integer as "latestAnswered",
      coalesce((array_agg(ms.total_questions order by ms.started_at desc) filter (where ms.id is not null))[1], 0)::integer as "latestTotalQuestions",
      coalesce((array_agg(ms.correct order by ms.started_at desc) filter (where ms.id is not null))[1], 0)::integer as "latestCorrect",
      coalesce((array_agg(ms.skipped order by ms.started_at desc) filter (where ms.id is not null))[1], 0)::integer as "latestSkipped",
      coalesce((array_agg(ms.score_percent order by ms.started_at desc) filter (where ms.id is not null))[1], 0)::integer as "latestScore"
    from users u
    left join mogi_sessions ms on u.id = ms.user_id and ms.exam_id = ${input.examId}
    left join mogi_user_answers mua on ms.id = mua.session_id
    where u.role = 'user' ${searchWhere}
    group by u.id
    ${havingSql}
  `;

  return includeLimit ? sql`${baseQuery} order by ${orderSql} limit ${input.limit} offset ${offset}` : baseQuery;
}

function serializeRowsToCsv(headers: string[], rows: unknown[][]) {
  return `\uFEFF${[headers.join(","), ...rows.map((row) => row.map(sanitizeCsvCell).join(","))].join("\n")}`;
}

export const adminMogiRouter = router({

  // ── List all exams ────────────────────────────────────────────────────────
  listExams: adminProcedure.query(async ({ ctx }) => {
    const exams = await ctx.db.select().from(mogiExams).where(eq(mogiExams.isArchived, false)).orderBy(asc(mogiExams.createdAt));

    // Get question counts per exam
      const counts = await ctx.db
      .select({ examId: mogiQuestions.examId, count: count() })
      .from(mogiQuestions)
      .where(eq(mogiQuestions.isArchived, false))
      .groupBy(mogiQuestions.examId);

    const sessionCounts = await ctx.db
      .select({ examId: mogiSessions.examId, count: count() })
      .from(mogiSessions)
      .groupBy(mogiSessions.examId);

    return exams.map((exam) => ({
      ...exam,
      questionCount: counts.find((c) => c.examId === exam.id)?.count ?? 0,
      sessionCount: sessionCounts.find((c) => c.examId === exam.id)?.count ?? 0,
    }));
  }),

  listExamManagement: adminProcedure.input(examManagementInput).query(async ({ ctx, input }) => {
    const offset = (input.page - 1) * input.limit;
    const searchWhere = input.search ? sql`and (me.id ilike ${`%${input.search}%`} or me.round ilike ${`%${input.search}%`} or me.title ilike ${`%${input.search}%`})` : sql``;
    const statusWhere =
      input.status === "active" ? sql`and me.is_active = true and me.is_archived = false`
      : input.status === "inactive" ? sql`and me.is_active = false and me.is_archived = false`
      : input.status === "archived" ? sql`and me.is_archived = true`
      : sql``;
    const yearWhere = input.year ? sql`and me.id ilike ${`%${input.year}%`}` : sql``;
    const orderMap = {
      createdAt: '"createdAt"',
      updatedAt: '"updatedAt"',
      round: "round",
      questionCount: '"questionCount"',
      sessionCount: '"sessionCount"',
      avgScore: '"avgScore"',
    } satisfies Record<typeof input.sortBy, string>;
    const orderSql = sql.raw(`${orderMap[input.sortBy]} ${input.sortDir}`);

    const baseQuery = sql`
      select
        me.id,
        me.round,
        me.title,
        me.source,
        me.total_questions as "totalQuestions",
        me.passing_score as "passingScore",
        me.is_active as "isActive",
        me.is_archived as "isArchived",
        me.created_at as "createdAt",
        me.updated_at as "updatedAt",
        coalesce(q.question_count, 0)::integer as "questionCount",
        coalesce(s.session_count, 0)::integer as "sessionCount",
        coalesce(s.participant_count, 0)::integer as "participantCount",
        coalesce(s.avg_score, 0)::integer as "avgScore",
        s.last_activity_at as "lastActivityAt"
      from mogi_exams me
      left join (
        select exam_id, count(*)::integer as question_count
        from mogi_questions
        where is_archived = false
        group by exam_id
      ) q on me.id = q.exam_id
      left join (
        select
          exam_id,
          count(*)::integer as session_count,
          count(distinct user_id)::integer as participant_count,
          coalesce(round(avg(score_percent) filter (where status = 'completed')), 0)::integer as avg_score,
          max(last_activity_at) as last_activity_at
        from mogi_sessions
        group by exam_id
      ) s on me.id = s.exam_id
      where 1 = 1 ${searchWhere} ${statusWhere} ${yearWhere}
    `;

    const [itemsResult, totalResult, summaryResult, yearsResult] = await Promise.all([
      ctx.db.execute(sql`${baseQuery} order by ${orderSql} limit ${input.limit} offset ${offset}`),
      ctx.db.execute(sql`select count(*)::integer as total from (${baseQuery}) rows`),
      ctx.db.execute(sql`
        select
          count(*)::integer as total,
          count(*) filter (where is_active = true and is_archived = false)::integer as active,
          count(*) filter (where is_active = false and is_archived = false)::integer as inactive,
          count(*) filter (where is_archived = true)::integer as archived,
          (select count(*) from mogi_sessions)::integer as sessions
        from mogi_exams
      `),
      ctx.db.execute(sql`
        select distinct substring(id from '([0-9]{2,4})') as year
        from mogi_exams
        where substring(id from '([0-9]{2,4})') is not null
        order by year desc
      `),
    ]);

    const total = toNumber(rowsOf<CountRow>(totalResult)[0]?.total);
    const summary = rowsOf<Record<string, unknown>>(summaryResult)[0] ?? {};
    return {
      items: rowsOf(itemsResult),
      total,
      page: input.page,
      limit: input.limit,
      totalPages: Math.ceil(total / input.limit),
      summary: {
        total: toNumber(summary.total),
        active: toNumber(summary.active),
        inactive: toNumber(summary.inactive),
        archived: toNumber(summary.archived),
        sessions: toNumber(summary.sessions),
      },
      years: rowsOf<{ year: string }>(yearsResult).map((row) => row.year).filter(Boolean),
    };
  }),

  questionBankStats: adminProcedure.query(async ({ ctx }) => {
    const result = await ctx.db.execute(sql`
      select
        count(*)::integer as total,
        count(*) filter (where is_archived = false)::integer as active,
        count(*) filter (where is_archived = true)::integer as archived,
        count(*) filter (where coalesce(explanation->>'penjelasan_id', '') <> '' or coalesce(explanation->>'penjelasan_ja', '') <> '')::integer as with_explanation,
        (select count(distinct question_id) from mogi_user_answers)::integer as used
      from mogi_questions
    `);
    const row = rowsOf<Record<string, unknown>>(result)[0] ?? {};
    return {
      total: toNumber(row.total),
      active: toNumber(row.active),
      archived: toNumber(row.archived),
      withExplanation: toNumber(row.with_explanation),
      used: toNumber(row.used),
    };
  }),

  listQuestionBank: adminProcedure.input(questionBankInput).query(async ({ ctx, input }) => {
    const offset = (input.page - 1) * input.limit;
    const searchWhere = input.search ? sql`and (mq.question_ja ilike ${`%${input.search}%`} or mq.question_translation_id ilike ${`%${input.search}%`} or mq.theme ilike ${`%${input.search}%`} or mq.options::text ilike ${`%${input.search}%`} or mq.explanation::text ilike ${`%${input.search}%`} or mq.number::text ilike ${`%${input.search}%`})` : sql``;
    const examWhere = input.examId ? sql`and mq.exam_id = ${input.examId}` : sql``;
    const sectionWhere = input.sectionId ? sql`and mq.section_id = ${input.sectionId}` : sql``;
    const statusWhere = input.status === "active" ? sql`and mq.is_archived = false` : input.status === "archived" ? sql`and mq.is_archived = true` : sql``;
    const explanationWhere = input.explanation === "with"
      ? sql`and (coalesce(mq.explanation->>'penjelasan_id', '') <> '' or coalesce(mq.explanation->>'penjelasan_ja', '') <> '')`
      : input.explanation === "without"
        ? sql`and coalesce(mq.explanation->>'penjelasan_id', '') = '' and coalesce(mq.explanation->>'penjelasan_ja', '') = ''`
        : sql``;
    const usageWhere = input.usage === "used" ? sql`and coalesce(usage.answer_count, 0) > 0` : input.usage === "unused" ? sql`and coalesce(usage.answer_count, 0) = 0` : sql``;
    const orderMap = {
      number: "mq.number",
      updatedAt: '"updatedAt"',
      usage: '"answerCount"',
      exam: "me.round",
      section: "ms.order_index",
    } satisfies Record<typeof input.sortBy, string>;
    const orderSql = sql.raw(`${orderMap[input.sortBy]} ${input.sortDir}`);

    const baseQuery = sql`
      select
        mq.id,
        mq.exam_id as "examId",
        me.round,
        me.title as "examTitle",
        mq.section_id as "sectionId",
        ms.label as "sectionLabel",
        mq.number,
        mq.part,
        mq.theme,
        mq.case_study as "caseStudy",
        mq.question_ja as "questionJa",
        mq.question_translation_id as "questionTranslationId",
        mq.options,
        mq.answer,
        mq.explanation,
        mq.is_archived as "isArchived",
        mq.updated_at as "updatedAt",
        mq.created_at as "createdAt",
        coalesce(jsonb_array_length(mq.options), 0)::integer as "optionCount",
        coalesce(usage.answer_count, 0)::integer as "answerCount",
        coalesce(usage.attempt_count, 0)::integer as "attemptCount",
        (coalesce(mq.explanation->>'penjelasan_id', '') <> '' or coalesce(mq.explanation->>'penjelasan_ja', '') <> '') as "hasExplanation"
      from mogi_questions mq
      inner join mogi_exams me on mq.exam_id = me.id
      inner join mogi_sections ms on mq.section_id = ms.id
      left join (
        select question_id, count(*)::integer as answer_count, count(distinct session_id)::integer as attempt_count
        from mogi_user_answers
        group by question_id
      ) usage on mq.id = usage.question_id
      where 1 = 1 ${searchWhere} ${examWhere} ${sectionWhere} ${statusWhere} ${explanationWhere} ${usageWhere}
    `;

    const [itemsResult, totalResult] = await Promise.all([
      ctx.db.execute(sql`${baseQuery} order by ${orderSql} limit ${input.limit} offset ${offset}`),
      ctx.db.execute(sql`select count(*)::integer as total from (${baseQuery}) rows`),
    ]);
    const total = toNumber(rowsOf<CountRow>(totalResult)[0]?.total);
    return { items: rowsOf(itemsResult), total, page: input.page, limit: input.limit, totalPages: Math.ceil(total / input.limit) };
  }),

  // ── Create exam ───────────────────────────────────────────────────────────
  createExam: adminProcedure
    .input(z.object({
      id: z.string().min(1),
      round: z.string().min(1),
      title: z.string().min(1),
      source: z.string().min(1),
      totalQuestions: z.number().min(1),
      passingScore: z.number().min(1),
      isActive: z.boolean().default(false),
    }))
    .mutation(async ({ ctx, input }) => {
      const existing = await ctx.db.select({ id: mogiExams.id }).from(mogiExams).where(eq(mogiExams.id, input.id)).limit(1);
      if (existing[0]) throw new TRPCError({ code: "CONFLICT", message: `Exam ID "${input.id}" sudah ada` });

      const [exam] = await ctx.db.insert(mogiExams).values(input).returning();
      return exam;
    }),

  // ── Update exam ───────────────────────────────────────────────────────────
  updateExam: adminProcedure
    .input(z.object({
      id: z.string(),
      round: z.string().optional(),
      title: z.string().optional(),
      source: z.string().optional(),
      totalQuestions: z.number().optional(),
      passingScore: z.number().optional(),
      isActive: z.boolean().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...fields } = input;
      if (fields.isActive === true) {
        // Exclusive active: only one exam can be active at a time
        await ctx.db.transaction(async (tx) => {
          await tx.update(mogiExams).set({ isActive: false, updatedAt: new Date() }).where(ne(mogiExams.id, id));
          await tx.update(mogiExams).set({ ...fields, updatedAt: new Date() }).where(eq(mogiExams.id, id));
        });
      } else {
        await ctx.db.update(mogiExams).set({ ...fields, updatedAt: new Date() }).where(eq(mogiExams.id, id));
      }
      return { ok: true };
    }),

  archiveExam: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const [usage] = await ctx.db
        .select({ sessionCount: count() })
        .from(mogiSessions)
        .where(eq(mogiSessions.examId, input.id));

      const sessionCount = Number(usage?.sessionCount ?? 0);
      if (sessionCount > 0) {
        await ctx.db
          .update(mogiExams)
          .set({ isActive: false, isArchived: true, archivedAt: new Date(), archivedBy: ctx.session.user.id, updatedAt: new Date() })
          .where(eq(mogiExams.id, input.id));
        return { ok: true, archived: true, sessionCount };
      }

      await ctx.db.delete(mogiExams).where(eq(mogiExams.id, input.id));
      return { ok: true, archived: false, sessionCount };
    }),

  examDetail: adminProcedure.input(z.object({ examId: z.string().min(1) })).query(async ({ ctx, input }) => {
    const [exam] = await ctx.db.select().from(mogiExams).where(eq(mogiExams.id, input.examId)).limit(1);
    if (!exam) throw new TRPCError({ code: "NOT_FOUND", message: "Ujian MOGI tidak ditemukan" });

    const [overviewResult, questionCountResult] = await Promise.all([
      ctx.db.execute(sql`
        with session_stats as (
          select
            count(*)::integer as attempt_count,
            count(distinct user_id)::integer as participant_count,
            count(distinct user_id) filter (where status = 'active')::integer as in_progress_students,
            count(distinct user_id) filter (where status = 'completed')::integer as completed_students,
            coalesce(round(avg(score_percent) filter (where status = 'completed')), 0)::integer as avg_score,
            coalesce(max(score_percent) filter (where status = 'completed'), 0)::integer as high_score,
            coalesce(min(score_percent) filter (where status = 'completed'), 0)::integer as low_score,
            coalesce(round(avg(extract(epoch from (coalesce(completed_at, last_activity_at, started_at) - started_at)))), 0)::integer as avg_duration,
            max(last_activity_at) as last_attempted_at
          from mogi_sessions
          where exam_id = ${input.examId}
        )
        select
          (select count(*) from users where role = 'user')::integer as total_students,
          session_stats.*
        from session_stats
      `),
      ctx.db
        .select({ total: count() })
        .from(mogiQuestions)
        .where(and(eq(mogiQuestions.examId, input.examId), eq(mogiQuestions.isArchived, false))),
    ]);

    const row = rowsOf<Record<string, unknown>>(overviewResult)[0] ?? {};
    const participantCount = toNumber(row.participant_count);
    const totalStudents = toNumber(row.total_students);
    return {
      exam,
      overview: {
        totalQuestions: Number(questionCountResult[0]?.total ?? exam.totalQuestions ?? 0),
        participantCount,
        notStartedStudents: Math.max(totalStudents - participantCount, 0),
        inProgressStudents: toNumber(row.in_progress_students),
        completedStudents: toNumber(row.completed_students),
        avgScore: toNumber(row.avg_score),
        highScore: toNumber(row.high_score),
        lowScore: toNumber(row.low_score),
        avgDurationSeconds: toNumber(row.avg_duration),
        attemptCount: toNumber(row.attempt_count),
        lastAttemptedAt: (row.last_attempted_at as Date | null) ?? null,
      },
    };
  }),

  examParticipants: adminProcedure.input(examParticipantsInput).query(async ({ ctx, input }) => {
    const offsetQuery = buildExamParticipantsQuery(input, true);
    const countQuery = buildExamParticipantsQuery(input, false);
    const [itemsResult, totalResult] = await Promise.all([
      ctx.db.execute(offsetQuery),
      ctx.db.execute(sql`select count(*)::integer as total from (${countQuery}) rows`),
    ]);

    const items = rowsOf<MogiExamParticipantRow>(itemsResult).map((row) => {
      const enriched = enrichMogiStudent(row);
      return {
        ...enriched,
        latestAttemptId: row.latestAttemptId,
        latestStatus: row.latestStatus,
        latestAnswered: toNumber(row.latestAnswered),
        latestTotalQuestions: toNumber(row.latestTotalQuestions),
        latestCorrect: toNumber(row.latestCorrect),
        latestWrong: Math.max(toNumber(row.latestAnswered) - toNumber(row.latestCorrect) - toNumber(row.latestSkipped), 0),
        latestSkipped: toNumber(row.latestSkipped),
        latestScore: toNumber(row.latestScore),
      };
    });
    const total = toNumber(rowsOf<CountRow>(totalResult)[0]?.total);
    return { items, total, page: input.page, limit: input.limit, totalPages: Math.ceil(total / input.limit) };
  }),

  examAnalytics: adminProcedure.input(z.object({ examId: z.string().min(1) })).query(async ({ ctx, input }) => {
    const [exam] = await ctx.db.select().from(mogiExams).where(eq(mogiExams.id, input.examId)).limit(1);
    if (!exam) throw new TRPCError({ code: "NOT_FOUND", message: "Ujian MOGI tidak ditemukan" });

    const [summaryResult, scoreDistributionResult, durationDistributionResult, activityResult, questionStatsResult] = await Promise.all([
      ctx.db.execute(sql`
        with completed as (
          select * from mogi_sessions where exam_id = ${input.examId} and status = 'completed'
        ),
        session_stats as (
          select
            count(*)::integer as attempts,
            count(distinct user_id)::integer as participants,
            count(distinct user_id) filter (where status = 'active')::integer as in_progress,
            count(distinct user_id) filter (where status = 'completed')::integer as completed,
            coalesce(round(avg(score_percent) filter (where status = 'completed')), 0)::integer as avg_score,
            coalesce(round(percentile_cont(0.5) within group (order by score_percent) filter (where status = 'completed')), 0)::integer as median_score,
            coalesce(max(score_percent) filter (where status = 'completed'), 0)::integer as high_score,
            coalesce(min(score_percent) filter (where status = 'completed'), 0)::integer as low_score,
            coalesce(round(avg(extract(epoch from (coalesce(completed_at, last_activity_at, started_at) - started_at)))), 0)::integer as avg_duration,
            count(*) filter (where status = 'completed' and score_percent >= ${exam.passingScore})::integer as passed
          from mogi_sessions
          where exam_id = ${input.examId}
        )
        select
          (select count(*) from users where role = 'user')::integer as total_students,
          session_stats.*
        from session_stats
      `),
      ctx.db.execute(sql`
        select bucket, count(*)::integer as count
        from (
          select concat((score_percent / 10) * 10, '-', least(((score_percent / 10) * 10) + 9, 100)) as bucket
          from mogi_sessions
          where exam_id = ${input.examId} and status = 'completed'
        ) scores
        group by bucket
        order by split_part(bucket, '-', 1)::integer
      `),
      ctx.db.execute(sql`
        select bucket, count(*)::integer as count
        from (
          select case
            when extract(epoch from (coalesce(completed_at, last_activity_at, started_at) - started_at)) < 3600 then '<1j'
            when extract(epoch from (coalesce(completed_at, last_activity_at, started_at) - started_at)) < 7200 then '1-2j'
            when extract(epoch from (coalesce(completed_at, last_activity_at, started_at) - started_at)) < 10800 then '2-3j'
            else '>3j'
          end as bucket
          from mogi_sessions
          where exam_id = ${input.examId}
        ) durations
        group by bucket
        order by min(case bucket when '<1j' then 1 when '1-2j' then 2 when '2-3j' then 3 else 4 end)
      `),
      ctx.db.execute(sql`
        select
          to_char(date_trunc('day', last_activity_at), 'YYYY-MM-DD') as date,
          count(*)::integer as attempts,
          count(distinct user_id)::integer as students
        from mogi_sessions
        where exam_id = ${input.examId}
        group by date_trunc('day', last_activity_at)
        order by date_trunc('day', last_activity_at) desc
        limit 30
      `),
      ctx.db.execute(sql`
        select
          mq.id as "questionId",
          mq.number,
          mq.theme,
          count(mua.id)::integer as total,
          count(mua.id) filter (where mua.is_correct = true)::integer as correct,
          count(mua.id) filter (where mua.is_correct = false)::integer as wrong,
          count(distinct ms.id)::integer as attempts,
          greatest(count(distinct ms.id) - count(mua.id), 0)::integer as skipped,
          coalesce(round(100.0 * count(mua.id) filter (where mua.is_correct = true) / nullif(count(mua.id), 0)), 0)::integer as "correctRate",
          coalesce(round(100.0 * count(mua.id) filter (where mua.is_correct = false) / nullif(count(mua.id), 0)), 0)::integer as "wrongRate"
        from mogi_questions mq
        left join mogi_sessions ms on mq.exam_id = ms.exam_id
        left join mogi_user_answers mua on mq.id = mua.question_id and ms.id = mua.session_id
        where mq.exam_id = ${input.examId} and mq.is_archived = false
        group by mq.id
        order by "wrongRate" desc, mq.number asc
        limit 50
      `),
    ]);

    const summaryRow = rowsOf<Record<string, unknown>>(summaryResult)[0] ?? {};
    const totalStudents = toNumber(summaryRow.total_students);
    const participants = toNumber(summaryRow.participants);
    const completed = toNumber(summaryRow.completed);
    const passed = toNumber(summaryRow.passed);
    return {
      summary: {
        totalStudents,
        participants,
        notStarted: Math.max(totalStudents - participants, 0),
        inProgress: toNumber(summaryRow.in_progress),
        completed,
        attempts: toNumber(summaryRow.attempts),
        avgScore: toNumber(summaryRow.avg_score),
        medianScore: toNumber(summaryRow.median_score),
        highScore: toNumber(summaryRow.high_score),
        lowScore: toNumber(summaryRow.low_score),
        passingRate: completed > 0 ? Math.round((passed / completed) * 100) : 0,
        avgDurationSeconds: toNumber(summaryRow.avg_duration),
      },
      scoreDistribution: rowsOf(scoreDistributionResult),
      durationDistribution: rowsOf(durationDistributionResult),
      activityByDay: rowsOf(activityResult).reverse(),
      questionStats: rowsOf(questionStatsResult),
    };
  }),

  exportExamParticipantsCsv: adminProcedure
    .input(examParticipantsInput.omit({ page: true, limit: true }).extend({ limit: z.number().int().min(1).max(5000).default(5000) }))
    .mutation(async ({ ctx, input }) => {
      const queryInput = { ...input, page: 1, limit: input.limit };
      const result = await ctx.db.execute(buildExamParticipantsQuery(queryInput, true));
      const items = rowsOf<MogiExamParticipantRow>(result).map((row) => ({ ...enrichMogiStudent(row), ...row }));
      return {
        filename: `mogi-peserta-${input.examId}-${new Date().toISOString().slice(0, 10)}.csv`,
        content: serializeRowsToCsv(
          ["nama", "email", "terakhir_aktif", "status", "attempt", "progres", "nilai_terakhir", "nilai_terbaik", "akurasi", "benar", "salah", "skipped", "durasi_total", "status_performa"],
          items.map((item) => [
            item.name,
            item.email,
            item.lastActivityAt ? new Date(item.lastActivityAt).toISOString() : "",
            item.activityStatus,
            item.totalSessions,
            `${toNumber(item.latestAnswered)}/${toNumber(item.latestTotalQuestions)}`,
            item.lastScore,
            item.bestScore,
            `${item.accuracy}%`,
            item.correctAnswers,
            item.wrongAnswers,
            item.skippedAnswers,
            formatMogiDuration(item.totalDurationSeconds),
            item.performanceStatus,
          ]),
        ),
      };
    }),

  exportExamAnalyticsCsv: adminProcedure.input(z.object({ examId: z.string().min(1) })).mutation(async ({ ctx, input }) => {
    const questionStatsResult = await ctx.db.execute(sql`
      select
        mq.number,
        mq.theme,
        count(mua.id)::integer as total,
        count(mua.id) filter (where mua.is_correct = true)::integer as correct,
        count(mua.id) filter (where mua.is_correct = false)::integer as wrong,
        greatest(count(distinct ms.id) - count(mua.id), 0)::integer as skipped,
        coalesce(round(100.0 * count(mua.id) filter (where mua.is_correct = true) / nullif(count(mua.id), 0)), 0)::integer as correct_rate,
        coalesce(round(100.0 * count(mua.id) filter (where mua.is_correct = false) / nullif(count(mua.id), 0)), 0)::integer as wrong_rate
      from mogi_questions mq
      left join mogi_sessions ms on mq.exam_id = ms.exam_id
      left join mogi_user_answers mua on mq.id = mua.question_id and ms.id = mua.session_id
      where mq.exam_id = ${input.examId} and mq.is_archived = false
      group by mq.id
      order by mq.number asc
    `);
    const rows = rowsOf<Record<string, unknown>>(questionStatsResult);
    return {
      filename: `mogi-analitik-${input.examId}-${new Date().toISOString().slice(0, 10)}.csv`,
      content: serializeRowsToCsv(
        ["nomor", "tema", "total_jawaban", "benar", "salah", "skipped", "persen_benar", "persen_salah"],
        rows.map((row) => [row.number, row.theme, row.total, row.correct, row.wrong, row.skipped, row.correct_rate, row.wrong_rate]),
      ),
    };
  }),

  duplicateExam: adminProcedure
    .input(z.object({
      sourceExamId: z.string().min(1),
      id: z.string().min(1),
      round: z.string().min(1),
      title: z.string().min(1),
      source: z.string().min(1),
      passingScore: z.number().int().min(1).max(100).default(75),
      isActive: z.boolean().default(false),
    }))
    .mutation(async ({ ctx, input }) => {
      const [sourceExam] = await ctx.db.select().from(mogiExams).where(eq(mogiExams.id, input.sourceExamId)).limit(1);
      if (!sourceExam) throw new TRPCError({ code: "NOT_FOUND", message: "Ujian sumber tidak ditemukan" });
      const [existing] = await ctx.db.select({ id: mogiExams.id }).from(mogiExams).where(eq(mogiExams.id, input.id)).limit(1);
      if (existing) throw new TRPCError({ code: "CONFLICT", message: `Exam ID "${input.id}" sudah ada` });

      const result = await ctx.db.transaction(async (tx) => {
        const sections = await tx.select().from(mogiSections).where(eq(mogiSections.examId, input.sourceExamId)).orderBy(asc(mogiSections.orderIndex));
        const questions = await tx
          .select()
          .from(mogiQuestions)
          .where(and(eq(mogiQuestions.examId, input.sourceExamId), eq(mogiQuestions.isArchived, false)))
          .orderBy(asc(mogiQuestions.number));

        if (input.isActive) {
          await tx.update(mogiExams).set({ isActive: false, updatedAt: new Date() }).where(ne(mogiExams.id, input.id));
        }
        await tx.insert(mogiExams).values({
          id: input.id,
          round: input.round,
          title: input.title,
          source: input.source,
          totalQuestions: questions.length,
          passingScore: input.passingScore,
          isActive: input.isActive,
        });

        const sectionIdByOldId = new Map<string, string>();
        for (const section of sections) {
          const newSectionId = `${input.id}-${section.sectionKey}`;
          sectionIdByOldId.set(section.id, newSectionId);
          await tx.insert(mogiSections).values({
            id: newSectionId,
            examId: input.id,
            sectionKey: section.sectionKey,
            label: section.label,
            range: section.range,
            orderIndex: section.orderIndex,
          });
        }

        if (questions.length > 0) {
          await tx.insert(mogiQuestions).values(questions.map((question) => ({
            examId: input.id,
            sectionId: sectionIdByOldId.get(question.sectionId) ?? `${input.id}-${question.sectionId}`,
            number: question.number,
            part: question.part,
            theme: question.theme,
            caseStudy: question.caseStudy,
            questionJa: question.questionJa,
            questionTranslationId: question.questionTranslationId,
            options: question.options,
            answer: question.answer,
            answerCircle: question.answerCircle,
            explanation: question.explanation,
          })));
        }

        return { sections: sections.length, questions: questions.length };
      });

      return { ok: true, examId: input.id, sectionsCopied: result.sections, questionsCopied: result.questions };
    }),

  dashboard: adminProcedure.query(async ({ ctx }) => {
    const sevenDaysAgoIso = new Date(Date.now() - 7 * 86_400_000).toISOString();
    const thirtyDaysAgoIso = new Date(Date.now() - 30 * 86_400_000).toISOString();

    const [
      summaryResult,
      dailyActivityResult,
      activeStudentsByDayResult,
      statusRowsResult,
      scoreByExamResult,
      mostWrongResult,
    ] = await Promise.all([
      ctx.db.execute(sql`
        with student_activity as (
          select
            users.id as user_id,
            count(distinct mogi_sessions.id)::integer as total_sessions,
            max(mogi_sessions.last_activity_at) as last_activity_at
          from users
          left join mogi_sessions on users.id = mogi_sessions.user_id
          where users.role = 'user'
          group by users.id
        ),
        session_stats as (
          select
            count(*)::integer as total_sessions,
            coalesce(avg(score_percent), 0)::integer as avg_score,
            coalesce(avg(extract(epoch from (coalesce(completed_at, last_activity_at, started_at) - started_at))), 0)::integer as avg_duration
          from mogi_sessions
        ),
        answer_stats as (
          select count(*)::integer as total_answers from mogi_user_answers
        )
        select
          (select count(*) from mogi_exams where is_archived = false)::integer as total_exams,
          (select count(*) from mogi_exams where is_active = true and is_archived = false)::integer as active_exams,
          (select count(*) from mogi_questions where is_archived = false)::integer as total_questions,
          count(student_activity.user_id)::integer as total_students,
          count(*) filter (where student_activity.total_sessions > 0)::integer as practiced_students,
          count(*) filter (where student_activity.total_sessions = 0)::integer as not_started_students,
          count(*) filter (where student_activity.last_activity_at >= ${sevenDaysAgoIso}::timestamp)::integer as active_7d,
          session_stats.total_sessions,
          answer_stats.total_answers,
          session_stats.avg_score,
          session_stats.avg_duration
        from student_activity
        cross join session_stats
        cross join answer_stats
        group by session_stats.total_sessions, session_stats.avg_score, session_stats.avg_duration, answer_stats.total_answers
      `),
      ctx.db.execute(sql`
        select
          to_char(date_trunc('day', started_at), 'YYYY-MM-DD') as date,
          count(*)::integer as sessions,
          coalesce(sum(answered), 0)::integer as answers
        from mogi_sessions
        where started_at >= ${thirtyDaysAgoIso}::timestamp
        group by date_trunc('day', started_at)
        order by date_trunc('day', started_at)
      `),
      ctx.db.execute(sql`
        select
          to_char(date_trunc('day', last_activity_at), 'YYYY-MM-DD') as date,
          count(distinct user_id)::integer as students
        from mogi_sessions
        where last_activity_at >= ${thirtyDaysAgoIso}::timestamp
        group by date_trunc('day', last_activity_at)
        order by date_trunc('day', last_activity_at)
      `),
      ctx.db.execute(sql`
        select status, count(*)::integer as count
        from mogi_sessions
        group by status
        order by status
      `),
      ctx.db.execute(sql`
        select
          mogi_exams.id as exam_id,
          mogi_exams.round,
          coalesce(round(avg(mogi_sessions.score_percent)), 0)::integer as avg_score,
          count(mogi_sessions.id)::integer as sessions
        from mogi_exams
        left join mogi_sessions on mogi_exams.id = mogi_sessions.exam_id
        where mogi_exams.is_archived = false
        group by mogi_exams.id
        order by mogi_exams.created_at
      `),
      ctx.db.execute(sql`
        select
          mogi_questions.id as question_id,
          mogi_questions.number,
          mogi_questions.exam_id,
          count(mogi_user_answers.id) filter (where mogi_user_answers.is_correct = false)::integer as wrong_count,
          count(mogi_user_answers.id)::integer as total
        from mogi_user_answers
        inner join mogi_questions on mogi_user_answers.question_id = mogi_questions.id
        group by mogi_questions.id
        order by count(mogi_user_answers.id) filter (where mogi_user_answers.is_correct = false) desc
        limit 10
      `),
    ]);

    const summaryRow = rowsOf<MogiDashboardSummaryRow>(summaryResult)[0] ?? {};
    return {
      summary: {
        totalExams: toNumber(summaryRow.total_exams),
        activeExams: toNumber(summaryRow.active_exams),
        totalQuestions: toNumber(summaryRow.total_questions),
        practicedStudents: toNumber(summaryRow.practiced_students),
        active7d: toNumber(summaryRow.active_7d),
        notStartedStudents: toNumber(summaryRow.not_started_students),
        totalSessions: toNumber(summaryRow.total_sessions),
        totalAnswers: toNumber(summaryRow.total_answers),
        avgScore: toNumber(summaryRow.avg_score),
        avgDurationSeconds: toNumber(summaryRow.avg_duration),
      },
      dailyActivity: rowsOf(dailyActivityResult),
      activeStudentsByDay: rowsOf(activeStudentsByDayResult),
      statusDistribution: rowsOf(statusRowsResult),
      scoreByExam: rowsOf(scoreByExamResult),
      mostWrongQuestions: rowsOf(mostWrongResult),
    };
  }),

  listStudents: adminProcedure.input(monitorStudentInput).query(async ({ ctx, input }) => {
    const offset = (input.page - 1) * input.limit;
    const sevenDaysAgoIso = new Date(Date.now() - 7 * 86_400_000).toISOString();
    const examJoin = input.examId ? sql`and ms.exam_id = ${input.examId}` : sql``;
    const searchWhere = input.search ? sql`and (u.name ilike ${`%${input.search}%`} or u.email ilike ${`%${input.search}%`})` : sql``;

    const havingParts = [];
    if (input.activity === "has_practiced") havingParts.push(sql`count(distinct ms.id) > 0`);
    if (input.activity === "not_started") havingParts.push(sql`count(distinct ms.id) = 0`);
    if (input.activity === "in_progress") havingParts.push(sql`count(distinct ms.id) filter (where ms.status = 'active') > 0`);
    if (input.activity === "completed") havingParts.push(sql`count(distinct ms.id) filter (where ms.status = 'completed') > 0`);
    if (input.activity === "active_7d") havingParts.push(sql`max(ms.last_activity_at) >= ${sevenDaysAgoIso}::timestamp`);
    if (input.activity === "inactive_7d") havingParts.push(sql`count(distinct ms.id) > 0 and max(ms.last_activity_at) < ${sevenDaysAgoIso}::timestamp`);
    if (input.activity === "low_accuracy") havingParts.push(sql`coalesce(100.0 * count(mua.id) filter (where mua.is_correct = true) / nullif(count(mua.id), 0), 0) < 60`);
    const havingSql = havingParts.length ? sql`having ${and(...havingParts)}` : sql``;

    const orderMap = {
      name: "name",
      lastActivityAt: '"lastActivityAt"',
      totalSessions: '"totalSessions"',
      completedSessions: '"completedSessions"',
      accuracy: "accuracy",
      bestScore: '"bestScore"',
      totalDurationSeconds: '"totalDurationSeconds"',
    } satisfies Record<typeof input.sortBy, string>;
    const orderSql = sql.raw(`${orderMap[input.sortBy]} ${input.sortDir}`);

    const baseQuery = sql`
      select
        u.id,
        u.name,
        u.email,
        u.created_at as "createdAt",
        max(ms.last_activity_at) as "lastActivityAt",
        count(distinct ms.id)::integer as "totalSessions",
        count(distinct ms.id) filter (where ms.status = 'active')::integer as "inProgressSessions",
        count(distinct ms.id) filter (where ms.status = 'completed')::integer as "completedSessions",
        count(distinct ms.id) filter (where ms.status = 'abandoned')::integer as "abandonedSessions",
        count(mua.id)::integer as "totalAnswered",
        count(mua.id) filter (where mua.is_correct = true)::integer as "correctAnswers",
        count(mua.id) filter (where mua.is_correct = false)::integer as "wrongAnswers",
        coalesce(sum(ms.total_questions - ms.answered), 0)::integer as "skippedAnswers",
        coalesce(max(ms.score_percent), 0)::integer as "bestScore",
        coalesce((array_agg(ms.score_percent order by ms.started_at desc) filter (where ms.id is not null))[1], 0)::integer as "lastScore",
        coalesce(sum(extract(epoch from (coalesce(ms.completed_at, ms.last_activity_at, ms.started_at) - ms.started_at))), 0)::integer as "totalDurationSeconds",
        coalesce(round(100.0 * count(mua.id) filter (where mua.is_correct = true) / nullif(count(mua.id), 0)), 0)::integer as accuracy
      from users u
      left join mogi_sessions ms on u.id = ms.user_id ${examJoin}
      left join mogi_user_answers mua on ms.id = mua.session_id
      where u.role = 'user' ${searchWhere}
      group by u.id
      ${havingSql}
    `;

    const [itemsResult, totalResult] = await Promise.all([
      ctx.db.execute(sql`${baseQuery} order by ${orderSql} limit ${input.limit} offset ${offset}`),
      ctx.db.execute(sql`select count(*)::integer as total from (${baseQuery}) rows`),
    ]);

    let items = rowsOf<MogiStudentAggregate>(itemsResult).map(enrichMogiStudent);
    if (input.status) {
      items = items.filter((item) => item.activityStatus === input.status || item.performanceStatus === input.status);
    }
    const total = toNumber(rowsOf<CountRow>(totalResult)[0]?.total);
    return { items, total, page: input.page, limit: input.limit, totalPages: Math.ceil(total / input.limit) };
  }),

  exportStudentsCsv: adminProcedure
    .input(monitorStudentInput.omit({ page: true, limit: true }).extend({ limit: z.number().int().min(1).max(5000).default(5000) }))
    .mutation(async ({ ctx, input }) => {
      const examJoin = input.examId ? sql`and ms.exam_id = ${input.examId}` : sql``;
      const searchWhere = input.search ? sql`and (u.name ilike ${`%${input.search}%`} or u.email ilike ${`%${input.search}%`})` : sql``;
      const rowsResult = await ctx.db.execute(sql`
        select
          u.id,
          u.name,
          u.email,
          u.created_at as "createdAt",
          max(ms.last_activity_at) as "lastActivityAt",
          count(distinct ms.id)::integer as "totalSessions",
          count(distinct ms.id) filter (where ms.status = 'active')::integer as "inProgressSessions",
          count(distinct ms.id) filter (where ms.status = 'completed')::integer as "completedSessions",
          count(distinct ms.id) filter (where ms.status = 'abandoned')::integer as "abandonedSessions",
          count(mua.id)::integer as "totalAnswered",
          count(mua.id) filter (where mua.is_correct = true)::integer as "correctAnswers",
          count(mua.id) filter (where mua.is_correct = false)::integer as "wrongAnswers",
          coalesce(sum(ms.total_questions - ms.answered), 0)::integer as "skippedAnswers",
          coalesce(max(ms.score_percent), 0)::integer as "bestScore",
          coalesce((array_agg(ms.score_percent order by ms.started_at desc) filter (where ms.id is not null))[1], 0)::integer as "lastScore",
          coalesce(sum(extract(epoch from (coalesce(ms.completed_at, ms.last_activity_at, ms.started_at) - ms.started_at))), 0)::integer as "totalDurationSeconds"
        from users u
        left join mogi_sessions ms on u.id = ms.user_id ${examJoin}
        left join mogi_user_answers mua on ms.id = mua.session_id
        where u.role = 'user' ${searchWhere}
        group by u.id
        limit ${input.limit}
      `);
      let items = rowsOf<MogiStudentAggregate>(rowsResult).map(enrichMogiStudent);
      if (input.status) {
        items = items.filter((item) => item.activityStatus === input.status || item.performanceStatus === input.status);
      }
      const header = [
        "nama",
        "email",
        "terakhir_aktif",
        "jumlah_sesi",
        "ujian_selesai",
        "nilai_terakhir",
        "nilai_terbaik",
        "akurasi",
        "benar",
        "salah",
        "skipped",
        "total_durasi",
        "status_aktivitas",
        "status_performa",
      ];
      const lines = items.map((item) =>
        [
          item.name,
          item.email,
          item.lastActivityAt ? new Date(item.lastActivityAt).toISOString() : "",
          item.totalSessions,
          item.completedSessions,
          item.lastScore,
          item.bestScore,
          `${item.accuracy}%`,
          item.correctAnswers,
          item.wrongAnswers,
          item.skippedAnswers,
          formatMogiDuration(item.totalDurationSeconds),
          item.activityStatus,
          item.performanceStatus,
        ].map(sanitizeCsvCell).join(","),
      );

      return {
        filename: `mogi-monitoring-siswa-${new Date().toISOString().slice(0, 10)}.csv`,
        content: `\uFEFF${[header.join(","), ...lines].join("\n")}`,
      };
    }),

  listAttempts: adminProcedure.input(attemptsInput).query(async ({ ctx, input }) => {
    const offset = (input.page - 1) * input.limit;
    const conditions = [];
    if (input.userId) conditions.push(eq(mogiSessions.userId, input.userId));
    if (input.examId) conditions.push(eq(mogiSessions.examId, input.examId));
    if (input.status) conditions.push(eq(mogiSessions.status, input.status));
    if (input.minScore !== undefined) conditions.push(sql`${mogiSessions.scorePercent} >= ${input.minScore}`);
    if (input.maxScore !== undefined) conditions.push(sql`${mogiSessions.scorePercent} <= ${input.maxScore}`);
    if (input.search) conditions.push(sql`(${users.name} ilike ${`%${input.search}%`} or ${users.email} ilike ${`%${input.search}%`})`);
    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [items, totalRows] = await Promise.all([
      ctx.db
        .select({
          id: mogiSessions.id,
          userId: users.id,
          studentName: users.name,
          studentEmail: users.email,
          examId: mogiSessions.examId,
          round: mogiExams.round,
          title: mogiExams.title,
          startedAt: mogiSessions.startedAt,
          completedAt: mogiSessions.completedAt,
          lastActivityAt: mogiSessions.lastActivityAt,
          status: mogiSessions.status,
          totalQuestions: mogiSessions.totalQuestions,
          answered: mogiSessions.answered,
          correct: mogiSessions.correct,
          skipped: mogiSessions.skipped,
          scorePercent: mogiSessions.scorePercent,
        })
        .from(mogiSessions)
        .innerJoin(users, eq(mogiSessions.userId, users.id))
        .innerJoin(mogiExams, eq(mogiSessions.examId, mogiExams.id))
        .where(whereClause)
        .orderBy(desc(mogiSessions.startedAt))
        .limit(input.limit)
        .offset(offset),
      ctx.db
        .select({ id: mogiSessions.id })
        .from(mogiSessions)
        .innerJoin(users, eq(mogiSessions.userId, users.id))
        .where(whereClause),
    ]);

    return {
      items: items.map((item) => ({
        ...item,
        durationSeconds: Math.max(
          0,
          Math.round(((item.completedAt ?? item.lastActivityAt ?? item.startedAt).getTime() - item.startedAt.getTime()) / 1000),
        ),
      })),
      total: totalRows.length,
      page: input.page,
      limit: input.limit,
      totalPages: Math.ceil(totalRows.length / input.limit),
    };
  }),

  attemptDetail: adminProcedure.input(z.object({ attemptId: z.string().uuid() })).query(async ({ ctx, input }) => {
    const [attempt] = await ctx.db
      .select({
        id: mogiSessions.id,
        userId: users.id,
        studentName: users.name,
        studentEmail: users.email,
        examId: mogiSessions.examId,
        round: mogiExams.round,
        title: mogiExams.title,
        startedAt: mogiSessions.startedAt,
        completedAt: mogiSessions.completedAt,
        lastActivityAt: mogiSessions.lastActivityAt,
        status: mogiSessions.status,
        totalQuestions: mogiSessions.totalQuestions,
        answered: mogiSessions.answered,
        correct: mogiSessions.correct,
        skipped: mogiSessions.skipped,
        scorePercent: mogiSessions.scorePercent,
      })
      .from(mogiSessions)
      .innerJoin(users, eq(mogiSessions.userId, users.id))
      .innerJoin(mogiExams, eq(mogiSessions.examId, mogiExams.id))
      .where(eq(mogiSessions.id, input.attemptId))
      .limit(1);

    if (!attempt) throw new TRPCError({ code: "NOT_FOUND", message: "Attempt tidak ditemukan" });

    const answers = await ctx.db
      .select({
        questionId: mogiQuestions.id,
        number: mogiQuestions.number,
        theme: mogiQuestions.theme,
        questionJa: mogiQuestions.questionJa,
        questionTranslationId: mogiQuestions.questionTranslationId,
        options: mogiQuestions.options,
        correctAnswer: mogiQuestions.answer,
        explanation: mogiQuestions.explanation,
        isArchived: mogiQuestions.isArchived,
        selectedOption: mogiUserAnswers.selectedOption,
        isCorrect: mogiUserAnswers.isCorrect,
        answeredAt: mogiUserAnswers.answeredAt,
      })
      .from(mogiUserAnswers)
      .innerJoin(mogiQuestions, eq(mogiUserAnswers.questionId, mogiQuestions.id))
      .where(eq(mogiUserAnswers.sessionId, input.attemptId))
      .orderBy(asc(mogiUserAnswers.questionNumber));

    return {
      attempt: {
        ...attempt,
        durationSeconds: Math.max(
          0,
          Math.round(((attempt.completedAt ?? attempt.lastActivityAt ?? attempt.startedAt).getTime() - attempt.startedAt.getTime()) / 1000),
        ),
      },
      answers,
    };
  }),

  studentDetail: adminProcedure.input(z.object({ userId: z.string().uuid() })).query(async ({ ctx, input }) => {
    const [student] = await ctx.db
      .select({ id: users.id, name: users.name, email: users.email, createdAt: users.createdAt })
      .from(users)
      .where(eq(users.id, input.userId))
      .limit(1);

    if (!student) throw new TRPCError({ code: "NOT_FOUND", message: "Siswa tidak ditemukan" });

    const [summaryResult, examProgress, attempts] = await Promise.all([
      ctx.db.execute(sql`
        select
          max(ms.last_activity_at) as "lastActivityAt",
          count(distinct ms.id)::integer as "totalSessions",
          count(distinct ms.id) filter (where ms.status = 'active')::integer as "inProgressSessions",
          count(distinct ms.id) filter (where ms.status = 'completed')::integer as "completedSessions",
          count(distinct ms.id) filter (where ms.status = 'abandoned')::integer as "abandonedSessions",
          count(mua.id)::integer as "totalAnswered",
          count(mua.id) filter (where mua.is_correct = true)::integer as "correctAnswers",
          count(mua.id) filter (where mua.is_correct = false)::integer as "wrongAnswers",
          coalesce(sum(ms.total_questions - ms.answered), 0)::integer as "skippedAnswers",
          coalesce(max(ms.score_percent), 0)::integer as "bestScore",
          coalesce((array_agg(ms.score_percent order by ms.started_at desc) filter (where ms.id is not null))[1], 0)::integer as "lastScore",
          coalesce(round(avg(ms.score_percent) filter (where ms.id is not null)), 0)::integer as "averageScore",
          coalesce(sum(extract(epoch from (coalesce(ms.completed_at, ms.last_activity_at, ms.started_at) - ms.started_at))), 0)::integer as "totalDurationSeconds"
        from mogi_sessions ms
        left join mogi_user_answers mua on ms.id = mua.session_id
        where ms.user_id = ${input.userId}
      `),
      ctx.db.execute(sql`
        select
          me.id as "examId",
          me.round,
          me.title,
          me.total_questions as "totalQuestions",
          coalesce((array_agg(ms.status order by ms.started_at desc) filter (where ms.id is not null))[1], 'not_started') as status,
          coalesce((array_agg(ms.answered order by ms.started_at desc) filter (where ms.id is not null))[1], 0)::integer as answered,
          coalesce(max(ms.score_percent), 0)::integer as "bestScore",
          coalesce(count(ms.id) filter (where ms.status = 'completed'), 0)::integer as "completedSessions"
        from mogi_exams me
        left join mogi_sessions ms on me.id = ms.exam_id and ms.user_id = ${input.userId}
        where me.is_archived = false
        group by me.id
        order by me.created_at
      `),
      ctx.db
        .select({
          id: mogiSessions.id,
          examId: mogiSessions.examId,
          round: mogiExams.round,
          title: mogiExams.title,
          startedAt: mogiSessions.startedAt,
          completedAt: mogiSessions.completedAt,
          status: mogiSessions.status,
          totalQuestions: mogiSessions.totalQuestions,
          answered: mogiSessions.answered,
          correct: mogiSessions.correct,
          skipped: mogiSessions.skipped,
          scorePercent: mogiSessions.scorePercent,
          lastActivityAt: mogiSessions.lastActivityAt,
        })
        .from(mogiSessions)
        .innerJoin(mogiExams, eq(mogiSessions.examId, mogiExams.id))
        .where(eq(mogiSessions.userId, input.userId))
        .orderBy(desc(mogiSessions.startedAt))
        .limit(30),
    ]);

    const rawSummary = rowsOf<MogiStudentAggregate & { averageScore: number }>(summaryResult)[0] ?? {
      lastActivityAt: null,
      totalSessions: 0,
      inProgressSessions: 0,
      completedSessions: 0,
      abandonedSessions: 0,
      totalAnswered: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      skippedAnswers: 0,
      bestScore: 0,
      lastScore: 0,
      averageScore: 0,
      totalDurationSeconds: 0,
    };

    return {
      student,
      summary: { ...student, ...enrichMogiStudent({ ...student, ...rawSummary }), averageScore: toNumber(rawSummary.averageScore) },
      examProgress: rowsOf(examProgress),
      attempts: attempts.map((attempt) => ({
        ...attempt,
        durationSeconds: Math.max(
          0,
          Math.round(((attempt.completedAt ?? attempt.lastActivityAt ?? attempt.startedAt).getTime() - attempt.startedAt.getTime()) / 1000),
        ),
      })),
    };
  }),

  // ── List questions (paginated, server-side search) ────────────────────────
  listQuestions: adminProcedure
    .input(z.object({
      examId: z.string(),
      page: z.number().min(1).default(1),
      pageSize: z.number().min(1).max(50).default(20),
      sectionId: z.string().optional(),
      search: z.string().optional(),
    }))
    .query(async ({ ctx, input }) => {
      const { examId, page, pageSize, sectionId, search } = input;
      const offset = (page - 1) * pageSize;

      const examFilter = sectionId
        ? and(eq(mogiQuestions.examId, examId), eq(mogiQuestions.sectionId, sectionId), eq(mogiQuestions.isArchived, false))
        : and(eq(mogiQuestions.examId, examId), eq(mogiQuestions.isArchived, false));

      const term = search?.trim();
      const whereClause = term
        ? and(
            examFilter,
            sql`(${mogiQuestions.questionJa} ILIKE ${`%${term}%`} OR ${mogiQuestions.theme} ILIKE ${`%${term}%`} OR ${mogiQuestions.number}::text ILIKE ${`%${term}%`})`
          )
        : examFilter;

      const [questions, totalResult] = await Promise.all([
        ctx.db
          .select()
          .from(mogiQuestions)
          .where(whereClause)
          .orderBy(asc(mogiQuestions.number))
          .limit(pageSize)
          .offset(offset),
        ctx.db
          .select({ count: count() })
          .from(mogiQuestions)
          .where(whereClause),
      ]);

      const questionIds = questions.map((question) => question.id);
      const usageCounts = questionIds.length
        ? await ctx.db
            .select({
              questionId: mogiUserAnswers.questionId,
              answerCount: count(),
              attemptCount: sql<number>`count(distinct ${mogiUserAnswers.sessionId})`,
            })
            .from(mogiUserAnswers)
            .where(inArray(mogiUserAnswers.questionId, questionIds))
            .groupBy(mogiUserAnswers.questionId)
        : [];

      return {
        questions: questions.map((question) => {
          const usage = usageCounts.find((item) => item.questionId === question.id);
          return {
            ...question,
            answerCount: Number(usage?.answerCount ?? 0),
            attemptCount: Number(usage?.attemptCount ?? 0),
          };
        }),
        total: totalResult[0]?.count ?? 0,
        page,
        pageSize,
        totalPages: Math.ceil((totalResult[0]?.count ?? 0) / pageSize),
      };
    }),

  // ── Get single question ───────────────────────────────────────────────────
  getQuestion: adminProcedure
    .input(z.object({ id: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const q = await ctx.db.select().from(mogiQuestions).where(eq(mogiQuestions.id, input.id)).limit(1);
      if (!q[0]) throw new TRPCError({ code: "NOT_FOUND" });
      return q[0];
    }),

  // ── Update question ───────────────────────────────────────────────────────
  createQuestion: adminProcedure.input(createQuestionInput).mutation(async ({ ctx, input }) => {
    const [exam] = await ctx.db.select({ id: mogiExams.id }).from(mogiExams).where(eq(mogiExams.id, input.examId)).limit(1);
    if (!exam) throw new TRPCError({ code: "NOT_FOUND", message: "Ujian tidak ditemukan" });
    const [section] = await ctx.db
      .select({ id: mogiSections.id })
      .from(mogiSections)
      .where(and(eq(mogiSections.id, input.sectionId), eq(mogiSections.examId, input.examId)))
      .limit(1);
    if (!section) throw new TRPCError({ code: "NOT_FOUND", message: "Section tidak ditemukan untuk ujian ini" });

    const [question] = await ctx.db
      .insert(mogiQuestions)
      .values({
        examId: input.examId,
        sectionId: input.sectionId,
        number: input.number,
        part: input.part,
        theme: sanitizeMogiPlainText(input.theme),
        caseStudy: input.caseStudy ? sanitizeMogiRichHtml(input.caseStudy) : null,
        questionJa: sanitizeMogiRichHtml(input.questionJa),
        questionTranslationId: sanitizeMogiRichHtml(input.questionTranslationId),
        options: sanitizeMogiOptions(input.options),
        answer: input.answer,
        explanation: sanitizeMogiExplanation(input.explanation),
      })
      .returning();
    return question;
  }),

  updateQuestion: adminProcedure
    .input(z.object({
      id: z.string().uuid(),
      theme: z.string().optional(),
      caseStudy: z.string().nullable().optional(),
      questionJa: z.string().optional(),
      questionTranslationId: z.string().optional(),
      options: z.array(MogiOptionSchema).optional(),
      answer: z.number().min(1).max(5).optional(),
      explanation: MogiExplanationUpdateSchema.optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const { id, ...fields } = input;
      const [existing] = await ctx.db
        .select({ explanation: mogiQuestions.explanation })
        .from(mogiQuestions)
        .where(eq(mogiQuestions.id, id))
        .limit(1);
      if (!existing) throw new TRPCError({ code: "NOT_FOUND", message: "Soal tidak ditemukan" });
      const mergedExplanation = fields.explanation === undefined
        ? undefined
        : { ...normalizeMogiExplanation(existing.explanation), ...fields.explanation };
      const sanitizedFields = {
        ...fields,
        theme: fields.theme === undefined ? undefined : sanitizeMogiPlainText(fields.theme),
        caseStudy: fields.caseStudy === undefined ? undefined : fields.caseStudy ? sanitizeMogiRichHtml(fields.caseStudy) : null,
        questionJa: fields.questionJa === undefined ? undefined : sanitizeMogiRichHtml(fields.questionJa),
        questionTranslationId: fields.questionTranslationId === undefined ? undefined : sanitizeMogiRichHtml(fields.questionTranslationId),
        options: fields.options === undefined ? undefined : sanitizeMogiOptions(fields.options),
        explanation: mergedExplanation === undefined ? undefined : sanitizeMogiExplanation(mergedExplanation),
      };
      await ctx.db
        .update(mogiQuestions)
        .set({ ...sanitizedFields, updatedAt: new Date() } as Partial<typeof mogiQuestions.$inferInsert>)
        .where(eq(mogiQuestions.id, id));
      return { ok: true };
    }),

  // ── Delete question ───────────────────────────────────────────────────────
  bulkArchiveQuestions: adminProcedure
    .input(z.object({ ids: z.array(z.string().uuid()).min(1).max(200) }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .update(mogiQuestions)
        .set({ isArchived: true, archivedAt: new Date(), archivedBy: ctx.session.user.id, updatedAt: new Date() })
        .where(inArray(mogiQuestions.id, input.ids));
      return { ok: true, archived: input.ids.length };
    }),

  deleteQuestion: adminProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      const [question] = await ctx.db
        .select({ id: mogiQuestions.id, number: mogiQuestions.number, isArchived: mogiQuestions.isArchived })
        .from(mogiQuestions)
        .where(eq(mogiQuestions.id, input.id))
        .limit(1);

      if (!question) throw new TRPCError({ code: "NOT_FOUND", message: "Soal tidak ditemukan" });

      const [usage] = await ctx.db
        .select({
          answerCount: count(),
          attemptCount: sql<number>`count(distinct ${mogiUserAnswers.sessionId})`,
        })
        .from(mogiUserAnswers)
        .where(eq(mogiUserAnswers.questionId, input.id));

      const answerCount = Number(usage?.answerCount ?? 0);
      const attemptCount = Number(usage?.attemptCount ?? 0);

      if (answerCount > 0) {
        await ctx.db
          .update(mogiQuestions)
          .set({
            isArchived: true,
            archivedAt: new Date(),
            archivedBy: ctx.session.user.id,
            updatedAt: new Date(),
          })
          .where(eq(mogiQuestions.id, input.id));
        return { ok: true, archived: true, answerCount, attemptCount };
      }

      await ctx.db.delete(mogiQuestions).where(eq(mogiQuestions.id, input.id));
      return { ok: true, archived: false, answerCount, attemptCount };
    }),

  // ── Import full exam from JSON ─────────────────────────────────────────────
  importFromJson: adminProcedure
    .input(z.object({
      examId: z.string().min(1),
      round: z.string().min(1),
      title: z.string().min(1),
      source: z.string().default("中央法規"),
      passingScore: z.number().default(75),
      sections: z.array(z.object({
        id: z.string(),
        label: z.string(),
        range: z.string(),
      })),
      questions: z.array(z.object({
        number: z.number(),
        part: z.number().default(1),
        section_id: z.string(),
        theme: z.string().default(""),
        case_study: z.string().nullable().default(null),
        question_ja: z.string(),
        question_translation_id: z.string().default(""),
        options: z.array(MogiOptionSchema),
        answer: z.number().min(1).max(5),
        answer_circle: z.string().default(""),
        explanation: MogiExplanationSchema,
      })),
    }))
    .mutation(async ({ ctx, input }) => {
      const { examId, round, title, source, passingScore, sections, questions } = input;

      // Upsert exam
      await ctx.db
        .insert(mogiExams)
        .values({
          id: examId,
          round,
          title,
          source,
          totalQuestions: questions.length,
          passingScore,
          isActive: false,
        })
        .onConflictDoUpdate({
          target: mogiExams.id,
          set: { round, title, source, totalQuestions: questions.length, passingScore, updatedAt: new Date() },
        });

      // Upsert sections
      for (let i = 0; i < sections.length; i++) {
        const sec = sections[i];
        const sectionId = `${examId}-${sec.id}`;
        await ctx.db
          .insert(mogiSections)
          .values({ id: sectionId, examId, sectionKey: sec.id, label: sec.label, range: sec.range, orderIndex: i })
          .onConflictDoUpdate({
            target: mogiSections.id,
            set: { label: sec.label, range: sec.range, orderIndex: i },
          });
      }

      // Insert questions in batches
      const BATCH = 25;
      let inserted = 0;
      for (let i = 0; i < questions.length; i += BATCH) {
        const batch = questions.slice(i, i + BATCH);
        await ctx.db.insert(mogiQuestions).values(
          batch.map((q) => ({
            examId,
            sectionId: `${examId}-${q.section_id}`,
            number: q.number,
            part: q.part,
            theme: q.theme,
            caseStudy: q.case_study,
            questionJa: q.question_ja,
            questionTranslationId: q.question_translation_id,
            options: q.options as MogiOption[],
            answer: q.answer,
            answerCircle: q.answer_circle,
            explanation: q.explanation as MogiExplanation,
          }))
        ).onConflictDoUpdate({
          target: [mogiQuestions.examId, mogiQuestions.number],
          set: {
            theme: sql`excluded.theme`,
            caseStudy: sql`excluded.case_study`,
            questionJa: sql`excluded.question_ja`,
            questionTranslationId: sql`excluded.question_translation_id`,
            options: sql`excluded.options`,
            answer: sql`excluded.answer`,
            answerCircle: sql`excluded.answer_circle`,
            explanation: sql`excluded.explanation`,
            updatedAt: new Date(),
          },
        });
        inserted += batch.length;
      }

      return { ok: true, examId, sectionsInserted: sections.length, questionsInserted: inserted };
    }),

  // ── Get sections for exam (with question counts) ──────────────────────────
  getSections: adminProcedure
    .input(z.object({ examId: z.string() }))
    .query(async ({ ctx, input }) => {
      const [sections, counts] = await Promise.all([
        ctx.db.select().from(mogiSections).where(eq(mogiSections.examId, input.examId)).orderBy(asc(mogiSections.orderIndex)),
        ctx.db.select({ sectionId: mogiQuestions.sectionId, total: count() }).from(mogiQuestions).where(and(eq(mogiQuestions.examId, input.examId), eq(mogiQuestions.isArchived, false))).groupBy(mogiQuestions.sectionId),
      ]);
      return sections.map((s) => ({
        ...s,
        questionCount: counts.find((c) => c.sectionId === s.id)?.total ?? 0,
      }));
    }),
});
