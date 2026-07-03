/**
 * scrape-nihonez-jlpt.mjs
 *
 * Playwright-based scraper untuk soal JLPT N1–N5 dari nihonez.com
 * Output: scripts/output/nihonez-{level}.json per level
 *
 * Usage:
 *   node scripts/scrape-nihonez-jlpt.mjs
 *   NIHONEZ_LEVELS=N5 node scripts/scrape-nihonez-jlpt.mjs
 *   NIHONEZ_LEVELS=N5 NIHONEZ_LIMIT=3 node scripts/scrape-nihonez-jlpt.mjs
 *   NIHONEZ_INSPECT=1 node scripts/scrape-nihonez-jlpt.mjs   (save raw HTML for debugging)
 *
 * Env vars (can also be in .env / .env.local):
 *   NIHONEZ_EMAIL         Login email
 *   NIHONEZ_PASSWORD      Login password
 *   NIHONEZ_LEVELS        Comma-separated levels to scrape, default: N5,N4,N3,N2,N1
 *   NIHONEZ_LIMIT         Max test pages per level (0 = unlimited)
 *   NIHONEZ_DELAY_MS      Delay between page navigations in ms (default: 1500)
 *   NIHONEZ_INSPECT       Set to "1" to save raw HTML of each test page
 *   NIHONEZ_RESUME        Set to "0" to re-scrape already saved questions
 *   NIHONEZ_HEADLESS      Set to "0" to show browser window (default: headless)
 */

import { chromium } from "playwright";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";

// ─── Config ────────────────────────────────────────────────────────────────

await loadEnvFile(".env");
await loadEnvFile(".env.local");

const BASE_URL = "https://nihonez.com";
const EMAIL = process.env.NIHONEZ_EMAIL;
const PASSWORD = process.env.NIHONEZ_PASSWORD;
const LEVELS = listEnv("NIHONEZ_LEVELS", ["N5", "N4", "N3", "N2", "N1"]);
const LIMIT = Number(process.env.NIHONEZ_LIMIT || "0");
const DELAY_MS = Number(process.env.NIHONEZ_DELAY_MS || "1500");
const INSPECT = process.env.NIHONEZ_INSPECT === "1";
const RESUME = process.env.NIHONEZ_RESUME !== "0";
const HEADLESS = process.env.NIHONEZ_HEADLESS !== "0";
const OUTPUT_DIR = "scripts/output";

console.log(`Nihonez JLPT Scraper`);
console.log(`Levels: ${LEVELS.join(", ")} | Limit: ${LIMIT || "unlimited"} | Headless: ${HEADLESS}`);

if (!EMAIL || !PASSWORD) {
  throw new Error("Missing NIHONEZ_EMAIL or NIHONEZ_PASSWORD in .env / .env.local");
}

// ─── Main ───────────────────────────────────────────────────────────────────

const browser = await chromium.launch({ headless: HEADLESS });
const context = await browser.newContext({
  userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  locale: "ja-JP,ja;q=0.9,en;q=0.8",
});
const page = await context.newPage();

try {
  // Step 1: Login
  await login(page);

  // Step 2: Scrape each level
  for (const level of LEVELS) {
    await scrapeLevel(page, level);
  }

  console.log(`\n✅ All levels done. Output saved to ${OUTPUT_DIR}/`);
} finally {
  await browser.close();
}

// ─── Login ──────────────────────────────────────────────────────────────────

async function login(page) {
  console.log(`\n🔐 Logging in as ${EMAIL}...`);

  await page.goto(`${BASE_URL}/login/`, { waitUntil: "domcontentloaded" });
  await sleep(2000);

  // nihonez.com uses a custom JS-based login form (not standard WordPress)
  // Form: #email-login-form
  // Email: #email-input
  // Password: #password-input
  // Submit: button[type="submit"] inside the form

  // Fill email
  const emailInput = page.locator('#email-input').first();
  await emailInput.waitFor({ state: 'visible', timeout: 10000 });
  await emailInput.fill(EMAIL);
  console.log(`  Filled email (#email-input)`);

  // Fill password
  const passwordInput = page.locator('#password-input').first();
  await passwordInput.waitFor({ state: 'visible', timeout: 5000 });
  await passwordInput.fill(PASSWORD);
  console.log(`  Filled password (#password-input)`);

  // Submit — nihonez uses AJAX login so we wait for URL change or success indicator
  const submitBtn = page.locator('#email-login-form button[type="submit"]').first();
  await submitBtn.waitFor({ state: 'visible', timeout: 5000 });

  await submitBtn.click();
  console.log(`  Clicked submit button`);

  // Firebase first obtains an ID token, then exchanges it for a WordPress
  // session and reloads this same URL. Waiting for a URL change races too
  // early because a successful login remains on /login/ during the exchange.
  try {
    await page.waitForFunction(() => {
      const error = document.querySelector('#login-error-message');
      const authenticated = window.authenVariable?.isAuthenticated;
      const loginLink = document.querySelector('a[href*="/login"]');
      return Boolean(authenticated) ||
        Boolean(error && getComputedStyle(error).display !== 'none' && error.textContent?.trim()) ||
        !loginLink;
    }, { timeout: 60000 });
  } catch {
    // The final verification below produces a useful snapshot and error.
  }

  await sleep(1000);

  // Verify login
  const currentUrl = page.url();
  const pageContent = await page.content().catch(() => "");
  const isLoggedIn =
    await page.evaluate(() => Boolean(window.authenVariable?.isAuthenticated)).catch(() => false) ||
    !currentUrl.includes("/login") ||
    pageContent.includes('class="logged-in"') ||
    pageContent.includes('logout') ||
    pageContent.includes('my-account') ||
    pageContent.includes('dashboard');

  if (!isLoggedIn) {
    // Check for error messages
    const errorText = await page.locator('#login-error-message').textContent().catch(() => '');
    await saveDebugSnapshot(page, 'login-failed');
    throw new Error(`Login failed. URL: ${currentUrl}. Error: ${errorText || '(none)'}`);
  }

  console.log(`  ✅ Logged in. URL: ${currentUrl}`);
}

// ─── Level Scraper ──────────────────────────────────────────────────────────

async function scrapeLevel(page, level) {
  const outputPath = `${OUTPUT_DIR}/nihonez-${level.toLowerCase()}.json`;
  const existingQuestions = RESUME ? await readExistingQuestions(outputPath) : [];
  const questionMap = new Map(existingQuestions.map((q) => [q.id, q]));

  console.log(`\n📚 Scraping JLPT ${level} (${existingQuestions.length} already saved)...`);

  // Discover all test page URLs for this level
  const testPages = await discoverTestPages(page, level);
  console.log(`  Found ${testPages.length} test pages for ${level}`);

  const selectedPages = LIMIT > 0 ? testPages.slice(0, LIMIT) : testPages;

  let pageIndex = 0;
  for (const testMeta of selectedPages) {
    pageIndex++;
    console.log(`\n  [${pageIndex}/${selectedPages.length}] ${testMeta.title}`);
    console.log(`  URL: ${testMeta.url}`);

    // Check if all questions from this test are already scraped
    const alreadyScraped = existingQuestions.some((q) => q.testUrl === testMeta.url);
    if (RESUME && alreadyScraped) {
      console.log(`  ⏭ Skipped (already in output)`);
      continue;
    }

    try {
      const questions = await scrapeTestPage(page, testMeta);
      console.log(`  → Extracted ${questions.length} questions`);
      if (questions.length === 0) {
        await saveDebugSnapshot(page, `empty-${level}-${pageIndex}`);
      }
      for (const q of questions) {
        questionMap.set(q.id, q);
      }
      await saveQuestions(outputPath, questionMap);
      await sleep(DELAY_MS);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`  ❌ Failed: ${msg}`);
      await saveDebugSnapshot(page, `error-${level}-${pageIndex}`);
    }
  }

  const total = questionMap.size;
  console.log(`\n  ✅ ${level} done: ${total} total questions → ${outputPath}`);
}

// ─── Discover Test Pages ────────────────────────────────────────────────────

async function discoverTestPages(page, level) {
  const testPages = [];
  const seen = new Set();

  const listingUrl = `${BASE_URL}/jlpt-${level.toLowerCase()}-test/`;
  console.log(`  Using listing URL: ${listingUrl}`);

  // Paginate through the listing to find all test post links
  let currentPage = 1;
  let hasMore = true;

  while (hasMore) {
    const pageUrl = currentPage === 1 ? listingUrl : `${listingUrl}page/${currentPage}/`;
    console.log(`  Listing page ${currentPage}: ${pageUrl}`);

    try {
      await page.goto(pageUrl, { waitUntil: "domcontentloaded", timeout: 15000 });
      await sleep(800);
    } catch {
      break;
    }

    // Extract post links from listing page
    const links = await page.evaluate(() => {
      const anchors = Array.from(document.querySelectorAll('a[href*="/jlpt-test/"]'));
      return anchors.map((a) => ({
        href: a.href,
        text: a.closest('article, [class*="card"], [class*="test"]')?.querySelector('h2, h3')?.textContent?.trim()
          || a.textContent?.trim() || "",
      })).filter((l) => /nihonez\.com\/jlpt-test\/[^/]+\/?$/.test(l.href));
    });

    let foundOnThisPage = 0;

    for (const link of links) {
      if (seen.has(link.href)) continue;
      // Filter by level keyword in URL or title
      const matchesLevel = `${link.href} ${link.text}`.toLowerCase().includes(level.toLowerCase());
      if (!matchesLevel) continue;

      seen.add(link.href);
      testPages.push({ url: link.href, title: link.text, level });
      foundOnThisPage++;
    }

    console.log(`  → Found ${foundOnThisPage} new ${level} test links on listing page ${currentPage}`);

    // Check for next page
    const hasNextPage = await page.evaluate(() => {
      return !!document.querySelector('.nav-previous a, .pagination a[rel="next"], a.next.page-numbers, .next a');
    });

    if (!hasNextPage || foundOnThisPage === 0) {
      hasMore = false;
    } else {
      currentPage++;
    }

    await sleep(500);
  }

  return testPages;
}

// ─── Scrape Test Page ────────────────────────────────────────────────────────

async function scrapeTestPage(page, meta) {
  await page.goto(meta.url, { waitUntil: "domcontentloaded", timeout: 20000 });
  await sleep(2000);

  // Save raw HTML for inspection if requested
  if (INSPECT) {
    const html = await page.content();
    const slug = meta.url.replace(/https?:\/\/[^/]+/, "").replace(/[^a-zA-Z0-9]/g, "-");
    await writeRaw(`${OUTPUT_DIR}/raw${slug}.html`, html);
  }

  // Try to click "Start" or "Take Test" button if present
  const startSelectors = [
    'button:has-text("Start")',
    'button:has-text("Begin")',
    'button:has-text("Take Test")',
    'a:has-text("Start Test")',
    '.quiz-start',
    '#quiz-start',
    'input[type="submit"][value*="Start"]',
    'button:has-text("Practice")',
  ];

  for (const sel of startSelectors) {
    try {
      const el = page.locator(sel).first();
      if (await el.isVisible({ timeout: 1500 })) {
        await el.click();
        await sleep(2000);
        console.log(`  Clicked start button: ${sel}`);
        break;
      }
    } catch {
      // no start button, continue
    }
  }

  // Try to reveal all answers (click "Show Answer" buttons if they exist)
  try {
    const showAnswerButtons = page.locator(
      'button:has-text("Show Answer"), button:has-text("Answer"), .show-answer, [data-action="reveal"]'
    );
    const count = await showAnswerButtons.count();
    if (count > 0) {
      for (let i = 0; i < count; i++) {
        await showAnswerButtons.nth(i).click().catch(() => {});
        await sleep(200);
      }
      console.log(`  Clicked ${count} "Show Answer" buttons`);
    }
  } catch {
    // not all sites have this
  }

  // Wait for question content to be rendered
  await page.waitForTimeout(1500);

  if (INSPECT) {
    const slug = meta.url.replace(/https?:\/\/[^/]+/, "").replace(/[^a-zA-Z0-9]/g, "-");
    await writeRaw(`${OUTPUT_DIR}/raw${slug}-interactive.html`, await page.content());
  }

  // Nihonez returns answer keys and explanations from its normal submission
  // endpoint. Submit an unanswered practice attempt, then combine that response
  // with the question markup already rendered in the page.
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

  // Extract questions using multiple strategies
  const questions = await page.evaluate(({ pageUrl, resultData }) => {
    function tryNihonezTest() {
      const containers = Array.from(document.querySelectorAll(".question-container[id^='question-']"));
      if (!containers.length) return null;

      return containers.map((qEl, index) => {
        const sourceId = qEl.id.replace("question-", "");
        const result = resultData?.[sourceId] || {};
        const options = Array.from(qEl.querySelectorAll(".answer-choice .choice-text-furigana, .answer-choice .choice-text"))
          .map((option) => option.textContent?.trim() || "")
          .filter(Boolean);
        const sectionEl = qEl.closest("[id^='section-']");
        const sectionIndex = sectionEl?.id.match(/^section-(\d+)$/)?.[1];
        const sectionTitle = sectionIndex == null
          ? "General"
          : document.querySelector(`.section-title[data-section-index="${sectionIndex}"]`)?.getAttribute("title")?.trim() || "General";
        const correctIndex = Number(result.correct_answer);
        const questionImages = Array.from(qEl.querySelectorAll("img"))
          .map((img) => img.src)
          .filter(Boolean);
        const subsection = qEl.closest(".test-subsection");
        const audioUrl = subsection?.querySelector("audio source, audio[src]")?.src || null;

        return {
          sourceId,
          questionNumber: Number(qEl.querySelector(".question-order")?.textContent?.trim()) || index + 1,
          questionText: qEl.querySelector(".question-content")?.textContent?.trim() || "",
          options,
          correctAnswer: correctIndex >= 1 && correctIndex <= 26 ? String.fromCharCode(64 + correctIndex) : "",
          explanation: result.explaination || result.explanation || "",
          sectionName: sectionTitle,
          imageUrls: questionImages,
          audioUrl,
          strategy: "nihonez-test",
        };
      }).filter((question) => question.questionText && question.options.length >= 2);
    }
    // ─── Strategy 1: HD Quiz plugin ─────────────────────────────────────
    function tryHdQuiz() {
      const containers = document.querySelectorAll(".hd_quiz, .hd-quiz, [class*='hdq_']");
      if (containers.length === 0) return null;
      const results = [];
      let qNum = 0;

      document.querySelectorAll(".hd_question_container, .hdq_question_wrap, [class*='hdq_question']").forEach((qEl) => {
        qNum++;
        const questionText = qEl.querySelector(".hd_question, .hdq_question, .question_text, .hd-question")?.textContent?.trim() || "";
        const options = [];
        qEl.querySelectorAll(".hd_option, .hdq_option, .hd-option, input[name*='answer'] + label").forEach((opt) => {
          options.push(opt.textContent?.trim() || "");
        });
        const correctEl = qEl.querySelector(".hd_correct, .hdq_correct, [class*='correct'], .correct-answer");
        const correctAnswer = correctEl?.textContent?.trim() || "";
        const explanation = qEl.querySelector(".hd_explanation, .hdq_explanation, .explanation, .answer-explanation")?.textContent?.trim() || "";
        const sectionEl = qEl.closest("[class*='section'], [data-section]");
        const sectionName = sectionEl?.getAttribute("data-section") || sectionEl?.querySelector("h2, h3, h4")?.textContent?.trim() || "General";

        if (questionText && options.length > 0) {
          results.push({ questionNumber: qNum, questionText, options, correctAnswer, explanation, sectionName, strategy: "hdquiz" });
        }
      });
      return results.length > 0 ? results : null;
    }

    // ─── Strategy 2: WordPress Quiz Cat plugin ───────────────────────────
    function tryQuizCat() {
      const containers = document.querySelectorAll(".qcat-quiz-container, .quiz-container, #qcat-quiz");
      if (containers.length === 0) return null;
      const results = [];
      let qNum = 0;

      document.querySelectorAll(".qcat-question, .quiz-question").forEach((qEl) => {
        qNum++;
        const questionText = qEl.querySelector(".qcat-question-text, .question-text, p")?.textContent?.trim() || "";
        const options = [];
        qEl.querySelectorAll(".qcat-answer, .answer-option, li").forEach((opt) => {
          options.push(opt.textContent?.trim() || "");
        });
        const correctEl = qEl.querySelector(".qcat-correct, [class*='correct']");
        const correctAnswer = correctEl?.textContent?.trim() || "";
        const explanation = qEl.querySelector(".qcat-explanation, .explanation")?.textContent?.trim() || "";
        if (questionText && options.length > 0) {
          results.push({ questionNumber: qNum, questionText, options, correctAnswer, explanation, sectionName: "General", strategy: "quizcat" });
        }
      });
      return results.length > 0 ? results : null;
    }

    // ─── Strategy 3: WP Quiz Pro plugin ─────────────────────────────────
    function tryWpQuizPro() {
      const containers = document.querySelectorAll(".wpq_quiz_area, #wpq_quiz, [class*='wpq_']");
      if (containers.length === 0) return null;
      const results = [];
      let qNum = 0;

      document.querySelectorAll(".wpq_question, [class*='wpq_question']").forEach((qEl) => {
        qNum++;
        const questionText = qEl.querySelector(".wpq_question_title, .question_title")?.textContent?.trim() || "";
        const options = [];
        qEl.querySelectorAll(".wpq_answer, .answer_option").forEach((opt) => {
          options.push(opt.textContent?.trim() || "");
        });
        const correctEl = qEl.querySelector(".wpq_correct, .correct_answer");
        const correctAnswer = correctEl?.textContent?.trim() || "";
        const explanation = qEl.querySelector(".wpq_explanation, .explanation")?.textContent?.trim() || "";
        if (questionText && options.length > 0) {
          results.push({ questionNumber: qNum, questionText, options, correctAnswer, explanation, sectionName: "General", strategy: "wpquizpro" });
        }
      });
      return results.length > 0 ? results : null;
    }

    // ─── Strategy 4: Generic ol/ul structure (common for JLPT sites) ────
    function tryGenericOlStructure() {
      const results = [];
      let qNum = 0;

      // Look for numbered questions in various formats
      const questionPatterns = [
        ".question", ".quiz-question", ".exam-question",
        "[class*='question']", "[id*='question']",
        ".entry-content ol > li", ".entry-content .question-block",
        "div[data-question]", "article .question",
      ];

      for (const pattern of questionPatterns) {
        const els = document.querySelectorAll(pattern);
        if (els.length < 2) continue; // need at least 2 questions to be meaningful

        els.forEach((qEl) => {
          qNum++;
          // Skip if this element contains other question elements (it's a wrapper)
          if (qEl.querySelector(".question, [class*='question']")) return;

          const questionText = qEl.querySelector("p, .question-text, .question-title, h3, h4")?.textContent?.trim() ||
                               qEl.textContent?.split("\n")[0]?.trim() || "";
          const options = [];
          qEl.querySelectorAll("li, .option, .answer, [class*='option'], [class*='answer']").forEach((opt) => {
            const text = opt.textContent?.trim() || "";
            if (text.length > 0 && text.length < 500) options.push(text);
          });
          const correctEl = qEl.querySelector(".correct, [class*='correct'], .right, [aria-selected='true']");
          const correctAnswer = correctEl?.textContent?.trim() || "";
          const explanation = qEl.querySelector(".explanation, .rationale, [class*='explanation'], .answer-detail")?.textContent?.trim() || "";
          const sectionHeader = findSectionHeader(qEl);

          if (questionText.length > 5 && options.length >= 2) {
            results.push({ questionNumber: qNum, questionText, options, correctAnswer, explanation, sectionName: sectionHeader, strategy: `generic:${pattern}` });
          }
        });

        if (results.length > 0) return results;
      }
      return null;
    }

    // ─── Strategy 5: JSON-LD / embedded data in script tags ────────────
    function tryEmbeddedJson() {
      const results = [];
      document.querySelectorAll("script[type='application/json'], script[data-quiz]").forEach((script) => {
        try {
          const data = JSON.parse(script.textContent || "{}");
          const questions = data.questions || data.quiz?.questions || data.data?.questions || [];
          questions.forEach((q, i) => {
            const questionText = q.question || q.title || q.text || "";
            const options = (q.answers || q.choices || q.options || []).map((a) =>
              typeof a === "string" ? a : a.text || a.answer || String(a)
            );
            const correctAnswer = q.correct_answer || q.correct || q.answer || "";
            const explanation = q.explanation || q.rationale || q.feedback || "";
            if (questionText && options.length > 0) {
              results.push({ questionNumber: i + 1, questionText, options, correctAnswer, explanation, sectionName: q.section || q.category || "General", strategy: "json" });
            }
          });
        } catch {
          // not valid JSON
        }
      });
      return results.length > 0 ? results : null;
    }

    // ─── Strategy 6: Table-based (some Japanese quiz sites use tables) ───
    function tryTableBased() {
      const tables = document.querySelectorAll(".entry-content table, article table");
      if (tables.length === 0) return null;
      const results = [];

      tables.forEach((table) => {
        const rows = table.querySelectorAll("tr");
        let qNum = 0;
        rows.forEach((row) => {
          const cells = row.querySelectorAll("td, th");
          if (cells.length >= 2) {
            const firstCell = cells[0].textContent?.trim() || "";
            const secondCell = cells[1].textContent?.trim() || "";
            // Detect if first cell looks like a question number or question text
            if (/^\d+[.．。]/.test(firstCell) || firstCell.includes("問題") || firstCell.includes("question")) {
              qNum++;
              results.push({ questionNumber: qNum, questionText: secondCell, options: [], correctAnswer: "", explanation: "", sectionName: "General", strategy: "table" });
            }
          }
        });
      });

      return results.length > 0 ? results : null;
    }

    // ─── Strategy 7: Nihonez-specific selectors ──────────────────────────
    function tryNihonezSpecific() {
      // Try to detect specific nihonez quiz structure by looking at all quiz-related elements
      const results = [];
      let qNum = 0;

      // Look for any elements with quiz-related classes
      const possibleContainers = document.querySelectorAll(
        '[class*="quiz"], [class*="test"], [class*="exam"], [class*="question"], [id*="quiz"], [id*="test"]'
      );

      if (possibleContainers.length === 0) return null;

      // Group them by section headers
      let currentSection = "General";
      const allElements = Array.from(document.querySelectorAll(".entry-content *"));

      allElements.forEach((el) => {
        // Detect section headers
        if (["H2", "H3", "H4"].includes(el.tagName)) {
          const headerText = el.textContent?.trim() || "";
          if (headerText.length > 0 && headerText.length < 100) {
            currentSection = headerText;
          }
        }

        // Detect question blocks
        const className = el.className || "";
        const isQuestionBlock = className.includes("question") || className.includes("quiz") ||
                                 el.getAttribute("id")?.includes("question") || el.getAttribute("data-type") === "question";

        if (isQuestionBlock && !el.querySelector("[class*='question']")) {
          qNum++;
          const questionText = el.querySelector("p, .text, h3, h4")?.textContent?.trim() || el.textContent?.trim().split("\n")[0] || "";
          const options = [];
          el.querySelectorAll("li, .option, input[type='radio'] + label, input[type='checkbox'] + label").forEach((opt) => {
            const text = opt.textContent?.trim();
            if (text && text.length < 300) options.push(text);
          });
          const correct = el.querySelector(".correct, [class*='correct'], [data-correct]");
          const correctAnswer = correct?.textContent?.trim() || "";
          const explanation = el.querySelector(".explanation, [class*='explanation'], .rationale")?.textContent?.trim() || "";

          if (questionText.length > 5 && options.length >= 2) {
            results.push({ questionNumber: qNum, questionText, options, correctAnswer, explanation, sectionName: currentSection, strategy: "nihonez-specific" });
          }
        }
      });

      return results.length > 0 ? results : null;
    }

    // ─── Helper: find nearest section header ─────────────────────────────
    function findSectionHeader(el) {
      let current = el;
      while (current && current !== document.body) {
        const prev = current.previousElementSibling;
        if (prev && ["H1", "H2", "H3", "H4", "H5"].includes(prev.tagName)) {
          return prev.textContent?.trim() || "General";
        }
        current = current.parentElement;
      }
      return "General";
    }

    // ─── Run strategies in order ──────────────────────────────────────────
    const strategies = [
      tryNihonezTest,
      tryEmbeddedJson,
      tryHdQuiz,
      tryWpQuizPro,
      tryQuizCat,
      tryNihonezSpecific,
      tryGenericOlStructure,
      tryTableBased,
    ];

    let extractedQuestions = null;
    let usedStrategy = "none";

    for (const strategy of strategies) {
      try {
        const result = strategy();
        if (result && result.length > 0) {
          extractedQuestions = result;
          usedStrategy = result[0]?.strategy || strategy.name;
          break;
        }
      } catch (err) {
        console.error(`Strategy ${strategy.name} failed:`, err);
      }
    }

    // ─── Page metadata ─────────────────────────────────────────────────────
    const pageTitle = document.title || document.querySelector("h1")?.textContent?.trim() || "";
    const imageUrls = Array.from(document.querySelectorAll(".entry-content img, .quiz-image img, [class*='question'] img"))
      .map((img) => img.src)
      .filter((src) => src && !src.includes("data:"));
    const audioUrls = Array.from(document.querySelectorAll("audio source, audio[src]"))
      .map((a) => a.src || a.getAttribute("src"))
      .filter(Boolean);

    return {
      pageTitle,
      pageUrl,
      imageUrls,
      audioUrls,
      questions: extractedQuestions || [],
      usedStrategy,
      questionCount: extractedQuestions?.length || 0,
      // Include raw selectors found for debugging
      debugInfo: {
        hasHdQuiz: !!document.querySelector(".hd_quiz, [class*='hdq_']"),
        hasQuizCat: !!document.querySelector(".qcat-quiz-container"),
        hasWpQuizPro: !!document.querySelector("[class*='wpq_']"),
        hasGenericQuiz: !!document.querySelector("[class*='quiz'], [class*='question']"),
        bodyClasses: document.body.className,
        entryContentChildCount: document.querySelectorAll(".entry-content > *").length,
      },
    };
  }, { pageUrl: meta.url, resultData });

  console.log(`  Strategy used: ${questions.usedStrategy} | Questions found: ${questions.questionCount}`);
  if (questions.debugInfo) {
    console.log(`  Debug: ${JSON.stringify(questions.debugInfo)}`);
  }

  if (questions.questions.length === 0) {
    console.warn(`  ⚠️  No questions extracted. Consider running with NIHONEZ_INSPECT=1 to save raw HTML.`);
    if (INSPECT) {
      const html = await page.content();
      const slug = meta.url.replace(/https?:\/\/[^/]+/, "").replace(/[^a-zA-Z0-9]/g, "-");
      await writeRaw(`${OUTPUT_DIR}/raw${slug}.html`, html);
    }
    return [];
  }

  // ─── Normalize & Build output objects ────────────────────────────────────
  const testSlug = meta.url.split("/").filter(Boolean).pop() || "unknown";
  const levelLabel = meta.level; // e.g. "N5"

  return questions.questions.map((q, i) => {
    const questionNum = q.questionNumber || i + 1;
    const sourceKey = q.sourceId || `q${String(i + 1).padStart(3, "0")}`;
    const id = `nihonez-${levelLabel.toLowerCase()}-${testSlug}-${sourceKey}`;

    // Normalize options to clean strings
    const cleanedOptions = (q.options || []).map((opt) => cleanText(opt)).filter(Boolean);

    // Determine correct answer index (A/B/C/D or full text)
    let correctAnswer = cleanText(q.correctAnswer || "");
    const questionImageUrls = (q.imageUrls || []).filter(Boolean);
    const questionAudioUrl = q.audioUrl || null;

    return {
      id,
      testName: cleanText(questions.pageTitle || meta.title),
      testUrl: meta.url,
      level: levelLabel,
      sectionName: cleanText(q.sectionName || "General"),
      questionNumber: questionNum,
      questionText: cleanText(q.questionText),
      options: cleanedOptions,
      correctAnswer,
      explanation: cleanText(q.explanation || ""),
      imageUrls: questionImageUrls.length > 0 ? questionImageUrls : null,
      audioUrl: questionAudioUrl || null,
      scrapedAt: new Date().toISOString(),
    };
  });
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function cleanText(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .replace(/\u00a0/g, " ")
    .trim();
}

async function readExistingQuestions(path) {
  try {
    const content = await readFile(path, "utf8");
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveQuestions(path, questionMap) {
  await mkdir(dirname(resolve(path)), { recursive: true });
  const questions = Array.from(questionMap.values());
  await writeFile(path, `${JSON.stringify(questions, null, 2)}\n`, "utf8");
}

async function writeRaw(path, content) {
  await mkdir(dirname(resolve(path)), { recursive: true });
  await writeFile(path, content, "utf8");
}

async function saveDebugSnapshot(page, name) {
  try {
    const snapshotDir = `${OUTPUT_DIR}/debug`;
    await mkdir(snapshotDir, { recursive: true });
    await page.screenshot({ path: `${snapshotDir}/${name}.png`, fullPage: true }).catch(() => {});
    const html = await page.content().catch(() => "");
    if (html) await writeFile(`${snapshotDir}/${name}.html`, html, "utf8");
    console.log(`  📸 Debug snapshot saved: ${snapshotDir}/${name}`);
  } catch {
    // ignore debug snapshot errors
  }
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
  } catch {
    // optional env file
  }
}

function listEnv(name, fallback) {
  const raw = process.env[name];
  if (!raw) return fallback;
  return raw.split(",").map((v) => v.trim()).filter(Boolean);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
