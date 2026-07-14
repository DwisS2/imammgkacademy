import { expect, test } from "@playwright/test";
import { cleanupRegressionData, createUser, loginAs } from "../utils/regression-fixtures";

test.describe("authorization regression", () => {
  test.beforeEach(cleanupRegressionData);
  test.afterEach(cleanupRegressionData);

  test("guest, user, teacher, and admin receive the correct admin access behavior", async ({ page }) => {
    await page.goto("/admin/kaigofukushi");
    await expect(page).toHaveURL(/\/login/);

    const user = await createUser("user", { allowedMenus: ["kaigofukushi-tryout"] });
    await loginAs(page, user.email);
    await page.goto("/admin/kaigofukushi");
    await expect(page).not.toHaveURL(/\/admin\/kaigofukushi/);
    await expect(page.getByRole("heading", { name: "Manajemen Bank Soal" })).toHaveCount(0);

    const teacher = await createUser("teacher");
    await loginAs(page, teacher.email);
    await page.goto("/admin/kaigofukushi");
    await expect(page).not.toHaveURL(/\/admin\/kaigofukushi/);
    await expect(page.getByRole("heading", { name: "Manajemen Bank Soal" })).toHaveCount(0);

    const admin = await createUser("admin");
    await loginAs(page, admin.email);
    await page.goto("/admin/kaigofukushi");
    await expect(page.getByRole("heading", { name: "Manajemen Bank Soal" })).toBeVisible();
  });
});
