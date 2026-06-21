import { redirect } from "next/navigation";
import TheoryWorkspace from "../../TheoryWorkspace";
import {
  jlptTheoryLevels,
  jlptTheoryTypes,
  type MigiiTheoryType,
} from "@/lib/jlpt/theory";
import {
  getTheoryItemsFromDb,
  getTheoryUnitSummariesFromDb,
  getTheoryOverviewFromDb,
} from "@/lib/jlpt/theory-db";

const VALID_TYPES = new Set<MigiiTheoryType>(["kanji", "javi", "grammar"]);

interface TheoryPageProps {
  params: Promise<{
    level: string;
    type: string;
  }>;
}

export const dynamic = "force-dynamic";

export default async function TheoryPage({ params }: TheoryPageProps) {
  const { level, type } = await params;
  const normalizedLevel = level.toLowerCase();
  const normalizedType = type.toLowerCase() as MigiiTheoryType;
  const levelConfig = jlptTheoryLevels.find((item) => item.id === normalizedLevel);

  if (!levelConfig || !VALID_TYPES.has(normalizedType)) {
    redirect("/theory/n5/kanji");
  }

  const [items, units, overview] = await Promise.all([
    getTheoryItemsFromDb(levelConfig.levelNumber, normalizedType),
    getTheoryUnitSummariesFromDb(levelConfig.levelNumber, normalizedType),
    getTheoryOverviewFromDb(),
  ]);

  if (items.length === 0 || units.length === 0) {
    redirect("/theory/n5/kanji");
  }

  return (
    <TheoryWorkspace
      items={items}
      units={units}
      overview={overview}
      levels={[...jlptTheoryLevels]}
      types={[...jlptTheoryTypes]}
      currentLevel={levelConfig}
      currentType={normalizedType}
    />
  );
}
