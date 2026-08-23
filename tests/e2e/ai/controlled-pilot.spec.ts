import { expect, test } from "@playwright/test";
import {
  cleanupRegressionData,
  createUser,
  loginAs,
  sql,
} from "../utils/regression-fixtures";

test("admin can start, enroll a student, and cancel a controlled pilot", async ({
  page,
}) => {
  await cleanupRegressionData();
  const admin = await createUser("admin");
  const student = await createUser("user", { allowedMenus: ["theory"] });
  try {
    await loginAs(page, admin.email);
    await page.goto("/admin/ai#pilot");
    await page.getByRole("button", { name: "Mulai Pilot 30 Hari" }).click();
    await expect(page.getByText("0 peserta · 30 hari tersisa")).toBeVisible();
    await page.getByLabel("Tambah murid ke pilot").selectOption(student.id);
    await page.getByRole("button", { name: "Tambah Peserta" }).click();
    await expect(page.getByText("1 peserta · 30 hari tersisa")).toBeVisible();
    await expect(
      page.getByRole("button", {
        name: `Keluarkan ${student.email} dari pilot`,
      }),
    ).toBeVisible();
    page.once("dialog", (dialog) => dialog.accept());
    await page.getByRole("button", { name: "Batalkan Pilot" }).click();
    await expect(
      page.getByRole("button", { name: "Mulai Pilot 30 Hari" }),
    ).toBeVisible();
  } finally {
    await sql`delete from ai_pilot_runs where created_by = ${admin.id}`;
    await cleanupRegressionData();
  }
});
