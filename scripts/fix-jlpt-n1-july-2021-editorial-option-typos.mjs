/**
 * Apply the explicitly approved editorial normalization for N1 July 2021.
 *
 * This script is deliberately narrower than the listening-content apply
 * scripts: it changes only options and options_html for two known rows.
 *
 * Usage:
 *   node scripts/fix-jlpt-n1-july-2021-editorial-option-typos.mjs --dry-run
 *   node scripts/fix-jlpt-n1-july-2021-editorial-option-typos.mjs
 */

import fs from "node:fs";

await loadEnvFile(".env");
await loadEnvFile(".env.local");

const DRY_RUN = process.argv.includes("--dry-run");
const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) throw new Error("DATABASE_URL is required");

const { default: postgres } = await import("postgres");
const sql = postgres(DATABASE_URL, { max: 1, prepare: false });

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n1-mock-test-july-2021/";
const CORRECTIONS = [
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6105",
    sourceId: "6105",
    questionNumber: 2,
    correctAnswer: "A",
    audioUrl: "r2://jlpt-exam/media/8633776e96c8d2766944501f5cc63aadd0864e5d01e5403e011266f17897a984.mp3",
    oldText: "健康保険証を取ってくる".replace("健康", "随康"),
    newText: "健康保険証を取ってくる",
    reason: "健康保険証 is the valid canonical term in context; correction is editorial normalization, not official visual-source transcription.",
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-july-2021-6115",
    sourceId: "6115",
    questionNumber: 6,
    correctAnswer: "D",
    audioUrl: "r2://jlpt-exam/media/2acc54e74fc4efdb457df5ed8df5b16b2d22ac60e504c9a5563637332143ba41.mp3",
    oldText: "前半、速いペースで走ったことたま",
    newText: "前半、速いペースで走ったこと",
    reason: "The trailing fragment is corrupt text; removing it does not change option order, meaning, or answer key.",
  },
];

const ids = CORRECTIONS.map((item) => item.id);
const exact = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const semanticText = (value) => String(value)
  .replace(/<[^>]*>/g, "")
  .replace(/&nbsp;/gi, " ")
  .replace(/&amp;/gi, "&")
  .replace(/&lt;/gi, "<")
  .replace(/&gt;/gi, ">")
  .replace(/\s+/g, " ")
  .trim();

function fail(message) {
  throw new Error(`Precondition failed: ${message}`);
}

async function readState(client) {
  const rows = await client`
    select id, test_name, test_url, level, section_name, question_number,
      options, options_html, correct_answer, explanation, explanation_status,
      audio_url
    from nihonez_questions
    where id in ${client(ids)}
    order by id
  `;
  const packageCount = await client`
    select count(*)::int as count
    from nihonez_questions
    where test_url = ${PACKAGE_URL} and level = 'N1' and section_name = 'Listening'
  `;
  const snapshots = await client`
    select count(*)::int as count
    from jlpt_mock_exam_attempt_questions
    where source_question_id in ${client(ids)}
  `;
  return { rows, packageCount: Number(packageCount[0].count), snapshots: Number(snapshots[0].count) };
}

function assertState(state, { allowApplied = false } = {}) {
  if (state.rows.length !== CORRECTIONS.length) fail(`expected exactly ${CORRECTIONS.length} target rows, found ${state.rows.length}`);
  if (state.packageCount !== 16) fail(`expected 16 N1 July 2021 Listening rows, found ${state.packageCount}`);
  if (state.snapshots !== 0) fail(`expected zero snapshots for targets, found ${state.snapshots}`);

  const states = [];
  for (const item of CORRECTIONS) {
    const row = state.rows.find((candidate) => candidate.id === item.id);
    if (!row) fail(`missing ${item.id}`);
    if (row.test_url !== PACKAGE_URL || row.level !== "N1" || row.section_name !== "Listening") fail(`${item.id} package identity mismatch`);
    if (row.question_number !== item.questionNumber) fail(`${item.id} question number mismatch`);
    if (row.explanation_status !== "fallback_answer_only") fail(`${item.id} is no longer fallback_answer_only`);
    if (row.explanation !== null && String(row.explanation).trim() !== "") fail(`${item.id} explanation is no longer empty`);
    if (row.correct_answer !== item.correctAnswer) fail(`${item.id} correct answer changed`);
    if (row.audio_url !== item.audioUrl) fail(`${item.id} audio mapping changed`);

    const oldOptions = row.options?.map(String);
    const oldOptionsHtml = row.options_html?.map(String);
    if (!oldOptions || !oldOptionsHtml || !exact(oldOptions, oldOptionsHtml)) fail(`${item.id} options/options_html are not an internal MATCH`);
    const oldState = oldOptions.filter((option) => option === item.oldText).length === 1 && oldOptions.filter((option) => option === item.newText).length === 0;
    const appliedState = oldOptions.filter((option) => option === item.newText).length === 1 && oldOptions.filter((option) => option === item.oldText).length === 0;
    if (!oldState && !appliedState) fail(`${item.id} is neither the expected old state nor the expected applied state`);
    states.push(appliedState ? "applied" : "pending");
    if (oldOptionsHtml.some((option, index) => semanticText(option) !== semanticText(oldOptions[index]))) fail(`${item.id} options_html is not semantically aligned`);
  }
  if (new Set(states).size !== 1) fail(`targets are in mixed states: ${states.join(", ")}`);
  if (!allowApplied && states[0] === "applied") fail("targets are already applied");
  return states[0];
}

function proposedOptions(row, item) {
  const options = row.options.map((option) => option === item.oldText ? item.newText : option);
  const optionsHtml = row.options_html.map((option) => option === item.oldText ? item.newText : option);
  if (options.filter((option) => option === item.newText).length !== 1) fail(`${item.id} proposed options are ambiguous`);
  if (!exact(options, optionsHtml)) fail(`${item.id} proposed options/options_html mismatch`);
  if (options.some((option, index) => semanticText(option) !== semanticText(optionsHtml[index]))) fail(`${item.id} proposed HTML is not semantically aligned`);
  return { options, optionsHtml };
}

const initial = await readState(sql);
const initialState = assertState(initial, { allowApplied: true });

console.log(`Editorial normalization: ${DRY_RUN ? "DRY RUN" : "APPLY"}`);
console.log(`Targets: ${ids.join(", ")}`);
for (const item of CORRECTIONS) console.log(`  ${item.sourceId}: ${item.oldText} -> ${item.newText}`);

if (initialState === "applied") {
  console.log("Result: 0 changes (already applied)");
  console.log("Provenance: editorial_normalization");
  console.log("official_visual_source_verified: false");
  console.log("audio_resource_verified: true");
  console.log("audio_segment_manually_verified: false");
  await sql.end();
  process.exit(0);
}

if (!DRY_RUN) {
  await sql.begin(async (tx) => {
    const locked = await readState(tx);
    assertState(locked);

    for (const item of CORRECTIONS) {
      const row = locked.rows.find((candidate) => candidate.id === item.id);
      const { options, optionsHtml } = proposedOptions(row, item);
      const result = await tx`
        update nihonez_questions
        set options = ${tx.json(options)}, options_html = ${tx.json(optionsHtml)}
        where id = ${item.id}
          and test_url = ${PACKAGE_URL}
          and level = 'N1'
          and section_name = 'Listening'
          and question_number = ${item.questionNumber}
          and correct_answer = ${item.correctAnswer}
          and explanation_status = 'fallback_answer_only'
          and options = ${tx.json(row.options)}
          and options_html = ${tx.json(row.options_html)}
      `;
      if (result.count !== 1) fail(`${item.id} optimistic update affected ${result.count} rows`);
    }

    const after = await readState(tx);
    for (const item of CORRECTIONS) {
      const row = after.rows.find((candidate) => candidate.id === item.id);
      const { options, optionsHtml } = proposedOptions(locked.rows.find((candidate) => candidate.id === item.id), item);
      if (!exact(row.options, options) || !exact(row.options_html, optionsHtml)) fail(`${item.id} post-update validation failed`);
      if (row.correct_answer !== item.correctAnswer || row.explanation !== null || row.explanation_status !== "fallback_answer_only") fail(`${item.id} protected fields changed unexpectedly`);
    }
    if (after.snapshots !== 0) fail("snapshot count changed unexpectedly");
  });
}

const finalState = await readState(sql);
if (DRY_RUN) assertState(finalState, { allowApplied: true });
else {
  for (const item of CORRECTIONS) {
    const row = finalState.rows.find((candidate) => candidate.id === item.id);
    if (!row || row.options.filter((option) => option === item.newText).length !== 1 || row.options.includes(item.oldText)) fail(`${item.id} final state is invalid`);
  }
}

console.log(`Result: ${DRY_RUN ? "2 changes would be made" : "2 rows updated"}`);
console.log("Provenance: editorial_normalization");
console.log("official_visual_source_verified: false");
console.log("audio_resource_verified: true");
console.log("audio_segment_manually_verified: false");
await sql.end();

function loadEnvFile(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!match || process.env[match[1]]) continue;
    process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, "");
  }
}
