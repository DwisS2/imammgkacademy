# JLPT N1 Listening Desember 2020 - Laporan Final

Tanggal: 20 Juli 2026

## Keputusan

**GO. Paket N1 Desember 2020 siap dilanjutkan ke N1 Juli 2021.**

## 1. Koreksi `options` dan `options_html`

Target tunggal: `nihonez-n1-jlpt-n1-mock-test-december-2020-9001` (N1, Listening, Mondai 2, nomor 7).

- `options` sudah dikoreksi sebelumnya: B = pengantaran bento, C = mobil penjualan keliling.
- `correct_answer` tetap `C`.
- Skrip `scripts/fix-jlpt-n1-december-2020-question-9001-options-html.mjs` memvalidasi paket, status pembahasan, empat opsi, HTML aman, dan precondition optimistis dalam transaksi.
- Saat koreksi tambahan dijalankan, `options_html` sudah berada pada state target. Apply menghasilkan `0` perubahan; dry-run dan apply ulang juga `0`.
- Tidak ada field lain yang diubah.

## 2. Pembahasan listening

Skrip `scripts/apply-jlpt-n1-december-2020-listening-transcripts.mjs` memproses 16 soal: Mondai 1 sebanyak 6, Mondai 2 sebanyak 7, dan Mondai 5 sebanyak 3.

Seluruh 16 record berstatus `COMPLETE` dan memakai `listening-structured-v1`. Setiap pembahasan memuat jawaban benar, transkrip audio Jepang, terjemahan Indonesia, pembahasan jawaban, serta kosakata/poin penting. Apply kedua dan dry-run terakhir menghasilkan `0` perubahan.

## 3. Invariant dan audit global

Soal `9001` berstatus `MATCH`: jumlah, label, urutan, dan teks ternormalisasi `options` serta `options_html` identik. `correct_answer = C` menunjuk opsi mobil penjualan keliling.

Audit read-only terhadap 1.247 soal menemukan:

| Klasifikasi | Jumlah |
| --- | ---: |
| MATCH | 1.219 |
| ORDER_MISMATCH | 0 |
| TEXT_MISMATCH | 0 |
| MISSING_OPTIONS_HTML | 28 |
| INVALID_HTML | 0 |
| UNPARSABLE | 0 |
| CORRECT_ANSWER_MISSING | 0 |

Sebanyak 28 `MISSING_OPTIONS_HTML` dicatat sebagai backlog terpisah dan tidak diperbaiki dalam checkpoint ini.

## 4. Integritas snapshot

Runtime saat verifikasi memiliki 1.071 snapshot question, 282 snapshot listening dalam 16 attempt, dan 19 jawaban. Fingerprint terakhir:

- Snapshot: `8cdd9910f15b6c6b085dadcbe754b9bf63b4c601a945ecf684ab3bc14be5c71b`
- Answers: `7073270464041ff3e6337e7cde0f95cec274f1027cbb8c6fe09113efbc33ff1a`
- Attempts: `5a0e8b2153313d078fc7ec2d0288b936eca667786e0691b33e5d93bbce155647`

Fingerprint baris historis yang ada tetap sama sebelum dan sesudah koreksi. Future attempt PracticeMode dan ExamMode dibuat khusus untuk verifikasi, lalu dibersihkan otomatis. Tidak ada snapshot pengguna, jawaban, kunci snapshot, skor, atau attempt lama yang dimigrasi maupun dihitung ulang.

## 5. Verifikasi future attempt dan UI

- PracticeMode dan ExamMode mengambil urutan opsi yang sama.
- B menampilkan pengantaran bento; C menampilkan mobil penjualan keliling.
- C disorot sebagai jawaban benar dan callout menampilkan C dengan teks mobil penjualan keliling.
- Transkrip Jepang dan terjemahan Indonesia dapat dibuka dengan mouse maupun keyboard.
- HTML berbahaya tidak dirender.
- Desktop dan mobile lulus; horizontal overflow mobile `0 px`.
- Editor Tiptap dan snapshot tidak mengubah `options` atau `options_html`.

Screenshot:

- `scripts/output/jlpt-n1-december-2020-screenshots/question-9001-desktop.png`
- `scripts/output/jlpt-n1-december-2020-screenshots/question-9001-mobile.png`

## 6. Quality gate

- 101 unit test / 106 subtest: lulus.
- TypeScript `--noEmit`: lulus.
- ESLint file terkait: lulus. Full-repository lint masih gagal pada error lama di luar scope JLPT (termasuk `app/admin/alert-showcase`, `app/admin/theory`, dan `tmp`).
- Pembahasan package dry-run: `0` perubahan.
- Audit listening: `47 COMPLETE`, `107 FALLBACK`, `INVALID = 0`, `NEEDS_SOURCE = 0`.
- UI future attempt khusus 9001: lulus.

## 7. Tindak lanjut

N1 Desember 2020 dinyatakan **GO**. Paket berikutnya adalah N1 Juli 2021. Backlog 28 soal tanpa `options_html` dan anomali lintas paket tetap memerlukan persetujuan terpisah sebelum paket terkait diproses.
