import { router, publicProcedure, protectedProcedure, kaigoActiveProcedure } from "../trpc";
import { questions } from "@/db/schema/questions";
import { eq, inArray, and, asc, desc, sql } from "drizzle-orm";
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
        count: sql<number>`count(${questions.id})::integer`,
        subjects: sql<number>`count(distinct ${questions.subjectId})::integer`,
      })
      .from(questions)
      .where(eq(questions.isVerified, true))
      .groupBy(questions.year, questions.examRound)
      .orderBy(desc(questions.year));

    return result;
  }),

  listSummary: kaigoActiveProcedure
    .input(
      z.object({
        year: z.number().optional(),
        subjectId: z.number().optional(),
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
        .where(and(...conditions))
        .orderBy(asc(questions.number));
    }),

  subjects: protectedProcedure.query(async ({ ctx }) => {
    const result = await ctx.db
      .select({
        id: questions.subjectId,
        name: questions.subjectName,
        count: sql<number>`count(${questions.id})::integer`,
        years: sql<number>`count(distinct ${questions.year})::integer`,
      })
      .from(questions)
      .where(eq(questions.isVerified, true))
      .groupBy(questions.subjectId, questions.subjectName)
      .orderBy(asc(questions.subjectId));

    return result;
  }),

  randomIds: kaigoActiveProcedure
    .input(
      z.object({
        limit: z.number().default(10),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const result = await ctx.db
        .select({
          id: questions.id,
        })
        .from(questions)
        .where(eq(questions.isVerified, true))
        .orderBy(sql`random()`)
        .limit(input.limit);

      return result.map((r) => r.id);
    }),

  guestList: publicProcedure
    .input(
      z.object({
        year: z.number().optional(),
        subjectId: z.number().optional(),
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

      const result = await ctx.db
        .select()
        .from(questions)
        .where(and(...conditions))
        .orderBy(asc(questions.number))
        .limit(5);

      return result.map((q) => ({
        ...q,
        correctChoiceId: "",
        explanationHtml: "",
        explanationId: "",
      }));
    }),
});

