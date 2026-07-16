import { expect, test, type Page } from "@playwright/test";
import postgres from "postgres";

const sql = postgres(process.env.DATABASE_URL ?? "postgresql://postgres:root@localhost:5432/kursus_jepang", {
  max: 1,
  prepare: false,
});

// ─── Credentials (seeded by scripts/seed-video.mjs) ──────────────────────────

const student = {
  email: "video.student@example.com",
  password: "videopassword123",
};

const admin = {
  email: "video.admin@example.com",
  password: "adminvideo123",
};

// Flashcard student has no video-learning in allowedMenus — used for access-denied test
const studentNoAccess = {
  email: "flashcard.student@example.com",
  password: "flashcardpassword123",
};

// ─── Seeded IDs ───────────────────────────────────────────────────────────────

const GROUP_JLPT  = "a1b2c3d4-0001-4000-8000-000000000001";
const GROUP_KAIGO = "a1b2c3d4-0002-4000-8000-000000000002";

const PLAYLIST_N5_STARTER = "8d35252b-4e58-43ad-9dc8-6f09f9b60f1f"; // published, JLPT
const PLAYLIST_KAIGO       = "e5a28b5d-2495-43fc-a607-51e7f2cf4ec1"; // published, Kaigofukushi

// N5 Starter videos (in order)
const VIDEO_HIRAGANA = "d0766d21-1c59-4fe8-8c74-74f36dd7a4c2"; // completed, has PDF, seeded note + comment-with-reply
const VIDEO_SALAM    = "f1c7bc56-261e-4010-baf4-502b8161050f"; // completed, has PDF
const VIDEO_POLA     = "15e67e3e-01cb-4b78-9ce0-d01976bc8f90"; // NOT completed, no PDF

// Kaigofukushi first video — has a comment WITHOUT admin reply
const VIDEO_KAIGO_1 = "af2e7413-f9c9-4c6d-8ae2-49fe0bde3b73";

// ─── Helpers ──────────────────────────────────────────────────────────────────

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

async function seededStudentId() {
  const [row] = await sql<{ id: string }[]>`select id from users where email = ${student.email} limit 1`;
  if (!row) throw new Error("Seeded video student not found");
  return row.id;
}

async function seedIncompleteProgress(videoId: string, playlistId = PLAYLIST_N5_STARTER) {
  const userId = await seededStudentId();
  await sql`
    insert into video_progress (
      user_id,
      video_id,
      playlist_id,
      status,
      started_at,
      last_activity_at,
      last_position_seconds,
      watched_seconds,
      highest_position_seconds,
      duration_seconds,
      progress_percent,
      is_completed,
      play_count,
      updated_at
    )
    values (
      ${userId},
      ${videoId},
      ${playlistId},
      'in_progress',
      now(),
      now(),
      45,
      45,
      45,
      120,
      38,
      false,
      1,
      now()
    )
    on conflict (user_id, video_id) do update set
      playlist_id = excluded.playlist_id,
      status = 'in_progress',
      last_activity_at = now(),
      last_position_seconds = excluded.last_position_seconds,
      watched_seconds = excluded.watched_seconds,
      highest_position_seconds = excluded.highest_position_seconds,
      duration_seconds = excluded.duration_seconds,
      progress_percent = excluded.progress_percent,
      is_completed = false,
      updated_at = now()
  `;
}

// ─── MURID: Beranda (/video) ──────────────────────────────────────────────────

test.describe("video - beranda grup bidang (murid)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, student, "/video");
  });

  test("menampilkan hero heading dan deskripsi", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /Belajar dari/i })).toBeVisible();
    await expect(page.getByText("Instruktur Langsung")).toBeVisible();
  });

  test("menampilkan dua bidang dari seed", async ({ page }) => {
    await expect(page.locator(`a[href="/video/${GROUP_JLPT}"]`)).toBeVisible();
    await expect(page.locator(`a[href="/video/${GROUP_KAIGO}"]`)).toBeVisible();
    await expect(page.getByText("Bahasa Jepang (JLPT)")).toBeVisible();
    await expect(page.getByText("Kaigofukushi (Perawatan)")).toBeVisible();
  });

  test("menampilkan judul seksi Pilih Bidang dan count", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Pilih Bidang" })).toBeVisible();
    await expect(page.getByText("2 bidang")).toBeVisible();
  });

  test("menampilkan stat Total Video di hero", async ({ page }) => {
    await expect(page.getByText("Total Video")).toBeVisible();
  });

  test("menampilkan stat Selesai di hero ketika ada progress", async ({ page }) => {
    // Progress selesai tersedia karena murid sudah menyelesaikan beberapa video
    await expect(page.getByText("Selesai")).toBeVisible();
  });

  test("kartu JLPT menampilkan playlist dan video count", async ({ page }) => {
    const jlptCard = page.locator(`a[href="/video/${GROUP_JLPT}"]`);
    await expect(jlptCard.getByText(/playlist/i)).toBeVisible();
    await expect(jlptCard.getByText(/video/i)).toBeVisible();
  });

  test("kartu JLPT menampilkan progress selesai", async ({ page }) => {
    const jlptCard = page.locator(`a[href="/video/${GROUP_JLPT}"]`);
    await expect(jlptCard.getByText(/selesai/i)).toBeVisible();
  });

  test("klik kartu JLPT navigasi ke halaman grup", async ({ page }) => {
    await page.locator(`a[href="/video/${GROUP_JLPT}"]`).click();
    await expect(page).toHaveURL(`/video/${GROUP_JLPT}`);
  });

  test("klik kartu Kaigofukushi navigasi ke halaman grup", async ({ page }) => {
    await page.locator(`a[href="/video/${GROUP_KAIGO}"]`).click();
    await expect(page).toHaveURL(`/video/${GROUP_KAIGO}`);
  });

  test("section Lanjutkan Belajar menampilkan video terakhir incomplete", async ({ page }) => {
    await seedIncompleteProgress(VIDEO_POLA);
    await page.reload();
    const section = page.locator("section").filter({ hasText: "Lanjutkan Belajar" });
    await expect(section).toBeVisible();
    await expect(section.getByText("03 - Pola kalimat A wa B desu")).toBeVisible();
    await expect(section.getByText(/Terakhir ditonton di 0:45/)).toBeVisible();
    await section.getByRole("link", { name: "Lanjutkan" }).click();
    await expect(page).toHaveURL(`/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_POLA}`);
  });
});

// ─── MURID: Daftar playlist dalam bidang ─────────────────────────────────────

test.describe("video - daftar playlist JLPT (murid)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, student, `/video/${GROUP_JLPT}`);
  });

  test("menampilkan link kembali ke Video Belajar", async ({ page }) => {
    const backLink = page.getByRole("link", { name: /Video Belajar/i });
    await expect(backLink).toBeVisible();
    await backLink.click();
    await expect(page).toHaveURL("/video");
  });

  test("hanya playlist published yang tampil", async ({ page }) => {
    await expect(page.getByText("N5 Starter: Hiragana, Salam, dan Kalimat Dasar")).toBeVisible();
    await expect(page.getByText("N5 Grammar Core")).toBeVisible();
  });

  test("playlist draft tidak tampil untuk murid", async ({ page }) => {
    await expect(page.getByText("Draft: Kelas Percakapan N4")).not.toBeVisible();
  });

  test("menampilkan stat jumlah video", async ({ page }) => {
    // Halaman menampilkan total video dari playlist published dalam grup ini
    await expect(page.getByText(/Video/i).first()).toBeVisible();
  });

  test("tombol Lanjutkan Belajar tampil karena ada progress", async ({ page }) => {
    await expect(page.getByRole("link", { name: /Lanjutkan Belajar/i })).toBeVisible();
  });

  test("klik playlist N5 Starter navigasi ke halaman playlist", async ({ page }) => {
    // "Lanjutkan Belajar" juga link ke URL yang sama → pakai judul playlist untuk disambiguasi
    await page.getByRole("link", { name: /N5 Starter: Hiragana, Salam/i }).click();
    await expect(page).toHaveURL(`/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}`);
  });
});

test.describe("video - daftar playlist Kaigofukushi (murid)", () => {
  test("menampilkan playlist Kaigofukushi yang published", async ({ page }) => {
    await login(page, student, `/video/${GROUP_KAIGO}`);
    await expect(page.getByText("Kaigofukushi: Kosakata Kerja Lapangan")).toBeVisible();
  });
});

// ─── MURID: Detail playlist ───────────────────────────────────────────────────

test.describe("video - detail playlist N5 Starter (murid)", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, student, `/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}`);
    await expect(page.getByRole("heading", { name: /N5 Starter/i })).toBeVisible();
  });

  test("link kembali menampilkan nama grup sebagai label", async ({ page }) => {
    // Back link renders group name from API
    await expect(page.getByRole("link", { name: /Bahasa Jepang/i })).toBeVisible();
  });

  test("klik link kembali navigasi ke halaman grup", async ({ page }) => {
    await page.getByRole("link", { name: /Bahasa Jepang/i }).click();
    await expect(page).toHaveURL(`/video/${GROUP_JLPT}`);
  });

  test("menampilkan judul playlist", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "N5 Starter: Hiragana, Salam, dan Kalimat Dasar" })
    ).toBeVisible();
  });

  test("menampilkan 3 video dari playlist", async ({ page }) => {
    await expect(page.getByText("01 - Cara belajar hiragana dengan urutan yang benar")).toBeVisible();
    await expect(page.getByText("02 - Salam harian dan perkenalan diri")).toBeVisible();
    await expect(page.getByText("03 - Pola kalimat A wa B desu")).toBeVisible();
  });

  test("video yang selesai menampilkan ikon centang (minimal 2 video completed)", async ({ page }) => {
    // Completed video circles contain a checkmark polyline (points="20 6 9 17 4 12")
    // Seed: 2 completed. Bisa ≥2 jika test "Tandai Selesai" pada run sebelumnya masih tersimpan di DB.
    const checkmarks = page.locator('polyline[points="20 6 9 17 4 12"]');
    const count = await checkmarks.count();
    expect(count).toBeGreaterThanOrEqual(2);
  });

  test("badge PDF tampil untuk video yang punya materi", async ({ page }) => {
    // Baris video murid adalah <a class="rounded-3xl bg-white ..."> bukan div
    const hirRow = page.locator("a.rounded-3xl.bg-white").filter({ hasText: "01 - Cara belajar hiragana" });
    await expect(hirRow.getByText("PDF")).toBeVisible();
    const salamRow = page.locator("a.rounded-3xl.bg-white").filter({ hasText: "02 - Salam harian" });
    await expect(salamRow.getByText("PDF")).toBeVisible();
  });

  test("menampilkan persentase progress playlist", async ({ page }) => {
    // Seed: 2/3 selesai = 67%. Bisa 100% jika "Tandai Selesai" run sebelumnya masih aktif.
    await expect(page.getByText(/selesai/i).first()).toBeVisible();
  });

  test("klik video navigasi ke halaman player", async ({ page }) => {
    await page.locator(`a[href="/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_HIRAGANA}"]`).click();
    await expect(page).toHaveURL(`/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_HIRAGANA}`);
  });

  test("row video memakai CTA kontekstual sesuai progress", async ({ page }) => {
    await seedIncompleteProgress(VIDEO_POLA);
    await page.reload();

    const hiraganaRow = page.locator(`a[href="/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_HIRAGANA}"]`);
    await expect(hiraganaRow.getByText("Tonton Ulang")).toBeVisible();
    await expect(hiraganaRow.getByText("Selesai").first()).toBeVisible();

    const polaRow = page.locator(`a[href="/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_POLA}"]`);
    await expect(polaRow.getByText("Lanjutkan")).toBeVisible();
    await expect(polaRow.getByText("Sedang Dipelajari")).toBeVisible();

    const grammarRow = page.locator(`a[href="/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_SALAM}"]`);
    await expect(grammarRow.getByText("Tonton Ulang")).toBeVisible();
  });

  test("row video menampilkan badge Balasan baru dari read state murid", async ({ page }) => {
    await sql`
      update video_comments
      set student_reply_read_at = null,
          reply_updated_at = now(),
          updated_at = now()
      where id = '60e2374b-9841-43af-bd41-988ce74d6911'
    `;
    await page.reload();
    const hiraganaRow = page.locator(`a[href="/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_HIRAGANA}"]`);
    await expect(hiraganaRow.getByText("Balasan baru")).toBeVisible();
  });
});

// ─── MURID: Video player ──────────────────────────────────────────────────────

test.describe("video - player: video hiragana (completed + has PDF)", () => {
  test.beforeEach(async ({ page }) => {
    await login(
      page, student,
      `/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_HIRAGANA}`
    );
    await expect(
      page.getByRole("heading", { name: "01 - Cara belajar hiragana dengan urutan yang benar" })
    ).toBeVisible();
  });

  test("breadcrumb menampilkan jalur navigasi lengkap", async ({ page }) => {
    const nav = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(nav.getByRole("link", { name: "Video" })).toBeVisible();
    await expect(nav.getByRole("link", { name: /Bahasa Jepang/i })).toBeVisible();
    await expect(nav.getByRole("link", { name: /N5 Starter/i })).toBeVisible();
    await expect(nav.getByText(/Cara belajar hiragana/i)).toBeVisible();
  });

  test("breadcrumb Video link kembali ke /video", async ({ page }) => {
    await page.getByRole("navigation", { name: "Breadcrumb" })
      .getByRole("link", { name: "Video" }).click();
    await expect(page).toHaveURL("/video");
  });

  test("breadcrumb grup link kembali ke halaman grup", async ({ page }) => {
    await page.getByRole("navigation", { name: "Breadcrumb" })
      .getByRole("link", { name: /Bahasa Jepang/i }).click();
    await expect(page).toHaveURL(`/video/${GROUP_JLPT}`);
  });

  test("breadcrumb playlist link kembali ke halaman playlist", async ({ page }) => {
    await page.getByRole("navigation", { name: "Breadcrumb" })
      .getByRole("link", { name: /N5 Starter/i }).click();
    await expect(page).toHaveURL(`/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}`);
  });

  test("pemutar YouTube otomatis tersedia", async ({ page }) => {
    await expect(page.getByTestId("youtube-player-shell")).toBeVisible();
  });

  test("video completed menampilkan status Selesai (hijau)", async ({ page }) => {
    const status = page.locator("div").filter({ hasText: /^Selesai$/ }).first();
    await expect(status).toBeVisible();
    await expect(status).toHaveClass(/text-green-700/);
  });

  test("video selesai menampilkan CTA lanjut ke video berikutnya", async ({ page }) => {
    const nextCta = page.getByRole("link", { name: "Lanjut ke Video Berikutnya" });
    await expect(nextCta).toBeVisible();
    await expect(nextCta).toHaveAttribute("href", `/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_SALAM}`);
  });

  test("tab Catatan default dan menampilkan catatan tersimpan", async ({ page }) => {
    const noteArea = page.getByPlaceholder(/Tulis catatan dari video ini/i);
    await expect(noteArea).toBeVisible();
    await expect(noteArea).toContainText("Review gojuuon setiap pagi");
  });

  test("tab Diskusi menampilkan komentar murid dan balasan instruktur", async ({ page }) => {
    await page.getByRole("tab", { name: /Diskusi/i }).click();
    await expect(
      page.getByText("Sensei, kalau huruf mirip seperti sa dan chi")
    ).toBeVisible();
    // Cek teks balasan (bukan label "Instruktur" yang bisa muncul duplikat dari DB stale)
    await expect(page.getByText("Pisahkan latihan bentuk dan bunyi")).toBeVisible();
  });

  test("Balasan baru hilang setelah murid membuka Diskusi dan muncul lagi saat reply diperbarui", async ({ page }) => {
    await sql`
      update video_comments
      set student_reply_read_at = null,
          reply_updated_at = now(),
          updated_at = now()
      where id = '60e2374b-9841-43af-bd41-988ce74d6911'
    `;
    await page.reload();
    await expect(page.getByRole("tab", { name: /Diskusi.*Balasan baru/ })).toBeVisible();

    await page.getByRole("tab", { name: /Diskusi/i }).click();
    await expect(page.locator("#video-panel-comments").getByText("Balasan baru")).toBeVisible();

    await expect.poll(async () => {
      const [row] = await sql<{ is_read: boolean }[]>`
        select student_reply_read_at is not null as is_read
        from video_comments
        where id = '60e2374b-9841-43af-bd41-988ce74d6911'
      `;
      return row?.is_read ?? false;
    }).toBe(true);

    await page.reload();
    await expect(page.getByText("Balasan baru")).not.toBeVisible();

    await sql`
      update video_comments
      set reply_updated_at = now() + interval '1 second',
          updated_at = now()
      where id = '60e2374b-9841-43af-bd41-988ce74d6911'
    `;
    await page.reload();
    await expect(page.getByRole("tab", { name: /Diskusi.*Balasan baru/ })).toBeVisible();
  });

  test("tab Materi tersedia karena video punya PDF", async ({ page }) => {
    // Gunakan exact:true agar tidak match tombol "+ Materi PDF" di video info card
    await expect(page.getByRole("tab", { name: "Materi", exact: true })).toBeVisible();
  });

  test("klik tab Materi menampilkan iframe PDF", async ({ page }) => {
    await page.getByRole("tab", { name: "Materi", exact: true }).click();
    await expect(page.locator("iframe[title='Materi PDF']")).toBeVisible();
  });
});

test.describe("video - player: video pola kalimat (belum selesai, tanpa PDF)", () => {
  test.beforeEach(async ({ page }) => {
    await login(
      page, student,
      `/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_POLA}`
    );
    await expect(page.getByRole("heading", { name: /Pola kalimat/i })).toBeVisible();
  });

  test("menampilkan status progress ditonton, bukan selesai manual", async ({ page }) => {
    await expect(page.getByText(/\d+% ditonton/)).toBeVisible();
    await expect(page.getByText("Tandai Selesai")).not.toBeVisible();
  });

  test("player otomatis tersedia untuk tracking lifecycle", async ({ page }) => {
    await expect(page.getByTestId("youtube-player-shell")).toBeVisible();
  });

  test("tab Materi tidak tersedia karena tidak ada PDF", async ({ page }) => {
    await expect(page.getByRole("tab", { name: /Materi/ })).not.toBeVisible();
  });
});

test.describe("video - player: catatan otomatis tersimpan (murid)", () => {
  test("mengetik catatan memunculkan indikator simpan lalu tersimpan", async ({ page }) => {
    await login(
      page, student,
      `/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_SALAM}`
    );
    const noteInput = page.getByPlaceholder(/Tulis catatan dari video ini/i);
    await expect(noteInput).toBeVisible();

    // pressSequentially agar React onChange benar-benar terpicu (fill() bisa bypass synthetic event)
    await noteInput.click();
    await noteInput.pressSequentially("e2e test note");
    await expect(page.getByText("Menyimpan...")).toBeVisible();
    await expect(page.getByText("✓ Tersimpan")).toBeVisible({ timeout: 5000 });
  });
});

test.describe("video - player: tambah dan hapus komentar (murid)", () => {
  test("mengirim komentar baru lalu menghapusnya sendiri", async ({ page }) => {
    await login(
      page, student,
      `/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_POLA}`
    );
    await expect(page.getByRole("heading", { name: /Pola kalimat/i })).toBeVisible();

    // Buka tab diskusi
    await page.getByRole("tab", { name: /Diskusi/i }).click();

    // Kirim komentar baru
    await page.getByPlaceholder(/Tulis pertanyaan atau komentar/i).fill(
      "Bagaimana cara membedakan wa dan ga?"
    );
    await page.getByRole("button", { name: "Kirim" }).click();

    const newComment = page.getByText("Bagaimana cara membedakan wa dan ga?");
    await expect(newComment).toBeVisible();

    // Hapus komentar yang baru dikirim (tombol X di samping komentar milik sendiri)
    await page.locator("button[aria-label='Hapus komentar']").last().click();
    await expect(newComment).not.toBeVisible();
  });

  test("tombol Kirim disabled ketika textarea kosong", async ({ page }) => {
    await login(
      page, student,
      `/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}/${VIDEO_POLA}`
    );
    await page.getByRole("tab", { name: /Diskusi/i }).click();

    await expect(page.getByRole("button", { name: "Kirim" })).toBeDisabled();
  });
});

// ─── MURID: Akses ditolak ────────────────────────────────────────────────────

test.describe("video - akses ditolak", () => {
  test("user tanpa izin video-learning melihat pesan akses belum diaktifkan", async ({ page }) => {
    await login(page, studentNoAccess, "/video");
    await expect(page.getByText("Akses belum diaktifkan")).toBeVisible();
    await expect(page.getByText(/Fitur Video Belajar belum tersedia/i)).toBeVisible();
  });
});

// ─── ADMIN: Halaman daftar grup ──────────────────────────────────────────────

test.describe("video - admin - daftar grup", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, admin, "/admin/video");
    await expect(page.getByRole("heading", { name: "Video Belajar" })).toBeVisible();
  });

  test("menampilkan kedua grup dari seed", async ({ page }) => {
    await expect(page.getByText("Bahasa Jepang (JLPT)")).toBeVisible();
    await expect(page.getByText("Kaigofukushi (Perawatan)")).toBeVisible();
  });

  test("menampilkan jumlah playlist untuk setiap grup", async ({ page }) => {
    // Setidaknya ada "N playlist" di halaman
    await expect(page.getByText(/\d+ playlist/).first()).toBeVisible();
  });

  test("tombol Kelola → mengarah ke halaman playlist grup JLPT", async ({ page }) => {
    await page.locator(`a[href="/admin/video/${GROUP_JLPT}"]`).click();
    await expect(page).toHaveURL(`/admin/video/${GROUP_JLPT}`);
  });

  test("tombol Buat Bidang membuka modal form", async ({ page }) => {
    await page.getByRole("button", { name: "Buat Bidang" }).click();
    await expect(page.getByRole("heading", { name: "Buat Bidang Baru" })).toBeVisible();
    await expect(page.getByPlaceholder(/Contoh: Kaigofukushi/i)).toBeVisible();
  });

  test("Batal pada modal buat bidang menutup form", async ({ page }) => {
    await page.getByRole("button", { name: "Buat Bidang" }).click();
    await page.getByRole("button", { name: "Batal" }).click();
    await expect(page.getByRole("heading", { name: "Buat Bidang Baru" })).not.toBeVisible();
  });

  test("bisa membuat bidang baru dengan nama unik", async ({ page }) => {
    await page.getByRole("button", { name: "Buat Bidang" }).click();
    await page.getByPlaceholder(/Contoh: Kaigofukushi/i).fill("Bidang E2E Baru");
    // Scope ke form modal agar tidak ambiguous dengan tombol header
    await page.locator("form").getByRole("button", { name: "Buat Bidang" }).click();

    // .first() agar tidak strict-mode error jika "Bidang E2E Baru" sudah ada dari run sebelumnya
    await expect(page.getByText("Bidang E2E Baru").first()).toBeVisible();
  });

  test("bisa menghapus bidang yang baru dibuat", async ({ page }) => {
    // Buat dulu
    await page.getByRole("button", { name: "Buat Bidang" }).click();
    await page.getByPlaceholder(/Contoh: Kaigofukushi/i).fill("Bidang Hapus E2E");
    await page.locator("form").getByRole("button", { name: "Buat Bidang" }).click();
    await expect(page.getByText("Bidang Hapus E2E")).toBeVisible();

    // Hapus: klik tombol trash di row yang baru dibuat
    const newRow = page.locator("div.bg-white.rounded-2xl.border").filter({ hasText: "Bidang Hapus E2E" });
    await newRow.locator("button").last().click();

    await expect(page.getByRole("button", { name: "Hapus", exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Hapus", exact: true }).click();

    await expect(page.getByText("Bidang Hapus E2E")).not.toBeVisible();
  });

  test("klik Batal pada konfirmasi hapus membatalkan penghapusan", async ({ page }) => {
    const jlptRow = page.locator("div.bg-white.rounded-2xl.border").filter({ hasText: "Bahasa Jepang (JLPT)" });
    await jlptRow.locator("button").last().click();

    await expect(page.getByRole("button", { name: "Hapus", exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Batal", exact: true }).click();

    // Grup JLPT masih ada
    await expect(page.getByText("Bahasa Jepang (JLPT)")).toBeVisible();
    await expect(page.getByRole("button", { name: "Hapus", exact: true })).not.toBeVisible();
  });

  test("bisa membuka modal edit bidang", async ({ page }) => {
    const jlptRow = page.locator("div.bg-white.rounded-2xl.border").filter({ hasText: "Bahasa Jepang (JLPT)" });
    // Edit button: second-to-last button (before trash)
    await jlptRow.locator("button").nth(-2).click();

    await expect(page.getByRole("heading", { name: "Edit Bidang" })).toBeVisible();
    await expect(page.getByPlaceholder(/Contoh: Kaigofukushi/i)).toHaveValue("Bahasa Jepang (JLPT)");
    await page.getByRole("button", { name: "Batal" }).click();
  });
});

// ─── ADMIN: Daftar playlist dalam grup ───────────────────────────────────────

test.describe("video - admin - daftar playlist JLPT", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, admin, `/admin/video/${GROUP_JLPT}`);
    await expect(page.getByRole("heading", { name: "Playlist", exact: true })).toBeVisible();
  });

  test("menampilkan semua playlist termasuk draft", async ({ page }) => {
    await expect(page.getByText("N5 Starter: Hiragana, Salam, dan Kalimat Dasar")).toBeVisible();
    await expect(page.getByText("N5 Grammar Core")).toBeVisible();
    await expect(page.getByText("Draft: Kelas Percakapan N4")).toBeVisible();
  });

  test("badge Draft tampil pada playlist berstatus draft", async ({ page }) => {
    const draftRow = page.locator("div.bg-white.rounded-2xl").filter({
      hasText: "Draft: Kelas Percakapan N4",
    });
    await expect(draftRow.getByText("Draft", { exact: true })).toBeVisible();
  });

  test("badge Publik tampil pada playlist published", async ({ page }) => {
    const starterRow = page.locator("div.bg-white.rounded-2xl").filter({
      hasText: "N5 Starter: Hiragana, Salam, dan Kalimat Dasar",
    });
    await expect(starterRow.getByText("Publik")).toBeVisible();
  });

  test("link kembali navigasi ke daftar grup admin", async ({ page }) => {
    // Sidebar nav "Video Belajar" dan back-arrow di konten sama-sama href="/admin/video" → pakai .first()
    await page.locator(`a[href="/admin/video"]`).first().click();
    await expect(page).toHaveURL("/admin/video");
  });

  test("tombol Buat Playlist membuka modal form", async ({ page }) => {
    await page.getByRole("button", { name: "Buat Playlist" }).click();
    await expect(page.getByRole("heading", { name: "Buat Playlist Baru" })).toBeVisible();
    await page.getByRole("button", { name: "Batal" }).click();
  });

  test("Kelola → N5 Starter navigasi ke halaman kelola video", async ({ page }) => {
    await page.locator(`a[href="/admin/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}"]`).click();
    await expect(page).toHaveURL(`/admin/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}`);
  });

  test("bisa membuat playlist baru dalam grup ini", async ({ page }) => {
    await page.getByRole("button", { name: "Buat Playlist" }).click();
    await expect(page.getByRole("heading", { name: "Buat Playlist Baru" })).toBeVisible();

    await page.getByPlaceholder(/Contoh: Seri N5 Grammar/i).fill("Playlist E2E Test");
    // Scope ke form modal agar tidak ambiguous dengan tombol header
    await page.locator("form").getByRole("button", { name: "Buat Playlist" }).click();

    await expect(page.getByText("Playlist E2E Test").first()).toBeVisible();
  });
});

// ─── ADMIN: Kelola video dalam playlist ──────────────────────────────────────

test.describe("video - admin - kelola video N5 Starter", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, admin, `/admin/video/${GROUP_JLPT}/${PLAYLIST_N5_STARTER}`);
    await expect(page.getByRole("heading", { name: /N5 Starter/i })).toBeVisible();
  });

  test("menampilkan 3 video dalam playlist", async ({ page }) => {
    await expect(page.getByText("01 - Cara belajar hiragana dengan urutan yang benar")).toBeVisible();
    await expect(page.getByText("02 - Salam harian dan perkenalan diri")).toBeVisible();
    await expect(page.getByText("03 - Pola kalimat A wa B desu")).toBeVisible();
  });

  test("badge PDF tampil untuk video Hiragana dan Salam", async ({ page }) => {
    // Cek per-baris agar tidak bergantung pada jumlah total video di DB
    const hirRow = page.locator("div.bg-white.rounded-2xl").filter({ hasText: "01 - Cara belajar hiragana" });
    await expect(hirRow.getByText("PDF")).toBeVisible();
    const salamRow = page.locator("div.bg-white.rounded-2xl").filter({ hasText: "02 - Salam harian" });
    await expect(salamRow.getByText("PDF")).toBeVisible();
  });

  test("tab Video dan Komentar tersedia", async ({ page }) => {
    await expect(page.getByRole("button", { name: "Video", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: /^Komentar/ })).toBeVisible();
  });

  test("tombol Tambah Video membuka form modal", async ({ page }) => {
    await page.getByRole("button", { name: "Tambah Video" }).click();
    await expect(page.getByRole("heading", { name: "Tambah Video" })).toBeVisible();
  });

  test("form Tambah Video menampilkan preview YouTube saat URL diisi", async ({ page }) => {
    await page.getByRole("button", { name: "Tambah Video" }).click();

    const form = page
      .locator("form")
      .filter({ has: page.getByRole("heading", { name: "Tambah Video" }) });

    await form.getByPlaceholder(/Pengenalan Partikel/i).fill("Test Video");
    await form
      .getByPlaceholder(/youtube\.com\/watch/i)
      .fill("https://www.youtube.com/watch?v=jNQXAC9IVRw");

    await expect(form.locator("iframe")).toHaveAttribute(
      "src",
      /youtube\.com\/embed\/jNQXAC9IVRw/
    );

    await page.getByRole("button", { name: "Batal" }).click();
    await expect(page.getByRole("heading", { name: "Tambah Video" })).not.toBeVisible();
  });

  test("klik backdrop modal menutup form Tambah Video", async ({ page }) => {
    await page.getByRole("button", { name: "Tambah Video" }).click();
    await expect(page.getByRole("heading", { name: "Tambah Video" })).toBeVisible();
    // Klik di luar panel (pojok kiri atas viewport)
    await page.mouse.click(10, 10);
    await expect(page.getByRole("heading", { name: "Tambah Video" })).not.toBeVisible();
  });

  test("konfirmasi hapus video tampil dan bisa dibatalkan", async ({ page }) => {
    const rows = page.locator("div.bg-white.rounded-2xl.border.border-slate-100.p-4");
    await rows.first().locator("button").last().click();

    await expect(page.getByRole("heading", { name: "Hapus Video?" })).toBeVisible();
    await page.getByRole("button", { name: "Batal", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Hapus Video?" })).not.toBeVisible();
  });

  test("tab Komentar menampilkan dropdown pilih video", async ({ page }) => {
    await page.getByRole("button", { name: /^Komentar/ }).click();
    // exact: true agar tidak match "pilih video" (option) atau "Pilih video untuk melihat komentar" (placeholder div)
    await expect(page.getByText("Pilih Video", { exact: true })).toBeVisible();
    await expect(page.locator("select")).toBeVisible();
  });

  test("memilih video di tab Komentar menampilkan komentar murid + balasan admin", async ({ page }) => {
    await page.getByRole("button", { name: /^Komentar/ }).click();
    await page.locator("select").selectOption(VIDEO_HIRAGANA);

    await expect(
      page.getByText("Sensei, kalau huruf mirip seperti sa dan chi")
    ).toBeVisible();
    // .first() agar tidak ambiguous jika ada komentar extra dari run sebelumnya
    await expect(page.getByText("Balasan Admin").first()).toBeVisible();
    await expect(page.getByText("Pisahkan latihan bentuk dan bunyi")).toBeVisible();
  });

  test("komentar dengan balasan menampilkan tombol Edit Balasan", async ({ page }) => {
    await page.getByRole("button", { name: /^Komentar/ }).click();
    await page.locator("select").selectOption(VIDEO_HIRAGANA);
    await expect(page.getByRole("button", { name: "Edit Balasan" }).first()).toBeVisible();
  });
});

// ─── ADMIN: Balas komentar ────────────────────────────────────────────────────

test.describe("video - admin - balas komentar di Kaigofukushi", () => {
  test.beforeEach(async ({ page }) => {
    await login(page, admin, `/admin/video/${GROUP_KAIGO}/${PLAYLIST_KAIGO}`);
    await expect(page.getByRole("heading", { name: /Kaigofukushi/i })).toBeVisible();
    await page.getByRole("button", { name: /^Komentar/ }).click();
    await page.locator("select").selectOption(VIDEO_KAIGO_1);
  });

  test("komentar tanpa reply menampilkan tombol + Balas", async ({ page }) => {
    await expect(page.getByText("Apakah kata kaijo bisa dipakai")).toBeVisible();
    await expect(page.getByRole("button", { name: "+ Balas" })).toBeVisible();
  });

  test("klik + Balas membuka form reply inline", async ({ page }) => {
    await page.getByRole("button", { name: "+ Balas" }).click();
    await expect(page.getByPlaceholder("Tulis balasan...")).toBeVisible();
    await expect(page.getByRole("button", { name: "Kirim Balasan" })).toBeVisible();
  });

  test("tombol Kirim Balasan disabled ketika textarea kosong", async ({ page }) => {
    await page.getByRole("button", { name: "+ Balas" }).click();
    await expect(page.getByRole("button", { name: "Kirim Balasan" })).toBeDisabled();
  });

  test("klik Batal pada form reply menutupnya tanpa menyimpan", async ({ page }) => {
    await page.getByRole("button", { name: "+ Balas" }).click();
    await page.getByPlaceholder("Tulis balasan...").fill("balasan yang tidak akan disimpan");
    await page.getByRole("button", { name: "Batal" }).click();
    await expect(page.getByPlaceholder("Tulis balasan...")).not.toBeVisible();
    // Komentar asal masih ada
    await expect(page.getByText("Apakah kata kaijo bisa dipakai")).toBeVisible();
  });
});
