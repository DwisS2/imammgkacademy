import { router, protectedProcedure } from "../trpc";
import { questionNotes } from "@/db/schema/question_notes";
import { eq, and } from "drizzle-orm";
import { z } from "zod";

export const questionNotesRouter = router({
  getNote: protectedProcedure
    .input(z.object({ questionId: z.string() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const { questionId } = input;

      const result = await ctx.db
        .select()
        .from(questionNotes)
        .where(and(eq(questionNotes.userId, userId), eq(questionNotes.questionId, questionId)))
        .limit(1);

      return result[0] || null;
    }),

  upsertNote: protectedProcedure
    .input(
      z.object({
        questionId: z.string(),
        content: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const { questionId, content } = input;

      const existing = await ctx.db
        .select()
        .from(questionNotes)
        .where(and(eq(questionNotes.userId, userId), eq(questionNotes.questionId, questionId)))
        .limit(1);

      if (existing.length > 0) {
        const [updated] = await ctx.db
          .update(questionNotes)
          .set({
            content,
            updatedAt: new Date(),
          })
          .where(eq(questionNotes.id, existing[0].id))
          .returning();
        return updated;
      } else {
        const [inserted] = await ctx.db
          .insert(questionNotes)
          .values({
            userId,
            questionId,
            content,
          })
          .returning();
        return inserted;
      }
    }),

  deleteNote: protectedProcedure
    .input(z.object({ questionId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const { questionId } = input;

      await ctx.db
        .delete(questionNotes)
        .where(and(eq(questionNotes.userId, userId), eq(questionNotes.questionId, questionId)));

      return { success: true };
    }),
});
