import { redirect } from "next/navigation";
import {
  jlptTheoryLevels,
  jlptTheoryTypes,
  type MigiiTheoryType,
} from "@/lib/jlpt/theory";
import { getTheoryItemsFromDb } from "@/lib/jlpt/theory-db";
import FlashcardSession from "./FlashcardSession";

const VALID_TYPES = new Set<MigiiTheoryType>(["kanji", "javi", "grammar"]);

interface FlashcardPageProps {
  params: Promise<{ level: string; type: string }>;
  searchParams: Promise<{ unit?: string }>;
}

export const dynamic = "force-dynamic";

export default async function FlashcardPage({
  params,
  searchParams,
}: FlashcardPageProps) {
  const { level, type } = await params;
  const { unit: unitStr } = await searchParams;

  const normalizedLevel = level.toLowerCase();
  const normalizedType = type.toLowerCase() as MigiiTheoryType;
  const levelConfig = jlptTheoryLevels.find((l) => l.id === normalizedLevel);

  if (!levelConfig || !VALID_TYPES.has(normalizedType)) {
    redirect("/theory/n5/kanji");
  }

  const items = await getTheoryItemsFromDb(levelConfig.levelNumber, normalizedType);

  if (items.length === 0) {
    redirect(`/theory/${normalizedLevel}/${normalizedType}`);
  }

  const unit = unitStr ? parseInt(unitStr, 10) : null;
  const validUnit =
    unit !== null && !isNaN(unit) && items.some((i) => i.unit === unit)
      ? unit
      : null;

  return (
    <FlashcardSession
      allItems={items}
      level={normalizedLevel}
      levelLabel={levelConfig.label}
      type={normalizedType}
      unit={validUnit}
    />
  );
}
