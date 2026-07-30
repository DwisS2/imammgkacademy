import fs from "node:fs";
import path from "node:path";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n1-mock-test-december-2025-real-exam/";
const TRANSCRIPT_SOURCE = "scraped-from-explanation-column-2026-07-19";
const APPLY = process.argv.includes("--apply");
const outputArg = process.argv.find((arg) => arg.startsWith("--output="));
const outputPath = outputArg ? path.resolve(outputArg.slice("--output=".length)) : null;

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const combinedData = JSON.parse(fs.readFileSync("tmp/dec2025-combined-data.json", "utf8"));

// ─── Indonesian overrides keyed by "mondai-number" ───
const overrides = JSON.parse(fs.readFileSync("tmp/dec2025-overrides-id.json", "utf8"));

function loadEnvFiles() {
  for (const f of [".env.local", ".env"]) {
    if (!fs.existsSync(f)) continue;
    for (const line of fs.readFileSync(f, "utf8").split(/\r?\n/)) {
      const m = line.match(/^([^#=]+)=(.*)$/);
      if (!m) continue;
      let v = m[2].trim();
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
      if (!(m[1].trim() in process.env)) process.env[m[1].trim()] = v;
    }
  }
}

function escapeHtml(v) { return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

function cleanJapanese(v) {
  return v.replace(/(?<=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u30fc0-9])\s+(?=[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u30fc])/gu, "")
    .replace(/\s+([\u3001\u3002\uff1f\uff01])/gu, "$1").replace(/\[([^\]]*)\]/g, "$1").replace(/\|/g, "").replace(/\s+/g, " ").trim();
}

function transcriptLines(raw) {
  const text = cleanJapanese(raw);
  const pat = /(男\d?|女\d?|ナレーター|店員|学生|アナウンサー|部長|先生|ラジオ|店長|男の人|女の人|女性|男性|リポーター|社長|課長|コーチ)\s*：/g;
  const matches = [...text.matchAll(pat)];
  if (matches.length === 0) return [["ナレーター", text]];
  const lines = [];
  const intro = text.slice(0, matches[0].index).trim();
  if (intro) lines.push(["ナレーター", intro]);
  for (let i = 0; i < matches.length; i++) {
    const m = matches[i];
    lines.push([m[1], text.slice((m.index ?? 0) + m[0].length, matches[i + 1]?.index ?? text.length).trim()]);
  }
  return lines.filter(([, t]) => t);
}

function pLines(lines) { return lines.map(([s, t]) => `<p><strong>${escapeHtml(s)}:</strong> ${escapeHtml(t)}</p>`).join(""); }
function oList(items) { return `<ol>${items.map(i => `<li>${escapeHtml(i)}</li>`).join("")}</ol>`; }
function uList(items) { return `<ul>${items.map(i => `<li>${escapeHtml(i)}</li>`).join("")}</ul>`; }

function buildExplanation(config, ov, row) {
  const answerIndex = "ABCD".indexOf(config.answer);
  const opts = config.options;
  const questionJa = row.question_text || `${config.number}番`;
  const questionTr = ov.translation[0]?.[1]?.match(/([^.!?]+\?)\s*$/)?.[1] ?? ov.translation[0]?.[1] ?? "";
  return [
    "<h2>Jawaban Benar</h2>",
    `<p><strong>${config.answer}. ${escapeHtml(opts[answerIndex])}</strong></p>`,
    "<h2>Transkrip Audio</h2>",
    pLines(transcriptLines(config.transcript)),
    "<h3>Pertanyaan</h3>", `<p>${escapeHtml(questionJa)}</p>`,
    "<h3>Pilihan Jawaban</h3>", oList(opts),
    "<h2>Terjemahan Indonesia</h2>",
    pLines(ov.translation),
    "<h3>Pertanyaan</h3>", `<p>${escapeHtml(questionTr)}</p>`,
    "<h3>Pilihan Jawaban</h3>", oList(ov.optionTranslations),
    "<h2>Pembahasan Jawaban</h2>",
    `<p>${escapeHtml(ov.rationale)}</p>`,
    "<h2>Kosakata/Poin Penting</h2>",
    uList(ov.points),
  ].join("");
}

async function main() {
  const rows = await sql`
    select id, question_number, subsection_order, subsection_name, correct_answer,
      options, question_text, test_url, level, section_name,
      explanation_id, explanation_status, explanation,
      coalesce(nullif(explanation_id, ''), explanation, '') as effective_explanation
    from nihonez_questions
    where test_url = ${PACKAGE_URL} and level = 'N1' and section_name = 'Listening'
    order by subsection_order, question_number
  `;
  console.log(`Found ${rows.length} rows`);

  const rowMap = new Map(rows.map(r => [`${r.subsection_order + 1}-${r.question_number}`, r]));

  const changes = combinedData.map(config => {
    const key = `${config.mondai}-${config.number}`;
    const row = rowMap.get(key);
    if (!row) throw new Error(`Row not found: ${key}`);
    if (row.correct_answer !== config.answer) throw new Error(`Answer mismatch: ${key} expected=${config.answer} got=${row.correct_answer}`);
    const ov = overrides[key];
    if (!ov) throw new Error(`Missing override: ${key}`);
    const explanation = buildExplanation(config, ov, row);
    const changed = row.explanation_id !== explanation || row.explanation_status !== "manual_transcript";
    return { config, row, explanation, changed, key };
  });

  const beforeStats = {
    total: rows.length,
    manual_transcript: rows.filter(r => r.explanation_status === "manual_transcript").length,
    scraped: rows.filter(r => r.explanation_status === "scraped").length,
  };

  console.log(JSON.stringify({
    mode: APPLY ? "apply" : "dry-run",
    targets: changes.length,
    would_change: changes.filter(c => c.changed).length,
    before: beforeStats,
    fields: changes.map(c => ({
      key: c.key, id: c.row.id, answer: c.config.answer,
      status_from: c.row.explanation_status, status_to: "manual_transcript",
      chars_from: c.row.explanation_id?.length ?? 0, chars_to: c.explanation.length,
      changed: c.changed,
    })),
  }, null, 2));

  if (outputPath) {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, JSON.stringify(changes.map(c => ({
      key: c.key, id: c.row.id, mondai: c.config.mondai, number: c.config.number,
      answer: c.config.answer, explanation: c.explanation,
    })), null, 2) + "\n", "utf8");
  }

  if (APPLY && changes.some(c => c.changed)) {
    await sql.begin(async tx => {
      for (const c of changes.filter(e => e.changed)) {
        const updated = await tx`
          update nihonez_questions set
            explanation_id=${c.explanation},
            explanation_status='manual_transcript',
            explanation_source=${TRANSCRIPT_SOURCE},
            explanation_translated_at=now(),
            explanation_translation_version='listening-structured-v1',
            explanation_translation_provider='manual-reviewed'
          where id=${c.row.id} and test_url=${PACKAGE_URL}
          returning id
        `;
        if (updated.length !== 1) throw new Error(`Update cardinality mismatch: ${c.row.id}`);
      }
    });
  }

  const afterStats = {
    total: rows.length,
    manual_transcript: (await sql`select count(*)::int from nihonez_questions where test_url=${PACKAGE_URL} and level='N1' and section_name='Listening' and explanation_status='manual_transcript'`)[0].count,
    scraped: (await sql`select count(*)::int from nihonez_questions where test_url=${PACKAGE_URL} and level='N1' and section_name='Listening' and explanation_status='scraped'`)[0].count,
  };

  console.log(JSON.stringify({ result: APPLY ? "applied" : "dry-run-only", changed: APPLY ? changes.filter(c => c.changed).length : 0, before: beforeStats, after: afterStats }, null, 2));
}

main().catch(e => { console.error(e); process.exitCode = 1; }).finally(async () => { await sql.end(); });
