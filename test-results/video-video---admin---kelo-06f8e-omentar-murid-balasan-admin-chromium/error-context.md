# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: video.spec.ts >> video - admin - kelola video N5 Starter >> memilih video di tab Komentar menampilkan komentar murid + balasan admin
- Location: tests\e2e\video.spec.ts:611:7

# Error details

```
Test timeout of 90000ms exceeded.
```

```
Error: locator.click: Test timeout of 90000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Komentar', exact: true })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - complementary [ref=e3]:
      - generic [ref=e4]:
        - generic [ref=e5]:
          - generic [ref=e6]: KL
          - generic [ref=e7]:
            - generic [ref=e8]: KaigoLearn
            - generic [ref=e9]: Admin Portal
        - link "Buka situs utama" [ref=e10] [cursor=pointer]:
          - /url: /
          - img [ref=e11]
      - navigation "Navigasi admin" [ref=e17]:
        - link "Dashboard" [ref=e19] [cursor=pointer]:
          - /url: /admin
          - img [ref=e21]
          - generic [ref=e26]: Dashboard
        - button "Kaigo Fukushi Tryout & monitoring" [ref=e28]:
          - generic [ref=e30]:
            - generic [ref=e31]: Kaigo Fukushi
            - generic [ref=e32]: Tryout & monitoring
          - img [ref=e33]
        - button "JLPT Ujian & latihan" [ref=e36]:
          - generic [ref=e38]:
            - generic [ref=e39]: JLPT
            - generic [ref=e40]: Ujian & latihan
          - img [ref=e41]
        - generic [ref=e43]:
          - button "Materi Belajar Konten pendukung" [expanded] [ref=e44]:
            - generic [ref=e46]:
              - generic [ref=e47]: Materi Belajar
              - generic [ref=e48]: Konten pendukung
            - img [ref=e49]
          - generic [ref=e51]:
            - generic [ref=e52]:
              - generic [ref=e53]:
                - paragraph [ref=e54]: Video Belajar
                - paragraph [ref=e55]: Pisahkan CMS video dari monitoring dan analitik siswa.
              - generic [ref=e56]:
                - link "Dashboard Video" [ref=e57] [cursor=pointer]:
                  - /url: /admin/video/dashboard
                  - img [ref=e59]
                  - generic [ref=e64]: Dashboard Video
                - link "Kelola Video" [ref=e65] [cursor=pointer]:
                  - /url: /admin/video
                  - img [ref=e67]
                  - generic [ref=e70]: Kelola Video
                - link "Komentar 1 komentar video belum dibalas" [ref=e71] [cursor=pointer]:
                  - /url: /admin/video/komentar
                  - img [ref=e73]
                  - generic [ref=e75]: Komentar
                  - generic "1 komentar video belum dibalas" [ref=e76]: "1"
                - link "Monitoring Siswa" [ref=e77] [cursor=pointer]:
                  - /url: /admin/video/monitoring-siswa
                  - img [ref=e79]
                  - generic [ref=e84]: Monitoring Siswa
                - link "Analitik Video" [ref=e85] [cursor=pointer]:
                  - /url: /admin/video/analitik-video
                  - img [ref=e87]
                  - generic [ref=e89]: Analitik Video
                - link "Analitik Playlist" [ref=e90] [cursor=pointer]:
                  - /url: /admin/video/analitik-playlist
                  - img [ref=e92]
                  - generic [ref=e96]: Analitik Playlist
            - generic [ref=e97]:
              - generic [ref=e98]:
                - paragraph [ref=e99]: Materi PDF
                - paragraph [ref=e100]: Kelola dokumen dan pantau progres baca siswa.
              - generic [ref=e101]:
                - link "Kelola Materi" [ref=e102] [cursor=pointer]:
                  - /url: /admin/kokushi-navi
                  - img [ref=e104]
                  - generic [ref=e107]: Kelola Materi
                - link "Monitoring PDF" [ref=e108] [cursor=pointer]:
                  - /url: /admin/kokushi-navi/monitoring
                  - img [ref=e110]
                  - generic [ref=e115]: Monitoring PDF
            - generic [ref=e116]:
              - generic [ref=e117]:
                - paragraph [ref=e118]: Flashcard
                - paragraph [ref=e119]: Kelola set dan pantau mastery siswa.
              - generic [ref=e120]:
                - link "Kelola Flashcard" [ref=e121] [cursor=pointer]:
                  - /url: /admin/flashcards
                  - img [ref=e123]
                  - generic [ref=e126]: Kelola Flashcard
                - link "Monitoring Flashcard" [ref=e127] [cursor=pointer]:
                  - /url: /admin/flashcards/monitoring
                  - img [ref=e129]
                  - generic [ref=e134]: Monitoring Flashcard
            - generic [ref=e135]:
              - generic [ref=e136]:
                - paragraph [ref=e137]: Materi Teori
                - paragraph [ref=e138]: Kelola materi JLPT dan pantau progres belajar siswa.
              - generic [ref=e139]:
                - link "Kelola Materi" [ref=e140] [cursor=pointer]:
                  - /url: /admin/theory
                  - img [ref=e142]
                  - generic [ref=e144]: Kelola Materi
                - link "Monitoring Teori" [ref=e145] [cursor=pointer]:
                  - /url: /admin/theory/monitoring
                  - img [ref=e147]
                  - generic [ref=e152]: Monitoring Teori
        - button "Manajemen Akses & operasional" [ref=e154]:
          - generic [ref=e156]:
            - generic [ref=e157]: Manajemen
            - generic [ref=e158]: Akses & operasional
          - img [ref=e159]
      - generic [ref=e162]:
        - generic [ref=e163]:
          - generic [ref=e164]: I
          - generic [ref=e165]:
            - generic [ref=e166]: Instruktur Video Demo
            - generic [ref=e167]: admin
          - generic [ref=e168]:
            - link "Ganti password" [ref=e169] [cursor=pointer]:
              - /url: /ganti-password
              - img [ref=e170]
            - button "Keluar panel admin" [ref=e175]:
              - img [ref=e176]
        - generic [ref=e179]: Navigasi disusun berdasarkan workflow admin, bukan struktur database.
    - main [ref=e180]:
      - generic [ref=e181]:
        - generic [ref=e182]:
          - link [ref=e183] [cursor=pointer]:
            - /url: /admin/video/a1b2c3d4-0001-4000-8000-000000000001
            - img [ref=e184]
          - generic [ref=e186]:
            - 'heading "N5 Starter: Hiragana, Salam, dan Kalimat Dasar" [level=1] [ref=e187]'
            - paragraph [ref=e188]: 3 video
          - button "Tambah Video" [ref=e189] [cursor=pointer]:
            - img [ref=e190]
            - text: Tambah Video
        - generic [ref=e191]:
          - button "Video" [ref=e192] [cursor=pointer]
          - button "Komentar 2" [ref=e193] [cursor=pointer]:
            - generic [ref=e194]:
              - text: Komentar
              - generic [ref=e195]: "2"
        - generic [ref=e196]:
          - generic [ref=e197]:
            - generic [ref=e198]: "1"
            - img "01 - Cara belajar hiragana dengan urutan yang benar" [ref=e199]
            - generic [ref=e200]:
              - paragraph [ref=e201]: 01 - Cara belajar hiragana dengan urutan yang benar
              - paragraph [ref=e202]: Target belajar, cara menulis, dan kebiasaan review 10 menit setiap hari.
              - generic [ref=e203]:
                - generic [ref=e204]: PDF
                - link "YouTube ↗" [ref=e205] [cursor=pointer]:
                  - /url: https://www.youtube.com/watch?v=jNQXAC9IVRw
            - generic [ref=e206]:
              - button "Lihat komentar" [ref=e207] [cursor=pointer]:
                - img [ref=e208]
              - button [ref=e210] [cursor=pointer]:
                - img [ref=e211]
              - button [ref=e214] [cursor=pointer]:
                - img [ref=e215]
          - generic [ref=e219]:
            - generic [ref=e220]: "2"
            - img "02 - Salam harian dan perkenalan diri" [ref=e221]
            - generic [ref=e222]:
              - paragraph [ref=e223]: 02 - Salam harian dan perkenalan diri
              - paragraph [ref=e224]: Latihan aisatsu, memperkenalkan nama, asal, dan pekerjaan.
              - generic [ref=e225]:
                - generic [ref=e226]: PDF
                - link "YouTube ↗" [ref=e227] [cursor=pointer]:
                  - /url: https://www.youtube.com/watch?v=aqz-KE-bpKQ
            - generic [ref=e228]:
              - button "Lihat komentar" [ref=e229] [cursor=pointer]:
                - img [ref=e230]
              - button [ref=e232] [cursor=pointer]:
                - img [ref=e233]
              - button [ref=e236] [cursor=pointer]:
                - img [ref=e237]
          - generic [ref=e241]:
            - generic [ref=e242]: "3"
            - img "03 - Pola kalimat A wa B desu" [ref=e243]
            - generic [ref=e244]:
              - paragraph [ref=e245]: 03 - Pola kalimat A wa B desu
              - paragraph [ref=e246]: Membentuk kalimat identitas, negatif, dan pertanyaan sederhana.
              - link "YouTube ↗" [ref=e248] [cursor=pointer]:
                - /url: https://www.youtube.com/watch?v=dQw4w9WgXcQ
            - generic [ref=e249]:
              - button "Lihat komentar" [ref=e250] [cursor=pointer]:
                - img [ref=e251]
              - button [ref=e253] [cursor=pointer]:
                - img [ref=e254]
              - button [ref=e257] [cursor=pointer]:
                - img [ref=e258]
  - button "Open Next.js Dev Tools" [ref=e267] [cursor=pointer]:
    - img [ref=e268]
  - alert [ref=e271]
```

# Test source

```ts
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
  557 |     await expect(page.getByRole("button", { name: "Komentar", exact: true })).toBeVisible();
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
> 612 |     await page.getByRole("button", { name: "Komentar", exact: true }).click();
      |                                                                       ^ Error: locator.click: Test timeout of 90000ms exceeded.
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
  658 |     await page.getByPlaceholder("Tulis balasan...").fill("balasan yang tidak akan disimpan");
  659 |     await page.getByRole("button", { name: "Batal" }).click();
  660 |     await expect(page.getByPlaceholder("Tulis balasan...")).not.toBeVisible();
  661 |     // Komentar asal masih ada
  662 |     await expect(page.getByText("Apakah kata kaijo bisa dipakai")).toBeVisible();
  663 |   });
  664 | });
  665 | 
```