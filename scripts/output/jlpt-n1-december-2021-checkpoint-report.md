# JLPT N1 Listening Desember 2021 - Preflight Checkpoint

Tanggal: 21 Juli 2026

## Keputusan

**NO-GO / NEEDS_SOURCE. Tidak ada apply atau perubahan database.**

## Hasil database

- Paket tepat 16 soal: Mondai 1 = 6, Mondai 2 = 7, Mondai 5 = 3.
- Semua 16 soal berstatus `fallback_answer_only`.
- Semua 16 `options` dan `options_html` MATCH setelah normalisasi aman.
- Tidak ada target yang termasuk `MISSING_OPTIONS_HTML`.
- Tiga audio R2 tersedia sebagai `audio/mpeg`.
- Tidak ada snapshot target yang sudah terhubung.

## Sumber yang diperiksa

Pencarian mencakup aset lokal, database/import metadata, R2, output audit/cache, URL `source_audio_url`, serta sumber publik. Database menyediakan URL audio Nihonez dan tiga objek R2, tetapi tidak menyediakan PDF/gambar soal atau PDF transkrip lokal.

Sumber publik PassJapanese mengonfirmasi identitas paket Desember 2021, struktur 35 soal, dan pembagian Mondai 1, 2, 3, 4, 5. Halaman pertanyaan menyatakan audio tersedia dalam Real Mode, tetapi tidak menyediakan audio/transkrip lengkap yang dapat diverifikasi secara bebas. citeturn35view0

## Audio R2

| Mondai | Ukuran | MIME | ETag |
| ---: | ---: | --- | --- |
| 1 | 6.948.782 byte | `audio/mpeg` | `adf6c2180a0f3e8830fa3862f18ca456` |
| 2 | 9.270.976 byte | `audio/mpeg` | `05ed89b15b3088ea5bfa1858db393919` |
| 5 | 3.859.116 byte | `audio/mpeg` | `bf336d3fc6de1babf00cbdc1db3c06b6` |

Metadata R2 berhasil dibaca. SHA-256 isi, durasi Chromium, playback, dan kecocokan dengan PDF/transkrip belum dapat dinyatakan lulus. URL publik audio gagal diakses dari environment saat preflight.

## Keputusan operasional

Paket Desember 2021 diparkir sebagai `NEEDS_SOURCE`. Tidak ada pembahasan spekulatif, tidak ada skrip apply, dan tidak ada perubahan pada `options`, `options_html`, `correct_answer`, explanation, snapshot, jawaban, skor, atau attempt.

Juli 2021 tetap terkarantina dan tidak digunakan sebagai sumber untuk Desember 2021. Kedua paket menunggu sumber visual/audio yang dapat diverifikasi.
