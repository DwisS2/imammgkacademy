import { router, publicProcedure, mogiActiveProcedure } from "../trpc";
import { mogiExams } from "@/db/schema/mogi_exams";
import { mogiSections } from "@/db/schema/mogi_sections";
import { mogiQuestions, type MogiOption } from "@/db/schema/mogi_questions";
import { mogiSessions } from "@/db/schema/mogi_sessions";
import { mogiUserAnswers } from "@/db/schema/mogi_user_answers";
import { eq, and, asc, desc, count } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";

export const mogiRouter = router({

  // ── Public: list only active exams for catalog ────────────────────────────
  getExams: publicProcedure.query(async ({ ctx }) => {
    return ctx.db
      .select()
      .from(mogiExams)
      .where(and(eq(mogiExams.isActive, true), eq(mogiExams.isArchived, false)))
      .orderBy(asc(mogiExams.createdAt));
  }),

  // ── Get exam detail + sections ─────────────────────────────────────────────
  getExamDetail: mogiActiveProcedure
    .input(z.object({ examId: z.string() }))
    .query(async ({ ctx, input }) => {
      const exam = await ctx.db
        .select()
        .from(mogiExams)
        .where(and(eq(mogiExams.id, input.examId), eq(mogiExams.isActive, true), eq(mogiExams.isArchived, false)))
        .limit(1);

      if (!exam[0]) throw new TRPCError({ code: "NOT_FOUND", message: "Exam tidak ditemukan" });

      const sections = await ctx.db
        .select()
        .from(mogiSections)
        .where(eq(mogiSections.examId, input.examId))
        .orderBy(asc(mogiSections.orderIndex));

      return { exam: exam[0], sections };
    }),

  // ── Get all questions for an exam (answer field excluded — security) ─────────
  getQuestions: mogiActiveProcedure
    .input(z.object({ examId: z.string() }))
    .query(async ({ ctx, input }) => {
      const result = await ctx.db
        .select({
          id: mogiQuestions.id,
          examId: mogiQuestions.examId,
          sectionId: mogiQuestions.sectionId,
          number: mogiQuestions.number,
          part: mogiQuestions.part,
          theme: mogiQuestions.theme,
          caseStudy: mogiQuestions.caseStudy,
          questionJa: mogiQuestions.questionJa,
          questionTranslationId: mogiQuestions.questionTranslationId,
          options: mogiQuestions.options,
          createdAt: mogiQuestions.createdAt,
          updatedAt: mogiQuestions.updatedAt,
        })
        .from(mogiQuestions)
        .where(and(eq(mogiQuestions.examId, input.examId), eq(mogiQuestions.isArchived, false)))
        .orderBy(asc(mogiQuestions.number));

      return result.map((q) => {
        // Strip verdict, explanation_ja, and explanation_id from options
        const sanitizedOptions = Array.isArray(q.options)
          ? q.options.map((opt: MogiOption) => ({
              no: opt.no,
              text_ja: opt.text_ja,
            }))
          : [];

        return {
          ...q,
          options: sanitizedOptions,
          explanation: null,
          answerCircle: "",
        };
      });
    }),

  // ── Get questions WITH answer — only if user owns a completed session ──────
  getQuestionsWithAnswers: mogiActiveProcedure
    .input(z.object({ examId: z.string(), sessionId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const [session] = await ctx.db
        .select({ status: mogiSessions.status })
        .from(mogiSessions)
        .where(and(eq(mogiSessions.id, input.sessionId), eq(mogiSessions.userId, userId)))
        .limit(1);
      if (!session || session.status !== "completed")
        throw new TRPCError({ code: "FORBIDDEN", message: "Session belum selesai" });
      return ctx.db
        .select()
        .from(mogiQuestions)
        .where(eq(mogiQuestions.examId, input.examId))
        .orderBy(asc(mogiQuestions.number));
    }),

  // ── Get sections + question counts for active exam (catalog hero) ─────────
  getActiveSections: mogiActiveProcedure.query(async ({ ctx }) => {
    const [exam] = await ctx.db
      .select({ id: mogiExams.id })
      .from(mogiExams)
        .where(and(eq(mogiExams.isActive, true), eq(mogiExams.isArchived, false)))
      .limit(1);
    if (!exam) return [];

    const [sections, counts] = await Promise.all([
      ctx.db
        .select()
        .from(mogiSections)
        .where(eq(mogiSections.examId, exam.id))
        .orderBy(asc(mogiSections.orderIndex)),
      ctx.db
        .select({ sectionId: mogiQuestions.sectionId, total: count() })
        .from(mogiQuestions)
        .where(and(eq(mogiQuestions.examId, exam.id), eq(mogiQuestions.isArchived, false)))
        .groupBy(mogiQuestions.sectionId),
    ]);

    return sections.map((sec) => ({
      ...sec,
      questionCount: counts.find((c) => c.sectionId === sec.id)?.total ?? 0,
    }));
  }),

  // ── Latest session per exam for catalog progress display ──────────────────
  getMyExamProgress: mogiActiveProcedure.query(async ({ ctx }) => {
    const userId = ctx.user.id;
    const sessions = await ctx.db
      .select({
        examId: mogiSessions.examId,
        status: mogiSessions.status,
        answered: mogiSessions.answered,
        totalQuestions: mogiSessions.totalQuestions,
        correct: mogiSessions.correct,
        scorePercent: mogiSessions.scorePercent,
        startedAt: mogiSessions.startedAt,
      })
      .from(mogiSessions)
      .where(eq(mogiSessions.userId, userId))
      .orderBy(desc(mogiSessions.startedAt));

    // Keep the latest non-abandoned session per exam
    const latestPerExam = new Map<string, typeof sessions[number]>();
    for (const s of sessions) {
      if (!latestPerExam.has(s.examId) && s.status !== "abandoned") {
        latestPerExam.set(s.examId, s);
      }
    }
    return [...latestPerExam.values()];
  }),

  // ── Start / resume session ─────────────────────────────────────────────────
  startSession: mogiActiveProcedure
    .input(z.object({ examId: z.string(), forceNew: z.boolean().optional().default(false) }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;

      if (!input.forceNew) {
        // Return existing non-abandoned session with its answers
        const existing = await ctx.db
          .select()
          .from(mogiSessions)
          .where(and(
            eq(mogiSessions.userId, userId),
            eq(mogiSessions.examId, input.examId),
          ))
          .orderBy(desc(mogiSessions.startedAt))
          .limit(1);

        if (existing[0] && existing[0].status !== "abandoned") {
          const answers = await ctx.db
            .select({
              questionNumber: mogiUserAnswers.questionNumber,
              selectedOption: mogiUserAnswers.selectedOption,
              isCorrect: mogiUserAnswers.isCorrect,
              questionId: mogiUserAnswers.questionId,
            })
            .from(mogiUserAnswers)
            .where(eq(mogiUserAnswers.sessionId, existing[0].id));

          return {
            sessionId: existing[0].id,
            status: existing[0].status,
            lastQuestionIndex: existing[0].lastQuestionIndex,
            answers,
            isNew: false,
          };
        }
      }

      // Abandon any active session before creating a new one
      await ctx.db
        .update(mogiSessions)
        .set({ status: "abandoned", lastActivityAt: new Date() })
        .where(and(
          eq(mogiSessions.userId, userId),
          eq(mogiSessions.examId, input.examId),
          eq(mogiSessions.status, "active"),
        ));

      const exam = await ctx.db
        .select({ totalQuestions: mogiExams.totalQuestions })
        .from(mogiExams)
        .where(and(eq(mogiExams.id, input.examId), eq(mogiExams.isActive, true), eq(mogiExams.isArchived, false)))
        .limit(1);

      if (!exam[0]) throw new TRPCError({ code: "NOT_FOUND", message: "Exam tidak ditemukan" });

      const [session] = await ctx.db
        .insert(mogiSessions)
        .values({
          userId,
          examId: input.examId,
          status: "active",
          totalQuestions: exam[0].totalQuestions,
          answered: 0,
          correct: 0,
          skipped: 0,
          scorePercent: 0,
          lastQuestionIndex: 0,
        })
        .returning();

      return { sessionId: session.id, status: "active", lastQuestionIndex: 0, answers: [], isNew: true };
    }),

  // ── Save / update a single answer (atomic transaction + upsert) ───────────
  saveAnswer: mogiActiveProcedure
    .input(z.object({
      sessionId: z.string().uuid(),
      questionId: z.string().uuid(),
      questionNumber: z.number(),
      selectedOption: z.number().min(1).max(5),
      currentIndex: z.number().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;

      return await ctx.db.transaction(async (tx) => {
        // Lock session row to serialize concurrent saves
        const [session] = await tx
          .select({ id: mogiSessions.id, status: mogiSessions.status, answered: mogiSessions.answered, correct: mogiSessions.correct })
          .from(mogiSessions)
          .where(and(eq(mogiSessions.id, input.sessionId), eq(mogiSessions.userId, userId)))
          .for("update")
          .limit(1);

        if (!session) throw new TRPCError({ code: "FORBIDDEN", message: "Session tidak ditemukan" });
        if (session.status === "completed") throw new TRPCError({ code: "BAD_REQUEST", message: "Session sudah selesai" });

        // Verify answer server-side — never trust client-supplied isCorrect
        const [question] = await tx
          .select({ answer: mogiQuestions.answer })
          .from(mogiQuestions)
          .where(and(eq(mogiQuestions.id, input.questionId), eq(mogiQuestions.isArchived, false)))
          .limit(1);

        if (!question) throw new TRPCError({ code: "NOT_FOUND", message: "Soal tidak ditemukan" });
        const isCorrect = input.selectedOption === question.answer;

        // Check if answer already exists for counter delta
        const [existing] = await tx
          .select({ isCorrect: mogiUserAnswers.isCorrect })
          .from(mogiUserAnswers)
          .where(and(eq(mogiUserAnswers.sessionId, input.sessionId), eq(mogiUserAnswers.questionId, input.questionId)))
          .limit(1);

        const wasAnsweredBefore = !!existing;
        const wasCorrectBefore = existing?.isCorrect ?? false;

        // Atomic upsert — safe even with concurrent requests from the same user
        await tx
          .insert(mogiUserAnswers)
          .values({
            sessionId: input.sessionId,
            userId,
            questionId: input.questionId,
            questionNumber: input.questionNumber,
            selectedOption: input.selectedOption,
            isCorrect,
          })
          .onConflictDoUpdate({
            target: [mogiUserAnswers.sessionId, mogiUserAnswers.questionId],
            set: {
              selectedOption: input.selectedOption,
              isCorrect,
              answeredAt: new Date(),
            },
          });

        // Update session counters
        const correctDelta = (isCorrect ? 1 : 0) - (wasCorrectBefore ? 1 : 0);
        const answeredDelta = wasAnsweredBefore ? 0 : 1;

        await tx
          .update(mogiSessions)
          .set({
            answered: session.answered + answeredDelta,
            correct: session.correct + correctDelta,
            lastQuestionIndex: input.currentIndex ?? 0,
            lastActivityAt: new Date(),
          })
          .where(eq(mogiSessions.id, input.sessionId));

        return { ok: true };
      });
    }),

  // ── Submit session: finalize score (atomic) ────────────────────────────────
  submitSession: mogiActiveProcedure
    .input(z.object({ sessionId: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;

      return await ctx.db.transaction(async (tx) => {
        const [session] = await tx
          .select()
          .from(mogiSessions)
          .where(and(eq(mogiSessions.id, input.sessionId), eq(mogiSessions.userId, userId)))
          .for("update")
          .limit(1);

        if (!session) throw new TRPCError({ code: "NOT_FOUND" });
        if (session.status === "completed") return { sessionId: input.sessionId };

        const answers = await tx
          .select()
          .from(mogiUserAnswers)
          .where(eq(mogiUserAnswers.sessionId, input.sessionId));

        const correct = answers.filter((a) => a.isCorrect).length;
        const answered = answers.filter((a) => a.selectedOption !== null).length;
        const skipped = session.totalQuestions - answered;
        const scorePercent = Math.round((correct / session.totalQuestions) * 100);

        await tx
          .update(mogiSessions)
          .set({ status: "completed", correct, answered, skipped, scorePercent, completedAt: new Date(), lastActivityAt: new Date() })
          .where(eq(mogiSessions.id, input.sessionId));

        return { sessionId: input.sessionId, correct, scorePercent };
      });
    }),

  // ── Get completed session results ──────────────────────────────────────────
  getResults: mogiActiveProcedure
    .input(z.object({ sessionId: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;

      const [session] = await ctx.db
        .select()
        .from(mogiSessions)
        .where(and(eq(mogiSessions.id, input.sessionId), eq(mogiSessions.userId, userId)))
        .limit(1);

      if (!session) throw new TRPCError({ code: "NOT_FOUND" });

      const answers = await ctx.db
        .select({
          questionNumber: mogiUserAnswers.questionNumber,
          selectedOption: mogiUserAnswers.selectedOption,
          isCorrect: mogiUserAnswers.isCorrect,
        })
        .from(mogiUserAnswers)
        .where(eq(mogiUserAnswers.sessionId, input.sessionId))
        .orderBy(asc(mogiUserAnswers.questionNumber));

      return { session, answers };
    }),

});
