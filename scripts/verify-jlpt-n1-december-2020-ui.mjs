import fs from "node:fs";
import path from "node:path";
import { chromium, expect } from "@playwright/test";
import nextEnv from "@next/env";
import bcrypt from "bcryptjs";
import postgres from "postgres";

nextEnv.loadEnvConfig(process.cwd());

const BASE_URL = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000";
const USER_ID = "e0200000-0000-4000-8000-000000009001";
const EMAIL = "jlpt.dec2020.verify@example.com";
const PASSWORD = "verify-dec2020";
const QUESTION_ID = "nihonez-n1-jlpt-n1-mock-test-december-2020-9001";
const EXAM_ID = "jlpt-n1-mock-test-december-2020";
const EXPECTED_OPTIONS = ["食料品を自宅まで届けること", "弁当を自宅まで届けること", "車で移動販売を行うこと", "店への移動手段を増やすこと"];
const SCREENSHOT_DIR = path.resolve("scripts/output/jlpt-n1-december-2020-screenshots");

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { prepare: false });
let browser;
let attemptId;
let examAttemptId;

async function cleanup() {
  if (browser) await browser.close();
  await sql`delete from jlpt_mock_exam_attempts where user_id=${USER_ID} and exam_id=${EXAM_ID}`;
  await sql`delete from users where id=${USER_ID}`;
  await sql.end();
}

try {
  const passwordHash = await bcrypt.hash(PASSWORD, 4);
  await sql`insert into users (id, name, email, password_hash, role, allowed_menus, access_expiration_date)
    values (${USER_ID}, 'JLPT December 2020 UI Verify', ${EMAIL}, ${passwordHash}, 'user', '["practice-test"]'::jsonb, '2099-12-31')
    on conflict (email) do update set password_hash=excluded.password_hash, allowed_menus=excluded.allowed_menus, access_expiration_date=excluded.access_expiration_date`;

  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  const csrf = await (await page.request.get(`${BASE_URL}/api/auth/csrf`)).json();
  const login = await page.request.post(`${BASE_URL}/api/auth/callback/credentials`, {
    form: { csrfToken: csrf.csrfToken, email: EMAIL, password: PASSWORD, redirect: "false", json: "true" },
    maxRedirects: 0,
    failOnStatusCode: false,
  });
  expect([200, 302]).toContain(login.status());

  await page.goto(`${BASE_URL}/jlpt-exam`);
  await page.getByRole("button", { name: "N1" }).click();
  await page.getByPlaceholder("Contoh: December 2025").fill("December 2020");
  const card = page.locator("article").filter({ hasText: /December 2020/ });
  await expect(card).toHaveCount(1);
  await page.getByRole("button", { name: "Mode Latihan" }).click();
  await card.getByRole("button", { name: "Mulai", exact: true }).click();
  await page.waitForURL(/\/jlpt-exam\/attempt\/[0-9a-f-]+/);
  attemptId = page.url().split("/").at(-1);
  await expect(page.getByText("Mode Latihan", { exact: true })).toBeVisible();

  const [snapshot] = await sql`select options, options_html, correct_answer, explanation, audio_url
    from jlpt_mock_exam_attempt_questions where attempt_id=${attemptId} and source_question_id=${QUESTION_ID}`;
  expect(snapshot.options).toEqual(EXPECTED_OPTIONS);
  expect(snapshot.correct_answer).toBe("C");
  expect(snapshot.audio_url).toBe(`/api/jlpt-exam/media/${QUESTION_ID}/audio/0`);
  expect(snapshot.explanation).toContain("<h2>Transkrip Audio</h2>");
  expect(snapshot.explanation).toContain("<h2>Terjemahan Indonesia</h2>");

  const targetNavButton = page.locator("button").filter({ hasText: /^7$/ }).last();
  await expect(targetNavButton).toBeVisible({ timeout: 30_000 });
  await targetNavButton.click();
  const renderedC = snapshot.options_html?.[2] ?? snapshot.options[2];
  const renderedOptionsMatch = JSON.stringify(snapshot.options_html) === JSON.stringify(EXPECTED_OPTIONS);
  await expect(page.getByRole("radio", { name: new RegExp(`^C\\s+${renderedC}$`) })).toBeVisible();
  await page.getByRole("radio", { name: new RegExp(`^C\\s+${renderedC}$`) }).click();
  await expect(page.getByText("Jawaban tersimpan")).toBeVisible();
  page.once("dialog", (dialog) => dialog.accept());
  await page.getByRole("button", { name: "Submit Latihan" }).click();
  await expect(page.getByText("Review Hasil")).toBeVisible();

  const answer = page.getByLabel("Jawaban benar");
  await expect(answer).toContainText("C. 車で移動販売を行うこと");
  await expect(answer).not.toContainText("弁当を自宅まで届けること");
  await expect(page.getByText(/langsung menunjuk mobil bermuatan barang/i)).toBeVisible();
  expect(await page.locator("script").filter({ hasText: /bad|window\.__xss/ }).count()).toBe(0);

  const transcriptSummary = page.locator("summary").filter({ hasText: "Transkrip Audio" });
  const translationSummary = page.locator("summary").filter({ hasText: "Terjemahan Indonesia" });
  await transcriptSummary.click();
  await expect(page.getByText(/商品を載せた車が定期的に住宅街を回る/)).toBeVisible();
  await translationSummary.focus();
  await translationSummary.press("Enter");
  await expect(page.getByText(/mobil bermuatan barang yang berkeliling secara berkala/i)).toBeVisible();

  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, "question-9001-desktop.png"), fullPage: true });

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(answer).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(1);
  await page.screenshot({ path: path.join(SCREENSHOT_DIR, "question-9001-mobile.png"), fullPage: true });

  const practiceAttemptId = attemptId;
  await sql`delete from jlpt_mock_exam_attempts where id=${practiceAttemptId} and user_id=${USER_ID}`;
  attemptId = undefined;
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(`${BASE_URL}/jlpt-exam`);
  await page.getByRole("button", { name: "N1" }).click();
  await page.getByPlaceholder("Contoh: December 2025").fill("December 2020");
  const examCard = page.locator("article").filter({ hasText: /December 2020/ });
  await page.getByRole("button", { name: "Mode Ujian" }).click();
  await examCard.getByRole("button", { name: "Mulai", exact: true }).click();
  await page.waitForURL(/\/jlpt-exam\/attempt\/[0-9a-f-]+/);
  examAttemptId = page.url().split("/").at(-1);
  await expect(page.getByText("Mode Ujian", { exact: true })).toBeVisible();
  const [examSnapshot] = await sql`select options, options_html, correct_answer
    from jlpt_mock_exam_attempt_questions where attempt_id=${examAttemptId} and source_question_id=${QUESTION_ID}`;
  expect(examSnapshot.options).toEqual(EXPECTED_OPTIONS);
  expect(examSnapshot.options_html).toEqual(EXPECTED_OPTIONS);
  expect(examSnapshot.correct_answer).toBe("C");

  console.log(JSON.stringify({
    result: renderedOptionsMatch ? "passed" : "failed-options-html-mismatch",
    practice_attempt_id: practiceAttemptId,
    exam_attempt_id: examAttemptId,
    practice_snapshot_options: snapshot.options,
    practice_snapshot_options_html: snapshot.options_html,
    exam_snapshot_options: examSnapshot.options,
    exam_snapshot_options_html: examSnapshot.options_html,
    correct_answer: snapshot.correct_answer,
    desktop: path.join(SCREENSHOT_DIR, "question-9001-desktop.png"),
    mobile: path.join(SCREENSHOT_DIR, "question-9001-mobile.png"),
    horizontal_overflow_px: overflow,
    fixture_cleanup: "pending-finally",
  }, null, 2));
  if (!renderedOptionsMatch) throw new Error("Future attempt UI still renders stale options_html order for question 9001");
} finally {
  await cleanup();
}
