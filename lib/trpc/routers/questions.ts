import { router, protectedProcedure, kaigoActiveProcedure } from "../trpc";
import { questions } from "@/db/schema/questions";
import { eq, inArray, and, asc } from "drizzle-orm";
import { z } from "zod";

export const questionsRouter = router({
  list: protectedProcedure
    .input(
      z.object({
        year: z.number().optional(),
        subjectId: z.number().optional(),
        source: z.string().optional(),
        ids: z.array(z.string()).optional(),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      const conditions = [eq(questions.isVerified, true)];

      if (input?.year !== undefined) {
        conditions.push(eq(questions.year, input.year));
      }
      if (input?.subjectId !== undefined) {
        conditions.push(eq(questions.subjectId, input.subjectId));
      }
      if (input?.source !== undefined) {
        conditions.push(eq(questions.source, input.source));
      }
      if (input?.ids !== undefined && input.ids.length > 0) {
        conditions.push(inArray(questions.id, input.ids));
      }

      return ctx.db
        .select()
        .from(questions)
        .where(and(...conditions))
        .orderBy(asc(questions.number));
    }),

  byId: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const result = await ctx.db
        .select()
        .from(questions)
        .where(
          and(
            eq(questions.id, input.id),
            eq(questions.isVerified, true)
          )
        )
        .limit(1);
      return result[0] || null;
    }),

  years: protectedProcedure.query(async ({ ctx }) => {
    const result = await ctx.db
      .select({
        year: questions.year,
        examRound: questions.examRound,
      })
      .from(questions)
      .where(eq(questions.isVerified, true));

    const distinctMap = new Map<number, string>();
    for (const r of result) {
      distinctMap.set(r.year, r.examRound);
    }
    
    return Array.from(distinctMap.entries())
      .map(([year, examRound]) => ({ year, examRound }))
      .sort((a, b) => b.year - a.year);
  }),

  listSummary: kaigoActiveProcedure.query(async ({ ctx }) => {
    return ctx.db
      .select({
        id: questions.id,
        year: questions.year,
        examRound: questions.examRound,
        subjectId: questions.subjectId,
        subjectName: questions.subjectName,
        number: questions.number,
        promptHtml: questions.promptHtml,
      })
      .from(questions)
      .where(eq(questions.isVerified, true))
      .orderBy(asc(questions.number));
  }),

  subjects: protectedProcedure.query(async ({ ctx }) => {
    const result = await ctx.db
      .select({
        id: questions.subjectId,
        name: questions.subjectName,
      })
      .from(questions)
      .where(eq(questions.isVerified, true));

    const distinctMap = new Map<number, string>();
    for (const r of result) {
      distinctMap.set(r.id, r.name);
    }

    return Array.from(distinctMap.entries())
      .map(([id, name]) => ({ id, name }))
      .sort((a, b) => a.id - b.id);
  }),
});
