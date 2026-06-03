import { readFile } from "node:fs/promises";

const [from = "2025-002", to = "2025-010"] = process.argv.slice(2);
const data = JSON.parse(await readFile("lib/kaigofukushi/imported-questions-kakomonn.json", "utf8"));

function originalExplanation(html = "") {
  const marker = '<details class="kaigo-id-original">';
  const start = html.indexOf(marker);
  if (start === -1) return html;
  const summaryEnd = html.indexOf("</summary>", start);
  const end = html.lastIndexOf("</details>");
  if (summaryEnd === -1 || end === -1) return html;
  return html.slice(summaryEnd + "</summary>".length, end).trim();
}

function stripHtml(html = "") {
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<rt>[\s\S]*?<\/rt>/gi, "")
    .replace(/<\/p>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]+/g, " ")
    .trim();
}

for (const question of data.filter((item) => item.id >= from && item.id <= to)) {
  console.log(`\n### ${question.id} correct ${question.correctChoiceId}`);
  console.log(stripHtml(originalExplanation(question.explanationHtml)));
}
