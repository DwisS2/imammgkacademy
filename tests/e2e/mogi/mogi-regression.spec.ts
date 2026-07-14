import { expect, test } from "@playwright/test";
import {
  callerFor,
  cleanupRegressionData,
  createUser,
  loginAs,
  seedMogiExam,
  sql,
} from "../utils/regression-fixtures";

test.describe("mogi regression", () => {
  test.beforeEach(cleanupRegressionData);
  test.afterEach(cleanupRegressionData);

  test("student session, delete guard archive, archived question excluded from new sessions, answers preserved", async ({ page }) => {
    const admin = await createUser("admin");
    const student = await createUser("user", { allowedMenus: ["kaigofukushi-mogi"] });
    const { examId, questions } = await seedMogiExam();
    const studentCaller = callerFor(student);
    const adminCaller = callerFor(admin);

    const session = await studentCaller.mogi.startSession({ examId, forceNew: true });
    await studentCaller.mogi.saveAnswer({
      sessionId: session.sessionId,
      questionId: questions[0].id,
      questionNumber: 1,
      selectedOption: 1,
      currentIndex: 0,
    });

    const deleteResult = await adminCaller.adminMogi.deleteQuestion({ id: questions[0].id });
    expect(deleteResult.archived).toBe(true);

    const [answerCount] = await sql<{ count: number }[]>`select count(*)::int count from mogi_user_answers where question_id=${questions[0].id}`;
    expect(answerCount.count).toBe(1);

    const visibleQuestions = await studentCaller.mogi.getQuestions({ examId });
    expect(visibleQuestions.map((question) => question.id)).not.toContain(questions[0].id);
    expect(visibleQuestions.map((question) => question.id)).toContain(questions[1].id);

    await expect(studentCaller.mogi.saveAnswer({
      sessionId: session.sessionId,
      questionId: questions[0].id,
      questionNumber: 1,
      selectedOption: 1,
      currentIndex: 0,
    })).rejects.toThrow(/Soal tidak ditemukan/);

    await loginAs(page, admin.email);
    await page.goto("/admin/kaigofukushi/mogi/daftar-ujian");
    await expect(page.getByRole("heading", { name: "Daftar Ujian MOGI" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Ujian Baru" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Tambah Soal" })).toHaveCount(0);
    await expect(page.getByText("E2E MOGI Regression")).toBeVisible();
    await expect(page.getByRole("button", { name: /Kaigo Fukushi/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /^JLPT/i })).toBeVisible();
    await expect(page.locator('a[href="/admin/mogi"]')).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Daftar Ujian" }).first()).toHaveAttribute("aria-current", "page");
    await page.screenshot({ path: "tmp/mogi-sidebar-daftar-ujian.png", fullPage: true });

    await page.goto("/admin/mogi");
    await expect(page).toHaveURL(/\/admin\/kaigofukushi\/mogi\/daftar-ujian$/);

    await page.goto(`/admin/kaigofukushi/mogi/bank-soal?examId=${examId}`);
    await expect(page.getByRole("heading", { name: "Bank Soal MOGI" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Tambah Soal" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Ujian Baru" })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Bank Soal MOGI" }).first()).toHaveAttribute("aria-current", "page");
    await expect(page.getByText("Filter ujian aktif:").first()).toBeVisible();
    await expect(page.getByText("E2E MOGI Q2")).toBeVisible();
    await page.screenshot({ path: "tmp/mogi-bank-soal-separated.png", fullPage: true });

    const fullExplanation = {
      inti_soal: "<p>Inti soal lama lengkap</p>",
      keyword_kokushi: ["keyword-a", "keyword-b", "keyword-c"],
      jebakan_soal: "<p>Penjelasan hasil lama</p>",
      cara_cepat: "<p>Cara cepat lama</p>",
      penjelasan_ja: "<p>日本語の説明</p>",
      penjelasan_id: "<p>Pembahasan utama lama</p>",
      materi_inti: "<p>Jawaban soal lama</p>",
      hafalan_10detik: "<p>Hafalan logis lama</p>",
    };
    const fullOptions = [
      { no: 1, text_ja: "選択肢 1", verdict: "wrong", explanation_ja: "<p>JA opsi 1</p>", explanation_id: "<p>ID opsi 1</p>" },
      { no: 2, text_ja: "正解 2", verdict: "correct", explanation_ja: "<p>JA opsi 2</p>", explanation_id: "<p>ID opsi 2</p>" },
      { no: 3, text_ja: "選択肢 3", verdict: "wrong", explanation_ja: "<p>JA opsi 3</p>", explanation_id: "<p>ID opsi 3</p>" },
      { no: 4, text_ja: "選択肢 4", verdict: "wrong", explanation_ja: "<p>JA opsi 4</p>", explanation_id: "<p>ID opsi 4</p>" },
    ];
    await sql`update mogi_questions set question_ja='E2E MOGI Q2 日本語', explanation=${sql.json(fullExplanation)}, options=${sql.json(fullOptions)}, answer=2 where id=${questions[1].id}`;
    const [beforePreserve] = await sql<{ explanation: typeof fullExplanation; options: typeof fullOptions }[]>`select explanation, options from mogi_questions where id=${questions[1].id}`;
    await page.reload();
    await page.getByRole("row").filter({ hasText: "E2E MOGI Q2" }).getByRole("button", { name: "Edit" }).click();
    await page.getByRole("button", { name: /Pilihan/i }).click();
    await expect(page.getByText("Pembahasan Pilihan 3")).toBeVisible();
    await page.getByRole("button", { name: /Pembahasan/i }).click();
    await expect(page.getByText("Cara Cepat", { exact: true })).toBeVisible();
    await expect(page.getByText("Inti Soal", { exact: true })).toBeVisible();
    await expect(page.getByText("Jawaban Soal", { exact: true })).toBeVisible();
    await expect(page.getByText("Penjelasan Hasil", { exact: true })).toBeVisible();
    await expect(page.getByText("Hafalan Logis", { exact: true })).toBeVisible();
    await expect(page.getByText("Kata Kunci", { exact: true })).toBeVisible();
    await page.screenshot({ path: "tmp/mogi-full-explanation-form.png", fullPage: true });
    await page.getByRole("button", { name: "Preview" }).last().click();
    await expect(page.getByText("keyword-a")).toBeVisible();
    await expect(page.getByText("Jawaban Soal", { exact: true }).first()).toBeVisible();
    await page.screenshot({ path: "tmp/mogi-full-explanation-preview.png", fullPage: true });
    await page.getByRole("button", { name: "Simpan Perubahan" }).click();
    await expect(page.getByRole("heading", { name: /Edit Soal/i })).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Bank Soal MOGI" })).toBeVisible();
    const [afterPreserve] = await sql<{ explanation: typeof fullExplanation; options: typeof fullOptions }[]>`select explanation, options from mogi_questions where id=${questions[1].id}`;
    expect(afterPreserve.explanation).toEqual(beforePreserve.explanation);
    expect(afterPreserve.options).toEqual(beforePreserve.options);

    await page.getByRole("button", { name: "Tambah Soal" }).click();
    await expect(page.getByRole("heading", { name: "Tambah Soal" })).toBeVisible();
    await page.screenshot({ path: "tmp/mogi-question-form-tiptap.png", fullPage: true });
    await page.getByRole("button", { name: "Simpan Soal" }).click();
    await expect(page.getByText("Pertanyaan wajib diisi.").first()).toBeVisible();
    await page.screenshot({ path: "tmp/mogi-question-validation.png", fullPage: true });
    await page.getByLabel("Nomor").fill("3");
    await page.getByLabel("Tema").fill("E2E Create");
    await page.locator('.tiptap[contenteditable="true"]').nth(1).fill("E2E created MOGI question 日本語");
    await page.getByRole("button", { name: /Pilihan/i }).click();
    await page.getByLabel("Pilihan 1").fill("正解");
    await page.getByLabel("Pilihan 2").fill("不正解");
    await page.getByLabel("Pilihan 3").fill("選択肢3");
    await page.getByLabel("Pilihan 4").fill("選択肢4");
    await page.getByLabel("Pilihan 5").fill("選択肢5");
    await page.getByRole("button", { name: /Pembahasan/i }).click();
    await page.locator('.tiptap[contenteditable="true"]').first().fill("Pembahasan admin untuk soal MOGI.");
    await page.getByRole("button", { name: "Preview" }).last().click();
    await expect(page.getByText("Kunci Admin")).toBeVisible();
    await page.screenshot({ path: "tmp/mogi-question-preview.png", fullPage: true });
    await page.screenshot({ path: "tmp/mogi-question-sticky-action-bar.png", fullPage: true });
    await page.getByRole("button", { name: "Simpan Soal" }).click();
    await expect(page.getByText("E2E created MOGI question")).toBeVisible();

    await page.getByRole("row").filter({ hasText: "E2E created MOGI question" }).getByRole("button", { name: "Edit" }).click();
    await page.getByLabel("Tema").fill("E2E Dirty");
    let dirtyDialogSeen = false;
    page.once("dialog", async (dialog) => {
      dirtyDialogSeen = true;
      await dialog.dismiss();
    });
    await page.getByRole("button", { name: "Tutup modal soal" }).click();
    expect(dirtyDialogSeen).toBe(true);
    await expect(page.getByRole("heading", { name: /Edit Soal/i })).toBeVisible();
    await page.screenshot({ path: "tmp/mogi-question-unsaved-warning.png", fullPage: true });
    page.once("dialog", async (dialog) => { await dialog.accept(); });
    await page.getByRole("button", { name: "Tutup modal soal" }).click();

    await page.goto("/admin/kaigofukushi/mogi/dashboard");
    await expect(page.getByRole("heading", { name: "Dashboard MOGI" })).toBeVisible();
    await page.screenshot({ path: "tmp/mogi-dashboard.png", fullPage: true });
    await page.goto("/admin/kaigofukushi/mogi/monitoring-siswa");
    await expect(page.getByRole("heading", { name: "Monitoring Siswa MOGI" })).toBeVisible();

    await page.goto(`/admin/kaigofukushi/mogi/ujian/${examId}`);
    await expect(page.getByRole("heading", { name: "E2E" })).toBeVisible();
    await expect(page.getByText("Kaigo Fukushi / MOGI Tryout / Detail Ujian")).toBeVisible();
    await expect(page.getByRole("button", { name: "Overview" })).toBeVisible();
    await page.screenshot({ path: "tmp/mogi-exam-detail-overview.png", fullPage: true });
    await page.getByRole("button", { name: "Peserta" }).click();
    await expect(page.getByText(student.email)).toBeVisible();
    const studentRow = page.getByRole("row").filter({ hasText: student.email });
    await expect(studentRow.getByRole("link", { name: "Detail" })).toBeVisible();
    await expect(studentRow.getByRole("link", { name: "Attempt" })).toBeVisible();
    await page.screenshot({ path: "tmp/mogi-exam-participants.png", fullPage: true });
    await page.getByRole("button", { name: "Bank Soal" }).click();
    await expect(page.getByText("Tambah / Edit Soal")).toBeVisible();
    await expect(page.getByText("ID Q2")).toBeVisible();
    await page.screenshot({ path: "tmp/mogi-exam-questions.png", fullPage: true });
    await page.getByRole("link", { name: "Tambah / Edit Soal" }).click();
    await expect(page).toHaveURL(new RegExp(`/admin/kaigofukushi/mogi/bank-soal\\?examId=${examId}`));
    await expect(page.getByText("Filter ujian aktif:").first()).toBeVisible();
    await page.screenshot({ path: "tmp/mogi-detail-to-bank-soal.png", fullPage: true });
    await page.goto(`/admin/kaigofukushi/mogi/ujian/${examId}`);
    await page.getByRole("button", { name: "Analitik", exact: true }).click();
    await expect(page.getByText("Distribusi nilai")).toBeVisible();
    await page.screenshot({ path: "tmp/mogi-exam-analytics.png", fullPage: true });
    await page.getByRole("button", { name: "Pengaturan" }).click();
    await expect(page.getByText("Duplicate ujian")).toBeVisible();
    await page.screenshot({ path: "tmp/mogi-exam-settings.png", fullPage: true });
  });
});
