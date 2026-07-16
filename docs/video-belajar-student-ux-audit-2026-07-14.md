# Audit UX Murid: Video Belajar

Tanggal audit: 14 Juli 2026  
Lingkup: alur murid `/video`, `/video/[groupId]`, `/video/[groupId]/[playlistId]`, `/video/[groupId]/[playlistId]/[videoId]`, plus kontrak progress/comment di `lib/trpc/routers/video.ts`.

## A. Ringkasan Kondisi Saat Ini

Fitur Video Belajar sudah cukup mudah dipahami untuk masuk ke bidang, playlist, dan membuka video. Visualnya konsisten dengan KaigoLearn, state kosong/error dasar tersedia, komentar dan catatan membuat halaman tidak sepenuhnya pasif.

Masalah utama bukan tampilan besar, melainkan kejelasan belajar: murid tidak diberi pilihan eksplisit untuk resume, tidak tahu aturan selesai, tidak ada feedback saat progress tersimpan/gagal, tidak ada CTA "Lanjut ke Video Berikutnya", dan anti-seek hanya bekerja sebagai accounting rule di backend tanpa feedback UX pada player.

## B. User Journey Murid

| Langkah | Temuan | Dampak | Prioritas |
|---|---|---|---|
| Masuk Video Belajar | Hero jelas, statistik total/selesai terlihat. | Murid paham area fitur. | Low |
| Mencari video | Belum ada search/filter di daftar bidang/playlist/video. | Akan berat saat konten banyak. | Medium |
| Memahami kategori/urutan | Urutan bidang -> playlist -> video jelas, tetapi belum ada "terakhir dibuka". | Murid harus mengingat sendiri video terakhir. | High |
| Membuka video | Breadcrumb dan judul jelas. | Navigasi balik aman. | Low |
| Play/pause | Mengandalkan kontrol YouTube. | Kontrol umum tersedia, tetapi feedback aplikasi minim. | Medium |
| Keluar/kembali/resume | Auto seek ke posisi terakhir jika `initialPositionSeconds > 5`; tidak ada prompt "Lanjutkan dari ...". | Resume bekerja teknis, tetapi tidak terasa dipercaya/dikendalikan murid. | High |
| Seek maju | Backend menandai jump sebagai `seek`, tetapi player tidak menolak/menjelaskan seek. | Murid bisa merasa progress "aneh" karena UI tidak memberi aturan. | High |
| Menyelesaikan video | Status "Selesai" jelas, rule 90%/ended minimum tidak dijelaskan. | Murid tidak tahu kenapa belum selesai. | High |
| Komentar | Input mudah ditemukan pada tab Diskusi; reply admin terlihat. | Interaktivitas dasar baik. | Medium |
| Buka video berikutnya | Tidak ada CTA berikutnya di halaman video. | Murid dipaksa balik ke playlist. | High |

## C. Masalah UX

Blocker:
- Tidak ada blocker produksi dari sisi murid yang membuat alur utama gagal. Student E2E pass 41/41.

High:
- Tidak ada CTA `Lanjut ke Video Berikutnya` pada halaman detail video. File: `app/video/[groupId]/[playlistId]/[videoId]/page.tsx`.
- Resume auto-seek tanpa pilihan atau copy `Lanjutkan dari mm:ss`. Lihat `VideoTracker` auto seek di `app/video/[groupId]/[playlistId]/[videoId]/page.tsx:151`.
- Completion rule tersembunyi. Konfigurasi `completionPercent: 90` dan `endedMinimumWatchedPercent: 60` ada di `lib/video/monitoring.ts:2`, tetapi UI hanya menampilkan persen.
- Anti-seek tidak punya feedback murid. Backend tidak memberi credit untuk `seek`, tetapi player tetap terlihat bebas.
- Progress save/heartbeat gagal tidak terlihat di UI; mutation `trackProgress` tidak punya `onError`/retry status murid.

Medium:
- Playlist video memakai durasi mock, bukan durasi aktual (`mockDurations` di `app/video/[groupId]/[playlistId]/page.tsx:133`).
- Card video tidak punya CTA kontekstual `Mulai Belajar`, `Lanjutkan`, `Tonton Ulang`; hanya row + arrow.
- Daftar utama belum punya section "Lanjutkan Belajar" berdasarkan video terakhir, hanya tombol playlist lanjutkan.
- Read/unread adalah workflow admin; murid tidak melihat badge balasan baru.
- Long session comfort baik di desktop, tetapi panel kanan 574px fixed bisa terasa sempit untuk diskusi panjang.

Low:
- Beberapa placeholder/copy masih memakai `...`, bukan ellipsis `…`.
- Tanggal komentar hanya tanggal, tanpa waktu atau status "baru".
- Empty state diskusi cukup baik, tetapi empty playlist lebih pas jika memberi aksi kembali.

## D. Hal Yang Sudah Baik

- Struktur bidang -> playlist -> video mudah dipahami.
- Breadcrumb detail video jelas.
- Status selesai memakai teks, bukan warna saja.
- Catatan pribadi auto-save memberi nilai belajar tambahan.
- Komentar dan balasan instruktur terlihat natural.
- Error YouTube punya pesan dan tombol `Coba lagi`.
- Backend tracking punya rule untuk hidden tab, duplicate heartbeat, dan seek-to-end.

## E. Rekomendasi Perbaikan

1. Tambahkan CTA video berikutnya.
   - Masalah: setelah selesai, murid tidak diarahkan ke materi berikut.
   - Solusi: API `getVideo` return previous/next video dalam playlist; UI tampilkan `Lanjut ke Video Berikutnya`.
   - File: `lib/trpc/routers/video.ts`, `app/video/[groupId]/[playlistId]/[videoId]/page.tsx`.
   - Risiko: perlu handle video terakhir.
   - Acceptance: saat video selesai muncul CTA berikutnya; saat terakhir muncul "Semua video pada bagian ini sudah selesai."

2. Buat resume eksplisit.
   - Masalah: auto resume terjadi tanpa pilihan.
   - Solusi: tampilkan banner `Lanjutkan dari 12:34` dan `Mulai dari awal`; jangan hapus progress lama.
   - File: `VideoTracker` dan card/detail player.
   - Risiko: perlu sync player ready state.
   - Acceptance: refresh/tutup tab/perangkat lain menampilkan posisi terakhir sebelum player seek.

3. Jelaskan rule selesai secara ringan.
   - Masalah: murid tidak tahu kenapa belum selesai.
   - Solusi: copy kecil di dekat badge progress: `Tonton minimal 90% atau capai akhir dengan durasi aktif cukup.`
   - File: player info card.
   - Risiko: copy terlalu teknis.
   - Acceptance: murid melihat syarat selesai tanpa membuka bantuan.

4. Tambahkan feedback anti-seek.
   - Masalah: seek maju tidak diberi pesan.
   - Solusi: deteksi jump maju di client, kembalikan ke posisi valid atau tampilkan toast non-spam `Bagian ini belum tercatat ditonton. Mundur tetap bisa.`
   - File: `VideoTracker`.
   - Risiko: YouTube iframe API seek behavior perlu diuji lintas browser.
   - Acceptance: mundur boleh; maju ke bagian belum ditonton diberi feedback; video selesai boleh review bebas.

5. Perbaiki state progress save.
   - Masalah: heartbeat gagal diam-diam.
   - Solusi: indikator halus `Progres tersimpan`, `Menyimpan...`, `Koneksi terputus, akan dicoba ulang`.
   - File: `VideoTracker`, `trackProgress` mutation.
   - Risiko: jangan spam status.
   - Acceptance: failure request pertama tidak mengganggu player, request berikut pulih, status jelas.

6. Ganti durasi mock dengan data aktual.
   - Masalah: durasi card bisa salah.
   - Solusi: simpan `durationSeconds` dari metadata/admin atau progress duration; format dengan util.
   - File: schema/admin video form/playlist list.
   - Risiko: migrasi data.
   - Acceptance: semua card menampilkan durasi benar atau menyembunyikan durasi jika belum diketahui.

7. Tambahkan badge balasan baru untuk murid.
   - Masalah: admin read/unread tidak berarti untuk murid.
   - Solusi: simpan `studentLastReadAt` atau `replyReadAt`; highlight reply baru.
   - File: `video_comments`, `getVideo`, comments tab.
   - Risiko: perlu migration.
   - Acceptance: balasan baru terlihat sampai murid membuka tab Diskusi.

## F. Review Interaktivitas

- Player: baik karena memakai YouTube controls, tetapi interaksi aplikasi minim.
- Resume: teknis ada, UX belum eksplisit.
- Progress: ada persen/status; rule selesai dan save state belum jelas.
- Anti-seek: validitas backend ada, feedback UX belum ada.
- Komentar: cukup membantu, dengan admin reply jelas.
- Feedback: notes/comment/error cukup; heartbeat/progress completion kurang.
- Navigasi berikutnya: belum cukup.

## G. Review Mobile

Mobile nyaman secara layout: player tidak terpotong, info dan tab turun ke bawah, tombol cukup besar. Kekurangan: halaman panjang, komentar berada jauh di bawah video, dan tidak ada sticky next/progress action. Keyboard mobile untuk komentar perlu diuji manual karena screenshot tidak membuka keyboard.

## H. Review Accessibility

Temuan utama:
- Tab buttons tidak punya `aria-selected`/`role="tab"`.
- Beberapa icon SVG dekoratif belum `aria-hidden`.
- Textarea komentar/catatan mengandalkan placeholder, belum label eksplisit.
- Status async `Menyimpan...`, `Mengirim...`, error progress belum `aria-live`.
- Banyak `transition-all`; guideline menyarankan property spesifik.

## I. Review Performance

Baik:
- Query memakai staleTime di daftar utama.
- Player tidak remount saat komentar submit karena video ID stabil.
- Tracking membatasi heartbeat 15 detik.

Risiko:
- Komentar belum dipaginasi.
- List progress dihitung dengan filter in-memory di router; masih cukup untuk data kecil, tetapi akan berat saat video banyak.
- Late lower-position event bisa menimpa `lastPositionSeconds`, sehingga resume dapat mundur.
- Thumbnail memakai `<img>` biasa tanpa explicit width/height/loading.

## J. Screenshot

Disimpan di `tmp/video-ux-audit/`:
- `01-daftar-video-bidang-desktop.png`
- `02-daftar-playlist-desktop.png`
- `03-daftar-video-playlist-desktop.png`
- `04-video-selesai-detail-desktop.png`
- `05-komentar-balasan-admin.png`
- `06-video-sedang-dipelajari-desktop.png` (state 0% / belum mulai)
- `07-mobile-video-detail.png`
- `08-error-video-source.png`

Catatan: audit tidak membuat state database kosong permanen; empty state dinilai dari kode dan tidak difoto pada seeded DB.

## K. Skor Akhir

| Aspek | Skor |
|---|---:|
| Kemudahan digunakan | 7 |
| Kejelasan navigasi | 7 |
| Kenyamanan player | 7 |
| Kejelasan progress | 5 |
| Kualitas resume | 5 |
| Interaktivitas | 6 |
| Komentar | 7 |
| Mobile usability | 7 |
| Accessibility | 5 |
| Visual consistency | 8 |
| Overall student experience | 6.5 |

## L. Keputusan Akhir

1. Murid baru kemungkinan paham cara membuka video, tetapi belum paham aturan progress/selesai.
2. Halaman tidak kaku secara visual; alur belajar masih agak pasif.
3. Interaktivitas cukup untuk MVP karena ada catatan dan diskusi, belum cukup untuk pengalaman belajar panjang.
4. Progress dan resume belum mudah dipahami karena rule dan pilihan resume tidak eksplisit.
5. Anti-seek wajar secara backend, mengganggu secara persepsi karena tidak ada feedback.
6. Komentar membantu proses belajar, terutama dengan reply admin yang jelas.
7. Navigasi ke video berikutnya belum mudah dari halaman player.
8. Mobile cukup nyaman, tetapi diskusi/next action perlu lebih dekat dengan konteks video.
9. Tiga perbaikan paling penting: next-video CTA, resume prompt, dan progress/anti-seek feedback.
10. Siap production dari sisi UX untuk MVP terbatas; belum siap sebagai pengalaman belajar video yang matang tanpa perbaikan high-priority di atas.

## Verifikasi

- `npm run test:unit:video`: 8/8 pass.
- `npx playwright test tests/e2e/video.spec.ts --project=chromium --workers=1 --reporter=line --grep-invert "admin"`: 41/41 pass.
- `npx playwright test tests/e2e/video/video-lifecycle.spec.ts --project=chromium --workers=1 --reporter=line`: 7/8 pass. Gagal pada `admin monitoring reconciles with raw progress data` karena test melakukan jump langsung ke akhir lalu mengharapkan completed, bertentangan dengan rule anti-seek/completion.
- Full `npm run test:e2e:video` tidak selesai dalam timeout CLI; artifact menunjukkan beberapa admin tests gagal karena locator exact `Komentar` sudah berubah menjadi accessible name `Komentar 2`.
