import { router, publicProcedure, protectedProcedure, kaigoActiveProcedure } from "../trpc";
import { questions } from "@/db/schema/questions";
import { kaigoUnits } from "@/db/schema/kaigo_units";
import { eq, inArray, and, asc, desc, sql } from "drizzle-orm";
import { z } from "zod";
import { normalizeQuestionChoices } from "@/lib/kaigofukushi/choices";

function normalizeQuestionRow<T extends { id: string; choices: unknown }>(question: T) {
  return {
    ...question,
    choices: normalizeQuestionChoices(question.choices, {
      questionId: question.id,
      warn: (message) => console.warn(`[kaigo choices] ${message}`),
    }),
  };
}

export const questionsRouter = router({
  list: protectedProcedure
    .input(
      z.object({
        year: z.number().optional(),
        subjectId: z.number().optional(),
        unitId: z.string().uuid().optional(),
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
      if (input?.unitId !== undefined) {
        conditions.push(eq(questions.unitId, input.unitId));
      }
      if (input?.source !== undefined) {
        conditions.push(eq(questions.source, input.source));
      }
      if (input?.ids !== undefined && input.ids.length > 0) {
        conditions.push(inArray(questions.id, input.ids));
      }

      const result = await ctx.db
        .select()
        .from(questions)
        .where(and(...conditions))
        .orderBy(asc(questions.number));

      return result.map(normalizeQuestionRow);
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
      return result[0] ? normalizeQuestionRow(result[0]) : null;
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
        unitId: z.string().uuid().optional(),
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
      if (input?.unitId !== undefined) {
        conditions.push(eq(questions.unitId, input.unitId));
      }

      return ctx.db
        .select({
          id: questions.id,
          year: questions.year,
          examRound: questions.examRound,
          subjectId: questions.subjectId,
          subjectName: questions.subjectName,
          unitId: questions.unitId,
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

  units: kaigoActiveProcedure
    .input(z.object({ subjectId: z.number().int().optional() }).optional())
    .query(async ({ ctx, input }) => {
      const conditions = [
        eq(kaigoUnits.isActive, true),
        eq(kaigoUnits.isArchived, false),
      ];
      if (input?.subjectId !== undefined) conditions.push(eq(kaigoUnits.subjectId, input.subjectId));

      return ctx.db
        .select({
          id: kaigoUnits.id,
          subjectId: kaigoUnits.subjectId,
          subjectName: kaigoUnits.subjectNameSnapshot,
          code: kaigoUnits.code,
          nameJa: kaigoUnits.nameJa,
          nameId: kaigoUnits.nameId,
          position: kaigoUnits.position,
          questionCount: sql<number>`count(${questions.id})::integer`,
        })
        .from(kaigoUnits)
        .innerJoin(questions, and(eq(questions.unitId, kaigoUnits.id), eq(questions.isVerified, true)))
        .where(and(...conditions))
        .groupBy(kaigoUnits.id)
        .having(sql`count(${questions.id}) > 0`)
        .orderBy(asc(kaigoUnits.subjectId), asc(kaigoUnits.position), asc(kaigoUnits.code));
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

      return result.map(normalizeQuestionRow);
    }),
});
