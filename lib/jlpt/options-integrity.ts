import { parseDocument } from "htmlparser2";
import { textContent } from "domutils";

export const OPTION_INTEGRITY_STATUSES = [
  "MATCH",
  "ORDER_MISMATCH",
  "TEXT_MISMATCH",
  "MISSING_OPTIONS_HTML",
  "INVALID_HTML",
  "UNPARSABLE",
  "CORRECT_ANSWER_MISSING",
] as const;

export type OptionIntegrityStatus = (typeof OPTION_INTEGRITY_STATUSES)[number];

export type OptionIntegrityResult = {
  status: OptionIntegrityStatus;
  normalizedOptions: string[];
  normalizedOptionsHtml: string[];
  reasons: string[];
};

function inspectHtml(value: string) {
  const document = parseDocument(value, { decodeEntities: true });
  const unsafe: string[] = [];

  const visit = (node: {
    type?: string;
    name?: string;
    attribs?: Record<string, string>;
    children?: unknown[];
  }) => {
    const name = node.name?.toLowerCase();
    if (["script", "style", "iframe", "object", "embed"].includes(name ?? "")) {
      unsafe.push(`<${name}>`);
    }
    for (const [attribute, attributeValue] of Object.entries(node.attribs ?? {})) {
      if (/^on/i.test(attribute)) unsafe.push(attribute);
      if (/^(?:href|src|action|formaction)$/i.test(attribute) && /^\s*javascript:/i.test(attributeValue)) {
        unsafe.push(`${attribute}=javascript:`);
      }
    }
    for (const child of node.children ?? []) visit(child as Parameters<typeof visit>[0]);
  };

  visit(document);
  return {
    text: textContent(document).replace(/\s+/gu, " ").trim(),
    unsafe,
  };
}

function normalizeArray(value: unknown, html: boolean) {
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) return null;
  return value.map((item) => html ? inspectHtml(item) : { text: item.replace(/\s+/gu, " ").trim(), unsafe: [] });
}

function same(left: string[], right: string[]) {
  return left.length === right.length && left.every((item, index) => item === right[index]);
}

function sameMultiset(left: string[], right: string[]) {
  return left.length === right.length
    && [...left].sort((a, b) => a.localeCompare(b)).every((item, index) => item === [...right].sort((a, b) => a.localeCompare(b))[index]);
}

export function classifyOptionsIntegrity(
  options: unknown,
  optionsHtml: unknown,
  correctAnswer: unknown,
): OptionIntegrityResult {
  const plain = normalizeArray(options, false);
  const html = normalizeArray(optionsHtml, true);
  const normalizedOptions = plain?.map((item) => item.text) ?? [];
  const normalizedOptionsHtml = html?.map((item) => item.text) ?? [];
  const answerIndex = typeof correctAnswer === "string" ? "ABCDEFGHIJKLMNOPQRSTUVWXYZ".indexOf(correctAnswer) : -1;

  if (!plain || plain.length < 2 || answerIndex < 0 || answerIndex >= plain.length) {
    return { status: "CORRECT_ANSWER_MISSING", normalizedOptions, normalizedOptionsHtml, reasons: ["answer key is absent or outside the plain option labels"] };
  }
  if (optionsHtml == null || (Array.isArray(optionsHtml) && optionsHtml.length === 0)) {
    return { status: "MISSING_OPTIONS_HTML", normalizedOptions, normalizedOptionsHtml, reasons: ["options_html is absent or empty"] };
  }
  if (!html) {
    return { status: "UNPARSABLE", normalizedOptions, normalizedOptionsHtml, reasons: ["options_html must be an array of strings"] };
  }
  const unsafe = html.flatMap((item, index) => item.unsafe.map((reason) => `${String.fromCharCode(65 + index)}:${reason}`));
  if (unsafe.length > 0) {
    return { status: "INVALID_HTML", normalizedOptions, normalizedOptionsHtml, reasons: unsafe };
  }
  if (same(normalizedOptions, normalizedOptionsHtml)) {
    return { status: "MATCH", normalizedOptions, normalizedOptionsHtml, reasons: [] };
  }
  if (sameMultiset(normalizedOptions, normalizedOptionsHtml)) {
    return { status: "ORDER_MISMATCH", normalizedOptions, normalizedOptionsHtml, reasons: ["normalized option text matches but label order differs"] };
  }
  return {
    status: "TEXT_MISMATCH",
    normalizedOptions,
    normalizedOptionsHtml,
    reasons: [normalizedOptions.length === normalizedOptionsHtml.length ? "normalized text differs" : "option counts differ"],
  };
}
