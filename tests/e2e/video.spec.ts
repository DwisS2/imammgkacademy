import { expect, test, type Page } from "@playwright/test";

const student = {
  email: "video.student@example.com",
  password: "videopassword123",
};

const admin = {
  email: "video.admin@example.com",
  password: "adminvideo123",
};

async function login(page: Page, credentials: { email: string; password: string }, nextPath: string) {
  const csrfResponse = await page.request.get("/api/auth/csrf");
  expect(csrfResponse.ok()).toBeTruthy();
  const { csrfToken } = await csrfResponse.json();

  const signInResponse = await page.request.post("/api/auth/callback/credentials", {
    form: {
      csrfToken,
      email: credentials.email,
      password: credentials.password,
      redirect: "false",
      json: "true",
    },
    maxRedirects: 0,
    failOnStatusCode: false,
  });

  expect([200, 302]).toContain(signInResponse.status());
  await page.goto(nextPath);
  await hideNavigationLoading(page);
  await expect(page).toHaveURL(new RegExp(`${nextPath.replace(/\//g, "\\/")}`));
}

async function hideNavigationLoading(page: Page) {
  await page.addStyleTag({
    content: '[aria-label="Memuat halaman"] { display: none !important; pointer-events: none !important; }',
  });
}

test.describe("video learning - halaman depan", () => {
  test("murid bisa membuka playlist, player, catatan, dan diskusi video", async ({ page }) => {
    await login(page, student, "/video");

    await expect(page.getByRole("heading", { name: /Belajar dari/i })).toBeVisible();
    await expect(page.getByText("N5 Starter: Hiragana, Salam, dan Kalimat Dasar")).toBeVisible();
    await expect(page.getByText("Draft: Kelas Percakapan N4")).toHaveCount(0);
    await expect(page.getByText("3 Modul")).toBeVisible();

    await page.getByRole("link", { name: /N5 Starter: Hiragana/i }).click();
    await expect(page.getByRole("heading", { name: "N5 Starter: Hiragana, Salam, dan Kalimat Dasar" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Cara belajar hiragana/i })).toBeVisible();
    await expect(page.getByText("PDF").first()).toBeVisible();

    await page.getByRole("link", { name: /Cara belajar hiragana/i }).click();
    await expect(page.getByRole("heading", { name: "01 - Cara belajar hiragana dengan urutan yang benar" })).toBeVisible();

    const player = page.locator("iframe[title='01 - Cara belajar hiragana dengan urutan yang benar']");
    await expect(player).toBeVisible();
    await expect(player).toHaveAttribute("src", /youtube\.com\/embed\/jNQXAC9IVRw/);

    await expect(page.getByRole("button", { name: "Selesai" })).toBeVisible();
    await expect(page.getByPlaceholder(/Tulis catatan dari video ini/i)).toContainText("Review gojuuon setiap pagi");

    await page.getByRole("button", { name: /Diskusi/i }).click();
    await expect(page.getByText("Sensei, kalau huruf mirip seperti sa dan chi")).toBeVisible();
    await expect(page.getByText("Pisahkan latihan bentuk dan bunyi")).toBeVisible();
  });
});

test.describe("video learning - admin", () => {
  test("admin bisa melihat playlist, kelola video, preview YouTube, dan komentar", async ({ page }) => {
    await login(page, admin, "/admin/video");

    await expect(page.getByRole("heading", { name: "Video Belajar" })).toBeVisible();
    await expect(page.getByText("N5 Starter: Hiragana, Salam, dan Kalimat Dasar")).toBeVisible();
    await expect(page.getByText("Draft: Kelas Percakapan N4")).toBeVisible();

    await page.locator('a[href="/admin/video/8d35252b-4e58-43ad-9dc8-6f09f9b60f1f"]').click();
    await expect(page.getByRole("heading", { name: "N5 Starter: Hiragana, Salam, dan Kalimat Dasar" })).toBeVisible();
    await expect(page.getByText("01 - Cara belajar hiragana dengan urutan yang benar")).toBeVisible();
    await expect(page.getByText("PDF").first()).toBeVisible();

    await page.getByRole("button", { name: "Tambah Video" }).click();
    await expect(page.getByRole("heading", { name: "Tambah Video" })).toBeVisible();
    const videoForm = page.locator("form").filter({ has: page.getByRole("heading", { name: "Tambah Video" }) });
    await videoForm.locator("input").nth(0).fill("Preview test video");
    await videoForm.locator("input").nth(1).fill("https://www.youtube.com/watch?v=jNQXAC9IVRw");
    await expect(videoForm.locator("iframe")).toHaveAttribute("src", /youtube\.com\/embed\/jNQXAC9IVRw/);
    await page.getByRole("button", { name: "Batal" }).click();

    await page.getByRole("button", { name: "Komentar", exact: true }).click();
    await page.locator("select").selectOption("d0766d21-1c59-4fe8-8c74-74f36dd7a4c2");
    await expect(page.getByText("Sensei, kalau huruf mirip seperti sa dan chi")).toBeVisible();
    await expect(page.getByText("Balasan Admin").first()).toBeVisible();
    await expect(page.getByText("Pisahkan latihan bentuk dan bunyi")).toBeVisible();
  });
});
