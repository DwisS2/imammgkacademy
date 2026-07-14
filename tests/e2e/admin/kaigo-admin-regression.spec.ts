import { expect, test } from "@playwright/test";
import {
  callerFor,
  cleanupRegressionData,
  createUser,
  loginAs,
  seedCompletedKaigoAttempt,
  sql,
  uniqueId,
} from "../utils/regression-fixtures";

test.describe("kaigo admin bank soal regression", () => {
  test.beforeEach(cleanupRegressionData);
  test.afterEach(cleanupRegressionData);

  test("create, search, preview, edit, bulk status, restore, and delete guard", async ({ page }) => {
    const admin = await createUser("admin");
    const student = await createUser("user", { allowedMenus: ["kaigofukushi-tryout"] });
    const adminCaller = callerFor(admin);
    const questionId = uniqueId("admin-question");

    await adminCaller.admin.createQuestion({
      id: questionId,
      source: "kaigofukushi",
      year: 2099,
      examRound: "e2e",
      subjectId: 9902,
      subjectName: "E2E Admin Bidang",
      number: 7,
      promptHtml: `<p>${questionId} prompt</p>`,
      choices: [
        { id: "a", label: "A", html: "Benar" },
        { id: "b", label: "B", html: "Salah" },
      ],
      correctChoiceId: "a",
      explanationHtml: "<p>Pembahasan admin regression</p>",
      explanationId: null,
      difficulty: "medium",
      isVerified: true,
    });

    await loginAs(page, admin.email);
    await page.goto(`/admin/kaigofukushi?q=${encodeURIComponent(questionId)}`);
    await expect(page.getByText(questionId, { exact: true })).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`q=${questionId}`));

    await page.getByRole("button", { name: "Preview" }).first().click();
    await expect(page.getByText("Preview Soal Admin")).toBeVisible();
    await expect(page.getByText("Pembahasan admin regression")).toBeVisible();
    await page.getByRole("button", { name: "x" }).last().click();

    await adminCaller.admin.updateQuestion({
      targetId: questionId,
      data: {
        id: questionId,
        source: "kaigofukushi",
        year: 2099,
        examRound: "e2e",
        subjectId: 9902,
        subjectName: "E2E Admin Bidang",
        number: 8,
        promptHtml: `<p>${questionId} edited prompt</p>`,
        choices: [
          { id: "a", label: "A", html: "Benar edited" },
          { id: "b", label: "B", html: "Salah edited" },
        ],
        correctChoiceId: "a",
        explanationHtml: "<p>Pembahasan edited</p>",
        explanationId: null,
        difficulty: "hard",
        isVerified: true,
      },
    });
    await page.reload();
    await expect(page.getByText(`${questionId} edited prompt`)).toBeVisible();

    async function selectSingleRow() {
      await page.locator("tbody input[type='checkbox']").first().check();
    }

    page.on("dialog", (dialog) => dialog.accept());
    await selectSingleRow();
    await page.locator("select").filter({ has: page.locator("option[value='deactivate']") }).last().selectOption("deactivate");
    await page.getByRole("button", { name: "Terapkan" }).click();
    await expect.poll(async () => {
      const [row] = await sql<{ is_verified: boolean }[]>`select is_verified from questions where id=${questionId}`;
      return row.is_verified;
    }).toBe(false);

    await selectSingleRow();
    await page.locator("select").filter({ has: page.locator("option[value='activate']") }).last().selectOption("activate");
    await page.getByRole("button", { name: "Terapkan" }).click();
    await expect.poll(async () => {
      const [row] = await sql<{ is_verified: boolean }[]>`select is_verified from questions where id=${questionId}`;
      return row.is_verified;
    }).toBe(true);

    await selectSingleRow();
    await page.locator("select").filter({ has: page.locator("option[value='archive']") }).last().selectOption("archive");
    await page.getByRole("button", { name: "Terapkan" }).click();
    await expect.poll(async () => {
      const [row] = await sql<{ is_verified: boolean }[]>`select is_verified from questions where id=${questionId}`;
      return row.is_verified;
    }).toBe(false);

    await adminCaller.admin.bulkUpdateQuestions({ ids: [questionId], action: "activate" });
    await seedCompletedKaigoAttempt(student.id, questionId);

    await page.goto(`/admin/kaigofukushi?q=${encodeURIComponent(questionId)}`);
    await page.getByRole("button", { name: "Hapus" }).first().click();
    await page.getByRole("button", { name: "Hapus / Nonaktifkan" }).click();
    await expect.poll(async () => {
      const [row] = await sql<{ count: number; is_verified: boolean }[]>`select count(*)::int count, bool_or(is_verified) as is_verified from questions where id=${questionId}`;
      return `${row.count}:${row.is_verified}`;
    }).toBe("1:false");
  });
});
