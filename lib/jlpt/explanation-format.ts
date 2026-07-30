import sanitizeHtml from "sanitize-html";

// Shared HTML allow-list for JLPT explanation content (base scraped/translated
// explanations, admin-edited overrides via Tiptap, and legacy listening-section
// transcripts with <ruby> furigana). Single source of truth so the tRPC routers
// and the admin save mutation sanitize identically.
export const EXPLANATION_ALLOWED_TAGS = [
  "p", "br", "span", "strong", "b", "em", "i", "u", "s", "mark",
  "ruby", "rt", "rp",
  "div", "ul", "ol", "li",
  "table", "thead", "tbody", "tr", "th", "td",
  "blockquote", "sub", "sup",
  "h2", "h3", "a",
];

export const EXPLANATION_ALLOWED_ATTRIBUTES: sanitizeHtml.IOptions["allowedAttributes"] = {
  "*": ["class", "style"],
  td: ["colspan", "rowspan"],
  th: ["colspan", "rowspan"],
  a: ["href", "target", "rel"],
};

// Source content (scraped nihonez questions) marks the target word/kanji with
// inline `text-decoration: underline` rather than a class, so the style
// attribute must survive sanitizing — but only this one property, to avoid
// opening up arbitrary CSS injection via `style`.
export const EXPLANATION_ALLOWED_STYLES: sanitizeHtml.IOptions["allowedStyles"] = {
  "*": {
    "text-decoration": [/^underline$/],
  },
};

export function sanitizeExplanationHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: EXPLANATION_ALLOWED_TAGS,
    allowedAttributes: EXPLANATION_ALLOWED_ATTRIBUTES,
    allowedStyles: EXPLANATION_ALLOWED_STYLES,
    allowedSchemes: ["http", "https", "mailto"],
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer", target: "_blank" }),
    },
  });
}

// A handful of real HTML tags is enough to tell "already HTML" content (e.g.
// listening-section transcripts scraped as <p><strong>...</ruby>...) apart from
// plain translated text that merely contains "**bold**" markdown-style markers.
export function isHtmlContent(content: string): boolean {
  return /<\/?(p|div|span|strong|b|em|i|u|ruby|rt|rp|ul|ol|li|table|thead|tbody|tr|th|td|blockquote|h[1-6]|a|br)\b[^>]*>/i.test(content);
}

type TiptapNode = {
  type?: string;
  text?: string;
  attrs?: Record<string, unknown>;
  marks?: Array<{ type?: string; attrs?: Record<string, unknown> }>;
  content?: TiptapNode[];
};

function renderTiptapNode(node: TiptapNode): string {
  const children = (node.content ?? []).map(renderTiptapNode).join("");
  if (node.type === "doc") return children;
  if (node.type === "paragraph") return `<p>${children || "<br />"}</p>`;
  if (node.type === "heading") return `<h${node.attrs?.level === 3 ? 3 : 2}>${children}</h${node.attrs?.level === 3 ? 3 : 2}>`;
  if (node.type === "bulletList") return `<ul>${children}</ul>`;
  if (node.type === "orderedList") return `<ol>${children}</ol>`;
  if (node.type === "listItem") return `<li>${children}</li>`;
  if (node.type === "blockquote") return `<blockquote>${children}</blockquote>`;
  if (node.type === "hardBreak") return "<br />";
  if (node.type !== "text") return children;

  let text = escapeHtml(node.text ?? "");
  for (const mark of node.marks ?? []) {
    if (mark.type === "bold") text = `<strong>${text}</strong>`;
    else if (mark.type === "italic") text = `<em>${text}</em>`;
    else if (mark.type === "underline") text = `<u>${text}</u>`;
    else if (mark.type === "strike") text = `<s>${text}</s>`;
    else if (mark.type === "link" && typeof mark.attrs?.href === "string") text = `<a href="${escapeHtml(mark.attrs.href)}">${text}</a>`;
  }
  return text;
}

export function tiptapJsonToHtml(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed.startsWith("{")) return null;
  try {
    const value = JSON.parse(trimmed) as TiptapNode;
    if (value.type !== "doc" || !Array.isArray(value.content)) return null;
    return sanitizeExplanationHtml(renderTiptapNode(value));
  } catch {
    return null;
  }
}

// Headings actually produced by the translation batches so far (see
// scripts/nihonez-translation-prompt.md for the canonical list going forward).
// Matching is case-insensitive; unmatched "**Something**" bold spans are left
// as inline bold emphasis rather than promoted to headings.
const KNOWN_HEADINGS = [
  "Jawaban yang Benar", "Jawaban yang benar",
  "Terjemahan Soal", "Terjemahan Kata", "Terjemahan Kalimat yang Benar",
  "Pembahasan",
  "Pilihan Lain", "Mengapa Pilihan Lain Salah",
  "Catatan Tata Bahasa/Kosakata", "Catatan Kosakata", "Catatan Penggunaan",
  "Tips Mengerjakan Soal",
  "Jawaban (Posisi ★)", "Urutan yang Benar", "Rincian per Bagian",
  "Kalimat Utuh", "Kalimat Lengkap", "Mengapa Urutan Ini Tepat",
  "Transkrip Audio (Jepang)", "Transkrip Audio (Bahasa Jepang)",
  "Terjemahan (Indonesia)", "Terjemahan (Bahasa Indonesia)", "Terjemahan Bahasa Indonesia",
];

const KNOWN_HEADING_PATTERN = new RegExp(
  `\\*\\*(${KNOWN_HEADINGS.map((h) => h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\*\\*`,
  "gi",
);

// A short (<=6 word) bold span sitting at the very start of the string, or
// right after a section break we've already inserted, is treated as an
// (unrecognized) heading too — this keeps the normalizer useful for headings
// the translation batches invent that aren't in KNOWN_HEADINGS yet, while still
// leaving inline bold like "**Yamada's**" or "**の**" alone.
const GENERIC_HEADING_PATTERN = /(^|\n{2,})\*\*([^*\n]{1,40})\*\*(?=\s)/g;

function isTitleLike(text: string): boolean {
  const words = text.trim().split(/\s+/);
  if (words.length === 0 || words.length > 6) return false;
  // Reject spans that are clearly inline vocabulary/answer callouts rather
  // than section headings: pure Japanese, or ending mid-sentence punctuation.
  if (/[。、」]/.test(text)) return false;
  return true;
}

/**
 * Turns the run-on "**Heading** sentence **Heading** sentence ..." plain text
 * produced by earlier translation batches into clean, well-formed Markdown:
 * blank-line-separated sections with `## Heading` headings, and one JLPT
 * option per line inside list-like sections (Pilihan Lain / Mengapa Pilihan
 * Lain Salah / etc.).
 *
 * Idempotent: text that's already well-formatted (has `##` headings or
 * multiple blank lines) is returned close to as-is.
 */
export function normalizeExplanationMarkdown(raw: string): string {
  if (!raw || !raw.trim()) return "";

  let text = raw.replace(/\r\n/g, "\n").trim();

  // Already-normalized content (from an updated translation prompt, or a
  // previous run of this function) — just tidy excess blank lines.
  if (/^#{2,3}\s/m.test(text)) {
    return collapseBlankLines(text);
  }

  // Pass 1: promote known section headings to `##`, each on its own line
  // with a blank line before and after.
  text = text.replace(KNOWN_HEADING_PATTERN, (_match, heading: string) => `\n\n## ${heading}\n\n`);

  // Pass 2: promote other short bold spans in heading position.
  text = text.replace(GENERIC_HEADING_PATTERN, (_match, before: string, heading: string) => {
    if (!isTitleLike(heading)) return _match;
    return `${before === "" ? "" : "\n\n"}\n\n## ${heading}\n\n`;
  });

  // Pass 3: break "1. xxx 2. xxx 3. xxx" option runs onto their own lines.
  // Only triggers on option-like numbering (1-9) followed by a space, and
  // only once a digit follows something other than another digit/decimal
  // point, so it doesn't mangle "2,000円" or JLPT level numbers.
  text = text.replace(/(?<!\d)\s(\d[.、]\s)/g, "\n$1");

  return collapseBlankLines(text);
}

function collapseBlankLines(text: string): string {
  return text
    .split("\n")
    .map((line) => line.trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// ─── Minimal Markdown → HTML bridge (for seeding the Tiptap editor / admin
// migration with real heading, paragraph, bold, and list nodes instead of
// dumping raw markdown text into the editor). Deliberately only handles the
// constructs normalizeExplanationMarkdown() produces — it is not a general
// Markdown parser.

export function explanationMarkdownToHtml(markdown: string): string {
  const normalized = normalizeExplanationMarkdown(markdown);
  if (!normalized) return "";

  const blocks = normalized.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const html: string[] = [];

  for (const block of blocks) {
    if (/^##\s+/.test(block)) {
      html.push(`<h2>${inline(block.replace(/^##\s+/, ""))}</h2>`);
      continue;
    }
    if (/^###\s+/.test(block)) {
      html.push(`<h3>${inline(block.replace(/^###\s+/, ""))}</h3>`);
      continue;
    }
    if (/^>\s?/.test(block)) {
      const quoted = block.split("\n").map((l) => l.replace(/^>\s?/, "")).join("<br />");
      html.push(`<blockquote><p>${inline(quoted)}</p></blockquote>`);
      continue;
    }
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length > 0 && lines.every((l) => /^\d[.、]\s/.test(l))) {
      const items = lines.map((l) => `<li>${inline(l.replace(/^\d[.、]\s/, ""))}</li>`).join("");
      html.push(`<ol>${items}</ol>`);
      continue;
    }
    if (lines.length > 0 && lines.every((l) => /^[-*]\s/.test(l))) {
      const items = lines.map((l) => `<li>${inline(l.replace(/^[-*]\s/, ""))}</li>`).join("");
      html.push(`<ul>${items}</ul>`);
      continue;
    }
    html.push(`<p>${block.split("\n").map(inline).join("<br />")}</p>`);
  }

  return html.join("");
}

function inline(text: string): string {
  return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Produces the HTML string an admin's rich-text editor (or the participant
 * renderer's sanitized-HTML branch) should start from, regardless of whether
 * the stored value is already HTML or still plain translated text.
 */
export function toEditableHtml(raw: string | null | undefined): string {
  if (!raw || !raw.trim()) return "";
  const tiptapHtml = tiptapJsonToHtml(raw);
  if (tiptapHtml !== null) return tiptapHtml;
  if (isHtmlContent(raw)) return sanitizeExplanationHtml(raw);
  return sanitizeExplanationHtml(explanationMarkdownToHtml(raw));
}

/**
 * Validates admin-authored explanation HTML before it's saved. Returns a
 * human-readable error message, or null if the content is acceptable.
 */
export function validateExplanationContent(html: string): string | null {
  const trimmed = html.trim();
  if (!trimmed) return "Pembahasan belum diisi.";

  if (/<script|<iframe|on\w+\s*=|javascript:/i.test(html)) {
    return "Pembahasan mengandung konten yang tidak diizinkan (script/iframe/event handler).";
  }

  const plainText = trimmed
    .replace(/<h[23][^>]*>.*?<\/h[23]>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!plainText) {
    return "Pembahasan harus memiliki minimal satu paragraf penjelasan, bukan hanya heading.";
  }
  if (plainText.length < 10) {
    return "Pembahasan terlalu pendek. Tambahkan penjelasan yang lebih lengkap.";
  }
  return null;
}

export const EXPLANATION_TEMPLATE_HTML = [
  "<h2>Jawaban yang Benar</h2>",
  "<p>Tuliskan jawaban yang benar dan alasannya.</p>",
  "<h2>Terjemahan Soal</h2>",
  "<p>Tuliskan terjemahan kalimat atau pertanyaan.</p>",
  "<h2>Pembahasan</h2>",
  "<p>Jelaskan pola, kosakata, kanji, atau tata bahasa yang diuji.</p>",
  "<h2>Pilihan Lain</h2>",
  "<ol><li>Jelaskan alasan pilihan pertama salah.</li><li>Jelaskan alasan pilihan kedua salah.</li><li>Jelaskan alasan pilihan ketiga salah.</li></ol>",
].join("");

export const LISTENING_EXPLANATION_TEMPLATE_HTML = [
  "<h2>Jawaban Benar</h2>",
  "<p>Tuliskan huruf dan pilihan jawaban yang benar.</p>",
  "<h2>Transkrip Audio</h2>",
  "<p><strong>ナレーター：</strong>Tuliskan pertanyaan.</p>",
  "<p><strong>男：</strong>Tuliskan ucapan pembicara pria.</p>",
  "<p><strong>女：</strong>Tuliskan ucapan pembicara wanita.</p>",
  "<h2>Terjemahan Indonesia</h2>",
  "<p><strong>Narator:</strong> Tuliskan terjemahan pertanyaan.</p>",
  "<p><strong>Pria:</strong> Tuliskan terjemahan pembicara pria.</p>",
  "<p><strong>Wanita:</strong> Tuliskan terjemahan pembicara wanita.</p>",
  "<h2>Pembahasan Jawaban</h2>",
  "<p>Jelaskan petunjuk dalam percakapan yang membuktikan jawaban benar.</p>",
  "<h2>Kosakata/Poin Penting</h2>",
  "<ul><li>Tambahkan kosakata atau penanda wacana yang relevan.</li></ul>",
].join("");
