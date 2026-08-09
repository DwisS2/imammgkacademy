# AI Platform PRD and Implementation Plan

Status: approved for implementation on 2026-08-09. Runtime rollout remains blocked until the gates below pass.

## Product contract

AI supplements official explanations and never changes official answers, scores, attempts, or readiness calculations. Tutor responses use only authorized platform context and cite every material claim. If context is insufficient, the expected result is an explicit refusal. Active exams never expose AI, protected answer chunks, retrieval results, citations, or shared cache entries. Practice questions require an atomic `ask_ai` lock after an answer exists; later answer changes are rejected.

MVP surfaces are Tutor, contextual Ask AI, deterministic learning profile/recommendations/adaptive selection, AI-labelled supplementary exercises, deterministic study planning, package entitlements, admin operations, indexing, feedback, usage, evaluation, and 30-day conversation retention. Real-time conversation, speaking assessment, pass-probability prediction, web search, fine-tuning, calendar integration, and granular teacher roles remain out of scope.

## Architecture decisions

- Direct page context is preferred for contextual questions.
- Cross-material Tutor retrieval starts with PostgreSQL lexical/trigram retrieval. Vector or hybrid retrieval is permitted only after rights clearance and an evaluation demonstrates at least a 10 percentage-point Recall@5 gain.
- ACL and answer-visibility filters run before ranking.
- The internal OpenAI-compatible endpoint is the pilot provider behind an adapter. All domain output is Zod validated; invalid structured output gets one repair attempt and then fails closed.
- Learning facts, calculations, recommendations, adaptive selection, and scheduling are deterministic. Model prose is stored separately as interpretation.
- Index jobs are database-backed, leased, resumable, and idempotent.
- Schema changes are additive. `allowedMenus` remains a live database fallback during package migration.

## Release gates

1. JLPT legacy ownership, active-status, and question-membership checks pass.
2. Every knowledge source has verified AI inference/indexing/derivative rights evidence.
3. Provider privacy, retention/training, SLA, limits, streaming, structured output, usage reporting, and price-card status are recorded.
4. Empty files/transcripts and incomplete source content are rejected.
5. Recall@5 >= 90%, citation precision >= 95%, grounded correctness >= 90%, insufficient-context refusal >= 95%, structured validity >= 99.5%, terminology rating >= 4/5, and critical leakage = 0.
6. Existing unit tests, TypeScript, production build, targeted AI lint, security tests, and retention tests pass. Global lint uses a no-new-errors gate because of known baseline debt.

## Rollout and rollback

Rollout order is admin dogfood, limited internal students, per-package activation, then all eligible users. `AI_GLOBAL_ENABLED` is the global kill switch; every feature and source also has a database flag. Disable flags are the rollback mechanism and do not delete attempts or conversations. No production migration, deployment, provider activation, or source indexing is authorized by this implementation commit.

## Default limits

Tutor 30 requests/day, Ask AI 20/day, planner 2/day, generated sets 3/day; 100k input and 20k output tokens/user/day; concurrency 1/user and 4/process; timeout 20 seconds. Price-derived cost is unknown until a versioned price card exists and must not be shown as fact.

## Implementation batches

Batch 0 closes security/governance blockers. Batch 1 adds package/config/provider/usage/audit foundations. Batch 2 adds source normalization, retrieval, chunks, and index jobs. Batch 3 adds private chat, citations, and question locks. Batches 4–6 add deterministic profiles, recommendations, adaptive selection, generated exercises, and planner. Batch 7 adds admin operations. Batch 8 adds evaluation, retention, runbooks, release verification, and staged rollout.
