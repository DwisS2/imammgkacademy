import { router, kaigoActiveProcedure } from "../trpc";
import { userAnswers } from "@/db/schema/user_answers";
import { questions } from "@/db/schema/questions";
import { eq, and, sql } from "drizzle-orm";
import { calculateStreak } from "./study_streaks";

export const statsRouter = router({
  overview: kaigoActiveProcedure.query(async ({ ctx }) => {
    const userId = ctx.user.id;

    const [counts] = await ctx.db
      .select({
        total: sql<number>`count(*)`,
        correct: sql<number>`count(case when ${userAnswers.isCorrect} = true then 1 end)`,
      })
      .from(userAnswers)
      .innerJoin(questions, eq(userAnswers.questionId, questions.id))
      .where(and(eq(userAnswers.userId, userId), eq(questions.isVerified, true)));

    const streak = await calculateStreak(ctx.db, userId);

    const total = Number(counts?.total || 0);
    const correct = Number(counts?.correct || 0);
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

    return {
      total,
      correct,
      accuracy,
      currentStreak: streak.currentStreak,
      longestStreak: streak.longestStreak,
      todayCompleted: streak.todayCompleted,
    };
  }),

  bySubject: kaigoActiveProcedure.query(async ({ ctx }) => {
    const userId = ctx.user.id;

    const result = await ctx.db
      .select({
        subjectId: questions.subjectId,
        subjectName: questions.subjectName,
        total: sql<number>`count(${userAnswers.id})`,
        correct: sql<number>`count(case when ${userAnswers.isCorrect} = true then 1 end)`,
      })
      .from(userAnswers)
      .innerJoin(questions, eq(userAnswers.questionId, questions.id))
      .where(and(eq(userAnswers.userId, userId), eq(questions.isVerified, true)))
      .groupBy(questions.subjectId, questions.subjectName);

    return result.map((r) => {
      const total = Number(r.total || 0);
      const correct = Number(r.correct || 0);
      return {
        subjectId: r.subjectId,
        subjectName: r.subjectName,
        total,
        correct,
        accuracy: total > 0 ? Math.round((correct / total) * 100) : 0,
      };
    });
  }),

  byYear: kaigoActiveProcedure.query(async ({ ctx }) => {
    const userId = ctx.user.id;

    const result = await ctx.db
      .select({
        year: questions.year,
        examRound: questions.examRound,
        total: sql<number>`count(${userAnswers.id})`,
        correct: sql<number>`count(case when ${userAnswers.isCorrect} = true then 1 end)`,
      })
      .from(userAnswers)
      .innerJoin(questions, eq(userAnswers.questionId, questions.id))
      .where(and(eq(userAnswers.userId, userId), eq(questions.isVerified, true)))
      .groupBy(questions.year, questions.examRound);

    return result.map((r) => {
      const total = Number(r.total || 0);
      const correct = Number(r.correct || 0);
      return {
        year: r.year,
        examRound: r.examRound,
        total,
        correct,
        accuracy: total > 0 ? Math.round((correct / total) * 100) : 0,
      };
    });
  }),
});
