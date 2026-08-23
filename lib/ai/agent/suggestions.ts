import type { AgentContext, SuggestedAction } from "./contracts";

export function buildDeterministicSuggestions(context: AgentContext): SuggestedAction[] {
  const suggestions: SuggestedAction[] = [];
  const weakest = [...context.weaknesses].sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts)[0];
  if (weakest) {
    suggestions.push({
      id: "practice-weakest-topic",
      label: `Latihan ${weakest.category}`,
      description: `Akurasi terakhir ${weakest.accuracy}% dari ${weakest.attempts} percobaan.`,
      toolName: "createPracticeSession",
      input: { topic: weakest.category, count: 10 },
    });
  }
  if (context.recentMistakes.length) {
    suggestions.push({
      id: "review-recent-mistakes",
      label: `Review ${context.recentMistakes.length} kesalahan terbaru`,
      description: "Kita ulangi pola yang baru saja masih membingungkan.",
      toolName: "createPracticeSession",
      input: { topics: context.recentMistakes.slice(0, 5), count: 10 },
    });
  }
  if (context.lessonId || context.itemTitle) {
    suggestions.push({
      id: "continue-current-lesson",
      label: "Lanjutkan materi ini",
      description: context.itemTitle ?? context.material ?? "Materi yang sedang dibuka",
      toolName: "navigateToLesson",
      input: { href: context.route, label: "Buka materi" },
      href: context.route,
    });
  }
  return suggestions.slice(0, 4);
}
