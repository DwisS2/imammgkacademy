import sanitizeHtml from "sanitize-html";
import { sanitizeExplanationHtml, toEditableHtml } from "./explanation-format";

export type ListeningSectionKind = "answer" | "transcript" | "translation" | "rationale" | "vocabulary";

export type ListeningExplanationSection = {
  kind: ListeningSectionKind;
  title: string;
  html: string;
};

export type ParsedListeningExplanation = {
  sections: ListeningExplanationSection[];
};

const SECTION_HEADING = /<h2\b[^>]*>([\s\S]*?)<\/h2>|<p\b[^>]*>\s*<strong\b[^>]*>([\s\S]*?)<\/strong>\s*<\/p>/gi;

function plainText(html: string): string {
  return sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/\s+/g, " ")
    .trim();
}

function sectionKind(title: string): ListeningSectionKind | null {
  const normalized = title.toLowerCase().replace(/[()/:]/g, " ").replace(/\s+/g, " ").trim();
  if (/^jawaban (yang )?benar$|^correct answer$/.test(normalized)) return "answer";
  if (/^transkrip audio(?: jepang| bahasa jepang)?$|^audio transcript$|^listening script$/.test(normalized)) return "transcript";
  if (/^terjemahan(?: bahasa)? indonesia$|^translation indonesian$/.test(normalized)) return "translation";
  if (/^pembahasan(?: jawaban)?$|^alasan jawaban$/.test(normalized)) return "rationale";
  if (/^kosakata(?: poin penting)?$|^kosakata poin penting$|^poin penting$/.test(normalized)) return "vocabulary";
  return null;
}

export function parseListeningExplanation(content: string | null | undefined): ParsedListeningExplanation | null {
  if (!content?.trim()) return null;

  const html = toEditableHtml(content);
  const headings = [...html.matchAll(SECTION_HEADING)]
    .map((match) => ({
      index: match.index ?? 0,
      end: (match.index ?? 0) + match[0].length,
      title: plainText(match[1] ?? match[2] ?? ""),
    }))
    .map((heading) => ({ ...heading, kind: sectionKind(heading.title) }))
    .filter((heading): heading is typeof heading & { kind: ListeningSectionKind } => Boolean(heading.kind));

  const hasTranscript = headings.some((heading) => heading.kind === "transcript");
  const hasTranslation = headings.some((heading) => heading.kind === "translation");
  if (!hasTranscript || !hasTranslation) return null;

  const sections = headings.map((heading, index) => ({
    kind: heading.kind,
    title: heading.title,
    html: sanitizeExplanationHtml(html.slice(heading.end, headings[index + 1]?.index ?? html.length)),
  }));

  return { sections };
}
