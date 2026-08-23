import { z } from "zod";
import { agentContextSchema, tutorModeSchema, type AgentContext, type TutorMode } from "./contracts";

export type ToolExecutionContext = {
  userId: string;
  requestId: string;
  idempotencyKey: string;
  mode: TutorMode;
  context: AgentContext;
  signal?: AbortSignal;
};

export type ToolDefinition<I extends z.ZodType = z.ZodType, O extends z.ZodType = z.ZodType> = {
  name: string;
  description: string;
  input: I;
  output: O;
  modes: TutorMode[];
  kind: "read" | "learning_action";
  execute: (ctx: ToolExecutionContext, input: z.infer<I>) => Promise<z.infer<O>>;
};

export class ToolRegistry {
  private readonly definitions = new Map<string, ToolDefinition>();

  register<I extends z.ZodType, O extends z.ZodType>(definition: ToolDefinition<I, O>) {
    if (this.definitions.has(definition.name)) throw new Error(`AI_TOOL_DUPLICATE:${definition.name}`);
    this.definitions.set(definition.name, definition);
    return this;
  }

  list(mode: TutorMode) {
    return [...this.definitions.values()].filter((definition) => definition.modes.includes(mode));
  }

  async execute(name: string, input: unknown, ctx: ToolExecutionContext) {
    if (ctx.context.activeExam) throw new Error("AI_ACTIVE_EXAM_TOOL_DENIED");
    const definition = this.definitions.get(name);
    if (!definition || !definition.modes.includes(ctx.mode)) throw new Error(`AI_TOOL_NOT_ALLOWED:${name}`);
    const parsedInput = definition.input.parse(input);
    const result = await definition.execute(ctx, parsedInput);
    return { name, kind: definition.kind, result: definition.output.parse(result) };
  }
}

export const emptyToolInput = z.object({}).strict();
export const textResult = z.object({ text: z.string().max(12_000) });
export const hrefResult = z.object({ href: z.string().regex(/^\/(?!\/)[^\s]*$/), label: z.string().max(160) });

export function createNavigationTools() {
  const route = z.object({ href: z.string().regex(/^\/(?!\/)[^\s]*$/), label: z.string().min(1).max(160) });
  const register = new ToolRegistry();
  for (const [name, modes] of [
    ["navigateToLesson", ["tutor", "review"]],
    ["navigateToPractice", ["tutor", "practice", "review"]],
    ["navigateToReview", ["tutor", "review"]],
  ] as const) {
    register.register({
      name,
      description: `Navigate to an approved learning route using ${name}.`,
      input: route,
      output: hrefResult,
      modes: Array.from(modes) as TutorMode[],
      kind: "learning_action",
      execute: async (_ctx, input) => input,
    });
  }
  return register;
}

export function createReadOnlyContextTools() {
  const register = new ToolRegistry();
  const contextResult = z.object({ context: agentContextSchema });
  register.register({
    name: "getCurrentLearningContext",
    description: "Read the current learning context without changing learner data.",
    input: emptyToolInput,
    output: contextResult,
    modes: tutorModeSchema.options,
    kind: "read",
    execute: async (ctx) => ({ context: ctx.context }),
  });
  return register;
}

export type LearningActionServices = {
  createPracticeSession: (input: { userId: string; topics: string[]; count: number; idempotencyKey: string }) => Promise<{ sessionId: string; href: string; label: string }>;
  createFlashcardReview: (input: { userId: string; topics: string[]; idempotencyKey: string }) => Promise<{ sessionId: string; href: string; label: string }>;
  startConversationPractice: (input: { userId: string; scenario: string; idempotencyKey: string }) => Promise<{ sessionId: string; href: string; label: string }>;
};

export function createLearningActionTools(services: LearningActionServices) {
  const register = new ToolRegistry();
  const practiceInput = z.object({ topics: z.array(z.string().min(1).max(120)).min(1).max(10), count: z.number().int().min(1).max(20).default(10) });
  register.register({
    name: "createPracticeSession",
    description: "Create a supplementary practice session from learner weaknesses; never changes official scores.",
    input: practiceInput,
    output: hrefResult.extend({ sessionId: z.string().min(1) }),
    modes: ["tutor", "practice", "review"],
    kind: "learning_action",
    execute: async (ctx, input) => services.createPracticeSession({ userId: ctx.userId, topics: input.topics, count: input.count, idempotencyKey: ctx.idempotencyKey }),
  });
  register.register({
    name: "createFlashcardReview",
    description: "Create a supplementary flashcard review session for selected topics.",
    input: z.object({ topics: z.array(z.string().min(1).max(120)).min(1).max(10) }),
    output: hrefResult.extend({ sessionId: z.string().min(1) }),
    modes: ["tutor", "review"],
    kind: "learning_action",
    execute: async (ctx, input) => services.createFlashcardReview({ userId: ctx.userId, topics: input.topics, idempotencyKey: ctx.idempotencyKey }),
  });
  register.register({
    name: "startConversationPractice",
    description: "Start a Japanese or Kaigo conversation scenario.",
    input: z.object({ scenario: z.string().min(1).max(200) }),
    output: hrefResult.extend({ sessionId: z.string().min(1) }),
    modes: ["tutor", "conversation"],
    kind: "learning_action",
    execute: async (ctx, input) => services.startConversationPractice({ userId: ctx.userId, scenario: input.scenario, idempotencyKey: ctx.idempotencyKey }),
  });
  return register;
}
