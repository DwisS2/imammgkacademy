# AI Provider Approval Questionnaire

Provider configuration remains disabled until an owner records answers and approval.

- Legal entity, service owner, escalation contact, status page, and SLA.
- Base URL, authentication, model identifiers, context/output limits, rate limits, and region.
- Streaming format, disconnect/abort behavior, timeout semantics, idempotency, and retry guidance.
- Structured-output guarantee and supported JSON/schema subset.
- Exact token-usage fields, whether cached/reasoning tokens exist, and behavior when usage is unavailable.
- Versioned input/output/cached pricing and currency; effective date and tax assumptions.
- Prompt/output retention period, training policy, abuse-monitoring access, subprocessors, data residency, deletion SLA, and DPA reference.
- Security controls, encryption, incident notification, audit evidence, and tenant isolation.
- Availability of zero-retention mode and contract precedence over dashboard defaults.

Pilot facts currently known: OpenAI-compatible `/v1/chat/completions`, bearer token, `messages`, `temperature`, `max_tokens`, and `choices[].message.content`. Streaming, schema constraints, usage, price, retention, training, SLA, and limits remain unverified.
