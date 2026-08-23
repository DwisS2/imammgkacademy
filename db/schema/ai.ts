import {
  boolean,
  index,
  integer,
  jsonb,
  numeric,
  pgTable,
  primaryKey,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";
import { users } from "./users";
import { coursePackages } from "./course_packages";

export const aiProviderConfigs = pgTable("ai_provider_configs", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  baseUrl: text("base_url").notNull(),
  model: text("model").notNull(),
  secretEnvKey: text("secret_env_key").notNull(),
  enabled: boolean("enabled").default(false).notNull(),
  isDefault: boolean("is_default").default(false).notNull(),
  capabilities: jsonb("capabilities")
    .$type<{
      streaming?: boolean;
      structuredOutput?: boolean;
      usage?: boolean;
      contextLimit?: number;
      privacyApproved?: boolean;
      retentionPolicyRecorded?: boolean;
      trainingPolicyRecorded?: boolean;
      slaRecorded?: boolean;
      pricingStatusRecorded?: boolean;
    }>()
    .default({})
    .notNull(),
  priceCard: jsonb("price_card").$type<Record<string, unknown> | null>(),
  priceCardVersion: text("price_card_version"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const aiPromptVersions = pgTable(
  "ai_prompt_versions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    feature: text("feature").notNull(),
    version: integer("version").notNull(),
    prompt: text("prompt").notNull(),
    checksum: text("checksum").notNull(),
    status: text("status").default("draft").notNull(),
    authorId: uuid("author_id").references(() => users.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    featureVersionUnique: unique().on(table.feature, table.version),
  }),
);

export const aiFeatureConfigs = pgTable("ai_feature_configs", {
  id: uuid("id").defaultRandom().primaryKey(),
  feature: text("feature").notNull(),
  packageId: uuid("package_id").references(() => coursePackages.id, {
    onDelete: "cascade",
  }),
  enabled: boolean("enabled").default(false).notNull(),
  dailyLimit: integer("daily_limit").notNull(),
  inputTokenLimit: integer("input_token_limit").notNull(),
  outputTokenLimit: integer("output_token_limit").notNull(),
  providerConfigId: uuid("provider_config_id").references(
    () => aiProviderConfigs.id,
    { onDelete: "set null" },
  ),
  promptVersionId: uuid("prompt_version_id").references(
    () => aiPromptVersions.id,
    { onDelete: "set null" },
  ),
  modelOverride: text("model_override"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const aiKnowledgeSources = pgTable(
  "ai_knowledge_sources",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    module: text("module").notNull(),
    sourceType: text("source_type").notNull(),
    sourceKey: text("source_key").notNull(),
    title: text("title").notNull(),
    rightsStatus: text("rights_status").default("unverified").notNull(),
    rightsEvidence: text("rights_evidence"),
    indexEligible: boolean("index_eligible").default(false).notNull(),
    published: boolean("published").default(false).notNull(),
    contentVersion: text("content_version").notNull(),
    checksum: text("checksum").notNull(),
    packageFeature: text("package_feature"),
    metadata: jsonb("metadata")
      .$type<Record<string, unknown>>()
      .default({})
      .notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    sourceIdentityUnique: unique().on(
      table.module,
      table.sourceType,
      table.sourceKey,
    ),
    eligibilityIndex: index("idx_ai_source_eligibility").on(
      table.rightsStatus,
      table.indexEligible,
      table.published,
    ),
  }),
);

export const aiKnowledgeChunks = pgTable(
  "ai_knowledge_chunks",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sourceId: uuid("source_id")
      .references(() => aiKnowledgeSources.id, { onDelete: "cascade" })
      .notNull(),
    chunkKey: text("chunk_key").notNull(),
    parentKey: text("parent_key"),
    text: text("text").notNull(),
    checksum: text("checksum").notNull(),
    language: text("language").default("ja-id").notNull(),
    jlptLevel: text("jlpt_level"),
    category: text("category"),
    answerVisibility: text("answer_visibility").default("public").notNull(),
    pageFrom: integer("page_from"),
    pageTo: integer("page_to"),
    timestampFrom: integer("timestamp_from"),
    timestampTo: integer("timestamp_to"),
    embedding: jsonb("embedding").$type<number[] | null>(),
    embeddingModel: text("embedding_model"),
    embeddingDimension: integer("embedding_dimension"),
    metadata: jsonb("metadata")
      .$type<Record<string, unknown>>()
      .default({})
      .notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    sourceChunkUnique: unique().on(table.sourceId, table.chunkKey),
    sourceIndex: index("idx_ai_chunks_source").on(table.sourceId),
  }),
);

export const aiIndexJobs = pgTable(
  "ai_index_jobs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sourceId: uuid("source_id")
      .references(() => aiKnowledgeSources.id, { onDelete: "cascade" })
      .notNull(),
    status: text("status").default("queued").notNull(),
    cursor: text("cursor"),
    attempts: integer("attempts").default(0).notNull(),
    leaseOwner: text("lease_owner"),
    leasedUntil: timestamp("leased_until"),
    errorSummary: text("error_summary"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    startedAt: timestamp("started_at"),
    completedAt: timestamp("completed_at"),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    jobStatusIndex: index("idx_ai_index_jobs_status").on(
      table.status,
      table.leasedUntil,
    ),
  }),
);

export const aiConversations = pgTable(
  "ai_conversations",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    feature: text("feature").notNull(),
    title: text("title"),
    context: jsonb("context")
      .$type<Record<string, unknown>>()
      .default({})
      .notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => ({
    userIndex: index("idx_ai_conversations_user").on(
      table.userId,
      table.updatedAt,
    ),
  }),
);

export const aiMessages = pgTable("ai_messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  conversationId: uuid("conversation_id")
    .references(() => aiConversations.id, { onDelete: "cascade" })
    .notNull(),
  role: text("role").notNull(),
  content: text("content").notNull(),
  status: text("status").default("complete").notNull(),
  providerConfigId: uuid("provider_config_id").references(
    () => aiProviderConfigs.id,
    { onDelete: "set null" },
  ),
  promptVersionId: uuid("prompt_version_id").references(
    () => aiPromptVersions.id,
    { onDelete: "set null" },
  ),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const aiCitations = pgTable(
  "ai_citations",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    messageId: uuid("message_id")
      .references(() => aiMessages.id, { onDelete: "cascade" })
      .notNull(),
    chunkId: uuid("chunk_id")
      .references(() => aiKnowledgeChunks.id, { onDelete: "restrict" })
      .notNull(),
    rank: integer("rank").notNull(),
    score: numeric("score", { precision: 8, scale: 6 }),
    quotedSpan: text("quoted_span"),
    page: integer("page"),
    timestampSeconds: integer("timestamp_seconds"),
  },
  (table) => ({ messageRankUnique: unique().on(table.messageId, table.rank) }),
);

export const aiUsageEvents = pgTable(
  "ai_usage_events",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    requestId: uuid("request_id").notNull(),
    feature: text("feature").notNull(),
    provider: text("provider").notNull(),
    model: text("model").notNull(),
    inputTokens: integer("input_tokens").default(0).notNull(),
    outputTokens: integer("output_tokens").default(0).notNull(),
    usageKind: text("usage_kind").default("estimated").notNull(),
    latencyMs: integer("latency_ms").notNull(),
    ttftLatencyMs: integer("ttft_latency_ms"),
    status: text("status").notNull(),
    errorClass: text("error_class"),
    sourceIds: jsonb("source_ids").$type<string[]>().default([]).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    quotaIndex: index("idx_ai_usage_quota").on(
      table.userId,
      table.feature,
      table.createdAt,
    ),
    requestUnique: unique().on(table.requestId),
  }),
);

export const aiUsageBuckets = pgTable(
  "ai_usage_buckets",
  {
    bucketDate: text("bucket_date").notNull(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    feature: text("feature").notNull(),
    requests: integer("requests").default(0).notNull(),
    inputTokens: integer("input_tokens").default(0).notNull(),
    outputTokens: integer("output_tokens").default(0).notNull(),
  },
  (table) => ({
    pk: primaryKey({
      columns: [table.bucketDate, table.userId, table.feature],
    }),
  }),
);

export const aiFeedback = pgTable(
  "ai_feedback",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    messageId: uuid("message_id").references(() => aiMessages.id, {
      onDelete: "set null",
    }),
    rating: integer("rating").notNull(),
    reason: text("reason"),
    consentToShare: boolean("consent_to_share").default(false).notNull(),
    redactedSnapshot: jsonb("redacted_snapshot").$type<Record<
      string,
      unknown
    > | null>(),
    status: text("status").default("new").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    resolvedAt: timestamp("resolved_at"),
  },
  (table) => ({
    messageUnique: unique("unq_ai_feedback_message").on(table.messageId),
  }),
);

export const aiLearningProfiles = pgTable(
  "ai_learning_profiles",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    version: integer("version").notNull(),
    confidence: text("confidence").notNull(),
    evidenceFrom: timestamp("evidence_from"),
    evidenceTo: timestamp("evidence_to"),
    facts: jsonb("facts").$type<Record<string, unknown>>().notNull(),
    calculations: jsonb("calculations")
      .$type<Record<string, unknown>>()
      .notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({ userVersionUnique: unique().on(table.userId, table.version) }),
);

export const aiRecommendations = pgTable("ai_recommendations", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  profileId: uuid("profile_id")
    .references(() => aiLearningProfiles.id, { onDelete: "cascade" })
    .notNull(),
  sourceId: uuid("source_id")
    .references(() => aiKnowledgeSources.id, { onDelete: "cascade" })
    .notNull(),
  rank: integer("rank").notNull(),
  reasonFacts: jsonb("reason_facts").$type<Record<string, unknown>>().notNull(),
  narrative: text("narrative"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const aiStudyPlans = pgTable("ai_study_plans", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  targetLevel: text("target_level").notNull(),
  targetDate: text("target_date").notNull(),
  availability: jsonb("availability")
    .$type<Record<string, unknown>>()
    .notNull(),
  schedule: jsonb("schedule").$type<Record<string, unknown>>().notNull(),
  narrative: text("narrative"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const aiGeneratedExercises = pgTable("ai_generated_exercises", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  label: text("label").default("Dibuat AI").notNull(),
  validationStatus: text("validation_status").notNull(),
  sourceCitations: jsonb("source_citations").$type<string[]>().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
export const aiGeneratedQuestions = pgTable("ai_generated_questions", {
  id: uuid("id").defaultRandom().primaryKey(),
  exerciseId: uuid("exercise_id")
    .references(() => aiGeneratedExercises.id, { onDelete: "cascade" })
    .notNull(),
  orderIndex: integer("order_index").notNull(),
  prompt: text("prompt").notNull(),
  options: jsonb("options").$type<string[]>().notNull(),
  correctAnswer: text("correct_answer").notNull(),
  explanation: text("explanation").notNull(),
  citationChunkIds: jsonb("citation_chunk_ids")
    .$type<string[]>()
    .default([])
    .notNull(),
});
export const aiGeneratedAttempts = pgTable("ai_generated_attempts", {
  id: uuid("id").defaultRandom().primaryKey(),
  exerciseId: uuid("exercise_id")
    .references(() => aiGeneratedExercises.id, { onDelete: "cascade" })
    .notNull(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  answers: jsonb("answers").$type<Record<string, unknown>>().notNull(),
  score: integer("score").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const aiQuestionLocks = pgTable(
  "ai_question_locks",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    attemptType: text("attempt_type").notNull(),
    attemptId: text("attempt_id").notNull(),
    questionId: text("question_id").notNull(),
    reason: text("reason").default("ask_ai").notNull(),
    lockedAt: timestamp("locked_at").defaultNow().notNull(),
  },
  (table) => ({
    questionLockUnique: unique().on(
      table.userId,
      table.attemptType,
      table.attemptId,
      table.questionId,
    ),
  }),
);

export const aiAuditEvents = pgTable(
  "ai_audit_events",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    actorId: uuid("actor_id").references(() => users.id, {
      onDelete: "set null",
    }),
    action: text("action").notNull(),
    targetType: text("target_type").notNull(),
    targetId: text("target_id"),
    before: jsonb("before").$type<Record<string, unknown> | null>(),
    after: jsonb("after").$type<Record<string, unknown> | null>(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    auditIndex: index("idx_ai_audit_created").on(table.createdAt),
  }),
);

export const aiPilotRuns = pgTable(
  "ai_pilot_runs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    status: text("status").default("active").notNull(),
    startsAt: timestamp("starts_at").notNull(),
    endsAt: timestamp("ends_at").notNull(),
    createdBy: uuid("created_by").references(() => users.id, {
      onDelete: "set null",
    }),
    completedAt: timestamp("completed_at"),
    completionEvidence: jsonb("completion_evidence").$type<Record<
      string,
      unknown
    > | null>(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    statusIndex: index("idx_ai_pilot_runs_status").on(
      table.status,
      table.startsAt,
    ),
  }),
);

export const aiPilotMembers = pgTable(
  "ai_pilot_members",
  {
    pilotRunId: uuid("pilot_run_id")
      .references(() => aiPilotRuns.id, { onDelete: "cascade" })
      .notNull(),
    userId: uuid("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    enrolledAt: timestamp("enrolled_at").defaultNow().notNull(),
    removedAt: timestamp("removed_at"),
  },
  (table) => ({
    pk: primaryKey({ columns: [table.pilotRunId, table.userId] }),
    userIndex: index("idx_ai_pilot_members_user").on(
      table.userId,
      table.enrolledAt,
    ),
  }),
);

export const aiAgentRuns = pgTable(
  "ai_agent_runs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    requestId: uuid("request_id").notNull(),
    userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
    conversationId: uuid("conversation_id").references(() => aiConversations.id, { onDelete: "set null" }),
    mode: text("mode").notNull(),
    message: text("message").notNull(),
    contextSnapshot: jsonb("context_snapshot").$type<Record<string, unknown>>().notNull(),
    status: text("status").notNull(),
    response: jsonb("response").$type<Record<string, unknown> | null>(),
    errorClass: text("error_class"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    completedAt: timestamp("completed_at"),
  },
  (table) => ({
    requestUnique: unique("unq_ai_agent_runs_request").on(table.requestId),
    userIndex: index("idx_ai_agent_runs_user_created").on(table.userId, table.createdAt),
  }),
);

export const aiAgentToolEvents = pgTable(
  "ai_agent_tool_events",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    runId: uuid("run_id").references(() => aiAgentRuns.id, { onDelete: "cascade" }).notNull(),
    callId: text("call_id").notNull(),
    toolName: text("tool_name").notNull(),
    kind: text("kind").notNull(),
    input: jsonb("input").$type<unknown>(),
    output: jsonb("output").$type<unknown>(),
    errorClass: text("error_class"),
    idempotencyKey: text("idempotency_key").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    callUnique: unique("unq_ai_agent_tool_event_call").on(table.runId, table.callId),
    runIndex: index("idx_ai_agent_tool_events_run").on(table.runId, table.createdAt),
  }),
);

export const aiAgentSuggestions = pgTable(
  "ai_agent_suggestions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    runId: uuid("run_id").references(() => aiAgentRuns.id, { onDelete: "cascade" }).notNull(),
    suggestionKey: text("suggestion_key").notNull(),
    label: text("label").notNull(),
    description: text("description"),
    toolName: text("tool_name"),
    input: jsonb("input").$type<unknown>(),
    href: text("href"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    keyUnique: unique("unq_ai_agent_suggestion_key").on(table.runId, table.suggestionKey),
  }),
);

export const aiAgentLearningSessions = pgTable(
  "ai_agent_learning_sessions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
    idempotencyKey: text("idempotency_key").notNull(),
    sessionType: text("session_type").notNull(),
    topics: jsonb("topics").$type<string[]>().default([]).notNull(),
    scenario: text("scenario"),
    questionCount: integer("question_count").default(10).notNull(),
    status: text("status").default("created").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => ({
    idempotencyUnique: unique("unq_ai_agent_learning_session_idempotency").on(table.idempotencyKey),
    userIndex: index("idx_ai_agent_learning_sessions_user").on(table.userId, table.createdAt),
  }),
);
