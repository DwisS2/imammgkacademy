import { TRPCError } from "@trpc/server";
import { and, desc, eq, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import { HeadObjectCommand } from "@aws-sdk/client-s3";
import { router, jlptActiveProcedure } from "../trpc";
import { jlptMockExams, jlptMockExamAttempts, jlptMockExamAttemptQuestions, jlptMockExamAnswers, jlptMockExamQuestionBookmarks, jlptMockExamQuestionNotes, jlptMockExamQuestionOverrides, jlptMockExamQuestionReports, type MockExamSectionCode } from "@/db/schema/jlpt_mock_exams";
import { nihonezQuestions } from "@/db/schema/nihonez_questions";
import { r2 } from "@/lib/r2";

const modeSchema = z.enum(["exam", "practice"]);
const reportCategorySchema = z.enum(["typo", "wrong_answer", "bad_options", "broken_media", "other"]);
type AppDb = typeof import("@/db").db;

function effectiveQuestion(question: typeof nihonezQuestions.$inferSelect, override?: typeof jlptMockExamQuestionOverrides.$inferSelect) {
  return {
    ...question,
    questionText: override?.questionText ?? question.questionText,
    questionHtml: override?.questionHtml ?? question.questionHtml,
    options: override?.options ?? question.options,
    optionsHtml: override?.optionsHtml ?? question.optionsHtml,
    correctAnswer: override?.correctAnswer ?? question.correctAnswer,
    explanation: override?.explanation ?? question.explanation,
    passageHtml: override?.passageHtml ?? question.passageHtml,
    imageUrls: override?.imageUrls ?? question.imageUrls,
    audioUrl: override?.audioUrl ?? question.audioUrl,
    sectionCode: override?.sectionCode ?? question.sectionCode,
    subsectionName: override?.subsectionName ?? question.subsectionName,
    subsectionOrder: override?.subsectionOrder ?? question.subsectionOrder,
    orderIndex: override?.orderIndex ?? question.orderIndex,
    status: override?.status ?? question.status,
  };
}

async function ownedAttempt(ctx: { db: AppDb; user: { id: string } }, attemptId: string) {
  const [attempt] = await ctx.db.select().from(jlptMockExamAttempts).where(and(
    eq(jlptMockExamAttempts.id, attemptId),
    eq(jlptMockExamAttempts.userId, ctx.user.id),
  )).limit(1);
  if (!attempt) throw new TRPCError({ code: "NOT_FOUND", message: "Attempt tidak ditemukan" });
  return attempt;
}

async function completeAttempt(db: AppDb, attemptId: string) {
  const [summary] = await db.select({
    total: sql<number>`count(${jlptMockExamAttemptQuestions.id})`,
    answered: sql<number>`count(${jlptMockExamAnswers.id})`,
    correct: sql<number>`count(${jlptMockExamAnswers.id}) filter (where ${jlptMockExamAnswers.isCorrect} = true)`,
  }).from(jlptMockExamAttemptQuestions).leftJoin(
    jlptMockExamAnswers,
    eq(jlptMockExamAnswers.attemptQuestionId, jlptMockExamAttemptQuestions.id),
  ).where(eq(jlptMockExamAttemptQuestions.attemptId, attemptId));
  const total = Number(summary?.total ?? 0);
  const correct = Number(summary?.correct ?? 0);
  const [attempt] = await db.update(jlptMockExamAttempts).set({
    status: "completed",
    totalQuestions: total,
    answered: Number(summary?.answered ?? 0),
    correct,
    scorePercent: total ? Math.round((correct / total) * 100) : 0,
    completedAt: new Date(),
    lastActivityAt: new Date(),
  }).where(eq(jlptMockExamAttempts.id, attemptId)).returning();
  return attempt;
}

async function advanceExamSection(db: AppDb, attempt: typeof jlptMockExamAttempts.$inferSelect) {
  if (!attempt.currentSection || attempt.lockedSections.includes(attempt.currentSection)) return attempt;
  const rows = await db.select({ code: jlptMockExamAttemptQuestions.sectionCode, order: jlptMockExamAttemptQuestions.orderIndex })
    .from(jlptMockExamAttemptQuestions)
    .where(eq(jlptMockExamAttemptQuestions.attemptId, attempt.id))
    .orderBy(jlptMockExamAttemptQuestions.orderIndex);
  const ordered = [...new Set(rows.map((row) => row.code))];
  const nextSection = ordered[ordered.indexOf(attempt.currentSection) + 1] ?? null;
  const lockedSections = [...new Set([...attempt.lockedSections, attempt.currentSection])];
  if (!nextSection) return completeAttempt(db, attempt.id);
  const now = new Date();
  const [updated] = await db.update(jlptMockExamAttempts).set({
    lockedSections,
    currentSection: nextSection,
    sectionStartedAt: null,
    sectionDeadlineAt: null,
    breakStartedAt: now,
    breakDeadlineAt: new Date(now.getTime() + 5 * 60_000),
    lastActivityAt: now,
  }).where(eq(jlptMockExamAttempts.id, attempt.id)).returning();
  return updated;
}

async function reconcileAttempt(db: AppDb, attempt: typeof jlptMockExamAttempts.$inferSelect) {
  if (attempt.status !== "active") return attempt;
  const now = Date.now();
  if (attempt.mode === "practice" && now - attempt.lastActivityAt.getTime() >= 30 * 24 * 60 * 60_000) {
    const [updated] = await db.update(jlptMockExamAttempts).set({ status: "abandoned", abandonedAt: new Date() }).where(eq(jlptMockExamAttempts.id, attempt.id)).returning();
    return updated;
  }
  if (attempt.mode === "exam" && attempt.sectionDeadlineAt && attempt.sectionDeadlineAt.getTime() <= now) {
    return advanceExamSection(db, attempt);
  }
  if (attempt.mode === "exam" && attempt.breakDeadlineAt && attempt.breakDeadlineAt.getTime() <= now) {
    const [updated] = await db.update(jlptMockExamAttempts).set({ breakStartedAt: null, breakDeadlineAt: null, lastActivityAt: new Date() }).where(eq(jlptMockExamAttempts.id, attempt.id)).returning();
    return updated;
  }
  return attempt;
}

export const jlptMockExamRouter = router({
  listExams: jlptActiveProcedure.input(z.object({ level: z.string().optional() }).optional()).query(async ({ ctx, input }) => {
    const conditions = [eq(jlptMockExams.status, "published")];
    if (input?.level) conditions.push(eq(jlptMockExams.level, input.level));
    const exams = await ctx.db.select().from(jlptMockExams).where(and(...conditions)).orderBy(jlptMockExams.level, jlptMockExams.orderIndex);
    const active = await ctx.db.select().from(jlptMockExamAttempts).where(and(
      eq(jlptMockExamAttempts.userId, ctx.user.id),
      eq(jlptMockExamAttempts.status, "active"),
    ));
    const activeByExam = new Map(active.map((attempt) => [attempt.examId, attempt]));
    return exams.map((exam) => ({ ...exam, activeAttempt: activeByExam.get(exam.id) ?? null }));
  }),

  examDetail: jlptActiveProcedure.input(z.object({ examId: z.string() })).query(async ({ ctx, input }) => {
    const [exam] = await ctx.db.select().from(jlptMockExams).where(and(eq(jlptMockExams.id, input.examId), eq(jlptMockExams.status, "published"))).limit(1);
    if (!exam) throw new TRPCError({ code: "NOT_FOUND", message: "Paket ujian tidak ditemukan" });
    const sections = await ctx.db.select({
      code: nihonezQuestions.sectionCode,
      name: nihonezQuestions.sectionName,
      count: sql<number>`count(*)`,
    }).from(nihonezQuestions).where(and(
      eq(nihonezQuestions.testUrl, exam.sourceUrl),
      eq(nihonezQuestions.status, "published"),
    )).groupBy(nihonezQuestions.sectionCode, nihonezQuestions.sectionName).orderBy(sql`min(${nihonezQuestions.orderIndex})`);
    return { exam, sections };
  }),

  startAttempt: jlptActiveProcedure.input(z.object({ examId: z.string(), mode: modeSchema, restart: z.boolean().default(false) })).mutation(async ({ ctx, input }) => {
    const [exam] = await ctx.db.select().from(jlptMockExams).where(and(eq(jlptMockExams.id, input.examId), eq(jlptMockExams.status, "published"))).limit(1);
    if (!exam) throw new TRPCError({ code: "NOT_FOUND", message: "Paket ujian tidak ditemukan" });
    const [active] = await ctx.db.select().from(jlptMockExamAttempts).where(and(
      eq(jlptMockExamAttempts.userId, ctx.user.id), eq(jlptMockExamAttempts.examId, input.examId), eq(jlptMockExamAttempts.status, "active"),
    )).limit(1);
    if (active && !input.restart) return { attemptId: active.id, resumed: true };

    return ctx.db.transaction(async (tx) => {
      if (active) await tx.update(jlptMockExamAttempts).set({ status: "abandoned", abandonedAt: new Date() }).where(eq(jlptMockExamAttempts.id, active.id));
      const sourceRows = await tx.select({ question: nihonezQuestions, override: jlptMockExamQuestionOverrides }).from(nihonezQuestions).leftJoin(
        jlptMockExamQuestionOverrides,
        eq(jlptMockExamQuestionOverrides.questionId, nihonezQuestions.id),
      ).where(eq(nihonezQuestions.testUrl, exam.sourceUrl)).orderBy(nihonezQuestions.orderIndex);
      const questions = sourceRows.map(({ question, override }) => effectiveQuestion(question, override ?? undefined)).filter((question) => question.status === "published" && question.sectionCode);
      if (!questions.length) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Paket belum memiliki soal aktif" });
      const firstSection = questions[0].sectionCode as MockExamSectionCode;
      const [attempt] = await tx.insert(jlptMockExamAttempts).values({
        userId: ctx.user.id, examId: exam.id, mode: input.mode, status: "active",
        currentSection: input.mode === "exam" ? firstSection : null,
        sectionDurations: exam.sectionDurations, totalQuestions: questions.length,
      }).returning();
      await tx.insert(jlptMockExamAttemptQuestions).values(questions.map((question, orderIndex) => ({
        attemptId: attempt.id, sourceQuestionId: question.id,
        sectionCode: question.sectionCode as MockExamSectionCode, sectionName: question.sectionName,
        subsectionName: question.subsectionName, questionNumber: question.questionNumber, orderIndex,
        questionText: question.questionText, questionHtml: question.questionHtml,
        options: question.options, optionsHtml: question.optionsHtml,
        correctAnswer: question.correctAnswer, explanation: question.explanation,
        passageHtml: question.passageHtml,
        imageUrls: question.imageUrls?.map((_, index) => `/api/jlpt-exam/media/${question.id}/image/${index}`),
        audioUrl: question.audioUrl ? `/api/jlpt-exam/media/${question.id}/audio/0` : null,
      })));
      return { attemptId: attempt.id, resumed: false };
    });
  }),

  getAttempt: jlptActiveProcedure.input(z.object({ attemptId: z.string().uuid() })).query(async ({ ctx, input }) => {
    const attempt = await reconcileAttempt(ctx.db, await ownedAttempt(ctx, input.attemptId));
    const questions = await ctx.db.select().from(jlptMockExamAttemptQuestions).where(eq(jlptMockExamAttemptQuestions.attemptId, attempt.id)).orderBy(jlptMockExamAttemptQuestions.orderIndex);
    const answers = await ctx.db.select().from(jlptMockExamAnswers).where(eq(jlptMockExamAnswers.attemptId, attempt.id));
    const sourceIds = questions.map((question) => question.sourceQuestionId).filter((id): id is string => Boolean(id));
    const bookmarks = sourceIds.length ? await ctx.db.select().from(jlptMockExamQuestionBookmarks).where(and(eq(jlptMockExamQuestionBookmarks.userId, ctx.user.id), inArray(jlptMockExamQuestionBookmarks.questionId, sourceIds))) : [];
    const notes = sourceIds.length ? await ctx.db.select().from(jlptMockExamQuestionNotes).where(and(eq(jlptMockExamQuestionNotes.userId, ctx.user.id), inArray(jlptMockExamQuestionNotes.questionId, sourceIds))) : [];
    const completed = attempt.status === "completed";
    return {
      attempt,
      questions: questions.map((question) => completed ? question : { ...question, correctAnswer: "", explanation: null }),
      answers,
      bookmarks: bookmarks.map((bookmark) => bookmark.questionId),
      notes: Object.fromEntries(notes.map((note) => [note.questionId, note.content])),
      serverNow: new Date(),
    };
  }),

  startSection: jlptActiveProcedure.input(z.object({ attemptId: z.string().uuid() })).mutation(async ({ ctx, input }) => {
    const attempt = await reconcileAttempt(ctx.db, await ownedAttempt(ctx, input.attemptId));
    if (attempt.mode !== "exam" || attempt.status !== "active" || !attempt.currentSection) throw new TRPCError({ code: "BAD_REQUEST", message: "Bagian tidak dapat dimulai" });
    if (attempt.breakDeadlineAt) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Waktu istirahat masih berjalan" });
    if (attempt.sectionStartedAt) return attempt;
    const sectionAudio = await ctx.db.select({ sourceAudioUrl: nihonezQuestions.audioUrl, overrideAudioUrl: jlptMockExamQuestionOverrides.audioUrl })
      .from(jlptMockExamAttemptQuestions)
      .innerJoin(nihonezQuestions, eq(jlptMockExamAttemptQuestions.sourceQuestionId, nihonezQuestions.id))
      .leftJoin(jlptMockExamQuestionOverrides, eq(jlptMockExamQuestionOverrides.questionId, nihonezQuestions.id))
      .where(and(eq(jlptMockExamAttemptQuestions.attemptId, attempt.id), eq(jlptMockExamAttemptQuestions.sectionCode, attempt.currentSection)));
    const mediaKeys = [...new Set(sectionAudio.map((row) => row.overrideAudioUrl ?? row.sourceAudioUrl).filter((url): url is string => Boolean(url?.startsWith("r2://"))).map((url) => url.slice(5)))];
    try {
      await Promise.all(mediaKeys.map((Key) => r2.send(new HeadObjectCommand({ Bucket: process.env.R2_BUCKET_NAME!, Key }))));
    } catch {
      throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Audio bagian belum siap. Coba lagi beberapa saat." });
    }
    const seconds = attempt.sectionDurations[attempt.currentSection] ?? 0;
    const [updated] = await ctx.db.update(jlptMockExamAttempts).set({ sectionStartedAt: new Date(), sectionDeadlineAt: new Date(Date.now() + seconds * 1000), breakStartedAt: null, breakDeadlineAt: null, lastActivityAt: new Date() }).where(eq(jlptMockExamAttempts.id, attempt.id)).returning();
    return updated;
  }),

  saveAnswer: jlptActiveProcedure.input(z.object({ attemptId: z.string().uuid(), attemptQuestionId: z.string().uuid(), chosenAnswer: z.string().regex(/^[A-D]$/).nullable(), timeSpentSeconds: z.number().int().min(0).default(0) })).mutation(async ({ ctx, input }) => {
    const attempt = await reconcileAttempt(ctx.db, await ownedAttempt(ctx, input.attemptId));
    if (attempt.status !== "active") throw new TRPCError({ code: "CONFLICT", message: "Attempt sudah terkunci" });
    const [question] = await ctx.db.select().from(jlptMockExamAttemptQuestions).where(and(eq(jlptMockExamAttemptQuestions.id, input.attemptQuestionId), eq(jlptMockExamAttemptQuestions.attemptId, attempt.id))).limit(1);
    if (!question || (attempt.mode === "exam" && (attempt.breakDeadlineAt || question.sectionCode !== attempt.currentSection || !attempt.sectionStartedAt || attempt.lockedSections.includes(question.sectionCode)))) throw new TRPCError({ code: "CONFLICT", message: "Soal sudah terkunci" });
    await ctx.db.insert(jlptMockExamAnswers).values({
      attemptId: attempt.id, attemptQuestionId: question.id, chosenAnswer: input.chosenAnswer,
      isCorrect: input.chosenAnswer === question.correctAnswer, timeSpentSeconds: input.timeSpentSeconds,
    }).onConflictDoUpdate({
      target: [jlptMockExamAnswers.attemptId, jlptMockExamAnswers.attemptQuestionId],
      set: { chosenAnswer: input.chosenAnswer, isCorrect: input.chosenAnswer === question.correctAnswer, timeSpentSeconds: input.timeSpentSeconds, answeredAt: new Date() },
    });
    await ctx.db.update(jlptMockExamAttempts).set({ lastActivityAt: new Date() }).where(eq(jlptMockExamAttempts.id, attempt.id));
    return { saved: true };
  }),

  submitSection: jlptActiveProcedure.input(z.object({ attemptId: z.string().uuid() })).mutation(async ({ ctx, input }) => {
    const attempt = await reconcileAttempt(ctx.db, await ownedAttempt(ctx, input.attemptId));
    if (attempt.mode !== "exam" || !attempt.currentSection) throw new TRPCError({ code: "BAD_REQUEST", message: "Bukan bagian ujian aktif" });
    if (attempt.status !== "active" || attempt.breakDeadlineAt || attempt.lockedSections.includes(attempt.currentSection)) return attempt;
    return advanceExamSection(ctx.db, attempt);
  }),

  skipBreak: jlptActiveProcedure.input(z.object({ attemptId: z.string().uuid() })).mutation(async ({ ctx, input }) => {
    const attempt = await reconcileAttempt(ctx.db, await ownedAttempt(ctx, input.attemptId));
    if (attempt.mode !== "exam" || attempt.status !== "active" || !attempt.breakDeadlineAt) return attempt;
    const [updated] = await ctx.db.update(jlptMockExamAttempts).set({ breakStartedAt: null, breakDeadlineAt: null, lastActivityAt: new Date() }).where(eq(jlptMockExamAttempts.id, attempt.id)).returning();
    return updated;
  }),

  completeAttempt: jlptActiveProcedure.input(z.object({ attemptId: z.string().uuid() })).mutation(async ({ ctx, input }) => {
    const attempt = await ownedAttempt(ctx, input.attemptId);
    if (attempt.status !== "active") return attempt;
    return completeAttempt(ctx.db, attempt.id);
  }),

  recordFocusViolation: jlptActiveProcedure.input(z.object({ attemptId: z.string().uuid() })).mutation(async ({ ctx, input }) => {
    const attempt = await ownedAttempt(ctx, input.attemptId);
    if (attempt.mode === "exam" && attempt.status === "active") await ctx.db.update(jlptMockExamAttempts).set({ focusViolations: sql`${jlptMockExamAttempts.focusViolations} + 1` }).where(eq(jlptMockExamAttempts.id, attempt.id));
    return { recorded: true };
  }),

  history: jlptActiveProcedure.query(async ({ ctx }) => ctx.db.select({ attempt: jlptMockExamAttempts, exam: jlptMockExams }).from(jlptMockExamAttempts).innerJoin(jlptMockExams, eq(jlptMockExamAttempts.examId, jlptMockExams.id)).where(eq(jlptMockExamAttempts.userId, ctx.user.id)).orderBy(desc(jlptMockExamAttempts.startedAt)).limit(100)),

  toggleBookmark: jlptActiveProcedure.input(z.object({ questionId: z.string() })).mutation(async ({ ctx, input }) => {
    const [existing] = await ctx.db.select().from(jlptMockExamQuestionBookmarks).where(and(eq(jlptMockExamQuestionBookmarks.userId, ctx.user.id), eq(jlptMockExamQuestionBookmarks.questionId, input.questionId))).limit(1);
    if (existing) { await ctx.db.delete(jlptMockExamQuestionBookmarks).where(eq(jlptMockExamQuestionBookmarks.id, existing.id)); return { bookmarked: false }; }
    await ctx.db.insert(jlptMockExamQuestionBookmarks).values({ userId: ctx.user.id, questionId: input.questionId }); return { bookmarked: true };
  }),

  saveNote: jlptActiveProcedure.input(z.object({ questionId: z.string(), content: z.string().max(5000) })).mutation(async ({ ctx, input }) => {
    await ctx.db.insert(jlptMockExamQuestionNotes).values({ userId: ctx.user.id, questionId: input.questionId, content: input.content }).onConflictDoUpdate({ target: [jlptMockExamQuestionNotes.userId, jlptMockExamQuestionNotes.questionId], set: { content: input.content, updatedAt: new Date() } });
    return { saved: true };
  }),

  reportQuestion: jlptActiveProcedure.input(z.object({ questionId: z.string(), category: reportCategorySchema, message: z.string().max(2000).optional() })).mutation(async ({ ctx, input }) => {
    await ctx.db.insert(jlptMockExamQuestionReports).values({ userId: ctx.user.id, questionId: input.questionId, category: input.category, message: input.message });
    return { reported: true };
  }),
});
