import type { z } from "zod";
import { generatedExerciseSchema } from "./contracts";

export type GeneratedExercise = z.infer<typeof generatedExerciseSchema>;
export const GENERATED_EXERCISE_MAX_TOKENS = 3_000;

export function validateGeneratedExercise(output: GeneratedExercise, availableChunkIds: Iterable<string>, expectedCount: number) {
  const available = new Set(availableChunkIds);
  return output.questions.length === expectedCount
    && output.sourceCitations.every((id) => available.has(id))
    && output.questions.every((question) => question.options.includes(question.correctAnswer) && question.citationChunkIds.every((id) => available.has(id)));
}

export function validateGeneratedAttemptAnswers(questions: Array<{ orderIndex: number; options: string[] }>, answers: Record<string, string>) {
  if (!questions.length || Object.keys(answers).length !== questions.length) return false;
  return questions.every((question) => Object.hasOwn(answers, String(question.orderIndex)) && question.options.includes(answers[String(question.orderIndex)]));
}
