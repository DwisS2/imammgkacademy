import crypto from "node:crypto";
import fs from "node:fs";
import { parseDocument } from "htmlparser2";
import { textContent } from "domutils";
import postgres from "postgres";

const QUESTION_ID = "nihonez-n1-jlpt-n1-mock-test-december-2020-9001";
const PACKAGE_ID = "jlpt-n1-mock-test-december-2020";
const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n1-mock-test-december-2020/";
const EXPECTED_OPTIONS = ["食料品を自宅まで届けること", "弁当を自宅まで届けること", "車で移動販売を行うこと", "店への移動手段を増やすこと"];
const OLD_OPTIONS_HTML = ["食料品を自宅まで届けること", "車で移動販売を行うこと", "弁当を自宅まで届けること", "店への移動手段を増やすこと"];
const NEW_OPTIONS_HTML = [OLD_OPTIONS_HTML[0], OLD_OPTIONS_HTML[2], OLD_OPTIONS_HTML[1], OLD_OPTIONS_HTML[3]];
const apply = process.argv.includes("--apply");
const dryRun = process.argv.includes("--dry-run");
if (apply === dryRun) throw new Error("Pass exactly one mode: --dry-run or --apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

function loadEnvFiles() {
  for (const filename of [".env.local", ".env"]) {
    if (!fs.existsSync(filename)) continue;
    for (const line of fs.readFileSync(filename, "utf8").split(/\r?\n/)) {
      const match = line.match(/^([^#=]+)=(.*)$/);
      if (!match) continue;
      let value = match[2].trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
      if (!(match[1].trim() in process.env)) process.env[match[1].trim()] = value;
    }
  }
}

function hash(value) {
  return crypto.createHash("sha256").update(JSON.stringify(value)).digest("hex");
}

function normalizeHtmlText(value) {
  if (typeof value !== "string") throw new Error("Option HTML must be a string");
  const document = parseDocument(value, { decodeEntities: true });
  const unsafe = [];
  const visit = (node) => {
    if (node.type === "script" || node.type === "style" || node.name === "script" || node.name === "style") unsafe.push(node.name ?? node.type);
    for (const name of Object.keys(node.attribs ?? {})) if (/^on/i.test(name)) unsafe.push(name);
    for (const child of node.children ?? []) visit(child);
  };
  visit(document);
  if (unsafe.length) throw new Error(`Unsafe option HTML: ${unsafe.join(",")}`);
  return textContent(document).replace(/\s+/gu, " ").trim();
}

function validateFourOptions(value, label) {
  if (!Array.isArray(value) || value.length !== 4) throw new Error(`${label} must contain exactly four options`);
  const normalized = value.map(normalizeHtmlText);
  if (normalized.some((item) => !item)) throw new Error(`${label} contains an empty option`);
  return normalized;
}

function same(left, right) {
  return JSON.stringify(left) === JSON.stringify(right);
}

async function readQuestion(db, lock = false) {
  const rows = await db.unsafe(`
    select q.id, q.test_url, q.level, q.section_name, q.subsection_order,
      q.question_number, q.options, q.options_html, q.correct_answer,
      q.explanation_id, q.explanation_status, q.explanation_translation_version,
      q.audio_url, q.source_audio_url, e.id package_id
    from nihonez_questions q
    left join jlpt_mock_exams e on e.source_url=q.test_url
    where q.id=$1
    ${lock ? "for update of q" : ""}
  `, [QUESTION_ID]);
  if (rows.length !== 1) throw new Error(`Expected one source question, found ${rows.length}`);
  return rows[0];
}

function validateQuestion(row) {
  if (row.id !== QUESTION_ID || row.package_id !== PACKAGE_ID || row.test_url !== PACKAGE_URL) throw new Error("Question/package identity mismatch");
  if (row.level !== "N1" || row.section_name.toLowerCase() !== "listening" || row.subsection_order + 1 !== 2 || row.question_number !== 7) throw new Error("Level, section, mondai, or number mismatch");
  if (!same(row.options, EXPECTED_OPTIONS)) throw new Error(`The approved options baseline changed: ${JSON.stringify(row.options)}`);
  if (row.correct_answer !== "C") throw new Error(`Unexpected correct answer: ${row.correct_answer}`);
  if (row.explanation_status !== "manual_transcript" || row.explanation_translation_version !== "listening-structured-v1") throw new Error("Explanation is not COMPLETE/listening-structured-v1");
  if (!row.explanation_id?.includes("<h2>Transkrip Audio</h2>")) throw new Error("Structured explanation is missing");
  const normalizedOptions = validateFourOptions(row.options, "options");
  const normalizedHtml = validateFourOptions(row.options_html, "options_html");
  const oldNormalized = OLD_OPTIONS_HTML.map(normalizeHtmlText);
  const newNormalized = NEW_OPTIONS_HTML.map(normalizeHtmlText);
  if (!same(normalizedHtml, oldNormalized) && !same(normalizedHtml, newNormalized)) throw new Error(`options_html does not match an approved state: ${JSON.stringify(row.options_html)}`);
  if (same(normalizedHtml, newNormalized) && !same(normalizedOptions, normalizedHtml)) throw new Error("Corrected options_html is not semantically equal to options");
}

async function captureHistorical(db) {
  const snapshots = await db.unsafe("select id, attempt_id, source_question_id, section_code, options, options_html, correct_answer, explanation, audio_url from jlpt_mock_exam_attempt_questions order by id");
  const answers = await db.unsafe("select id, attempt_id, attempt_question_id, chosen_answer, is_correct from jlpt_mock_exam_answers order by id");
  const attempts = await db.unsafe("select id, status, answered, correct, score_percent, completed_at, abandoned_at from jlpt_mock_exam_attempts order by id");
  return { snapshots, answers, attempts };
}

async function recaptureHistorical(db, before) {
  async function load(table, columns, rows) {
    if (!rows.length) return [];
    const ids = rows.map((row) => row.id);
    return db.unsafe(`select ${columns} from ${table} where id in (${ids.map((_, index) => `$${index + 1}`).join(",")}) order by id`, ids);
  }
  return {
    snapshots: await load("jlpt_mock_exam_attempt_questions", "id, attempt_id, source_question_id, section_code, options, options_html, correct_answer, explanation, audio_url", before.snapshots),
    answers: await load("jlpt_mock_exam_answers", "id, attempt_id, attempt_question_id, chosen_answer, is_correct", before.answers),
    attempts: await load("jlpt_mock_exam_attempts", "id, status, answered, correct, score_percent, completed_at, abandoned_at", before.attempts),
  };
}

function assertHistoricalUnchanged(before, after) {
  for (const key of ["snapshots", "answers", "attempts"]) {
    if (before[key].length !== after[key].length || hash(before[key]) !== hash(after[key])) throw new Error(`Historical ${key} changed`);
  }
}

async function main() {
  const historicalBefore = await captureHistorical(sql);
  const before = await readQuestion(sql);
  validateQuestion(before);
  const alreadyCorrected = same(before.options_html.map(normalizeHtmlText), NEW_OPTIONS_HTML.map(normalizeHtmlText));
  const immutableFingerprints = {
    options: hash(before.options), correct_answer: hash(before.correct_answer), explanation: hash(before.explanation_id),
    snapshots: hash(historicalBefore.snapshots), answers: hash(historicalBefore.answers), attempts: hash(historicalBefore.attempts),
  };
  console.log(JSON.stringify({
    mode: apply ? "apply" : "dry-run", target: QUESTION_ID, would_change: alreadyCorrected ? 0 : 1,
    source_question_fingerprint_before: hash(before), options_html_fingerprint_before: hash(before.options_html),
    before: { options: before.options, options_html: before.options_html, correct_answer: before.correct_answer },
    after: { options: before.options, options_html: NEW_OPTIONS_HTML, correct_answer: before.correct_answer },
    historical_baseline: {
      snapshot_count: historicalBefore.snapshots.length,
      listening_snapshot_count: historicalBefore.snapshots.filter((row) => row.section_code === "listening").length,
      attempt_count: historicalBefore.attempts.length,
      snapshot_hash: immutableFingerprints.snapshots,
      answer_hash: immutableFingerprints.answers,
      attempt_hash: immutableFingerprints.attempts,
      options_hash: immutableFingerprints.options,
      correct_answer_hash: immutableFingerprints.correct_answer,
      explanation_hash: immutableFingerprints.explanation,
    },
  }, null, 2));

  if (apply && !alreadyCorrected) {
    await sql.begin(async (tx) => {
      const locked = await readQuestion(tx, true);
      validateQuestion(locked);
      if (same(locked.options_html.map(normalizeHtmlText), NEW_OPTIONS_HTML.map(normalizeHtmlText))) return;
      if (!same(locked.options_html, OLD_OPTIONS_HTML)) throw new Error("Optimistic options_html precondition failed after locking");
      const updated = await tx`
        update nihonez_questions set options_html=${tx.json(NEW_OPTIONS_HTML)}
        where id=${QUESTION_ID} and test_url=${PACKAGE_URL}
          and options=${tx.json(EXPECTED_OPTIONS)} and options_html=${tx.json(OLD_OPTIONS_HTML)}
          and correct_answer='C' and explanation_status='manual_transcript'
          and explanation_translation_version='listening-structured-v1'
        returning id
      `;
      if (updated.length !== 1) throw new Error(`Optimistic update cardinality mismatch: ${updated.length}`);
    });
  }

  const after = await readQuestion(sql);
  validateQuestion(after);
  if (apply && !same(after.options_html.map(normalizeHtmlText), EXPECTED_OPTIONS)) throw new Error("options/options_html invariant did not converge");
  for (const [key, expected] of Object.entries(immutableFingerprints)) {
    if (["snapshots", "answers", "attempts"].includes(key)) continue;
    const actual = key === "options" ? hash(after.options) : key === "correct_answer" ? hash(after.correct_answer) : hash(after.explanation_id);
    if (actual !== expected) throw new Error(`Immutable source field changed: ${key}`);
  }
  const historicalAfter = await recaptureHistorical(sql, historicalBefore);
  assertHistoricalUnchanged(historicalBefore, historicalAfter);
  console.log(JSON.stringify({
    result: apply ? "applied" : "dry-run-only", changed: apply && !alreadyCorrected ? 1 : 0,
    source_question_fingerprint_after: hash(after), options_html_fingerprint_after: hash(after.options_html),
    options: after.options, options_html: after.options_html, correct_answer: after.correct_answer,
    options_invariant: same(after.options_html.map(normalizeHtmlText), EXPECTED_OPTIONS) ? "MATCH" : "ORDER_MISMATCH",
    immutable_source_fields_unchanged: true, historical_rows_unchanged: true,
  }, null, 2));
}

main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => { await sql.end(); });
