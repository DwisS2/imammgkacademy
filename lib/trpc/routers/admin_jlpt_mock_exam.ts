import { and, asc, desc, eq, ilike, or, sql } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { alias } from "drizzle-orm/pg-core";
import { adminProcedure, router } from "../trpc";
import { jlptMockExams, jlptMockExamAnswers, jlptMockExamAttempts, jlptMockExamAttemptQuestions, jlptMockExamQuestionOverrides, jlptMockExamQuestionReports } from "@/db/schema/jlpt_mock_exams";
import { nihonezQuestions } from "@/db/schema/nihonez_questions";
import { users } from "@/db/schema/users";
import { sanitizeExplanationHtml } from "@/lib/jlpt/explanation-format";

export const adminJlptMockExamRouter = router({
  listExams: adminProcedure.query(({ ctx }) => ctx.db.select().from(jlptMockExams).orderBy(jlptMockExams.level, jlptMockExams.orderIndex)),

  listExamPackages: adminProcedure.input(z.object({
    search: z.string().trim().max(120).default(""),
    level: z.enum(["N1", "N2", "N3", "N4", "N5"]).optional(),
    status: z.enum(["draft", "published"]).optional(),
    year: z.string().regex(/^20\d{2}$/).optional(),
    period: z.enum(["july", "december"]).optional(),
    sort: z.enum(["updated_desc", "updated_asc", "title_asc", "level_asc", "attempts_desc"]).default("updated_desc"),
    page: z.number().int().min(1).default(1),
    pageSize: z.number().int().min(1).max(50).default(10),
  })).query(async ({ ctx, input }) => {
    const examPackages = alias(jlptMockExams, "exam_package");
    const conditions = [];
    if (input.search) conditions.push(ilike(examPackages.title, `%${input.search}%`));
    if (input.level) conditions.push(eq(examPackages.level, input.level));
    if (input.status) conditions.push(eq(examPackages.status, input.status));
    if (input.year) conditions.push(ilike(examPackages.title, `%${input.year}%`));
    if (input.period) {
      conditions.push(input.period === "july"
        ? or(ilike(examPackages.title, "%july%"), ilike(examPackages.title, "%juli%"))!
        : or(ilike(examPackages.title, "%december%"), ilike(examPackages.title, "%desember%"))!);
    }
    const where = conditions.length ? and(...conditions) : undefined;
    const outerExamId = sql.raw(`"exam_package"."id"`);
    const outerSourceUrl = sql.raw(`"exam_package"."source_url"`);
    const attemptCount = sql<number>`(select count(*)::int from ${jlptMockExamAttempts} a where a.exam_id = ${outerExamId})`;
    const orderBy = input.sort === "updated_asc"
      ? asc(examPackages.updatedAt)
      : input.sort === "title_asc"
        ? asc(examPackages.title)
        : input.sort === "level_asc"
          ? asc(examPackages.level)
          : input.sort === "attempts_desc"
            ? desc(attemptCount)
            : desc(examPackages.updatedAt);
    const [items, countRows, summaryRows] = await Promise.all([
      ctx.db.select({
        exam: examPackages,
        actualQuestionCount: sql<number>`(select count(*)::int from ${nihonezQuestions} q where q.test_url = ${outerSourceUrl})`,
        attemptCount,
        completedAttempts: sql<number>`(select count(*)::int from ${jlptMockExamAttempts} a where a.exam_id = ${outerExamId} and a.status = 'completed')`,
        explanationCount: sql<number>`(select count(*)::int from ${nihonezQuestions} q left join ${jlptMockExamQuestionOverrides} o on o.question_id = q.id where q.test_url = ${outerSourceUrl} and nullif(trim(coalesce(o.explanation, q.explanation_id, q.explanation)), '') is not null)`,
        answerCount: sql<number>`(select count(*)::int from ${nihonezQuestions} q left join ${jlptMockExamQuestionOverrides} o on o.question_id = q.id where q.test_url = ${outerSourceUrl} and coalesce(o.correct_answer, q.correct_answer) ~ '^[A-D]$')`,
        audioCount: sql<number>`(select count(*)::int from ${nihonezQuestions} q left join ${jlptMockExamQuestionOverrides} o on o.question_id = q.id where q.test_url = ${outerSourceUrl} and coalesce(o.audio_url, q.audio_url) is not null)`,
        listeningCount: sql<number>`(select count(*)::int from ${nihonezQuestions} q left join ${jlptMockExamQuestionOverrides} o on o.question_id = q.id where q.test_url = ${outerSourceUrl} and coalesce(o.section_code, q.section_code) = 'listening')`,
        openReports: sql<number>`(select count(*)::int from ${jlptMockExamQuestionReports} r inner join ${nihonezQuestions} q on q.id = r.question_id where q.test_url = ${outerSourceUrl} and r.status = 'open')`,
      }).from(examPackages).where(where).orderBy(orderBy, asc(examPackages.id)).limit(input.pageSize).offset((input.page - 1) * input.pageSize),
      ctx.db.select({ count: sql<number>`count(*)::int` }).from(examPackages).where(where),
      ctx.db.select({
        total: sql<number>`count(*)::int`,
        published: sql<number>`count(*) filter (where ${jlptMockExams.status} = 'published')::int`,
        draft: sql<number>`count(*) filter (where ${jlptMockExams.status} = 'draft')::int`,
        attempts: sql<number>`(select count(*)::int from ${jlptMockExamAttempts})`,
      }).from(jlptMockExams),
    ]);
    return {
      items,
      total: countRows[0]?.count ?? 0,
      page: input.page,
      pageSize: input.pageSize,
      summary: summaryRows[0] ?? { total: 0, published: 0, draft: 0, attempts: 0 },
    };
  }),

  getExamOverview: adminProcedure.input(z.object({ examId: z.string().min(1).max(240) })).query(async ({ ctx, input }) => {
    const [exam] = await ctx.db.select().from(jlptMockExams).where(eq(jlptMockExams.id, input.examId)).limit(1);
    if (!exam) throw new TRPCError({ code: "NOT_FOUND", message: "Paket ujian tidak ditemukan" });
    const [counts, sections, latestAttempt] = await Promise.all([
      ctx.db.select({
        totalQuestions: sql<number>`count(*)::int`,
        publishedQuestions: sql<number>`count(*) filter (where coalesce(${jlptMockExamQuestionOverrides.status}, ${nihonezQuestions.status}) = 'published')::int`,
        explanations: sql<number>`count(*) filter (where nullif(trim(coalesce(${jlptMockExamQuestionOverrides.explanation}, ${nihonezQuestions.explanationId}, ${nihonezQuestions.explanation})), '') is not null)::int`,
        answers: sql<number>`count(*) filter (where coalesce(${jlptMockExamQuestionOverrides.correctAnswer}, ${nihonezQuestions.correctAnswer}) ~ '^[A-D]$')::int`,
        media: sql<number>`count(*) filter (where coalesce(${jlptMockExamQuestionOverrides.audioUrl}, ${nihonezQuestions.audioUrl}) is not null or jsonb_array_length(coalesce(${jlptMockExamQuestionOverrides.imageUrls}, ${nihonezQuestions.imageUrls}, '[]'::jsonb)) > 0)::int`,
        listening: sql<number>`count(*) filter (where coalesce(${jlptMockExamQuestionOverrides.sectionCode}, ${nihonezQuestions.sectionCode}) = 'listening')::int`,
        listeningWithAudio: sql<number>`count(*) filter (where coalesce(${jlptMockExamQuestionOverrides.sectionCode}, ${nihonezQuestions.sectionCode}) = 'listening' and coalesce(${jlptMockExamQuestionOverrides.audioUrl}, ${nihonezQuestions.audioUrl}) is not null)::int`,
        attempts: sql<number>`(select count(*)::int from ${jlptMockExamAttempts} a where a.exam_id = ${exam.id})`,
        completedAttempts: sql<number>`(select count(*)::int from ${jlptMockExamAttempts} a where a.exam_id = ${exam.id} and a.status = 'completed')`,
        openReports: sql<number>`(select count(*)::int from ${jlptMockExamQuestionReports} r inner join ${nihonezQuestions} rq on rq.id = r.question_id where rq.test_url = ${exam.sourceUrl} and r.status = 'open')`,
      }).from(nihonezQuestions).leftJoin(jlptMockExamQuestionOverrides, eq(jlptMockExamQuestionOverrides.questionId, nihonezQuestions.id)).where(eq(nihonezQuestions.testUrl, exam.sourceUrl)),
      ctx.db.select({
        sectionCode: sql<string>`case
          when lower(${nihonezQuestions.sectionName}) in ('vocabulary', 'grammar', 'language knowledge') then 'language_knowledge'
          when lower(${nihonezQuestions.sectionName}) = 'reading' then 'reading'
          when lower(${nihonezQuestions.sectionName}) = 'listening' then 'listening'
          else coalesce(${jlptMockExamQuestionOverrides.sectionCode}, ${nihonezQuestions.sectionCode}, 'unmapped')
        end`,
        count: sql<number>`count(*)::int`,
      }).from(nihonezQuestions).leftJoin(jlptMockExamQuestionOverrides, eq(jlptMockExamQuestionOverrides.questionId, nihonezQuestions.id))
        .where(eq(nihonezQuestions.testUrl, exam.sourceUrl))
        .groupBy(sql`case
          when lower(${nihonezQuestions.sectionName}) in ('vocabulary', 'grammar', 'language knowledge') then 'language_knowledge'
          when lower(${nihonezQuestions.sectionName}) = 'reading' then 'reading'
          when lower(${nihonezQuestions.sectionName}) = 'listening' then 'listening'
          else coalesce(${jlptMockExamQuestionOverrides.sectionCode}, ${nihonezQuestions.sectionCode}, 'unmapped')
        end`),
      ctx.db.select({ at: jlptMockExamAttempts.lastActivityAt }).from(jlptMockExamAttempts)
        .where(eq(jlptMockExamAttempts.examId, exam.id)).orderBy(desc(jlptMockExamAttempts.lastActivityAt)).limit(1),
    ]);
    return { exam, counts: counts[0], sections, latestActivityAt: latestAttempt[0]?.at ?? exam.updatedAt };
  }),

  updateExamSettings: adminProcedure.input(z.object({
    id: z.string().min(1).max(240),
    title: z.string().trim().min(1).max(240),
    sectionDurations: z.record(z.string(), z.number().int().min(60).max(14_400)),
  })).mutation(async ({ ctx, input }) => {
    const [exam] = await ctx.db.update(jlptMockExams).set({
      title: input.title,
      sectionDurations: input.sectionDurations,
      updatedAt: new Date(),
    }).where(eq(jlptMockExams.id, input.id)).returning();
    if (!exam) throw new TRPCError({ code: "NOT_FOUND", message: "Paket ujian tidak ditemukan" });
    return exam;
  }),

  setExamStatus: adminProcedure.input(z.object({
    id: z.string().min(1).max(240),
    status: z.enum(["draft", "published"]),
  })).mutation(async ({ ctx, input }) => {
    const [exam] = await ctx.db.update(jlptMockExams).set({ status: input.status, updatedAt: new Date() })
      .where(eq(jlptMockExams.id, input.id)).returning();
    if (!exam) throw new TRPCError({ code: "NOT_FOUND", message: "Paket ujian tidak ditemukan" });
    return exam;
  }),

  updateExam: adminProcedure.input(z.object({
    id: z.string(), title: z.string().min(1), status: z.enum(["draft", "published"]),
    sectionDurations: z.record(z.string(), z.number().int().min(60)),
  })).mutation(async ({ ctx, input }) => {
    const [exam] = await ctx.db.update(jlptMockExams).set({ title: input.title, status: input.status, sectionDurations: input.sectionDurations, updatedAt: new Date() }).where(eq(jlptMockExams.id, input.id)).returning();
    return exam;
  }),

  listQuestions: adminProcedure.input(z.object({ examId: z.string(), search: z.string().optional(), status: z.string().optional() })).query(async ({ ctx, input }) => {
    const [exam] = await ctx.db.select().from(jlptMockExams).where(eq(jlptMockExams.id, input.examId)).limit(1);
    if (!exam) return [];
    const conditions = [eq(nihonezQuestions.testUrl, exam.sourceUrl)];
    if (input.search) conditions.push(ilike(nihonezQuestions.questionText, `%${input.search}%`));
    if (input.status) conditions.push(eq(nihonezQuestions.status, input.status));
    return ctx.db.select({ question: nihonezQuestions, override: jlptMockExamQuestionOverrides }).from(nihonezQuestions).leftJoin(jlptMockExamQuestionOverrides, eq(jlptMockExamQuestionOverrides.questionId, nihonezQuestions.id)).where(and(...conditions)).orderBy(nihonezQuestions.orderIndex);
  }),

  listExamQuestions: adminProcedure.input(z.object({
    examId: z.string().min(1).max(240),
    search: z.string().trim().max(120).default(""),
    section: z.string().trim().max(80).optional(),
    subsection: z.string().trim().max(160).optional(),
    explanation: z.enum(["complete", "missing"]).optional(),
    answer: z.enum(["complete", "missing"]).optional(),
    media: z.enum(["available", "missing"]).optional(),
    issuesOnly: z.boolean().default(false),
    sort: z.enum(["source", "updated_desc"]).default("source"),
    page: z.number().int().min(1).default(1),
    pageSize: z.number().int().min(1).max(100).default(25),
  })).query(async ({ ctx, input }) => {
    const [exam] = await ctx.db.select().from(jlptMockExams).where(eq(jlptMockExams.id, input.examId)).limit(1);
    if (!exam) throw new TRPCError({ code: "NOT_FOUND", message: "Paket ujian tidak ditemukan" });
    const effectiveText = sql<string>`coalesce(${jlptMockExamQuestionOverrides.questionText}, ${nihonezQuestions.questionText})`;
    const effectiveSection = sql<string>`coalesce(${jlptMockExamQuestionOverrides.sectionCode}, ${nihonezQuestions.sectionCode})`;
    const adminSection = sql<string>`case
      when lower(${nihonezQuestions.sectionName}) in ('vocabulary', 'grammar', 'language knowledge') then 'language_knowledge'
      when lower(${nihonezQuestions.sectionName}) = 'reading' then 'reading'
      when lower(${nihonezQuestions.sectionName}) = 'listening' then 'listening'
      else coalesce(${jlptMockExamQuestionOverrides.sectionCode}, ${nihonezQuestions.sectionCode}, 'unmapped')
    end`;
    const effectiveSubsection = sql<string>`coalesce(${jlptMockExamQuestionOverrides.subsectionName}, ${nihonezQuestions.subsectionName})`;
    const effectiveAnswer = sql<string>`coalesce(${jlptMockExamQuestionOverrides.correctAnswer}, ${nihonezQuestions.correctAnswer})`;
    const effectiveExplanation = sql<string>`coalesce(${jlptMockExamQuestionOverrides.explanation}, ${nihonezQuestions.explanationId}, ${nihonezQuestions.explanation})`;
    const effectiveAudio = sql<string>`coalesce(${jlptMockExamQuestionOverrides.audioUrl}, ${nihonezQuestions.audioUrl})`;
    const effectiveImages = sql<string[]>`coalesce(${jlptMockExamQuestionOverrides.imageUrls}, ${nihonezQuestions.imageUrls}, '[]'::jsonb)`;
    const conditions = [eq(nihonezQuestions.testUrl, exam.sourceUrl)];
    if (input.search) conditions.push(sql`${effectiveText} ilike ${`%${input.search}%`}`);
    if (input.section) conditions.push(sql`${adminSection} = ${input.section}`);
    if (input.subsection) conditions.push(sql`${effectiveSubsection} = ${input.subsection}`);
    if (input.explanation) conditions.push(input.explanation === "complete"
      ? sql`nullif(trim(${effectiveExplanation}), '') is not null`
      : sql`nullif(trim(${effectiveExplanation}), '') is null`);
    if (input.answer) conditions.push(input.answer === "complete"
      ? sql`${effectiveAnswer} ~ '^[A-D]$'`
      : sql`(${effectiveAnswer} is null or not (${effectiveAnswer} ~ '^[A-D]$'))`);
    if (input.media) conditions.push(input.media === "available"
      ? sql`(${effectiveAudio} is not null or jsonb_array_length(${effectiveImages}) > 0)`
      : sql`(${effectiveAudio} is null and jsonb_array_length(${effectiveImages}) = 0)`);
    if (input.issuesOnly) conditions.push(sql`(
      nullif(trim(${effectiveExplanation}), '') is null
      or ${effectiveAnswer} is null
      or not (${effectiveAnswer} ~ '^[A-D]$')
      or (${effectiveSection} = 'listening' and ${effectiveAudio} is null)
    )`);
    const where = and(...conditions);
    const updatedAt = sql<Date>`coalesce(${jlptMockExamQuestionOverrides.updatedAt}, ${nihonezQuestions.scrapedAt})`;
    const baseSelect = {
      id: nihonezQuestions.id,
      questionNumber: nihonezQuestions.questionNumber,
      questionText: effectiveText,
      questionHtml: sql<string | null>`coalesce(${jlptMockExamQuestionOverrides.questionHtml}, ${nihonezQuestions.questionHtml})`,
      options: sql<string[]>`coalesce(${jlptMockExamQuestionOverrides.options}, ${nihonezQuestions.options})`,
      optionsHtml: sql<string[] | null>`coalesce(${jlptMockExamQuestionOverrides.optionsHtml}, ${nihonezQuestions.optionsHtml})`,
      correctAnswer: effectiveAnswer,
      explanation: effectiveExplanation,
      passageHtml: sql<string | null>`coalesce(${jlptMockExamQuestionOverrides.passageHtml}, ${nihonezQuestions.passageHtml})`,
      imageUrls: effectiveImages,
      audioUrl: effectiveAudio,
      status: sql<string>`coalesce(${jlptMockExamQuestionOverrides.status}, ${nihonezQuestions.status})`,
      sectionCode: effectiveSection,
      adminSection,
      sectionName: nihonezQuestions.sectionName,
      subsectionName: effectiveSubsection,
      subsectionOrder: sql<number | null>`coalesce(${jlptMockExamQuestionOverrides.subsectionOrder}, ${nihonezQuestions.subsectionOrder})`,
      orderIndex: sql<number | null>`coalesce(${jlptMockExamQuestionOverrides.orderIndex}, ${nihonezQuestions.orderIndex})`,
      updatedAt,
      hasOverride: sql<boolean>`${jlptMockExamQuestionOverrides.questionId} is not null`,
    };
    const [items, countRows, facets] = await Promise.all([
      ctx.db.select(baseSelect).from(nihonezQuestions)
        .leftJoin(jlptMockExamQuestionOverrides, eq(jlptMockExamQuestionOverrides.questionId, nihonezQuestions.id))
        .where(where)
        .orderBy(input.sort === "updated_desc" ? desc(updatedAt) : asc(sql`coalesce(${jlptMockExamQuestionOverrides.orderIndex}, ${nihonezQuestions.orderIndex}, 2147483647)`), asc(nihonezQuestions.id))
        .limit(input.pageSize).offset((input.page - 1) * input.pageSize),
      ctx.db.select({ count: sql<number>`count(*)::int` }).from(nihonezQuestions)
        .leftJoin(jlptMockExamQuestionOverrides, eq(jlptMockExamQuestionOverrides.questionId, nihonezQuestions.id)).where(where),
      ctx.db.select({
        sectionCode: adminSection,
        subsectionName: effectiveSubsection,
      }).from(nihonezQuestions)
        .leftJoin(jlptMockExamQuestionOverrides, eq(jlptMockExamQuestionOverrides.questionId, nihonezQuestions.id))
        .where(eq(nihonezQuestions.testUrl, exam.sourceUrl))
        .groupBy(adminSection, effectiveSubsection)
        .orderBy(adminSection, effectiveSubsection),
    ]);
    return { items, total: countRows[0]?.count ?? 0, page: input.page, pageSize: input.pageSize, facets };
  }),

  getExamQuestion: adminProcedure.input(z.object({
    examId: z.string().min(1).max(240),
    questionId: z.string().min(1).max(240),
  })).query(async ({ ctx, input }) => {
    const [row] = await ctx.db.select({ exam: jlptMockExams, question: nihonezQuestions, override: jlptMockExamQuestionOverrides })
      .from(jlptMockExams)
      .innerJoin(nihonezQuestions, eq(nihonezQuestions.testUrl, jlptMockExams.sourceUrl))
      .leftJoin(jlptMockExamQuestionOverrides, eq(jlptMockExamQuestionOverrides.questionId, nihonezQuestions.id))
      .where(and(eq(jlptMockExams.id, input.examId), eq(nihonezQuestions.id, input.questionId))).limit(1);
    if (!row) throw new TRPCError({ code: "NOT_FOUND", message: "Soal tidak ditemukan dalam paket ini" });
    return row;
  }),

  listExamAttempts: adminProcedure.input(z.object({
    examId: z.string().min(1).max(240),
    search: z.string().trim().max(120).default(""),
    status: z.enum(["active", "completed", "abandoned"]).optional(),
    page: z.number().int().min(1).default(1),
    pageSize: z.number().int().min(1).max(50).default(20),
  })).query(async ({ ctx, input }) => {
    const conditions = [eq(jlptMockExamAttempts.examId, input.examId)];
    if (input.status) conditions.push(eq(jlptMockExamAttempts.status, input.status));
    if (input.search) conditions.push(or(ilike(users.name, `%${input.search}%`), ilike(users.email, `%${input.search}%`))!);
    const where = and(...conditions);
    const [items, countRows] = await Promise.all([
      ctx.db.select({ attempt: jlptMockExamAttempts, userName: users.name, userEmail: users.email })
        .from(jlptMockExamAttempts).innerJoin(users, eq(jlptMockExamAttempts.userId, users.id))
        .where(where).orderBy(desc(jlptMockExamAttempts.startedAt))
        .limit(input.pageSize).offset((input.page - 1) * input.pageSize),
      ctx.db.select({ count: sql<number>`count(*)::int` }).from(jlptMockExamAttempts)
        .innerJoin(users, eq(jlptMockExamAttempts.userId, users.id)).where(where),
    ]);
    return { items, total: countRows[0]?.count ?? 0, page: input.page, pageSize: input.pageSize };
  }),

  listExamReports: adminProcedure.input(z.object({
    examId: z.string().min(1).max(240),
    status: z.enum(["open", "resolved", "dismissed"]).optional(),
    page: z.number().int().min(1).default(1),
    pageSize: z.number().int().min(1).max(50).default(20),
  })).query(async ({ ctx, input }) => {
    const [exam] = await ctx.db.select({ sourceUrl: jlptMockExams.sourceUrl }).from(jlptMockExams)
      .where(eq(jlptMockExams.id, input.examId)).limit(1);
    if (!exam) throw new TRPCError({ code: "NOT_FOUND", message: "Paket ujian tidak ditemukan" });
    const conditions = [eq(nihonezQuestions.testUrl, exam.sourceUrl)];
    if (input.status) conditions.push(eq(jlptMockExamQuestionReports.status, input.status));
    const where = and(...conditions);
    const [items, countRows] = await Promise.all([
      ctx.db.select({
        report: jlptMockExamQuestionReports,
        questionText: nihonezQuestions.questionText,
        questionNumber: nihonezQuestions.questionNumber,
        reporter: users.email,
      }).from(jlptMockExamQuestionReports)
        .innerJoin(nihonezQuestions, eq(jlptMockExamQuestionReports.questionId, nihonezQuestions.id))
        .innerJoin(users, eq(jlptMockExamQuestionReports.userId, users.id))
        .where(where).orderBy(desc(jlptMockExamQuestionReports.createdAt))
        .limit(input.pageSize).offset((input.page - 1) * input.pageSize),
      ctx.db.select({ count: sql<number>`count(*)::int` }).from(jlptMockExamQuestionReports)
        .innerJoin(nihonezQuestions, eq(jlptMockExamQuestionReports.questionId, nihonezQuestions.id)).where(where),
    ]);
    return { items, total: countRows[0]?.count ?? 0, page: input.page, pageSize: input.pageSize };
  }),

  saveOverride: adminProcedure.input(z.object({
    questionId: z.string(), questionText: z.string().nullable(), questionHtml: z.string().nullable(),
    options: z.array(z.string()).min(2).nullable(), optionsHtml: z.array(z.string()).min(2).nullable(), correctAnswer: z.enum(["A", "B", "C", "D"]).nullable(),
    explanation: z.string().nullable(), passageHtml: z.string().nullable(), imageUrls: z.array(z.string()).nullable(),
    audioUrl: z.string().nullable(), status: z.enum(["imported", "reviewed", "published", "archived"]).nullable(),
    sectionCode: z.string().nullable(), subsectionName: z.string().nullable(), subsectionOrder: z.number().int().nullable(), orderIndex: z.number().int().nullable(),
  })).mutation(async ({ ctx, input }) => {
    const values = {
      ...input,
      explanation: input.explanation ? sanitizeExplanationHtml(input.explanation) : input.explanation,
      questionHtml: input.questionHtml ? sanitizeExplanationHtml(input.questionHtml) : input.questionHtml,
      optionsHtml: input.optionsHtml ? input.optionsHtml.map((html) => sanitizeExplanationHtml(html)) : input.optionsHtml,
      passageHtml: input.passageHtml ? sanitizeExplanationHtml(input.passageHtml) : input.passageHtml,
      updatedBy: ctx.user.id,
      updatedAt: new Date(),
    };
    await ctx.db.insert(jlptMockExamQuestionOverrides).values(values).onConflictDoUpdate({ target: jlptMockExamQuestionOverrides.questionId, set: values });
    return { saved: true };
  }),

  clearOverride: adminProcedure.input(z.object({ questionId: z.string() })).mutation(async ({ ctx, input }) => {
    await ctx.db.delete(jlptMockExamQuestionOverrides).where(eq(jlptMockExamQuestionOverrides.questionId, input.questionId));
    return { cleared: true };
  }),

  listAttempts: adminProcedure.input(z.object({
    examId: z.string().optional(),
    status: z.enum(["active", "completed", "abandoned"]).optional(),
  }).optional()).query(async ({ ctx, input }) => {
    const query = ctx.db.select({ attempt: jlptMockExamAttempts, exam: jlptMockExams, userName: users.name, userEmail: users.email }).from(jlptMockExamAttempts).innerJoin(jlptMockExams, eq(jlptMockExamAttempts.examId, jlptMockExams.id)).innerJoin(users, eq(jlptMockExamAttempts.userId, users.id));
    const conditions = [];
    if (input?.examId) conditions.push(eq(jlptMockExamAttempts.examId, input.examId));
    if (input?.status) conditions.push(eq(jlptMockExamAttempts.status, input.status));
    return conditions.length
      ? query.where(and(...conditions)).orderBy(desc(jlptMockExamAttempts.startedAt)).limit(200)
      : query.orderBy(desc(jlptMockExamAttempts.startedAt)).limit(200);
  }),

  attemptDetail: adminProcedure.input(z.object({ attemptId: z.string().uuid() })).query(async ({ ctx, input }) => {
    const [header] = await ctx.db.select({ attempt: jlptMockExamAttempts, exam: jlptMockExams, userName: users.name, userEmail: users.email })
      .from(jlptMockExamAttempts)
      .innerJoin(jlptMockExams, eq(jlptMockExamAttempts.examId, jlptMockExams.id))
      .innerJoin(users, eq(jlptMockExamAttempts.userId, users.id))
      .where(eq(jlptMockExamAttempts.id, input.attemptId)).limit(1);
    if (!header) return null;
    const questions = await ctx.db.select({ question: jlptMockExamAttemptQuestions, answer: jlptMockExamAnswers })
      .from(jlptMockExamAttemptQuestions)
      .leftJoin(jlptMockExamAnswers, eq(jlptMockExamAnswers.attemptQuestionId, jlptMockExamAttemptQuestions.id))
      .where(eq(jlptMockExamAttemptQuestions.attemptId, input.attemptId))
      .orderBy(jlptMockExamAttemptQuestions.orderIndex);
    return { ...header, questions };
  }),

  abandonAttempt: adminProcedure.input(z.object({ attemptId: z.string().uuid() })).mutation(async ({ ctx, input }) => {
    await ctx.db.update(jlptMockExamAttempts).set({ status: "abandoned", abandonedAt: new Date() }).where(and(eq(jlptMockExamAttempts.id, input.attemptId), eq(jlptMockExamAttempts.status, "active")));
    return { abandoned: true };
  }),

  listReports: adminProcedure.input(z.object({ status: z.string().default("open") }).optional()).query(async ({ ctx, input }) => ctx.db.select({ report: jlptMockExamQuestionReports, questionText: nihonezQuestions.questionText, examTitle: nihonezQuestions.testName, reporter: users.email }).from(jlptMockExamQuestionReports).innerJoin(nihonezQuestions, eq(jlptMockExamQuestionReports.questionId, nihonezQuestions.id)).innerJoin(users, eq(jlptMockExamQuestionReports.userId, users.id)).where(eq(jlptMockExamQuestionReports.status, input?.status ?? "open")).orderBy(desc(jlptMockExamQuestionReports.createdAt))),

  resolveReport: adminProcedure.input(z.object({ reportId: z.string().uuid(), status: z.enum(["resolved", "dismissed"]) })).mutation(async ({ ctx, input }) => {
    await ctx.db.update(jlptMockExamQuestionReports).set({ status: input.status, resolvedBy: ctx.user.id, resolvedAt: new Date() }).where(eq(jlptMockExamQuestionReports.id, input.reportId));
    return { resolved: true };
  }),

  stats: adminProcedure.query(async ({ ctx }) => {
    const [result] = await ctx.db.select({ exams: sql<number>`count(distinct ${jlptMockExams.id})`, attempts: sql<number>`count(distinct ${jlptMockExamAttempts.id})` }).from(jlptMockExams).leftJoin(jlptMockExamAttempts, eq(jlptMockExamAttempts.examId, jlptMockExams.id));
    return result;
  }),
});
