import { expect, test as base, type Page } from "@playwright/test";
import { execFileSync } from "node:child_process";
import postgres from "postgres";

// ─── Credentials (seeded by scripts/seed-flashcards.mjs) ─────────────────────

const student = {
  email: "flashcard.student@example.com",
  password: "flashcardpassword123",
};

const admin = {
  email: "flashcard.admin@example.com",
  password: "adminflashcard123",
};

// Fixed UUIDs — must match scripts/seed-flashcards.mjs
const GROUP_N5 = "f0000001-0000-4000-a000-000000000001"; // N5 Dasar
const GROUP_N4 = "f0000002-0000-4000-a000-000000000002"; // N4 Menengah

const SET_KOSAKATA = "fc000001-0000-4000-a000-000000000001"; // N5, published, 5 kartu
const SET_KANJI    = "fc000002-0000-4000-a000-000000000002"; // N5, published, 4 kartu
const SET_DRAFT    = "fc000003-0000-4000-a000-000000000003"; // N4, draft, 1 kartu

// New URL helpers
const SET_DETAIL_URL = `/flashcards/${GROUP_N5}/${SET_KOSAKATA}`;
const STUDY_URL      = `/flashcards/${GROUP_N5}/${SET_KOSAKATA}/study?filter=semua`;
const KANJI_STUDY_URL = `/flashcards/${GROUP_N5}/${SET_KANJI}/study?filter=semua`;
const DATABASE_URL = process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang";
const e2eSql = postgres(DATABASE_URL, { prepare: false, max: 1 });
const test = base.extend<object, { flashcardSeed: void }>({
  flashcardSeed: [
    async ({}, use) => {
      await resetFlashcardE2EState();
      seedFlashcardsOnce();
      await use();
      await resetFlashcardE2EState();
      await e2eSql.end();
    },
    { scope: "worker", auto: true },
  ],
});

// ─── Helpers ─────────────────────────────────────────────────────────────────

async function login(page: Page, credentials: { email: string; password: string }, nextPath: string) {
  const csrfRes = await page.request.get("/api/auth/csrf");
  expect(csrfRes.ok()).toBeTruthy();
  const { csrfToken } = await csrfRes.json();

  const signInRes = await page.request.post("/api/auth/callback/credentials", {
    form: { csrfToken, email: credentials.email, password: credentials.password, redirect: "false", json: "true" },
    maxRedirects: 0,
    failOnStatusCode: false,
  });
  expect([200, 302]).toContain(signInRes.status());
  await page.goto(nextPath);
  await suppressLoadingOverlay(page);
  await expect(page).toHaveURL(new RegExp(nextPath.replace(/[?]/g, "\\?").replace(/\//g, "\\/")));
}

async function suppressLoadingOverlay(page: Page) {
  await page.addStyleTag({
    content: '[aria-label="Memuat halaman"] { display: none !important; pointer-events: none !important; }',
  });
}

function navPrevBtn(page: Page) {
  return page.locator(".mt-6.flex.items-center.justify-between").last().locator("button").first();
}
function navNextBtn(page: Page) {
  return page.locator(".mt-6.flex.items-center.justify-between").last().locator("button").last();
}

function optionToggle(page: Page, label: string) {
  return page
    .locator("div.flex.items-center.justify-between.gap-4")
    .filter({ has: page.getByText(label, { exact: true }) })
    .locator("button");
}

function importTextarea(page: Page) {
  return page.locator("textarea.font-mono");
}

async function clickOutsideModal(page: Page) {
  await page.mouse.click(10, 10);
}

function groupLink(page: Page, groupId: string) {
  return page.locator(`a[href="/flashcards/${groupId}"]`);
}

function seedFlashcardsOnce() {
  execFileSync("node", ["scripts/seed-flashcards.mjs"], {
    cwd: process.cwd(),
    stdio: "ignore",
  });
}

async function resetFlashcardTracking() {
  await e2eSql.begin(async (tx) => {
    await tx`delete from flashcard_review_events`;
    await tx`delete from flashcard_sessions`;
    await tx`delete from flashcard_card_bookmarks`;
    await tx`delete from flashcard_card_progress`;
    await tx`update flashcard_cards set is_archived = false, archived_at = null, archived_by = null`;
  });
}

async function resetFlashcardE2EState() {
  await e2eSql.begin(async (tx) => {
    await tx`delete from flashcard_review_events`;
    await tx`delete from flashcard_sessions`;
    await tx`delete from flashcard_card_bookmarks`;
    await tx`delete from flashcard_card_progress`;
    await tx`
      delete from flashcard_sets
      where title like 'Set E2E Dalam Grup%'
        or title = 'Set Test Tanpa Kartu'
    `;
    await tx`
      delete from flashcard_groups
      where name like 'Grup E2E Test%'
        or name = 'Grup yang Dibatalkan'
    `;
    await tx`
      update flashcard_groups
      set name = 'N4 Menengah', description = 'Materi flashcard level JLPT N4', status = 'published'
      where id = ${GROUP_N4}
    `;
    await tx`update flashcard_cards set is_archived = false, archived_at = null, archived_by = null`;
  });
}

async function waitForFlashcardReview(page: Page, action: () => Promise<void>) {
  await Promise.all([
    page.waitForResponse((response) => response.url().includes("/api/trpc/flashcard.recordReview") && response.ok()),
    action(),
  ]);
}

// ─── STUDENT: Halaman Groups (/flashcards) ────────────────────────────────────

test.describe("flashcard - halaman grup (murid)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, student, "/flashcards");
  });

  test("menampilkan heading hero", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /Kuasai Kosakata/i })).toBeVisible();
  });

  test("menampilkan grup N5 Dasar dan N4 Menengah", async ({ page }) => {
    await expect(groupLink(page, GROUP_N5)).toBeVisible();
    await expect(groupLink(page, GROUP_N4)).toBeVisible();
    await expect(groupLink(page, GROUP_N5).getByText("N5 Dasar")).toBeVisible();
    await expect(groupLink(page, GROUP_N4).getByText("N4 Menengah")).toBeVisible();
  });

  test("menampilkan set count per grup", async ({ page }) => {
    await expect(groupLink(page, GROUP_N5).getByText("2 Set")).toBeVisible();
    await expect(groupLink(page, GROUP_N4).getByText(/\d+ Set/)).toBeVisible();
  });

  test("menampilkan stat Kategori dan Set di hero", async ({ page }) => {
    await expect(groupLink(page, GROUP_N5)).toBeVisible();
    await expect(page.getByText("Kategori", { exact: true })).toBeVisible();
    await expect(page.getByText("Set", { exact: true })).toBeVisible();
  });

  test("klik grup navigasi ke halaman sets", async ({ page }) => {
    await groupLink(page, GROUP_N5).click();
    await expect(page).toHaveURL(`/flashcards/${GROUP_N5}`);
  });

  test("deskripsi grup tampil", async ({ page }) => {
    await expect(page.getByText(/Materi flashcard level JLPT N5/)).toBeVisible();
  });
});

// ─── STUDENT: Halaman Sets dalam Grup (/flashcards/[groupId]) ─────────────────

test.describe("flashcard - halaman sets dalam grup (murid)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, student, `/flashcards/${GROUP_N5}`);
  });

  test("menampilkan set published (Kosakata N5, Kanji N5)", async ({ page }) => {
    await expect(page.locator(`a[href="${SET_DETAIL_URL}"]`)).toBeVisible();
    await expect(page.locator(`a[href="/flashcards/${GROUP_N5}/${SET_KANJI}"]`)).toBeVisible();
  });

  test("menampilkan jumlah kartu tiap set", async ({ page }) => {
    const kosekataCard = page.locator(`a[href="${SET_DETAIL_URL}"]`);
    const kanjiCard    = page.locator(`a[href="/flashcards/${GROUP_N5}/${SET_KANJI}"]`);
    await expect(kosekataCard.getByText(/\d+ Kartu/)).toBeVisible();
    await expect(kanjiCard.getByText(/\d+ Kartu/)).toBeVisible();
  });

  test("draft set tidak tampil untuk murid", async ({ page }) => {
    await expect(page.locator(`a[href*="${SET_DRAFT}"]`)).not.toBeVisible();
  });

  test("ada link kembali ke /flashcards", async ({ page }) => {
    await page.getByRole("link", { name: /Flashcard/i }).first().click();
    await expect(page).toHaveURL("/flashcards");
  });

  test("klik set navigasi ke halaman detail set", async ({ page }) => {
    await page.locator(`a[href="${SET_DETAIL_URL}"]`).click();
    await expect(page).toHaveURL(SET_DETAIL_URL);
  });

  test("set N4 dalam grup N4 tidak terlihat dari grup N5", async ({ page }) => {
    await expect(page.getByText("Ungkapan Dasar")).not.toBeVisible();
  });
});

// ─── STUDENT: Set Detail Page (/flashcards/[groupId]/[setId]) ────────────────

test.describe("flashcard - halaman detail set (murid)", () => {
  test.beforeEach(async ({ page }) => {
    await resetFlashcardTracking();
    await login(page, student, SET_DETAIL_URL);
    await suppressLoadingOverlay(page);
    await expect(page.getByText("Kosakata N5")).toBeVisible();
  });

  test("menampilkan judul set", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Kosakata N5" })).toBeVisible();
  });

  test("menampilkan tiga kategori ring: Belum, Masih, Dikuasai", async ({ page }) => {
    await expect(page.getByText("Belum Dipelajari")).toBeVisible();
    await expect(page.getByText("Masih Dipelajari")).toBeVisible();
    await expect(page.getByText("Dikuasai")).toBeVisible();
  });

  test("ring Belum Dipelajari menampilkan angka", async ({ page }) => {
    // Count tergantung progress dari tes lain; cukup verifikasi ada angka di ring
    const belumRow = page.locator("a").filter({ hasText: "Belum Dipelajari" });
    await expect(belumRow.locator("text")).not.toHaveCount(0);
    await expect(belumRow).toContainText(/\d/);
  });

  test("menampilkan daftar kartu dengan istilah Jepang", async ({ page }) => {
    await expect(page.getByText("食べる")).toBeVisible();
    await expect(page.getByText("飲む")).toBeVisible();
  });

  test("menampilkan definisi kartu", async ({ page }) => {
    await expect(page.getByText("Makan")).toBeVisible();
    await expect(page.getByText("Minum")).toBeVisible();
  });

  test("tombol Mulai Belajar Semua mengarah ke study?filter=semua", async ({ page }) => {
    const btn = page.getByRole("link", { name: "Mulai Belajar Semua" });
    await expect(btn).toBeVisible();
    const href = await btn.getAttribute("href");
    expect(href).toBe(`${SET_DETAIL_URL}/study?filter=semua`);
  });

  test("klik Belum Dipelajari navigasi ke study?filter=belum_dipelajari", async ({ page }) => {
    await page.locator("a").filter({ hasText: "Belum Dipelajari" }).click();
    await expect(page).toHaveURL(`${SET_DETAIL_URL}/study?filter=belum_dipelajari`);
  });

  test("klik Masih Dipelajari navigasi ke study?filter=masih_dipelajari", async ({ page }) => {
    await page.locator("a").filter({ hasText: "Masih Dipelajari" }).click();
    await expect(page).toHaveURL(`${SET_DETAIL_URL}/study?filter=masih_dipelajari`);
  });

  test("klik Dikuasai navigasi ke study?filter=dikuasai", async ({ page }) => {
    await page.locator("a").filter({ hasText: "Dikuasai" }).click();
    await expect(page).toHaveURL(`${SET_DETAIL_URL}/study?filter=dikuasai`);
  });

  test("tombol bintang toggle bookmark kartu", async ({ page }) => {
    // Ambil tombol bintang pertama
    const firstStar = page.locator("button").filter({ has: page.locator("svg polygon") }).first();
    // Sebelum: tidak terisi (stroke only)
    await expect(firstStar).toHaveClass(/text-slate-300/);
    await firstStar.click();
    // Sesudah: terisi (warna amber)
    await expect(firstStar).toHaveClass(/text-amber-400/);
    // Toggle balik
    await firstStar.click();
    await expect(firstStar).toHaveClass(/text-slate-300/);
  });

  test("filter 'Belum' pada list kartu menampilkan kartu Belum Dipelajari", async ({ page }) => {
    await page.getByRole("button", { name: "Belum" }).click();
    // Semua kartu masih belum dipelajari, jadi tetap tampil
    await expect(page.getByText("食べる")).toBeVisible();
  });

  test("filter 'Berbintang' pada list menampilkan kartu berbintang saja", async ({ page }) => {
    // Belum ada bintang → list kosong
    await page.getByRole("button", { name: "★" }).click();
    await expect(page.getByText("Tidak ada kartu di kategori ini")).toBeVisible();
  });

  test("filter 'Berbintang' setelah bookmark menampilkan kartu itu", async ({ page }) => {
    const firstStar = page.locator("button").filter({ has: page.locator("svg polygon") }).first();
    await firstStar.click();
    await expect(firstStar).toHaveClass(/text-amber-400/);

    await page.getByRole("button", { name: "★" }).click();
    // Kartu pertama (食べる) harus tampil
    await expect(page.getByText("食べる")).toBeVisible();
  });

  test("link kembali mengarah ke halaman grup", async ({ page }) => {
    // Breadcrumb back link has uppercase tracking style — different from Navbar
    const backLink = page.locator("a.uppercase.tracking-widest").filter({ hasText: /Flashcard/i });
    const href = await backLink.getAttribute("href");
    expect(href).toBe(`/flashcards/${GROUP_N5}`);
  });
});

// ─── STUDENT: Filter Masih Dipelajari di set detail setelah sesi ─────────────

test.describe("flashcard - ring counter terupdate setelah sesi belajar (murid)", () => {
  test.beforeEach(async () => {
    await resetFlashcardTracking();
  });

  test("ring Masih Dipelajari bertambah setelah klik Masih Belajar di sesi", async ({ page }) => {
    // Mulai sesi
    await login(page, student, STUDY_URL);
    await suppressLoadingOverlay(page);
    await expect(page.getByText("食べる")).toBeVisible();

    // Balik kartu lalu klik Masih Belajar
    await page.locator(".flashcard-scene").click();
    await expect(page.getByRole("button", { name: /Masih Belajar/ })).toBeVisible();
    await waitForFlashcardReview(page, () => page.getByRole("button", { name: /Masih Belajar/ }).click());

    // Kembali ke set detail
    await page.goto(SET_DETAIL_URL);
    await suppressLoadingOverlay(page);
    await expect(page.getByText("Kosakata N5")).toBeVisible();

    // Ring Masih Dipelajari harus ≥ 1
    const masihRow = page.locator("a").filter({ hasText: "Masih Dipelajari" });
    const text = await masihRow.textContent();
    const count = parseInt(text?.match(/\d+/)?.[0] ?? "0");
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test("satu klik Tahu tidak langsung menaikkan ring Dikuasai", async ({ page }) => {
    await login(page, student, SET_DETAIL_URL);
    await suppressLoadingOverlay(page);
    const initialDikuasaiText = await page.locator("a").filter({ hasText: "Dikuasai" }).textContent();
    const initialDikuasaiCount = parseInt(initialDikuasaiText?.match(/\d+/)?.[0] ?? "0");

    await login(page, student, STUDY_URL);
    await suppressLoadingOverlay(page);
    await expect(page.getByText("食べる")).toBeVisible();

    await page.locator(".flashcard-scene").click();
    await expect(page.getByRole("button", { name: /Tahu/ })).toBeVisible();
    await waitForFlashcardReview(page, () => page.getByRole("button", { name: /Tahu/ }).click());

    await page.goto(SET_DETAIL_URL);
    await suppressLoadingOverlay(page);
    await expect(page.getByText("Kosakata N5")).toBeVisible();

    const dikuasaiText = await page.locator("a").filter({ hasText: "Dikuasai" }).textContent();
    const dikuasaiCount = parseInt(dikuasaiText?.match(/\d+/)?.[0] ?? "0");
    expect(dikuasaiCount).toBe(initialDikuasaiCount);

    const masihText = await page.locator("a").filter({ hasText: "Masih Dipelajari" }).textContent();
    const masihCount = parseInt(masihText?.match(/\d+/)?.[0] ?? "0");
    expect(masihCount).toBeGreaterThanOrEqual(1);
  });
});

// ─── STUDENT: Sesi Belajar (/flashcards/[groupId]/[setId]/study?filter=semua) ─

test.describe("flashcard - sesi belajar Kosakata N5 (murid)", () => {
  test.beforeEach(async ({ page }) => {
    await resetFlashcardTracking();
    await login(page, student, STUDY_URL);
    await suppressLoadingOverlay(page);
    await expect(page.getByText("食べる")).toBeVisible();
  });

  test("kartu pertama tampil dengan term JP di depan", async ({ page }) => {
    await expect(page.getByText("食べる")).toBeVisible();
    await expect(page.getByText(/^1 \/ \d+$/).first()).toBeVisible();
    await expect(page.getByText("Space / klik untuk balik")).toBeVisible();
  });

  test("klik kartu membalik ke sisi belakang (definisi)", async ({ page }) => {
    await page.locator(".flashcard-scene").click();
    await expect(page.getByText("Makan")).toBeVisible();
  });

  test("klik dua kali kembali ke sisi depan", async ({ page }) => {
    await page.locator(".flashcard-scene").click();
    await expect(page.getByText("Makan")).toBeVisible();
    await page.locator(".flashcard-scene").click();
    await expect(page.getByText("食べる")).toBeVisible();
  });

  test("tombol next & prev menavigasi antar kartu", async ({ page }) => {
    await navNextBtn(page).click();
    await expect(page.getByText(/^2 \/ \d+$/).first()).toBeVisible();
    await expect(page.getByText("飲む")).toBeVisible();

    await navNextBtn(page).click();
    await expect(page.getByText(/^3 \/ \d+$/).first()).toBeVisible();
    await expect(page.getByText("行く")).toBeVisible();

    await navPrevBtn(page).click();
    await expect(page.getByText(/^2 \/ \d+$/).first()).toBeVisible();
  });

  test("prev di kartu pertama disabled", async ({ page }) => {
    await expect(navPrevBtn(page)).toBeDisabled();
  });

  test("next di kartu terakhir disabled", async ({ page }) => {
    while (!(await navNextBtn(page).isDisabled())) {
      const current = await page.getByText(/^\d+ \/ \d+$/).first().textContent();
      await navNextBtn(page).click();
      await expect.poll(async () => page.getByText(/^\d+ \/ \d+$/).first().textContent()).not.toBe(current);
    }
    await expect(navNextBtn(page)).toBeDisabled();
    const counterText = await page.getByText(/^\d+ \/ \d+$/).first().textContent();
    const [cur, tot] = counterText!.split(" / ").map(Number);
    expect(cur).toBe(tot);
  });

  test("keyboard Space membalik kartu", async ({ page }) => {
    await page.keyboard.press("Space");
    await expect(page.getByText("Makan")).toBeVisible();
    await page.keyboard.press("Space");
    await expect(page.getByText("食べる")).toBeVisible();
  });

  test("keyboard Enter membalik kartu", async ({ page }) => {
    await page.keyboard.press("Enter");
    await expect(page.getByText("Makan")).toBeVisible();
  });

  test("keyboard ArrowRight & ArrowLeft navigasi", async ({ page }) => {
    await page.keyboard.press("ArrowRight");
    await expect(page.getByText(/^2 \/ \d+$/).first()).toBeVisible();
    await page.keyboard.press("ArrowLeft");
    await expect(page.getByText(/^1 \/ \d+$/).first()).toBeVisible();
  });

  test("keyboard d dan a juga menavigasi", async ({ page }) => {
    await page.keyboard.press("d");
    await expect(page.getByText(/^2 \/ \d+$/).first()).toBeVisible();
    await page.keyboard.press("a");
    await expect(page.getByText(/^1 \/ \d+$/).first()).toBeVisible();
  });

  test("tombol shuffle mengaktifkan/menonaktifkan acak", async ({ page }) => {
    const shuffleBtn = page.getByTitle("Acak (S)");
    await shuffleBtn.click();
    await expect(shuffleBtn).toHaveClass(/text-\[#F97316\]/);
    await shuffleBtn.click();
    await expect(shuffleBtn).not.toHaveClass(/text-\[#F97316\]/);
  });

  test("keyboard S toggle shuffle", async ({ page }) => {
    const shuffleBtn = page.getByTitle("Acak (S)");
    await page.keyboard.press("s");
    await expect(shuffleBtn).toHaveClass(/text-\[#F97316\]/);
    await page.keyboard.press("s");
    await expect(shuffleBtn).not.toHaveClass(/text-\[#F97316\]/);
  });

  test("progress bar bergerak saat pindah kartu", async ({ page }) => {
    const bar = page.locator(".sticky .h-1.bg-slate-100 > div");
    const widthBefore = await bar.evaluate((el) => (el as HTMLElement).style.width);
    await page.keyboard.press("ArrowRight");
    await expect(page.getByText(/^2 \/ \d+$/).first()).toBeVisible();
    await expect.poll(async () => bar.evaluate((el) => (el as HTMLElement).style.width)).not.toBe(widthBefore);
  });

  test("link kembali mengarah ke halaman detail set", async ({ page }) => {
    const backLink = page.getByRole("link", { name: /Kembali/i }).first();
    const href = await backLink.getAttribute("href");
    expect(href).toBe(SET_DETAIL_URL);
  });

  test("klik kembali navigasi ke halaman detail set", async ({ page }) => {
    await page.getByRole("link", { name: /Kembali/i }).first().click();
    await expect(page).toHaveURL(SET_DETAIL_URL);
  });

  test("counter Tahu dan Belajar tampil", async ({ page }) => {
    await expect(page.getByText(/Tahu:/)).toBeVisible();
    await expect(page.getByText(/Belajar:/)).toBeVisible();
  });
});

// ─── STUDENT: Modal Opsi (di study session) ──────────────────────────────────

test.describe("flashcard - opsi modal (murid)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, student, STUDY_URL);
    await suppressLoadingOverlay(page);
    await expect(page.getByText("食べる")).toBeVisible();
    await page.getByTitle("Opsi (O)").click();
    await expect(page.getByRole("heading", { name: "Opsi Flashcard" })).toBeVisible();
  });

  test("modal menampilkan semua pengaturan (tanpa Track Progress)", async ({ page }) => {
    await expect(page.getByText("Kartu depan menampilkan")).toBeVisible();
    await expect(page.getByRole("button", { name: "Istilah (JP)" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Definisi (ID)" })).toBeVisible();
    await expect(page.getByText("Tampilkan Hint")).toBeVisible();
    await expect(page.getByText("Putar Audio Otomatis")).toBeVisible();
    await expect(page.getByText("Kecepatan Autoplay (per sisi)")).toBeVisible();
    // Track Progress toggle tidak ada lagi
    await expect(page.getByText("Track Progress")).not.toBeVisible();
  });

  test("mengubah kartu depan ke Definisi (ID)", async ({ page }) => {
    await page.getByRole("button", { name: "Definisi (ID)" }).click();
    await clickOutsideModal(page);
    await expect(page.getByText("Makan")).toBeVisible();
  });

  test("mengaktifkan Tampilkan Hint menampilkan hint pada kartu", async ({ page }) => {
    await optionToggle(page, "Tampilkan Hint").click();
    await clickOutsideModal(page);
    await expect(page.getByRole("heading", { name: "Opsi Flashcard" })).not.toBeVisible();
    await expect(page.locator(".rounded-xl.bg-orange-50 span").first()).toBeVisible();
  });

  test("keyboard O toggle modal opsi", async ({ page }) => {
    await clickOutsideModal(page);
    await expect(page.getByRole("heading", { name: "Opsi Flashcard" })).not.toBeVisible();
    await expect(page.getByText("食べる")).toBeVisible();
    await page.keyboard.press("o");
    await expect(page.getByRole("heading", { name: "Opsi Flashcard" })).toBeVisible();
  });

  test("klik di luar modal menutup modal", async ({ page }) => {
    await clickOutsideModal(page);
    await expect(page.getByRole("heading", { name: "Opsi Flashcard" })).not.toBeVisible();
  });

  test("tombol X dalam modal menutup modal", async ({ page }) => {
    await page.locator(".rounded-3xl button").filter({ has: page.locator("svg") }).first().click();
    await expect(page.getByRole("heading", { name: "Opsi Flashcard" })).not.toBeVisible();
  });

  test("memilih kecepatan autoplay mengubah state tombol", async ({ page }) => {
    await expect(page.getByRole("button", { name: "Off" })).toHaveClass(/bg-\[#F97316\]/);
    await page.getByRole("button", { name: "2d" }).click();
    await expect(page.getByRole("button", { name: "2d" })).toHaveClass(/bg-\[#F97316\]/);
    await expect(page.getByRole("button", { name: "Off" })).not.toHaveClass(/bg-\[#F97316\]/);
  });
});

// ─── STUDENT: Track Progress & Completion ────────────────────────────────────

test.describe("flashcard - track progress & completion (murid)", () => {
  test.beforeEach(async ({ page }) => {
    await resetFlashcardTracking();
    await login(page, student, STUDY_URL);
    await suppressLoadingOverlay(page);
    await expect(page.getByText("食べる")).toBeVisible();
    // Counter always visible sekarang (tanpa perlu aktifkan toggle)
    await expect(page.getByText(/Tahu:/)).toBeVisible();
  });

  test("setelah balik kartu tombol Tahu & Masih Belajar muncul", async ({ page }) => {
    await page.locator(".flashcard-scene").click();
    await expect(page.getByRole("button", { name: /Tahu/ })).toBeVisible();
    await expect(page.getByRole("button", { name: /Masih Belajar/ })).toBeVisible();
  });

  test("klik Tahu menambah counter dan pindah kartu", async ({ page }) => {
    await page.locator(".flashcard-scene").click();
    await page.getByRole("button", { name: /Tahu/ }).click();
    await expect(page.getByText("✓ Tahu: 1")).toBeVisible();
    await expect(page.getByText("飲む")).toBeVisible();
  });

  test("klik Masih Belajar tidak mengubah counter tahu", async ({ page }) => {
    await page.locator(".flashcard-scene").click();
    await page.getByRole("button", { name: /Masih Belajar/ }).click();
    await expect(page.getByText("✓ Tahu: 0")).toBeVisible();
  });

  test("keyboard [2] menandai Tahu", async ({ page }) => {
    await page.keyboard.press("Space");
    await page.keyboard.press("2");
    await expect(page.getByText("✓ Tahu: 1")).toBeVisible();
  });

  test("keyboard [1] menandai Masih Belajar", async ({ page }) => {
    await page.keyboard.press("Space");
    await page.keyboard.press("1");
    await expect(page.getByText("✓ Tahu: 0")).toBeVisible();
  });

  async function markAllKnown(page: Page) {
    while (!(await page.getByRole("heading", { name: "Semua Kartu Dikuasai!" }).isVisible())) {
      await page.locator(".flashcard-scene").click();
      await expect(page.getByRole("button", { name: /Tahu/ })).toBeVisible({ timeout: 5000 });
      await waitForFlashcardReview(page, () => page.getByRole("button", { name: /Tahu/ }).click());
    }
  }

  test("tandai semua Tahu memunculkan layar selesai", async ({ page }) => {
    await markAllKnown(page);
    await expect(page.getByRole("heading", { name: "Semua Kartu Dikuasai!" })).toBeVisible();
    await expect(page.getByText(/Kamu sudah mempelajari \d+ kartu dari/)).toBeVisible();
    await expect(page.getByRole("button", { name: /Ulangi/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /Kembali/ })).toBeVisible();
  });

  test("link Kembali di layar selesai mengarah ke set detail", async ({ page }) => {
    await markAllKnown(page);
    const backLink = page.getByRole("link", { name: /Kembali/ });
    const href = await backLink.getAttribute("href");
    expect(href).toBe(SET_DETAIL_URL);
  });

  test("tombol Ulangi di layar selesai mereset sesi", async ({ page }) => {
    await markAllKnown(page);
    await page.getByRole("button", { name: /Ulangi/ }).click();
    await expect(page.getByText(/^1 \/ \d+$/).first()).toBeVisible();
    await expect(page.getByText("✓ Tahu: 0")).toBeVisible();
  });
});

// ─── STUDENT: Filter Sesi Belajar ────────────────────────────────────────────

test.describe("flashcard - filter sesi belajar (murid)", () => {
  test.beforeEach(async () => {
    await resetFlashcardTracking();
  });

  test("filter masih_dipelajari tanpa progress → empty state", async ({ page }) => {
    // Tidak ada kartu masih_dipelajari di awal → halaman kosong
    await login(page, student, `${SET_DETAIL_URL}/study?filter=masih_dipelajari`);
    await suppressLoadingOverlay(page);
    await expect(page.getByText("Tidak ada kartu di kategori ini.")).toBeVisible();
  });

  test("filter berbintang → halaman studi termuat (kosong atau ada kartu)", async ({ page }) => {
    await login(page, student, `${SET_DETAIL_URL}/study?filter=berbintang`);
    await suppressLoadingOverlay(page);
    // Tunggu loader hilang
    await page.getByText("Memuat flashcard...").waitFor({ state: "hidden", timeout: 15000 }).catch(() => null);
    const hasCards = await page.getByText(/^1 \/ \d+$/).first().isVisible().catch(() => false);
    const isEmpty  = await page.getByText("Tidak ada kartu di kategori ini.").isVisible().catch(() => false);
    expect(hasCards || isEmpty).toBe(true);
  });

  test("filter belum_dipelajari → halaman studi termuat", async ({ page }) => {
    await login(page, student, `${SET_DETAIL_URL}/study?filter=belum_dipelajari`);
    await suppressLoadingOverlay(page);
    await page.getByText("Memuat flashcard...").waitFor({ state: "hidden", timeout: 15000 }).catch(() => null);
    const hasCards = await page.getByText(/^1 \/ \d+$/).first().isVisible().catch(() => false);
    const isEmpty  = await page.getByText("Tidak ada kartu di kategori ini.").isVisible().catch(() => false);
    expect(hasCards || isEmpty).toBe(true);
  });
});

// ─── STUDENT: Kanji N5 ───────────────────────────────────────────────────────

test.describe("flashcard - sesi Kanji N5 (murid)", () => {
  test("kartu Kanji tampil dengan reading furigana setelah dibalik", async ({ page }) => {
    await login(page, student, KANJI_STUDY_URL);
    await suppressLoadingOverlay(page);
    await expect(page.getByText("日")).toBeVisible();
    await expect(page.getByText("1 / 4").first()).toBeVisible();
    await page.locator(".flashcard-scene").click();
    await expect(page.getByText("Hari / Matahari")).toBeVisible();
  });
});

// ─── ADMIN: Halaman Grup (/admin/flashcards) ──────────────────────────────────

test.describe("flashcard - daftar grup (admin)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, admin, "/admin/flashcards");
    await suppressLoadingOverlay(page);
  });

  test("menampilkan heading dan tombol Buat Grup", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "フラッシュカード" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Buat Grup" })).toBeVisible();
  });

  test("menampilkan grup N5 Dasar dan N4 Menengah", async ({ page }) => {
    await expect(page.getByText("N5 Dasar")).toBeVisible();
    await expect(page.getByText("N4 Menengah")).toBeVisible();
  });

  test("menampilkan status Published pada N5 Dasar", async ({ page }) => {
    const n5Row = page.locator("div.flex.items-center.gap-4").filter({ hasText: "N5 Dasar" }).first();
    await expect(n5Row.getByText("Published")).toBeVisible();
  });

  test("menampilkan set count tiap grup", async ({ page }) => {
    // Count bisa bertambah dari run E2E sebelumnya — cukup pastikan ada angka
    const n5Row = page.locator("div.flex.items-center.gap-4").filter({ hasText: "N5 Dasar" }).first();
    await expect(n5Row.getByText(/\d+ set/)).toBeVisible();
  });

  test("tombol Set mengarah ke halaman sets dalam grup", async ({ page }) => {
    const n5Row = page.locator("div.flex.items-center.gap-4").filter({ hasText: "N5 Dasar" }).first();
    await n5Row.getByRole("link", { name: "Set" }).click();
    await expect(page).toHaveURL(`/admin/flashcards/${GROUP_N5}`);
  });

  test("klik nama grup navigasi ke halaman sets", async ({ page }) => {
    await page.locator(`a[href="/admin/flashcards/${GROUP_N5}"]`).first().click();
    await expect(page).toHaveURL(`/admin/flashcards/${GROUP_N5}`);
  });
});

// ─── ADMIN: CRUD Grup ────────────────────────────────────────────────────────

test.describe("flashcard - buat grup baru (admin)", () => {
  function grupModalPanel(page: Page) {
    return page.locator(".rounded-3xl").filter({
      has: page.getByRole("heading", { name: "Buat Grup Baru" }),
    });
  }

  test("modal buat grup tampil dengan semua field", async ({ page }) => {
    await login(page, admin, "/admin/flashcards");
    await suppressLoadingOverlay(page);
    await page.getByRole("button", { name: "Buat Grup" }).click();
    await expect(page.getByRole("heading", { name: "Buat Grup Baru" })).toBeVisible();
    const modal = grupModalPanel(page);
    await expect(modal.getByPlaceholder(/N5 Dasar/i)).toBeVisible();
    await expect(modal.getByPlaceholder(/Deskripsi singkat/i)).toBeVisible();
    await expect(modal.getByText("Warna")).toBeVisible();
    await expect(modal.getByText("Status")).toBeVisible();
    await expect(modal.getByRole("button", { name: "Buat Grup" })).toBeVisible();
  });

  test("tombol Buat Grup disabled jika nama kosong", async ({ page }) => {
    await login(page, admin, "/admin/flashcards");
    await suppressLoadingOverlay(page);
    await page.getByRole("button", { name: "Buat Grup" }).click();
    await expect(page.getByRole("heading", { name: "Buat Grup Baru" })).toBeVisible();
    await expect(grupModalPanel(page).getByRole("button", { name: "Buat Grup" })).toBeDisabled();
  });

  test("bisa membuat grup baru dan tampil di daftar", async ({ page }) => {
    await login(page, admin, "/admin/flashcards");
    await suppressLoadingOverlay(page);
    await page.getByRole("button", { name: "Buat Grup" }).click();
    await expect(page.getByRole("heading", { name: "Buat Grup Baru" })).toBeVisible();

    await grupModalPanel(page).getByPlaceholder(/N5 Dasar/i).fill("Grup E2E Test");
    await grupModalPanel(page).getByRole("button", { name: "Buat Grup" }).click();

    await expect(page.getByRole("heading", { name: "Buat Grup Baru" })).not.toBeVisible();
    await expect(page.getByText("Grup E2E Test").first()).toBeVisible();
  });

  test("klik Batal menutup modal tanpa menyimpan", async ({ page }) => {
    await login(page, admin, "/admin/flashcards");
    await suppressLoadingOverlay(page);
    await page.getByRole("button", { name: "Buat Grup" }).click();
    await expect(page.getByRole("heading", { name: "Buat Grup Baru" })).toBeVisible();
    await page.getByPlaceholder(/N5 Dasar/i).fill("Grup yang Dibatalkan");
    await page.getByRole("button", { name: "Batal" }).click();
    await expect(page.getByRole("heading", { name: "Buat Grup Baru" })).not.toBeVisible();
    await expect(page.getByText("Grup yang Dibatalkan")).not.toBeVisible();
  });
});

test.describe("flashcard - edit grup (admin)", () => {
  test("modal edit pra-isi data grup", async ({ page }) => {
    await login(page, admin, "/admin/flashcards");
    await suppressLoadingOverlay(page);
    const n5Row = page.locator("div.flex.items-center.gap-4").filter({ hasText: "N5 Dasar" }).first();
    await n5Row.getByRole("button", { name: "Edit" }).click();
    await expect(page.getByRole("heading", { name: "Edit Grup" })).toBeVisible();
    await expect(page.getByPlaceholder(/N5 Dasar/i)).toHaveValue("N5 Dasar");
  });

  test("bisa mengubah nama grup", async ({ page }) => {
    await login(page, admin, "/admin/flashcards");
    await suppressLoadingOverlay(page);
    const n4Row = page.locator("div.flex.items-center.gap-4").filter({ hasText: "N4 Menengah" }).first();
    await n4Row.getByRole("button", { name: "Edit" }).click();
    await expect(page.getByRole("heading", { name: "Edit Grup" })).toBeVisible();

    const nameInput = page.getByPlaceholder(/N5 Dasar/i);
    await nameInput.clear();
    await nameInput.fill("N4 Menengah (Updated)");

    await page.getByRole("button", { name: "Simpan" }).click();
    await expect(page.getByRole("heading", { name: "Edit Grup" })).not.toBeVisible();
    await expect(page.getByText("N4 Menengah (Updated)").first()).toBeVisible();

    const updatedRow = page.locator("div.flex.items-center.gap-4").filter({ hasText: "N4 Menengah (Updated)" }).first();
    await updatedRow.getByRole("button", { name: "Edit" }).click();
    const nameInput2 = page.getByPlaceholder(/N5 Dasar/i);
    await nameInput2.clear();
    await nameInput2.fill("N4 Menengah");
    await page.getByRole("button", { name: "Simpan" }).click();
    await expect(page.getByRole("heading", { name: "Edit Grup" })).not.toBeVisible();
  });
});

test.describe("flashcard - hapus grup (admin)", () => {
  test("konfirmasi hapus muncul sebelum menghapus", async ({ page }) => {
    await login(page, admin, "/admin/flashcards");
    await suppressLoadingOverlay(page);
    const n5Row = page.locator("div.flex.items-center.gap-4").filter({ hasText: "N5 Dasar" }).first();
    await n5Row.locator('button[title="Hapus grup"]').click();
    await expect(page.getByRole("button", { name: "Hapus", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Batal", exact: true })).toBeVisible();
  });

  test("klik Batal membatalkan hapus grup", async ({ page }) => {
    await login(page, admin, "/admin/flashcards");
    await suppressLoadingOverlay(page);
    const n5Row = page.locator("div.flex.items-center.gap-4").filter({ hasText: "N5 Dasar" }).first();
    await n5Row.locator('button[title="Hapus grup"]').click();
    await page.getByRole("button", { name: "Batal", exact: true }).click();
    await expect(page.getByRole("button", { name: "Hapus", exact: true })).not.toBeVisible();
    await expect(page.getByText("N5 Dasar").first()).toBeVisible();
  });
});

// ─── ADMIN: Halaman Sets dalam Grup (/admin/flashcards/[groupId]) ─────────────

test.describe("flashcard - sets dalam grup (admin)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, admin, `/admin/flashcards/${GROUP_N5}`);
    await suppressLoadingOverlay(page);
  });

  test("menampilkan breadcrumb dan heading grup", async ({ page }) => {
    await expect(page.getByRole("link", { name: "Flashcard", exact: true })).toBeVisible();
    await expect(page.getByText("N5 Dasar").first()).toBeVisible();
    await expect(page.getByRole("heading", { name: "N5 Dasar" })).toBeVisible();
  });

  test("menampilkan semua set termasuk draft", async ({ page }) => {
    const editKosakata = page.locator(`a[href="/admin/flashcards/${GROUP_N5}/${SET_KOSAKATA}/edit"]`);
    const editKanji    = page.locator(`a[href="/admin/flashcards/${GROUP_N5}/${SET_KANJI}/edit"]`);
    await expect(editKosakata).toBeVisible();
    await expect(editKanji).toBeVisible();
  });

  test("menampilkan badge Published dan jumlah kartu", async ({ page }) => {
    const kosRow = page.locator(`a[href="/admin/flashcards/${GROUP_N5}/${SET_KOSAKATA}/edit"]`).locator("../..");
    await expect(kosRow.getByText("Published").first()).toBeVisible();
    // Jumlah kartu bisa berubah dari tes edit sebelumnya
    await expect(kosRow.getByText(/\d+ kartu/)).toBeVisible();
  });

  test("tombol Buat Set Baru ada", async ({ page }) => {
    await expect(page.getByRole("link", { name: "Buat Set Baru" })).toBeVisible();
    const link = page.getByRole("link", { name: "Buat Set Baru" });
    const href = await link.getAttribute("href");
    expect(href).toBe(`/admin/flashcards/${GROUP_N5}/new`);
  });

  test("klik Edit navigasi ke halaman edit set dalam grup", async ({ page }) => {
    await page.locator(`a[href="/admin/flashcards/${GROUP_N5}/${SET_KOSAKATA}/edit"]`).click();
    await expect(page).toHaveURL(`/admin/flashcards/${GROUP_N5}/${SET_KOSAKATA}/edit`);
  });

  test("konfirmasi hapus set muncul", async ({ page }) => {
    const kanjiRow = page.locator(`a[href="/admin/flashcards/${GROUP_N5}/${SET_KANJI}/edit"]`).locator("../..");
    await kanjiRow.locator('button[title="Hapus set"]').click();
    await expect(page.getByRole("button", { name: "Hapus", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Batal", exact: true })).toBeVisible();
  });

  test("klik Batal batalkan hapus set", async ({ page }) => {
    const kanjiRow = page.locator(`a[href="/admin/flashcards/${GROUP_N5}/${SET_KANJI}/edit"]`).locator("../..");
    await kanjiRow.locator('button[title="Hapus set"]').click();
    await page.getByRole("button", { name: "Batal", exact: true }).click();
    await expect(page.locator(`a[href="/admin/flashcards/${GROUP_N5}/${SET_KANJI}/edit"]`)).toBeVisible();
  });

  test("link breadcrumb kembali ke daftar grup", async ({ page }) => {
    await page.getByRole("link", { name: "Flashcard", exact: true }).click();
    await expect(page).toHaveURL("/admin/flashcards");
  });
});

// ─── ADMIN: Buat Set dalam Grup ──────────────────────────────────────────────

test.describe("flashcard - buat set dalam grup (admin)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, admin, `/admin/flashcards/${GROUP_N5}/new`);
    await suppressLoadingOverlay(page);
    await expect(page.getByRole("heading", { name: "Buat Flashcard Set" })).toBeVisible();
    await expect(page.locator("select")).toHaveValue(GROUP_N5);
  });

  test("form buat set tampil lengkap dengan grup terpilih", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Buat Flashcard Set" })).toBeVisible();
    await expect(page.getByPlaceholder(/Kata Kerja Dasar N5/i)).toBeVisible();
    await expect(page.getByRole("button", { name: "Draft" })).toBeVisible();
    await expect(page.getByRole("button", { name: "✓ Published" })).toBeVisible();
    await expect(page.getByRole("button", { name: "+ Tambah Kartu" })).toBeVisible();
    const groupSelect = page.locator("select");
    await expect(groupSelect).toBeVisible();
    await expect(groupSelect).toHaveValue(GROUP_N5);
  });

  test("tombol Buat Set disabled jika judul kosong", async ({ page }) => {
    await expect(page.getByRole("button", { name: "Buat Set" })).toBeDisabled();
  });

  test("perlu minimal 1 kartu valid selain judul", async ({ page }) => {
    await page.getByPlaceholder(/Kata Kerja Dasar N5/i).fill("Set Test Tanpa Kartu");
    await expect(page.getByRole("button", { name: "Buat Set" })).toBeDisabled();
  });

  test("bisa membuat set baru dalam grup", async ({ page }, testInfo) => {
    const title = `Set E2E Dalam Grup ${testInfo.repeatEachIndex}-${Date.now()}`;
    const firstCard = page.locator(".group.relative.rounded-2xl").first();

    const titleInput = page.getByPlaceholder(/Kata Kerja Dasar N5/i);
    await titleInput.fill(title);
    await expect(titleInput).toHaveValue(title);
    await firstCard.locator("textarea").nth(0).fill("テスト");
    await firstCard.locator("textarea").nth(1).fill("てすと");
    await firstCard.locator("textarea").nth(2).fill("Tes");
    await expect(page.getByText("1 kartu valid")).toBeVisible();

    const createButton = page.getByRole("button", { name: "Buat Set" });
    await expect(createButton).toBeEnabled();
    await createButton.click();

    await expect(page).toHaveURL(new RegExp(`/admin/flashcards/${GROUP_N5}/.+/edit`));
    await expect(page.getByRole("heading", { name: "Edit Flashcard Set" })).toBeVisible();
    await expect(page.getByPlaceholder(/Kata Kerja Dasar N5/i)).toHaveValue(title);
  });

  test("tombol Batal kembali ke halaman sets dalam grup", async ({ page }) => {
    await page.getByRole("button", { name: "Batal" }).click();
    await expect(page).toHaveURL(`/admin/flashcards/${GROUP_N5}`);
  });

  test("+ Tambah Kartu menambah baris", async ({ page }) => {
    const before = await page.getByPlaceholder("日本語").count();
    await page.getByRole("button", { name: "+ Tambah Kartu" }).click();
    await expect(page.getByPlaceholder("日本語")).toHaveCount(before + 1);
  });

  test("toggle status Draft / Published berfungsi", async ({ page }) => {
    await expect(page.getByRole("button", { name: "Draft" })).toHaveClass(/bg-slate-800/);
    await page.getByRole("button", { name: "✓ Published" }).click();
    await expect(page.getByRole("button", { name: "✓ Published" })).toHaveClass(/bg-\[#08AFA2\]/);
    await page.getByRole("button", { name: "Draft" }).click();
    await expect(page.getByRole("button", { name: "Draft" })).toHaveClass(/bg-slate-800/);
  });
});

// ─── ADMIN: Edit Set dalam Grup ──────────────────────────────────────────────

test.describe("flashcard - edit set dalam grup (admin)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, admin, `/admin/flashcards/${GROUP_N5}/${SET_KOSAKATA}/edit`);
    await suppressLoadingOverlay(page);
    await expect(page.getByRole("heading", { name: "Edit Flashcard Set" })).toBeVisible();
  });

  test("form pra-isi data set yang ada", async ({ page }) => {
    await expect(page.getByPlaceholder(/Kata Kerja Dasar N5/i)).toHaveValue("Kosakata N5");
    await expect(page.getByPlaceholder(/Deskripsi singkat/i)).toHaveValue("Kata kerja dan kata sifat dasar level N5");
    await expect(page.getByRole("button", { name: "✓ Published" })).toHaveClass(/bg-\[#08AFA2\]/);
    await expect(page.getByPlaceholder("日本語").first()).toHaveValue("食べる");
    await expect(page.getByText(/\d+ kartu valid/)).toBeVisible();
  });

  test("dropdown grup menampilkan N5 Dasar sebagai pilihan aktif", async ({ page }) => {
    const groupSelect = page.locator("select");
    await expect(groupSelect).toHaveValue(GROUP_N5);
  });

  test("bisa mengubah judul dan menyimpan", async ({ page }) => {
    const titleInput = page.getByPlaceholder(/Kata Kerja Dasar N5/i);
    await titleInput.clear();
    await titleInput.fill("Kosakata N5 (Updated)");
    await page.getByRole("button", { name: "Simpan" }).click();
    await expect(page.getByRole("button", { name: /Tersimpan/ })).toBeVisible();

    await titleInput.clear();
    await titleInput.fill("Kosakata N5");
    await page.getByRole("button", { name: "Simpan" }).click();
    await expect(page.getByRole("button", { name: /Tersimpan/ })).toBeVisible();
  });

  test("bisa menambah dan menyimpan kartu baru", async ({ page }) => {
    const rowsBefore = await page.getByPlaceholder("日本語").count();
    await page.getByRole("button", { name: "+ Tambah Kartu" }).click();
    await page.getByPlaceholder("日本語").last().fill("新しい");
    await page.getByPlaceholder("にほんご").last().fill("あたらしい");
    await page.getByPlaceholder("Bahasa Jepang").last().fill("Baru");
    await page.getByRole("button", { name: "Simpan" }).click();
    await expect(page.getByRole("button", { name: /Tersimpan/ })).toBeVisible();
    await expect(page.getByText(`${rowsBefore + 1} kartu valid`)).toBeVisible();
  });

  test("tombol pindah atas/bawah mengubah urutan kartu", async ({ page }) => {
    await expect(page.getByPlaceholder("日本語").first()).toHaveValue("食べる");
    const cardRows = page.locator(".group.relative.rounded-2xl");
    await cardRows.first().locator("button[title='Pindah ke bawah']").click();
    await expect(page.getByPlaceholder("日本語").first()).toHaveValue("飲む");
  });

  test("bisa menghapus kartu dari set", async ({ page }) => {
    const rowsBefore = await page.getByPlaceholder("日本語").count();
    const cardRows = page.locator(".group.relative.rounded-2xl");
    await cardRows.last().locator("button[title='Hapus kartu']").click();
    await expect(page.getByPlaceholder("日本語")).toHaveCount(rowsBefore - 1);
  });

  test("tombol Batal kembali ke halaman sets dalam grup", async ({ page }) => {
    await page.getByRole("button", { name: "Batal" }).click();
    await expect(page).toHaveURL(`/admin/flashcards/${GROUP_N5}`);
  });
});

// ─── ADMIN: Import Kartu ─────────────────────────────────────────────────────

test.describe("flashcard - import kartu (admin)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, admin, `/admin/flashcards/${GROUP_N5}/${SET_KOSAKATA}/edit`);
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

  test("preview tampil saat teks valid (format tab)", async ({ page }) => {
    await importTextarea(page).fill("猫\tねこ\tKucing\n犬\tいぬ\tAnjing");
    await expect(page.getByText("Preview (2 dari 2 kartu)")).toBeVisible();
    await expect(page.getByText("猫", { exact: true })).toBeVisible();
    await expect(page.getByText("ねこ", { exact: true })).toBeVisible();
    await expect(page.getByText("Kucing", { exact: true })).toBeVisible();
  });

  test("error jika format baris tidak valid", async ({ page }) => {
    await importTextarea(page).fill("hanya satu kolom tanpa separator");
    const modal = page.locator(".rounded-3xl").filter({ has: page.getByRole("heading", { name: "Import Kartu" }) });
    await modal.getByRole("button", { name: /Import/ }).last().click();
    await expect(page.getByText(/Baris tidak valid/)).toBeVisible();
  });

  test("tombol Import disabled jika textarea kosong", async ({ page }) => {
    const modal = page.locator(".rounded-3xl").filter({ has: page.getByRole("heading", { name: "Import Kartu" }) });
    await expect(modal.getByRole("button", { name: /Import/ }).last()).toBeDisabled();
  });

  test("import dengan format koma berhasil", async ({ page }) => {
    const countBefore = await page.locator('textarea[placeholder="日本語"]').count();
    await page.getByRole("button", { name: "Koma", exact: true }).click();
    await importTextarea(page).fill("魚,さかな,Ikan\n鳥,とり,Burung");
    await expect(page.getByText("Preview (2 dari 2 kartu)")).toBeVisible();
    const modal = page.locator(".rounded-3xl").filter({ has: page.getByRole("heading", { name: "Import Kartu" }) });
    await modal.getByRole("button", { name: /Import 2 Kartu/ }).click();
    await expect(page.getByRole("heading", { name: "Import Kartu" })).not.toBeVisible();
    await expect(page.locator('textarea[placeholder="日本語"]')).toHaveCount(countBefore + 2);
  });

  test("import dengan pemisah titik koma berhasil", async ({ page }) => {
    await page.getByRole("button", { name: "Titik koma" }).click();
    await importTextarea(page).fill("空\tそら\tLangit;海\tうみ\tLaut");
    await expect(page.getByText("Preview (2 dari 2 kartu)")).toBeVisible();
    const modal = page.locator(".rounded-3xl").filter({ has: page.getByRole("heading", { name: "Import Kartu" }) });
    await modal.getByRole("button", { name: /Import 2 Kartu/ }).click();
    await expect(page.getByRole("heading", { name: "Import Kartu" })).not.toBeVisible();
  });

  test("klik Batal menutup modal tanpa import", async ({ page }) => {
    const countBefore = await page.locator('textarea[placeholder="日本語"]').count();
    await importTextarea(page).fill("猫\tねこ\tKucing");
    const modal = page.locator(".rounded-3xl").filter({ has: page.getByRole("heading", { name: "Import Kartu" }) });
    await modal.getByRole("button", { name: "Batal" }).click();
    await expect(page.getByRole("heading", { name: "Import Kartu" })).not.toBeVisible();
    await expect(page.locator('textarea[placeholder="日本語"]')).toHaveCount(countBefore);
  });

  test("klik backdrop menutup modal import", async ({ page }) => {
    await clickOutsideModal(page);
    await expect(page.getByRole("heading", { name: "Import Kartu" })).not.toBeVisible();
  });
});
