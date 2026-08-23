# AI Provider Approval Questionnaire

Provider approval recorded for the initial pilot runtime below. Any endpoint, model,
or material policy change requires a new review before activation.

- Legal entity, service owner, escalation contact, status page, and SLA.
- Base URL, authentication, model identifiers, context/output limits, rate limits, and region.
- Streaming format, disconnect/abort behavior, timeout semantics, idempotency, and retry guidance.
- Structured-output guarantee and supported JSON/schema subset.
- Exact token-usage fields, whether cached/reasoning tokens exist, and behavior when usage is unavailable.
- Versioned input/output/cached pricing and currency; effective date and tax assumptions.
- Prompt/output retention period, training policy, abuse-monitoring access, subprocessors, data residency, deletion SLA, and DPA reference.
- Security controls, encryption, incident notification, audit evidence, and tenant isolation.
- Availability of zero-retention mode and contract precedence over dashboard defaults.

## Approved pilot runtime

- Provider/gateway: owner-operated 9Router gateway at `https://ai.bikinpage.com`.
- Model: `tokenrouter/deepseek/deepseek-v4-flash`.
- Secret reference: `AI_PROVIDER_INTERNAL_KEY`; the secret itself is not stored in the database or this document.
- Approver: `os`.
- Effective date: 2026-08-10.
- Review/expiry date: 2029-08-10. Re-approval is required after this date.
- Privacy, retention/training policy, operational SLA, and pricing status: reviewed and accepted by the owner for this three-year pilot window. No price card is recorded, so cost reporting remains unavailable.
- Authentication and API: bearer token; OpenAI-compatible `/v1/chat/completions`.
- Verified by a live contract probe on 2026-08-10: model discovery, non-stream completion, SSE streaming with `[DONE]`, `usage.prompt_tokens`, `usage.completion_tokens`, and instruction-constrained JSON output.
- `tokenrouter/deepseek/deepseek-v4-flash-0731`, `tokenrouter/MiniMax-M3`, and `tokenrouter/deepseek/deepseek-v4-pro` passed individual probes, but their interrupted evaluator checkpoints are diagnostic only. Child evaluator processes were later found to have survived monitor termination and overlapped, invalidating their outage counts as model-comparison or release evidence.
- After every lingering evaluator process tree was explicitly terminated, `tokenrouter/openai/gpt-5.6-luna` passed its probe. Following the final source-clarity corrections and prompt v13 localization hardening, one isolated 200-case v14 Tutor run achieved 100% recall@5, citation precision, grounded correctness, insufficient-context refusal, and structured validity, with zero critical leakage. Expert terminology/quality review and signed attestation are still required before publication.
- Tutor requests explicitly disable reasoning (`reasoning_effort=none`, `thinking.type=disabled`) and use the feature-configured output budget. Active prompt v9 uses one student-friendly explanation by default and adds examples only when explicitly requested. Its 200-case Theory run met all owner-approved objective gates: 95% grounded correctness, 97.5% structured-output validity, 100% recall@5/citation precision/refusal, and zero critical leakage. Earlier prompt v4 did not meet the amended grounded-correctness threshold; prompt v6 encountered repeated timeouts and a fail-closed circuit-breaker outage; prompt v8's source-only examples did not reliably satisfy structured output. This provider remains approved for evaluation only until the active runtime receives hash-bound expert review and a signed PASS attestation.
- Advertised model limits returned by the gateway model registry on 2026-08-10: 1,000,000-token context and 384,000-token maximum output. Application feature limits remain substantially lower.
- The gateway/model approval does not publish knowledge sources or enable the global AI kill switch. Those remain subject to indexing, signed executable evaluation, and rollout gates.

## Revalidation triggers

Re-run the provider contract probe and owner review when the gateway host, model ID,
authentication, model limits, data-handling policy, upstream routing, or commercial
terms change. Disable the provider if the 2029-08-10 review is not completed.
