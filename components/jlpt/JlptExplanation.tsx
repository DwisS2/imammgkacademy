import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { parseListeningExplanation, type ListeningExplanationSection } from "@/lib/jlpt/listening-explanation";
import { isHtmlContent, normalizeExplanationMarkdown, sanitizeExplanationHtml, tiptapJsonToHtml } from "@/lib/jlpt/explanation-format";

/**
 * Renders a JLPT question's pembahasan (explanation) with real structure —
 * headings, paragraphs, lists, quotes — instead of a raw wall of text.
 *
 * Content in the DB comes in two shapes:
 *  - plain translated text with "**Heading**" markdown-style markers and no
 *    real line breaks (base scraped/translated explanations)
 *  - actual sanitized HTML, e.g. listening-section transcripts with <ruby>
 *    furigana, or admin-authored content from the Tiptap editor
 * Both branches are used by both the participant exam page and the admin
 * preview tab, so the two audiences always see the same rendering.
 */
export function JlptExplanation({ content, className }: { content: string | null | undefined; className?: string }) {
  if (!content || !content.trim()) return null;

  const listening = parseListeningExplanation(content);
  if (listening) return <ListeningExplanation sections={listening.sections} className={className} />;

  const tiptapHtml = tiptapJsonToHtml(content);
  if (tiptapHtml !== null) {
    return <div className={`jlpt-rich-text ${className ?? ""}`} dangerouslySetInnerHTML={{ __html: tiptapHtml }} />;
  }

  if (isHtmlContent(content)) {
    const html = sanitizeExplanationHtml(content);
    return <div className={`jlpt-rich-text ${className ?? ""}`} dangerouslySetInnerHTML={{ __html: html }} />;
  }

  const markdown = normalizeExplanationMarkdown(content);
  return (
    <div className={`jlpt-rich-text ${className ?? ""}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h3 className="mb-3 mt-6 text-base font-black text-slate-950 first:mt-0">{children}</h3>,
          h2: ({ children }) => <h3 className="mb-3 mt-6 text-base font-black text-slate-950 first:mt-0">{children}</h3>,
          h3: ({ children }) => <h4 className="mb-2 mt-5 font-black text-slate-950 first:mt-0">{children}</h4>,
          p: ({ children }) => <p className="mb-3 whitespace-pre-line text-sm font-semibold leading-7 text-slate-700 last:mb-0">{children}</p>,
          ol: ({ children }) => <ol className="mb-4 ml-5 list-decimal space-y-2 text-sm font-semibold text-slate-700">{children}</ol>,
          ul: ({ children }) => <ul className="mb-4 ml-5 list-disc space-y-2 text-sm font-semibold text-slate-700">{children}</ul>,
          li: ({ children }) => <li className="pl-1 leading-7">{children}</li>,
          strong: ({ children }) => <strong className="font-black text-slate-950">{children}</strong>,
          em: ({ children }) => <em className="italic text-slate-700">{children}</em>,
          blockquote: ({ children }) => (
            <blockquote className="my-4 rounded-r-lg border-l-4 border-[#F97316] bg-white px-4 py-3 text-sm font-semibold text-slate-700">
              {children}
            </blockquote>
          ),
          a: ({ children, href }) => (
            <a href={href} target="_blank" rel="noopener noreferrer" className="font-bold text-[#F97316] underline">
              {children}
            </a>
          ),
          hr: () => <hr className="my-5 border-orange-200" />,
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}

function ListeningExplanation({ sections, className }: { sections: ListeningExplanationSection[]; className?: string }) {
  return (
    <div className={`jlpt-listening-explanation ${className ?? ""}`}>
      {sections.map((section, index) => {
        const key = `${section.kind}-${index}`;
        if (section.kind === "answer") {
          return (
            <section key={key} aria-label="Jawaban benar" className="jlpt-listening-answer">
              <p className="jlpt-listening-label">Jawaban Benar</p>
              <div className="jlpt-listening-body" dangerouslySetInnerHTML={{ __html: section.html }} />
            </section>
          );
        }
        if (section.kind === "transcript" || section.kind === "translation") {
          return (
            <details key={key} className="jlpt-listening-accordion">
              <summary>{section.kind === "transcript" ? "Transkrip Audio" : "Terjemahan Indonesia"}</summary>
              <div className="jlpt-listening-body" lang={section.kind === "transcript" ? "ja" : "id"} dangerouslySetInnerHTML={{ __html: section.html }} />
            </details>
          );
        }
        return (
          <section key={key} className="jlpt-listening-section" aria-labelledby={`${key}-title`}>
            <h3 id={`${key}-title`}>{section.kind === "rationale" ? "Pembahasan Jawaban" : "Kosakata / Poin Penting"}</h3>
            <div className="jlpt-listening-body" dangerouslySetInnerHTML={{ __html: section.html }} />
          </section>
        );
      })}
    </div>
  );
}
