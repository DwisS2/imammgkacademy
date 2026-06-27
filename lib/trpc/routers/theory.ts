import { router, publicProcedure, adminProcedure, theoryActiveProcedure } from "../trpc";
import { theoryItems } from "@/db/schema/theory_items";
import { theoryOverrides } from "@/db/schema/theory_overrides";
import { theoryBookmarks } from "@/db/schema/theory_bookmarks";
import { theoryUnitProgress } from "@/db/schema/theory_unit_progress";
import { eq, and, inArray, asc, ilike, sql, count } from "drizzle-orm";
import { z } from "zod";
import { TRPCError } from "@trpc/server";

const levelSchema = z.enum(["n1", "n2", "n3", "n4", "n5"]);
const typeSchema = z.enum(["kanji", "javi", "grammar"]);
const completedViaSchema = z.enum(["unit_test", "manual"]);

function toLevelNumber(level: string): number {
  return parseInt(level.slice(1)); // "n5" -> 5, "n1" -> 1
}

function mergeOverride(item: Record<string, unknown>, fields: Record<string, unknown> | null) {
  if (!fields) return item;
  return { ...item, ...fields };
}

export const theoryRouter = router({
  getItems: theoryActiveProcedure
    .input(z.object({ level: levelSchema, type: typeSchema }))
    .query(async ({ ctx, input }) => {
      const levelNumber = toLevelNumber(input.level);

      const items = await ctx.db
        .select()
        .from(theoryItems)
        .where(
          and(
            eq(theoryItems.levelNumber, levelNumber),
            eq(theoryItems.type, input.type)
          )
        )
        .orderBy(theoryItems.unit, theoryItems.itemId);

      if (items.length === 0) return [];

      const overrides = await ctx.db
        .select()
        .from(theoryOverrides)
        .where(inArray(theoryOverrides.itemId, items.map((i) => i.id)));

      const overrideMap = new Map(
        overrides.map((o) => [o.itemId, o.fields as Record<string, unknown>])
      );

      return items.map((item) =>
        mergeOverride(item as Record<string, unknown>, overrideMap.get(item.id) ?? null)
      );
    }),

  getItem: theoryActiveProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const [item] = await ctx.db
        .select()
        .from(theoryItems)
        .where(eq(theoryItems.id, input.id))
        .limit(1);

      if (!item) throw new TRPCError({ code: "NOT_FOUND" });

      const [override] = await ctx.db
        .select()
        .from(theoryOverrides)
        .where(eq(theoryOverrides.itemId, input.id))
        .limit(1);

      return mergeOverride(
        item as Record<string, unknown>,
        (override?.fields as Record<string, unknown>) ?? null
      );
    }),

  toggleBookmark: theoryActiveProcedure
    .input(z.object({ itemId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const userId = (ctx.user as any).id;

      const existing = await ctx.db
        .select()
        .from(theoryBookmarks)
        .where(and(eq(theoryBookmarks.userId, userId), eq(theoryBookmarks.itemId, input.itemId)))
        .limit(1);

      if (existing.length > 0) {
        await ctx.db
          .delete(theoryBookmarks)
          .where(and(eq(theoryBookmarks.userId, userId), eq(theoryBookmarks.itemId, input.itemId)));
        return { bookmarked: false };
      }

      await ctx.db.insert(theoryBookmarks).values({ userId, itemId: input.itemId });
      return { bookmarked: true };
    }),

  getBookmarks: theoryActiveProcedure
    .input(z.object({ level: levelSchema, type: typeSchema }))
    .query(async ({ ctx, input }) => {
      const userId = (ctx.user as any).id;
      const levelNumber = toLevelNumber(input.level);

      return ctx.db
        .select({ item: theoryItems, bookmarkedAt: theoryBookmarks.createdAt })
        .from(theoryBookmarks)
        .innerJoin(theoryItems, eq(theoryBookmarks.itemId, theoryItems.id))
        .where(
          and(
            eq(theoryBookmarks.userId, userId),
            eq(theoryItems.levelNumber, levelNumber),
            eq(theoryItems.type, input.type)
          )
        );
    }),

  getBookmarkedIds: theoryActiveProcedure
    .input(z.object({ level: levelSchema, type: typeSchema }))
    .query(async ({ ctx, input }) => {
      const userId = (ctx.user as any).id;
      const levelNumber = toLevelNumber(input.level);

      const rows = await ctx.db
        .select({ itemId: theoryBookmarks.itemId })
        .from(theoryBookmarks)
        .innerJoin(theoryItems, eq(theoryBookmarks.itemId, theoryItems.id))
        .where(
          and(
            eq(theoryBookmarks.userId, userId),
            eq(theoryItems.levelNumber, levelNumber),
            eq(theoryItems.type, input.type)
          )
        );

      return rows.map((r) => r.itemId);
    }),

  getProgress: theoryActiveProcedure
    .input(z.object({ level: levelSchema, type: typeSchema }))
    .query(async ({ ctx, input }) => {
      const userId = (ctx.user as any).id;

      return ctx.db
        .select()
        .from(theoryUnitProgress)
        .where(
          and(
            eq(theoryUnitProgress.userId, userId),
            eq(theoryUnitProgress.level, input.level),
            eq(theoryUnitProgress.type, input.type)
          )
        );
    }),

  markUnitComplete: theoryActiveProcedure
    .input(
      z.object({
        level: levelSchema,
        type: typeSchema,
        unit: z.number().int().positive(),
        completedVia: completedViaSchema,
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = (ctx.user as any).id;

      await ctx.db
        .insert(theoryUnitProgress)
        .values({
          userId,
          level: input.level,
          type: input.type,
          unit: input.unit,
          completedVia: input.completedVia,
        })
        .onConflictDoUpdate({
          target: [
            theoryUnitProgress.userId,
            theoryUnitProgress.level,
            theoryUnitProgress.type,
            theoryUnitProgress.unit,
          ],
          set: { completedVia: input.completedVia, completedAt: new Date() },
        });

      return { success: true };
    }),

  unmarkUnitComplete: theoryActiveProcedure
    .input(
      z.object({
        level: levelSchema,
        type: typeSchema,
        unit: z.number().int().positive(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const userId = (ctx.user as any).id;

      await ctx.db
        .delete(theoryUnitProgress)
        .where(
          and(
            eq(theoryUnitProgress.userId, userId),
            eq(theoryUnitProgress.level, input.level),
            eq(theoryUnitProgress.type, input.type),
            eq(theoryUnitProgress.unit, input.unit)
          )
        );

      return { success: true };
    }),

  guestGetItems: publicProcedure
    .input(z.object({ level: levelSchema, type: typeSchema }))
    .query(async ({ ctx, input }) => {
      const levelNumber = toLevelNumber(input.level);

      const items = await ctx.db
        .select()
        .from(theoryItems)
        .where(
          and(
            eq(theoryItems.levelNumber, levelNumber),
            eq(theoryItems.type, input.type)
          )
        )
        .orderBy(theoryItems.unit, theoryItems.itemId)
        .limit(5);

      if (items.length === 0) return [];

      const overrides = await ctx.db
        .select()
        .from(theoryOverrides)
        .where(inArray(theoryOverrides.itemId, items.map((i) => i.id)));

      const overrideMap = new Map(
        overrides.map((o) => [o.itemId, o.fields as Record<string, unknown>])
      );

      return items.map((item) =>
        mergeOverride(item as Record<string, unknown>, overrideMap.get(item.id) ?? null)
      );
    }),
});

const dataSchema = z.record(z.string(), z.unknown());

function buildItemId(type: string, level: string, unit: number): string {
  return `custom-${type}-${level}-u${unit}-${Date.now()}`;
}

export const adminTheoryRouter = router({
  // ── List & Read ────────────────────────────────────────────────────────────

  listItems: adminProcedure
    .input(
      z.object({
        level: levelSchema,
        type: typeSchema,
        unit: z.number().int().positive().optional(),
        search: z.string().optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      const levelNumber = toLevelNumber(input.level);

      const conditions = [
        eq(theoryItems.levelNumber, levelNumber),
        eq(theoryItems.type, input.type),
        ...(input.unit ? [eq(theoryItems.unit, input.unit)] : []),
        ...(input.search
          ? [
              ilike(
                sql`COALESCE(${theoryItems.title},'') || ' ' || COALESCE(${theoryItems.reading},'') || ' ' || COALESCE(${theoryItems.meaning},'')`,
                `%${input.search}%`
              ),
            ]
          : []),
      ];

      const items = await ctx.db
        .select()
        .from(theoryItems)
        .where(and(...conditions))
        .orderBy(asc(theoryItems.unit), asc(theoryItems.itemId))
        .limit(200);

      return items;
    }),

  listUnits: adminProcedure
    .input(z.object({ level: levelSchema, type: typeSchema }))
    .query(async ({ ctx, input }) => {
      const levelNumber = toLevelNumber(input.level);
      const rows = await ctx.db
        .selectDistinct({ unit: theoryItems.unit })
        .from(theoryItems)
        .where(and(eq(theoryItems.levelNumber, levelNumber), eq(theoryItems.type, input.type)))
        .orderBy(asc(theoryItems.unit));
      return rows.map((r) => r.unit);
    }),

  getItem: adminProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const [item] = await ctx.db
        .select()
        .from(theoryItems)
        .where(eq(theoryItems.id, input.id))
        .limit(1);
      if (!item) throw new TRPCError({ code: "NOT_FOUND" });

      const [override] = await ctx.db
        .select()
        .from(theoryOverrides)
        .where(eq(theoryOverrides.itemId, input.id))
        .limit(1);

      return mergeOverride(
        item as Record<string, unknown>,
        (override?.fields as Record<string, unknown>) ?? null
      );
    }),

  getAffectedCount: adminProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const [bk] = await ctx.db
        .select({ c: count() })
        .from(theoryBookmarks)
        .where(eq(theoryBookmarks.itemId, input.id));

      return { bookmarks: Number(bk?.c ?? 0) };
    }),

  // ── Create ─────────────────────────────────────────────────────────────────

  createItem: adminProcedure
    .input(
      z.object({
        level: levelSchema,
        type: typeSchema,
        unit: z.number().int().positive(),
        title: z.string().min(1).max(500),
        reading: z.string().optional(),
        meaning: z.string().optional(),
        audioUrl: z.string().optional(),
        data: dataSchema.optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const levelNumber = toLevelNumber(input.level);
      const id = buildItemId(input.type, input.level, input.unit);
      const typeLabels: Record<string, string> = {
        kanji: "Kanji",
        javi: "Kosakata",
        grammar: "Tata Bahasa",
      };

      await ctx.db.insert(theoryItems).values({
        id,
        source: "custom",
        sourceUrl: "",
        level: input.level,
        levelNumber,
        type: input.type,
        typeLabel: typeLabels[input.type] ?? input.type,
        unit: input.unit,
        title: input.title,
        reading: input.reading ?? null,
        meaning: input.meaning ?? null,
        audioUrl: input.audioUrl ?? null,
        data: input.data ?? {},
      });

      return { id };
    }),

  // ── Update ─────────────────────────────────────────────────────────────────

  updateItem: adminProcedure
    .input(
      z.object({
        id: z.string(),
        unit: z.number().int().positive().optional(),
        title: z.string().min(1).max(500).optional(),
        reading: z.string().optional(),
        meaning: z.string().optional(),
        audioUrl: z.string().optional(),
        data: dataSchema.optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...fields } = input;

      const [existing] = await ctx.db
        .select({ id: theoryItems.id })
        .from(theoryItems)
        .where(eq(theoryItems.id, id))
        .limit(1);
      if (!existing) throw new TRPCError({ code: "NOT_FOUND" });

      const updates: Partial<typeof theoryItems.$inferInsert> = {
        updatedAt: new Date(),
      };
      if (fields.unit !== undefined) updates.unit = fields.unit;
      if (fields.title !== undefined) updates.title = fields.title;
      if ("reading" in fields) updates.reading = fields.reading ?? null;
      if ("meaning" in fields) updates.meaning = fields.meaning ?? null;
      if ("audioUrl" in fields) updates.audioUrl = fields.audioUrl ?? null;
      if (fields.data !== undefined) updates.data = fields.data;

      await ctx.db.update(theoryItems).set(updates).where(eq(theoryItems.id, id));

      return { success: true };
    }),

  // ── Delete ─────────────────────────────────────────────────────────────────

  deleteItem: adminProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const [existing] = await ctx.db
        .select({ id: theoryItems.id })
        .from(theoryItems)
        .where(eq(theoryItems.id, input.id))
        .limit(1);
      if (!existing) throw new TRPCError({ code: "NOT_FOUND" });

      await ctx.db.delete(theoryItems).where(eq(theoryItems.id, input.id));
      return { success: true };
    }),

  // ── Overrides (existing, kept for quick patches) ───────────────────────────

  overrideItem: adminProcedure
    .input(
      z.object({
        itemId: z.string(),
        fields: z.record(z.string(), z.unknown()),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const updatedBy = (ctx.user as any).id;

      await ctx.db
        .insert(theoryOverrides)
        .values({ itemId: input.itemId, updatedBy, fields: input.fields })
        .onConflictDoUpdate({
          target: [theoryOverrides.itemId],
          set: { fields: input.fields, updatedBy, updatedAt: new Date() },
        });

      return { success: true };
    }),

  clearOverride: adminProcedure
    .input(z.object({ itemId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await ctx.db
        .delete(theoryOverrides)
        .where(eq(theoryOverrides.itemId, input.itemId));

      return { success: true };
    }),

  getOverride: adminProcedure
    .input(z.object({ itemId: z.string() }))
    .query(async ({ ctx, input }) => {
      const [override] = await ctx.db
        .select()
        .from(theoryOverrides)
        .where(eq(theoryOverrides.itemId, input.itemId))
        .limit(1);

      return override ?? null;
    }),
});
