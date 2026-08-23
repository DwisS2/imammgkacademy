import { z } from "zod";
import { materialClaimsHaveCitationMarkers } from "./knowledge/visibility";

export const citationSchema = z.object({
  chunkId: z.string().uuid(),
  rank: z.number().int().positive(),
  quotedSpan: z.string().trim().min(1).max(500).optional(),
});
export const groundedAnswerBaseSchema = z.object({
  answer: z.string().min(1).max(12_000),
  citations: z.array(citationSchema),
  insufficientContext: z.boolean(),
});
export const groundedAnswerSchema = groundedAnswerBaseSchema.superRefine(
  (value, context) => {
    if (!value.insufficientContext && value.citations.length === 0)
      context.addIssue({
        code: "custom",
        path: ["citations"],
        message: "Grounded answer requires at least one citation",
      });
    if (
      new Set(value.citations.map((citation) => citation.rank)).size !==
      value.citations.length
    )
      context.addIssue({
        code: "custom",
        path: ["citations"],
        message: "Citation ranks must be unique",
      });
    if (!value.insufficientContext)
      value.citations.forEach((citation, index) => {
        if (!citation.quotedSpan)
          context.addIssue({
            code: "custom",
            path: ["citations", index, "quotedSpan"],
            message: "Grounded citations require a quoted span",
          });
      });
    if (
      !value.insufficientContext &&
      !materialClaimsHaveCitationMarkers(value.answer, value.citations)
    )
      context.addIssue({
        code: "custom",
        path: ["answer"],
        message: "Every material claim requires an inline citation marker",
      });
  },
);
export const knowledgeModuleSchema = z.enum([
  "theory",
  "jlpt_practice",
  "jlpt_mock",
  "kaigo",
  "mogi",
  "flashcard",
  "video",
  "kokushi",
]);
export const chatRequestSchema = z.object({
  conversationId: z.string().uuid().optional(),
  feature: z.enum(["tutor", "ask_question"]),
  message: z.string().trim().min(1).max(4_000),
  attachmentIds: z.array(z.string().max(200)).max(4).default([]),
  context: z
    .object({
      module: knowledgeModuleSchema,
      sourceId: z.string().max(200).optional(),
      attemptType: z.string().max(50).optional(),
      attemptId: z.string().max(200).optional(),
      questionId: z.string().max(200).optional(),
      examId: z.string().max(200).optional(),
      section: z.string().max(100).optional(),
      level: z.string().max(20).optional(),
      materialType: z.string().max(50).optional(),
      unit: z.string().max(50).optional(),
      itemTitle: z.string().max(300).optional(),
      pageType: z.enum(["quiz", "jlpt_review", "lesson", "flashcard"]).optional(),
      material: z.string().max(100).optional(),
      lessonId: z.string().max(200).optional(),
      question: z.string().max(2_000).optional(),
      options: z.array(z.object({ id: z.string().max(100), text: z.string().max(500) })).max(8).optional(),
      userAnswer: z.string().max(500).optional(),
      correctAnswer: z.string().max(500).optional(),
      explanation: z.string().max(2_000).optional(),
      selectedText: z.string().max(500).optional(),
    })
    .optional(),
});
export type GroundedAnswer = z.infer<typeof groundedAnswerSchema>;
export const generatedExerciseSchema = z.object({
  title: z.string().min(1).max(200),
  sourceCitations: z.array(z.string().uuid()).min(1),
  questions: z
    .array(
      z.object({
        prompt: z.string().min(1),
        options: z.array(z.string().min(1)).min(2).max(5),
        correctAnswer: z.string().min(1),
        explanation: z.string().min(1),
        citationChunkIds: z.array(z.string().uuid()).min(1),
      }),
    )
    .min(1)
    .max(10),
});
