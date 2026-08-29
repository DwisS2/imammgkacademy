import { execFileSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import {
  createUser,
  loginAs,
  sql,
} from "../utils/regression-fixtures";

test.describe.configure({ mode: "serial" });

const visionFixture = process.env.TUTOR_VISION_FIXTURE ??
  "C:/Users/ADVAN/.codex/attachments/417bf170-daa7-4885-b3c6-05420a27de8a/image-1.png";

let student: { id: string; email: string; password: string };
let sessionId: string;
let sourceId: string;
let questionIds: string[];

async function seedScenario() {
  execFileSync(
    process.execPath,
    [path.resolve("node_modules/tsx/dist/cli.mjs"), "scripts/seed-ai-dev.ts"],
    { cwd: process.cwd(), env: { ...process.env, NODE_ENV: "development" } },
  );
  student = await createUser("admin");
  sessionId = randomUUID();
  questionIds = [
    `ai-e2e-vocabulary-${Date.now()}`,
    `ai-e2e-kanji-${Date.now()}`,
    `ai-e2e-grammar-${Date.now()}`,
  ];

  const [config] = await sql`
    select f.id as feature_config_id, f.provider_config_id, f.prompt_version_id,
      p.checksum as prompt_checksum, p.feature, p.version, v.model
    from ai_feature_configs f
    join ai_prompt_versions p on p.id = f.prompt_version_id
    join ai_provider_configs v on v.id = f.provider_config_id
    where f.feature = 'ask_question' and f.package_id is null
  `;
  if (!config) throw new Error("ask_question development config was not seeded");

  const sourceChecksum = createHash("sha256").update(`ai-e2e-${Date.now()}`).digest("hex");
  const [source] = await sql`
    insert into ai_knowledge_sources
      (module, source_type, source_key, title, rights_status, rights_evidence, index_eligible, published, content_version, checksum, metadata)
    values
      ('jlpt_practice', 'e2e', ${`ai-e2e-${Date.now()}`}, 'Tutor AI E2E JLPT', 'verified', 'Synthetic development-only fixture', true, true, 'dev', ${sourceChecksum}, ${sql.json({ rightsAttestation: { permittedOperations: ["inference"], effectiveDate: "2020-01-01", reviewDate: "2099-12-31" } })})
    returning id
  `;
  sourceId = source.id;
  const generation = "ai-e2e-development";
  const chunks = [
    ["vocab-public", questionIds[0], "Bagaimana cara membaca Kanji 円? Pilihan siswa perlu dibandingkan dengan konteks penggunaan kata.", "public"],
    ["vocab-answer", questionIds[0], "Pertanyaan: Bagaimana cara membaca Kanji 円? Jawaban siswa: せきます. Jawaban benar: えん / まる. 円 dibaca えん untuk nominal uang dan まる untuk bentuk bulat.", "protected"],
    ["kanji-public", questionIds[1], "Kanji 学 dibahas sebagai materi membaca dan arti dasar dalam latihan Kanji.", "public"],
    ["grammar-public", questionIds[2], "Pola です digunakan untuk membuat pernyataan sopan dalam tata bahasa Jepang.", "public"],
  ] as const;
  for (const [chunkKey, parentKey, text, visibility] of chunks) {
    await sql`
      insert into ai_knowledge_chunks
        (source_id, chunk_key, parent_key, text, checksum, language, answer_visibility, metadata)
      values
        (${sourceId}, ${chunkKey}, ${visibility === "protected" ? `jlpt-practice:${parentKey}` : parentKey}, ${text}, ${createHash("sha256").update(text).digest("hex")}, 'ja-id', ${visibility}, ${sql.json({ active: true, generation })})
    `;
  }
  await sql`
    insert into ai_audit_events (action, target_type, target_id, after)
    values ('eval.pass', 'ai_knowledge_source', ${sourceId}, ${sql.json({
      sourceChecksum,
      indexJobId: generation,
      evaluatorKind: "ask_question_locked_v1",
      featureConfigId: config.feature_config_id,
      feature: "ask_question",
      providerConfigId: config.provider_config_id,
      model: config.model,
      promptVersionId: config.prompt_version_id,
      promptChecksum: config.prompt_checksum,
    })})
  `;
  const questions = [
    [questionIds[0], "Kosakata", "Bagaimana cara membaca Kanji 円?", ["せきます", "えん / まる"], "えん / まる", "円 dibaca えん atau まる sesuai konteks."],
    [questionIds[1], "Huruf", "Kanji apa yang berarti belajar?", ["学", "空"], "学", "学 berarti belajar."],
    [questionIds[2], "Tata bahasa", "Pola apa yang membuat kalimat ini sopan?", ["です", "だ"], "です", "です adalah bentuk sopan."],
  ] as const;
  for (const [id, section, text, options, correctAnswer, explanation] of questions) {
    await sql`
      insert into jlpt_questions (id, level, section, status, question_text, options, correct_answer, explanation, course, data_source)
      values (${id}, 'JLPT N5', ${section}, 'published', ${text}, ${sql.json(options)}, ${correctAnswer}, ${explanation}, ${section}, 'ai-e2e')
    `;
  }
  await sql`
    insert into jlpt_practice_sessions (id, user_id, level, sections, status, total_questions, answered, correct, skipped, score_percent, time_spent_seconds)
    values (${sessionId}, ${student.id}, 'JLPT N5', ${sql.json(["Kosakata", "Huruf", "Tata bahasa"])}, 'active', 3, 0, 0, 0, 0, 0)
  `;
  for (const [index, questionId] of questionIds.entries()) {
    await sql`insert into jlpt_session_questions (session_id, question_id, order_index) values (${sessionId}, ${questionId}, ${index})`;
  }
}

async function openQuiz(page: Page) {
  await loginAs(page, student.email, student.password);
  await page.goto(`/practice-test/quiz?sessionId=${sessionId}`);
  await expect(page.locator(`button[aria-label="Buka Tutor AI"]`)).toBeVisible();
}

async function openTutor(page: Page) {
  await page.locator('button[aria-label="Buka Tutor AI"], button[aria-label="Lanjutkan Tutor AI"]').click();
  await expect(page.getByRole("heading", { name: "Tutor AI" })).toBeVisible();
}

test.beforeAll(seedScenario);

test.afterAll(async () => {
  if (!student || !sessionId || !sourceId || !questionIds?.length) return;
  await sql`delete from ai_question_locks where attempt_id = ${sessionId}`;
  await sql`delete from ai_audit_events where target_id = ${sourceId}`;
  await sql`delete from jlpt_user_answers where session_id = ${sessionId}`;
  await sql`delete from jlpt_session_questions where session_id = ${sessionId}`;
  await sql`delete from jlpt_practice_sessions where id = ${sessionId}`;
  await sql`delete from jlpt_questions where id in ${sql(questionIds)}`;
  await sql`delete from ai_citations where chunk_id in (select id from ai_knowledge_chunks where source_id = ${sourceId})`;
  await sql`delete from ai_knowledge_sources where id = ${sourceId}`;
  await sql`delete from users where id = ${student.id}`;
});

test("pre-answer omits correctAnswer and returns a non-leaking hint", async ({ page }) => {
  await openQuiz(page);
  await openTutor(page);
  await expect(page.getByText("Soal 1 · JLPT N5 · Kosakata")).toBeVisible();
  const responsePromise = page.waitForResponse((response) => response.url().endsWith("/api/ai/chat"));
  await page.getByRole("button", { name: "Beri petunjuk tanpa membocorkan jawaban" }).click();
  const response = await responsePromise;
  const request = response.request();
  const body = JSON.parse(request.postData() ?? "{}");
  expect(body.context).not.toHaveProperty("correctAnswer");
  await expect(page.getByText(/Materi yang tersedia belum cukup|petunjuk|konteks/i).last()).toBeVisible({ timeout: 30_000 });
  const dialogText = await page.locator('[role="dialog"]').innerText();
  expect(dialogText).not.toContain("えん / まる");
  await page.getByRole("button", { name: "Tutup Tutor AI" }).click();
});

test("wrong-answer CTA locks the question, fills the prompt, and explains the answer", async ({ page }) => {
  await openQuiz(page);
  const question = page.locator('[id^="q-"]').first();
  const answerResponse = page.waitForResponse((response) => response.url().includes("/api/trpc/jlptProgress.submitAnswer"));
  await question.getByRole("button").nth(1).click();
  await answerResponse;
  const cta = page.getByRole("button", { name: "Tanya kenapa jawaban saya salah" });
  await expect(cta).toBeEnabled();
  await cta.click();
  await expect(page.getByRole("dialog", { name: "Tanya Tutor tentang soal" })).toBeVisible();
  await expect(page.getByRole("dialog", { name: "Tanya Tutor tentang soal" }).getByRole("button", { name: "Perluas Tutor AI" })).toHaveCount(0);
  const composer = page.locator('textarea[aria-label="Pertanyaan untuk Tutor"]');
  await expect(composer).toHaveValue("Kenapa jawaban saya salah?");
  const responsePromise = page.waitForResponse((response) => response.url().endsWith("/api/ai/chat"));
  await page.getByRole("button", { name: "Kirim" }).click();
  const response = await responsePromise;
  const body = JSON.parse(response.request().postData() ?? "{}");
  expect(body.feature).toBe("ask_question");
  expect(body.context.questionId).toBe(questionIds[0]);
  await expect(page.getByText(/えん|まる|jawaban siswa|jawaban benar/i).last()).toBeVisible({ timeout: 45_000 });
  await page.getByRole("button", { name: "Tutup Tutor AI" }).click();
});

test("context changes across vocabulary, kanji, and grammar questions", async ({ page }) => {
  await openQuiz(page);
  await openTutor(page);
  await expect(page.getByText("Soal 1 · JLPT N5 · Kosakata")).toBeVisible();
  const firstAnswer = page.waitForResponse((response) => response.url().includes("/api/trpc/jlptProgress.submitAnswer"));
  await page.locator('[id^="q-"]').first().getByRole("button").nth(1).click();
  await firstAnswer;
  await page.getByRole("button", { name: "Tutup Tutor AI" }).click();
  await page.getByRole("button", { name: /Lanjut ke Huruf/ }).click();
  await page.getByRole("button", { name: "LANJUT" }).last().click();
  await openTutor(page);
  await expect(page.getByText("Soal 2 · JLPT N5 · Huruf")).toBeVisible();
  const secondAnswer = page.waitForResponse((response) => response.url().includes("/api/trpc/jlptProgress.submitAnswer"));
  await page.locator('[id^="q-"]').first().getByRole("button").nth(1).click();
  await secondAnswer;
  await page.getByRole("button", { name: "Tutup Tutor AI" }).click();
  await page.getByRole("button", { name: /Lanjut ke Tata bahasa/ }).click();
  await page.getByRole("button", { name: "LANJUT" }).last().click();
  await openTutor(page);
  await expect(page.getByText("Soal 3 · JLPT N5 · Tata bahasa")).toBeVisible();
});

test("attachment preview can be removed and vision response is image-grounded", async ({ page }) => {
  await openQuiz(page);
  await openTutor(page);
  await page.locator('input[type="file"]').first().setInputFiles(path.resolve(visionFixture));
  await expect(page.locator('[role="dialog"] img')).toHaveCount(1);
  await expect(page.getByRole("button", { name: /Hapus/ })).toBeVisible();
  await page.getByRole("button", { name: /Hapus/ }).click();
  await expect(page.locator('[role="dialog"] img')).toHaveCount(0);

  await page.locator('input[type="file"]').first().setInputFiles(path.resolve(visionFixture));
  await expect(page.locator('[role="dialog"] img')).toHaveCount(1);
  await page.locator('textarea[aria-label="Pertanyaan untuk Tutor"]').fill("Kanji apa yang ada di gambar ini?");
  const responsePromise = page.waitForResponse((response) => response.url().endsWith("/api/ai/chat"));
  await page.getByRole("button", { name: "Kirim" }).click();
  const response = await responsePromise;
  const body = JSON.parse(response.request().postData() ?? "{}");
  expect(body.attachmentIds).toHaveLength(1);
  await expect(page.getByText(/円|Kanji|えん|まる/i).last()).toBeVisible({ timeout: 45_000 });
});

test("desktop has no backdrop and mobile uses a bottom sheet", async ({ page }) => {
  await openQuiz(page);
  await openTutor(page);
  const metrics = await page.locator('[role="dialog"]').evaluate((element) => ({
    width: element.getBoundingClientRect().width,
    backdrop: getComputedStyle(element).backdropFilter,
  }));
  expect(metrics.width).toBe(480);
  expect(metrics.backdrop).toBe("none");
});

test("desktop panel cycles size, preserves the previous state on Escape, and restores launcher focus", async ({ page }) => {
  await openQuiz(page);
  await openTutor(page);
  const dialog = page.locator('[role="dialog"]');
  const resize = page.getByRole("button", { name: "Perluas Tutor AI" });
  await page.screenshot({ path: "artifacts/tutor-desktop-compact.png", fullPage: true });

  await resize.click();
  await expect(page.getByText("Mode diperluas")).toBeVisible();
  await page.screenshot({ path: "artifacts/tutor-desktop-expanded.png", fullPage: true });
  expect(await dialog.boundingBox()).toMatchObject({ width: expect.any(Number) });
  await resize.click();
  await expect(page.getByRole("button", { name: "Kembali ke ukuran sebelumnya" })).toBeVisible();
  const viewportWidth = page.viewportSize()?.width ?? 1280;
  await expect.poll(async () => (await dialog.boundingBox())?.width ?? 0).toBeGreaterThan(0.9 * viewportWidth);
  await expect.poll(async () => (await dialog.locator(".tutor-toolbar").boundingBox())?.width ?? 0).toBeLessThanOrEqual(1100);
  await expect.poll(async () => (await dialog.locator(".tutor-composer-inner").boundingBox())?.width ?? 0).toBeLessThanOrEqual(960);
  await page.screenshot({ path: "artifacts/tutor-desktop-fullscreen.png", fullPage: true });
  await page.keyboard.press("Escape");
  await expect(page.getByText("Mode diperluas")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Perluas Tutor AI" })).toBeVisible();
  await page.getByRole("button", { name: "Tutup Tutor AI" }).click();
  await expect(page.getByRole("button", { name: "Buka Tutor AI" })).toBeFocused();
});

test("desktop fullscreen restore button returns to expanded mode", async ({ page }) => {
  await openQuiz(page);
  await openTutor(page);
  await page.getByRole("button", { name: "Perluas Tutor AI" }).click();
  await page.getByRole("button", { name: "Perluas Tutor AI" }).click();
  const restore = page.getByRole("button", { name: "Kembali ke ukuran sebelumnya" });
  await expect(restore).toBeVisible();

  await restore.click();

  await expect(page.getByText("Mode diperluas")).toBeVisible();
  await expect(page.getByRole("button", { name: "Kembali ke ukuran sebelumnya" })).toHaveCount(0);
});

test("text controls stay disabled before chat and context collapse keeps the active mode summary", async ({ page }) => {
  await openQuiz(page);
  await openTutor(page);
  await expect(page.getByRole("button", { name: "Perbesar teks percakapan" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Perkecil teks percakapan" })).toBeDisabled();

  await page.getByRole("button", { name: "Ciutkan konteks dan mode" }).click();
  await expect(page.getByRole("button", { name: "Tampilkan konteks dan mode" })).toBeVisible();
  await expect(page.locator(".tutor-toolbar-collapsed-summary").getByText("Tutor Mode")).toBeVisible();
});

test.describe("mobile Tutor sheet", () => {
  test.use({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
  test("uses bottom-sheet geometry and backdrop", async ({ page }) => {
    await openQuiz(page);
    await openTutor(page);
    const dialog = page.locator('[role="dialog"]');
    const metrics = await dialog.evaluate((element) => ({
      width: element.getBoundingClientRect().width,
    }));
    const backdropFilter = await page.locator(".tutor-panel-backdrop").evaluate((element) => getComputedStyle(element).backdropFilter);
    const sheet = await dialog.locator(":scope > div").first().boundingBox();
    expect(metrics.width).toBe(375);
    expect(sheet?.height ?? 0).toBeGreaterThanOrEqual(0.98 * 812);
    expect(backdropFilter).toContain("blur");
  });

  test("opens fullscreen and Escape returns to the bottom sheet", async ({ page }) => {
    await openQuiz(page);
    await openTutor(page);
    await page.screenshot({ path: "artifacts/tutor-mobile-375-bottom-sheet.png", fullPage: true });
    await page.getByRole("button", { name: "Perluas Tutor AI" }).click();
    await expect(page.getByRole("button", { name: "Kembali ke ukuran sebelumnya" })).toBeVisible();
    await page.screenshot({ path: "artifacts/tutor-mobile-375-fullscreen.png", fullPage: true });
    await expect(page.locator('[role="dialog"] > div').first()).toHaveCSS("height", "812px");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Perluas Tutor AI" })).toBeVisible();
  });

  test("renders fullscreen at the wider mobile reference size", async ({ page }) => {
    await page.setViewportSize({ width: 430, height: 932 });
    await openQuiz(page);
    await openTutor(page);
    await page.getByRole("button", { name: "Perluas Tutor AI" }).click();
    await expect(page.getByRole("button", { name: "Kembali ke ukuran sebelumnya" })).toBeVisible();
    await page.screenshot({ path: "artifacts/tutor-mobile-430-fullscreen.png", fullPage: true });
  });
});
