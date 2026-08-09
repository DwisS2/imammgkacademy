import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { buildEvalSubmission, evalObservationSchema } from "../lib/ai/eval-runner";
import { z } from "zod";

const [, , observationsPath, sourceId, indexJobId, sourceChecksum] = process.argv;
const secret = process.env.AI_EVAL_ATTESTATION_SECRET;
if (!observationsPath || !sourceId || !indexJobId || !sourceChecksum || !secret) {
  throw new Error("Usage: npm run ai:eval:build -- <observations.json> <sourceId> <indexJobId> <sourceChecksum>; AI_EVAL_ATTESTATION_SECRET is required");
}
const raw = await readFile(resolve(observationsPath), "utf8");
const observations = z.array(evalObservationSchema).min(200, "Release eval requires at least 200 observations").parse(JSON.parse(raw));
const submission = buildEvalSubmission({ sourceId, indexJobId, sourceChecksum, observations, secret });
process.stdout.write(`${JSON.stringify(submission, null, 2)}\n`);
