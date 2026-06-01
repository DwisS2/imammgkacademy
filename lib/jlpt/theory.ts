import importedTheory from "./imported-theory.json";

export type MigiiTheoryType = "kanji" | "javi" | "grammar";

export interface MigiiTheoryExample {
  id?: string | number;
  text?: string;
  reading?: string;
  html?: string;
  meaning?: string;
  audioUrl?: string;
}

export interface MigiiTheoryMeaning {
  kind?: string;
  meaning: string;
  exampleIds?: string[];
}

export interface MigiiTheoryKanjiDetail {
  id?: string | number;
  itemId?: number;
  kanji: string;
  level?: string;
  levelNumber?: number;
  meaning?: string;
  onyomi?: string;
  kunyomi?: string;
  strokeCount?: number;
  strokeSvg?: string;
}

export interface MigiiTheoryRelatedWord {
  word: string;
  reading?: string;
  meaning?: string;
  han?: string;
}

export interface MigiiTheorySynonymGroup {
  baseForm?: string;
  partOfSpeech?: string;
  synonyms?: string[];
}

export interface MigiiTheoryReadingExample {
  id?: string | number;
  word: string;
  reading?: string;
  meaning?: string;
  han?: string;
  audioUrl?: string;
}

export interface MigiiTheoryReadingExamples {
  onyomi?: MigiiTheoryReadingExample[];
  kunyomi?: MigiiTheoryReadingExample[];
}

export interface MigiiTheoryItem {
  id: string;
  remoteId?: string;
  source: "migii";
  sourceUrl: string;
  level: string;
  levelNumber: number;
  type: MigiiTheoryType;
  typeLabel: string;
  unit: number;
  itemId?: number;
  title: string;
  kanji?: string;
  word?: string;
  reading?: string;
  meaning?: string;
  meanings?: MigiiTheoryMeaning[];
  kanjiDetails?: MigiiTheoryKanjiDetail[];
  relatedWords?: MigiiTheoryRelatedWord[];
  synonyms?: MigiiTheorySynonymGroup[] | unknown[];
  han?: string;
  onyomi?: string;
  kunyomi?: string;
  strokeCount?: number;
  strokeSvg?: string;
  readingExamples?: MigiiTheoryReadingExamples;
  titleHtml?: string;
  structureHtml?: string;
  aboutHtml?: string;
  audioUrl?: string;
  examples?: MigiiTheoryExample[];
  funFact?: unknown[];
  caution?: unknown[];
}

export const jlptTheoryTypes = [
  { id: "kanji", label: "Kanji" },
  { id: "javi", label: "Kosakata" },
  { id: "grammar", label: "Tata Bahasa" },
] as const;

export const jlptTheory: MigiiTheoryItem[] = (importedTheory as MigiiTheoryItem[]).filter(
  (item) =>
    item.id &&
    item.source === "migii" &&
    item.level &&
    Number.isInteger(item.levelNumber) &&
    item.type &&
    item.unit &&
    item.title
);

export const jlptTheoryLevels = [
  { id: "n5", label: "N5", levelNumber: 5 },
  { id: "n4", label: "N4", levelNumber: 4 },
  { id: "n3", label: "N3", levelNumber: 3 },
  { id: "n2", label: "N2", levelNumber: 2 },
  { id: "n1", label: "N1", levelNumber: 1 },
] as const;

export interface JlptTheoryUnitSummary {
  unit: number;
  total: number;
}

export interface JlptTheoryOverviewItem {
  levelNumber: number;
  type: MigiiTheoryType;
  total: number;
  units: number;
}

export function getTheoryByLevelType(levelNumber: number, type: MigiiTheoryType): MigiiTheoryItem[] {
  return jlptTheory.filter((item) => item.levelNumber === levelNumber && item.type === type);
}

export function getTheoryUnitSummaries(items: MigiiTheoryItem[]): JlptTheoryUnitSummary[] {
  const unitMap = new Map<number, number>();

  for (const item of items) {
    unitMap.set(item.unit, (unitMap.get(item.unit) || 0) + 1);
  }

  return Array.from(unitMap.entries())
    .map(([unit, total]) => ({ unit, total }))
    .sort((a, b) => a.unit - b.unit);
}

export function getTheoryOverview(): JlptTheoryOverviewItem[] {
  const overviewMap = new Map<string, JlptTheoryOverviewItem & { unitSet: Set<number> }>();

  for (const item of jlptTheory) {
    const key = `${item.levelNumber}-${item.type}`;
    const current =
      overviewMap.get(key) ||
      ({
        levelNumber: item.levelNumber,
        type: item.type,
        total: 0,
        units: 0,
        unitSet: new Set<number>(),
      } satisfies JlptTheoryOverviewItem & { unitSet: Set<number> });

    current.total += 1;
    current.unitSet.add(item.unit);
    current.units = current.unitSet.size;
    overviewMap.set(key, current);
  }

  return Array.from(overviewMap.values()).map(({ unitSet: _unitSet, ...item }) => item);
}
