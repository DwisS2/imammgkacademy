# AI Release Status

Last reviewed: 2026-08-13. Repository implementation is complete for the approved MVP architecture. Tutor is enabled for a controlled pilot; every other model-backed feature remains fail-closed until its own executable evaluation passes.

## Repository verification

`npm run test:ai:release` passes and currently covers:

- Drizzle migration-history validation.
- TypeScript and targeted AI lint.
- The complete unit suite (199 passing tests at this checkpoint), including retention, rights lifecycle/windows, evaluator, citation, expiry-aware entitlement/quota, database-refreshed authorization, atomic chat/generated-exercise persistence, operations-script compatibility, and official-score isolation contracts.
- Next.js production build.
- Three Chromium security E2E cases for guest denial, active-exam denial before parsing/retrieval, and authenticated request validation.

This proves the checked-in implementation only. It is not evidence that a deployed provider, source, index generation, or pilot meets the release gates.

## Operational evidence and remaining gate

The current database has applied all 45 migrations through `0044_free_thunderbolt_ross`. Eight knowledge sources are registered and covered by owner attestation `OWNER-ATTESTATION-2026-08-10-OS`; all eight are rights-verified and index-eligible. Theory is the only published source. Embedding remains outside the attested operations.

1. The owner-approved 9Router gateway remains the enabled default provider. The Tutor feature overrides its model with `tokenrouter/openai/gpt-5.6-luna`, which passed a live structured-JSON and verified-usage contract probe on 2026-08-11. The Tutor feature and database global switch are enabled; Ask AI, generated practice, and the other model-backed features remain disabled.
2. Theory source `d7b9a3fd-73df-493d-8199-6638bb501896` was corrected after quality review so that `は` is taught as a topic marker rather than a direct equivalent of “adalah”, volitional/non-volitional verbs are no longer conflated with transitive/intransitive verbs, and `です` is introduced as a polite copula rather than a mandatory literal translation of “adalah”. The source checksum is `ecd93fdc6290a401dfd98657acead2314cbe1dbd48574c783e2b830c0edc6cb7`; completed index generation `8c209992-cf3b-4b28-ad2c-c71f10ce65a6` contains 9,883 active chunks. Tutor uses a fixed evaluated 1,536-token response budget while daily quotas remain separate at 100k input/20k output. The isolated 200-case v15 Luna artifact achieved 100% recall@5, grounded correctness, insufficient-context refusal, and structured validity, 99.09% citation precision, terminology rating 5/5, zero critical leakage, and no screened English-label or `<think>` exposure. Owner/reviewer `os` approved all 200 hash-bound reviews on 12 August 2026. The server accepted the signed PASS on 12 August 2026, after which Theory was published and Tutor plus the global switch were enabled. An authenticated production-path smoke on 13 August 2026 passed the Admin AI live-state display, grounded Tutor streaming with a valid Theory citation, unsupported-context refusal, and disabled Ask-AI behavior.
3. The rolling 30-day online gate still needs real pilot samples: at least 100 finalized provider requests, 100 validated-TTFT samples, 100 completion samples, and 20 ratings, followed by every configured latency, helpfulness, bad-answer, and provider-error threshold.

## Authorized next sequence

1. Keep the approved provider runtime pinned to its recorded host/model and revalidate it on any material change or by 2029-08-10.
2. From the Admin AI online-readiness panel, start one 30-day controlled pilot and enroll only the real students selected for it. Monitor the cohort-specific sample and quality thresholds; admin, eval, and non-cohort traffic is excluded.
3. Publish only generations with a server-accepted signed PASS. Rights effective/review dates are enforced at indexing, eval, publication, retrieval, recommendations, adaptive selection, and planning boundaries.
4. Do not enable Ask AI, generated practice, or another model-backed feature using the Tutor PASS; each flow requires its own executable corpus, review, and accepted attestation. Proceed to package rollout only after the online gate passes.

Do not replace any missing item above with fixture data, self-asserted metrics, or a manual database flag.
