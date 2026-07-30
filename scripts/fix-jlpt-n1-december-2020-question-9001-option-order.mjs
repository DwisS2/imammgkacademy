import crypto from "node:crypto";
import fs from "node:fs";
import postgres from "postgres";

const QUESTION_ID = "nihonez-n1-jlpt-n1-mock-test-december-2020-9001";
const PACKAGE_ID = "jlpt-n1-mock-test-december-2020";
const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n1-mock-test-december-2020/";
const EXPECTED_OLD_OPTIONS = [
  "食料品を自宅まで届けること",
  "車で移動販売を行うこと",
  "弁当を自宅まで届けること",
  "店への移動手段を増やすこと",
];
const EXPECTED_NEW_OPTIONS = [
  "食料品を自宅まで届けること",
  "弁当を自宅まで届けること",
  "車で移動販売を行うこと",
  "店への移動手段を増やすこと",
];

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

function sameOptions(actual, expected) {
  return Array.isArray(actual) && JSON.stringify(actual) === JSON.stringify(expected);
}

async function readQuestion(db, lock = false) {
  const rows = await db.unsafe(`
    select q.id, q.test_url, q.test_name, q.level, q.section_name,
      q.subsection_order, q.question_number, q.options, q.correct_answer,
      q.audio_url, q.source_audio_url, q.explanation_status,
      q.question_text, q.order_index, e.id as package_id
    from nihonez_questions q
    left join jlpt_mock_exams e on e.source_url = q.test_url
    where q.id = $1
    ${lock ? "for update of q" : ""}
  `, [QUESTION_ID]);
  if (rows.length !== 1) throw new Error(`Expected one source question, found ${rows.length}`);
  return rows[0];
}

function validateIdentity(row) {
  if (row.id !== QUESTION_ID) throw new Error("Question ID mismatch");
  if (row.package_id !== PACKAGE_ID || row.test_url !== PACKAGE_URL) throw new Error("Package mismatch");
  if (row.level !== "N1" || row.section_name.toLowerCase() !== "listening") throw new Error("Level or section mismatch");
  if (row.subsection_order + 1 !== 2 || row.question_number !== 7) throw new Error("Mondai or question number mismatch");
  if (row.explanation_status !== "fallback_answer_only") throw new Error(`Unexpected explanation status: ${row.explanation_status}`);
  if (row.correct_answer !== "C") throw new Error(`Unexpected correct answer: ${row.correct_answer}`);
  if (!sameOptions(row.options, EXPECTED_OLD_OPTIONS) && !sameOptions(row.options, EXPECTED_NEW_OPTIONS)) {
    throw new Error(`Options do not match either approved state: ${JSON.stringify(row.options)}`);
  }
}

async function captureExistingRows(db) {
  const snapshots = await db.unsafe("select id, attempt_id, source_question_id, section_code, options, correct_answer, explanation, audio_url from jlpt_mock_exam_attempt_questions order by id");
  const answers = await db.unsafe("select id, attempt_id, attempt_question_id, chosen_answer, is_correct from jlpt_mock_exam_answers order by id");
  const attempts = await db.unsafe("select id, status, answered, correct, score_percent, completed_at, abandoned_at from jlpt_mock_exam_attempts order by id");
  return {
    snapshot_count: snapshots.length,
    listening_snapshot_count: snapshots.filter((row) => row.section_code === "listening").length,
    snapshot_ids: snapshots.map((row) => row.id),
    snapshot_hash: hash(snapshots),
    answer_count: answers.length,
    answer_ids: answers.map((row) => row.id),
    answer_hash: hash(answers),
    attempt_count: attempts.length,
    attempt_ids: attempts.map((row) => row.id),
    attempt_hash: hash(attempts),
  };
}

async function recaptureRows(db, baseline) {
  async function load(table, columns, ids) {
    if (ids.length === 0) return [];
    return db.unsafe(`select ${columns} from ${table} where id in (${ids.map((_, index) => `$${index + 1}`).join(",")}) order by id`, ids);
  }
  const snapshots = await load("jlpt_mock_exam_attempt_questions", "id, attempt_id, source_question_id, section_code, options, correct_answer, explanation, audio_url", baseline.snapshot_ids);
  const answers = await load("jlpt_mock_exam_answers", "id, attempt_id, attempt_question_id, chosen_answer, is_correct", baseline.answer_ids);
  const attempts = await load("jlpt_mock_exam_attempts", "id, status, answered, correct, score_percent, completed_at, abandoned_at", baseline.attempt_ids);
  return {
    existing_snapshot_count: snapshots.length,
    existing_snapshot_hash: hash(snapshots),
    existing_answer_count: answers.length,
    existing_answer_hash: hash(answers),
    existing_attempt_count: attempts.length,
    existing_attempt_hash: hash(attempts),
  };
}

function assertHistoricalRowsUnchanged(before, after) {
  const expected = {
    existing_snapshot_count: before.snapshot_count,
    existing_snapshot_hash: before.snapshot_hash,
    existing_answer_count: before.answer_count,
    existing_answer_hash: before.answer_hash,
    existing_attempt_count: before.attempt_count,
    existing_attempt_hash: before.attempt_hash,
  };
  if (JSON.stringify(expected) !== JSON.stringify(after)) {
    throw new Error(`Historical row fingerprint changed: ${JSON.stringify({ expected, after })}`);
  }
}

async function main() {
  const historicalBefore = await captureExistingRows(sql);
  const before = await readQuestion(sql);
  validateIdentity(before);
  const alreadyCorrected = sameOptions(before.options, EXPECTED_NEW_OPTIONS);

  console.log(JSON.stringify({
    mode: apply ? "apply" : "dry-run",
    target: QUESTION_ID,
    would_change: alreadyCorrected ? 0 : 1,
    source_question_fingerprint_before: hash(before),
    before: { options: before.options, correct_answer: before.correct_answer },
    after: { options: EXPECTED_NEW_OPTIONS, correct_answer: "C" },
    historical_baseline: {
      snapshots: historicalBefore.snapshot_count,
      listening_snapshots: historicalBefore.listening_snapshot_count,
      answers: historicalBefore.answer_count,
      attempts: historicalBefore.attempt_count,
      snapshot_hash: historicalBefore.snapshot_hash,
      answer_hash: historicalBefore.answer_hash,
      attempt_hash: historicalBefore.attempt_hash,
    },
  }, null, 2));

  if (apply && !alreadyCorrected) {
    await sql.begin(async (tx) => {
      const locked = await readQuestion(tx, true);
      validateIdentity(locked);
      if (sameOptions(locked.options, EXPECTED_NEW_OPTIONS)) return;
      if (!sameOptions(locked.options, EXPECTED_OLD_OPTIONS)) throw new Error("Optimistic precondition failed after locking");
      const updated = await tx`
        update nihonez_questions
        set options = ${tx.json(EXPECTED_NEW_OPTIONS)}
        where id = ${QUESTION_ID}
          and test_url = ${PACKAGE_URL}
          and correct_answer = 'C'
          and explanation_status = 'fallback_answer_only'
          and options = ${tx.json(EXPECTED_OLD_OPTIONS)}
        returning id
      `;
      if (updated.length !== 1) throw new Error(`Optimistic update cardinality mismatch: ${updated.length}`);
    });
  }

  const after = await readQuestion(sql);
  validateIdentity(after);
  if (apply && !sameOptions(after.options, EXPECTED_NEW_OPTIONS)) throw new Error("Approved option order was not persisted");
  const historicalAfter = await recaptureRows(sql, historicalBefore);
  assertHistoricalRowsUnchanged(historicalBefore, historicalAfter);

  console.log(JSON.stringify({
    result: apply ? "applied" : "dry-run-only",
    changed: apply && !alreadyCorrected ? 1 : 0,
    source_question_fingerprint_after: hash(after),
    options: after.options,
    correct_answer: after.correct_answer,
    historical_rows_unchanged: true,
    historical_after: historicalAfter,
  }, null, 2));
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await sql.end();
  });
