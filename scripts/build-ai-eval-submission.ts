import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { z } from "zod";
import { buildExecutedEvalSubmission, executedEvalArtifactSchema, expertEvalReviewSchema } from "../lib/ai/eval-runner";

async function main() {
  const [, , artifactPath, reviewsPath] = process.argv;
  const secret = process.env.AI_EVAL_ATTESTATION_SECRET;
  if (!artifactPath || !reviewsPath || !secret) {
    throw new Error("Usage: npm run ai:eval:build -- <executed-run.json> <expert-reviews.json>; AI_EVAL_ATTESTATION_SECRET is required");
  }
  const artifact = executedEvalArtifactSchema.parse(JSON.parse(await readFile(resolve(artifactPath), "utf8")));
  const reviews = z.array(expertEvalReviewSchema).parse(JSON.parse(await readFile(resolve(reviewsPath), "utf8")));
  const submission = buildExecutedEvalSubmission({ artifact, reviews, secret });
  process.stdout.write(`${JSON.stringify(submission, null, 2)}\n`);
}

void main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
