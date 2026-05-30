import importedQuestions from "./imported-questions.json";

export interface JlptQuestion {
  id: string;
  level: string;
  section: string;
  course?: string;
  sourceUrl?: string;
  audioUrl?: string;
  imageUrls?: string[];
  text: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  source?: string;
}

export const jlptSections = [
  { id: "Kosakata", label: "Kosakata" },
  { id: "Huruf", label: "Huruf" },
  { id: "Tata bahasa", label: "Tata bahasa" },
  { id: "Tantangan", label: "Tantangan" },
  { id: "Pemahaman Mendengar", label: "Pemahaman Mendengar" },
  { id: "Pemahaman Membaca", label: "Pemahaman Membaca" },
] as const;

export const jlptQuestions: JlptQuestion[] = (importedQuestions as JlptQuestion[]).filter(
  (question) =>
    question.id &&
    question.level &&
    question.section &&
    question.text &&
    Array.isArray(question.options) &&
    question.options.length >= 2 &&
    question.correctAnswer
);
