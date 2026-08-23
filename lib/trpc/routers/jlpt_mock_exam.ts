import { TRPCError } from "@trpc/server";
import { and, desc, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { HeadObjectCommand } from "@aws-sdk/client-s3";
import { router, jlptActiveProcedure } from "../trpc";
import { jlptMockExams, jlptMockExamAttempts, jlptMockExamAttemptQuestions, jlptMockExamAnswers, jlptMockExamQuestionBookmarks, jlptMockExamQuestionNotes, jlptMockExamQuestionOverrides, jlptMockExamQuestionReports, jlptMockExamRateLimits, type MockExamSectionCode } from "@/db/schema/jlpt_mock_exams";
import { nihonezQuestions } from "@/db/schema/nihonez_questions";
import { r2 } from "@/lib/r2";
import { randomUUID } from "node:crypto";
import { canCompletePractice, canStartSection, canSubmitSection, sectionDeadline } from "@/lib/jlpt/mock-exam-state";
import { answersForClient } from "@/lib/jlpt/mock-exam-security";
import { sanitizeExplanationHtml } from "@/lib/jlpt/explanation-format";
import { aiQuestionLocks } from "@/db/schema/ai";

const modeSchema = z.enum(["exam", "practice"]);
const reportCategorySchema = z.enum(["typo", "wrong_answer", "bad_options", "broken_media", "other"]);
type AppDb = typeof import("@/db").db;

async function enforceRateLimit(db: AppDb, userId: string, operation: string, limit: number, windowMs: number) {
  const [bucket] = await db.insert(jlptMockExamRateLimits).values({
    userId, operation, count: 1, resetAt: sql`now() + (${windowMs} * interval '1 millisecond')`,
  }).onConflictDoUpdate({
    target: [jlptMockExamRateLimits.userId, jlptMockExamRateLimits.operation],
    set: {
      count: sql`case when ${jlptMockExamRateLimits.resetAt} <= now() then 1 else ${jlptMockExamRateLimits.count} + 1 end`,
      resetAt: sql`case when ${jlptMockExamRateLimits.resetAt} <= now() then now() + (${windowMs} * interval '1 millisecond') else ${jlptMockExamRateLimits.resetAt} end`,
    },
  }).returning({ count: jlptMockExamRateLimits.count });
  if (bucket.count > limit) {
    throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Terlalu banyak permintaan. Coba lagi beberapa saat." });
  }
}

const sanitizeRichText = (value: string | null) => value ? sanitizeExplanationHtml(value) : null;

function effectiveQuestion(question: typeof nihonezQuestions.$inferSelect, override?: typeof jlptMockExamQuestionOverrides.$inferSelect) {
  return {
    ...question,
    questionText: override?.questionText ?? question.questionText,
    questionHtml: override?.questionHtml ?? question.questionHtml,
    options: override?.options ?? question.options,
    optionsHtml: override?.optionsHtml ?? question.optionsHtml,
    correctAnswer: override?.correctAnswer ?? question.correctAnswer,
    explanation: override?.explanation ?? question.explanationId ?? question.explanation,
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

async function withLockedAttempt<T>(ctx: { db: AppDb; user: { id: string } }, attemptId: string, callback: (db: AppDb, attempt: typeof jlptMockExamAttempts.$inferSelect) => Promise<T>) {
  return ctx.db.transaction(async (tx) => {
    await tx.execute(sql`select id from ${jlptMockExamAttempts} where ${jlptMockExamAttempts.id} = ${attemptId} and ${jlptMockExamAttempts.userId} = ${ctx.user.id} for update`);
    const transactionDb = tx as unknown as AppDb;
    const attempt = await ownedAttempt({ db: transactionDb, user: ctx.user }, attemptId);
    return callback(transactionDb, attempt);
  });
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

async function verifySectionAudio(db: AppDb, attemptId: string, section: MockExamSectionCode) {
  const sectionAudio = await db.select({
    snapshotAudioUrl: jlptMockExamAttemptQuestions.audioUrl,
    sourceAudioUrl: nihonezQuestions.audioUrl,
    overrideAudioUrl: jlptMockExamQuestionOverrides.audioUrl,
  })
    .from(jlptMockExamAttemptQuestions)
    .leftJoin(nihonezQuestions, eq(jlptMockExamAttemptQuestions.sourceQuestionId, nihonezQuestions.id))
    .leftJoin(jlptMockExamQuestionOverrides, eq(jlptMockExamQuestionOverrides.questionId, nihonezQuestions.id))
    .where(and(eq(jlptMockExamAttemptQuestions.attemptId, attemptId), eq(jlptMockExamAttemptQuestions.sectionCode, section)));
  const mediaKeys = [...new Set(sectionAudio
    .map((row) => row.snapshotAudioUrl?.startsWith("r2://") ? row.snapshotAudioUrl : row.overrideAudioUrl ?? row.sourceAudioUrl)
    .filter((url): url is string => Boolean(url?.startsWith("r2://")))
    .map((url) => url.slice(5)))];
  await Promise.all(mediaKeys.map((Key) => r2.send(new HeadObjectCommand({ Bucket: process.env.R2_BUCKET_NAME!, Key }))));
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
    const startedAt = new Date();
    const duration = attempt.currentSection ? attempt.sectionDurations[attempt.currentSection] ?? 0 : 0;
    if (attempt.currentSection) {
      try {
        await verifySectionAudio(db, attempt.id, attempt.currentSection);
      } catch {
        const [waiting] = await db.update(jlptMockExamAttempts).set({ breakStartedAt: null, breakDeadlineAt: null, lastActivityAt: startedAt }).where(eq(jlptMockExamAttempts.id, attempt.id)).returning();
        return waiting;
      }
    }
    const [updated] = await db.update(jlptMockExamAttempts).set({
      breakStartedAt: null, breakDeadlineAt: null, sectionStartedAt: startedAt,
      sectionDeadlineAt: sectionDeadline(startedAt, duration), lastActivityAt: startedAt,
    }).where(eq(jlptMockExamAttempts.id, attempt.id)).returning();
    return updated;
  }
  return attempt;
}

export const jlptMockExamRouter = router({
  listExams: jlptActiveProcedure.input(z.object({ level: z.string().optional() }).optional()).query(async ({ ctx, input }) => {
    const conditions = [eq(jlptMockExams.status, "published")];
    if (input?.level) conditions.push(eq(jlptMockExams.level, input.level));
    const [exams, active] = await Promise.all([
      ctx.db.select({
        id: jlptMockExams.id, title: jlptMockExams.title, level: jlptMockExams.level,
        sectionDurations: jlptMockExams.sectionDurations, questionCount: jlptMockExams.questionCount,
        orderIndex: jlptMockExams.orderIndex,
      }).from(jlptMockExams).where(and(...conditions)).orderBy(jlptMockExams.level, jlptMockExams.orderIndex),
      ctx.db.select({ id: jlptMockExamAttempts.id, examId: jlptMockExamAttempts.examId, mode: jlptMockExamAttempts.mode })
        .from(jlptMockExamAttempts).where(and(
          eq(jlptMockExamAttempts.userId, ctx.user.id),
          eq(jlptMockExamAttempts.status, "active"),
        )),
    ]);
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
    return ctx.db.transaction(async (tx) => {
      await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${`${ctx.user.id}:${input.examId}`}))`);
      const [active] = await tx.select().from(jlptMockExamAttempts).where(and(
        eq(jlptMockExamAttempts.userId, ctx.user.id), eq(jlptMockExamAttempts.examId, input.examId), eq(jlptMockExamAttempts.status, "active"),
      )).limit(1);
      if (active && !input.restart) return { attemptId: active.id, resumed: true };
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
        questionText: question.questionText, questionHtml: sanitizeRichText(question.questionHtml),
        options: question.options, optionsHtml: question.optionsHtml?.map((option) => sanitizeRichText(option) ?? ""),
        correctAnswer: question.correctAnswer, explanation: sanitizeRichText(question.explanation),
        passageHtml: sanitizeRichText(question.passageHtml),
        imageUrls: question.imageUrls,
        audioUrl: question.audioUrl,
      })));
      return { attemptId: attempt.id, resumed: false };
    });
  }),

  getAttempt: jlptActiveProcedure.input(z.object({ attemptId: z.string().uuid() })).query(async ({ ctx, input }) => {
    const attempt = await withLockedAttempt(ctx, input.attemptId, (db, owned) => reconcileAttempt(db, owned));
    const [exam] = await ctx.db.select({ level: jlptMockExams.level }).from(jlptMockExams).where(eq(jlptMockExams.id, attempt.examId)).limit(1);
    const questionCondition = attempt.mode === "exam" && attempt.status === "active" && attempt.currentSection
      ? and(eq(jlptMockExamAttemptQuestions.attemptId, attempt.id), eq(jlptMockExamAttemptQuestions.sectionCode, attempt.currentSection))
      : eq(jlptMockExamAttemptQuestions.attemptId, attempt.id);
    const [questions, answers, bookmarks, notes] = await Promise.all([
      ctx.db.select().from(jlptMockExamAttemptQuestions).where(questionCondition).orderBy(jlptMockExamAttemptQuestions.orderIndex),
      ctx.db.select({
        attemptQuestionId: jlptMockExamAnswers.attemptQuestionId,
        chosenAnswer: jlptMockExamAnswers.chosenAnswer,
        isCorrect: jlptMockExamAnswers.isCorrect,
        timeSpentSeconds: jlptMockExamAnswers.timeSpentSeconds,
        answeredAt: jlptMockExamAnswers.answeredAt,
      }).from(jlptMockExamAnswers).innerJoin(jlptMockExamAttemptQuestions, eq(jlptMockExamAnswers.attemptQuestionId, jlptMockExamAttemptQuestions.id)).where(questionCondition),
      ctx.db.select({ questionId: jlptMockExamQuestionBookmarks.questionId }).from(jlptMockExamQuestionBookmarks)
        .innerJoin(jlptMockExamAttemptQuestions, eq(jlptMockExamQuestionBookmarks.questionId, jlptMockExamAttemptQuestions.sourceQuestionId))
        .where(and(eq(jlptMockExamQuestionBookmarks.userId, ctx.user.id), questionCondition)),
      ctx.db.select({ questionId: jlptMockExamQuestionNotes.questionId, content: jlptMockExamQuestionNotes.content }).from(jlptMockExamQuestionNotes)
        .innerJoin(jlptMockExamAttemptQuestions, eq(jlptMockExamQuestionNotes.questionId, jlptMockExamAttemptQuestions.sourceQuestionId))
        .where(and(eq(jlptMockExamQuestionNotes.userId, ctx.user.id), questionCondition)),
    ]);
    const completed = attempt.status === "completed";
    return {
      attempt: {
        id: attempt.id, mode: attempt.mode, status: attempt.status, currentSection: attempt.currentSection,
        examId: attempt.examId, level: exam?.level ?? "N5",
        sectionStartedAt: attempt.sectionStartedAt, sectionDeadlineAt: attempt.sectionDeadlineAt,
        breakDeadlineAt: attempt.breakDeadlineAt, sectionDurations: attempt.sectionDurations,
        lockedSections: attempt.lockedSections, playedAudioQuestions: attempt.playedAudioQuestions,
        totalQuestions: attempt.totalQuestions, answered: attempt.answered, correct: attempt.correct,
        scorePercent: attempt.scorePercent, focusViolations: attempt.focusViolations,
        startedAt: attempt.startedAt, completedAt: attempt.completedAt,
      },
      questions: questions.map((question) => {
        const mediaQuestionId = question.sourceQuestionId;
        const clientQuestion = {
          ...question,
          imageUrls: mediaQuestionId
            ? question.imageUrls?.map((_, index) => `/api/jlpt-exam/media/${mediaQuestionId}/image/${index}?attemptId=${attempt.id}&attemptQuestionId=${question.id}`)
            : null,
          audioUrl: mediaQuestionId && question.audioUrl
            ? `/api/jlpt-exam/media/${mediaQuestionId}/audio/0?attemptId=${attempt.id}&attemptQuestionId=${question.id}`
            : null,
        };
        return completed ? clientQuestion : { ...clientQuestion, correctAnswer: "", explanation: null };
      }),
      answers: answersForClient(answers, completed),
      bookmarks: bookmarks.map((bookmark) => bookmark.questionId),
      notes: Object.fromEntries(notes.map((note) => [note.questionId, note.content])),
      serverNow: new Date(),
    };
  }),

  startSection: jlptActiveProcedure.input(z.object({ attemptId: z.string().uuid() })).mutation(async ({ ctx, input }) => {
    return withLockedAttempt(ctx, input.attemptId, async (db, owned) => {
      const attempt = await reconcileAttempt(db, owned);
      if (!canStartSection(attempt)) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Bagian tidak dapat dimulai pada status sekarang" });
      const currentSection = attempt.currentSection!;
      try {
        await verifySectionAudio(db, attempt.id, currentSection);
      } catch {
        throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Audio bagian belum siap. Coba lagi beberapa saat." });
      }
      const startedAt = new Date();
      const [updated] = await db.update(jlptMockExamAttempts).set({ sectionStartedAt: startedAt, sectionDeadlineAt: sectionDeadline(startedAt, attempt.sectionDurations[currentSection] ?? 0), breakStartedAt: null, breakDeadlineAt: null, lastActivityAt: startedAt }).where(eq(jlptMockExamAttempts.id, attempt.id)).returning();
      return updated;
    });
  }),

  saveAnswer: jlptActiveProcedure.input(z.object({ attemptId: z.string().uuid(), attemptQuestionId: z.string().uuid(), chosenAnswer: z.string().regex(/^[A-D]$/).nullable(), timeSpentSeconds: z.number().int().min(0).default(0) })).mutation(async ({ ctx, input }) => {
    await enforceRateLimit(ctx.db, ctx.user.id, "save-answer", 120, 60_000);
    return withLockedAttempt(ctx, input.attemptId, async (db, owned) => {
      const attempt = await reconcileAttempt(db, owned);
      if (attempt.status !== "active") throw new TRPCError({ code: "CONFLICT", message: "Attempt sudah terkunci" });
      const [question] = await db.select().from(jlptMockExamAttemptQuestions).where(and(eq(jlptMockExamAttemptQuestions.id, input.attemptQuestionId), eq(jlptMockExamAttemptQuestions.attemptId, attempt.id))).limit(1);
      if (!question || (attempt.mode === "exam" && (attempt.breakDeadlineAt || question.sectionCode !== attempt.currentSection || !attempt.sectionStartedAt || attempt.lockedSections.includes(question.sectionCode)))) throw new TRPCError({ code: "CONFLICT", message: "Soal sudah terkunci" });
      if (!question.sourceQuestionId) throw new TRPCError({ code: "CONFLICT", message: "Sumber soal tidak valid" });
      const [aiLock] = await db.select({ id: aiQuestionLocks.id }).from(aiQuestionLocks).where(and(
        eq(aiQuestionLocks.userId, ctx.user.id), eq(aiQuestionLocks.attemptType, "jlpt_mock_practice"),
        eq(aiQuestionLocks.attemptId, attempt.id), eq(aiQuestionLocks.questionId, question.sourceQuestionId),
      )).limit(1);
      if (aiLock) throw new TRPCError({ code: "CONFLICT", message: "Jawaban telah dikunci untuk Tanya AI" });
      const answeredAt = new Date();
      await db.insert(jlptMockExamAnswers).values({
        attemptId: attempt.id, attemptQuestionId: question.id, chosenAnswer: input.chosenAnswer,
        isCorrect: input.chosenAnswer === question.correctAnswer, timeSpentSeconds: input.timeSpentSeconds, answeredAt,
      }).onConflictDoUpdate({
        target: [jlptMockExamAnswers.attemptId, jlptMockExamAnswers.attemptQuestionId],
        set: { chosenAnswer: input.chosenAnswer, isCorrect: input.chosenAnswer === question.correctAnswer, timeSpentSeconds: input.timeSpentSeconds, answeredAt },
      });
      await db.update(jlptMockExamAttempts).set({ lastActivityAt: answeredAt }).where(eq(jlptMockExamAttempts.id, attempt.id));
      return { saved: true, answer: { attemptQuestionId: question.id, chosenAnswer: input.chosenAnswer, timeSpentSeconds: input.timeSpentSeconds, answeredAt } };
    });
  }),

  submitSection: jlptActiveProcedure.input(z.object({ attemptId: z.string().uuid() })).mutation(async ({ ctx, input }) => {
    return withLockedAttempt(ctx, input.attemptId, async (db, beforeReconcile) => {
      if (!canSubmitSection(beforeReconcile)) {
        const attempt = await reconcileAttempt(db, beforeReconcile);
        if (attempt.status !== "active" || attempt.breakDeadlineAt || attempt.currentSection !== beforeReconcile.currentSection || attempt.lockedSections.includes(beforeReconcile.currentSection ?? "")) return attempt;
        throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Bagian belum dimulai atau sudah terkunci" });
      }
      const attempt = await reconcileAttempt(db, beforeReconcile);
      if (attempt.currentSection !== beforeReconcile.currentSection || attempt.status !== "active" || attempt.breakDeadlineAt) return attempt;
      return advanceExamSection(db, attempt);
    });
  }),

  skipBreak: jlptActiveProcedure.input(z.object({ attemptId: z.string().uuid() })).mutation(async ({ ctx, input }) => {
    return withLockedAttempt(ctx, input.attemptId, async (db, owned) => {
      const attempt = await reconcileAttempt(db, owned);
      if (attempt.mode !== "exam" || attempt.status !== "active" || !attempt.breakDeadlineAt) return attempt;
      const [updated] = await db.update(jlptMockExamAttempts).set({ breakStartedAt: null, breakDeadlineAt: null, lastActivityAt: new Date() }).where(eq(jlptMockExamAttempts.id, attempt.id)).returning();
      return updated;
    });
  }),

  completeAttempt: jlptActiveProcedure.input(z.object({ attemptId: z.string().uuid() })).mutation(async ({ ctx, input }) => {
    return withLockedAttempt(ctx, input.attemptId, async (db, attempt) => {
      if (!canCompletePractice(attempt)) throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Hanya latihan aktif yang dapat diselesaikan langsung" });
      return completeAttempt(db, attempt.id);
    });
  }),

  claimAudioPlayback: jlptActiveProcedure.input(z.object({ attemptId: z.string().uuid(), attemptQuestionId: z.string().uuid() })).mutation(async ({ ctx, input }) => {
    return withLockedAttempt(ctx, input.attemptId, async (db, owned) => {
    const attempt = await reconcileAttempt(db, owned);
    const [question] = await db.select().from(jlptMockExamAttemptQuestions).where(and(
      eq(jlptMockExamAttemptQuestions.id, input.attemptQuestionId),
      eq(jlptMockExamAttemptQuestions.attemptId, attempt.id),
    )).limit(1);
    if (!question?.audioUrl || attempt.mode !== "exam" || attempt.status !== "active" || !attempt.sectionStartedAt || question.sectionCode !== attempt.currentSection) {
      throw new TRPCError({ code: "PRECONDITION_FAILED", message: "Audio tidak tersedia pada status sekarang" });
    }
    if (attempt.playedAudioQuestions.includes(question.id)) return { claimed: false, token: null };
    const existingToken = attempt.audioPlaybackClaims[question.id];
    if (existingToken) return { claimed: true, token: existingToken };
    const token = randomUUID();
    const [updated] = await db.update(jlptMockExamAttempts).set({
      audioPlaybackClaims: sql`jsonb_set(${jlptMockExamAttempts.audioPlaybackClaims}, ARRAY[${question.id}], to_jsonb(${token}::text), true)`,
    }).where(and(
      eq(jlptMockExamAttempts.id, attempt.id),
      sql`not (${jlptMockExamAttempts.playedAudioQuestions} @> ${JSON.stringify([question.id])}::jsonb)`,
      sql`${jlptMockExamAttempts.audioPlaybackClaims} ->> ${question.id} is null`,
    )).returning({ id: jlptMockExamAttempts.id });
    if (updated) return { claimed: true, token };
    const [current] = await db.select({ claims: jlptMockExamAttempts.audioPlaybackClaims }).from(jlptMockExamAttempts).where(eq(jlptMockExamAttempts.id, attempt.id)).limit(1);
    return { claimed: Boolean(current?.claims[question.id]), token: current?.claims[question.id] ?? null };
    });
  }),

  recordFocusViolation: jlptActiveProcedure.input(z.object({ attemptId: z.string().uuid() })).mutation(async ({ ctx, input }) => {
    await enforceRateLimit(ctx.db, ctx.user.id, "focus-violation", 30, 60_000);
    const attempt = await ownedAttempt(ctx, input.attemptId);
    if (attempt.mode === "exam" && attempt.status === "active") await ctx.db.update(jlptMockExamAttempts).set({ focusViolations: sql`${jlptMockExamAttempts.focusViolations} + 1` }).where(eq(jlptMockExamAttempts.id, attempt.id));
    return { recorded: true };
  }),

  history: jlptActiveProcedure.query(async ({ ctx }) => ctx.db.select({
    attempt: {
      id: jlptMockExamAttempts.id, mode: jlptMockExamAttempts.mode, status: jlptMockExamAttempts.status,
      scorePercent: jlptMockExamAttempts.scorePercent, startedAt: jlptMockExamAttempts.startedAt,
    },
    exam: { id: jlptMockExams.id, title: jlptMockExams.title, level: jlptMockExams.level },
  }).from(jlptMockExamAttempts).innerJoin(jlptMockExams, eq(jlptMockExamAttempts.examId, jlptMockExams.id)).where(eq(jlptMockExamAttempts.userId, ctx.user.id)).orderBy(desc(jlptMockExamAttempts.startedAt)).limit(100)),

  toggleBookmark: jlptActiveProcedure.input(z.object({ questionId: z.string() })).mutation(async ({ ctx, input }) => {
    await enforceRateLimit(ctx.db, ctx.user.id, "bookmark", 60, 60_000);
    const [existing] = await ctx.db.select().from(jlptMockExamQuestionBookmarks).where(and(eq(jlptMockExamQuestionBookmarks.userId, ctx.user.id), eq(jlptMockExamQuestionBookmarks.questionId, input.questionId))).limit(1);
    if (existing) { await ctx.db.delete(jlptMockExamQuestionBookmarks).where(eq(jlptMockExamQuestionBookmarks.id, existing.id)); return { bookmarked: false }; }
    await ctx.db.insert(jlptMockExamQuestionBookmarks).values({ userId: ctx.user.id, questionId: input.questionId }); return { bookmarked: true };
  }),

  saveNote: jlptActiveProcedure.input(z.object({ questionId: z.string(), content: z.string().max(5000) })).mutation(async ({ ctx, input }) => {
    await enforceRateLimit(ctx.db, ctx.user.id, "note", 30, 60_000);
    await ctx.db.insert(jlptMockExamQuestionNotes).values({ userId: ctx.user.id, questionId: input.questionId, content: input.content }).onConflictDoUpdate({ target: [jlptMockExamQuestionNotes.userId, jlptMockExamQuestionNotes.questionId], set: { content: input.content, updatedAt: new Date() } });
    return { saved: true };
  }),

  reportQuestion: jlptActiveProcedure.input(z.object({ questionId: z.string(), category: reportCategorySchema, message: z.string().max(2000).optional() })).mutation(async ({ ctx, input }) => {
    await enforceRateLimit(ctx.db, ctx.user.id, "report", 5, 60 * 60_000);
    await ctx.db.insert(jlptMockExamQuestionReports).values({ userId: ctx.user.id, questionId: input.questionId, category: input.category, message: input.message });
    return { reported: true };
  }),
});
