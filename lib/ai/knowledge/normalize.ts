import sanitizeHtml from "sanitize-html";

function flatten(value: unknown): string[] {
  if (value == null) return [];
  if (typeof value === "string") {
    const trimmed = value.trim();
    if ((trimmed.startsWith("{") || trimmed.startsWith("["))) {
      try { return flatten(JSON.parse(trimmed)); } catch { /* preserve as text */ }
    }
    return [trimmed];
  }
  if (typeof value === "number" || typeof value === "boolean") return [String(value)];
  if (Array.isArray(value)) return value.flatMap(flatten);
  if (typeof value === "object") return Object.values(value).flatMap(flatten);
  return [];
}

export function normalizeKnowledgeText(value: unknown): string {
  const withoutDangerousBlocks = flatten(value).join("\n").replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ");
  return sanitizeHtml(withoutDangerousBlocks, { allowedTags: [], allowedAttributes: {} })
    .replace(/\s+/g, " ")
    .trim();
}

export function sourceCanBeIndexed(source: { rightsStatus: string; indexEligible: boolean; published: boolean }): boolean {
  return source.rightsStatus === "verified" && source.indexEligible;
}
