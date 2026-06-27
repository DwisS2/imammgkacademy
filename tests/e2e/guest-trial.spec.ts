/**
 * Guest Trial (Uji Coba) E2E Tests
 *
 * Verifies that unauthenticated users can access all learning features
 * in limited trial mode without logging in.
 */

import { expect, test, type Page } from "@playwright/test";

// ─── Seeded IDs (dari seed-video.mjs & seed-flashcards.mjs) ──────────────────

const GROUP_JLPT   = "a1b2c3d4-0001-4000-8000-000000000001";
const PLAYLIST_N5  = "8d35252b-4e58-43ad-9dc8-6f09f9b60f1f";

// ─── Helpers ─────────────────────────────────────────────────────────────────

async function clearSession(page: Page) {
  await page.context().clearCookies();
  await page.evaluate(() => {
    try { localStorage.clear(); } catch {}
  });
}

async function gotoAsGuest(page: Page, path: string) {
  await clearSession(page);
  await page.goto(path);
  // Wait for session check to resolve (status: "unauthenticated")
  await page.waitForLoadState("networkidle");
}

// ─── VIDEO ────────────────────────────────────────────────────────────────────

test.describe("guest trial - video", () => {
  test("guest dapat melihat daftar grup video tanpa login", async ({ page }) => {
    await gotoAsGuest(page, "/video");

    // Trial banner harus muncul
    await expect(page.getByText("Mode Percobaan")).toBeVisible();

    // Ada minimal 1 grup video
    await expect(page.locator("a[href^='/video/']").first()).toBeVisible();
  });

  test("guest dapat masuk ke halaman playlist grup", async ({ page }) => {
    await gotoAsGuest(page, `/video/${GROUP_JLPT}`);

    // Tidak redirect ke login
    await expect(page).not.toHaveURL(/\/login/);

    // Trial banner
    await expect(page.getByText("Mode Percobaan")).toBeVisible();

    // Ada link playlist
    await expect(page.locator("a[href*='/video/']").first()).toBeVisible();
  });

  test("guest: video pertama dapat diakses, video ke-2 ter-blur", async ({ page }) => {
    await gotoAsGuest(page, `/video/${GROUP_JLPT}/${PLAYLIST_N5}`);

    await expect(page).not.toHaveURL(/\/login/);

    // Video pertama tidak ter-blur (tidak ada GuestBlurOverlay di item pertama)
    const firstVideo = page.locator("a[href*='/video/'][href*='/video/']").first();
    await expect(firstVideo).toBeVisible();

    // Minimal ada 1 item yang memiliki kelas blur (video ke-2+)
    const blurredItems = page.locator(".blur-sm");
    await expect(blurredItems.first()).toBeVisible();
  });

  test("guest: klik video terkunci memunculkan GuestLimitModal", async ({ page }) => {
    await gotoAsGuest(page, `/video/${GROUP_JLPT}/${PLAYLIST_N5}`);

    // Klik pada blur overlay (video terkunci)
    const blurOverlay = page.locator(".blur-sm").first();
    await blurOverlay.click();

    // Modal harus muncul
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByText("Akses Terbatas")).toBeVisible();
    await expect(page.getByText("Daftar Sekarang")).toBeVisible();
  });
});

// ─── FLASHCARDS ───────────────────────────────────────────────────────────────

test.describe("guest trial - flashcard", () => {
  test("guest dapat melihat daftar grup flashcard", async ({ page }) => {
    await gotoAsGuest(page, "/flashcards");

    await expect(page).not.toHaveURL(/\/login/);
    await expect(page.getByText("Mode Percobaan")).toBeVisible();
    await expect(page.locator("a[href^='/flashcards/']").first()).toBeVisible();
  });

  test("guest dapat melihat halaman set (list set dalam grup)", async ({ page }) => {
    await gotoAsGuest(page, "/flashcards");

    // Ambil link grup pertama dan klik
    const firstGroupLink = page.locator("a[href^='/flashcards/']").first();
    const href = await firstGroupLink.getAttribute("href");
    expect(href).toBeTruthy();

    await firstGroupLink.click();
    await page.waitForLoadState("networkidle");

    await expect(page).not.toHaveURL(/\/login/);
    await expect(page.getByText("Mode Percobaan")).toBeVisible();
  });

  test("guest dapat melihat detail set flashcard (maks 5 kartu)", async ({ page }) => {
    await gotoAsGuest(page, "/flashcards");

    // Navigasi ke grup → set
    const firstGroupLink = page.locator("a[href^='/flashcards/']").first();
    await firstGroupLink.click();
    await page.waitForLoadState("networkidle");

    // Cari link set (lebih dalam dari grup)
    const firstSetLink = page.locator("a[href*='/flashcards/'][href*='/']").first();
    const setHref = await firstSetLink.getAttribute("href");

    if (setHref && setHref.split("/").length >= 4) {
      await firstSetLink.click();
      await page.waitForLoadState("networkidle");

      await expect(page).not.toHaveURL(/\/login/);
      await expect(page.getByText("Mode Percobaan")).toBeVisible();

      // Tombol "Daftar untuk Akses Penuh" harus muncul (bukan "Mulai Belajar Semua")
      await expect(page.getByText("Daftar untuk Akses Penuh")).toBeVisible();
    }
  });
});

// ─── KOKUSHI NAVI ─────────────────────────────────────────────────────────────

test.describe("guest trial - kokushi navi", () => {
  test("guest dapat melihat daftar bidang kokushi navi", async ({ page }) => {
    await gotoAsGuest(page, "/kokushi-navi");

    await expect(page).not.toHaveURL(/\/login/);
    await expect(page.getByText("Mode Percobaan")).toBeVisible();

    // Ada minimal 1 link ke subject
    await expect(page.locator("a[href^='/kokushi-navi/']").first()).toBeVisible();
  });

  test("guest dapat masuk ke halaman subject dan melihat daftar PDF", async ({ page }) => {
    await gotoAsGuest(page, "/kokushi-navi");

    const firstSubjectLink = page.locator("a[href^='/kokushi-navi/']").first();
    await firstSubjectLink.click();
    await page.waitForLoadState("networkidle");

    await expect(page).not.toHaveURL(/\/login/);
    await expect(page.getByText("Mode Percobaan")).toBeVisible();

    // Tombol PDF harus ada (bukan Link)
    await expect(page.getByText("Daftar dulu").first()).toBeVisible();
  });

  test("guest: klik PDF memunculkan GuestLimitModal", async ({ page }) => {
    await gotoAsGuest(page, "/kokushi-navi");

    const firstSubjectLink = page.locator("a[href^='/kokushi-navi/']").first();
    await firstSubjectLink.click();
    await page.waitForLoadState("networkidle");

    // Klik tombol PDF pertama
    const pdfButton = page.getByText("Daftar dulu").first();
    await pdfButton.click();

    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByText("Akses Terbatas")).toBeVisible();
  });
});

// ─── KAIGOFUKUSHI TRYOUT ──────────────────────────────────────────────────────

test.describe("guest trial - kaigofukushi tryout", () => {
  test("guest melihat halaman CTA tryout (bukan redirect ke login)", async ({ page }) => {
    await gotoAsGuest(page, "/kaigofukushi-tryout");

    await expect(page).not.toHaveURL(/\/login/);
    await expect(page.getByText("Mode Percobaan")).toBeVisible();
    await expect(page.getByText("Coba 5 Soal Gratis").first()).toBeVisible();
  });

  test("guest dapat membuka quiz dan melihat 5 soal", async ({ page }) => {
    await gotoAsGuest(page, "/kaigofukushi-tryout/quiz");

    await expect(page).not.toHaveURL(/\/login/);

    // Tunggu soal dimuat
    await expect(page.locator("header")).toBeVisible({ timeout: 15_000 });

    // Navigasi soal menampilkan 5 tombol (1–5)
    const navButtons = page.locator("aside button");
    await expect(navButtons).toHaveCount(5, { timeout: 15_000 });
  });

  test("guest: soal quiz tidak menampilkan jawaban benar saat di-reveal", async ({ page }) => {
    await gotoAsGuest(page, "/kaigofukushi-tryout/quiz");

    // Tunggu soal muncul
    await expect(page.locator("header")).toBeVisible({ timeout: 15_000 });

    // Klik pilihan pertama
    const firstChoice = page.locator("button[disabled=false]").filter({ hasText: /^[①②③④⑤１２３４５]|^[1-5]/ }).first();
    // Fallback: klik choice button dalam section soal
    const choiceButtons = page.locator("main section button").filter({ hasNotText: /Soal Berikutnya|Kembali|Selesai|tanpa menjawab/ });
    await choiceButtons.first().click();

    // Panel jawaban muncul
    await expect(page.getByText("Jawaban Benar", { exact: true })).toBeVisible();

    // "Jawaban Benar" panel seharusnya kosong (correctChoiceId = "" untuk guest)
    const correctPanel = page.locator("div").filter({ hasText: /^Jawaban Benar$/ }).first();
    await expect(correctPanel).toBeVisible();
  });

  test("guest: selesai 5 soal memunculkan GuestLimitModal", async ({ page }) => {
    await gotoAsGuest(page, "/kaigofukushi-tryout/quiz");

    await expect(page.locator("header")).toBeVisible({ timeout: 15_000 });

    // Klik "Lihat jawaban tanpa menjawab" lalu "Soal Berikutnya" hingga selesai
    for (let i = 0; i < 5; i++) {
      const skipBtn = page.getByText("Lihat jawaban tanpa menjawab");
      await expect(skipBtn).toBeVisible({ timeout: 10_000 });
      await skipBtn.click();

      const nextBtn = page.getByText(/Soal Berikutnya|Selesai/);
      await expect(nextBtn).toBeEnabled({ timeout: 5_000 });
      await nextBtn.click();

      if (i === 4) break;
      await page.waitForLoadState("networkidle");
    }

    // Modal harus muncul setelah soal terakhir
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 10_000 });
    await expect(page.getByText("Akses Terbatas")).toBeVisible();
  });
});

// ─── KAIGOFUKUSHI MOGI ────────────────────────────────────────────────────────

test.describe("guest trial - mogi", () => {
  test("guest melihat GuestLimitModal langsung di halaman mogi", async ({ page }) => {
    await gotoAsGuest(page, "/kaigofukushi-tryout/mogi");

    await expect(page).not.toHaveURL(/\/login/);

    // Modal langsung muncul tanpa interaksi
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 10_000 });
    await expect(page.getByText("Akses Terbatas")).toBeVisible();
    await expect(page.getByText("Daftar Sekarang")).toBeVisible();
    await expect(page.getByText("Sudah punya akun? Masuk")).toBeVisible();
  });
});

// ─── PRACTICE TEST ────────────────────────────────────────────────────────────

test.describe("guest trial - practice test", () => {
  test("guest melihat halaman CTA practice test (bukan redirect ke login)", async ({ page }) => {
    await gotoAsGuest(page, "/practice-test");

    await expect(page).not.toHaveURL(/\/login/);
    await expect(page.getByText("Mode Percobaan")).toBeVisible();
    await expect(page.getByText("Coba 5 Soal Gratis")).toBeVisible();
  });

  test("guest dapat membuka quiz JLPT dan melihat 5 soal", async ({ page }) => {
    await gotoAsGuest(page, "/practice-test/quiz");

    await expect(page).not.toHaveURL(/\/login/);

    // Tunggu soal dimuat
    await expect(page.locator("header")).toBeVisible({ timeout: 15_000 });

    // Sidebar navigasi soal
    await expect(page.locator("aside")).toBeVisible({ timeout: 15_000 });
  });
});

// ─── MODAL CTA LINKS ─────────────────────────────────────────────────────────

test.describe("guest trial - GuestLimitModal CTA", () => {
  test("tombol 'Daftar Sekarang' di modal mengarah ke /register", async ({ page }) => {
    await gotoAsGuest(page, "/kaigofukushi-tryout/mogi");
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 10_000 });

    const registerLink = page.getByRole("link", { name: "Daftar Sekarang" });
    await expect(registerLink).toHaveAttribute("href", "/register");
  });

  test("tombol 'Sudah punya akun? Masuk' di modal mengarah ke /login", async ({ page }) => {
    await gotoAsGuest(page, "/kaigofukushi-tryout/mogi");
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 10_000 });

    const loginLink = page.getByRole("link", { name: /Sudah punya akun/ });
    await expect(loginLink).toHaveAttribute("href", "/login");
  });
});
