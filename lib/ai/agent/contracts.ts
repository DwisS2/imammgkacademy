import { z } from "zod";

export const tutorModeSchema = z.enum(["tutor", "practice", "conversation", "review"]);
export type TutorMode = z.infer<typeof tutorModeSchema>;

export const knowledgeScopeSchema = z.enum([
  "platform_context",
  "learner_data",
  "platform_content",
  "general_japanese",
]);
export type KnowledgeScope = z.infer<typeof knowledgeScopeSchema>;

const progressSchema = z.object({
  category: z.string().max(80),
  accuracy: z.number().min(0).max(100).nullable().optional(),
  completed: z.number().int().min(0).optional(),
  total: z.number().int().min(0).optional(),
});

const weaknessSchema = z.object({
  category: z.string().max(120),
  accuracy: z.number().min(0).max(100),
  attempts: z.number().int().min(0),
});

export const agentContextSchema = z.object({
  surface: z.enum(["lesson", "quiz", "review", "flashcard", "dashboard", "tryout", "kaigo", "other"]),
  route: z.string().max(500),
  program: z.enum(["JLPT", "Kaigo", "general"]).optional(),
  level: z.string().max(20).optional(),
  material: z.string().max(200).optional(),
  lessonId: z.string().max(200).optional(),
  itemTitle: z.string().max(300).optional(),
  selectedText: z.string().max(1_000).optional(),
  question: z.string().max(2_000).optional(),
  options: z.array(z.object({ id: z.string().max(20), text: z.string().max(500) })).max(8).optional(),
  userAnswer: z.string().max(500).optional(),
  correctAnswer: z.string().max(500).optional(),
  explanation: z.string().max(2_000).optional(),
  answerStatus: z.enum(["unanswered", "correct", "incorrect"]).optional(),
  attemptId: z.string().max(200).optional(),
  attemptType: z.string().max(80).optional(),
  activeExam: z.boolean().default(false),
  answerLocked: z.boolean().default(false),
  progress: z.array(progressSchema).max(30).default([]),
  weaknesses: z.array(weaknessSchema).max(30).default([]),
  recentMistakes: z.array(z.string().max(200)).max(30).default([]),
  allowedScopes: z.array(knowledgeScopeSchema).default([
    "platform_context",
    "learner_data",
    "platform_content",
    "general_japanese",
  ]),
});
export type AgentContext = z.infer<typeof agentContextSchema>;

export const agentRequestSchema = z.object({
  requestId: z.string().uuid(),
  conversationId: z.string().uuid().optional(),
  userId: z.string().min(1).max(200),
  message: z.string().trim().min(1).max(4_000),
  mode: tutorModeSchema,
  context: agentContextSchema,
  history: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(12_000) })).max(30).default([]),
});
export type AgentRequest = z.infer<typeof agentRequestSchema>;

export const agentHttpRequestSchema = z.object({
  conversationId: z.string().uuid().optional(),
  message: z.string().trim().min(1).max(4_000),
  mode: tutorModeSchema.default("tutor"),
  context: z.unknown().optional(),
});

export const toolCallSchema = z.object({
  id: z.string().min(1).max(100),
  name: z.string().min(1).max(100),
  input: z.unknown(),
});
export type ToolCall = z.infer<typeof toolCallSchema>;

export const suggestedActionSchema = z.object({
  id: z.string().min(1).max(100),
  label: z.string().min(1).max(160),
  description: z.string().max(500).optional(),
  toolName: z.string().max(100).optional(),
  input: z.unknown().optional(),
  href: z.string().max(500).optional(),
});
export type SuggestedAction = z.infer<typeof suggestedActionSchema>;

export const practiceOptionSchema = z.object({ id: z.string().max(20), text: z.string().max(500) });
export const practicePayloadSchema = z.object({
  status: z.enum(["question", "feedback", "complete"]),
  topic: z.string().max(160).optional(),
  questionNumber: z.number().int().positive().optional(),
  totalQuestions: z.number().int().positive().optional(),
  prompt: z.string().max(4_000).optional(),
  options: z.array(practiceOptionSchema).max(8).default([]),
  selectedOptionId: z.string().max(20).optional(),
  isCorrect: z.boolean().optional(),
  hint: z.string().max(1_000).optional(),
  explanation: z.string().max(2_000).optional(),
  correctOptionId: z.string().max(20).optional(),
  score: z.number().int().min(0).optional(),
});
export type PracticePayload = z.infer<typeof practicePayloadSchema>;

export const speechSegmentSchema = z.object({
  japanese: z.string().min(1).max(500),
  reading: z.string().max(500).optional(),
});
export type SpeechSegment = z.infer<typeof speechSegmentSchema>;

export const agentResponseSchema = z.object({
  answer: z.string().min(1).max(12_000),
  citations: z.array(z.object({ chunkId: z.string().uuid(), rank: z.number().int().positive(), quotedSpan: z.string().max(500).optional() })).default([]),
  scopesUsed: z.array(knowledgeScopeSchema).default([]),
  suggestions: z.array(suggestedActionSchema).max(8).default([]),
  navigation: z.object({ href: z.string().max(500), label: z.string().max(160) }).optional(),
  practice: practicePayloadSchema.optional(),
  speechSegments: z.array(speechSegmentSchema).max(32).optional(),
});
export type AgentResponse = z.infer<typeof agentResponseSchema>;

export const agentModelOutputSchema = z.union([
  z.object({ type: z.literal("final"), response: agentResponseSchema }),
  z.object({ type: z.literal("tool_calls"), calls: z.array(toolCallSchema).min(1).max(8) }),
  agentResponseSchema.transform((response) => ({ type: "final" as const, response })),
]);

export function sanitizeAgentContext(input: unknown) {
  const parsed = agentContextSchema.parse(input);
  const hasSubmittedAnswer = parsed.answerStatus === "correct" || parsed.answerStatus === "incorrect" || Boolean(parsed.userAnswer);
  if (parsed.activeExam) {
    return { ...parsed, correctAnswer: undefined, explanation: undefined, answerLocked: false };
  }
  if (!hasSubmittedAnswer && parsed.answerStatus !== "incorrect") {
    return { ...parsed, correctAnswer: undefined, explanation: undefined };
  }
  return parsed;
}
