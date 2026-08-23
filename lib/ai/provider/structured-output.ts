export interface ParseSchema<T> { parse(value: unknown): T }

export function parseProviderJson<T>(content: string, schema: ParseSchema<T>): T {
  const withoutReasoning = content.trim().replace(/^(?:<think>[\s\S]*?<\/think>\s*)+/i, "");
  const unfenced = withoutReasoning.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  let value: unknown;
  try { value = JSON.parse(unfenced); } catch { throw new Error("AI_STRUCTURED_OUTPUT_INVALID"); }
  return schema.parse(value);
}
