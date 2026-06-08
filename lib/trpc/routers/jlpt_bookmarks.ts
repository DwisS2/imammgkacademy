import { router, protectedProcedure } from "../trpc";
import { jlptBookmarks } from "@/db/schema/jlpt_bookmarks";
import { jlptQuestions } from "@/db/schema/jlpt_questions";
import { eq, and } from "drizzle-orm";
import { z } from "zod";

export const jlptBookmarksRouter = router({
  toggle: protectedProcedure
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
        .from(jlptBookmarks)
        .where(
          and(
            eq(jlptBookmarks.userId, userId),
            eq(jlptBookmarks.questionId, questionId)
          )
        )
        .limit(1);

      if (existing.length > 0) {
        await ctx.db
          .delete(jlptBookmarks)
          .where(
            and(
              eq(jlptBookmarks.userId, userId),
              eq(jlptBookmarks.questionId, questionId)
            )
          );
        return { bookmarked: false };
      } else {
        await ctx.db.insert(jlptBookmarks).values({
          userId,
          questionId,
          note: note || null,
        });
        return { bookmarked: true };
      }
    }),

  updateNote: protectedProcedure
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
        .update(jlptBookmarks)
        .set({ note })
        .where(
          and(
            eq(jlptBookmarks.userId, userId),
            eq(jlptBookmarks.questionId, questionId)
          )
        );

      return { success: true };
    }),

  list: protectedProcedure.query(async ({ ctx }) => {
    const userId = ctx.user.id;

    return ctx.db
      .select({
        question: jlptQuestions,
        note: jlptBookmarks.note,
        bookmarkedAt: jlptBookmarks.createdAt,
      })
      .from(jlptBookmarks)
      .innerJoin(jlptQuestions, eq(jlptBookmarks.questionId, jlptQuestions.id))
      .where(
        and(
          eq(jlptBookmarks.userId, userId),
          eq(jlptQuestions.status, "published")
        )
      );
  }),

  isBookmarked: protectedProcedure
    .input(z.object({ questionId: z.string() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const existing = await ctx.db
        .select()
        .from(jlptBookmarks)
        .where(
          and(
            eq(jlptBookmarks.userId, userId),
            eq(jlptBookmarks.questionId, input.questionId)
          )
        )
        .limit(1);
      return existing.length > 0;
    }),

  getBookmark: protectedProcedure
    .input(z.object({ questionId: z.string() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.user.id;
      const existing = await ctx.db
        .select()
        .from(jlptBookmarks)
        .where(
          and(
            eq(jlptBookmarks.userId, userId),
            eq(jlptBookmarks.questionId, input.questionId)
          )
        )
        .limit(1);

      if (existing.length === 0) return null;
      return existing[0];
    }),
});
