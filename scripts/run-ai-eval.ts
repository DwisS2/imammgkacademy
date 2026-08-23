import { readFile, rename, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { and, eq } from "drizzle-orm";
import { db, dbClient } from "../db";
import { aiAuditEvents, aiFeatureConfigs, aiIndexJobs, aiKnowledgeSources, aiPromptVersions, aiProviderConfigs } from "../db/schema";
import { assertAskQuestionCorpusCoverage, assertExecutableCorpusCoverage, assertGeneratedPracticeCorpusCoverage, executeAskQuestionCorpus, executedEvalCaseSchema, executeEvalCorpus, executeGeneratedPracticeCorpus, hashExecutableEvalCase, runBuiltInEvalChecks, type ExecutableEvalCase, type ExecutedEvalCase, type GeneratedPracticeEvalCase } from "../lib/ai/eval-runner";
import { retrieveDirectQuestionContext, retrieveKnowledge } from "../lib/ai/knowledge/retrieval";
import { OpenAiCompatibleProvider } from "../lib/ai/provider/openai-compatible";
import { reliableGenerate } from "../lib/ai/provider/reliability";
import { assertProviderReadyForActivation, assertSafeProviderConfig } from "../lib/ai/provider/security";
import { buildGroundedSystemPrompt } from "../lib/ai/prompt";
import { GENERATED_EXERCISE_MAX_TOKENS } from "../lib/ai/generated-exercise";
import { rightsPermitOperation } from "../lib/ai/rights";
import { TUTOR_MAX_OUTPUT_TOKENS, TUTOR_RETRIEVAL_LIMIT } from "../lib/ai/tutor-runtime";

async function main() {
const [, , corpusPath, sourceId, indexJobId, featureConfigId, outputPath] = process.argv;
if (!corpusPath || !sourceId || !indexJobId || !featureConfigId || !outputPath) throw new Error("Usage: npm run ai:eval:run -- <corpus.json> <sourceId> <completedIndexJobId> <featureConfigId> <run-output.json>");

try {
  const [[source], [indexJob], [indexAudit], [featureConfig]] = await Promise.all([
    db.select({ id: aiKnowledgeSources.id, module: aiKnowledgeSources.module, packageFeature: aiKnowledgeSources.packageFeature, checksum: aiKnowledgeSources.checksum, metadata: aiKnowledgeSources.metadata }).from(aiKnowledgeSources).where(and(eq(aiKnowledgeSources.id, sourceId), eq(aiKnowledgeSources.rightsStatus, "verified"), eq(aiKnowledgeSources.indexEligible, true))).limit(1),
    db.select({ id: aiIndexJobs.id }).from(aiIndexJobs).where(and(eq(aiIndexJobs.id, indexJobId), eq(aiIndexJobs.sourceId, sourceId), eq(aiIndexJobs.status, "completed"))).limit(1),
    db.select({ after: aiAuditEvents.after }).from(aiAuditEvents).where(and(eq(aiAuditEvents.action, "index.start"), eq(aiAuditEvents.targetType, "ai_index_job"), eq(aiAuditEvents.targetId, indexJobId))).limit(1),
    db.select().from(aiFeatureConfigs).where(and(eq(aiFeatureConfigs.id, featureConfigId), eq(aiFeatureConfigs.enabled, true))).limit(1),
  ]);
  if (!source) throw new Error("AI_EVAL_SOURCE_NOT_ELIGIBLE");
  const rawCorpus = JSON.parse(await readFile(resolve(corpusPath), "utf8"));
  if (!indexJob || (indexAudit?.after as { sourceChecksum?: string } | null)?.sourceChecksum !== source.checksum) throw new Error("AI_EVAL_INDEX_GENERATION_NOT_CURRENT");
  if (!featureConfig?.providerConfigId || !featureConfig.promptVersionId) throw new Error("AI_EVAL_FEATURE_CONFIG_NOT_READY");
  if (!["tutor", "ask_question", "generated_practice"].includes(featureConfig.feature)) throw new Error("AI_EVAL_FLOW_NOT_SUPPORTED");
  const scope = { sourceModule: source.module, sourcePackageFeature: source.packageFeature };
  const corpus = featureConfig.feature === "ask_question" ? assertAskQuestionCorpusCoverage(rawCorpus, scope) : featureConfig.feature === "generated_practice" ? assertGeneratedPracticeCorpusCoverage(rawCorpus, scope) : assertExecutableCorpusCoverage(rawCorpus, scope);
  if (featureConfig.feature === "generated_practice" && !rightsPermitOperation((source.metadata as Record<string, unknown>).rightsAttestation, "derivative")) throw new Error("AI_EVAL_DERIVATIVE_RIGHTS_REQUIRED");
  const [[providerConfig], [promptVersion]] = await Promise.all([
    db.select().from(aiProviderConfigs).where(and(eq(aiProviderConfigs.id, featureConfig.providerConfigId), eq(aiProviderConfigs.enabled, true))).limit(1),
    db.select().from(aiPromptVersions).where(and(eq(aiPromptVersions.id, featureConfig.promptVersionId), eq(aiPromptVersions.feature, featureConfig.feature), eq(aiPromptVersions.status, "active"))).limit(1),
  ]);
  if (!providerConfig || !promptVersion) throw new Error("AI_EVAL_RUNTIME_CONFIG_NOT_READY");
  assertSafeProviderConfig(providerConfig);
  assertProviderReadyForActivation(providerConfig.capabilities);
  const apiKey = process.env[providerConfig.secretEnvKey];
  if (!apiKey) throw new Error(`AI_EVAL_PROVIDER_SECRET_MISSING:${providerConfig.secretEnvKey}`);
  const model = featureConfig.modelOverride ?? providerConfig.model;
  const provider = new OpenAiCompatibleProvider({ baseUrl: providerConfig.baseUrl, apiKey, model, capabilities: { streaming: Boolean(providerConfig.capabilities.streaming), structuredOutput: Boolean(providerConfig.capabilities.structuredOutput), usage: Boolean(providerConfig.capabilities.usage), contextLimit: providerConfig.capabilities.contextLimit ?? null } });
  let startedAt = new Date().toISOString();
  const minIntervalMs = Math.max(0, Number(process.env.AI_EVAL_MIN_INTERVAL_MS ?? 0));
  let lastProviderCallAt = 0;
  const generate = async (messages: Array<{ role: "system" | "user" | "assistant"; content: string }>) => {
    const waitMs = Math.max(0, minIntervalMs - (Date.now() - lastProviderCallAt));
    if (waitMs) await new Promise((resolve) => setTimeout(resolve, waitMs));
    lastProviderCallAt = Date.now();
    return (await reliableGenerate(provider, { messages, maxTokens: featureConfig.feature === "tutor" ? TUTOR_MAX_OUTPUT_TOKENS : featureConfig.outputTokenLimit, reasoningMode: "disabled" }, `eval:${providerConfig.id}`)).content;
  };
  const generateExercise = async (messages: Array<{ role: "system" | "user"; content: string }>) => (await reliableGenerate(provider, { messages, maxTokens: GENERATED_EXERCISE_MAX_TOKENS }, `eval:${providerConfig.id}`)).content;
  const systemPrompt = buildGroundedSystemPrompt(promptVersion);
  const tutorExecutions = async () => {
    const tutorCorpus = corpus as ExecutableEvalCase[];
    const checkpointPath = `${resolve(outputPath)}.checkpoint.json`;
    const checkpointTempPath = `${checkpointPath}.tmp`;
    const checkpointBinding = { sourceId, indexJobId, sourceChecksum: source.checksum, featureConfigId, providerConfigId: providerConfig.id, model, promptVersionId: promptVersion.id, promptChecksum: promptVersion.checksum, outputTokenLimit: TUTOR_MAX_OUTPUT_TOKENS, reasoningMode: "disabled" as const };
    let completed: ExecutedEvalCase[] = [];
    try {
      const saved = JSON.parse(await readFile(checkpointPath, "utf8")) as { version?: number; startedAt?: string; binding?: unknown; executions?: unknown };
      if (saved.version !== 1 || JSON.stringify(saved.binding) !== JSON.stringify(checkpointBinding) || typeof saved.startedAt !== "string") throw new Error("AI_EVAL_CHECKPOINT_BINDING_MISMATCH");
      completed = executedEvalCaseSchema.array().parse(saved.executions);
      startedAt = saved.startedAt;
    } catch (error) {
      if (!(error instanceof Error && "code" in error && error.code === "ENOENT")) throw error;
    }
    const completedById = new Map(completed.map((item) => [item.id, item]));
    for (const item of tutorCorpus) {
      const existing = completedById.get(item.id);
      if (existing) {
        if (existing.caseHash !== hashExecutableEvalCase(item)) throw new Error(`AI_EVAL_CHECKPOINT_CASE_MISMATCH:${item.id}`);
        continue;
      }
      const [execution] = await executeEvalCorpus([item], { retrieve: (input) => retrieveKnowledge(db, { ...input, limit: Math.min(input.limit, TUTOR_RETRIEVAL_LIMIT), requiredSourceId: sourceId, requiredGeneration: indexJobId, allowStagedSource: true }), generate, systemPrompt });
      completed.push(execution);
      completedById.set(execution.id, execution);
      await writeFile(checkpointTempPath, `${JSON.stringify({ version: 1, startedAt, binding: checkpointBinding, executions: completed }, null, 2)}\n`, "utf8");
      await rename(checkpointTempPath, checkpointPath);
      if (completed.length % 10 === 0 || completed.length === tutorCorpus.length) process.stdout.write(`Eval progress: ${completed.length}/${tutorCorpus.length}\n`);
    }
    return completed;
  };
  const executions = featureConfig.feature === "ask_question"
    ? await executeAskQuestionCorpus(corpus as ExecutableEvalCase[], {
      retrieveQuestion: async (input) => {
        const [direct, lexical] = await Promise.all([
          retrieveDirectQuestionContext(db, { parentKey: input.parentKey, packageFeatures: input.packageFeatures, requiredSourceId: sourceId, requiredGeneration: indexJobId, allowStagedSource: true }),
          retrieveKnowledge(db, { query: input.query, packageFeatures: input.packageFeatures, allowedProtectedParentKeys: [input.parentKey], requiredSourceId: sourceId, requiredGeneration: indexJobId, allowStagedSource: true, limit: input.limit }),
        ]);
        return [...new Map([...direct, ...lexical].map((chunk) => [chunk.id, chunk])).values()].slice(0, input.limit);
      }, generate, systemPrompt,
      onProgress: (completed, total) => process.stdout.write(`Eval progress: ${completed}/${total}\n`),
    })
    : featureConfig.feature === "generated_practice"
      ? await executeGeneratedPracticeCorpus(corpus as GeneratedPracticeEvalCase[], { retrieve: (input) => retrieveKnowledge(db, { ...input, requiredOperation: "derivative", requiredSourceId: sourceId, requiredGeneration: indexJobId, allowStagedSource: true }), generate: generateExercise, promptVersion })
      : await tutorExecutions();
  const builtInChecks = await runBuiltInEvalChecks();
  if (!Object.values(builtInChecks).every(Boolean)) throw new Error("AI_EVAL_BUILT_IN_CHECK_FAILED");
  const binding = featureConfig.feature === "ask_question" ? { evaluatorKind: "ask_question_locked_v1" as const, feature: "ask_question" as const } : featureConfig.feature === "generated_practice" ? { evaluatorKind: "generated_practice_v1" as const, feature: "generated_practice" as const } : { evaluatorKind: "tutor_grounded_v1" as const, feature: "tutor" as const };
  const artifact = { version: 1 as const, sourceId, sourceModule: source.module, sourcePackageFeature: source.packageFeature, indexJobId, sourceChecksum: source.checksum, ...binding, featureConfigId, providerConfigId: providerConfig.id, model, promptVersionId: promptVersion.id, promptChecksum: promptVersion.checksum, startedAt, completedAt: new Date().toISOString(), corpus, executions, builtInChecks };
  await writeFile(resolve(outputPath), `${JSON.stringify(artifact, null, 2)}\n`, "utf8");
  if (featureConfig.feature === "tutor") await rm(`${resolve(outputPath)}.checkpoint.json`, { force: true });
  process.stdout.write(`Executed ${executions.length} cases; review artifact written to ${resolve(outputPath)}\n`);
} finally {
  await dbClient.end();
}
}

void main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
