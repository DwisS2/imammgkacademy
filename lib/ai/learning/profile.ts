export type Confidence = "insufficient_data" | "low" | "medium" | "high";
export type LearningEvidence = { category: string; correct: boolean; occurredAt: Date };

export function calculateLearningProfile(evidence: LearningEvidence[]) {
  const sorted = [...evidence].sort((a, b) => a.occurredAt.getTime() - b.occurredAt.getTime() || a.category.localeCompare(b.category));
  if (sorted.length < 5) return { confidence: "insufficient_data" as const, sampleSize: sorted.length, accuracy: null, weaknesses: [] as Array<{ category: string; accuracy: number; attempts: number }> };
  const groups = new Map<string, { correct: number; attempts: number }>();
  for (const item of sorted) {
    const group = groups.get(item.category) ?? { correct: 0, attempts: 0 };
    group.attempts += 1;
    group.correct += item.correct ? 1 : 0;
    groups.set(item.category, group);
  }
  const weaknesses = [...groups.entries()]
    .filter(([, value]) => value.attempts >= 3)
    .map(([category, value]) => ({ category, accuracy: Math.round((value.correct / value.attempts) * 100), attempts: value.attempts }))
    .filter((item) => item.accuracy < 70)
    .sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts || a.category.localeCompare(b.category));
  const totalCorrect = sorted.reduce((sum, item) => sum + (item.correct ? 1 : 0), 0);
  const confidence: Confidence = sorted.length >= 30 ? "high" : sorted.length >= 15 ? "medium" : "low";
  return { confidence, sampleSize: sorted.length, accuracy: Math.round((totalCorrect / sorted.length) * 100), weaknesses };
}

const moduleEvidencePrefixes: Record<string, string> = {
  jlpt_practice: "jlpt:", jlpt_mock: "jlpt_mock:", kaigo: "kaigo:", mogi: "mogi:", theory: "theory:", flashcard: "flashcard",
};

export function weaknessForModule<T extends { category: string }>(weaknesses: T[], module: string) {
  const prefix = moduleEvidencePrefixes[module];
  return prefix ? weaknesses.find((item) => item.category === prefix || item.category.startsWith(prefix)) : undefined;
}
