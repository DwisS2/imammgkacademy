import { router, kaigoActiveProcedure } from "../trpc";
import { bookmarks } from "@/db/schema/bookmarks";
import { questions } from "@/db/schema/questions";
import { eq, and } from "drizzle-orm";
import { z } from "zod";

export const bookmarksRouter = router({
  toggle: kaigoActiveProcedure
    .input(
      z.object({
        questionId: z.string(),
        note: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const { questionId, note } = input;

      const existing = await ctx.db
        .select()
        .from(bookmarks)
        .where(and(eq(bookmarks.userId, userId), eq(bookmarks.questionId, questionId)))
        .limit(1);

      if (existing.length > 0) {
        await ctx.db
          .delete(bookmarks)
          .where(and(eq(bookmarks.userId, userId), eq(bookmarks.questionId, questionId)));
        return { bookmarked: false };
      } else {
        await ctx.db.insert(bookmarks).values({
          userId,
          questionId,
          note: note || null,
        });
        return { bookmarked: true };
      }
    }),

  updateNote: kaigoActiveProcedure
    .input(
      z.object({
        questionId: z.string(),
        note: z.string().nullable(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const { questionId, note } = input;

      await ctx.db
        .update(bookmarks)
        .set({ note })
        .where(and(eq(bookmarks.userId, userId), eq(bookmarks.questionId, questionId)));

      return { success: true };
    }),

  list: kaigoActiveProcedure.query(async ({ ctx }) => {
    const userId = ctx.user.id;
    
    return ctx.db
      .select({
        question: questions,
        note: bookmarks.note,
        bookmarkedAt: bookmarks.createdAt,
      })
      .from(bookmarks)
      .innerJoin(questions, eq(bookmarks.questionId, questions.id))
      .where(
        and(
          eq(bookmarks.userId, userId),
          eq(questions.isVerified, true)
        )
      );
  }),

  isBookmarked: kaigoActiveProcedure
    .input(z.object({ questionId: z.string() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const existing = await ctx.db
        .select()
        .from(bookmarks)
        .where(and(eq(bookmarks.userId, userId), eq(bookmarks.questionId, input.questionId)))
        .limit(1);
      return existing.length > 0;
    }),

  getBookmark: kaigoActiveProcedure
    .input(z.object({ questionId: z.string() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const existing = await ctx.db
        .select()
        .from(bookmarks)
        .where(and(eq(bookmarks.userId, userId), eq(bookmarks.questionId, input.questionId)))
        .limit(1);
      
      if (existing.length === 0) return null;
      return existing[0];
    }),
});
