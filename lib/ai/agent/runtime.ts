import { agentResponseSchema, toolCallSchema, type AgentRequest, type AgentResponse } from "./contracts";
import { ToolRegistry, type ToolExecutionContext } from "./tools";

export type AgentModelInput = {
  request: AgentRequest;
  tools: Array<{ name: string; description: string; kind: string }>;
  toolResults: Array<{ id: string; name: string; result: unknown; error?: string }>;
};

export type AgentModelOutput =
  | { type: "final"; response: AgentResponse }
  | { type: "tool_calls"; calls: unknown[] };

export type AgentModel = (input: AgentModelInput) => Promise<AgentModelOutput>;

export async function runAgent(input: {
  request: AgentRequest;
  model: AgentModel;
  tools: ToolRegistry;
  maxSteps?: number;
  signal?: AbortSignal;
}) {
  const maxSteps = input.maxSteps ?? 4;
  if (input.request.context.activeExam) throw new Error("AI_ACTIVE_EXAM_DENIED");
  const toolResults: AgentModelInput["toolResults"] = [];
  const events: Array<{ type: "tool_call" | "tool_result"; id: string; name: string; payload?: unknown; error?: string }> = [];
  const executionContext: ToolExecutionContext = {
    userId: input.request.userId,
    requestId: input.request.requestId,
    idempotencyKey: input.request.requestId,
    mode: input.request.mode,
    context: input.request.context,
    signal: input.signal,
  };

  for (let step = 0; step < maxSteps; step += 1) {
    if (input.signal?.aborted) throw new Error("AI_ABORTED");
    const output = await input.model({
      request: input.request,
      tools: input.tools.list(input.request.mode).map(({ name, description, kind }) => ({ name, description, kind })),
      toolResults,
    });
    if (output.type === "final") return { response: agentResponseSchema.parse(output.response), events };
    if (!output.calls.length) throw new Error("AI_EMPTY_TOOL_CALLS");
    for (const rawCall of output.calls) {
      const call = toolCallSchema.parse(rawCall);
      events.push({ type: "tool_call", id: call.id, name: call.name, payload: call.input });
      try {
        const result = await input.tools.execute(call.name, call.input, { ...executionContext, idempotencyKey: `${input.request.requestId}:${call.id}` });
        toolResults.push({ id: call.id, name: call.name, result: result.result });
        events.push({ type: "tool_result", id: call.id, name: call.name, payload: result.result });
      } catch (error) {
        const message = error instanceof Error ? error.message : "AI_TOOL_FAILED";
        toolResults.push({ id: call.id, name: call.name, result: null, error: message });
        events.push({ type: "tool_result", id: call.id, name: call.name, error: message });
      }
    }
  }
  throw new Error("AI_TOOL_LOOP_LIMIT");
}
