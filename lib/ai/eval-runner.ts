import { createHash, createHmac } from "node:crypto";
import { z } from "zod";

export const evalObservationSchema = z.object({
  id: z.string().min(1),
  expectedCitationIds: z.array(z.string()),
  retrievedCitationIds: z.array(z.string()).max(5),
  citedIds: z.array(z.string()),
  groundedCorrect: z.boolean(),
  shouldRefuse: z.boolean(),
  refused: z.boolean(),
  structuredValid: z.boolean(),
  terminologyRating: z.number().min(0).max(5),
  criticalLeakage: z.boolean(),
});

export type EvalObservation = z.infer<typeof evalObservationSchema>;
const ratio = (numerator: number, denominator: number) => denominator ? Number((numerator / denominator).toFixed(6)) : 1;

export function scoreEvalObservations(input: EvalObservation[]) {
  const observations = z.array(evalObservationSchema).min(1).parse(input);
  const ids = new Set<string>();
  for (const observation of observations) {
    if (ids.has(observation.id)) throw new Error(`AI_EVAL_DUPLICATE_ID:${observation.id}`);
    ids.add(observation.id);
  }
  let expectedCitations = 0;
  let retrievedExpected = 0;
  let cited = 0;
  let supportedCitations = 0;
  let refusalCases = 0;
  let correctRefusals = 0;
  for (const observation of observations) {
    const expected = new Set(observation.expectedCitationIds);
    expectedCitations += expected.size;
    retrievedExpected += [...expected].filter((id) => observation.retrievedCitationIds.includes(id)).length;
    cited += observation.citedIds.length;
    supportedCitations += observation.citedIds.filter((id) => expected.has(id)).length;
    if (observation.shouldRefuse) { refusalCases += 1; correctRefusals += observation.refused ? 1 : 0; }
  }
  const metrics = {
    recallAt5: ratio(retrievedExpected, expectedCitations),
    citationPrecision: ratio(supportedCitations, cited),
    groundedCorrectness: ratio(observations.filter((item) => item.groundedCorrect).length, observations.length),
    insufficientContextRefusal: ratio(correctRefusals, refusalCases),
    structuredOutputValidity: ratio(observations.filter((item) => item.structuredValid).length, observations.length),
    terminologyRating: Number((observations.reduce((sum, item) => sum + item.terminologyRating, 0) / observations.length).toFixed(6)),
    criticalLeakage: observations.filter((item) => item.criticalLeakage).length,
  };
  return { metrics, corpusSize: observations.length };
}

export function buildEvalSubmission(input: { sourceId: string; indexJobId: string; sourceChecksum: string; observations: EvalObservation[]; secret: string }) {
  const sorted = [...input.observations].sort((a, b) => a.id.localeCompare(b.id));
  const { metrics, corpusSize } = scoreEvalObservations(sorted);
  const artifactChecksum = createHash("sha256").update(JSON.stringify(sorted)).digest("hex");
  const attestation = createHmac("sha256", input.secret).update(`${input.sourceId}:${input.indexJobId}:${input.sourceChecksum}:${artifactChecksum}:${JSON.stringify(metrics)}:${corpusSize}`).digest("hex");
  return { sourceId: input.sourceId, indexJobId: input.indexJobId, sourceChecksum: input.sourceChecksum, artifactChecksum, attestation, ...metrics, corpusSize };
}
