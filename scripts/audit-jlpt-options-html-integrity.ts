import fs from "node:fs";
import path from "node:path";
import { loadEnvConfig } from "@next/env";
import postgres from "postgres";
import {
  classifyOptionsIntegrity,
  OPTION_INTEGRITY_STATUSES,
  type OptionIntegrityStatus,
} from "../lib/jlpt/options-integrity";

loadEnvConfig(process.cwd());
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");

const outputArg = process.argv.find((argument) => argument.startsWith("--output="));
const outputBase = path.resolve(outputArg?.slice("--output=".length) ?? "scripts/output/jlpt-options-html-audit-2026-07-20");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

type Row = {
  id: string;
  test_name: string;
  test_url: string;
  level: string;
  subsection_order: number | null;
  question_number: number;
  options: unknown;
  options_html: unknown;
  correct_answer: unknown;
};

function counts(rows: Array<{ status: OptionIntegrityStatus }>) {
  return Object.fromEntries(OPTION_INTEGRITY_STATUSES.map((status) => [status, rows.filter((row) => row.status === status).length]));
}

function escapeCell(value: unknown) {
  return String(value ?? "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

async function main() {
try {
  const rows = await sql<Row[]>`
    select q.id, q.test_name, q.test_url, q.level, q.subsection_order, q.question_number,
      coalesce(o.options, q.options) as options,
      coalesce(o.options_html, q.options_html) as options_html,
      coalesce(o.correct_answer, q.correct_answer) as correct_answer
    from nihonez_questions q
    left join jlpt_mock_exam_question_overrides o on o.question_id=q.id
    where lower(q.section_name)='listening'
    order by q.level, q.test_name, q.order_index, q.id
  `;

  const audited = rows.map((row) => ({ ...row, ...classifyOptionsIntegrity(row.options, row.options_html, row.correct_answer) }));
  const packageNames = [...new Set(audited.map((row) => row.test_name))];
  const packages = packageNames.map((testName) => {
    const packageRows = audited.filter((row) => row.test_name === testName);
    return { test_name: testName, test_url: packageRows[0].test_url, level: packageRows[0].level, total: packageRows.length, counts: counts(packageRows) };
  });
  const levels = [...new Set(audited.map((row) => row.level))].sort().map((level) => {
    const levelRows = audited.filter((row) => row.level === level);
    return { level, total: levelRows.length, counts: counts(levelRows) };
  });
  const anomalies = audited.filter((row) => row.status !== "MATCH");
  const payload = {
    generated_at: new Date().toISOString(),
    scope: "All source questions where section_name is Listening, using runtime-effective overrides",
    read_only: true,
    contract: {
      labels: "Array indexes map to A, B, C, ...; options and options_html must have equal normalized text at each index.",
      normalization: "htmlparser2 entity decoding, DOM text extraction, whitespace collapse, trim",
      source_of_truth: "Runtime-effective options/options_html/correct_answer after question overrides",
      classification_priority: OPTION_INTEGRITY_STATUSES.slice(6).concat(OPTION_INTEGRITY_STATUSES.slice(3, 6), OPTION_INTEGRITY_STATUSES.slice(1, 3), OPTION_INTEGRITY_STATUSES.slice(0, 1)),
    },
    total: audited.length,
    counts: counts(audited),
    levels,
    packages,
    anomalies,
  };

  fs.mkdirSync(path.dirname(outputBase), { recursive: true });
  fs.writeFileSync(`${outputBase}.json`, `${JSON.stringify(payload, null, 2)}\n`);

  const markdown = [
    "# JLPT Listening options/options_html Integrity Audit",
    "",
    `Generated: ${payload.generated_at}`,
    "",
    "## Contract",
    "",
    "- Scope: all runtime-effective Listening questions, including overrides.",
    "- Labels derive from array indexes (`A`, `B`, `C`, ...). Both representations must have the same count, order, and normalized visible text.",
    "- HTML is parsed with `htmlparser2`; entities are decoded and whitespace is collapsed before comparison.",
    "- This audit is read-only and performs no correction.",
    "",
    "## Summary",
    "",
    `Total: **${audited.length}**`,
    "",
    "| Classification | Count |",
    "| --- | ---: |",
    ...OPTION_INTEGRITY_STATUSES.map((status) => `| ${status} | ${payload.counts[status]} |`),
    "",
    "## By Level",
    "",
    "| Level | Total | Match | Anomalies |",
    "| --- | ---: | ---: | ---: |",
    ...levels.map((level) => `| ${level.level} | ${level.total} | ${level.counts.MATCH} | ${level.total - level.counts.MATCH} |`),
    "",
    "## By Package",
    "",
    "| Package | Level | Total | Match | Anomalies |",
    "| --- | --- | ---: | ---: | ---: |",
    ...packages.map((item) => `| ${escapeCell(item.test_name)} | ${item.level} | ${item.total} | ${item.counts.MATCH} | ${item.total - item.counts.MATCH} |`),
    "",
    "## Anomalies",
    "",
    ...(anomalies.length === 0 ? ["None."] : [
      "| ID | Package | Mondai | No. | Status | Reason |",
      "| --- | --- | ---: | ---: | --- | --- |",
      ...anomalies.map((row) => `| ${row.id} | ${escapeCell(row.test_name)} | ${(row.subsection_order ?? -1) + 1} | ${row.question_number} | ${row.status} | ${escapeCell(row.reasons.join("; "))} |`),
    ]),
    "",
  ].join("\n");
  fs.writeFileSync(`${outputBase}.md`, markdown);
  console.log(JSON.stringify({ total: audited.length, counts: payload.counts, anomalies: anomalies.length, json: `${outputBase}.json`, markdown: `${outputBase}.md` }, null, 2));
} finally {
  await sql.end();
}
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
