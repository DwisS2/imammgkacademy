import { router, kaigoActiveProcedure } from "../trpc";
import { tryoutSessions } from "@/db/schema/tryout_sessions";
import { userAnswers } from "@/db/schema/user_answers";
import { questions } from "@/db/schema/questions";
import { kaigoUnits } from "@/db/schema/kaigo_units";
import { sessionQuestions } from "@/db/schema/session_questions";
import { studyStreaks } from "@/db/schema/study_streaks";
import { eq, and, desc, sql, inArray, count } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { sanitizeDurationSeconds } from "@/lib/kaigofukushi/progress-integrity";
import { hasChoiceId, normalizeQuestionChoices } from "@/lib/kaigofukushi/choices";
import { getKaigoSessionAbandonCutoff, isKaigoSessionStale } from "@/lib/kaigofukushi/session-cleanup";
import { KAIGO_UNIT_ERROR_CODES } from "@/lib/kaigofukushi/units";

export const progressRouter = router({
  startSession: kaigoActiveProcedure
    .input(
      z.object({
        title: z.string(),
        mode: z.string(),
        totalQuestions: z.number(),
        timeLimitSeconds: z.number().nullable().optional(),
        unitId: z.string().uuid().optional(),
        questionIds: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const { title, mode, totalQuestions, timeLimitSeconds, unitId } = input;
      let questionIds = input.questionIds;
      const sessionId = crypto.randomUUID();

      const unit =
        mode === "unit" && unitId
          ? (await ctx.db
              .select()
              .from(kaigoUnits)
              .where(eq(kaigoUnits.id, unitId))
              .limit(1))[0]
          : null;

      if (mode === "unit") {
        if (!unit) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "Bab tidak ditemukan",
            cause: { errorCode: KAIGO_UNIT_ERROR_CODES.UNIT_NOT_FOUND },
          });
        }
        if (unit.isArchived || !unit.isActive) {
          throw new TRPCError({
            code: "BAD_REQUEST",
            message: "Bab sudah tidak aktif atau diarsipkan",
            cause: { errorCode: KAIGO_UNIT_ERROR_CODES.UNIT_ARCHIVED },
          });
        }
        if (!questionIds || questionIds.length === 0) {
          const unitQuestions = await ctx.db
            .select({ id: questions.id })
            .from(questions)
            .where(and(eq(questions.isVerified, true), eq(questions.unitId, unit.id)))
            .orderBy(questions.number);
          questionIds = unitQuestions.map((question) => question.id);
        }
        if (!questionIds || questionIds.length === 0) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Bab belum memiliki soal aktif" });
        }
      }

      const metadata =
        questionIds && questionIds.length > 0
          ? await ctx.db
              .select({
                year: questions.year,
                subjectId: questions.subjectId,
                subjectName: questions.subjectName,
                unitId: questions.unitId,
              })
              .from(questions)
              .where(inArray(questions.id, questionIds))
          : [];

      const distinctYears = new Set(metadata.map((item) => item.year));
      const distinctSubjects = new Map(metadata.map((item) => [item.subjectId, item.subjectName]));
      const examYear = mode === "year" && distinctYears.size === 1 ? metadata[0]?.year ?? null : null;
      const subjectId = mode === "unit" && unit ? unit.subjectId : mode === "subject" && distinctSubjects.size === 1 ? metadata[0]?.subjectId ?? null : null;
      const subjectName = mode === "unit" && unit ? unit.subjectNameSnapshot : mode === "subject" && distinctSubjects.size === 1 ? metadata[0]?.subjectName ?? null : null;

      if (mode === "unit" && unit && metadata.some((item) => item.unitId !== unit.id || item.subjectId !== unit.subjectId)) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Daftar soal tidak sesuai dengan Bab",
          cause: { errorCode: KAIGO_UNIT_ERROR_CODES.UNIT_SUBJECT_MISMATCH },
        });
      }

      const result = await ctx.db.transaction(async (tx) => {
        const lockKey = `${userId}:${mode}:${examYear ?? "none"}:${subjectId ?? "none"}:${unit?.id ?? "none"}`;
        await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${lockKey}))`);

        const matchingScope = and(
          eq(tryoutSessions.userId, userId),
          eq(tryoutSessions.mode, mode),
          examYear === null ? sql`${tryoutSessions.examYear} is null` : eq(tryoutSessions.examYear, examYear),
          subjectId === null ? sql`${tryoutSessions.subjectId} is null` : eq(tryoutSessions.subjectId, subjectId),
          unit === null ? sql`${tryoutSessions.unitId} is null` : eq(tryoutSessions.unitId, unit.id)
        );

        const cutoff = getKaigoSessionAbandonCutoff();
        await tx
          .update(tryoutSessions)
          .set({ status: "abandoned", lastActivityAt: new Date() })
          .where(and(matchingScope, eq(tryoutSessions.status, "active"), sql`${tryoutSessions.lastActivityAt} < ${cutoff.toISOString()}::timestamp`));

        const existingActive = await tx
          .select({ id: tryoutSessions.id })
          .from(tryoutSessions)
          .where(and(matchingScope, eq(tryoutSessions.status, "active")))
          .orderBy(desc(tryoutSessions.startedAt))
          .limit(1);

        if (existingActive[0]) {
          return { sessionId: existingActive[0].id };
        }

        const previousAttempts = await tx
          .select({ count: count() })
          .from(tryoutSessions)
          .where(matchingScope);

        await tx.insert(tryoutSessions).values({
          id: sessionId,
          userId,
          title,
          mode,
          examYear,
          subjectId,
          subjectName,
          unitId: unit?.id ?? null,
          unitCode: unit?.code ?? null,
          unitNameJa: unit?.nameJa ?? null,
          unitNameId: unit?.nameId ?? null,
          attemptNumber: (previousAttempts[0]?.count ?? 0) + 1,
          totalQuestions: questionIds?.length ?? totalQuestions,
          status: "active",
          timeLimitSeconds: timeLimitSeconds ?? null,
          timeSpentSeconds: 0,
          skipped: 0,
        });

        if (questionIds && questionIds.length > 0) {
          const sqValues = questionIds.map((qid, index) => ({
            sessionId,
            questionId: qid,
            orderIndex: index,
          }));
          await tx.insert(sessionQuestions).values(sqValues);
        }

        return { sessionId };
      });

      return result;
    }),

  submitAnswer: kaigoActiveProcedure
    .input(
      z.object({
        sessionId: z.string(),
        questionId: z.string(),
        chosenChoiceId: z.string().nullable(),
        isCorrect: z.boolean().optional(),
        isSkipped: z.boolean().optional(),
        timeSpentSeconds: z.number().optional(),
        totalTimeSpentSeconds: z.number().optional(),
        explanationViewed: z.boolean().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const {
        sessionId,
        questionId,
        chosenChoiceId,
        isSkipped = false,
        timeSpentSeconds,
        totalTimeSpentSeconds,
        explanationViewed = true,
      } = input;

      const result = await ctx.db.transaction(async (tx) => {
        const sessionResult = await tx
          .select({ id: tryoutSessions.id, status: tryoutSessions.status })
          .from(tryoutSessions)
          .where(and(eq(tryoutSessions.id, sessionId), eq(tryoutSessions.userId, userId)))
          .for("update")
          .limit(1);

        const session = sessionResult[0];
        if (!session) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Sesi tidak ditemukan" });
        }
        if (session.status !== "active") {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Sesi sudah selesai" });
        }

        const questionInSession = await tx
          .select({
            correctChoiceId: questions.correctChoiceId,
            choices: questions.choices,
            subjectId: questions.subjectId,
            subjectName: questions.subjectName,
            unitId: questions.unitId,
            unitCode: kaigoUnits.code,
            unitNameJa: kaigoUnits.nameJa,
            unitNameId: kaigoUnits.nameId,
          })
          .from(sessionQuestions)
          .innerJoin(questions, eq(sessionQuestions.questionId, questions.id))
          .leftJoin(kaigoUnits, eq(questions.unitId, kaigoUnits.id))
          .where(and(eq(sessionQuestions.sessionId, sessionId), eq(sessionQuestions.questionId, questionId)))
          .limit(1);

        const question = questionInSession[0];
        if (!question) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Soal tidak termasuk dalam sesi ini" });
        }
        const normalizedIsSkipped = isSkipped || chosenChoiceId === null;
        const normalizedChoiceId = normalizedIsSkipped ? null : chosenChoiceId;

        if (!normalizedIsSkipped && normalizedChoiceId !== null && !hasChoiceId(question.choices, normalizedChoiceId)) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Pilihan jawaban tidak valid" });
        }

        const isCorrect = !normalizedIsSkipped && normalizedChoiceId !== null && normalizedChoiceId === question.correctChoiceId;
        const sanitizedQuestionDuration = sanitizeDurationSeconds(timeSpentSeconds);
        const sanitizedTotalDuration = sanitizeDurationSeconds(totalTimeSpentSeconds);
        const existing = await tx
          .select()
          .from(userAnswers)
          .where(and(eq(userAnswers.sessionId, sessionId), eq(userAnswers.questionId, questionId)))
          .limit(1);

        const oldAnswer = existing[0];
        const wasAlreadyAnswered = !!oldAnswer;
        const didAnswerChange = false;
        const now = new Date();

        if (!oldAnswer) {
          await tx.insert(userAnswers).values({
            userId,
            sessionId,
            questionId,
            subjectId: question.subjectId,
            subjectName: question.subjectName,
            unitId: question.unitId,
            unitCode: question.unitCode,
            unitNameJa: question.unitNameJa,
            unitNameId: question.unitNameId,
            chosenChoiceId: normalizedChoiceId,
            isCorrect,
            isSkipped: normalizedIsSkipped,
            timeSpentSeconds: sanitizedQuestionDuration ?? null,
            explanationViewed,
          });
        }

        const aggregates = await tx
          .select({
            answered: sql<number>`count(*) filter (where ${userAnswers.isSkipped} = false)::integer`,
            skipped: sql<number>`count(*) filter (where ${userAnswers.isSkipped} = true)::integer`,
            correct: sql<number>`count(*) filter (where ${userAnswers.isCorrect} = true)::integer`,
          })
          .from(userAnswers)
          .where(eq(userAnswers.sessionId, sessionId));

        const aggregate = aggregates[0] ?? { answered: 0, skipped: 0, correct: 0 };
        await tx
          .update(tryoutSessions)
          .set({
            answered: aggregate.answered,
            skipped: aggregate.skipped,
            correct: aggregate.correct,
            scorePercent:
              aggregate.answered + aggregate.skipped > 0
                ? Math.round((aggregate.correct / (aggregate.answered + aggregate.skipped)) * 100)
                : 0,
            timeSpentSeconds: sanitizedTotalDuration ?? sql`${tryoutSessions.timeSpentSeconds}`,
            lastActivityAt: now,
          })
          .where(and(eq(tryoutSessions.id, sessionId), eq(tryoutSessions.userId, userId)));

        return { wasAlreadyAnswered, oldAnswer, isCorrect: oldAnswer?.isCorrect ?? isCorrect, didAnswerChange };
      });

      // Upsert daily streak status
      const studyDate = new Date().toLocaleDateString("sv-SE");
      if (!result.wasAlreadyAnswered) {
        await ctx.db
          .insert(studyStreaks)
          .values({
            userId,
            studyDate,
            questionsDone: result.isCorrect || !input.isSkipped && input.chosenChoiceId !== null ? 1 : 0,
            correct: result.isCorrect ? 1 : 0,
          })
          .onConflictDoUpdate({
            target: [studyStreaks.userId, studyStreaks.studyDate],
            set: {
              questionsDone: result.isCorrect || !input.isSkipped && input.chosenChoiceId !== null ? sql`${studyStreaks.questionsDone} + 1` : studyStreaks.questionsDone,
              correct: result.isCorrect ? sql`${studyStreaks.correct} + 1` : studyStreaks.correct,
            },
          });
      } else if (result.didAnswerChange) {
        let correctDiff = 0;
        if (result.oldAnswer.isCorrect && !result.isCorrect) {
          correctDiff = -1;
        } else if (!result.oldAnswer.isCorrect && result.isCorrect) {
          correctDiff = 1;
        }

        if (correctDiff !== 0) {
          await ctx.db
            .insert(studyStreaks)
            .values({
              userId,
              studyDate,
              questionsDone: 0,
              correct: correctDiff > 0 ? 1 : 0,
            })
            .onConflictDoUpdate({
              target: [studyStreaks.userId, studyStreaks.studyDate],
              set: {
                correct: sql`${studyStreaks.correct} + ${correctDiff}`,
              },
            });
        }
      }

      return { success: true };
    }),

  completeSession: kaigoActiveProcedure
    .input(z.object({ sessionId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const { sessionId } = input;

      return ctx.db.transaction(async (tx) => {
        await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${sessionId}))`);

        const sessionResult = await tx
          .select()
          .from(tryoutSessions)
          .where(and(eq(tryoutSessions.id, sessionId), eq(tryoutSessions.userId, userId)))
          .limit(1);

        const session = sessionResult[0];
        if (!session) {
          throw new TRPCError({ code: "NOT_FOUND", message: "Sesi tidak ditemukan" });
        }
        if (session.status === "completed") {
          return session;
        }
        if (session.status !== "active") {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Sesi tidak dapat diselesaikan" });
        }

        const aggregates = await tx
          .select({
            answered: sql<number>`count(*) filter (where ${userAnswers.isSkipped} = false)::integer`,
            skipped: sql<number>`count(*) filter (where ${userAnswers.isSkipped} = true)::integer`,
            correct: sql<number>`count(*) filter (where ${userAnswers.isCorrect} = true)::integer`,
          })
          .from(userAnswers)
          .where(eq(userAnswers.sessionId, sessionId));

        const aggregate = aggregates[0] ?? { answered: 0, skipped: 0, correct: 0 };
        const scorePercent =
          session.totalQuestions > 0 ? Math.round((aggregate.correct / session.totalQuestions) * 100) : 0;
        const now = new Date();

        const [updatedSession] = await tx
          .update(tryoutSessions)
          .set({
            scorePercent,
            answered: aggregate.answered,
            skipped: aggregate.skipped,
            correct: aggregate.correct,
            status: "completed",
            completedAt: now,
            lastActivityAt: now,
          })
          .where(and(eq(tryoutSessions.id, sessionId), eq(tryoutSessions.userId, userId)))
          .returning();

        return updatedSession;
      });
    }),

  abandonSession: kaigoActiveProcedure
    .input(z.object({ sessionId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      await ctx.db
        .update(tryoutSessions)
        .set({
          status: "abandoned",
          lastActivityAt: new Date(),
        })
        .where(
          and(
            eq(tryoutSessions.id, input.sessionId),
            eq(tryoutSessions.userId, userId),
            eq(tryoutSessions.status, "active")
          )
        );
      return { success: true };
    }),

  history: kaigoActiveProcedure.query(async ({ ctx }) => {
    const userId = ctx.user.id;

    return ctx.db
      .select()
      .from(tryoutSessions)
      .where(eq(tryoutSessions.userId, userId))
      .orderBy(desc(tryoutSessions.startedAt))
      .limit(20);
  }),

  sessionDetail: kaigoActiveProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const { sessionId } = input;

      const sessionResult = await ctx.db
        .select()
        .from(tryoutSessions)
        .where(and(eq(tryoutSessions.id, sessionId), eq(tryoutSessions.userId, userId)))
        .limit(1);

      const session = sessionResult[0];
      if (!session) return null;

      const answersResult = await ctx.db
        .select({
          answer: userAnswers,
          question: questions,
        })
        .from(userAnswers)
        .innerJoin(questions, eq(userAnswers.questionId, questions.id))
        .where(eq(userAnswers.sessionId, sessionId));

      return {
        session,
        answers: answersResult,
      };
    }),

  resumeSession: kaigoActiveProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const { sessionId } = input;

      const sessionResult = await ctx.db
        .select()
        .from(tryoutSessions)
        .where(and(eq(tryoutSessions.id, sessionId), eq(tryoutSessions.userId, userId)))
        .limit(1);

      const session = sessionResult[0];
      if (!session) {
        throw new Error("Sesi tidak ditemukan");
      }
      if (session.status !== "active") {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Sesi tidak dapat dilanjutkan" });
      }
      if (session.mode === "unit" && (!session.unitId || !session.unitCode || !session.unitNameJa || !session.subjectId || !session.subjectName)) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Snapshot Bab pada sesi tidak lengkap" });
      }
      if (isKaigoSessionStale(session.lastActivityAt)) {
        await ctx.db
          .update(tryoutSessions)
          .set({ status: "abandoned", lastActivityAt: new Date() })
          .where(and(eq(tryoutSessions.id, sessionId), eq(tryoutSessions.userId, userId), eq(tryoutSessions.status, "active")));
        throw new TRPCError({ code: "BAD_REQUEST", message: "Sesi sudah melewati batas waktu aktif" });
      }

      const sessionQuestionsResult = await ctx.db
        .select({
          question: questions,
        })
        .from(sessionQuestions)
        .innerJoin(questions, eq(sessionQuestions.questionId, questions.id))
        .where(eq(sessionQuestions.sessionId, sessionId))
        .orderBy(sessionQuestions.orderIndex);

      if (session.mode === "unit" && sessionQuestionsResult.length === 0) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Sesi Bab tidak memiliki daftar soal" });
      }

      const answersResult = await ctx.db
        .select()
        .from(userAnswers)
        .where(eq(userAnswers.sessionId, sessionId));

      return {
        session,
        questions: sessionQuestionsResult.map((r) => ({
          ...r.question,
          choices: normalizeQuestionChoices(r.question.choices, {
            questionId: r.question.id,
            warn: (message) => console.warn(`[kaigo choices] ${message}`),
          }),
        })),
        answers: answersResult,
      };
    }),
});
