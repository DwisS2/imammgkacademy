# AI Operations Runbook

## Enablement

Apply migration only through the normal reviewed deployment process. Create a disabled provider referencing an `AI_PROVIDER_*` environment-variable name, never a secret value. Register sources as `unverified` and add approved rights evidence. Rights approval permits staging/indexing while `published=false`. A separate runner must produce a real >=200-case eval artifact and HMAC attestation using `AI_EVAL_ATTESTATION_SECRET`; manually entered metrics are rejected. Only an attested per-source pass permits publication/retrieval. Then load an active prompt version, enable feature/package flags, and finally the global switch.

The checked-in `tests/ai/fixtures` data is a contract/security harness, not the curated release corpus. It must not be used to attest a source. The current chat route buffers and validates the complete structured answer before returning it; therefore provider streaming and the p95 time-to-first-token target are **not yet certified**. Keep learner-facing AI disabled until a safe incremental event protocol and the latency gate pass in the deployment environment.

## Incident response

For leakage, unauthorized retrieval, unsafe output, abnormal spend, or provider privacy concerns: set `AI_GLOBAL_ENABLED=false`; disable affected feature/source/provider; preserve prompt-free usage and audit events; do not copy raw user conversations into tickets; rotate provider credentials if exposure is suspected; run the relevant security/eval suite before reactivation.

## Retention

Call `POST /api/ai/retention` with `Authorization: Bearer $AI_WORKER_SECRET` at least daily. It deletes expired messages in batches and expired conversations with cascading citations. The route is idempotent. Usage events contain no prompt/response and may be retained separately.

## Index worker

Call `POST /api/ai/worker/index` with the worker secret. Jobs are leased with `FOR UPDATE SKIP LOCKED`. Missing adapters fail explicitly and can be retried; rights eligibility is rechecked when chunks are written. Empty normalized chunks are skipped.

## Release eval artifact

Store the curated observation array outside the repository. Every observation must contain expected and retrieved citation IDs, emitted citations, grounded-correctness review, refusal expectation/result, structured-output validity, expert terminology rating, and critical-leakage result. Build the signed submission with:

```powershell
$env:AI_EVAL_ATTESTATION_SECRET='<deployment secret>'
npm run ai:eval:build -- .\private\observations.json <sourceId> <completedIndexJobId> <sourceChecksum>
```

The runner rejects fewer than 200 observations, duplicate IDs, malformed ratings, and retrieval lists larger than five. Send its JSON output unchanged to `adminAi.runEval`. The server independently checks the HMAC, current source checksum, completed index generation, corpus size, and release thresholds. Keep the raw artifact for audit; never substitute the generated contract matrix in `tests/ai/fixtures`.

## Rollback

Prefer flags over data deletion. Disabling global, feature, source, package, or provider access is immediate for new requests. Existing official progress and scores are independent of AI tables.
