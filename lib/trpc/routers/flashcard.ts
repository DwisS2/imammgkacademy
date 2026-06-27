import { router, publicProcedure, adminProcedure, activeProcedure } from "../trpc";
import { flashcardGroups } from "@/db/schema/flashcard_groups";
import { flashcardSets } from "@/db/schema/flashcard_sets";
import { flashcardCards } from "@/db/schema/flashcard_cards";
import { flashcardCardProgress } from "@/db/schema/flashcard_card_progress";
import { flashcardCardBookmarks } from "@/db/schema/flashcard_card_bookmarks";
import { eq, asc, inArray, and } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";

// ─── User-facing ─────────────────────────────────────────────────────────────

export const flashcardRouter = router({
  listGroups: activeProcedure.query(async ({ ctx }) => {
    const groups = await ctx.db
      .select()
      .from(flashcardGroups)
      .where(eq(flashcardGroups.status, "published"))
      .orderBy(asc(flashcardGroups.orderIndex), asc(flashcardGroups.createdAt));

    if (groups.length === 0) return [];

    // set counts per group
    const sets = await ctx.db
      .select({ id: flashcardSets.id, groupId: flashcardSets.groupId })
      .from(flashcardSets)
      .where(eq(flashcardSets.status, "published"));

    const countMap = new Map<string, number>();
    for (const s of sets) {
      if (!s.groupId) continue;
      countMap.set(s.groupId, (countMap.get(s.groupId) ?? 0) + 1);
    }

    return groups.map((g) => ({ ...g, setCount: countMap.get(g.id) ?? 0 }));
  }),

  listSets: activeProcedure
    .input(z.object({ groupId: z.string().uuid().optional() }).optional())
    .query(async ({ ctx, input }) => {
      const where = input?.groupId
        ? and(eq(flashcardSets.status, "published"), eq(flashcardSets.groupId, input.groupId))
        : eq(flashcardSets.status, "published");

      const sets = await ctx.db
        .select({
          id: flashcardSets.id,
          title: flashcardSets.title,
          description: flashcardSets.description,
          orderIndex: flashcardSets.orderIndex,
          createdAt: flashcardSets.createdAt,
        })
        .from(flashcardSets)
        .where(where)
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

  getSetDetail: activeProcedure
    .input(z.object({ id: z.string().uuid() }))
    .query(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;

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

      if (cards.length === 0) {
        return { ...set, cards: [], counts: { total: 0, belum: 0, masih: 0, dikuasai: 0 } };
      }

      const cardIds = cards.map((c) => c.id);

      const [progressRows, bookmarkRows] = await Promise.all([
        ctx.db
          .select()
          .from(flashcardCardProgress)
          .where(and(eq(flashcardCardProgress.userId, userId), inArray(flashcardCardProgress.cardId, cardIds))),
        ctx.db
          .select({ cardId: flashcardCardBookmarks.cardId })
          .from(flashcardCardBookmarks)
          .where(and(eq(flashcardCardBookmarks.userId, userId), inArray(flashcardCardBookmarks.cardId, cardIds))),
      ]);

      const progressMap = new Map(progressRows.map((p) => [p.cardId, p.status]));
      const bookmarkedSet = new Set(bookmarkRows.map((b) => b.cardId));

      let masih = 0, dikuasai = 0;
      for (const p of progressRows) {
        if (p.status === "masih_dipelajari") masih++;
        else if (p.status === "dikuasai") dikuasai++;
      }
      const belum = cards.length - masih - dikuasai;

      return {
        ...set,
        cards: cards.map((c) => ({
          ...c,
          status: (progressMap.get(c.id) ?? "belum_dipelajari") as "belum_dipelajari" | "masih_dipelajari" | "dikuasai",
          isBookmarked: bookmarkedSet.has(c.id),
        })),
        counts: { total: cards.length, belum, masih, dikuasai },
      };
    }),

  setCardProgress: activeProcedure
    .input(z.object({
      cardId: z.string().uuid(),
      status: z.enum(["masih_dipelajari", "dikuasai"]),
    }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      await ctx.db
        .insert(flashcardCardProgress)
        .values({ userId, cardId: input.cardId, status: input.status, updatedAt: new Date() })
        .onConflictDoUpdate({
          target: [flashcardCardProgress.userId, flashcardCardProgress.cardId],
          set: { status: input.status, updatedAt: new Date() },
        });
      return { success: true };
    }),

  toggleBookmark: activeProcedure
    .input(z.object({ cardId: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      const [existing] = await ctx.db
        .select({ id: flashcardCardBookmarks.id })
        .from(flashcardCardBookmarks)
        .where(and(eq(flashcardCardBookmarks.userId, userId), eq(flashcardCardBookmarks.cardId, input.cardId)))
        .limit(1);

      if (existing) {
        await ctx.db
          .delete(flashcardCardBookmarks)
          .where(and(eq(flashcardCardBookmarks.userId, userId), eq(flashcardCardBookmarks.cardId, input.cardId)));
        return { bookmarked: false };
      } else {
        await ctx.db
          .insert(flashcardCardBookmarks)
          .values({ userId, cardId: input.cardId });
        return { bookmarked: true };
      }
    }),

  guestListGroups: publicProcedure.query(async ({ ctx }) => {
    const groups = await ctx.db
      .select()
      .from(flashcardGroups)
      .where(eq(flashcardGroups.status, "published"))
      .orderBy(asc(flashcardGroups.orderIndex), asc(flashcardGroups.createdAt));

    if (groups.length === 0) return [];

    const sets = await ctx.db
      .select({ id: flashcardSets.id, groupId: flashcardSets.groupId })
      .from(flashcardSets)
      .where(eq(flashcardSets.status, "published"));

    const countMap = new Map<string, number>();
    for (const s of sets) {
      if (!s.groupId) continue;
      countMap.set(s.groupId, (countMap.get(s.groupId) ?? 0) + 1);
    }

    return groups.map((g) => ({ ...g, setCount: countMap.get(g.id) ?? 0 }));
  }),

  guestListSets: publicProcedure
    .input(z.object({ groupId: z.string().uuid().optional() }).optional())
    .query(async ({ ctx, input }) => {
      const where = input?.groupId
        ? and(eq(flashcardSets.status, "published"), eq(flashcardSets.groupId, input.groupId))
        : eq(flashcardSets.status, "published");

      const sets = await ctx.db
        .select({
          id: flashcardSets.id,
          title: flashcardSets.title,
          description: flashcardSets.description,
          orderIndex: flashcardSets.orderIndex,
          createdAt: flashcardSets.createdAt,
        })
        .from(flashcardSets)
        .where(where)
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

  guestGetSet: publicProcedure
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
        .orderBy(asc(flashcardCards.orderIndex))
        .limit(5);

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

const groupInputSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(300).optional(),
  colorKey: z.string().optional(),
  orderIndex: z.number().int().min(0).optional(),
  status: z.enum(["draft", "published"]),
});

export const adminFlashcardRouter = router({
  listGroups: adminProcedure.query(async ({ ctx }) => {
    const groups = await ctx.db
      .select()
      .from(flashcardGroups)
      .orderBy(asc(flashcardGroups.orderIndex), asc(flashcardGroups.createdAt));

    const sets = await ctx.db
      .select({ id: flashcardSets.id, groupId: flashcardSets.groupId })
      .from(flashcardSets);

    const countMap = new Map<string, number>();
    for (const s of sets) {
      if (!s.groupId) continue;
      countMap.set(s.groupId, (countMap.get(s.groupId) ?? 0) + 1);
    }

    return groups.map((g) => ({ ...g, setCount: countMap.get(g.id) ?? 0 }));
  }),

  createGroup: adminProcedure
    .input(groupInputSchema)
    .mutation(async ({ ctx, input }) => {
      const [g] = await ctx.db
        .insert(flashcardGroups)
        .values({
          name: input.name,
          description: input.description ?? null,
          colorKey: input.colorKey ?? "orange",
          orderIndex: input.orderIndex ?? 0,
          status: input.status,
        })
        .returning({ id: flashcardGroups.id });
      return { id: g!.id };
    }),

  updateGroup: adminProcedure
    .input(z.object({ id: z.string().uuid() }).merge(groupInputSchema))
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      await ctx.db
        .update(flashcardGroups)
        .set({ ...data, colorKey: data.colorKey ?? "orange", updatedAt: new Date() })
        .where(eq(flashcardGroups.id, id));
      return { id };
    }),

  deleteGroup: adminProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(flashcardGroups).where(eq(flashcardGroups.id, input.id));
      return { success: true };
    }),

  listSets: adminProcedure
    .input(z.object({ groupId: z.string().uuid().optional() }).optional())
    .query(async ({ ctx, input }) => {
      const where = input?.groupId
        ? eq(flashcardSets.groupId, input.groupId)
        : undefined;

      const sets = await ctx.db
        .select()
        .from(flashcardSets)
        .where(where)
        .orderBy(asc(flashcardSets.orderIndex), asc(flashcardSets.createdAt));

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
        groupId: z.string().uuid().nullable().optional(),
        title: z.string().min(1).max(200),
        description: z.string().max(500).optional(),
        status: z.enum(["draft", "published"]),
        orderIndex: z.number().int().min(0).optional(),
        cards: z.array(cardInputSchema),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { id, cards, groupId, ...meta } = input;

      if (id) {
        const [existing] = await ctx.db
          .select({ id: flashcardSets.id })
          .from(flashcardSets)
          .where(eq(flashcardSets.id, id))
          .limit(1);

        if (!existing) throw new TRPCError({ code: "NOT_FOUND" });

        await ctx.db
          .update(flashcardSets)
          .set({ ...meta, groupId: groupId ?? null, updatedAt: new Date() })
          .where(eq(flashcardSets.id, id));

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
        const [set] = await ctx.db
          .insert(flashcardSets)
          .values({
            groupId: groupId ?? null,
            title: meta.title,
            description: meta.description ?? null,
            status: meta.status,
            orderIndex: meta.orderIndex ?? 0,
          })
          .returning({ id: flashcardSets.id });

        if (cards.length > 0) {
          await ctx.db.insert(flashcardCards).values(
            cards.map((c, i) => ({
              setId: set!.id,
              term: c.term,
              reading: c.reading ?? null,
              definition: c.definition,
              audioUrl: c.audioUrl ?? null,
              orderIndex: i,
            }))
          );
        }

        return { id: set!.id };
      }
    }),

  deleteSet: adminProcedure
    .input(z.object({ id: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db.delete(flashcardSets).where(eq(flashcardSets.id, input.id));
      return { success: true };
    }),
});
