import { router, publicProcedure, adminProcedure, activeProcedure } from "../trpc";
import { flashcardGroups } from "@/db/schema/flashcard_groups";
import { flashcardSets } from "@/db/schema/flashcard_sets";
import { flashcardCards } from "@/db/schema/flashcard_cards";
import { flashcardCardProgress } from "@/db/schema/flashcard_card_progress";
import { flashcardCardBookmarks } from "@/db/schema/flashcard_card_bookmarks";
import { flashcardSessions } from "@/db/schema/flashcard_sessions";
import { flashcardReviewEvents } from "@/db/schema/flashcard_review_events";
import { users } from "@/db/schema/users";
import { eq, asc, inArray, and, sql, desc } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { applyFlashcardReview, type FlashcardReviewResult } from "@/lib/flashcard/mastery";
import { resolveFlashcardActivityStatus, resolveFlashcardStudentProgressStatus } from "@/lib/flashcard/monitoring";
import { sanitizeCsvCell } from "@/lib/kaigofukushi/csv";

type FlashcardDb = typeof import("@/db").db;

function rowsOf<T>(result: unknown): T[] {
  if (Array.isArray(result)) return result as T[];
  const rows = (result as { rows?: T[] } | null)?.rows;
  return Array.isArray(rows) ? rows : [];
}

function toNumber(value: unknown) {
  if (typeof value === "number") return value;
  if (typeof value === "bigint") return Number(value);
  if (typeof value === "string") return Number(value);
  return 0;
}

function toNullableDateValue(value: unknown): Date | string | null {
  return value instanceof Date || typeof value === "string" ? value : null;
}

const sessionModeSchema = z.enum(["all_cards", "unseen", "learning", "mastered", "favorites"]);
const reviewResultSchema = z.enum(["incorrect", "learning", "correct", "mastered"]);

const monitoringListInput = z.object({
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(20),
  search: z.string().trim().optional(),
  activity: z.enum(["all", "not_started", "active_7d", "inactive_7d", "completed", "below_target", "high_incorrect"]).default("all"),
  setId: z.string().uuid().optional(),
  groupId: z.string().uuid().optional(),
  sortBy: z.enum(["name", "lastReviewedAt", "masteryPercent", "correctRate", "totalSessions"]).default("lastReviewedAt"),
  sortDir: z.enum(["asc", "desc"]).default("desc"),
});

type MonitoringListInput = z.infer<typeof monitoringListInput>;

function flashcardMonitoringWhere(input: MonitoringListInput) {
  const filters = [sql`1 = 1`];
  if (input.setId) filters.push(sql`fc.set_id = ${input.setId}`);
  if (input.groupId) filters.push(sql`fs.group_id = ${input.groupId}`);
  return sql.join(filters, sql` and `);
}

async function recordFlashcardReview(
  db: FlashcardDb,
  input: {
    userId: string;
    cardId: string;
    result: FlashcardReviewResult;
    eventId: string;
    sessionId: string | null;
  },
) {
  const now = new Date();

  return db.transaction(async (tx) => {
    const [card] = await tx
      .select({
        id: flashcardCards.id,
        setId: flashcardCards.setId,
        isArchived: flashcardCards.isArchived,
        setStatus: flashcardSets.status,
      })
      .from(flashcardCards)
      .innerJoin(flashcardSets, eq(flashcardCards.setId, flashcardSets.id))
      .where(eq(flashcardCards.id, input.cardId))
      .limit(1);

    if (!card || card.setStatus !== "published" || card.isArchived) {
      throw new TRPCError({ code: "NOT_FOUND", message: "Kartu flashcard tidak tersedia" });
    }

    let sessionId = input.sessionId;
    if (sessionId) {
      const [session] = await tx
        .select({ id: flashcardSessions.id, setId: flashcardSessions.setId, status: flashcardSessions.status })
        .from(flashcardSessions)
        .where(and(eq(flashcardSessions.id, sessionId), eq(flashcardSessions.userId, input.userId)))
        .limit(1);

      if (!session || session.status !== "active" || session.setId !== card.setId) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Sesi flashcard tidak valid" });
      }
    } else {
      const [session] = await tx
        .select()
        .from(flashcardSessions)
        .where(and(
          eq(flashcardSessions.userId, input.userId),
          eq(flashcardSessions.setId, card.setId),
          eq(flashcardSessions.mode, "all_cards"),
          eq(flashcardSessions.status, "active"),
        ))
        .orderBy(desc(flashcardSessions.startedAt))
        .limit(1);
      sessionId = session?.id ?? null;
    }

    const [event] = await tx
      .insert(flashcardReviewEvents)
      .values({
        eventId: input.eventId,
        sessionId,
        userId: input.userId,
        setId: card.setId,
        cardId: input.cardId,
        result: input.result,
      })
      .onConflictDoNothing()
      .returning({ id: flashcardReviewEvents.id });

    if (!event) {
      const [existingEvent] = await tx
        .select({
          userId: flashcardReviewEvents.userId,
          sessionId: flashcardReviewEvents.sessionId,
          cardId: flashcardReviewEvents.cardId,
          result: flashcardReviewEvents.result,
        })
        .from(flashcardReviewEvents)
        .where(eq(flashcardReviewEvents.eventId, input.eventId))
        .limit(1);

      if (
        !existingEvent ||
        existingEvent.userId !== input.userId ||
        existingEvent.sessionId !== sessionId ||
        existingEvent.cardId !== input.cardId ||
        existingEvent.result !== input.result
      ) {
        throw new TRPCError({ code: "BAD_REQUEST", message: "Event review duplikat memiliki payload berbeda" });
      }

      const [progress] = await tx
        .select()
        .from(flashcardCardProgress)
        .where(and(eq(flashcardCardProgress.userId, input.userId), eq(flashcardCardProgress.cardId, input.cardId)))
        .limit(1);
      return { success: true, duplicate: true, progress };
    }

    const [current] = await tx
      .select()
      .from(flashcardCardProgress)
      .where(and(eq(flashcardCardProgress.userId, input.userId), eq(flashcardCardProgress.cardId, input.cardId)))
      .limit(1);

    const next = applyFlashcardReview(current, input.result);
    const preserveMastery = current?.status === "dikuasai";
    const nextStatus = preserveMastery ? "dikuasai" : next.status;
    const masteredAt = nextStatus === "dikuasai" ? (current?.masteredAt ?? now) : current?.masteredAt ?? null;

    const [progress] = await tx
      .insert(flashcardCardProgress)
      .values({
        userId: input.userId,
        cardId: input.cardId,
        setId: card.setId,
        status: nextStatus,
        firstSeenAt: current?.firstSeenAt ?? now,
        lastReviewedAt: now,
        masteredAt,
        reviewCount: next.reviewCount,
        correctCount: next.correctCount,
        incorrectCount: next.incorrectCount,
        consecutiveCorrect: next.consecutiveCorrect,
        lastResult: input.result,
        updatedAt: now,
      })
      .onConflictDoUpdate({
        target: [flashcardCardProgress.userId, flashcardCardProgress.cardId],
        set: {
          setId: card.setId,
          status: nextStatus,
          firstSeenAt: current?.firstSeenAt ?? now,
          lastReviewedAt: now,
          masteredAt,
          reviewCount: next.reviewCount,
          correctCount: next.correctCount,
          incorrectCount: next.incorrectCount,
          consecutiveCorrect: next.consecutiveCorrect,
          lastResult: input.result,
          updatedAt: now,
        },
      })
      .returning();

    if (sessionId) {
      const correctIncrement = input.result === "correct" || input.result === "mastered" ? 1 : 0;
      const incorrectIncrement = input.result === "incorrect" || input.result === "learning" ? 1 : 0;
      await tx
        .update(flashcardSessions)
        .set({
          cardsReviewed: sql`${flashcardSessions.cardsReviewed} + 1`,
          correctCount: sql`${flashcardSessions.correctCount} + ${correctIncrement}`,
          incorrectCount: sql`${flashcardSessions.incorrectCount} + ${incorrectIncrement}`,
          lastActivityAt: now,
          updatedAt: now,
        })
        .where(and(eq(flashcardSessions.id, sessionId), eq(flashcardSessions.userId, input.userId)));
    }

    return { success: true, duplicate: false, progress };
  });
}

async function resolveSessionCardOrder(
  db: FlashcardDb,
  input: {
    userId: string;
    setId: string;
    mode: z.infer<typeof sessionModeSchema>;
  },
) {
  const cards = await db
    .select({ id: flashcardCards.id })
    .from(flashcardCards)
    .where(and(eq(flashcardCards.setId, input.setId), eq(flashcardCards.isArchived, false)))
    .orderBy(asc(flashcardCards.orderIndex), asc(flashcardCards.createdAt));

  if (cards.length === 0 || input.mode === "all_cards") return cards.map((c) => c.id);

  const cardIds = cards.map((c) => c.id);
  if (input.mode === "favorites") {
    const bookmarks = await db
      .select({ cardId: flashcardCardBookmarks.cardId })
      .from(flashcardCardBookmarks)
      .where(and(eq(flashcardCardBookmarks.userId, input.userId), inArray(flashcardCardBookmarks.cardId, cardIds)));
    const allowed = new Set(bookmarks.map((b) => b.cardId));
    return cardIds.filter((id) => allowed.has(id));
  }

  const progress = await db
    .select({ cardId: flashcardCardProgress.cardId, status: flashcardCardProgress.status })
    .from(flashcardCardProgress)
    .where(and(eq(flashcardCardProgress.userId, input.userId), inArray(flashcardCardProgress.cardId, cardIds)));
  const progressMap = new Map(progress.map((p) => [p.cardId, p.status]));

  if (input.mode === "unseen") return cardIds.filter((id) => !progressMap.has(id));
  if (input.mode === "learning") return cardIds.filter((id) => progressMap.get(id) === "masih_dipelajari");
  return cardIds.filter((id) => progressMap.get(id) === "dikuasai");
}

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
        .where(and(inArray(flashcardCards.setId, sets.map((s) => s.id)), eq(flashcardCards.isArchived, false)));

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
        .where(and(eq(flashcardCards.setId, input.id), eq(flashcardCards.isArchived, false)))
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
        .where(and(eq(flashcardCards.setId, input.id), eq(flashcardCards.isArchived, false)))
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
      const result: FlashcardReviewResult = input.status === "dikuasai" ? "correct" : "learning";
      const eventId = `legacy:${userId}:${input.cardId}:${Date.now()}:${Math.random().toString(36).slice(2)}`;
      return recordFlashcardReview(ctx.db, {
        userId,
        cardId: input.cardId,
        result,
        eventId,
        sessionId: null,
      });
    }),

  startSession: activeProcedure
    .input(z.object({
      setId: z.string().uuid(),
      mode: sessionModeSchema.default("all_cards"),
    }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      return ctx.db.transaction(async (tx) => {
        const [set] = await tx
          .select({ id: flashcardSets.id, status: flashcardSets.status })
          .from(flashcardSets)
          .where(eq(flashcardSets.id, input.setId))
          .limit(1);

        if (!set || set.status !== "published") throw new TRPCError({ code: "NOT_FOUND", message: "Set flashcard tidak ditemukan" });

        const [existing] = await tx
          .select()
          .from(flashcardSessions)
          .where(and(
            eq(flashcardSessions.userId, userId),
            eq(flashcardSessions.setId, input.setId),
            eq(flashcardSessions.mode, input.mode),
            eq(flashcardSessions.status, "active"),
          ))
          .orderBy(desc(flashcardSessions.startedAt))
          .limit(1);

        if (existing) return { session: existing, resumed: true };

        const cardOrder = await resolveSessionCardOrder(tx as unknown as FlashcardDb, { userId, setId: input.setId, mode: input.mode });
        const [session] = await tx
          .insert(flashcardSessions)
          .values({
            userId,
            setId: input.setId,
            mode: input.mode,
            status: "active",
            cardOrder,
            currentCardIndex: 0,
            currentCardId: cardOrder[0] ?? null,
          })
          .onConflictDoNothing()
          .returning();

        if (session) return { session, resumed: false };

        const [raced] = await tx
          .select()
          .from(flashcardSessions)
          .where(and(
            eq(flashcardSessions.userId, userId),
            eq(flashcardSessions.setId, input.setId),
            eq(flashcardSessions.mode, input.mode),
            eq(flashcardSessions.status, "active"),
          ))
          .orderBy(desc(flashcardSessions.startedAt))
          .limit(1);

        if (!raced) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Gagal memulai sesi flashcard" });
        return { session: raced, resumed: true };
      });
    }),

  updateSessionState: activeProcedure
    .input(z.object({
      sessionId: z.string().uuid(),
      currentCardIndex: z.number().int().min(0).max(20_000),
      currentCardId: z.string().uuid().nullable(),
      cardOrder: z.array(z.string().uuid()).max(20_000).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      const now = new Date();
      const [session] = await ctx.db
        .update(flashcardSessions)
        .set({
          currentCardIndex: input.currentCardIndex,
          currentCardId: input.currentCardId,
          ...(input.cardOrder ? { cardOrder: input.cardOrder } : {}),
          lastActivityAt: now,
          updatedAt: now,
        })
        .where(and(eq(flashcardSessions.id, input.sessionId), eq(flashcardSessions.userId, userId), eq(flashcardSessions.status, "active")))
        .returning();

      if (!session) throw new TRPCError({ code: "NOT_FOUND", message: "Sesi flashcard tidak ditemukan" });
      return { session };
    }),

  recordReview: activeProcedure
    .input(z.object({
      sessionId: z.string().uuid().nullable().optional(),
      cardId: z.string().uuid(),
      result: reviewResultSchema,
      eventId: z.string().min(8).max(120),
    }))
    .mutation(async ({ ctx, input }) => {
      return recordFlashcardReview(ctx.db, {
        userId: ctx.session.user.id,
        cardId: input.cardId,
        result: input.result,
        eventId: input.eventId,
        sessionId: input.sessionId ?? null,
      });
    }),

  completeSession: activeProcedure
    .input(z.object({
      sessionId: z.string().uuid(),
      durationSeconds: z.number().int().min(0).max(86_400).optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      const now = new Date();
      const [session] = await ctx.db
        .update(flashcardSessions)
        .set({
          status: "completed",
          completedAt: now,
          lastActivityAt: now,
          updatedAt: now,
          ...(input.durationSeconds !== undefined ? { durationSeconds: input.durationSeconds } : {}),
        })
        .where(and(eq(flashcardSessions.id, input.sessionId), eq(flashcardSessions.userId, userId)))
        .returning();

      if (!session) throw new TRPCError({ code: "NOT_FOUND", message: "Sesi flashcard tidak ditemukan" });
      return { session };
    }),

  toggleBookmark: activeProcedure
    .input(z.object({ cardId: z.string().uuid() }))
    .mutation(async ({ ctx, input }) => {
      const userId = ctx.session.user.id;
      const [card] = await ctx.db
        .select({ id: flashcardCards.id, isArchived: flashcardCards.isArchived })
        .from(flashcardCards)
        .where(eq(flashcardCards.id, input.cardId))
        .limit(1);

      if (!card || card.isArchived) throw new TRPCError({ code: "NOT_FOUND", message: "Kartu flashcard tidak tersedia" });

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
        .where(and(inArray(flashcardCards.setId, sets.map((s) => s.id)), eq(flashcardCards.isArchived, false)));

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
        .where(and(eq(flashcardCards.setId, input.id), eq(flashcardCards.isArchived, false)))
        .orderBy(asc(flashcardCards.orderIndex))
        .limit(5);

      return { ...set, cards };
    }),
});

// ─── Admin ────────────────────────────────────────────────────────────────────

const cardInputSchema = z.object({
  id: z.string().uuid().optional(),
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
        .from(flashcardCards)
        .where(eq(flashcardCards.isArchived, false));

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
        .where(and(eq(flashcardCards.setId, input.id), eq(flashcardCards.isArchived, false)))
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
      const now = new Date();
      const adminId = ctx.session.user.id;

      if (id) {
        return ctx.db.transaction(async (tx) => {
          const [existing] = await tx
            .select({ id: flashcardSets.id })
            .from(flashcardSets)
            .where(eq(flashcardSets.id, id))
            .limit(1);

          if (!existing) throw new TRPCError({ code: "NOT_FOUND" });

          const existingCards = await tx
            .select({ id: flashcardCards.id })
            .from(flashcardCards)
            .where(eq(flashcardCards.setId, id));
          const existingCardIds = new Set(existingCards.map((card) => card.id));
          const payloadIds = cards.map((card) => card.id).filter((cardId): cardId is string => Boolean(cardId));
          const unknownIds = payloadIds.filter((cardId) => !existingCardIds.has(cardId));
          if (unknownIds.length > 0) {
            throw new TRPCError({ code: "BAD_REQUEST", message: "Kartu tidak termasuk dalam set ini" });
          }

          await tx
            .update(flashcardSets)
            .set({ ...meta, groupId: groupId ?? null, updatedAt: now })
            .where(eq(flashcardSets.id, id));

          const keptIds = new Set<string>();
          for (const [i, card] of cards.entries()) {
            const values = {
              term: card.term,
              reading: card.reading ?? null,
              definition: card.definition,
              audioUrl: card.audioUrl ?? null,
              orderIndex: i,
              isArchived: false,
              archivedAt: null,
              archivedBy: null,
              updatedAt: now,
            };

            if (card.id) {
              keptIds.add(card.id);
              await tx
                .update(flashcardCards)
                .set(values)
                .where(and(eq(flashcardCards.id, card.id), eq(flashcardCards.setId, id)));
            } else {
              const [inserted] = await tx
                .insert(flashcardCards)
                .values({ ...values, setId: id })
                .returning({ id: flashcardCards.id });
              if (inserted) keptIds.add(inserted.id);
            }
          }

          const removedIds = existingCards.map((card) => card.id).filter((cardId) => !keptIds.has(cardId));
          if (removedIds.length > 0) {
            const [progressRows, bookmarkRows, eventRows] = await Promise.all([
              tx.select({ cardId: flashcardCardProgress.cardId }).from(flashcardCardProgress).where(inArray(flashcardCardProgress.cardId, removedIds)),
              tx.select({ cardId: flashcardCardBookmarks.cardId }).from(flashcardCardBookmarks).where(inArray(flashcardCardBookmarks.cardId, removedIds)),
              tx.select({ cardId: flashcardReviewEvents.cardId }).from(flashcardReviewEvents).where(inArray(flashcardReviewEvents.cardId, removedIds)),
            ]);
            const usedIds = new Set([
              ...progressRows.map((row) => row.cardId),
              ...bookmarkRows.map((row) => row.cardId),
              ...eventRows.map((row) => row.cardId),
            ]);
            const archiveIds = removedIds.filter((cardId) => usedIds.has(cardId));
            const deleteIds = removedIds.filter((cardId) => !usedIds.has(cardId));

            if (archiveIds.length > 0) {
              await tx
                .update(flashcardCards)
                .set({ isArchived: true, archivedAt: now, archivedBy: adminId, updatedAt: now })
                .where(and(eq(flashcardCards.setId, id), inArray(flashcardCards.id, archiveIds)));
            }

            if (deleteIds.length > 0) {
              await tx
                .delete(flashcardCards)
                .where(and(eq(flashcardCards.setId, id), inArray(flashcardCards.id, deleteIds)));
            }
          }

          return { id };
        });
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
              isArchived: false,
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

  monitoringOptions: adminProcedure.query(async ({ ctx }) => {
    const [groups, sets] = await Promise.all([
      ctx.db
        .select({ id: flashcardGroups.id, name: flashcardGroups.name })
        .from(flashcardGroups)
        .orderBy(asc(flashcardGroups.orderIndex), asc(flashcardGroups.createdAt)),
      ctx.db
        .select({ id: flashcardSets.id, title: flashcardSets.title, groupId: flashcardSets.groupId })
        .from(flashcardSets)
        .orderBy(asc(flashcardSets.orderIndex), asc(flashcardSets.createdAt)),
    ]);

    return { groups, sets };
  }),

  monitoringDashboard: adminProcedure.query(async ({ ctx }) => {
    const [summaryRows, activityRows, statusRows, setRows, difficultRows, attentionRows] = await Promise.all([
      ctx.db.execute(sql`
        with total_cards as (
          select count(*)::integer as total from flashcard_cards fc
          inner join flashcard_sets fs on fs.id = fc.set_id and fs.status = 'published'
          where fc.is_archived = false
        ),
        student_stats as (
          select
            u.id,
            count(distinct p.card_id)::integer as started_cards,
            count(distinct p.card_id) filter (where p.status = 'dikuasai')::integer as mastered_cards,
            coalesce(sum(p.review_count), 0)::integer as reviews,
            coalesce(sum(p.correct_count), 0)::integer as corrects,
            coalesce(sum(p.incorrect_count), 0)::integer as incorrects,
            max(p.last_reviewed_at) as last_reviewed_at
          from users u
          left join flashcard_card_progress p on p.user_id = u.id
          where u.role = 'user'
          group by u.id
        )
        select
          count(*)::integer as total_students,
          count(*) filter (where started_cards > 0)::integer as started_students,
          count(*) filter (where started_cards = 0)::integer as not_started_students,
          count(*) filter (where last_reviewed_at >= now() - interval '7 days')::integer as active_7d_students,
          count(*) filter (where started_cards > 0 and (last_reviewed_at is null or last_reviewed_at < now() - interval '7 days'))::integer as inactive_students,
          coalesce((select count(*) from flashcard_sessions), 0)::integer as total_sessions,
          coalesce((select sum(cards_reviewed) from flashcard_sessions), 0)::integer as total_cards_reviewed,
          coalesce(sum(mastered_cards), 0)::integer as total_cards_mastered,
          coalesce(round(avg(case when (select total from total_cards) > 0 then 100.0 * mastered_cards / (select total from total_cards) else 0 end)), 0)::integer as avg_mastery,
          coalesce(round(100.0 * sum(corrects) / nullif(sum(corrects + incorrects), 0)), 0)::integer as avg_accuracy
        from student_stats
      `),
      ctx.db.execute(sql`
        select date_trunc('day', created_at)::date as day, count(*)::integer as reviews
        from flashcard_review_events
        where created_at >= now() - interval '14 days'
        group by 1
        order by 1 asc
      `),
      ctx.db.execute(sql`
        select status, count(*)::integer as count
        from flashcard_card_progress
        group by status
      `),
      ctx.db.execute(sql`
        select
          fs.id,
          fs.title,
          count(fc.id)::integer as total_cards,
          count(p.id)::integer as progress_rows,
          count(p.id) filter (where p.status = 'dikuasai')::integer as mastered_rows,
          coalesce(round(100.0 * count(p.id) filter (where p.status = 'dikuasai') / nullif(count(p.id), 0)), 0)::integer as mastery
        from flashcard_sets fs
        left join flashcard_cards fc on fc.set_id = fs.id and fc.is_archived = false
        left join flashcard_card_progress p on p.card_id = fc.id
        where fs.status = 'published'
        group by fs.id
        order by mastery asc, fs.order_index asc
        limit 8
      `),
      ctx.db.execute(sql`
        select
          fc.id,
          fc.term,
          fc.reading,
          fs.title as set_title,
          coalesce(sum(p.incorrect_count), 0)::integer as incorrect_count,
          coalesce(sum(p.review_count), 0)::integer as review_count
        from flashcard_cards fc
        inner join flashcard_sets fs on fs.id = fc.set_id
        left join flashcard_card_progress p on p.card_id = fc.id
        where fs.status = 'published'
          and fc.is_archived = false
        group by fc.id, fs.title
        order by incorrect_count desc, review_count desc
        limit 10
      `),
      ctx.db.execute(sql`
        with total_cards as (
          select count(*)::integer as total from flashcard_cards fc
          inner join flashcard_sets fs on fs.id = fc.set_id and fs.status = 'published'
          where fc.is_archived = false
        ),
        stats as (
          select
            u.id,
            u.name,
            u.email,
            count(p.id) filter (where p.status = 'dikuasai')::integer as mastered_cards,
            coalesce(sum(p.review_count), 0)::integer as reviews,
            coalesce(sum(p.correct_count), 0)::integer as corrects,
            coalesce(sum(p.incorrect_count), 0)::integer as incorrects,
            max(p.last_reviewed_at) as last_reviewed_at
          from users u
          left join flashcard_card_progress p on p.user_id = u.id
          where u.role = 'user'
          group by u.id
        )
        select
          *,
          coalesce(round(100.0 * mastered_cards / nullif((select total from total_cards), 0)), 0)::integer as mastery_percent,
          coalesce(round(100.0 * corrects / nullif(corrects + incorrects, 0)), 0)::integer as correct_rate
        from stats
        where reviews > 0
        order by mastery_percent asc, incorrects desc, last_reviewed_at asc nulls first
        limit 8
      `),
    ]);

    return {
      summary: rowsOf<Record<string, unknown>>(summaryRows)[0] ?? {},
      activity: rowsOf<Record<string, unknown>>(activityRows),
      statusDistribution: rowsOf<Record<string, unknown>>(statusRows),
      setMastery: rowsOf<Record<string, unknown>>(setRows),
      difficultCards: rowsOf<Record<string, unknown>>(difficultRows),
      attentionStudents: rowsOf<Record<string, unknown>>(attentionRows),
    };
  }),

  monitoringStudents: adminProcedure.input(monitoringListInput).query(async ({ ctx, input }) => {
    const where = flashcardMonitoringWhere(input);
    const offset = (input.page - 1) * input.limit;
    const activitySql =
      input.activity === "not_started" ? sql`review_count <= 0` :
      input.activity === "active_7d" ? sql`review_count > 0 and mastered_cards < total_cards and last_reviewed_at >= now() - interval '7 days'` :
      input.activity === "inactive_7d" ? sql`review_count > 0 and mastered_cards < total_cards and (last_reviewed_at is null or last_reviewed_at < now() - interval '7 days')` :
      input.activity === "completed" ? sql`total_cards > 0 and mastered_cards >= total_cards` :
      input.activity === "below_target" ? sql`review_count > 0 and mastery_percent < 30` :
      input.activity === "high_incorrect" ? sql`review_count > 0 and round(100.0 * incorrect_count / nullif(review_count, 0)) >= 40` :
      sql`1 = 1`;
    const orderSql =
      input.sortBy === "name" && input.sortDir === "asc" ? sql`name asc nulls last, email asc` :
      input.sortBy === "name" ? sql`name desc nulls last, email desc` :
      input.sortBy === "masteryPercent" && input.sortDir === "asc" ? sql`mastery_percent asc, name asc nulls last` :
      input.sortBy === "masteryPercent" ? sql`mastery_percent desc, name asc nulls last` :
      input.sortBy === "correctRate" && input.sortDir === "asc" ? sql`correct_rate asc, name asc nulls last` :
      input.sortBy === "correctRate" ? sql`correct_rate desc, name asc nulls last` :
      input.sortBy === "totalSessions" && input.sortDir === "asc" ? sql`total_sessions asc, name asc nulls last` :
      input.sortBy === "totalSessions" ? sql`total_sessions desc, name asc nulls last` :
      input.sortDir === "asc" ? sql`last_reviewed_at asc nulls first, name asc nulls last` :
      sql`last_reviewed_at desc nulls last, name asc nulls last`;
    const totalCardsRows = rowsOf<Record<string, unknown>>(await ctx.db.execute(sql`
      select count(*)::integer as total
      from flashcard_cards fc
      inner join flashcard_sets fs on fs.id = fc.set_id and fs.status = 'published'
      left join flashcard_groups fg on fg.id = fs.group_id
      where fc.is_archived = false and ${where}
    `));
    const totalCards = toNumber(totalCardsRows[0]?.total);

    const baseCte = sql`
      with filtered_cards as (
        select fc.id, fc.set_id
        from flashcard_cards fc
        inner join flashcard_sets fs on fs.id = fc.set_id and fs.status = 'published'
        left join flashcard_groups fg on fg.id = fs.group_id
        where fc.is_archived = false and ${where}
      ),
      progress_stats as (
        select
          p.user_id,
          count(distinct p.set_id)::integer as sets_started,
          count(p.id)::integer as started_cards,
          count(p.id) filter (where p.status = 'masih_dipelajari')::integer as learning_cards,
          count(p.id) filter (where p.status = 'dikuasai')::integer as mastered_cards,
          coalesce(sum(p.review_count), 0)::integer as review_count,
          coalesce(sum(p.correct_count), 0)::integer as correct_count,
          coalesce(sum(p.incorrect_count), 0)::integer as incorrect_count,
          max(p.last_reviewed_at) as last_reviewed_at
        from flashcard_card_progress p
        inner join filtered_cards fc on fc.id = p.card_id
        group by p.user_id
      ),
      session_stats as (
        select s.user_id, count(*)::integer as total_sessions
        from flashcard_sessions s
        inner join flashcard_sets fs on fs.id = s.set_id and fs.status = 'published'
        left join flashcard_groups fg on fg.id = fs.group_id
        where (${input.setId ? sql`s.set_id = ${input.setId}` : sql`1 = 1`})
          and (${input.groupId ? sql`fs.group_id = ${input.groupId}` : sql`1 = 1`})
        group by s.user_id
      ),
      base as (
        select
          u.id,
          u.name,
          u.email,
          u.created_at,
          ${totalCards}::integer as total_cards,
          coalesce(ps.sets_started, 0)::integer as sets_started,
          greatest(${totalCards} - coalesce(ps.started_cards, 0), 0)::integer as unseen_cards,
          coalesce(ps.learning_cards, 0)::integer as learning_cards,
          coalesce(ps.mastered_cards, 0)::integer as mastered_cards,
          coalesce(ps.review_count, 0)::integer as review_count,
          coalesce(ps.correct_count, 0)::integer as correct_count,
          coalesce(ps.incorrect_count, 0)::integer as incorrect_count,
          coalesce(ss.total_sessions, 0)::integer as total_sessions,
          ps.last_reviewed_at,
          coalesce(round(100.0 * coalesce(ps.mastered_cards, 0) / nullif(${totalCards}, 0)), 0)::integer as mastery_percent,
          coalesce(round(100.0 * coalesce(ps.correct_count, 0) / nullif(coalesce(ps.correct_count, 0) + coalesce(ps.incorrect_count, 0), 0)), 0)::integer as correct_rate
        from users u
        left join progress_stats ps on ps.user_id = u.id
        left join session_stats ss on ss.user_id = u.id
        where u.role = 'user'
          and (${input.search ? sql`(u.name ilike ${`%${input.search}%`} or u.email ilike ${`%${input.search}%`})` : sql`1 = 1`})
      )
    `;
    const totalRows = rowsOf<Record<string, unknown>>(await ctx.db.execute(sql`
      ${baseCte}
      select count(*)::integer as total from base where ${activitySql}
    `));
    const total = toNumber(totalRows[0]?.total);

    const rows = rowsOf<Record<string, unknown>>(await ctx.db.execute(sql`
      ${baseCte}
      select
        *
      from base
      where ${activitySql}
      order by ${orderSql}
      limit ${input.limit}
      offset ${offset}
    `));

    const items: Array<Record<string, unknown> & { totalCards: number; activityStatus: string; progressStatus: string }> = rows.map((row) => {
      const activityStatus = resolveFlashcardActivityStatus({
        totalProgress: toNumber(row.review_count),
        masteredCards: toNumber(row.mastered_cards),
        totalCards,
        lastReviewedAt: toNullableDateValue(row.last_reviewed_at),
      });
      const progressStatus = resolveFlashcardStudentProgressStatus({
        masteryPercent: toNumber(row.mastery_percent),
        correctRate: toNumber(row.correct_rate),
        learningCards: toNumber(row.learning_cards),
        incorrectCount: toNumber(row.incorrect_count),
        reviewCount: toNumber(row.review_count),
        lastReviewedAt: toNullableDateValue(row.last_reviewed_at),
      });
      return { ...row, totalCards, activityStatus, progressStatus };
    });
    return {
      items,
      total,
      page: input.page,
      limit: input.limit,
      totalPages: Math.max(1, Math.ceil(total / input.limit)),
    };
  }),

  monitoringStudentDetail: adminProcedure.input(z.object({ userId: z.string().uuid() })).query(async ({ ctx, input }) => {
    const [student] = await ctx.db
      .select({ id: users.id, name: users.name, email: users.email, createdAt: users.createdAt })
      .from(users)
      .where(eq(users.id, input.userId))
      .limit(1);

    if (!student) throw new TRPCError({ code: "NOT_FOUND", message: "Siswa tidak ditemukan" });

    const [summaryRows, setRows, difficultRows, sessionRows] = await Promise.all([
      ctx.db.execute(sql`
        with total_cards as (
          select count(*)::integer as total from flashcard_cards fc
          inner join flashcard_sets fs on fs.id = fc.set_id and fs.status = 'published'
          where fc.is_archived = false
        )
        select
          (select total from total_cards)::integer as total_cards,
          count(distinct p.set_id)::integer as started_sets,
          count(p.id)::integer as started_cards,
          count(p.id) filter (where p.status = 'masih_dipelajari')::integer as learning_cards,
          count(p.id) filter (where p.status = 'dikuasai')::integer as mastered_cards,
          coalesce(sum(p.review_count), 0)::integer as review_count,
          coalesce(sum(p.correct_count), 0)::integer as correct_count,
          coalesce(sum(p.incorrect_count), 0)::integer as incorrect_count,
          max(p.last_reviewed_at) as last_reviewed_at,
          coalesce((select count(*) from flashcard_sessions where user_id = ${input.userId}), 0)::integer as total_sessions,
          coalesce((select sum(duration_seconds) from flashcard_sessions where user_id = ${input.userId}), 0)::integer as duration_seconds
        from flashcard_card_progress p
        where p.user_id = ${input.userId}
      `),
      ctx.db.execute(sql`
        select
          fs.id,
          fs.title,
          count(fc.id)::integer as total_cards,
          greatest(count(fc.id) - count(p.id), 0)::integer as unseen_cards,
          count(p.id) filter (where p.status = 'masih_dipelajari')::integer as learning_cards,
          count(p.id) filter (where p.status = 'dikuasai')::integer as mastered_cards,
          coalesce(round(100.0 * count(p.id) filter (where p.status = 'dikuasai') / nullif(count(fc.id), 0)), 0)::integer as mastery_percent
        from flashcard_sets fs
        left join flashcard_cards fc on fc.set_id = fs.id and fc.is_archived = false
        left join flashcard_card_progress p on p.card_id = fc.id and p.user_id = ${input.userId}
        where fs.status = 'published'
        group by fs.id
        order by fs.order_index asc, fs.created_at asc
      `),
      ctx.db.execute(sql`
        select
          fc.id,
          fc.term,
          fc.reading,
          fc.definition,
          fs.title as set_title,
          p.incorrect_count,
          p.review_count,
          p.status,
          p.last_reviewed_at
        from flashcard_card_progress p
        inner join flashcard_cards fc on fc.id = p.card_id
        inner join flashcard_sets fs on fs.id = fc.set_id
        where p.user_id = ${input.userId}
        order by p.incorrect_count desc, p.review_count desc
        limit 20
      `),
      ctx.db.execute(sql`
        select
          s.id,
          s.started_at,
          s.completed_at,
          s.last_activity_at,
          s.status,
          s.cards_reviewed,
          s.correct_count,
          s.incorrect_count,
          s.duration_seconds,
          s.mode,
          fs.title as set_title
        from flashcard_sessions s
        left join flashcard_sets fs on fs.id = s.set_id
        where s.user_id = ${input.userId}
        order by s.started_at desc
        limit 30
      `),
    ]);

    const rawSummary = rowsOf<Record<string, unknown>>(summaryRows)[0] ?? {};
    const totalCards = toNumber(rawSummary.total_cards);
    const masteredCards = toNumber(rawSummary.mastered_cards);
    const reviewCount = toNumber(rawSummary.review_count);
    const correctCount = toNumber(rawSummary.correct_count);
    const incorrectCount = toNumber(rawSummary.incorrect_count);
    const masteryPercent = totalCards > 0 ? Math.round((masteredCards / totalCards) * 100) : 0;
    const correctRate = correctCount + incorrectCount > 0 ? Math.round((correctCount / (correctCount + incorrectCount)) * 100) : 0;
    const lastReviewedAt = toNullableDateValue(rawSummary.last_reviewed_at);
    const activityStatus = resolveFlashcardActivityStatus({ totalProgress: reviewCount, masteredCards, totalCards, lastReviewedAt });
    const progressStatus = resolveFlashcardStudentProgressStatus({
      masteryPercent,
      correctRate,
      learningCards: toNumber(rawSummary.learning_cards),
      incorrectCount,
      reviewCount,
      lastReviewedAt,
    });

    return {
      student,
      summary: {
        ...rawSummary,
        unseen_cards: Math.max(totalCards - toNumber(rawSummary.started_cards), 0),
        masteryPercent,
        correctRate,
        activityStatus,
        progressStatus,
      },
      sets: rowsOf<Record<string, unknown>>(setRows),
      difficultCards: rowsOf<Record<string, unknown>>(difficultRows),
      sessions: rowsOf<Record<string, unknown>>(sessionRows),
    };
  }),

  setAnalytics: adminProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db.execute(sql`
      select
        fs.id,
        fs.title,
        fg.name as group_name,
        count(distinct u.id)::integer as total_students,
        count(distinct p.user_id)::integer as started_students,
        count(distinct p.user_id) filter (where completed.completed_cards >= card_counts.total_cards and card_counts.total_cards > 0)::integer as completed_students,
        count(fc.id)::integer as total_cards,
        coalesce(round(100.0 * count(p.id) filter (where p.status = 'dikuasai') / nullif(count(p.id), 0)), 0)::integer as avg_mastery,
        coalesce(round(100.0 * sum(p.correct_count) / nullif(sum(p.correct_count + p.incorrect_count), 0)), 0)::integer as avg_correct_rate,
        coalesce(round(avg(session_counts.sessions)), 0)::integer as avg_sessions
      from flashcard_sets fs
      left join flashcard_groups fg on fg.id = fs.group_id
      left join flashcard_cards fc on fc.set_id = fs.id and fc.is_archived = false
      cross join (select id from users where role = 'user') u
      left join flashcard_card_progress p on p.card_id = fc.id and p.user_id = u.id
      left join lateral (
        select count(*)::integer as total_cards from flashcard_cards c where c.set_id = fs.id and c.is_archived = false
      ) card_counts on true
      left join lateral (
        select count(*)::integer as completed_cards from flashcard_card_progress cp where cp.user_id = u.id and cp.set_id = fs.id and cp.status = 'dikuasai'
      ) completed on true
      left join lateral (
        select count(*)::integer as sessions from flashcard_sessions s where s.user_id = u.id and s.set_id = fs.id
      ) session_counts on true
      where fs.status = 'published'
      group by fs.id, fg.name
      order by avg_mastery asc, fs.order_index asc
    `);
    return rowsOf<Record<string, unknown>>(rows);
  }),

  cardAnalytics: adminProcedure.query(async ({ ctx }) => {
    const rows = await ctx.db.execute(sql`
      select
        fc.id,
        fc.term,
        fc.reading,
        fc.definition,
        fs.title as set_title,
        count(distinct p.user_id)::integer as students_seen,
        coalesce(sum(p.review_count), 0)::integer as review_count,
        coalesce(sum(p.correct_count), 0)::integer as correct_count,
        coalesce(sum(p.incorrect_count), 0)::integer as incorrect_count,
        coalesce(round(100.0 * sum(p.correct_count) / nullif(sum(p.correct_count + p.incorrect_count), 0)), 0)::integer as correct_rate,
        count(p.id) filter (where p.status = 'dikuasai')::integer as mastered_students,
        coalesce(round(avg(nullif(p.review_count, 0)) filter (where p.status = 'dikuasai'), 0), 0)::integer as avg_reviews_to_master,
        max(p.last_reviewed_at) as last_reviewed_at,
        case
          when coalesce(round(100.0 * sum(p.correct_count) / nullif(sum(p.correct_count + p.incorrect_count), 0)), 100) < 50 then 'Sulit'
          when coalesce(sum(p.review_count), 0) = 0 then 'Jarang direview'
          when count(p.id) filter (where p.status = 'dikuasai') >= count(p.id) * 0.7 then 'Mudah'
          else 'Sedang'
        end as difficulty_status
      from flashcard_cards fc
      inner join flashcard_sets fs on fs.id = fc.set_id
      left join flashcard_card_progress p on p.card_id = fc.id
      where fs.status = 'published'
        and fc.is_archived = false
      group by fc.id, fs.title
      order by incorrect_count desc, review_count desc, fc.order_index asc
      limit 100
    `);
    return rowsOf<Record<string, unknown>>(rows);
  }),

  exportMonitoringStudentsCsv: adminProcedure.input(monitoringListInput.omit({ page: true, limit: true }).extend({
    limit: z.number().int().min(1).max(5000).default(5000),
  })).mutation(async ({ ctx, input }) => {
    const where = flashcardMonitoringWhere({ ...input, page: 1, limit: input.limit });
    const totalCardsRows = rowsOf<Record<string, unknown>>(await ctx.db.execute(sql`
      select count(*)::integer as total
      from flashcard_cards fc
      inner join flashcard_sets fs on fs.id = fc.set_id and fs.status = 'published'
      left join flashcard_groups fg on fg.id = fs.group_id
      where fc.is_archived = false and ${where}
    `));
    const totalCards = toNumber(totalCardsRows[0]?.total);
    const exportRows = rowsOf<Record<string, unknown>>(await ctx.db.execute(sql`
      with filtered_cards as (
        select fc.id, fc.set_id
        from flashcard_cards fc
        inner join flashcard_sets fs on fs.id = fc.set_id and fs.status = 'published'
        left join flashcard_groups fg on fg.id = fs.group_id
        where fc.is_archived = false and ${where}
      ),
      progress_stats as (
        select
          p.user_id,
          count(distinct p.set_id)::integer as sets_started,
          count(p.id)::integer as started_cards,
          count(p.id) filter (where p.status = 'masih_dipelajari')::integer as learning_cards,
          count(p.id) filter (where p.status = 'dikuasai')::integer as mastered_cards,
          coalesce(sum(p.review_count), 0)::integer as review_count,
          coalesce(sum(p.correct_count), 0)::integer as correct_count,
          coalesce(sum(p.incorrect_count), 0)::integer as incorrect_count,
          max(p.last_reviewed_at) as last_reviewed_at
        from flashcard_card_progress p
        inner join filtered_cards fc on fc.id = p.card_id
        group by p.user_id
      ),
      session_stats as (
        select user_id, count(*)::integer as total_sessions
        from flashcard_sessions
        where (${input.setId ? sql`set_id = ${input.setId}` : sql`1 = 1`})
        group by user_id
      )
      select
        u.name,
        u.email,
        coalesce(ps.sets_started, 0)::integer as sets_started,
        greatest(${totalCards} - coalesce(ps.started_cards, 0), 0)::integer as unseen_cards,
        coalesce(ps.learning_cards, 0)::integer as learning_cards,
        coalesce(ps.mastered_cards, 0)::integer as mastered_cards,
        coalesce(ps.review_count, 0)::integer as review_count,
        coalesce(ps.correct_count, 0)::integer as correct_count,
        coalesce(ps.incorrect_count, 0)::integer as incorrect_count,
        coalesce(ss.total_sessions, 0)::integer as total_sessions,
        ps.last_reviewed_at,
        coalesce(round(100.0 * coalesce(ps.mastered_cards, 0) / nullif(${totalCards}, 0)), 0)::integer as mastery_percent,
        coalesce(round(100.0 * coalesce(ps.correct_count, 0) / nullif(coalesce(ps.correct_count, 0) + coalesce(ps.incorrect_count, 0), 0)), 0)::integer as correct_rate
      from users u
      left join progress_stats ps on ps.user_id = u.id
      left join session_stats ss on ss.user_id = u.id
      where u.role = 'user'
        and (${input.search ? sql`(u.name ilike ${`%${input.search}%`} or u.email ilike ${`%${input.search}%`})` : sql`1 = 1`})
      limit ${input.limit}
    `));
    const items = exportRows.map((item) => {
      const reviewCount = toNumber(item.review_count);
      const masteredCards = toNumber(item.mastered_cards);
      const incorrectCount = toNumber(item.incorrect_count);
      const lastReviewedAt = toNullableDateValue(item.last_reviewed_at);
      return {
        ...item,
        activityStatus: resolveFlashcardActivityStatus({ totalProgress: reviewCount, masteredCards, totalCards, lastReviewedAt }),
        progressStatus: resolveFlashcardStudentProgressStatus({
          masteryPercent: toNumber(item.mastery_percent),
          correctRate: toNumber(item.correct_rate),
          learningCards: toNumber(item.learning_cards),
          incorrectCount,
          reviewCount,
          lastReviewedAt,
        }),
      };
    });
    const header = [
      "nama",
      "email",
      "set_dimulai",
      "kartu_belum",
      "kartu_learning",
      "kartu_mastered",
      "mastery_percentage",
      "correct_rate",
      "total_sesi",
      "last_reviewed",
      "status_aktivitas",
      "status_progres",
    ];
    const lines = items.map((item: Record<string, unknown>) => [
      item.name,
      item.email,
      item.sets_started,
      item.unseen_cards,
      item.learning_cards,
      item.mastered_cards,
      `${item.mastery_percent}%`,
      `${item.correct_rate}%`,
      item.total_sessions,
      item.last_reviewed_at ? new Date(String(item.last_reviewed_at)).toISOString() : "",
      item.activityStatus,
      item.progressStatus,
    ].map(sanitizeCsvCell).join(","));

    return {
      filename: `flashcard-monitoring-siswa-${new Date().toISOString().slice(0, 10)}.csv`,
      content: `\uFEFF${[header.join(","), ...lines].join("\n")}`,
    };
  }),
});
