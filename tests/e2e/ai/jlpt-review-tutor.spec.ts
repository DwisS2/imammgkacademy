import { execFileSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { createUser, loginAs, sql, uniqueId } from "../utils/regression-fixtures";

test.describe.configure({ mode: "serial" });

const visionFixture = process.env.TUTOR_VISION_FIXTURE ??
  "C:/Users/ADVAN/.codex/attachments/417bf170-daa7-4885-b3c6-05420a27de8a/image-1.png";
let student: { id: string; email: string; password: string };
let activeStudent: { id: string; email: string; password: string };
let examId: string;
let reviewAttemptId: string;
let activeAttemptId: string;
let questionIds: string[];
let sourceId: string;

async function seedFixture() {
  execFileSync(process.execPath, [path.resolve("node_modules/tsx/dist/cli.mjs"), "scripts/seed-ai-dev.ts"], {
    cwd: process.cwd(),
    env: { ...process.env, NODE_ENV: "development" },
  });
  student = await createUser("admin");
  activeStudent = await createUser("admin");
  examId = uniqueId("jlpt-review-exam");
  reviewAttemptId = randomUUID();
  activeAttemptId = randomUUID();
  questionIds = [uniqueId("review-wrong"), uniqueId("review-empty"), uniqueId("review-correct")];
  const [config] = await sql`
    select f.id as feature_config_id, f.provider_config_id, f.prompt_version_id,
      p.checksum as prompt_checksum, v.model
    from ai_feature_configs f
    join ai_prompt_versions p on p.id = f.prompt_version_id
    join ai_provider_configs v on v.id = f.provider_config_id
    where f.feature = 'ask_question' and f.package_id is null
  `;
  const sourceChecksum = createHash("sha256").update(`review-${Date.now()}`).digest("hex");
  const [source] = await sql`
    insert into ai_knowledge_sources
      (module, source_type, source_key, title, rights_status, rights_evidence, index_eligible, published, content_version, checksum, metadata)
    values ('jlpt_mock', 'e2e', ${uniqueId("review-source")}, 'JLPT Review Tutor E2E', 'verified', 'Synthetic development-only fixture', true, true, 'dev', ${sourceChecksum}, ${sql.json({ rightsAttestation: { permittedOperations: ["inference"], effectiveDate: "2020-01-01", reviewDate: "2099-12-31" } })})
    returning id
  `;
  sourceId = source.id;
  const generation = "jlpt-review-e2e";
  for (const [index, questionId] of questionIds.entries()) {
    const answer = index === 2 ? "A" : index === 1 ? "B" : "A";
    const text = `Review soal ${index + 1}: jawaban benar ${answer}. Jelaskan mengapa pilihan ${answer} sesuai untuk soal JLPT ini.`;
    await sql`
      insert into ai_knowledge_chunks (source_id, chunk_key, parent_key, text, checksum, language, answer_visibility, metadata)
      values (${sourceId}, ${`review-${index}`}, ${`jlpt-mock:${questionId}`}, ${text}, ${createHash("sha256").update(text).digest("hex")}, 'ja-id', 'protected', ${sql.json({ active: true, generation })})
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
  await sql`
    insert into jlpt_mock_exams (id, title, source_url, level, status, section_durations, question_count, order_index)
    values (${examId}, 'JLPT Review Tutor E2E', ${`e2e://${examId}`}, 'N5', 'published', ${sql.json({ vocabulary: 300 })}, 3, -999)
  `;
  await sql`
    insert into jlpt_mock_exam_attempts (id, user_id, exam_id, mode, status, total_questions, answered, correct, score_percent, completed_at, last_activity_at, section_durations)
    values (${reviewAttemptId}, ${student.id}, ${examId}, 'exam', 'completed', 3, 2, 1, 33, now(), now(), ${sql.json({ vocabulary: 300 })}),
      (${activeAttemptId}, ${activeStudent.id}, ${examId}, 'exam', 'active', 3, 0, 0, 0, null, now(), ${sql.json({ vocabulary: 300 })})
  `;
  const sections = ["vocabulary", "grammar_reading", "language_reading"];
  for (const [index, questionId] of questionIds.entries()) {
    await sql`
      insert into nihonez_questions (id, test_name, test_url, level, section_name, question_number, question_text, options, correct_answer, explanation, section_code, order_index, status)
      values (${questionId}, 'JLPT Review Tutor E2E', ${`e2e://${examId}`}, 'N5', ${sections[index]}, ${index + 1}, ${`Bagaimana menjawab soal review ${index + 1}?`}, ${sql.json(["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D"])}, ${index === 1 ? "B" : "A"}, ${`Pembahasan resmi soal review ${index + 1}.`}, ${sections[index]}, ${index}, 'published')
    `;
    for (const attemptId of [reviewAttemptId, activeAttemptId]) {
      await sql`
        insert into jlpt_mock_exam_attempt_questions (attempt_id, source_question_id, section_code, section_name, question_number, order_index, question_text, options, correct_answer, explanation)
        values (${attemptId}, ${questionId}, ${sections[index]}, ${sections[index]}, ${index + 1}, ${index}, ${`Bagaimana menjawab soal review ${index + 1}?`}, ${sql.json(["Pilihan A", "Pilihan B", "Pilihan C", "Pilihan D"])}, ${index === 1 ? "B" : "A"}, ${`Pembahasan resmi soal review ${index + 1}.`})
      `;
    }
  }
  const reviewQuestions = await sql`select id, source_question_id from jlpt_mock_exam_attempt_questions where attempt_id = ${reviewAttemptId} order by order_index`;
  await sql`
    insert into jlpt_mock_exam_answers (attempt_id, attempt_question_id, chosen_answer, is_correct)
    values (${reviewAttemptId}, ${reviewQuestions[0].id}, 'B', false), (${reviewAttemptId}, ${reviewQuestions[2].id}, 'A', true)
  `;
}

async function openAttempt(page: Page, attemptId: string) {
  await loginAs(page, student.email, student.password);
  await page.goto(`/jlpt-exam/attempt/${attemptId}`);
  await expect(page.getByText("Review Hasil").or(page.getByText("Mode Ujian"))).toBeVisible();
}

test.beforeAll(seedFixture);
test.afterAll(async () => {
  if (!student) return;
  await sql`delete from ai_citations where chunk_id in (select id from ai_knowledge_chunks where source_id = ${sourceId})`;
  await sql`delete from ai_question_locks where user_id = ${student.id}`;
  await sql`delete from ai_audit_events where target_id = ${sourceId}`;
  await sql`delete from jlpt_mock_exam_attempts where id in (${reviewAttemptId}, ${activeAttemptId})`;
  await sql`delete from ai_knowledge_sources where id = ${sourceId}`;
  await sql`delete from nihonez_questions where id in ${sql(questionIds)}`;
  await sql`delete from jlpt_mock_exams where id = ${examId}`;
  await sql`delete from users where id = ${student.id}`;
  await sql`delete from users where id = ${activeStudent.id}`;
  await sql.end();
});

test("review launcher and CTA states follow completed answers", async ({ page }) => {
  await openAttempt(page, reviewAttemptId);
  await expect(page.getByRole("button", { name: "Buka Tutor AI" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Tanya kenapa jawaban saya salah" })).toBeVisible();
  await page.getByRole("button", { name: /Soal 2 dari 3/ }).evaluate((element) => (element as HTMLButtonElement).click());
  await expect(page.getByRole("button", { name: "Jelaskan soal yang saya kosongkan" })).toBeVisible();
  await page.getByRole("button", { name: /Soal 3 dari 3/ }).evaluate((element) => (element as HTMLButtonElement).click());
  await expect(page.getByRole("button", { name: "Pelajari pola dari soal ini" })).toBeVisible();
});

test("active exam has no Tutor launcher", async ({ page }) => {
  await loginAs(page, activeStudent.email, activeStudent.password);
  await page.goto(`/jlpt-exam/attempt/${activeAttemptId}`);
  await expect(page.getByText("Mode Ujian")).toBeVisible();
  await expect(page.getByRole("button", { name: "Buka Tutor AI" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /Tanya kenapa|Jelaskan soal|Pelajari pola/ })).toHaveCount(0);
});

test("review CTA locks verified question, preserves question context, and accepts attachment", async ({ page }) => {
  await openAttempt(page, reviewAttemptId);
  await page.getByRole("button", { name: "Tanya kenapa jawaban saya salah" }).click();
  await expect(page.getByRole("heading", { name: "Tutor AI" })).toBeVisible();
  const attachmentInput = page.locator('input[type="file"]').first();
  await attachmentInput.setInputFiles(path.resolve(visionFixture));
  await expect(page.locator('[role="dialog"] img')).toHaveCount(1);
  const responsePromise = page.waitForResponse((response) => response.url().endsWith("/api/ai/chat"));
  await page.getByRole("button", { name: "Kirim" }).click();
  const response = await responsePromise;
  const body = JSON.parse(response.request().postData() ?? "{}");
  expect(body.feature).toBe("ask_question");
  expect(body.context.attemptType).toBe("jlpt_mock_review");
  expect(body.context.questionId).toBe(questionIds[0]);
  expect(body.context.correctAnswer).toBe("A");
  expect(body.attachmentIds).toHaveLength(1);
  await expect(page.getByText(/A|jawaban|Review/).last()).toBeVisible({ timeout: 45_000 });
});

test("review desktop and mobile panel geometry", async ({ page }) => {
  await openAttempt(page, reviewAttemptId);
  await page.getByRole("button", { name: "Buka Tutor AI" }).click();
  const desktop = await page.locator('[role="dialog"]').evaluate((element) => ({ width: element.getBoundingClientRect().width, filter: getComputedStyle(element).backdropFilter }));
  expect(desktop.width).toBe(480);
  expect(desktop.filter).toBe("none");
});

test.describe("review mobile", () => {
  test.use({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
  test("uses bottom sheet", async ({ page }) => {
    await openAttempt(page, reviewAttemptId);
    await page.getByRole("button", { name: "Buka Tutor AI" }).click();
    const dialog = page.locator('[role="dialog"]');
    const sheet = await dialog.locator(":scope > div").first().boundingBox();
    expect(sheet?.height ?? 0).toBeLessThanOrEqual(0.92 * 812 + 1);
    expect(await dialog.evaluate((element) => getComputedStyle(element).backdropFilter)).toContain("blur");
  });
});

test("captures review Tutor visual states", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await openAttempt(page, reviewAttemptId);
  await page.screenshot({ path: "artifacts/jlpt-review-desktop-closed.png", fullPage: true });
  await page.getByRole("button", { name: "Buka Tutor AI" }).click();
  await expect(page.getByRole("heading", { name: "Tutor AI" })).toBeVisible();
  await page.screenshot({ path: "artifacts/jlpt-review-desktop-open.png", fullPage: true });

  await page.setViewportSize({ width: 375, height: 812 });
  await page.reload();
  await expect(page.getByRole("button", { name: "Buka Tutor AI" })).toBeVisible();
  await page.getByRole("button", { name: "Buka Tutor AI" }).click();
  await expect(page.getByRole("heading", { name: "Tutor AI" })).toBeVisible();
  await page.screenshot({ path: "artifacts/jlpt-review-mobile-375.png", fullPage: true });

  await page.setViewportSize({ width: 430, height: 932 });
  await page.reload();
  await page.getByRole("button", { name: "Buka Tutor AI" }).click();
  await expect(page.getByRole("heading", { name: "Tutor AI" })).toBeVisible();
  await page.screenshot({ path: "artifacts/jlpt-review-mobile-430.png", fullPage: true });

  await page.getByRole("button", { name: "Tutup Tutor AI" }).evaluate((element) => (element as HTMLButtonElement).click());
  const mobileNavigation = page.getByRole("button", { name: /Buka navigasi soal/ });
  if (await mobileNavigation.count()) await mobileNavigation.evaluate((element) => (element as HTMLButtonElement).click());
  await page.getByRole("button", { name: /Soal 2 dari 3/ }).evaluate((element) => (element as HTMLButtonElement).click());
  await expect(page.getByRole("button", { name: "Jelaskan soal yang saya kosongkan" })).toBeVisible();
  await page.screenshot({ path: "artifacts/jlpt-review-empty.png", fullPage: true });
  const mobileNavigationAgain = page.getByRole("button", { name: /Buka navigasi soal/ });
  if (await mobileNavigationAgain.count()) await mobileNavigationAgain.evaluate((element) => (element as HTMLButtonElement).click());
  await page.getByRole("button", { name: /Soal 1 dari 3/ }).evaluate((element) => (element as HTMLButtonElement).click());
  await expect(page.getByRole("button", { name: "Tanya kenapa jawaban saya salah" })).toBeVisible();
  await page.screenshot({ path: "artifacts/jlpt-review-wrong.png", fullPage: true });
});
