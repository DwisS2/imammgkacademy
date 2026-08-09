import { router, jlptActiveProcedure } from "../trpc";
import { jlptPracticeSessions } from "@/db/schema/jlpt_practice_sessions";
import { jlptUserAnswers } from "@/db/schema/jlpt_user_answers";
import { jlptSessionQuestions } from "@/db/schema/jlpt_session_questions";
import { jlptQuestions } from "@/db/schema/jlpt_questions";
import { studyStreaks } from "@/db/schema/study_streaks";
import { users } from "@/db/schema/users";
import { eq, and, desc, sql, inArray, type SQL } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { practiceMutationDecision } from "@/lib/jlpt/practice-session-security";
import { aiQuestionLocks } from "@/db/schema/ai";

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export const jlptProgressRouter = router({
  startSession: jlptActiveProcedure
    .input(
      z.object({
        level: z.string(),
        sections: z.array(z.string()),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const { level, sections } = input;
      const sessionId = crypto.randomUUID();

      if (sections.length === 0) {
        throw new Error("Pilih setidaknya satu bagian ujian");
      }

      // 1. Fetch matching questions from DB
      const availableQuestions = await ctx.db
        .select({
          id: jlptQuestions.id,
          section: jlptQuestions.section,
        })
        .from(jlptQuestions)
        .where(
          and(
            eq(jlptQuestions.level, level),
            inArray(jlptQuestions.section, sections),
            eq(jlptQuestions.status, "published")
          )
        );

      // 2. Group by section, shuffle and pick up to 5 questions per section
      const grouped: Record<string, typeof availableQuestions> = {};
      sections.forEach((sec) => {
        grouped[sec] = [];
      });

      availableQuestions.forEach((q) => {
        if (grouped[q.section]) {
          grouped[q.section].push(q);
        }
      });

      const selectedQuestions: typeof availableQuestions = [];
      sections.forEach((sec) => {
        const shuffled = shuffleArray(grouped[sec]);
        const selected = shuffled.slice(0, 5);
        selectedQuestions.push(...selected);
      });

      if (selectedQuestions.length === 0) {
        throw new Error("Tidak ada soal yang tersedia untuk level dan bagian ujian ini");
      }

      // 3. Create practice session
      await ctx.db.insert(jlptPracticeSessions).values({
        id: sessionId,
        userId,
        level,
        sections,
        totalQuestions: selectedQuestions.length,
        status: "active",
        answered: 0,
        correct: 0,
        skipped: 0,
        scorePercent: 0,
        timeSpentSeconds: 0,
      });

      // 4. Map questions to session
      const sqValues = selectedQuestions.map((q, index) => ({
        sessionId,
        questionId: q.id,
        orderIndex: index,
      }));

      await ctx.db.insert(jlptSessionQuestions).values(sqValues);

      return { sessionId };
    }),

  submitAnswer: jlptActiveProcedure
    .input(
      z.object({
        sessionId: z.string(),
        questionId: z.string(),
        chosenAnswer: z.string().nullable(),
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
        chosenAnswer,
        isSkipped = false,
        timeSpentSeconds,
        totalTimeSpentSeconds,
      } = input;

      return ctx.db.transaction(async (tx) => {
      // This is the serialization point shared with prepareQuestionLock. The
      // lock must be acquired before checking ai_question_locks so a submit
      // and "Kunci & Tanya AI" cannot both commit for the same session.
      await tx.execute(sql`select id from ${jlptPracticeSessions} where ${jlptPracticeSessions.id} = ${sessionId} and ${jlptPracticeSessions.userId} = ${userId} for update`);

      const [session] = await tx
        .select({
          userId: jlptPracticeSessions.userId,
          status: jlptPracticeSessions.status,
        })
        .from(jlptPracticeSessions)
        .where(
          and(
            eq(jlptPracticeSessions.id, sessionId),
            eq(jlptPracticeSessions.userId, userId),
          ),
        )
        .limit(1);

      // Fetching through the session snapshot is intentional: a published
      // question outside this session must never be accepted.
      const qResult = await tx
        .select({ correctAnswer: jlptQuestions.correctAnswer })
        .from(jlptSessionQuestions)
        .innerJoin(jlptQuestions, eq(jlptSessionQuestions.questionId, jlptQuestions.id))
        .where(
          and(
            eq(jlptSessionQuestions.sessionId, sessionId),
            eq(jlptSessionQuestions.questionId, questionId),
          ),
        )
        .limit(1);

      const dbQuestion = qResult[0];
      const decision = practiceMutationDecision({
        actorUserId: userId,
        sessionUserId: session?.userId ?? null,
        sessionStatus: session?.status ?? null,
        questionBelongsToSession: Boolean(dbQuestion),
      });
      if (decision === "not_found") {
        throw new TRPCError({ code: "NOT_FOUND", message: "Sesi latihan tidak ditemukan" });
      }
      if (decision === "session_locked") {
        throw new TRPCError({ code: "CONFLICT", message: "Sesi latihan sudah terkunci" });
      }
      if (decision === "question_not_in_session") {
        throw new TRPCError({ code: "NOT_FOUND", message: "Pertanyaan tidak termasuk dalam sesi" });
      }
      const [aiLock] = await tx.select({ id: aiQuestionLocks.id }).from(aiQuestionLocks).where(and(
        eq(aiQuestionLocks.userId, userId),
        eq(aiQuestionLocks.attemptType, "jlpt_practice"),
        eq(aiQuestionLocks.attemptId, sessionId),
        eq(aiQuestionLocks.questionId, questionId),
      )).limit(1);
      if (aiLock) throw new TRPCError({ code: "CONFLICT", message: "Jawaban telah dikunci untuk Tanya AI" });

      const computedIsCorrect = chosenAnswer === dbQuestion.correctAnswer;

      const existing = await tx
        .select()
        .from(jlptUserAnswers)
        .where(
          and(
            eq(jlptUserAnswers.sessionId, sessionId),
            eq(jlptUserAnswers.questionId, questionId),
            eq(jlptUserAnswers.userId, userId),
          )
        )
        .limit(1);

      const wasAlreadyAnswered = existing.length > 0;
      const oldAnswer = existing[0];

      if (wasAlreadyAnswered) {
        // Update user answer
        await tx
          .update(jlptUserAnswers)
          .set({
            chosenAnswer,
            isCorrect: computedIsCorrect,
            isSkipped,
            timeSpentSeconds: timeSpentSeconds !== undefined ? timeSpentSeconds : oldAnswer.timeSpentSeconds,
            answeredAt: new Date(),
          })
          .where(eq(jlptUserAnswers.id, oldAnswer.id));

        // Calculate differences for counters
        let correctDiff = 0;
        let answeredDiff = 0;
        let skippedDiff = 0;

        if (oldAnswer.isCorrect && !computedIsCorrect) {
          correctDiff = -1;
        } else if (!oldAnswer.isCorrect && computedIsCorrect) {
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

        // Update session counters
        const setClause: { lastActivityAt: Date; correct?: SQL; answered?: SQL; skipped?: SQL; timeSpentSeconds?: number } = {
          lastActivityAt: new Date(),
        };
        if (correctDiff !== 0) {
          setClause.correct = sql`${jlptPracticeSessions.correct} + ${correctDiff}`;
        }
        if (answeredDiff !== 0) {
          setClause.answered = sql`${jlptPracticeSessions.answered} + ${answeredDiff}`;
        }
        if (skippedDiff !== 0) {
          setClause.skipped = sql`${jlptPracticeSessions.skipped} + ${skippedDiff}`;
        }
        if (totalTimeSpentSeconds !== undefined) {
          setClause.timeSpentSeconds = totalTimeSpentSeconds;
        }

        await tx
          .update(jlptPracticeSessions)
          .set(setClause)
          .where(and(
            eq(jlptPracticeSessions.id, sessionId),
            eq(jlptPracticeSessions.userId, userId),
            eq(jlptPracticeSessions.status, "active"),
          ));
      } else {
        // Insert new answer
        await tx.insert(jlptUserAnswers).values({
          userId,
          sessionId,
          questionId,
          chosenAnswer,
          isCorrect: computedIsCorrect,
          isSkipped,
          timeSpentSeconds: timeSpentSeconds ?? null,
        });

        // Update session counters
        const setClause: { lastActivityAt: Date; correct?: SQL; answered?: SQL; skipped?: SQL; timeSpentSeconds?: number } = {
          lastActivityAt: new Date(),
        };

        if (isSkipped) {
          setClause.skipped = sql`${jlptPracticeSessions.skipped} + 1`;
        } else {
          setClause.answered = sql`${jlptPracticeSessions.answered} + 1`;
        }

        if (computedIsCorrect) {
          setClause.correct = sql`${jlptPracticeSessions.correct} + 1`;
        }

        if (totalTimeSpentSeconds !== undefined) {
          setClause.timeSpentSeconds = totalTimeSpentSeconds;
        }

        await tx
          .update(jlptPracticeSessions)
          .set(setClause)
          .where(and(
            eq(jlptPracticeSessions.id, sessionId),
            eq(jlptPracticeSessions.userId, userId),
            eq(jlptPracticeSessions.status, "active"),
          ));
      }

      // Upsert daily study streak status
      const studyDate = new Date().toLocaleDateString("sv-SE");
      if (!wasAlreadyAnswered) {
        await tx
          .insert(studyStreaks)
          .values({
            userId,
            studyDate,
            questionsDone: 1,
            correct: computedIsCorrect ? 1 : 0,
          })
          .onConflictDoUpdate({
            target: [studyStreaks.userId, studyStreaks.studyDate],
            set: {
              questionsDone: sql`${studyStreaks.questionsDone} + 1`,
              correct: computedIsCorrect ? sql`${studyStreaks.correct} + 1` : studyStreaks.correct,
            },
          });
      } else {
        let correctDiff = 0;
        if (oldAnswer.isCorrect && !computedIsCorrect) {
          correctDiff = -1;
        } else if (!oldAnswer.isCorrect && computedIsCorrect) {
          correctDiff = 1;
        }

        if (correctDiff !== 0) {
          await tx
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
      });
    }),

  completeSession: jlptActiveProcedure
    .input(z.object({ sessionId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const { sessionId } = input;
      return ctx.db.transaction(async (tx) => {
        await tx.execute(sql`select id from ${jlptPracticeSessions} where ${jlptPracticeSessions.id} = ${sessionId} and ${jlptPracticeSessions.userId} = ${userId} for update`);
        const [session] = await tx.select().from(jlptPracticeSessions).where(and(eq(jlptPracticeSessions.id, sessionId), eq(jlptPracticeSessions.userId, userId))).limit(1);
        if (!session) throw new TRPCError({ code: "NOT_FOUND", message: "Sesi latihan tidak ditemukan" });
        if (session.status !== "active") throw new TRPCError({ code: "CONFLICT", message: "Sesi latihan sudah terkunci" });
        const [summary] = await tx.select({
          answered: sql<number>`count(*) filter (where ${jlptUserAnswers.isSkipped} = false)`,
          skipped: sql<number>`count(*) filter (where ${jlptUserAnswers.isSkipped} = true)`,
          correct: sql<number>`count(*) filter (where ${jlptUserAnswers.isCorrect} = true)`,
        }).from(jlptUserAnswers).where(and(eq(jlptUserAnswers.sessionId, sessionId), eq(jlptUserAnswers.userId, userId)));
        const correct = Number(summary?.correct ?? 0);
        const scorePercent = session.totalQuestions > 0 ? Math.round((correct / session.totalQuestions) * 100) : 0;
        const [updatedSession] = await tx.update(jlptPracticeSessions).set({ answered: Number(summary?.answered ?? 0), skipped: Number(summary?.skipped ?? 0), correct, scorePercent, status: "completed", completedAt: new Date(), lastActivityAt: new Date() }).where(and(eq(jlptPracticeSessions.id, sessionId), eq(jlptPracticeSessions.userId, userId), eq(jlptPracticeSessions.status, "active"))).returning();
        return updatedSession;
      });
    }),

  history: jlptActiveProcedure.query(async ({ ctx }) => {
    const userId = ctx.user.id;

    return ctx.db
      .select()
      .from(jlptPracticeSessions)
      .where(eq(jlptPracticeSessions.userId, userId))
      .orderBy(desc(jlptPracticeSessions.startedAt))
      .limit(20);
  }),

  sessionDetail: jlptActiveProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const { sessionId } = input;

      const sessionResult = await ctx.db
        .select()
        .from(jlptPracticeSessions)
        .where(
          and(
            eq(jlptPracticeSessions.id, sessionId),
            eq(jlptPracticeSessions.userId, userId)
          )
        )
        .limit(1);

      const session = sessionResult[0];
      if (!session) return null;

      // Join to get session questions in order, with user answers (left join)
      const answersResult = await ctx.db
        .select({
          question: jlptQuestions,
          answer: jlptUserAnswers,
        })
        .from(jlptSessionQuestions)
        .innerJoin(jlptQuestions, eq(jlptSessionQuestions.questionId, jlptQuestions.id))
        .leftJoin(
          jlptUserAnswers,
          and(
            eq(jlptUserAnswers.sessionId, sessionId),
            eq(jlptUserAnswers.questionId, jlptQuestions.id),
            eq(jlptUserAnswers.userId, userId),
          )
        )
        .where(eq(jlptSessionQuestions.sessionId, sessionId))
        .orderBy(jlptSessionQuestions.orderIndex);

      const isCompleted = session.status === "completed";

      const sanitizedAnswers = answersResult.map((r) => {
        const q = r.question;
        return {
          ...r,
          question: {
            ...q,
            correctAnswer: isCompleted ? q.correctAnswer : "",
            explanation: isCompleted ? q.explanation : "",
          },
        };
      });

      return {
        session,
        answers: sanitizedAnswers,
      };
    }),

  resumeSession: jlptActiveProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const { sessionId } = input;

      const sessionResult = await ctx.db
        .select()
        .from(jlptPracticeSessions)
        .where(
          and(
            eq(jlptPracticeSessions.id, sessionId),
            eq(jlptPracticeSessions.userId, userId)
          )
        )
        .limit(1);

      const session = sessionResult[0];
      if (!session) {
        throw new Error("Sesi tidak ditemukan");
      }

      const sessionQuestionsResult = await ctx.db
        .select({
          question: jlptQuestions,
        })
        .from(jlptSessionQuestions)
        .innerJoin(jlptQuestions, eq(jlptSessionQuestions.questionId, jlptQuestions.id))
        .where(eq(jlptSessionQuestions.sessionId, sessionId))
        .orderBy(jlptSessionQuestions.orderIndex);

      const answersResult = await ctx.db
        .select()
        .from(jlptUserAnswers)
        .where(and(
          eq(jlptUserAnswers.sessionId, sessionId),
          eq(jlptUserAnswers.userId, userId),
        ));

      const isCompleted = session.status === "completed";

      const sanitizedQuestions = sessionQuestionsResult.map((r) => {
        const q = r.question;
        return {
          ...q,
          correctAnswer: isCompleted ? q.correctAnswer : "",
          explanation: isCompleted ? q.explanation : "",
        };
      });

      return {
        session,
        questions: sanitizedQuestions,
        answers: answersResult,
      };
    }),

  leaderboard: jlptActiveProcedure
    .input(z.object({ level: z.string() }))
    .query(async ({ ctx, input }) => {
      const { level } = input;

      const result = await ctx.db
        .select({
          name: users.name,
          totalSessions: sql<number>`count(${jlptPracticeSessions.id})`,
          totalCorrect: sql<number>`sum(${jlptPracticeSessions.correct})`,
          avgScore: sql<number>`round(avg(${jlptPracticeSessions.scorePercent}))`,
        })
        .from(jlptPracticeSessions)
        .innerJoin(users, eq(jlptPracticeSessions.userId, users.id))
        .where(
          and(
            eq(jlptPracticeSessions.status, "completed"),
            eq(jlptPracticeSessions.level, level)
          )
        )
        .groupBy(jlptPracticeSessions.userId, users.name)
        .orderBy(desc(sql`sum(${jlptPracticeSessions.correct})`))
        .limit(10);

      return result.map((r, idx) => ({
        rank: idx + 1,
        name: r.name || "Anonymous",
        score: Number(r.totalCorrect || 0),
        exercises: Number(r.totalSessions || 0),
        accuracy: `${r.avgScore || 0}%`,
      }));
    }),
});
