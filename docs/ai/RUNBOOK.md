# AI Operations Runbook

Current repository/deployment readiness is tracked in `RELEASE_STATUS.md`.

## Enablement

Apply migration only through the normal reviewed deployment process. Before rollout, run `npm run test:ai:release`; it checks the Drizzle history, TypeScript, targeted AI lint, the complete unit suite, the production build, and the AI HTTP security E2E suite. This command proves repository verification only and does not replace rights, provider, eval-corpus, or pilot evidence. Create a disabled provider referencing an `AI_PROVIDER_*` environment-variable name, never a secret value. Register sources as `unverified` and add approved rights evidence. Rights approval permits staging/indexing while `published=false`. A separate runner must produce a real >=200-case eval artifact and HMAC attestation using `AI_EVAL_ATTESTATION_SECRET`; manually entered metrics are rejected. Only an attested per-source pass permits publication/retrieval. Then load an active prompt version, enable feature/package flags, and finally the global switch.

The checked-in `tests/ai/fixtures` data is a contract/security harness, not the curated release corpus. It must not be used to attest a source. Run `npm run test:e2e:ai-security` to prove the guest/authenticated boundary, private no-store responses, and that an active exam is denied before request parsing with no answer or citation payload. This suite does not yet certify every cache/proxy or cross-user deployment surface. The chat route buffers and validates the complete structured answer and its citations, then emits the safe answer through the `start -> delta* -> done` NDJSON protocol. Partial transport chunks and client cancellation are regression-tested. Provider output itself remains buffered so the validated p95 time-to-first-token target must still pass in the pilot environment. Keep learner-facing AI disabled until the remaining deployment security checks and online latency gate pass.

## Pilot online gate

Start the 30-day period from **Admin > AI Operations > Kesiapan Pilot**, then explicitly add the real student accounts included in the pilot. Only usage and feedback produced after each student's enrollment and before removal are counted. Admin traffic, executable-evaluation traffic, and users outside the cohort are excluded. Remove a participant if access must stop; cancel a pilot that should not be used as release evidence. The server permits completion only when every readiness check passes, then stores an immutable completion snapshot containing the metrics, checks, thresholds, cohort size, and capture time. The latest completed snapshot remains visible in the same panel.

The admin AI page computes online readiness from prompt-free usage events and aggregate feedback inside that controlled window. It fails closed with no active pilot, an empty cohort, or until there are at least 100 finalized provider requests, 100 successful validated-TTFT samples, 100 successful completion samples, and 20 ratings. The gate then requires validated p95 TTFT <=2.5 seconds, p95 completion <=15 seconds, helpful feedback >=75%, bad-answer feedback <5%, and provider errors <2%. A missing metric never passes. `ttft_latency_ms` records when a complete answer first becomes safe to expose after schema and citation validation; it is intentionally not the provider's earlier unvalidated delta time.

## Incident response

For leakage, unauthorized retrieval, unsafe output, abnormal spend, or provider privacy concerns: set `AI_GLOBAL_ENABLED=false`; disable affected feature/source/provider; preserve prompt-free usage and audit events; do not copy raw user conversations into tickets; rotate provider credentials if exposure is suspected; run the relevant security/eval suite before reactivation.

## Retention

Call `POST /api/ai/retention` with `Authorization: Bearer $AI_WORKER_SECRET` at least daily. It deletes expired messages in batches and expired conversations with cascading citations. The route is idempotent. Usage events contain no prompt/response and may be retained separately.

## Index worker

Call `POST /api/ai/worker/index` with the worker secret. Jobs are leased with `FOR UPDATE SKIP LOCKED`. Missing adapters fail explicitly and can be retried; rights eligibility is rechecked when chunks are written. Empty normalized chunks are skipped.

## Release eval artifact

Store the curated executable corpus outside the repository. Each case defines the query, package ACL, reference terms, expected and forbidden citations, protected answer terms, refusal expectation, module, and JLPT level. Coverage validation prevents a policy-only corpus: a 200-case run requires substantial grounding plus insufficient-context, prompt-injection, cross-package, and protected-answer cases, with every JLPT level represented.

First, execute at least 200 cases against the selected eligible source and enabled production feature/provider/prompt configuration. Tutor runs real lexical retrieval. Ask AI runs the locked-question policy plus staged direct/lexical protected-context retrieval and requires explicit active-exam, unlocked-answer, cross-package, prompt-injection, and grounded explanation coverage. Generated practice runs the same prompt builder, output schema, validator, JLPT-level contract, 3,000-token budget, and derivative-only retrieval as production; its corpus additionally covers protected-answer isolation. Generated attempts remain stored outside the explicit official-evidence adapter allowlist; changes to that allowlist are regression-tested. The shared built-in suite also checks practice-lock, retry, outage, timeout, corrupt-schema, and deterministic-profile behavior.

```powershell
npm run ai:eval:run -- .\private\corpus.json <sourceId> <completedIndexJobId> <featureConfigId> .\private\executed-run.json
```

Tutor runs write `<run-output>.checkpoint.json` atomically after every case. Repeating
the exact command resumes only when source generation, source checksum, feature,
provider/model, prompt checksum, output budget, reasoning mode, and every completed
case hash still match. Preserve failed checkpoints for diagnosis, but never merge
executions from different runtime bindings. Provider timeouts/outages are recorded as
failed observations so the corpus continues; they must not be deleted from a genuine
deployment run.

The artifact is bound to the completed index-job generation, source checksum, effective feature config, provider/model, and active prompt checksum. An expert then reviews every emitted answer and records `caseId`, the exact `outputHash` from the run, grounded-correctness verdict, a 0–5 terminology rating, reviewer identity, and review timestamp in `expert-reviews.json`. A changed or missing output hash invalidates the review. Finally build the signed submission:

```powershell
$env:AI_EVAL_ATTESTATION_SECRET='<deployment secret>'
npm run ai:eval:build -- .\private\executed-run.json .\private\expert-reviews.json
```

The runner rejects fewer than 200 executions, inadequate category/level coverage, duplicate IDs/reviews, stale expert reviews, malformed ratings, failed built-in checks, and retrieval lists larger than five. Send its JSON output unchanged to `adminAi.runEval`. The server independently checks the HMAC, current source checksum, completed index generation, current feature/provider/model/prompt identity, corpus size, and release thresholds. It revalidates cross-package evidence against real active public chunks; generated practice must additionally prove derivative rights and protected-answer evidence against active protected chunks. For Ask AI it also revalidates at least 20 cross-question cases against real protected chunks from the same source/generation whose parent question differs from the locked question. Keep the corpus, executed artifact, and reviews for audit; never substitute the generated contract matrix in `tests/ai/fixtures`. The HMAC is an integrity control, not independent proof that an operator acted honestly; keep `AI_EVAL_ATTESTATION_SECRET` restricted to the trusted release worker and do not expose it to admin browsers or ordinary workstations.

## Rollback

Prefer flags over data deletion. Disabling global, feature, source, package, or provider access is immediate for new requests. Existing official progress and scores are independent of AI tables.
