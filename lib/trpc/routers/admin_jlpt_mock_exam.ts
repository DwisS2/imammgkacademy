import { and, desc, eq, ilike, sql } from "drizzle-orm";
import { z } from "zod";
import { adminProcedure, router } from "../trpc";
import { jlptMockExams, jlptMockExamAnswers, jlptMockExamAttempts, jlptMockExamAttemptQuestions, jlptMockExamQuestionOverrides, jlptMockExamQuestionReports } from "@/db/schema/jlpt_mock_exams";
import { nihonezQuestions } from "@/db/schema/nihonez_questions";
import { users } from "@/db/schema/users";
import { sanitizeExplanationHtml } from "@/lib/jlpt/explanation-format";

export const adminJlptMockExamRouter = router({
  listExams: adminProcedure.query(({ ctx }) => ctx.db.select().from(jlptMockExams).orderBy(jlptMockExams.level, jlptMockExams.orderIndex)),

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
