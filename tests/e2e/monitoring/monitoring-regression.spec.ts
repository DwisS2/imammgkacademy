import { expect, test } from "@playwright/test";
import {
  cleanupRegressionData,
  createUser,
  loginAs,
  seedCompletedKaigoAttempt,
  seedKaigoQuestion,
} from "../utils/regression-fixtures";

test.describe("monitoring regression", () => {
  test.beforeEach(cleanupRegressionData);
  test.afterEach(cleanupRegressionData);

  test("not-started and practiced students are filterable, detail opens, and CSV exports", async ({ page }) => {
    const admin = await createUser("admin");
    const notStarted = await createUser("user", { allowedMenus: ["kaigofukushi-tryout"] });
    const practiced = await createUser("user", { allowedMenus: ["kaigofukushi-tryout"] });
    const questionId = await seedKaigoQuestion();
    await seedCompletedKaigoAttempt(practiced.id, questionId);

    await loginAs(page, admin.email);
    await page.goto("/admin/kaigofukushi/monitoring-siswa");

    await page.getByPlaceholder("Cari nama/email").fill(notStarted.email);
    await expect(page.getByText(notStarted.email)).toBeVisible();
    await expect(page.getByRole("table").getByText("Belum mulai")).toBeVisible();

    await page.getByPlaceholder("Cari nama/email").fill(practiced.email);
    await expect(page.getByText(practiced.email)).toBeVisible();
    await expect(page.getByText("100%")).toBeVisible();

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Export CSV" }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/kaigo-monitoring-siswa-.*\.csv/);

    await page.getByRole("link", { name: /Detail/ }).first().click();
    await expect(page.getByText(practiced.email)).toBeVisible();
  });
});
