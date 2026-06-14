import { router, kaigoActiveProcedure } from "../trpc";
import { tryoutSessions } from "@/db/schema/tryout_sessions";
import { userAnswers } from "@/db/schema/user_answers";
import { questions } from "@/db/schema/questions";
import { sessionQuestions } from "@/db/schema/session_questions";
import { studyStreaks } from "@/db/schema/study_streaks";
import { eq, and, desc, sql } from "drizzle-orm";
import { z } from "zod";

export const progressRouter = router({
  startSession: kaigoActiveProcedure
    .input(
      z.object({
        title: z.string(),
        mode: z.string(),
        totalQuestions: z.number(),
        timeLimitSeconds: z.number().nullable().optional(),
        questionIds: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const { title, mode, totalQuestions, timeLimitSeconds, questionIds } = input;
      const sessionId = crypto.randomUUID();

      await ctx.db.insert(tryoutSessions).values({
        id: sessionId,
        userId,
        title,
        mode,
        totalQuestions,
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
        await ctx.db.insert(sessionQuestions).values(sqValues);
      }

      return { sessionId };
    }),

  submitAnswer: kaigoActiveProcedure
    .input(
      z.object({
        sessionId: z.string(),
        questionId: z.string(),
        chosenChoiceId: z.string().nullable(),
        isCorrect: z.boolean(),
        isSkipped: z.boolean().optional(),
        timeSpentSeconds: z.number().optional(),
        totalTimeSpentSeconds: z.number().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const {
        sessionId,
        questionId,
        chosenChoiceId,
        isCorrect,
        isSkipped = false,
        timeSpentSeconds,
        totalTimeSpentSeconds,
      } = input;

      const existing = await ctx.db
        .select()
        .from(userAnswers)
        .where(
          and(
            eq(userAnswers.userId, userId),
            eq(userAnswers.sessionId, sessionId),
            eq(userAnswers.questionId, questionId)
          )
        )
        .limit(1);

      const wasAlreadyAnswered = existing.length > 0;
      const oldAnswer = existing[0];

      if (wasAlreadyAnswered) {
        // Update userAnswers
        await ctx.db
          .update(userAnswers)
          .set({
            chosenChoiceId,
            isCorrect,
            isSkipped,
            timeSpentSeconds: timeSpentSeconds !== undefined ? timeSpentSeconds : oldAnswer.timeSpentSeconds,
            answeredAt: new Date(),
          })
          .where(eq(userAnswers.id, oldAnswer.id));

        // Calculate differences for counters
        let correctDiff = 0;
        let answeredDiff = 0;
        let skippedDiff = 0;

        if (oldAnswer.isCorrect && !isCorrect) {
          correctDiff = -1;
        } else if (!oldAnswer.isCorrect && isCorrect) {
          correctDiff = 1;
        }

        const oldSkipped = oldAnswer.isSkipped;
        if (oldSkipped && !isSkipped) {
          skippedDiff = -1;
          answeredDiff = 1;
        } else if (!oldSkipped && isSkipped) {
          skippedDiff = 1;
          answeredDiff = -1;
        }

        // Update tryoutSessions counters
        const setClause: any = {
          lastActivityAt: new Date(),
        };
        if (correctDiff !== 0) {
          setClause.correct = sql`${tryoutSessions.correct} + ${correctDiff}`;
        }
        if (answeredDiff !== 0) {
          setClause.answered = sql`${tryoutSessions.answered} + ${answeredDiff}`;
        }
        if (skippedDiff !== 0) {
          setClause.skipped = sql`${tryoutSessions.skipped} + ${skippedDiff}`;
        }
        if (totalTimeSpentSeconds !== undefined) {
          setClause.timeSpentSeconds = totalTimeSpentSeconds;
        }

        await ctx.db
          .update(tryoutSessions)
          .set(setClause)
          .where(and(eq(tryoutSessions.id, sessionId), eq(tryoutSessions.userId, userId)));
      } else {
        // Insert new answer
        await ctx.db.insert(userAnswers).values({
          userId,
          sessionId,
          questionId,
          chosenChoiceId,
          isCorrect,
          isSkipped,
          timeSpentSeconds: timeSpentSeconds ?? null,
        });

        // Update tryoutSessions counters
        const setClause: any = {
          lastActivityAt: new Date(),
        };

        if (isSkipped) {
          setClause.skipped = sql`${tryoutSessions.skipped} + 1`;
        } else {
          setClause.answered = sql`${tryoutSessions.answered} + 1`;
        }

        if (isCorrect) {
          setClause.correct = sql`${tryoutSessions.correct} + 1`;
        }

        if (totalTimeSpentSeconds !== undefined) {
          setClause.timeSpentSeconds = totalTimeSpentSeconds;
        }

        await ctx.db
          .update(tryoutSessions)
          .set(setClause)
          .where(and(eq(tryoutSessions.id, sessionId), eq(tryoutSessions.userId, userId)));
      }

      // Upsert daily streak status
      const studyDate = new Date().toLocaleDateString("sv-SE");
      if (!wasAlreadyAnswered) {
        await ctx.db
          .insert(studyStreaks)
          .values({
            userId,
            studyDate,
            questionsDone: 1,
            correct: isCorrect ? 1 : 0,
          })
          .onConflictDoUpdate({
            target: [studyStreaks.userId, studyStreaks.studyDate],
            set: {
              questionsDone: sql`${studyStreaks.questionsDone} + 1`,
              correct: isCorrect ? sql`${studyStreaks.correct} + 1` : studyStreaks.correct,
            },
          });
      } else {
        let correctDiff = 0;
        if (oldAnswer.isCorrect && !isCorrect) {
          correctDiff = -1;
        } else if (!oldAnswer.isCorrect && isCorrect) {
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

      const sessionResult = await ctx.db
        .select()
        .from(tryoutSessions)
        .where(and(eq(tryoutSessions.id, sessionId), eq(tryoutSessions.userId, userId)))
        .limit(1);

      const session = sessionResult[0];
      if (!session) {
        throw new Error("Sesi tidak ditemukan");
      }

      const scorePercent =
        session.totalQuestions > 0 ? Math.round((session.correct / session.totalQuestions) * 100) : 0;

      const [updatedSession] = await ctx.db
        .update(tryoutSessions)
        .set({
          scorePercent,
          status: "completed",
          completedAt: new Date(),
          lastActivityAt: new Date(),
        })
        .where(and(eq(tryoutSessions.id, sessionId), eq(tryoutSessions.userId, userId)))
        .returning();

      return updatedSession;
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

      const sessionQuestionsResult = await ctx.db
        .select({
          question: questions,
        })
        .from(sessionQuestions)
        .innerJoin(questions, eq(sessionQuestions.questionId, questions.id))
        .where(eq(sessionQuestions.sessionId, sessionId))
        .orderBy(sessionQuestions.orderIndex);

      const answersResult = await ctx.db
        .select()
        .from(userAnswers)
        .where(eq(userAnswers.sessionId, sessionId));

      return {
        session,
        questions: sessionQuestionsResult.map((r) => r.question),
        answers: answersResult,
      };
    }),
});
