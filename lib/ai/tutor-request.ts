export type TutorPromptContextInput = {
  pageType?: "quiz" | "jlpt_review" | "lesson" | "flashcard";
  level?: string;
  material?: string;
  materialType?: string;
  lessonId?: string;
  examId?: string;
  section?: string;
  questionId?: string;
  question?: string;
  options?: Array<{ id: string; text: string }>;
  selectedText?: string;
  userAnswer?: string;
  correctAnswer?: string;
  explanation?: string;
};

/** Only expose answer data after a learner has submitted an answer. */
export function serializeTutorPageContext(context?: TutorPromptContextInput) {
  if (!context) return "{}";
  return JSON.stringify({
    pageType: context.pageType,
    level: context.level,
    material: context.material ?? context.materialType,
    lessonId: context.lessonId,
    questionId: context.questionId,
    examId: context.examId,
    section: context.section,
    question: context.question,
    options: context.options,
    selectedText: context.selectedText,
    userAnswer: context.userAnswer,
    correctAnswer: context.pageType === "jlpt_review" || context.userAnswer ? context.correctAnswer : undefined,
    explanation: context.pageType === "jlpt_review" || context.userAnswer ? context.explanation : undefined,
  });
}
