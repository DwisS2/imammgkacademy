export function selectAdaptiveQuestions<T extends { id: string; section: string }>(
  candidates: T[],
  preferredCategories: string[],
  limit: number,
) {
  const preferred = new Set(preferredCategories);
  return [...candidates]
    .sort((a, b) => Number(!preferred.has(a.section)) - Number(!preferred.has(b.section)) || a.id.localeCompare(b.id))
    .slice(0, limit);
}
