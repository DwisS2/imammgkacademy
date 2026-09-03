import { expect, test } from "@playwright/test";
import {
  cleanupRegressionData,
  createUser,
  loginAs,
  seedKaigoQuestion,
  sql,
} from "../utils/regression-fixtures";

test.describe("kaigo student tryout regression", () => {
  test.beforeEach(cleanupRegressionData);
  test.afterEach(cleanupRegressionData);

  test("student starts, answers, refreshes, resumes, submits, appears in history and admin monitoring", async ({ page }) => {
    const admin = await createUser("admin");
    const student = await createUser("user", { allowedMenus: ["kaigofukushi-tryout"] });
    const questionId = await seedKaigoQuestion();

    await loginAs(page, student.email);
    await page.goto("/");
    await page.evaluate((qid) => {
      localStorage.setItem("kaigoFuriganaEnabled", "false");
      localStorage.setItem("kaigoTryoutConfig", JSON.stringify({ mode: "selection", title: "E2E Regression Tryout", questionIds: [qid] }));
      localStorage.removeItem("kaigofukushi_active_session_id");
    }, questionId);

    await page.goto("/kaigofukushi-tryout/quiz");
    await expect(page.getByText("E2E Regression Bidang", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: /Jawaban benar/ }).click();
    await expect(page.getByText("Jawaban benar: A")).toBeVisible();

    await page.reload();
    await expect(page.getByText("Sesi Kuis Dilanjutkan")).toBeVisible();
    await expect(page.getByText("Jawaban benar: A")).toBeVisible();
    await page.getByRole("button", { name: "Selesai" }).click();

    await expect.poll(async () => {
      const [row] = await sql<{ status: string; answered: number; correct: number }[]>`
        select status, answered, correct from tryout_sessions where user_id=${student.id} order by started_at desc limit 1
      `;
      return `${row.status}:${row.answered}:${row.correct}`;
    }).toBe("completed:1:1");

    await page.goto("/kaigofukushi-tryout");
    await expect(page.getByText("E2E Regression Tryout")).toBeVisible();

    await loginAs(page, admin.email);
    await page.goto("/admin/kaigofukushi/monitoring-siswa");
    await page.getByPlaceholder("Cari nama/email").fill(student.email);
    await expect(page.getByText(student.email)).toBeVisible();
    await expect(page.getByText("100%")).toBeVisible();
  });

  test("student can open Kaigo pages when the legacy local login flag is missing", async ({ page }) => {
    const student = await createUser("user", {
      allowedMenus: ["kaigofukushi-tryout", "kaigofukushi-mogi"],
    });

    await loginAs(page, student.email);
    await page.evaluate(() => {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("userEmail");
    });

    await page.goto("/kaigofukushi-tryout");
    await expect(page).toHaveURL(/\/kaigofukushi-tryout$/);
    await expect(page.getByRole("heading", { name: /Latihan ujian kaigo/i })).toBeVisible();

    await page.goto("/kaigofukushi-tryout/mogi");
    await expect(page).toHaveURL(/\/kaigofukushi-tryout\/mogi$/);
    await expect(page.getByRole("heading", { name: "模擬試験", exact: true })).toBeVisible();
  });
});
