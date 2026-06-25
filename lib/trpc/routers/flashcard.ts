import { router, adminProcedure, activeProcedure } from "../trpc";
import { flashcardSets } from "@/db/schema/flashcard_sets";
import { flashcardCards } from "@/db/schema/flashcard_cards";
import { eq, asc, inArray } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";

// ─── User-facing ─────────────────────────────────────────────────────────────

export const flashcardRouter = router({
  listSets: activeProcedure.query(async ({ ctx }) => {
    const sets = await ctx.db
      .select({
        id: flashcardSets.id,
        title: flashcardSets.title,
        description: flashcardSets.description,
        orderIndex: flashcardSets.orderIndex,
        createdAt: flashcardSets.createdAt,
      })
      .from(flashcardSets)
      .where(eq(flashcardSets.status, "published"))
      .orderBy(asc(flashcardSets.orderIndex), asc(flashcardSets.createdAt));

    if (sets.length === 0) return [];

    const counts = await ctx.db
      .select({ setId: flashcardCards.setId })
      .from(flashcardCards)
      .where(inArray(flashcardCards.setId, sets.map((s) => s.id)));

    const countMap = new Map<string, number>();
    for (const row of counts) {
      countMap.set(row.setId, (countMap.get(row.setId) ?? 0) + 1);
    }

    return sets.map((s) => ({ ...s, cardCount: countMap.get(s.id) ?? 0 }));
  }),

  getSet: activeProcedure
    .input(z.object({ id: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const [set] = await ctx.db
        .select()
        .from(flashcardSets)
        .where(eq(flashcardSets.id, input.id))
        .limit(1);

      if (!set || set.status !== "published") {
        throw new TRPCError({ code: "NOT_FOUND" });
      }

      const cards = await ctx.db
        .select()
        .from(flashcardCards)
        .where(eq(flashcardCards.setId, input.id))
        .orderBy(asc(flashcardCards.orderIndex));

      return { ...set, cards };
    }),
});

// ─── Admin ────────────────────────────────────────────────────────────────────

const cardInputSchema = z.object({
  term: z.string().min(1),
  reading: z.string().optional(),
  definition: z.string().min(1),
  audioUrl: z.string().optional(),
});

export const adminFlashcardRouter = router({
  listSets: adminProcedure.query(async ({ ctx }) => {
    const sets = await ctx.db
      .select()
      .from(flashcardSets)
      .orderBy(asc(flashcardSets.orderIndex), asc(flashcardSets.createdAt));

    // Card counts
    const counts = await ctx.db
      .select({ setId: flashcardCards.setId })
      .from(flashcardCards);

    const countMap = new Map<string, number>();
    for (const row of counts) {
      countMap.set(row.setId, (countMap.get(row.setId) ?? 0) + 1);
    }

    return sets.map((s) => ({ ...s, cardCount: countMap.get(s.id) ?? 0 }));
  }),

  getSet: adminProcedure
    .input(z.object({ id: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const [set] = await ctx.db
        .select()
        .from(flashcardSets)
        .where(eq(flashcardSets.id, input.id))
        .limit(1);

      if (!set) throw new TRPCError({ code: "NOT_FOUND" });

      const cards = await ctx.db
        .select()
        .from(flashcardCards)
        .where(eq(flashcardCards.setId, input.id))
        .orderBy(asc(flashcardCards.orderIndex));

      return { ...set, cards };
    }),

  saveSet: adminProcedure
    .input(
      z.object({
        id: z.string().uuid().optional(),
        title: z.string().min(1).max(200),
        description: z.string().max(500).optional(),
        status: z.enum(["draft", "published"]),
        orderIndex: z.number().int().min(0).optional(),
        cards: z.array(cardInputSchema),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { id, cards, ...meta } = input;

      if (id) {
        // Update existing set
        const [existing] = await ctx.db
          .select({ id: flashcardSets.id })
          .from(flashcardSets)
          .where(eq(flashcardSets.id, id))
          .limit(1);

        if (!existing) throw new TRPCError({ code: "NOT_FOUND" });

        await ctx.db
          .update(flashcardSets)
          .set({ ...meta, updatedAt: new Date() })
          .where(eq(flashcardSets.id, id));

        // Replace all cards
        await ctx.db.delete(flashcardCards).where(eq(flashcardCards.setId, id));

        if (cards.length > 0) {
          await ctx.db.insert(flashcardCards).values(
            cards.map((c, i) => ({
              setId: id,
              term: c.term,
              reading: c.reading ?? null,
              definition: c.definition,
              audioUrl: c.audioUrl ?? null,
              orderIndex: i,
            }))
          );
        }

        return { id };
      } else {
        // Create new set
        const [set] = await ctx.db
          .insert(flashcardSets)
          .values({
            title: meta.title,
            description: meta.description ?? null,
            status: meta.status,
            orderIndex: meta.orderIndex ?? 0,
          })
          .returning({ id: flashcardSets.id });

        if (cards.length > 0) {
          await ctx.db.insert(flashcardCards).values(
            cards.map((c, i) => ({
              setId: set.id,
              term: c.term,
              reading: c.reading ?? null,
              definition: c.definition,
              audioUrl: c.audioUrl ?? null,
              orderIndex: i,
            }))
          );
        }

        return { id: set.id };
      }
    }),

  deleteSet: adminProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .delete(flashcardSets)
        .where(eq(flashcardSets.id, input.id));
      return { success: true };
    }),
});
