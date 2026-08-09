export type StudyPlanInput = {
  targetLevel: string;
  targetDate: string;
  startDate: string;
  availableWeekdays: number[];
  minutesPerSession: number;
  recommendations: Array<{ sourceId: string; title: string; priority: number }>;
};

export function buildStudyPlan(input: StudyPlanInput) {
  const start = new Date(`${input.startDate}T00:00:00Z`);
  const end = new Date(`${input.targetDate}T00:00:00Z`);
  const allowed = new Set(input.availableWeekdays);
  const ranked = [...input.recommendations].sort((a, b) => b.priority - a.priority || a.sourceId.localeCompare(b.sourceId));
  const sessions: Array<{ date: string; sourceId: string; title: string; minutes: number }> = [];
  if (!ranked.length || Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return { ...input, sessions };
  for (const date = new Date(start); date <= end; date.setUTCDate(date.getUTCDate() + 1)) {
    if (!allowed.has(date.getUTCDay())) continue;
    const recommendation = ranked[sessions.length % ranked.length];
    sessions.push({ date: date.toISOString().slice(0, 10), sourceId: recommendation.sourceId, title: recommendation.title, minutes: input.minutesPerSession });
  }
  return { targetLevel: input.targetLevel, targetDate: input.targetDate, sessions };
}
