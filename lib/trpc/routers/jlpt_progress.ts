import { router, jlptActiveProcedure } from "../trpc";
import { jlptPracticeSessions } from "@/db/schema/jlpt_practice_sessions";
import { jlptUserAnswers } from "@/db/schema/jlpt_user_answers";
import { jlptSessionQuestions } from "@/db/schema/jlpt_session_questions";
import { jlptQuestions } from "@/db/schema/jlpt_questions";
import { studyStreaks } from "@/db/schema/study_streaks";
import { users } from "@/db/schema/users";
import { eq, and, desc, sql, inArray } from "drizzle-orm";
import { z } from "zod";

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

      // 1. Fetch correct answer from DB to verify securely
      const qResult = await ctx.db
        .select({ correctAnswer: jlptQuestions.correctAnswer })
        .from(jlptQuestions)
        .where(eq(jlptQuestions.id, questionId))
        .limit(1);

      const dbQuestion = qResult[0];
      if (!dbQuestion) {
        throw new Error("Pertanyaan tidak ditemukan");
      }

      const computedIsCorrect = chosenAnswer === dbQuestion.correctAnswer;

      const existing = await ctx.db
        .select()
        .from(jlptUserAnswers)
        .where(
          and(
            eq(jlptUserAnswers.sessionId, sessionId),
            eq(jlptUserAnswers.questionId, questionId)
          )
        )
        .limit(1);

      const wasAlreadyAnswered = existing.length > 0;
      const oldAnswer = existing[0];

      if (wasAlreadyAnswered) {
        // Update user answer
        await ctx.db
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
        const setClause: any = {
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

        await ctx.db
          .update(jlptPracticeSessions)
          .set(setClause)
          .where(eq(jlptPracticeSessions.id, sessionId));
      } else {
        // Insert new answer
        await ctx.db.insert(jlptUserAnswers).values({
          userId,
          sessionId,
          questionId,
          chosenAnswer,
          isCorrect: computedIsCorrect,
          isSkipped,
          timeSpentSeconds: timeSpentSeconds ?? null,
        });

        // Update session counters
        const setClause: any = {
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

        await ctx.db
          .update(jlptPracticeSessions)
          .set(setClause)
          .where(eq(jlptPracticeSessions.id, sessionId));
      }

      // Upsert daily study streak status
      const studyDate = new Date().toLocaleDateString("sv-SE");
      if (!wasAlreadyAnswered) {
        await ctx.db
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

  completeSession: jlptActiveProcedure
    .input(z.object({ sessionId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const { sessionId } = input;

      const sessionResult = await ctx.db
        .select()
        .from(jlptPracticeSessions)
        .where(eq(jlptPracticeSessions.id, sessionId))
        .limit(1);

      const session = sessionResult[0];
      if (!session) {
        throw new Error("Sesi latihan tidak ditemukan");
      }

      const scorePercent =
        session.totalQuestions > 0 ? Math.round((session.correct / session.totalQuestions) * 100) : 0;

      const [updatedSession] = await ctx.db
        .update(jlptPracticeSessions)
        .set({
          scorePercent,
          status: "completed",
          completedAt: new Date(),
          lastActivityAt: new Date(),
        })
        .where(eq(jlptPracticeSessions.id, sessionId))
        .returning();

      return updatedSession;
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
            eq(jlptUserAnswers.questionId, jlptQuestions.id)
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
        .where(eq(jlptUserAnswers.sessionId, sessionId));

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
