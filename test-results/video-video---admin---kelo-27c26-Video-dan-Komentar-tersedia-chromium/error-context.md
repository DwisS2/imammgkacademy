# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: video.spec.ts >> video - admin - kelola video N5 Starter >> tab Video dan Komentar tersedia
- Location: tests\e2e\video.spec.ts:555:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: 'Komentar', exact: true })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByRole('button', { name: 'Komentar', exact: true })

```

```yaml
- complementary:
  - text: KL KaigoLearn Admin Portal
  - link "Buka situs utama":
    - /url: /
  - navigation "Navigasi admin":
    - link "Dashboard":
      - /url: /admin
    - button "Kaigo Fukushi Tryout & monitoring"
    - button "JLPT Ujian & latihan"
    - button "Materi Belajar Konten pendukung" [expanded]
    - paragraph: Video Belajar
    - paragraph: Pisahkan CMS video dari monitoring dan analitik siswa.
    - link "Dashboard Video":
      - /url: /admin/video/dashboard
    - link "Kelola Video":
      - /url: /admin/video
    - link "Komentar 1 komentar video belum dibalas":
      - /url: /admin/video/komentar
      - text: Komentar 1
    - link "Monitoring Siswa":
      - /url: /admin/video/monitoring-siswa
    - link "Analitik Video":
      - /url: /admin/video/analitik-video
    - link "Analitik Playlist":
      - /url: /admin/video/analitik-playlist
    - paragraph: Materi PDF
    - paragraph: Kelola dokumen dan pantau progres baca siswa.
    - link "Kelola Materi":
      - /url: /admin/kokushi-navi
    - link "Monitoring PDF":
      - /url: /admin/kokushi-navi/monitoring
    - paragraph: Flashcard
    - paragraph: Kelola set dan pantau mastery siswa.
    - link "Kelola Flashcard":
      - /url: /admin/flashcards
    - link "Monitoring Flashcard":
      - /url: /admin/flashcards/monitoring
    - paragraph: Materi Teori
    - paragraph: Kelola materi JLPT dan pantau progres belajar siswa.
    - link "Kelola Materi":
      - /url: /admin/theory
    - link "Monitoring Teori":
      - /url: /admin/theory/monitoring
    - button "Manajemen Akses & operasional"
  - text: I Instruktur Video Demo admin
  - link "Ganti password":
    - /url: /ganti-password
  - button "Keluar panel admin"
  - text: Navigasi disusun berdasarkan workflow admin, bukan struktur database.
- main:
  - link:
    - /url: /admin/video/a1b2c3d4-0001-4000-8000-000000000001
    - img
  - 'heading "N5 Starter: Hiragana, Salam, dan Kalimat Dasar" [level=1]'
  - paragraph: 3 video
  - button "Tambah Video":
    - img
    - text: Tambah Video
  - button "Video"
  - button "Komentar 2"
  - text: "1"
  - img "01 - Cara belajar hiragana dengan urutan yang benar"
  - paragraph: 01 - Cara belajar hiragana dengan urutan yang benar
  - paragraph: Target belajar, cara menulis, dan kebiasaan review 10 menit setiap hari.
  - text: PDF
  - link "YouTube ↗":
    - /url: https://www.youtube.com/watch?v=jNQXAC9IVRw
  - button "Lihat komentar":
    - img
  - button:
    - img
  - button:
    - img
  - text: "2"
  - img "02 - Salam harian dan perkenalan diri"
  - paragraph: 02 - Salam harian dan perkenalan diri
  - paragraph: Latihan aisatsu, memperkenalkan nama, asal, dan pekerjaan.
  - text: PDF
  - link "YouTube ↗":
    - /url: https://www.youtube.com/watch?v=aqz-KE-bpKQ
  - button "Lihat komentar":
    - img
  - button:
    - img
  - button:
    - img
  - text: "3"
  - img "03 - Pola kalimat A wa B desu"
  - paragraph: 03 - Pola kalimat A wa B desu
  - paragraph: Membentuk kalimat identitas, negatif, dan pertanyaan sederhana.
  - link "YouTube ↗":
    - /url: https://www.youtube.com/watch?v=dQw4w9WgXcQ
  - button "Lihat komentar":
    - img
  - button:
    - img
  - button:
    - img
- alert
```

# Test source

```ts
  457 |     await expect(page.getByRole("button", { name: "Hapus", exact: true })).toBeVisible();
  458 |     await page.getByRole("button", { name: "Batal", exact: true }).click();
  459 | 
  460 |     // Grup JLPT masih ada
  461 |     await expect(page.getByText("Bahasa Jepang (JLPT)")).toBeVisible();
  462 |     await expect(page.getByRole("button", { name: "Hapus", exact: true })).not.toBeVisible();
  463 |   });
  464 | 
  465 |   test("bisa membuka modal edit bidang", async ({ page }) => {
  466 |     const jlptRow = page.locator("div.bg-white.rounded-2xl.border").filter({ hasText: "Bahasa Jepang (JLPT)" });
  467 |     // Edit button: second-to-last button (before trash)
  468 |     await jlptRow.locator("button").nth(-2).click();
  469 | 
  470 |     await expect(page.getByRole("heading", { name: "Edit Bidang" })).toBeVisible();
  471 |     await expect(page.getByPlaceholder(/Contoh: Kaigofukushi/i)).toHaveValue("Bahasa Jepang (JLPT)");
  472 |     await page.getByRole("button", { name: "Batal" }).click();
  473 |   });
  474 | });
  475 | 
  476 | // ─── ADMIN: Daftar playlist dalam grup ───────────────────────────────────────
  477 | 
  478 | test.describe("video - admin - daftar playlist JLPT", () => {
  479 |   test.beforeEach(async ({ page }) => {
  480 |     await login(page, admin, `/admin/video/${GROUP_JLPT}`);
  481 |     await expect(page.getByRole("heading", { name: "Playlist", exact: true })).toBeVisible();
  482 |   });
  483 | 
  484 |   test("menampilkan semua playlist termasuk draft", async ({ page }) => {
  485 |     await expect(page.getByText("N5 Starter: Hiragana, Salam, dan Kalimat Dasar")).toBeVisible();
  486 |     await expect(page.getByText("N5 Grammar Core")).toBeVisible();
  487 |     await expect(page.getByText("Draft: Kelas Percakapan N4")).toBeVisible();
  488 |   });
  489 | 
  490 |   test("badge Draft tampil pada playlist berstatus draft", async ({ page }) => {
  491 |     const draftRow = page.locator("div.bg-white.rounded-2xl").filter({
  492 |       hasText: "Draft: Kelas Percakapan N4",
  493 |     });
  494 |     await expect(draftRow.getByText("Draft", { exact: true })).toBeVisible();
  495 |   });
  496 | 
  497 |   test("badge Publik tampil pada playlist published", async ({ page }) => {
  498 |     const starterRow = page.locator("div.bg-white.rounded-2xl").filter({
  499 |       hasText: "N5 Starter: Hiragana, Salam, dan Kalimat Dasar",
  500 |     });
  501 |     await expect(starterRow.getByText("Publik")).toBeVisible();
  502 |   });
  503 | 
  504 |   test("link kembali navigasi ke daftar grup admin", async ({ page }) => {
  505 |     // Sidebar nav "Video Belajar" dan back-arrow di konten sama-sama href="/admin/video" → pakai .first()
  506 |     await page.locator(`a[href="/admin/video"]`).first().click();
  507 |     await expect(page).toHaveURL("/admin/video");
  508 |   });
  509 | 
  510 |   test("tombol Buat Playlist membuka modal form", async ({ page }) => {
  511 |     await page.getByRole("button", { name: "Buat Playlist" }).click();
  512 |     await expect(page.getByRole("heading", { name: "Buat Playlist Baru" })).toBeVisible();
  513 |     await page.getByRole("button", { name: "Batal" }).click();
  514 |   });
  515 | 
  516 |   test("Kelola → N5 Starter navigasi ke halaman kelola video", async ({ page }) => {
  517 |     await page.locator(`a[href="/admin/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}"]`).click();
  518 |     await expect(page).toHaveURL(`/admin/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}`);
  519 |   });
  520 | 
  521 |   test("bisa membuat playlist baru dalam grup ini", async ({ page }) => {
  522 |     await page.getByRole("button", { name: "Buat Playlist" }).click();
  523 |     await expect(page.getByRole("heading", { name: "Buat Playlist Baru" })).toBeVisible();
  524 | 
  525 |     await page.getByPlaceholder(/Contoh: Seri N5 Grammar/i).fill("Playlist E2E Test");
  526 |     // Scope ke form modal agar tidak ambiguous dengan tombol header
  527 |     await page.locator("form").getByRole("button", { name: "Buat Playlist" }).click();
  528 | 
  529 |     await expect(page.getByText("Playlist E2E Test").first()).toBeVisible();
  530 |   });
  531 | });
  532 | 
  533 | // ─── ADMIN: Kelola video dalam playlist ──────────────────────────────────────
  534 | 
  535 | test.describe("video - admin - kelola video N5 Starter", () => {
  536 |   test.beforeEach(async ({ page }) => {
  537 |     await login(page, admin, `/admin/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}`);
  538 |     await expect(page.getByRole("heading", { name: /N5 Starter/i })).toBeVisible();
  539 |   });
  540 | 
  541 |   test("menampilkan 3 video dalam playlist", async ({ page }) => {
  542 |     await expect(page.getByText("01 - Cara belajar hiragana dengan urutan yang benar")).toBeVisible();
  543 |     await expect(page.getByText("02 - Salam harian dan perkenalan diri")).toBeVisible();
  544 |     await expect(page.getByText("03 - Pola kalimat A wa B desu")).toBeVisible();
  545 |   });
  546 | 
  547 |   test("badge PDF tampil untuk video Hiragana dan Salam", async ({ page }) => {
  548 |     // Cek per-baris agar tidak bergantung pada jumlah total video di DB
  549 |     const hirRow = page.locator("div.bg-white.rounded-2xl").filter({ hasText: "01 - Cara belajar hiragana" });
  550 |     await expect(hirRow.getByText("PDF")).toBeVisible();
  551 |     const salamRow = page.locator("div.bg-white.rounded-2xl").filter({ hasText: "02 - Salam harian" });
  552 |     await expect(salamRow.getByText("PDF")).toBeVisible();
  553 |   });
  554 | 
  555 |   test("tab Video dan Komentar tersedia", async ({ page }) => {
  556 |     await expect(page.getByRole("button", { name: "Video", exact: true })).toBeVisible();
> 557 |     await expect(page.getByRole("button", { name: "Komentar", exact: true })).toBeVisible();
      |                                                                               ^ Error: expect(locator).toBeVisible() failed
  558 |   });
  559 | 
  560 |   test("tombol Tambah Video membuka form modal", async ({ page }) => {
  561 |     await page.getByRole("button", { name: "Tambah Video" }).click();
  562 |     await expect(page.getByRole("heading", { name: "Tambah Video" })).toBeVisible();
  563 |   });
  564 | 
  565 |   test("form Tambah Video menampilkan preview YouTube saat URL diisi", async ({ page }) => {
  566 |     await page.getByRole("button", { name: "Tambah Video" }).click();
  567 | 
  568 |     const form = page
  569 |       .locator("form")
  570 |       .filter({ has: page.getByRole("heading", { name: "Tambah Video" }) });
  571 | 
  572 |     await form.getByPlaceholder(/Pengenalan Partikel/i).fill("Test Video");
  573 |     await form
  574 |       .getByPlaceholder(/youtube\.com\/watch/i)
  575 |       .fill("https://www.youtube.com/watch?v=jNQXAC9IVRw");
  576 | 
  577 |     await expect(form.locator("iframe")).toHaveAttribute(
  578 |       "src",
  579 |       /youtube\.com\/embed\/jNQXAC9IVRw/
  580 |     );
  581 | 
  582 |     await page.getByRole("button", { name: "Batal" }).click();
  583 |     await expect(page.getByRole("heading", { name: "Tambah Video" })).not.toBeVisible();
  584 |   });
  585 | 
  586 |   test("klik backdrop modal menutup form Tambah Video", async ({ page }) => {
  587 |     await page.getByRole("button", { name: "Tambah Video" }).click();
  588 |     await expect(page.getByRole("heading", { name: "Tambah Video" })).toBeVisible();
  589 |     // Klik di luar panel (pojok kiri atas viewport)
  590 |     await page.mouse.click(10, 10);
  591 |     await expect(page.getByRole("heading", { name: "Tambah Video" })).not.toBeVisible();
  592 |   });
  593 | 
  594 |   test("konfirmasi hapus video tampil dan bisa dibatalkan", async ({ page }) => {
  595 |     const rows = page.locator("div.bg-white.rounded-2xl.border.border-slate-100.p-4");
  596 |     await rows.first().locator("button").last().click();
  597 | 
  598 |     await expect(page.getByRole("heading", { name: "Hapus Video?" })).toBeVisible();
  599 |     await page.getByRole("button", { name: "Batal", exact: true }).click();
  600 |     await expect(page.getByRole("heading", { name: "Hapus Video?" })).not.toBeVisible();
  601 |   });
  602 | 
  603 |   test("tab Komentar menampilkan dropdown pilih video", async ({ page }) => {
  604 |     // exact: true agar tidak match per-video "Lihat komentar" icon buttons
  605 |     await page.getByRole("button", { name: "Komentar", exact: true }).click();
  606 |     // exact: true agar tidak match "pilih video" (option) atau "Pilih video untuk melihat komentar" (placeholder div)
  607 |     await expect(page.getByText("Pilih Video", { exact: true })).toBeVisible();
  608 |     await expect(page.locator("select")).toBeVisible();
  609 |   });
  610 | 
  611 |   test("memilih video di tab Komentar menampilkan komentar murid + balasan admin", async ({ page }) => {
  612 |     await page.getByRole("button", { name: "Komentar", exact: true }).click();
  613 |     await page.locator("select").selectOption(VIDEO_HIRAGANA);
  614 | 
  615 |     await expect(
  616 |       page.getByText("Sensei, kalau huruf mirip seperti sa dan chi")
  617 |     ).toBeVisible();
  618 |     // .first() agar tidak ambiguous jika ada komentar extra dari run sebelumnya
  619 |     await expect(page.getByText("Balasan Admin").first()).toBeVisible();
  620 |     await expect(page.getByText("Pisahkan latihan bentuk dan bunyi")).toBeVisible();
  621 |   });
  622 | 
  623 |   test("komentar dengan balasan menampilkan tombol Edit Balasan", async ({ page }) => {
  624 |     await page.getByRole("button", { name: "Komentar", exact: true }).click();
  625 |     await page.locator("select").selectOption(VIDEO_HIRAGANA);
  626 |     await expect(page.getByRole("button", { name: "Edit Balasan" }).first()).toBeVisible();
  627 |   });
  628 | });
  629 | 
  630 | // ─── ADMIN: Balas komentar ────────────────────────────────────────────────────
  631 | 
  632 | test.describe("video - admin - balas komentar di Kaigofukushi", () => {
  633 |   test.beforeEach(async ({ page }) => {
  634 |     await login(page, admin, `/admin/video/${GROUP_KAIGO}/${PLAYLIST_KAIGO}`);
  635 |     await expect(page.getByRole("heading", { name: /Kaigofukushi/i })).toBeVisible();
  636 |     await page.getByRole("button", { name: "Komentar", exact: true }).click();
  637 |     await page.locator("select").selectOption(VIDEO_KAIGO_1);
  638 |   });
  639 | 
  640 |   test("komentar tanpa reply menampilkan tombol + Balas", async ({ page }) => {
  641 |     await expect(page.getByText("Apakah kata kaijo bisa dipakai")).toBeVisible();
  642 |     await expect(page.getByRole("button", { name: "+ Balas" })).toBeVisible();
  643 |   });
  644 | 
  645 |   test("klik + Balas membuka form reply inline", async ({ page }) => {
  646 |     await page.getByRole("button", { name: "+ Balas" }).click();
  647 |     await expect(page.getByPlaceholder("Tulis balasan...")).toBeVisible();
  648 |     await expect(page.getByRole("button", { name: "Kirim Balasan" })).toBeVisible();
  649 |   });
  650 | 
  651 |   test("tombol Kirim Balasan disabled ketika textarea kosong", async ({ page }) => {
  652 |     await page.getByRole("button", { name: "+ Balas" }).click();
  653 |     await expect(page.getByRole("button", { name: "Kirim Balasan" })).toBeDisabled();
  654 |   });
  655 | 
  656 |   test("klik Batal pada form reply menutupnya tanpa menyimpan", async ({ page }) => {
  657 |     await page.getByRole("button", { name: "+ Balas" }).click();
```