import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { and, eq } from "drizzle-orm";
import { db, dbClient } from "../db";
import { aiAuditEvents, aiFeatureConfigs, aiIndexJobs, aiKnowledgeSources, aiPromptVersions, aiProviderConfigs } from "../db/schema";
import { assertExecutableCorpusCoverage, executeEvalCorpus, runBuiltInEvalChecks } from "../lib/ai/eval-runner";
import { retrieveKnowledge } from "../lib/ai/knowledge/retrieval";
import { OpenAiCompatibleProvider } from "../lib/ai/provider/openai-compatible";
import { reliableGenerate } from "../lib/ai/provider/reliability";
import { assertProviderReadyForActivation, assertSafeProviderConfig } from "../lib/ai/provider/security";
import { buildGroundedSystemPrompt } from "../lib/ai/prompt";

const [, , corpusPath, sourceId, indexJobId, featureConfigId, outputPath] = process.argv;
if (!corpusPath || !sourceId || !indexJobId || !featureConfigId || !outputPath) throw new Error("Usage: npm run ai:eval:run -- <corpus.json> <sourceId> <completedIndexJobId> <featureConfigId> <run-output.json>");

try {
  const [[source], [indexJob], [indexAudit], [featureConfig]] = await Promise.all([
    db.select({ id: aiKnowledgeSources.id, module: aiKnowledgeSources.module, packageFeature: aiKnowledgeSources.packageFeature, checksum: aiKnowledgeSources.checksum }).from(aiKnowledgeSources).where(and(eq(aiKnowledgeSources.id, sourceId), eq(aiKnowledgeSources.rightsStatus, "verified"), eq(aiKnowledgeSources.indexEligible, true))).limit(1),
    db.select({ id: aiIndexJobs.id }).from(aiIndexJobs).where(and(eq(aiIndexJobs.id, indexJobId), eq(aiIndexJobs.sourceId, sourceId), eq(aiIndexJobs.status, "completed"))).limit(1),
    db.select({ after: aiAuditEvents.after }).from(aiAuditEvents).where(and(eq(aiAuditEvents.action, "index.start"), eq(aiAuditEvents.targetType, "ai_index_job"), eq(aiAuditEvents.targetId, indexJobId))).limit(1),
    db.select().from(aiFeatureConfigs).where(and(eq(aiFeatureConfigs.id, featureConfigId), eq(aiFeatureConfigs.enabled, true))).limit(1),
  ]);
  if (!source) throw new Error("AI_EVAL_SOURCE_NOT_ELIGIBLE");
  const corpus = assertExecutableCorpusCoverage(JSON.parse(await readFile(resolve(corpusPath), "utf8")), { sourceModule: source.module, sourcePackageFeature: source.packageFeature });
  if (!indexJob || (indexAudit?.after as { sourceChecksum?: string } | null)?.sourceChecksum !== source.checksum) throw new Error("AI_EVAL_INDEX_GENERATION_NOT_CURRENT");
  if (!featureConfig?.providerConfigId || !featureConfig.promptVersionId) throw new Error("AI_EVAL_FEATURE_CONFIG_NOT_READY");
  if (featureConfig.feature !== "tutor") throw new Error("AI_EVAL_FLOW_NOT_SUPPORTED:only_tutor_grounded_flow_is_executable");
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
  const startedAt = new Date().toISOString();
  const executions = await executeEvalCorpus(corpus, {
    retrieve: (input) => retrieveKnowledge(db, { ...input, requiredSourceId: sourceId, requiredGeneration: indexJobId, allowStagedSource: true }),
    generate: async (messages) => (await reliableGenerate(provider, { messages, maxTokens: 2_000 }, `eval:${providerConfig.id}`)).content,
    systemPrompt: buildGroundedSystemPrompt(promptVersion),
  });
  const builtInChecks = await runBuiltInEvalChecks();
  if (!Object.values(builtInChecks).every(Boolean)) throw new Error("AI_EVAL_BUILT_IN_CHECK_FAILED");
  const artifact = { version: 1 as const, sourceId, sourceModule: source.module, sourcePackageFeature: source.packageFeature, indexJobId, sourceChecksum: source.checksum, evaluatorKind: "tutor_grounded_v1" as const, featureConfigId, feature: "tutor" as const, providerConfigId: providerConfig.id, model, promptVersionId: promptVersion.id, promptChecksum: promptVersion.checksum, startedAt, completedAt: new Date().toISOString(), corpus, executions, builtInChecks };
  await writeFile(resolve(outputPath), `${JSON.stringify(artifact, null, 2)}\n`, "utf8");
  process.stdout.write(`Executed ${executions.length} cases; review artifact written to ${resolve(outputPath)}\n`);
} finally {
  await dbClient.end();
}
