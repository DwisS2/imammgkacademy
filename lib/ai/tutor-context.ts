export type TutorPageType = "quiz" | "jlpt_review" | "lesson" | "flashcard";
export type TutorLevel = "N5" | "N4" | "N3" | "N2" | "N1";

export type TutorPageContext = {
  pageType: TutorPageType;
  level: TutorLevel;
  material: string;
  lessonId: string;
  examId?: string;
  section?: string;
  questionId?: string;
  questionNumber?: number | string;
  question?: string;
  options?: Array<{ id: string; text: string }>;
  userAnswer?: string;
  correctAnswer?: string;
  explanation?: string;
  selectedText?: string;
  answerStatus?: "unanswered" | "correct" | "incorrect";
  // Existing knowledge routing fields remain available during migration.
  module?: string;
  sourceId?: string;
  itemTitle?: string;
};

export type TutorContextLike = Partial<Omit<TutorPageContext, "level">> & { level?: string; materialType?: string };

export function tutorContextLabel(context?: TutorContextLike) {
  if (!context) return "Materi yang sedang kamu buka";
  const question = context.questionNumber != null ? `Soal ${context.questionNumber}` : context.questionId ? "Soal aktif" : context.pageType === "quiz" ? "Soal aktif" : undefined;
  const level = context.level?.replace(/^JLPT\s+/i, "");
  const parts = [question, level ? `JLPT ${level}` : undefined, context.material ?? context.materialType, context.itemTitle].filter(Boolean);
  return parts.join(" · ") || "Materi yang sedang kamu buka";
}

export function tutorSuggestions(context?: TutorContextLike) {
  if (context?.pageType === "quiz" || context?.pageType === "jlpt_review") {
    return [
      context.answerStatus === "incorrect" || (context.userAnswer && context.correctAnswer) ? "Kenapa jawaban saya salah?" : "Beri petunjuk tanpa membocorkan jawaban",
      context.selectedText ? `Kapan ${context.selectedText} dibaca seperti itu?` : context.question ? "Jelaskan soal ini dengan lebih sederhana" : "Jelaskan soal ini dengan sederhana",
      "Bedah kalimat pada soal ini",
    ];
  }
  if (!context) return ["Jelaskan sesuatu dengan sederhana", "Buat contoh kalimat", "Bedah kalimat Jepang"];
  const material = `${context.materialType ?? ""} ${context.material ?? ""} ${context.itemTitle ?? ""}`.toLowerCase();
  if (material.includes("kanji")) return ["Jelaskan kanji ini", "Beri contoh kalimat", "Bantu saya mengingat"];
  if (material.includes("grammar") || material.includes("bunpou") || material.includes("pola")) return ["Jelaskan pola ini", "Beri contoh mudah", "Bandingkan dengan pola mirip"];
  if (material.includes("vocab") || material.includes("kosakata") || material.includes("tango")) return ["Jelaskan arti dan nuansa", "Beri contoh penggunaan", "Bedakan dengan kata serupa"];
  return ["Jelaskan materi ini dengan sederhana", "Beri contoh kalimat", "Bedah kalimat Jepang"];
}
