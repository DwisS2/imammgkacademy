/**
 * scrape-nihonez-explanations.mjs
 *
 * Scraper khusus untuk mengambil pembahasan (explanation) soal JLPT yang masih kosong
 * dari nihonez.com. Hanya menarget soal dengan explanation === null / "" / undefined.
 *
 * Sumber: nihonez.com menggunakan WordPress AJAX endpoint submit_jlpt_test.
 * Untuk soal Listening, endpoint AJAX mungkin tidak mengembalikan explanation —
 * script ini akan mencoba strategi fallback (halaman review atau DOM setelah submit).
 *
 * Usage:
 *   node scripts/scrape-nihonez-explanations.mjs
 *   node scripts/scrape-nihonez-explanations.mjs --dry-run
 *   node scripts/scrape-nihonez-explanations.mjs --level=N5
 *   node scripts/scrape-nihonez-explanations.mjs --level=N5 --only-missing
 *   node scripts/scrape-nihonez-explanations.mjs --level=N5 --limit=10
 *   node scripts/scrape-nihonez-explanations.mjs --resume
 *   node scripts/scrape-nihonez-explanations.mjs --force   (timpa explanation yang sudah ada)
 *
 * Env vars (bisa dari .env / .env.local):
 *   NIHONEZ_EMAIL      Login email
 *   NIHONEZ_PASSWORD   Login password
 *   NIHONEZ_LEVELS     Comma-separated levels, default: N5,N4,N3,N2,N1
 *   NIHONEZ_DELAY_MS   Delay antar halaman (ms), default: 2000
 *   NIHONEZ_HEADLESS   Set "0" untuk tampilkan browser
 *   DATABASE_URL       PostgreSQL connection string (untuk update DB langsung)
 */

import { chromium } from "playwright";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve, dirname } from "node:path";

// ─── Config ──────────────────────────────────────────────────────────────────

await loadEnvFile(".env");
await loadEnvFile(".env.local");

const args = parseArgs(process.argv.slice(2));

const DRY_RUN      = args["dry-run"] ?? false;
const FORCE        = args["force"]   ?? false;
const ONLY_MISSING = args["only-missing"] ?? true; // default: hanya yang kosong
const RESUME       = args["resume"]  ?? false;
const LIMIT        = Number(args["limit"] ?? 0);
const LEVELS       = args["level"]
  ? [args["level"].toUpperCase()]
  : (process.env.NIHONEZ_LEVELS || "N5,N4,N3,N2,N1").split(",").map((l) => l.trim().toUpperCase());
const DELAY_MS     = Number(process.env.NIHONEZ_DELAY_MS || "2000");
const HEADLESS     = process.env.NIHONEZ_HEADLESS !== "0";
const OUTPUT_DIR   = "scripts/output";
const REPORT_DIR   = "scripts/output/explanation-reports";

const EMAIL    = process.env.NIHONEZ_EMAIL;
const PASSWORD = process.env.NIHONEZ_PASSWORD;

if (!EMAIL || !PASSWORD) {
  throw new Error("Missing NIHONEZ_EMAIL or NIHONEZ_PASSWORD in .env / .env.local");
}

// ─── Counters ────────────────────────────────────────────────────────────────

const stats = {
  totalChecked: 0,
  emptyFound: 0,
  successfullyFilled: 0,
  skippedAlreadyComplete: 0,
  unavailableFromSource: 0,
  failed: 0,
  conflicts: 0,
};

const failureLog  = []; // { id, level, testUrl, questionNumber, sectionName, reason, attemptedAt }
const successLog  = []; // { id, level, explanationPreview }
const conflictLog = []; // { id, dbCorrectAnswer, sourceCorrectAnswer }

// ─── Main ─────────────────────────────────────────────────────────────────────

console.log("\n📋 Nihonez JLPT Explanation Scraper");
console.log(`Mode:   ${DRY_RUN ? "🔎 DRY RUN (no writes)" : "✏️  LIVE"}`);
console.log(`Levels: ${LEVELS.join(", ")} | Limit: ${LIMIT || "unlimited"} | Force: ${FORCE}`);
console.log(`Only missing: ${ONLY_MISSING} | Headless: ${HEADLESS}\n`);

const browser = await chromium.launch({ headless: HEADLESS });
const context  = await browser.newContext({
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  locale: "ja-JP,ja;q=0.9,en;q=0.8",
});
const page = await context.newPage();

try {
  // Login sekali untuk semua level
  await login(page);

  for (const level of LEVELS) {
    await processLevel(page, level);
  }

  console.log("\n════════════════════════════════════════════");
  console.log("📊 LAPORAN AKHIR");
  console.log(`Total soal diperiksa       : ${stats.totalChecked}`);
  console.log(`Pembahasan kosong ditemukan : ${stats.emptyFound}`);
  console.log(`Berhasil dilengkapi        : ${stats.successfullyFilled}`);
  console.log(`Dilewati (sudah lengkap)   : ${stats.skippedAlreadyComplete}`);
  console.log(`Tidak tersedia di sumber   : ${stats.unavailableFromSource}`);
  console.log(`Gagal diambil              : ${stats.failed}`);
  console.log(`Konflik jawaban            : ${stats.conflicts}`);

  // Simpan laporan
  await saveReports();

} finally {
  await browser.close();
}

// ─── Login ────────────────────────────────────────────────────────────────────

async function login(page) {
  console.log(`🔐 Login sebagai ${EMAIL}...`);

  await page.goto("https://nihonez.com/login/", { waitUntil: "domcontentloaded" });
  await sleep(2000);

  const emailInput    = page.locator("#email-input").first();
  const passwordInput = page.locator("#password-input").first();
  const submitBtn     = page.locator('#email-login-form button[type="submit"]').first();

  await emailInput.waitFor({ state: "visible", timeout: 10000 });
  await emailInput.fill(EMAIL);
  await passwordInput.waitFor({ state: "visible", timeout: 5000 });
  await passwordInput.fill(PASSWORD);
  await submitBtn.waitFor({ state: "visible", timeout: 5000 });
  await submitBtn.click();

  try {
    await page.waitForFunction(() => {
      const err  = document.querySelector("#login-error-message");
      const auth = window.authenVariable?.isAuthenticated;
      return Boolean(auth) || Boolean(err?.textContent?.trim()) || !document.querySelector('a[href*="/login"]');
    }, { timeout: 60000 });
  } catch { /* verifikasi di bawah */ }

  await sleep(1500);

  const isLoggedIn =
    await page.evaluate(() => Boolean(window.authenVariable?.isAuthenticated)).catch(() => false) ||
    !page.url().includes("/login") ||
    (await page.content()).includes("logout");

  if (!isLoggedIn) {
    const errText = await page.locator("#login-error-message").textContent().catch(() => "");
    throw new Error(`Login gagal. URL: ${page.url()}. Error: ${errText || "(none)"}`);
  }

  console.log(`  ✅ Login berhasil. URL: ${page.url()}\n`);
}

// ─── Process Level ────────────────────────────────────────────────────────────

async function processLevel(page, level) {
  const jsonPath = `${OUTPUT_DIR}/nihonez-${level.toLowerCase()}.json`;
  console.log(`\n📚 Level ${level} — membaca ${jsonPath}...`);

  let questions;
  try {
    questions = JSON.parse(await readFile(jsonPath, "utf8"));
  } catch (err) {
    console.error(`  ❌ Tidak bisa baca file: ${err.message}`);
    return;
  }

  // Filter soal yang perlu dicek
  const targets = questions.filter((q) => {
    const hasExpl = q.explanation && q.explanation.trim() && q.explanation.trim() !== "Pembahasan belum tersedia";
    if (hasExpl && !FORCE) {
      stats.skippedAlreadyComplete++;
      return false;
    }
    return true;
  });

  stats.totalChecked += questions.length;
  stats.emptyFound   += targets.length;

  console.log(`  Total: ${questions.length} | Kosong/target: ${targets.length} | Akan dilewati: ${questions.length - targets.length}`);

  if (targets.length === 0) {
    console.log(`  ✅ Semua soal ${level} sudah punya pembahasan.`);
    return;
  }

  // Kelompokkan per testUrl agar kita login sekali per halaman
  const byTestUrl = groupBy(targets, (q) => q.testUrl);
  const testUrls  = Object.keys(byTestUrl);
  console.log(`  Test pages yang perlu diproses: ${testUrls.length}`);

  // Build lookup map untuk update cepat
  const questionMap = new Map(questions.map((q) => [q.id, q]));

  let processedCount = 0;

  for (const testUrl of testUrls) {
    const testQuestions = byTestUrl[testUrl];
    const testSlug = testUrl.split("/").filter(Boolean).pop();

    console.log(`\n  [${testUrl}]`);
    console.log(`    Soal kosong di test ini: ${testQuestions.length}`);

    if (DRY_RUN) {
      for (const q of testQuestions) {
        console.log(`    [DRY] Would scrape explanation: ${q.id} | ${q.sectionName} | Q${q.questionNumber}`);
        processedCount++;
        if (LIMIT > 0 && processedCount >= LIMIT) break;
      }
      if (LIMIT > 0 && processedCount >= LIMIT) break;
      continue;
    }

    // Scrape explanations dari halaman ini
    const explanations = await scrapeTestExplanations(page, testUrl, testSlug, level);

    if (!explanations || Object.keys(explanations).length === 0) {
      console.log(`    ⚠️  Tidak ada explanation dari AJAX. Mencoba strategi fallback...`);

      // Strategi fallback: cek DOM halaman setelah render
      const domExplanations = await scrapeExplanationsFromDom(page, testUrl, testQuestions);

      if (!domExplanations || Object.keys(domExplanations).length === 0) {
        // Tidak tersedia dari sumber
        for (const q of testQuestions) {
          const existing = questionMap.get(q.id);
          if (existing) {
            existing.explanationStatus = "unavailable";
            existing.explanationSource  = testUrl;
            existing.explanationScrapedAt = new Date().toISOString();
          }
          stats.unavailableFromSource++;
          failureLog.push({
            question_id: q.id,
            level,
            testUrl,
            section: q.sectionName,
            question_number: q.questionNumber,
            source_url: testUrl,
            failure_reason: "Explanation tidak tersedia dari AJAX atau DOM nihonez",
            last_attempt_at: new Date().toISOString(),
          });
          processedCount++;
          if (LIMIT > 0 && processedCount >= LIMIT) break;
        }
        await saveQuestions(jsonPath, questionMap);
        if (LIMIT > 0 && processedCount >= LIMIT) break;
        await sleep(DELAY_MS);
        continue;
      }

      // Ada explanation dari DOM
      await applyExplanations(domExplanations, testQuestions, questionMap, testUrl, level);
    } else {
      // Ada explanation dari AJAX
      await applyExplanations(explanations, testQuestions, questionMap, testUrl, level);
    }

    // Simpan progress ke JSON setelah tiap test
    await saveQuestions(jsonPath, questionMap);

    for (const q of testQuestions) {
      processedCount++;
      if (LIMIT > 0 && processedCount >= LIMIT) break;
    }

    if (LIMIT > 0 && processedCount >= LIMIT) {
      console.log(`\n  ⏹️  Limit ${LIMIT} tercapai.`);
      break;
    }

    await sleep(DELAY_MS);
  }

  console.log(`\n  ✅ ${level} selesai.`);
}

// ─── Scrape via AJAX ──────────────────────────────────────────────────────────

async function scrapeTestExplanations(page, testUrl, testSlug, level) {
  try {
    await page.goto(testUrl, { waitUntil: "domcontentloaded", timeout: 25000 });
    await sleep(2000);

    // Coba klik start jika ada
    const startSelectors = [
      'button:has-text("Start")', 'button:has-text("Begin")',
      'button:has-text("Take Test")', 'a:has-text("Start Test")',
      ".quiz-start", "#quiz-start",
    ];
    for (const sel of startSelectors) {
      try {
        const el = page.locator(sel).first();
        if (await el.isVisible({ timeout: 1500 })) {
          await el.click();
          await sleep(1500);
          break;
        }
      } catch { /* no start button */ }
    }

    await page.waitForTimeout(1500);

    // Submit AJAX untuk dapat jawaban + explanation
    const resultData = await page.evaluate(async () => {
      if (!window.jlptTestData || !window.testData) return null;

      const formData = new FormData();
      formData.append("action", "submit_jlpt_test");
      formData.append("security", window.jlptTestData.nonce);
      formData.append("test_id", document.querySelector("#test_id")?.value || "");
      formData.append("answers", "{}");
      formData.append("test_slug_in_question_post_type", window.testData.test_slug_in_question_post_type || "");
      formData.append("mode", "practice");
      formData.append("time_spent", "0");

      const response = await fetch(window.jlptTestData.ajaxurl, {
        method: "POST",
        body: formData,
        credentials: "same-origin",
      });
      const payload = await response.json();
      return payload.success ? payload.data?.question_results || null : null;
    }).catch(() => null);

    if (!resultData) return null;

    // Build map: sourceId -> explanation
    // Untuk soal Listening, nihonez tidak mengisi field "explaination" tertulis,
    // tapi AJAX tetap mengembalikan listening_script (transkrip JP) dan
    // listening_script_translation (terjemahan EN) — data asli dari sumber,
    // dipakai sebagai pengganti pembahasan tertulis (bukan karangan).
    const explanationMap = {};
    for (const [sourceId, result] of Object.entries(resultData)) {
      let expl = result.explaination || result.explanation || "";
      if (!expl.trim() && (result.listening_script || result.listening_script_translation)) {
        expl = buildListeningExplanation(result.listening_script, result.listening_script_translation);
      }
      if (expl && expl.trim()) {
        explanationMap[sourceId] = cleanText(expl);
      }
    }

    console.log(`    AJAX berhasil: ${Object.keys(resultData).length} question_results, ${Object.keys(explanationMap).length} ada explanation`);
    return explanationMap;

  } catch (err) {
    console.error(`    ❌ AJAX scrape gagal: ${err.message}`);
    return null;
  }
}

// ─── Scrape via DOM (fallback) ────────────────────────────────────────────────

async function scrapeExplanationsFromDom(page, testUrl, questions) {
  try {
    // Cari elemen .explanation, .answer-explanation, dsb di DOM setelah render
    const domExpl = await page.evaluate(() => {
      const map = {};
      document.querySelectorAll(".question-container[id^='question-']").forEach((qEl) => {
        const sourceId = qEl.id.replace("question-", "");
        // Coba berbagai selector explanation
        const expl =
          qEl.querySelector(".question-explanation, .answer-explanation, .explanation-text, [class*='explanation']")?.textContent?.trim() || "";
        if (expl) map[sourceId] = expl;
      });
      return map;
    }).catch(() => ({}));

    if (Object.keys(domExpl).length > 0) {
      console.log(`    DOM fallback: ${Object.keys(domExpl).length} explanations dari DOM`);
    }
    return domExpl;
  } catch {
    return {};
  }
}

// ─── Apply Explanations ───────────────────────────────────────────────────────

async function applyExplanations(explanationMap, testQuestions, questionMap, testUrl, level) {
  for (const q of testQuestions) {
    const existing = questionMap.get(q.id);
    if (!existing) continue;

    // Cari explanation berdasarkan sourceId dari ID soal
    // Format id: "nihonez-n5-jlpt-n5-mock-test-december-2025-12473"
    // sourceId ada di suffix terakhir setelah slug test
    const sourceId = extractSourceId(q.id, q.testUrl);
    const expl = explanationMap[sourceId] || "";

    if (!expl) {
      // Tidak ditemukan di map ini
      stats.unavailableFromSource++;
      existing.explanationStatus    = "unavailable";
      existing.explanationSource    = testUrl;
      existing.explanationScrapedAt = new Date().toISOString();
      failureLog.push({
        question_id: q.id,
        level,
        section: q.sectionName,
        question_number: q.questionNumber,
        source_url: testUrl,
        failure_reason: "Explanation tidak ada di question_results untuk sourceId: " + sourceId,
        last_attempt_at: new Date().toISOString(),
      });
      continue;
    }

    // Validasi: cek correct answer tidak berubah
    // AJAX result juga mengembalikan correct_answer — cross-check jika kita ambil dari resultData
    // Untuk sekarang kita hanya update explanation, tidak ubah jawaban
    existing.explanation           = expl;
    existing.explanationStatus     = "scraped";
    existing.explanationSource     = testUrl;
    existing.explanationScrapedAt  = new Date().toISOString();

    stats.successfullyFilled++;
    successLog.push({ id: q.id, level, explanationPreview: expl.slice(0, 80) });

    console.log(`    ✅ ${q.id} | Q${q.questionNumber} | ${q.sectionName.slice(0, 20)}`);
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function extractSourceId(questionId, testUrl) {
  // id: "nihonez-n5-jlpt-n5-mock-test-december-2025-12473"
  // testUrl slug: "jlpt-n5-mock-test-december-2025"
  // sourceId: "12473"
  const testSlug = testUrl.split("/").filter(Boolean).pop() || "";
  const prefix   = `nihonez-${testSlug.split("-")[2] || ""}-${testSlug}-`;
  if (questionId.startsWith("nihonez-")) {
    // Lebih reliable: ambil suffix numerik dari akhir id
    const parts = questionId.split("-");
    return parts[parts.length - 1]; // e.g. "12473"
  }
  return questionId;
}

async function saveQuestions(path, questionMap) {
  if (DRY_RUN) return;
  await mkdir(dirname(resolve(path)), { recursive: true });
  const questions = Array.from(questionMap.values());
  await writeFile(path, `${JSON.stringify(questions, null, 2)}\n`, "utf8");
}

async function saveReports() {
  await mkdir(REPORT_DIR, { recursive: true });
  const ts = new Date().toISOString().replace(/[:.]/g, "-");

  // Laporan gagal
  if (failureLog.length > 0) {
    const failPath = `${REPORT_DIR}/failed-${ts}.json`;
    await writeFile(failPath, JSON.stringify(failureLog, null, 2), "utf8");
    console.log(`\n📄 Laporan gagal disimpan: ${failPath}`);
  }

  // Laporan konflik
  if (conflictLog.length > 0) {
    const conflictPath = `${REPORT_DIR}/conflicts-${ts}.json`;
    await writeFile(conflictPath, JSON.stringify(conflictLog, null, 2), "utf8");
    console.log(`📄 Laporan konflik disimpan: ${conflictPath}`);
  }

  // Laporan sukses
  if (successLog.length > 0) {
    const successPath = `${REPORT_DIR}/success-${ts}.json`;
    await writeFile(successPath, JSON.stringify(successLog, null, 2), "utf8");
    console.log(`📄 Laporan sukses disimpan: ${successPath}`);
  }
}

function groupBy(arr, keyFn) {
  return arr.reduce((acc, item) => {
    const key = keyFn(item);
    (acc[key] = acc[key] || []).push(item);
    return acc;
  }, {});
}

function buildListeningExplanation(script, translation) {
  const parts = [];
  if (script && script.trim()) {
    parts.push(`<p><strong>Transkrip Audio (Jepang)</strong></p>${script}`);
  }
  if (translation && translation.trim()) {
    parts.push(`<p><strong>Terjemahan (Inggris)</strong></p><p>${translation}</p>`);
  }
  return parts.join("");
}

function cleanText(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .replace(/\u00a0/g, " ")
    .trim();
}

function parseArgs(argv) {
  const result = {};
  for (const arg of argv) {
    if (arg.startsWith("--")) {
      const [key, value] = arg.slice(2).split("=");
      result[key] = value === undefined ? true : value;
    }
  }
  return result;
}

async function loadEnvFile(path) {
  try {
    const content = await readFile(path, "utf8");
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
      const [key, ...valueParts] = trimmed.split("=");
      const k = key.trim();
      if (k && !process.env[k]) {
        process.env[k] = valueParts.join("=").replace(/^["']|["']$/g, "").trim();
      }
    }
  } catch { /* optional */ }
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
