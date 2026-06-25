import { expect, test, type Page } from "@playwright/test";

// ─── Credentials (seeded by scripts/seed-flashcards.mjs) ─────────────────────

const student = {
  email: "flashcard.student@example.com",
  password: "flashcardpassword123",
};

const admin = {
  email: "flashcard.admin@example.com",
  password: "adminflashcard123",
};

// Fixed set IDs — seeded with deterministic UUIDs
const SET_KOSAKATA = "fc000001-0000-4000-a000-000000000001";
const SET_KANJI    = "fc000002-0000-4000-a000-000000000002";
const SET_DRAFT    = "fc000003-0000-4000-a000-000000000003";

// ─── Helpers ─────────────────────────────────────────────────────────────────

async function login(
  page: Page,
  credentials: { email: string; password: string },
  nextPath: string
) {
  const csrfRes = await page.request.get("/api/auth/csrf");
  expect(csrfRes.ok()).toBeTruthy();
  const { csrfToken } = await csrfRes.json();

  const signInRes = await page.request.post("/api/auth/callback/credentials", {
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

  expect([200, 302]).toContain(signInRes.status());
  await page.goto(nextPath);
  await suppressLoadingOverlay(page);
  await expect(page).toHaveURL(new RegExp(nextPath.replace(/\//g, "\\/")));
}

async function suppressLoadingOverlay(page: Page) {
  await page.addStyleTag({
    content: '[aria-label="Memuat halaman"] { display: none !important; pointer-events: none !important; }',
  });
}

// Tombol navigasi prev/next di bawah kartu (h-12 w-12, berbeda dari topbar h-9 w-9)
function navPrevBtn(page: Page) {
  // Counter span "1 / 5" ada di dalam baris nav; parent-nya adalah flex row prev‑counter‑next
  return page.locator("span").filter({ hasText: /^\d+ \/ \d+$/ }).locator("..").locator("button").first();
}
function navNextBtn(page: Page) {
  return page.locator("span").filter({ hasText: /^\d+ \/ \d+$/ }).locator("..").locator("button").last();
}

// Toggle button di row opsi modal (struktur: div.flex.justify-between > [div(text), button])
function optionToggle(page: Page, label: string) {
  return page
    .locator("div.flex.items-center.justify-between.gap-4")
    .filter({ has: page.getByText(label, { exact: true }) })
    .locator("button");
}

// Textarea import dalam modal (pakai class font-mono; card rows pakai font-bold)
function importTextarea(page: Page) {
  return page.locator("textarea.font-mono");
}

// Backdrop modal: klik area diluar panel (top-left viewport)
async function clickOutsideModal(page: Page) {
  await page.mouse.click(10, 10);
}

// Link set tertentu berdasarkan UUID di href
function setLink(page: Page, setId: string) {
  return page.locator(`a[href="/flashcards/${setId}"]`);
}

// ─── STUDENT TESTS ───────────────────────────────────────────────────────────

test.describe("flashcard - halaman daftar set (murid)", () => {
  test("murid melihat daftar set yang published beserta jumlah kartu", async ({ page }) => {
    await login(page, student, "/flashcards");

    // Heading hero
    await expect(page.getByRole("heading", { name: /Kuasai Kosakata/i })).toBeVisible();

    // Set seeder kita tampil (gunakan link href spesifik untuk hindari duplikat di DB)
    await expect(setLink(page, SET_KOSAKATA)).toBeVisible();
    await expect(setLink(page, SET_KANJI)).toBeVisible();

    // Draft tidak tampil untuk murid
    await expect(setLink(page, SET_DRAFT)).not.toBeVisible();

    // Jumlah kartu di set seeder kita
    await expect(setLink(page, SET_KOSAKATA).getByText("5 Kartu")).toBeVisible();
    await expect(setLink(page, SET_KANJI).getByText("4 Kartu")).toBeVisible();

    // Stats header ada (label Set dan Kartu)
    await expect(page.getByText("Set").first()).toBeVisible();
    await expect(page.getByText("Kartu").first()).toBeVisible();

    // Summary card kanan dan tombol mulai belajar
    await expect(page.getByRole("heading", { name: "Set Tersedia" })).toBeVisible();
    await expect(page.getByRole("link", { name: /Mulai Belajar/i })).toBeVisible();
  });

  test("klik set membuka halaman sesi belajar", async ({ page }) => {
    await login(page, student, "/flashcards");

    // Gunakan href langsung agar tidak ambiguous
    await setLink(page, SET_KOSAKATA).click();
    await expect(page).toHaveURL(`/flashcards/${SET_KOSAKATA}`);
    await expect(page.getByText("Kosakata N5").first()).toBeVisible();
  });
});

test.describe("flashcard - sesi belajar (murid)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, student, `/flashcards/${SET_KOSAKATA}`);
    await suppressLoadingOverlay(page);
  });

  test("kartu pertama tampil dengan term bahasa Jepang di depan", async ({ page }) => {
    // Default front face: term (JP)
    await expect(page.getByText("食べる")).toBeVisible();
    // Counter 1/5 di topbar
    await expect(page.getByText("1 / 5").first()).toBeVisible();
    // Hint flip
    await expect(page.getByText("Space / klik untuk balik")).toBeVisible();
  });

  test("klik kartu membalik ke sisi belakang (definisi)", async ({ page }) => {
    await expect(page.getByText("食べる")).toBeVisible();
    await page.locator(".flashcard-scene").click();
    await expect(page.getByText("Makan")).toBeVisible();
  });

  test("tombol next & prev menavigasi antar kartu", async ({ page }) => {
    await expect(page.getByText("食べる")).toBeVisible();
    await expect(page.getByText("1 / 5").first()).toBeVisible();

    // Next → kartu 2
    await navNextBtn(page).click();
    await expect(page.getByText("2 / 5").first()).toBeVisible();
    await expect(page.getByText("飲む")).toBeVisible();

    // Next → kartu 3
    await navNextBtn(page).click();
    await expect(page.getByText("3 / 5").first()).toBeVisible();
    await expect(page.getByText("行く")).toBeVisible();

    // Prev → kartu 2
    await navPrevBtn(page).click();
    await expect(page.getByText("2 / 5").first()).toBeVisible();
  });

  test("prev di kartu pertama tidak bergerak (disabled)", async ({ page }) => {
    await expect(page.getByText("食べる")).toBeVisible();
    await expect(navPrevBtn(page)).toBeDisabled();
  });

  test("next di kartu terakhir tidak bergerak (disabled)", async ({ page }) => {
    await expect(page.getByText("食べる")).toBeVisible();
    // Navigate to last card (5th)
    for (let i = 0; i < 4; i++) {
      await page.keyboard.press("ArrowRight");
    }
    await expect(page.getByText("5 / 5").first()).toBeVisible();
    await expect(navNextBtn(page)).toBeDisabled();
  });

  test("keyboard: Space membalik kartu", async ({ page }) => {
    await expect(page.getByText("食べる")).toBeVisible();
    await page.keyboard.press("Space");
    await expect(page.getByText("Makan")).toBeVisible();
    await page.keyboard.press("Space");
    await expect(page.getByText("食べる")).toBeVisible();
  });

  test("keyboard: Enter membalik kartu", async ({ page }) => {
    await expect(page.getByText("食べる")).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page.getByText("Makan")).toBeVisible();
  });

  test("keyboard: ArrowRight & ArrowLeft navigasi", async ({ page }) => {
    await expect(page.getByText("1 / 5").first()).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByText("2 / 5").first()).toBeVisible();
    await page.keyboard.press("ArrowLeft");
    await expect(page.getByText("1 / 5").first()).toBeVisible();
  });

  test("keyboard: d dan a juga menavigasi", async ({ page }) => {
    // Tunggu render penuh sebelum tekan character key
    await expect(page.getByText("食べる")).toBeVisible();
    await page.keyboard.press("d");
    await expect(page.getByText("2 / 5").first()).toBeVisible();
    await page.keyboard.press("a");
    await expect(page.getByText("1 / 5").first()).toBeVisible();
  });

  test("tombol shuffle mengacak urutan kartu", async ({ page }) => {
    await expect(page.getByText("食べる")).toBeVisible();
    const shuffleBtn = page.getByTitle("Acak (S)");
    await shuffleBtn.click();
    // Aktif → orange
    await expect(shuffleBtn).toHaveClass(/text-\[#F97316\]/);

    // Matikan shuffle
    await shuffleBtn.click();
    await expect(shuffleBtn).not.toHaveClass(/text-\[#F97316\]/);
  });

  test("keyboard S mengaktifkan / menonaktifkan shuffle", async ({ page }) => {
    await expect(page.getByText("食べる")).toBeVisible();
    const shuffleBtn = page.getByTitle("Acak (S)");
    await page.keyboard.press("s");
    await expect(shuffleBtn).toHaveClass(/text-\[#F97316\]/);
    await page.keyboard.press("s");
    await expect(shuffleBtn).not.toHaveClass(/text-\[#F97316\]/);
  });

  test("progress bar bergerak saat pindah kartu", async ({ page }) => {
    await expect(page.getByText("食べる")).toBeVisible();

    // Progress bar = div di dalam container h-1.bg-slate-100
    const bar = page.locator(".h-1.bg-slate-100 > div");
    const widthBefore = await bar.evaluate((el) => (el as HTMLElement).style.width);

    await page.keyboard.press("ArrowRight");
    await expect(page.getByText("2 / 5").first()).toBeVisible();

    const widthAfter = await bar.evaluate((el) => (el as HTMLElement).style.width);
    expect(widthBefore).not.toBe(widthAfter);
  });

  test("link back ke /flashcards ada dan berfungsi", async ({ page }) => {
    await expect(page.getByText("食べる")).toBeVisible();
    await page.getByRole("link", { name: /Flashcard/i }).first().click();
    await expect(page).toHaveURL("/flashcards");
  });
});

test.describe("flashcard - opsi modal (murid)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, student, `/flashcards/${SET_KOSAKATA}`);
    await suppressLoadingOverlay(page);
    await expect(page.getByText("食べる")).toBeVisible();
    await page.getByTitle("Opsi (O)").click();
    await expect(page.getByRole("heading", { name: "Opsi Flashcard" })).toBeVisible();
  });

  test("modal opsi menampilkan semua pengaturan", async ({ page }) => {
    await expect(page.getByText("Kartu depan menampilkan")).toBeVisible();
    await expect(page.getByRole("button", { name: "Istilah (JP)" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Definisi (ID)" })).toBeVisible();
    await expect(page.getByText("Track Progress")).toBeVisible();
    await expect(page.getByText("Tampilkan Hint")).toBeVisible();
    await expect(page.getByText("Putar Audio Otomatis")).toBeVisible();
    await expect(page.getByText("Kecepatan Autoplay (per sisi)")).toBeVisible();
  });

  test("mengubah kartu depan ke Definisi (ID)", async ({ page }) => {
    await page.getByRole("button", { name: "Definisi (ID)" }).click();
    await clickOutsideModal(page);
    // Kartu depan sekarang menampilkan definisi
    await expect(page.getByText("Makan")).toBeVisible();
  });

  test("mengaktifkan Track Progress menampilkan counter tahu/belajar", async ({ page }) => {
    await optionToggle(page, "Track Progress").click();
    await clickOutsideModal(page);
    await expect(page.getByRole("heading", { name: "Opsi Flashcard" })).not.toBeVisible();
    await expect(page.getByText(/Tahu:/)).toBeVisible();
    await expect(page.getByText(/Belajar:/)).toBeVisible();
  });

  test("mengaktifkan Tampilkan Hint menampilkan hint pada kartu", async ({ page }) => {
    await optionToggle(page, "Tampilkan Hint").click();
    await clickOutsideModal(page);
    await expect(page.getByRole("heading", { name: "Opsi Flashcard" })).not.toBeVisible();
    // Hint berupa huruf pertama + "___" di sudut atas kiri kartu
    await expect(page.locator(".rounded-xl.bg-orange-50 span").first()).toBeVisible();
  });

  test("keyboard O membuka modal opsi", async ({ page }) => {
    // Tutup modal (dari beforeEach) dengan klik backdrop
    await clickOutsideModal(page);
    await expect(page.getByRole("heading", { name: "Opsi Flashcard" })).not.toBeVisible();

    // Buka lagi dengan O — pastikan halaman terfokus
    await expect(page.getByText("食べる")).toBeVisible();
    await page.keyboard.press("o");
    await expect(page.getByRole("heading", { name: "Opsi Flashcard" })).toBeVisible();
  });

  test("klik di luar modal menutup modal", async ({ page }) => {
    // Klik di pojok kiri-atas viewport (di luar panel modal yang di-center)
    await clickOutsideModal(page);
    await expect(page.getByRole("heading", { name: "Opsi Flashcard" })).not.toBeVisible();
  });

  test("tombol X dalam modal menutup modal", async ({ page }) => {
    // Tombol close (X) di dalam header modal
    await page.locator(".rounded-3xl button").filter({ has: page.locator("svg") }).first().click();
    await expect(page.getByRole("heading", { name: "Opsi Flashcard" })).not.toBeVisible();
  });

  test("memilih kecepatan autoplay mengubah state tombol", async ({ page }) => {
    // Default Off terpilih
    await expect(page.getByRole("button", { name: "Off" })).toHaveClass(/bg-\[#F97316\]/);
    // Pilih 2d
    await page.getByRole("button", { name: "2d" }).click();
    await expect(page.getByRole("button", { name: "2d" })).toHaveClass(/bg-\[#F97316\]/);
    await expect(page.getByRole("button", { name: "Off" })).not.toHaveClass(/bg-\[#F97316\]/);
  });
});

test.describe("flashcard - track progress & completion (murid)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, student, `/flashcards/${SET_KOSAKATA}`);
    await suppressLoadingOverlay(page);

    // Pastikan render penuh
    await expect(page.getByText("食べる")).toBeVisible();

    // Aktifkan track progress via modal
    await page.getByTitle("Opsi (O)").click();
    await expect(page.getByRole("heading", { name: "Opsi Flashcard" })).toBeVisible();
    await optionToggle(page, "Track Progress").click();
    await clickOutsideModal(page);
    await expect(page.getByRole("heading", { name: "Opsi Flashcard" })).not.toBeVisible();

    // Verifikasi track progress aktif
    await expect(page.getByText(/Tahu:/)).toBeVisible();
  });

  test("setelah balik kartu, tombol Tahu dan Masih Belajar muncul", async ({ page }) => {
    await page.locator(".flashcard-scene").click();
    await expect(page.getByRole("button", { name: /Tahu/ })).toBeVisible();
    await expect(page.getByRole("button", { name: /Masih Belajar/ })).toBeVisible();
  });

  test("klik Tahu menambah counter tahu dan pindah ke kartu berikut", async ({ page }) => {
    await page.locator(".flashcard-scene").click();
    await page.getByRole("button", { name: /Tahu/ }).click();

    // Counter bertambah
    await expect(page.getByText("✓ Tahu: 1")).toBeVisible();
    // Pindah ke kartu berikut
    await expect(page.getByText("飲む")).toBeVisible();
  });

  test("klik Masih Belajar tidak mengubah counter tahu", async ({ page }) => {
    await page.locator(".flashcard-scene").click();
    await page.getByRole("button", { name: /Masih Belajar/ }).click();
    await expect(page.getByText("✓ Tahu: 0")).toBeVisible();
  });

  test("keyboard [1] menandai Tahu saat kartu dibalik", async ({ page }) => {
    await page.keyboard.press("Space"); // flip
    await page.keyboard.press("1");
    await expect(page.getByText("✓ Tahu: 1")).toBeVisible();
  });

  test("keyboard [2] menandai Masih Belajar saat kartu dibalik", async ({ page }) => {
    await page.keyboard.press("Space"); // flip
    await page.keyboard.press("2");
    await expect(page.getByText("✓ Tahu: 0")).toBeVisible();
  });

  test("menandai semua kartu Tahu memunculkan layar selesai", async ({ page }) => {
    for (let i = 0; i < 5; i++) {
      await page.locator(".flashcard-scene").click();
      await page.getByRole("button", { name: /Tahu/ }).click();
      // Tunggu feedback timer 400ms + sedikit buffer
      await page.waitForTimeout(600);
    }

    await expect(page.getByRole("heading", { name: "Semua Kartu Dikuasai!" })).toBeVisible();
    await expect(page.getByText(/Kamu sudah mempelajari 5 kartu dari/)).toBeVisible();
    await expect(page.getByRole("button", { name: /Ulangi/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /Kembali/ })).toBeVisible();
  });

  test("tombol Ulangi di layar selesai mereset sesi", async ({ page }) => {
    // Selesaikan semua kartu
    for (let i = 0; i < 5; i++) {
      await page.locator(".flashcard-scene").click();
      await page.getByRole("button", { name: /Tahu/ }).click();
      await page.waitForTimeout(600);
    }

    await expect(page.getByRole("heading", { name: "Semua Kartu Dikuasai!" })).toBeVisible();
    await page.getByRole("button", { name: /Ulangi/ }).click();

    // Kembali ke sesi awal
    await expect(page.getByText("1 / 5").first()).toBeVisible();
    await expect(page.getByText("✓ Tahu: 0")).toBeVisible();
  });
});

test.describe("flashcard - sesi belajar Kanji N5 (murid)", () => {
  test("kartu Kanji menampilkan reading furigana di bawah term", async ({ page }) => {
    await login(page, student, `/flashcards/${SET_KANJI}`);
    await suppressLoadingOverlay(page);

    await expect(page.getByText("日")).toBeVisible();
    await expect(page.getByText("1 / 4").first()).toBeVisible();

    await page.locator(".flashcard-scene").click();
    await expect(page.getByText("Hari / Matahari")).toBeVisible();
  });
});

// ─── ADMIN TESTS ─────────────────────────────────────────────────────────────

test.describe("flashcard - daftar set (admin)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, admin, "/admin/flashcards");
    await suppressLoadingOverlay(page);
  });

  test("admin melihat semua set termasuk draft dengan badge status", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "フラッシュカード" })).toBeVisible();

    // Set seeder kita tampil berdasarkan href edit-link yang khas
    const kosakata = page.locator(`a[href="/admin/flashcards/${SET_KOSAKATA}/edit"]`);
    const kanji    = page.locator(`a[href="/admin/flashcards/${SET_KANJI}/edit"]`);
    const draft    = page.locator(`a[href="/admin/flashcards/${SET_DRAFT}/edit"]`);

    await expect(kosakata).toBeVisible();
    await expect(kanji).toBeVisible();
    await expect(draft).toBeVisible();

    // Tiap link edit ada 2 level di atas (a → div.gap-2.shrink-0 → div.row)
    const kosekataRow = kosakata.locator("../..");
    const drafRow = draft.locator("../.."); // 2 levels up to the row div

    // Badge Published ada
    await expect(kosekataRow.getByText("Published").first()).toBeVisible();
    // Badge Draft (exact: true agar tidak match "Ungkapan Dasar (Draft)")
    await expect(drafRow.getByText("Draft", { exact: true })).toBeVisible();

    // Jumlah kartu
    await expect(kosakata.locator("../..").getByText("5 kartu")).toBeVisible();
    await expect(kanji.locator("../..").getByText("4 kartu")).toBeVisible();
    await expect(draft.locator("../..").getByText("1 kartu")).toBeVisible();

    // Tombol Buat Set Baru
    await expect(page.getByRole("link", { name: "Buat Set Baru" })).toBeVisible();
  });

  test("klik Edit membuka halaman edit set", async ({ page }) => {
    await page.locator(`a[href="/admin/flashcards/${SET_KOSAKATA}/edit"]`).click();
    await expect(page).toHaveURL(`/admin/flashcards/${SET_KOSAKATA}/edit`);
    await expect(page.getByRole("heading", { name: "Edit Flashcard Set" })).toBeVisible();
  });
});

test.describe("flashcard - hapus set (admin)", () => {
  // Helper: temukan baris set di daftar admin berdasarkan set ID (via edit link)
  function adminSetRow(page: Page, setId: string) {
    // Edit <a> → div.gap-2.shrink-0 → div.rounded-2xl.row; need 2 levels up
    return page.locator(`a[href="/admin/flashcards/${setId}/edit"]`).locator("../..");
  }

  test("konfirmasi hapus muncul sebelum menghapus set", async ({ page }) => {
    await login(page, admin, "/admin/flashcards");
    await suppressLoadingOverlay(page);

    await adminSetRow(page, SET_KANJI).locator('button[title="Hapus set"]').click();

    // exact: true agar tidak match semua button "Hapus set" lain di halaman
    await expect(page.getByRole("button", { name: "Hapus", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Batal", exact: true })).toBeVisible();
  });

  test("klik Batal membatalkan penghapusan", async ({ page }) => {
    await login(page, admin, "/admin/flashcards");
    await suppressLoadingOverlay(page);

    await adminSetRow(page, SET_KANJI).locator('button[title="Hapus set"]').click();
    await page.getByRole("button", { name: "Batal", exact: true }).click();

    // Set masih ada (tombol hapus kembali tampil)
    await expect(adminSetRow(page, SET_KANJI).locator('button[title="Hapus set"]')).toBeVisible();
    // exact: true supaya tidak match button "Hapus set" lain
    await expect(page.getByRole("button", { name: "Hapus", exact: true })).not.toBeVisible();
  });
});

test.describe("flashcard - buat set baru (admin)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, admin, "/admin/flashcards/new");
    await suppressLoadingOverlay(page);
  });

  test("form buat set tampil lengkap", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Buat Flashcard Set" })).toBeVisible();
    await expect(page.getByPlaceholder(/Kata Kerja Dasar N5/i)).toBeVisible();
    await expect(page.getByPlaceholder(/Deskripsi singkat/i)).toBeVisible();
    await expect(page.getByRole("button", { name: "Draft" })).toBeVisible();
    await expect(page.getByRole("button", { name: "✓ Published" })).toBeVisible();
    await expect(page.getByRole("button", { name: /Import/ })).toBeVisible();
    await expect(page.getByRole("button", { name: "+ Tambah Kartu" })).toBeVisible();
    // Minimal 2 card rows default
    await expect(page.getByPlaceholder("日本語").first()).toBeVisible();
  });

  test("tombol Buat Set disabled jika judul kosong", async ({ page }) => {
    await expect(page.getByRole("button", { name: "Buat Set" })).toBeDisabled();
  });

  test("mengisi judul saja tidak cukup — perlu minimal 1 kartu valid", async ({ page }) => {
    await page.getByPlaceholder(/Kata Kerja Dasar N5/i).fill("Set Baru Test");
    await expect(page.getByRole("button", { name: "Buat Set" })).toBeDisabled();
  });

  test("bisa mengisi dan menyimpan set baru", async ({ page }) => {
    await page.getByPlaceholder(/Kata Kerja Dasar N5/i).fill("Set E2E Test");

    // Isi kartu pertama
    await page.getByPlaceholder("日本語").first().fill("テスト");
    await page.getByPlaceholder("にほんご").first().fill("てすと");
    await page.getByPlaceholder("Bahasa Jepang").first().fill("Tes");

    await page.getByRole("button", { name: "Buat Set" }).click();

    // Setelah simpan → redirect ke edit page set baru
    await expect(page).toHaveURL(new RegExp(`/admin/flashcards/.+/edit`));
    await expect(page.getByRole("heading", { name: "Edit Flashcard Set" })).toBeVisible();
    // Judul tersimpan
    await expect(page.getByPlaceholder(/Kata Kerja Dasar N5/i)).toHaveValue("Set E2E Test");
  });

  test("tombol + Tambah Kartu menambah baris kartu baru", async ({ page }) => {
    const rowsBefore = await page.getByPlaceholder("日本語").count();
    await page.getByRole("button", { name: "+ Tambah Kartu" }).click();
    const rowsAfter = await page.getByPlaceholder("日本語").count();
    expect(rowsAfter).toBe(rowsBefore + 1);
  });

  test("toggle status Draft / Published berfungsi", async ({ page }) => {
    const publishedBtn = page.getByRole("button", { name: "✓ Published" });
    const draftBtn = page.getByRole("button", { name: "Draft" });

    // Default: Draft aktif
    await expect(draftBtn).toHaveClass(/bg-slate-800/);

    await publishedBtn.click();
    await expect(publishedBtn).toHaveClass(/bg-\[#08AFA2\]/);
    await expect(draftBtn).not.toHaveClass(/bg-slate-800/);

    await draftBtn.click();
    await expect(draftBtn).toHaveClass(/bg-slate-800/);
  });

  test("tombol Batal kembali ke daftar flashcard admin", async ({ page }) => {
    await page.getByRole("button", { name: "Batal" }).click();
    await expect(page).toHaveURL("/admin/flashcards");
  });
});

test.describe("flashcard - edit set yang ada (admin)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, admin, `/admin/flashcards/${SET_KOSAKATA}/edit`);
    await suppressLoadingOverlay(page);
    await expect(page.getByRole("heading", { name: "Edit Flashcard Set" })).toBeVisible();
  });

  test("form edit pra-isi data set yang ada", async ({ page }) => {
    await expect(page.getByPlaceholder(/Kata Kerja Dasar N5/i)).toHaveValue("Kosakata N5");
    await expect(page.getByPlaceholder(/Deskripsi singkat/i)).toHaveValue("Kata kerja dan kata sifat dasar level N5");
    await expect(page.getByRole("button", { name: "✓ Published" })).toHaveClass(/bg-\[#08AFA2\]/);
    await expect(page.getByPlaceholder("日本語").first()).toHaveValue("食べる");
    await expect(page.getByText("5 kartu valid")).toBeVisible();
  });

  test("bisa mengubah judul dan menyimpan", async ({ page }) => {
    const titleInput = page.getByPlaceholder(/Kata Kerja Dasar N5/i);
    await titleInput.clear();
    await titleInput.fill("Kosakata N5 (Updated)");

    await page.getByRole("button", { name: "Simpan" }).click();
    await expect(page.getByRole("button", { name: /Tersimpan/ })).toBeVisible();

    // Kembalikan judul semula
    await titleInput.clear();
    await titleInput.fill("Kosakata N5");
    await page.getByRole("button", { name: "Simpan" }).click();
    await expect(page.getByRole("button", { name: /Tersimpan/ })).toBeVisible();
  });

  test("bisa menambah kartu baru dan menyimpan", async ({ page }) => {
    const rowsBefore = await page.getByPlaceholder("日本語").count();

    await page.getByRole("button", { name: "+ Tambah Kartu" }).click();
    const rowsAfter = await page.getByPlaceholder("日本語").count();
    expect(rowsAfter).toBe(rowsBefore + 1);

    await page.getByPlaceholder("日本語").last().fill("新しい");
    await page.getByPlaceholder("にほんご").last().fill("あたらしい");
    await page.getByPlaceholder("Bahasa Jepang").last().fill("Baru");

    await page.getByRole("button", { name: "Simpan" }).click();
    await expect(page.getByRole("button", { name: /Tersimpan/ })).toBeVisible();
    await expect(page.getByText(`${rowsAfter} kartu valid`)).toBeVisible();
  });

  test("tombol pindah atas/bawah mengubah urutan kartu", async ({ page }) => {
    await expect(page.getByPlaceholder("日本語").first()).toHaveValue("食べる");

    // Pindahkan kartu 1 (食べる) ke bawah
    const cardRows = page.locator(".group.relative.rounded-2xl");
    await cardRows.first().locator("button[title='Pindah ke bawah']").click();

    // Kartu pertama sekarang jadi 飲む
    await expect(page.getByPlaceholder("日本語").first()).toHaveValue("飲む");
  });

  test("bisa menghapus kartu dari set", async ({ page }) => {
    const rowsBefore = await page.getByPlaceholder("日本語").count();

    const cardRows = page.locator(".group.relative.rounded-2xl");
    await cardRows.last().locator("button[title='Hapus kartu']").click();

    const rowsAfter = await page.getByPlaceholder("日本語").count();
    expect(rowsAfter).toBe(rowsBefore - 1);
  });
});

test.describe("flashcard - import kartu (admin)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, admin, `/admin/flashcards/${SET_KOSAKATA}/edit`);
    await suppressLoadingOverlay(page);
    await page.getByRole("button", { name: /Import/ }).click();
    await expect(page.getByRole("heading", { name: "Import Kartu" })).toBeVisible();
  });

  test("modal import tampil dengan semua opsi", async ({ page }) => {
    await expect(importTextarea(page)).toBeVisible();
    await expect(page.getByRole("button", { name: "Tab" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Koma", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Lainnya" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Enter" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Titik koma" })).toBeVisible();
  });

  test("preview tampil saat mengetik teks valid (format tab)", async ({ page }) => {
    await importTextarea(page).fill("猫\tねこ\tKucing\n犬\tいぬ\tAnjing");

    await expect(page.getByText("Preview (2 dari 2 kartu)")).toBeVisible();
    // exact: true agar tidak match textarea yang berisi "猫\tねこ\tKucing\n..."
    await expect(page.getByText("猫", { exact: true })).toBeVisible();
    await expect(page.getByText("ねこ", { exact: true })).toBeVisible();
    await expect(page.getByText("Kucing", { exact: true })).toBeVisible();
  });

  test("error ditampilkan jika format baris tidak valid", async ({ page }) => {
    await importTextarea(page).fill("hanya satu kolom tanpa separator");

    // Klik tombol Import di dalam modal (bukan tombol Import toolbar)
    const modal = page.locator(".rounded-3xl").filter({
      has: page.getByRole("heading", { name: "Import Kartu" }),
    });
    await modal.getByRole("button", { name: /Import/ }).last().click();

    await expect(page.getByText(/Baris tidak valid/)).toBeVisible();
  });

  test("tombol Import disabled jika textarea kosong", async ({ page }) => {
    const modal = page.locator(".rounded-3xl").filter({
      has: page.getByRole("heading", { name: "Import Kartu" }),
    });
    // Tombol Import memiliki disabled={!text.trim()} sehingga disabled saat kosong
    await expect(modal.getByRole("button", { name: /Import/ }).last()).toBeDisabled();
  });

  test("import dengan format koma berhasil", async ({ page }) => {
    // Catat jumlah kartu sebelum import (modal sudah buka dari beforeEach)
    const countBefore = await page.locator('textarea[placeholder="日本語"]').count();

    await page.getByRole("button", { name: "Koma", exact: true }).click();
    await importTextarea(page).fill("魚,さかな,Ikan\n鳥,とり,Burung");
    await expect(page.getByText("Preview (2 dari 2 kartu)")).toBeVisible();

    const modal = page.locator(".rounded-3xl").filter({
      has: page.getByRole("heading", { name: "Import Kartu" }),
    });
    await modal.getByRole("button", { name: /Import 2 Kartu/ }).click();

    // Modal tertutup
    await expect(page.getByRole("heading", { name: "Import Kartu" })).not.toBeVisible();
    // Kartu terimport muncul di editor: jumlah bertambah tepat 2
    await expect(page.locator('textarea[placeholder="日本語"]')).toHaveCount(countBefore + 2);
  });

  test("import dengan pemisah titik koma berhasil", async ({ page }) => {
    await page.getByRole("button", { name: "Titik koma" }).click();

    await importTextarea(page).fill("空\tそら\tLangit;海\tうみ\tLaut");
    await expect(page.getByText("Preview (2 dari 2 kartu)")).toBeVisible();

    const modal = page.locator(".rounded-3xl").filter({
      has: page.getByRole("heading", { name: "Import Kartu" }),
    });
    await modal.getByRole("button", { name: /Import 2 Kartu/ }).click();
    await expect(page.getByRole("heading", { name: "Import Kartu" })).not.toBeVisible();
  });

  test("klik Batal menutup modal tanpa import", async ({ page }) => {
    // Catat jumlah kartu sebelum mengisi textarea import
    const countBefore = await page.locator('textarea[placeholder="日本語"]').count();

    await importTextarea(page).fill("猫\tねこ\tKucing");

    const modal = page.locator(".rounded-3xl").filter({
      has: page.getByRole("heading", { name: "Import Kartu" }),
    });
    await modal.getByRole("button", { name: "Batal" }).click();
    await expect(page.getByRole("heading", { name: "Import Kartu" })).not.toBeVisible();

    // Kartu "猫" tidak masuk ke editor — jumlah textarea term tidak berubah
    await expect(page.locator('textarea[placeholder="日本語"]')).toHaveCount(countBefore);
  });

  test("klik backdrop menutup modal import", async ({ page }) => {
    await clickOutsideModal(page);
    await expect(page.getByRole("heading", { name: "Import Kartu" })).not.toBeVisible();
  });
});
