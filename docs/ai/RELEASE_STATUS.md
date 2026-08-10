# AI Release Status

Last reviewed: 2026-08-10. Repository implementation is complete for the approved MVP architecture, but runtime rollout is **blocked** and must remain fail-closed.

## Repository verification

`npm run test:ai:release` passes and currently covers:

- Drizzle migration-history validation.
- TypeScript and targeted AI lint.
- The complete unit suite (193 passing tests at this checkpoint), including retention, rights lifecycle/windows, evaluator, citation, expiry-aware entitlement/quota, database-refreshed authorization, atomic chat/generated-exercise persistence, operations-script compatibility, and official-score isolation contracts.
- Next.js production build.
- Three Chromium security E2E cases for guest denial, active-exam denial before parsing/retrieval, and authenticated request validation.

This proves the checked-in implementation only. It is not evidence that a deployed provider, source, index generation, or pilot meets the release gates.

## Blocking operational evidence

The current database has applied all 43 migrations through `0042_rapid_terror`. Eight knowledge sources are registered and covered by owner attestation `OWNER-ATTESTATION-2026-08-10-OS`; all eight are rights-verified and index-eligible, while zero are published. Embedding remains outside the attested operations.

1. The owner-approved 9Router runtime (`tokenrouter/deepseek/deepseek-v4-flash`) passed its live API contract probe and is recorded as the default provider. It may be enabled at provider level, while feature configs and the global AI kill switch remain disabled.
2. No source has a completed index generation or signed >=200-case executable release eval yet. Video still lacks transcripts and most Kokushi PDFs still lack extractable files.
3. The rolling 30-day online gate still needs real pilot samples: at least 100 finalized provider requests, 100 validated-TTFT samples, 100 completion samples, and 20 ratings, followed by every configured latency, helpfulness, bad-answer, and provider-error threshold.

## Authorized next sequence

1. Keep the approved provider runtime pinned to its recorded host/model and revalidate it on any material change or by 2029-08-10.
2. Stage indexing for sources with complete underlying data and run the correct executable evaluator for each source/feature/runtime identity.
3. Publish only generations with a server-accepted signed PASS. Rights effective/review dates are enforced at indexing, eval, publication, retrieval, recommendations, adaptive selection, and planning boundaries.
4. Run admin dogfood and limited pilot traffic until the online readiness panel passes. Only then proceed to package rollout.

Do not replace any missing item above with fixture data, self-asserted metrics, or a manual database flag.
