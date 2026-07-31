export const JLPT_LEVELS = ["N1", "N2", "N3", "N4", "N5"] as const;
export const EXAM_TABS = ["ringkasan", "soal", "attempts", "laporan", "pengaturan"] as const;

export type ExamTab = (typeof EXAM_TABS)[number];

const SECTION_LABELS: Record<string, string> = {
  vocabulary: "Pengetahuan Bahasa",
  grammar: "Pengetahuan Bahasa",
  language_knowledge: "Pengetahuan Bahasa",
  grammar_reading: "Pengetahuan Bahasa & Membaca",
  language_reading: "Membaca",
  reading: "Membaca",
  listening: "Mendengarkan",
};

export function sectionLabel(value: string | null | undefined) {
  if (!value) return "Belum dipetakan";
  return SECTION_LABELS[value.toLowerCase()] ?? value.replaceAll("_", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export function statusLabel(value: string | null | undefined) {
  const labels: Record<string, string> = {
    draft: "Draft",
    published: "Dipublikasikan",
    active: "Sedang dikerjakan",
    completed: "Selesai",
    abandoned: "Ditinggalkan",
    open: "Perlu ditinjau",
    resolved: "Selesai",
    dismissed: "Ditolak",
    imported: "Diimpor",
    reviewed: "Ditinjau",
    archived: "Diarsipkan",
  };
  return value ? labels[value] ?? value.replaceAll("_", " ") : "—";
}

export function extractExamPeriod(title: string) {
  const year = title.match(/\b(20\d{2})\b/)?.[1] ?? null;
  const normalized = title.toLowerCase();
  const period = normalized.includes("december") || normalized.includes("desember")
    ? "Desember"
    : normalized.includes("july") || normalized.includes("juli")
      ? "Juli"
      : null;
  return { year, period, label: [period, year].filter(Boolean).join(" ") || "—" };
}

export function formatDuration(seconds: number | null | undefined) {
  if (seconds == null) return "—";
  const minutes = Math.round(seconds / 60);
  return `${minutes} menit`;
}

export function totalDuration(sectionDurations: Record<string, number> | null | undefined) {
  if (!sectionDurations) return null;
  const values = Object.values(sectionDurations);
  return values.length ? values.reduce((total, value) => total + value, 0) : null;
}

export function clampPage(value: unknown) {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

export function completenessLabel(input: {
  totalQuestions: number;
  missingAnswers: number;
  missingExplanations: number;
  missingMedia: number;
}) {
  if (!input.totalQuestions) return "Belum ada soal";
  if (input.missingAnswers || input.missingExplanations || input.missingMedia) return "Perlu dilengkapi";
  return "Siap diterbitkan";
}

export function questionIssues(input: {
  correctAnswer?: string | null;
  explanation?: string | null;
  sectionCode?: string | null;
  audioUrl?: string | null;
  options?: string[] | null;
}) {
  const issues: string[] = [];
  if (!input.correctAnswer || !/^[A-D]$/.test(input.correctAnswer)) issues.push("Kunci belum tersedia");
  if (!input.options || input.options.length < 2 || input.options.some((option) => !option.trim())) issues.push("Pilihan belum lengkap");
  if (!input.explanation?.trim()) issues.push("Pembahasan belum tersedia");
  if (input.sectionCode === "listening" && !input.audioUrl) issues.push("Audio belum tersedia");
  return issues;
}
