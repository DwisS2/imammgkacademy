import { db } from "@/db";
import { theoryItems } from "@/db/schema/theory_items";
import { theoryOverrides } from "@/db/schema/theory_overrides";
import { eq, and, inArray, sql } from "drizzle-orm";
import type { MigiiTheoryItem, MigiiTheoryType, JlptTheoryOverviewItem, JlptTheoryUnitSummary } from "./theory";

type DbTheoryRow = typeof theoryItems.$inferSelect;

function activeTheoryItemConditions() {
  return [eq(theoryItems.status, "published"), eq(theoryItems.isArchived, false)];
}

function reconstructItem(row: DbTheoryRow, overrideFields: Record<string, unknown> | null = null): MigiiTheoryItem {
  const data = (row.data as Record<string, unknown>) ?? {};
  const base: MigiiTheoryItem = {
    id: row.id,
    remoteId: row.remoteId ?? undefined,
    source: (row.source as "migii") ?? "migii",
    sourceUrl: row.sourceUrl,
    level: row.level,
    levelNumber: row.levelNumber,
    type: row.type as MigiiTheoryType,
    typeLabel: row.typeLabel,
    unit: row.unit,
    itemId: row.itemId ?? undefined,
    title: row.title,
    reading: row.reading ?? undefined,
    meaning: row.meaning ?? undefined,
    audioUrl: row.audioUrl ?? undefined,
    ...(data as Partial<MigiiTheoryItem>),
  };

  if (overrideFields) {
    return { ...base, ...(overrideFields as Partial<MigiiTheoryItem>) };
  }

  return base;
}

export async function getTheoryItemsFromDb(
  levelNumber: number,
  type: MigiiTheoryType
): Promise<MigiiTheoryItem[]> {
  const rows = await db
    .select()
    .from(theoryItems)
    .where(and(eq(theoryItems.levelNumber, levelNumber), eq(theoryItems.type, type), ...activeTheoryItemConditions()))
    .orderBy(theoryItems.unit, theoryItems.position, theoryItems.itemId);

  if (rows.length === 0) return [];

  const overrides = await db
    .select()
    .from(theoryOverrides)
    .where(inArray(theoryOverrides.itemId, rows.map((r) => r.id)));

  const overrideMap = new Map(
    overrides.map((o) => [o.itemId, o.fields as Record<string, unknown>])
  );

  return rows.map((row) => reconstructItem(row, overrideMap.get(row.id) ?? null));
}

export async function getTheoryUnitSummariesFromDb(
  levelNumber: number,
  type: MigiiTheoryType
): Promise<JlptTheoryUnitSummary[]> {
  const rows = await db
    .select({
      unit: theoryItems.unit,
      total: sql<number>`COUNT(*)::int`,
    })
    .from(theoryItems)
    .where(and(eq(theoryItems.levelNumber, levelNumber), eq(theoryItems.type, type), ...activeTheoryItemConditions()))
    .groupBy(theoryItems.unit)
    .orderBy(theoryItems.unit);

  return rows.map((r) => ({ unit: r.unit, total: r.total }));
}

export async function getTheoryOverviewFromDb(): Promise<JlptTheoryOverviewItem[]> {
  const rows = await db
    .select({
      levelNumber: theoryItems.levelNumber,
      type: theoryItems.type,
      units: sql<number>`COUNT(DISTINCT ${theoryItems.unit})::int`,
      total: sql<number>`COUNT(*)::int`,
    })
    .from(theoryItems)
    .where(and(...activeTheoryItemConditions()))
    .groupBy(theoryItems.levelNumber, theoryItems.type);

  return rows.map((r) => ({
    levelNumber: r.levelNumber,
    type: r.type as MigiiTheoryType,
    units: r.units,
    total: r.total,
  }));
}
