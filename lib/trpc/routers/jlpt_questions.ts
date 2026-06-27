import { router, publicProcedure, jlptActiveProcedure } from "../trpc";
import { jlptQuestions } from "@/db/schema/jlpt_questions";
import { eq, and, inArray } from "drizzle-orm";
import { z } from "zod";

export const jlptQuestionsRouter = router({
  list: jlptActiveProcedure
    .input(
      z.object({
        level: z.string().optional(),
        section: z.string().optional(),
        sections: z.array(z.string()).optional(),
        ids: z.array(z.string()).optional(),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      const conditions = [eq(jlptQuestions.status, "published")];

      if (input?.level) {
        conditions.push(eq(jlptQuestions.level, input.level));
      }
      if (input?.section) {
        conditions.push(eq(jlptQuestions.section, input.section));
      }
      if (input?.sections && input.sections.length > 0) {
        conditions.push(inArray(jlptQuestions.section, input.sections));
      }
      if (input?.ids && input.ids.length > 0) {
        conditions.push(inArray(jlptQuestions.id, input.ids));
      }

      // Secure list query to strip correctAnswer and explanation to prevent cheat leak
      const result = await ctx.db
        .select()
        .from(jlptQuestions)
        .where(and(...conditions));

      return result.map((q) => ({
        ...q,
        correctAnswer: "",
        explanation: "",
      }));
    }),

  byId: jlptActiveProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const result = await ctx.db
        .select()
        .from(jlptQuestions)
        .where(
          and(
            eq(jlptQuestions.id, input.id),
            eq(jlptQuestions.status, "published")
          )
        )
        .limit(1);
      
      const q = result[0];
      if (!q) return null;

      // Secure byId query to strip correctAnswer and explanation to prevent cheat leak
      return {
        ...q,
        correctAnswer: "",
        explanation: "",
      };
    }),

  sections: jlptActiveProcedure
    .input(z.object({ level: z.string() }))
    .query(async ({ ctx, input }) => {
      const result = await ctx.db
        .select({
          section: jlptQuestions.section,
        })
        .from(jlptQuestions)
        .where(
          and(
            eq(jlptQuestions.level, input.level),
            eq(jlptQuestions.status, "published")
          )
        )
        .groupBy(jlptQuestions.section);

      return result.map((r) => r.section);
    }),

  guestList: publicProcedure
    .input(
      z.object({
        level: z.string().optional(),
        section: z.string().optional(),
      }).optional()
    )
    .query(async ({ ctx, input }) => {
      const conditions = [eq(jlptQuestions.status, "published")];

      if (input?.level) {
        conditions.push(eq(jlptQuestions.level, input.level));
      }
      if (input?.section) {
        conditions.push(eq(jlptQuestions.section, input.section));
      }

      const result = await ctx.db
        .select()
        .from(jlptQuestions)
        .where(and(...conditions))
        .limit(5);

      return result.map((q) => ({
        ...q,
        correctAnswer: "",
        explanation: "",
      }));
    }),
});
