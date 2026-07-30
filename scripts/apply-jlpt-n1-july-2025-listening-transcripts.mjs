import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n1-mock-test-july-2025/";
const TRANSCRIPT_SOURCE = "scraped-from-explanation-column-2026-07-19";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const cleanData = JSON.parse(fs.readFileSync("tmp/jul2025-clean.json", "utf8"));

// ─── Indonesian overrides keyed by "question_number" ───
// Both questions share the same M5 passage

const sharedTranslation = [
  ["Narator", "Setelah mendengarkan penjelasan instruktur di workshop pembuatan parfum, seorang wanita dan pria sedang berbicara."],
  ["Wanita 1 (Instruktur)", "Hari ini, semua orang akan mengalami pembuatan parfum. Di meja depan, terdapat4 jenis parfum yang tadi sudah Anda cium. Silakan pilih satu aroma favorit untuk dibuat. Saya akan menjelaskan kembali masing-masing parfum. Parfum No. 1 adalah aroma buah seperti lemon. Aroma yang disukai semua orang. No. 2 adalah aroma herbal yang menyegarkan, cocok untuk musim panas. Memakainya membuat Anda merasa segar. No. 3 adalah aroma yang seperti rempah-rempah, merangsang dan unik. No. 4 adalah parfum dengan aroma bunga yang manis. Menciptakan kesan lembut. Sekarang, silakan datang ke sini untuk mengambil bahan setelah memilih."],
  ["Wanita 2", "Semuanya harum ya. Kamu pilih yang mana?"],
  ["Pria", "Hmm, bingung antara aroma rempah dan buah. Tapi aku suka aroma buah dan biasanya pakai itu. Sepertinya aku pilih yang itu."],
  ["Wanita 2", "Aku pilih yang bikin segar. Yang manis juga enak, tapi aku sudah punya yang mirip."],
  ["Pria", "Oh ya? Kalau begitu aku juga pilih yang beda dari biasanya."],
  ["Wanita 2", "Kalau begitu, ayo ambil bahannya."],
];

const overrides = {
  2: {
    translation: sharedTranslation,
    questionTranslation: "Pria mengatakan akan memilih parfum nomor berapa?",
    optionTranslations: ["Parfum nomor 1", "Parfum nomor 2", "Parfum nomor 3", "Parfum nomor 4"],
    rationale: "Pria awalnya tertarik pada aroma buah (No. 1) yang biasa dipakainya, tapi kemudian mengubah pikiran dan memilih yang berbeda dari biasanya. Karena aroma rempah (No. 3) adalah yang berbeda dari buah, pria memilih parfum No. 3.",
    points: ["〜ことにする berarti memutuskan untuk melakukan sesuatu.", "迷う (mayou) berarti bingung/ragu."],
  },
  3: {
    translation: sharedTranslation,
    questionTranslation: "Wanita mengatakan akan memilih parfum nomor berapa?",
    optionTranslations: ["Parfum nomor 1", "Parfum nomor 2", "Parfum nomor 3", "Parfum nomor 4"],
    rationale: "Wanita mengatakan \"Aku pilih yang bikin segar\" (「気分がスッキリするのにする」). Dari penjelasan instruktur, parfum No. 2 adalah herbal yang menyegarkan. Jadi wanita memilih parfum No. 2.",
    points: ["スッキリする berarti merasa segar/ring.", "同じようなのを持ってる berarti punya yang mirip."],
  },
};

// ─── Helpers ───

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
  const pat = /(男\d?|女\d?|女\s*\d|ナレーター|店員|学生|アナウンサー|部長|先生|ラジオ|店長|男の人|女の人|女性|男性|リポーター|社長|課長|コーチ|講師)\s*：/g;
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
  const answerIndex = "ABCD".indexOf(config.correct_answer);
  const opts = config.options;
  return [
    "<h2>Jawaban Benar</h2>",
    `<p><strong>${config.correct_answer}. ${escapeHtml(opts[answerIndex])}</strong></p>`,
    "<h2>Transkrip Audio</h2>",
    pLines(transcriptLines(config.transcript)),
    "<h3>Pertanyaan</h3>", `<p>${escapeHtml(row.question_text || "Pertanyaan")}</p>`,
    "<h3>Pilihan Jawaban</h3>", oList(opts),
    "<h2>Terjemahan Indonesia</h2>",
    pLines(ov.translation),
    "<h3>Pertanyaan</h3>", `<p>${escapeHtml(ov.questionTranslation)}</p>`,
    "<h3>Pilihan Jawaban</h3>", oList(ov.optionTranslations),
    "<h2>Pembahasan Jawaban</h2>",
    `<p>${escapeHtml(ov.rationale)}</p>`,
    "<h2>Kosakata/Poin Penting</h2>",
    uList(ov.points),
  ].join("");
}

async function main() {
  const rows = await sql`
    select id, question_number, correct_answer, options, question_text,
      explanation_id, explanation_status
    from nihonez_questions
    where test_url = ${PACKAGE_URL} and level = 'N1' and section_name = 'Listening'
    order by question_number
  `;
  console.log(`Found ${rows.length} rows for Jul 2025`);

  const rowMap = new Map(rows.map(r => [r.question_number, r]));

  const changes = cleanData.map(config => {
    const qn = config.question_number;
    const row = rowMap.get(qn);
    if (!row) throw new Error(`Row not found: Q${qn}`);
    if (row.correct_answer !== config.correct_answer) throw new Error(`Answer mismatch: Q${qn}`);
    
    const ov = overrides[qn];
    if (!ov) throw new Error(`Missing override: Q${qn}`);
    
    const explanation = buildExplanation(config, ov, row);
    const changed = row.explanation_id !== explanation || row.explanation_status !== "manual_transcript";
    return { config, row, explanation, changed, key: `Q${qn}` };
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
      key: c.key, id: c.row.id, answer: c.config.correct_answer,
      status_from: c.row.explanation_status, status_to: "manual_transcript",
      chars_from: c.row.explanation_id?.length ?? 0, chars_to: c.explanation.length,
      changed: c.changed,
    })),
  }, null, 2));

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
