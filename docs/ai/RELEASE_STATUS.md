# AI Release Status

Last reviewed: 2026-08-10. Repository implementation is complete for the approved MVP architecture, but runtime rollout is **blocked** and must remain fail-closed.

## Repository verification

`npm run test:ai:release` passes and currently covers:

- Drizzle migration-history validation.
- TypeScript and targeted AI lint.
- The complete unit suite (192 passing tests at this checkpoint), including retention, rights lifecycle/windows, evaluator, citation, expiry-aware entitlement/quota, database-refreshed authorization, atomic chat/generated-exercise persistence, and official-score isolation contracts.
- Next.js production build.
- Three Chromium security E2E cases for guest denial, active-exam denial before parsing/retrieval, and authenticated request validation.

This proves the checked-in implementation only. It is not evidence that a deployed provider, source, index generation, or pilot meets the release gates.

## Blocking operational evidence

1. The current local database has not applied the AI migrations; a read-only readiness query fails because `ai_knowledge_sources` does not exist. Apply migrations only through the reviewed deployment workflow.
2. Every entry in `RIGHTS_REGISTRY.md` remains `unverified`; none may be indexed, evaluated, published, or sent to a provider.
3. `PROVIDER_QUESTIONNAIRE.md` still records streaming, structured output, usage, pricing, retention/training, SLA, and limits as unverified. No provider may be enabled.
4. No legitimate source/index generation can therefore have a signed >=200-case executable release eval yet.
5. The rolling 30-day online gate still needs real pilot samples: at least 100 finalized provider requests, 100 validated-TTFT samples, 100 completion samples, and 20 ratings, followed by every configured latency, helpfulness, bad-answer, and provider-error threshold.

## Authorized next sequence

1. Review and apply migrations, then run `npm run test:ai:release` against the deployment candidate.
2. Complete rights evidence per source and provider approval evidence; keep sources/providers/features/global AI disabled while incomplete.
3. Register sources, stage indexing, and run the correct executable evaluator for each source/feature/runtime identity.
4. Publish only generations with a server-accepted signed PASS. Rights effective/review dates are enforced at indexing, eval, publication, retrieval, recommendations, adaptive selection, and planning boundaries.
5. Run admin dogfood and limited pilot traffic until the online readiness panel passes. Only then proceed to package rollout.

Do not replace any missing item above with fixture data, self-asserted metrics, or a manual database flag.
