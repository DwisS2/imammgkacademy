import { expect, test, type Browser, type Page } from "@playwright/test";
import { loadEnvConfig } from "@next/env";
import bcrypt from "bcryptjs";
import postgres from "postgres";

loadEnvConfig(process.cwd());

const USER_ID = "65f32872-4e65-4f71-81d1-cbb26f509996";
const EMAIL = "jlpt.e2e@example.com";
const PASSWORD = "jlpt-e2e-password";
const EXAM_ID = "e2e-jlpt-n5-mini-exam";
const SOURCE_URL = "e2e://jlpt-n5-mini-exam";
const TITLE = "E2E JLPT N5 Mini Exam";
const QUESTION_IDS = ["e2e-jlpt-vocabulary", "e2e-jlpt-grammar", "e2e-jlpt-reading", "e2e-jlpt-listening"];
let hasAudioFixture = false;

const sql = postgres(process.env.DATABASE_URL!, { prepare: false });

async function seedFixture() {
  const passwordHash = await bcrypt.hash(PASSWORD, 4);
  const [audioFixture] = await sql`select coalesce(o.audio_url, q.audio_url) as audio_url
    from nihonez_questions q left join jlpt_mock_exam_question_overrides o on o.question_id=q.id
    where coalesce(o.audio_url, q.audio_url) like 'r2://%' limit 1`;
  hasAudioFixture = Boolean(audioFixture?.audio_url);
  expect(hasAudioFixture, "Database harus memiliki minimal satu audio R2 untuk test Listening").toBe(true);
  await sql.begin(async (tx) => {
    await tx`insert into users (id, name, email, password_hash, role, allowed_menus, access_expiration_date)
      values (${USER_ID}, 'JLPT E2E User', ${EMAIL}, ${passwordHash}, 'user', '["practice-test"]'::jsonb, '2099-12-31')
      on conflict (email) do update set password_hash=excluded.password_hash, allowed_menus=excluded.allowed_menus, access_expiration_date=excluded.access_expiration_date`;
    await tx`insert into jlpt_mock_exams (id, title, source_url, level, status, section_durations, question_count, order_index)
      values (${EXAM_ID}, ${TITLE}, ${SOURCE_URL}, 'N5', 'published', '{"vocabulary":300,"grammar_reading":300,"language_reading":300,"listening":300}'::jsonb, 4, -1000)
      on conflict (id) do update set title=excluded.title, status='published', section_durations=excluded.section_durations, question_count=4, order_index=-1000`;
    const sections = [
      [QUESTION_IDS[0], "Vocabulary", "vocabulary", "文字・語彙", 0],
      [QUESTION_IDS[1], "Grammar", "grammar_reading", "文法", 1],
      [QUESTION_IDS[2], "Reading", "language_reading", "読解", 2],
      [QUESTION_IDS[3], "Listening", "listening", "聴解", 3],
    ] as const;
    for (const [id, sectionName, sectionCode, subsectionName, orderIndex] of sections) {
      await tx`insert into nihonez_questions
        (id, test_name, test_url, level, section_name, question_number, question_text, question_html, options, options_html, correct_answer, explanation, passage_html, audio_url, section_code, subsection_name, subsection_order, order_index, status)
        values (${id}, ${TITLE}, ${SOURCE_URL}, 'N5', ${sectionName}, 1, ${`Pertanyaan ${sectionName}`}, ${`<p><strong>Pertanyaan ${sectionName}</strong><script>window.__xss=true</script></p>`}, '["Pilihan A","Pilihan B","Pilihan C","Pilihan D"]'::jsonb, '["<span>Pilihan A</span>","Pilihan B","Pilihan C","Pilihan D"]'::jsonb, 'A', ${`Pembahasan ${sectionName}`}, '<p>Bacaan aman</p>', ${sectionCode === "listening" ? audioFixture?.audio_url ?? null : null}, ${sectionCode}, ${subsectionName}, 0, ${orderIndex}, 'published')
        on conflict (id) do update set question_html=excluded.question_html, options=excluded.options, options_html=excluded.options_html, audio_url=excluded.audio_url, status='published'`;
    }
  });
}

async function resetUserState() {
  await sql`delete from jlpt_mock_exam_attempts where user_id=${USER_ID} and exam_id=${EXAM_ID}`;
  await sql`delete from jlpt_mock_exam_question_bookmarks where user_id=${USER_ID} and question_id in ${sql(QUESTION_IDS)}`;
  await sql`delete from jlpt_mock_exam_question_notes where user_id=${USER_ID} and question_id in ${sql(QUESTION_IDS)}`;
  await sql`delete from jlpt_mock_exam_question_reports where user_id=${USER_ID} and question_id in ${sql(QUESTION_IDS)}`;
  await sql`update jlpt_mock_exams set section_durations='{"vocabulary":300,"grammar_reading":300,"language_reading":300,"listening":300}'::jsonb where id=${EXAM_ID}`;
}

async function cleanupFixture() {
  await resetUserState();
  await sql`delete from nihonez_questions where id in ${sql(QUESTION_IDS)}`;
  await sql`delete from jlpt_mock_exams where id=${EXAM_ID}`;
  await sql`delete from users where id=${USER_ID}`;
  await sql.end();
}

async function login(page: Page) {
  const csrfResponse = await page.request.get("/api/auth/csrf");
  expect(csrfResponse.ok()).toBeTruthy();
  const { csrfToken } = await csrfResponse.json();
  const response = await page.request.post("/api/auth/callback/credentials", {
    form: { csrfToken, email: EMAIL, password: PASSWORD, redirect: "false", json: "true" },
    maxRedirects: 0,
    failOnStatusCode: false,
  });
  expect([200, 302]).toContain(response.status());
}

async function openDashboard(page: Page) {
  await page.goto("/jlpt-exam");
  await expect(page.getByRole("heading", { name: /Simulasi ujian lengkap/ })).toBeVisible();
  return page.locator("article").filter({ hasText: TITLE });
}

async function startFixture(page: Page, mode: "exam" | "practice") {
  const card = await openDashboard(page);
  await page.getByRole("button", { name: mode === "exam" ? "Mode Ujian" : "Mode Latihan" }).click();
  await card.getByRole("button", { name: "Mulai", exact: true }).click();
  await expect(page).toHaveURL(/\/jlpt-exam\/attempt\/[0-9a-f-]+/);
}

async function chooseA(page: Page) {
  await page.getByRole("radio", { name: /^A\s+Pilihan A$/ }).click();
  await expect(page.getByText("Jawaban tersimpan")).toBeVisible();
}

async function loginInNewContext(browser: Browser) {
  const context = await browser.newContext();
  const page = await context.newPage();
  await login(page);
  return { context, page };
}

test.describe.serial("JLPT mock exam lengkap", () => {
  test.beforeAll(seedFixture);
  test.beforeEach(resetUserState);
  test.afterAll(cleanupFixture);

  test("akses guest ditolak tanpa membocorkan paket", async ({ page }) => {
    await page.goto("/jlpt-exam");
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole("heading", { name: "Masuk" })).toBeVisible();
    await expect(page.getByText(TITLE)).toHaveCount(0);
  });

  test("dashboard menjelaskan mode, level, metadata, dan empty history", async ({ page }) => {
    await login(page);
    const card = await openDashboard(page);
    await expect(page.getByText(/Timer per bagian tetap berjalan saat keluar/)).toBeVisible();
    await expect(page.getByText(/Tanpa timer, bebas berpindah bagian/)).toBeVisible();
    await expect(card.getByText("4 soal")).toBeVisible();
    await expect(card.getByText(/Estimasi 20 menit/)).toBeVisible();
    await expect(page.getByText(/Belum ada riwayat N5/)).toBeVisible();
    await page.getByRole("button", { name: "N4" }).click();
    await expect(page.getByText(TITLE)).toHaveCount(0);
    await page.getByRole("button", { name: "N5" }).click();
    await page.getByPlaceholder("Contoh: December 2025").fill("Mini Exam");
    await expect(page.getByText(TITLE)).toBeVisible();
    await page.getByPlaceholder("Contoh: December 2025").fill("tidak-ada");
    await expect(page.getByText("Tidak ada paket N5 yang cocok.")).toBeVisible();
  });

  test("PracticeMode: autosave, navigasi, bookmark, catatan, laporan, submit, review", async ({ page }) => {
    await login(page);
    await startFixture(page, "practice");

    await expect(page.getByText("Mode Latihan", { exact: true })).toBeVisible();
    await expect(page.locator("header").getByText(/Semua bagian · 1\/4/)).toBeVisible();
    await expect(page.getByRole("radiogroup", { name: /Pilihan jawaban/ })).toBeVisible();
    await page.waitForTimeout(1100);
    await chooseA(page);
    await expect(page.getByRole("radio", { name: /^A\s+Pilihan A$/ })).toHaveAttribute("aria-checked", "true");
    const [timedAnswer] = await sql`select time_spent_seconds from jlpt_mock_exam_answers a join jlpt_mock_exam_attempts t on t.id=a.attempt_id where t.user_id=${USER_ID} and a.attempt_question_id in (select id from jlpt_mock_exam_attempt_questions where source_question_id=${QUESTION_IDS[0]})`;
    expect(timedAnswer.time_spent_seconds).toBeGreaterThan(0);
    await page.getByRole("button", { name: "Bookmark", exact: true }).click();
    await expect(page.getByRole("button", { name: "Hapus bookmark" })).toBeVisible();

    await page.getByPlaceholder("Catatan pribadi...").fill("Catatan E2E tersimpan");
    await page.getByRole("button", { name: "Simpan catatan" }).click();
    await expect(page.getByText("Catatan tersimpan")).toBeVisible();

    page.once("dialog", (dialog) => dialog.accept("Laporan E2E"));
    await page.getByRole("button", { name: "Laporkan soal" }).click();
    await expect(page.getByText("Laporan terkirim")).toBeVisible();

    await page.reload();
    await expect(page.getByRole("radio", { name: /^A\s+Pilihan A$/ })).toHaveClass(/border-\[#F97316\]/);
    await expect(page.getByPlaceholder("Catatan pribadi...")).toHaveValue("Catatan E2E tersimpan");
    expect(await page.evaluate(() => (window as Window & { __xss?: boolean }).__xss)).toBeUndefined();
    await expect(page.getByText("Pertanyaan Vocabulary", { exact: true })).toBeVisible();

    page.once("dialog", (dialog) => dialog.accept());
    await page.getByRole("button", { name: "Submit Latihan" }).click();
    await expect(page.getByText("Review Hasil")).toBeVisible();
    await expect(page.getByText("25%", { exact: true })).toBeVisible();
    await expect(page.getByText("Pembahasan Vocabulary")).toBeVisible();
    await expect(page.getByLabel("Skor per bagian").getByText("Kosakata")).toBeVisible();
    await expect(page.getByLabel("Skor per bagian").getByText("Menyimak")).toBeVisible();
    await page.getByRole("button", { name: "Salah" }).click();
    await expect(page.getByText("Tidak ada soal pada filter ini.")).toBeVisible();
    await page.getByRole("button", { name: "Kosong" }).click();
    await expect(page.locator("header").getByText(/1\/3/)).toBeVisible();
  });

  test("snapshot attempt tetap immutable saat pembahasan dan kunci source berubah", async ({ page }) => {
    await login(page);
    await startFixture(page, "practice");
    await chooseA(page);

    const [attemptBefore] = await sql`select id, score_percent from jlpt_mock_exam_attempts where user_id=${USER_ID} and exam_id=${EXAM_ID} and status='active'`;
    const [snapshotBefore] = await sql`select id, explanation, correct_answer from jlpt_mock_exam_attempt_questions where attempt_id=${attemptBefore.id} and source_question_id=${QUESTION_IDS[0]}`;
    const [answerBefore] = await sql`select chosen_answer, is_correct from jlpt_mock_exam_answers where attempt_id=${attemptBefore.id} and attempt_question_id=${snapshotBefore.id}`;

    try {
      await sql`update nihonez_questions set explanation='Pembahasan source yang lebih baru', correct_answer='B' where id=${QUESTION_IDS[0]}`;
      const [snapshotAfterSourceUpdate] = await sql`select explanation, correct_answer from jlpt_mock_exam_attempt_questions where id=${snapshotBefore.id}`;
      const [answerAfterSourceUpdate] = await sql`select chosen_answer, is_correct from jlpt_mock_exam_answers where attempt_id=${attemptBefore.id} and attempt_question_id=${snapshotBefore.id}`;

      expect(snapshotAfterSourceUpdate).toEqual({ explanation: snapshotBefore.explanation, correct_answer: "A" });
      expect(answerAfterSourceUpdate).toEqual(answerBefore);

      page.once("dialog", (dialog) => dialog.accept());
      await page.getByRole("button", { name: "Submit Latihan" }).click();
      await expect(page.getByText("25%", { exact: true })).toBeVisible();
      await expect(page.getByText("Pembahasan Vocabulary")).toBeVisible();

      const [attemptAfter] = await sql`select score_percent, correct from jlpt_mock_exam_attempts where id=${attemptBefore.id}`;
      expect(attemptAfter).toEqual({ score_percent: 25, correct: 1 });
    } finally {
      await sql`update nihonez_questions set explanation='Pembahasan Vocabulary', correct_answer='A' where id=${QUESTION_IDS[0]}`;
    }
  });

  test("ExamMode: preflight, timer, resume, section lock, break, completion", async ({ page }) => {
    await login(page);
    await startFixture(page, "exam");
    await expect(page.getByRole("heading", { name: "Siap mulai bagian?" })).toBeVisible();
    await page.getByRole("button", { name: "Periksa Media & Mulai" }).click();
    await expect(page.getByText("Pertanyaan Vocabulary", { exact: true })).toBeVisible();
    await chooseA(page);

    await page.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, value: true }); document.dispatchEvent(new Event("visibilitychange")); });
    await expect.poll(async () => Number((await sql`select focus_violations from jlpt_mock_exam_attempts where user_id=${USER_ID} and exam_id=${EXAM_ID} and status='active'`)[0]?.focus_violations ?? 0)).toBeGreaterThan(0);

    page.once("dialog", (dialog) => dialog.accept());
    await page.getByRole("button", { name: "← Keluar" }).click();
    const card = page.locator("article").filter({ hasText: TITLE });
    await expect(card.getByRole("button", { name: "Lanjutkan Ujian" })).toBeVisible();
    await card.getByRole("button", { name: "Lanjutkan Ujian" }).click();
    await expect(page.getByRole("radio", { name: /^A\s+Pilihan A$/ })).toHaveClass(/border-\[#F97316\]/);

    await page.getByRole("button", { name: "Submit Bagian" }).click();
    await expect(page.getByText("Waktu istirahat")).toBeVisible();

    for (const section of ["Grammar", "Reading", "Listening"]) {
      await page.getByRole("button", { name: "Lewati Istirahat" }).click();
      await page.getByRole("button", { name: "Periksa Media & Mulai" }).click();
      await expect(page.getByText(`Pertanyaan ${section}`, { exact: true })).toBeVisible();
      if (section === "Listening" && hasAudioFixture) {
        const unprotected = await page.request.get(`/api/jlpt-exam/media/${QUESTION_IDS[3]}/audio/0`, { failOnStatusCode: false });
        expect(unprotected.status()).toBe(404);
        await page.getByRole("button", { name: "Siapkan Audio" }).click();
        await expect(page.getByRole("button", { name: "Putar Audio Sekali" })).toBeVisible();
        await expect(page.getByLabel("Audio ujian sekali putar")).not.toHaveAttribute("src", /.+/);
        const [claimRow] = await sql`select audio_playback_claims from jlpt_mock_exam_attempts where user_id=${USER_ID} and exam_id=${EXAM_ID} and status='active'`;
        const token = claimRow.audio_playback_claims[Object.keys(claimRow.audio_playback_claims)[0]];
        const protectedMediaUrl = `/api/jlpt-exam/media/${QUESTION_IDS[3]}/audio/0?attemptId=${page.url().split("/").at(-1)}&attemptQuestionId=${Object.keys(claimRow.audio_playback_claims)[0]}&token=${encodeURIComponent(token)}`;
        const audioResponse = await page.request.get(protectedMediaUrl, { failOnStatusCode: false });
        expect(audioResponse.status()).toBe(200);
        await page.reload();
        await expect(page.getByText(/Audio sudah diputar/)).toBeVisible();
      }
      await chooseA(page);
      await page.getByRole("button", { name: "Submit Bagian" }).click();
      if (section !== "Listening") await expect(page.getByText("Waktu istirahat")).toBeVisible();
    }

    await expect(page.getByText("Review Hasil")).toBeVisible();
    await expect(page.getByText("100%", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("4/4 benar")).toBeVisible();
  });

  test("deadline server memindahkan section dan mengunci jawaban lama", async ({ page }) => {
    await login(page);
    await sql`update jlpt_mock_exams set section_durations='{"vocabulary":2,"grammar_reading":300,"language_reading":300,"listening":300}'::jsonb where id=${EXAM_ID}`;
    await startFixture(page, "exam");
    await page.getByRole("button", { name: "Periksa Media & Mulai" }).click();
    await expect(page.getByText("Waktu istirahat")).toBeVisible();
    await expect(page.getByText(/Berikutnya: Tata Bahasa & Membaca/)).toBeVisible();
    await expect(page.getByText("Pertanyaan Vocabulary", { exact: true })).toHaveCount(0);
  });

  test("dua start bersamaan menghasilkan attempt id sama", async ({ browser }) => {
    const first = await loginInNewContext(browser);
    const second = await loginInNewContext(browser);
    try {
      const firstCard = await openDashboard(first.page);
      const secondCard = await openDashboard(second.page);
      await Promise.all([
        firstCard.getByRole("button", { name: "Mulai", exact: true }).click(),
        secondCard.getByRole("button", { name: "Mulai", exact: true }).click(),
      ]);
      await expect(first.page).toHaveURL(/\/attempt\//);
      await expect(second.page).toHaveURL(/\/attempt\//);
      expect(first.page.url().split("/").at(-1)).toBe(second.page.url().split("/").at(-1));
      const rows = await sql`select id from jlpt_mock_exam_attempts where user_id=${USER_ID} and exam_id=${EXAM_ID} and status='active'`;
      expect(rows).toHaveLength(1);
    } finally {
      await first.context.close();
      await second.context.close();
    }
  });

  test("mobile menyembunyikan lalu membuka navigator soal", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await login(page);
    await startFixture(page, "practice");
    await expect(page.locator("aside")).toBeHidden();
    await page.getByRole("button", { name: /Buka navigasi soal/ }).click();
    await expect(page.locator("aside")).toBeVisible();
    await expect(page.getByText("● Oranye: dijawab")).toBeVisible();
    await expect(page.getByRole("button", { name: "Soal 1 dari 4, kosong" })).toBeVisible();
  });

  test("status koneksi mencegah timer dimulai saat offline", async ({ page, context }) => {
    await login(page);
    await startFixture(page, "exam");
    await context.setOffline(true);
    await expect(page.getByText("● Offline")).toBeVisible();
    await expect(page.getByRole("button", { name: "Periksa Media & Mulai" })).toBeDisabled();
    await context.setOffline(false);
    await expect(page.getByText("● Online")).toBeVisible();
  });
});
