export type AiMode = "tutor" | "practice" | "conversation" | "review";

export const AI_MODES: Record<
  AiMode,
  {
    enabled: boolean;
    maxOutputTokens: number;
    temperature: number;
    feature: string;
  }
> = {
  tutor: {
    enabled: true,
    maxOutputTokens: 1_500,
    temperature: 0.4,
    feature: "tutor",
  },
  practice: {
    enabled: true,
    maxOutputTokens: 1_000,
    temperature: 0.3,
    feature: "generated_practice",
  },
  conversation: {
    enabled: true,
    maxOutputTokens: 1_200,
    temperature: 0.7,
    feature: "conversation",
  },
  review: {
    enabled: true,
    maxOutputTokens: 1_000,
    temperature: 0.3,
    feature: "review",
  },
};

export function modeForFeature(feature: string): AiMode {
  if (feature === "generated_practice" || feature === "practice")
    return "practice";
  if (feature === "conversation") return "conversation";
  if (feature === "review" || feature === "planner") return "review";
  return "tutor";
}
