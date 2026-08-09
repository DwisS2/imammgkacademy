const defaultProviderHosts = ["ai.bikinpage.com"];

export function assertSafeProviderConfig(input: { baseUrl: string; secretEnvKey: string }) {
  if (!/^AI_PROVIDER_[A-Z0-9_]+$/.test(input.secretEnvKey)) throw new Error("AI_PROVIDER_SECRET_REFERENCE_INVALID");
  const url = new URL(input.baseUrl);
  const allowlist = (process.env.AI_ALLOWED_PROVIDER_HOSTS?.split(",") ?? defaultProviderHosts).map((host) => host.trim().toLowerCase()).filter(Boolean);
  if (url.protocol !== "https:" || !allowlist.includes(url.hostname.toLowerCase()) || url.username || url.password) throw new Error("AI_PROVIDER_DESTINATION_NOT_ALLOWED");
  return { baseUrl: url.origin + url.pathname.replace(/\/$/, ""), secretEnvKey: input.secretEnvKey };
}

export function assertProviderReadyForActivation(capabilities: Record<string, unknown>) {
  const requiredTrue = ["privacyApproved", "retentionPolicyRecorded", "trainingPolicyRecorded", "slaRecorded", "pricingStatusRecorded", "streaming", "structuredOutput", "usage"];
  if (requiredTrue.some((key) => capabilities[key] !== true) || typeof capabilities.contextLimit !== "number" || capabilities.contextLimit <= 0) {
    throw new Error("AI_PROVIDER_GOVERNANCE_INCOMPLETE");
  }
}
