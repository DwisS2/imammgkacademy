# JLPT N1 December 2024 Listening Pilot Report

Tanggal verifikasi: 2026-07-20

## Keputusan

**GO untuk pilot N1 December 2024. Jangan lanjut ke paket kedua tanpa persetujuan.**

Ke-14 soal pilot berstatus `COMPLETE`, tidak ada `FALLBACK`, `INVALID`, atau `NEEDS_SOURCE` dalam paket. Source question, kunci, opsi, dan audio tervalidasi; snapshot attempt historis tidak dimutasi.

## Audit sebelum dan sesudah

| Scope | COMPLETE | PARTIAL | FALLBACK | EMPTY | INVALID | NEEDS_SOURCE |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Global sebelum | 17 | 867 | 137 | 226 | 0 | 0 |
| Global sesudah | 31 | 867 | 123 | 226 | 0 | 0 |
| N1 sesudah | 31 | 32 | 123 | 0 | 0 | 0 |
| Pilot sebelum | 0 | 0 | 14 | 0 | 0 | 0 |
| Pilot sesudah | 14 | 0 | 0 | 0 | 0 | 0 |

Audit final mencatat 1.247 soal listening, 222/222 object audio tersedia, dan daftar ID lengkap per kategori/paket pada `jlpt-listening-audit-2026-07-20.json`. Ke-17 konten `COMPLETE` awal dan 14 konten pilot memiliki transkrip Jepang, terjemahan Indonesia, jawaban, alasan, dan format yang dapat dirender. Audit final tidak menemukan kunci yang bertentangan dengan jawaban yang ditampilkan.

## Target pilot

Package ID: `jlpt-n1-mock-test-december-2024`

| Mondai | Nomor | Question ID | Kunci | Sebelum | Sesudah |
| --- | ---: | --- | --- | --- | --- |
| 1 | 1 | `nihonez-n1-jlpt-n1-mock-test-december-2024-9158` | C | FALLBACK | COMPLETE |
| 1 | 2 | `nihonez-n1-jlpt-n1-mock-test-december-2024-9159` | B | FALLBACK | COMPLETE |
| 1 | 3 | `nihonez-n1-jlpt-n1-mock-test-december-2024-9160` | C | FALLBACK | COMPLETE |
| 1 | 4 | `nihonez-n1-jlpt-n1-mock-test-december-2024-9161` | B | FALLBACK | COMPLETE |
| 1 | 5 | `nihonez-n1-jlpt-n1-mock-test-december-2024-9162` | A | FALLBACK | COMPLETE |
| 2 | 1 | `nihonez-n1-jlpt-n1-mock-test-december-2024-9163` | A | FALLBACK | COMPLETE |
| 2 | 2 | `nihonez-n1-jlpt-n1-mock-test-december-2024-9164` | D | FALLBACK | COMPLETE |
| 2 | 3 | `nihonez-n1-jlpt-n1-mock-test-december-2024-9165` | D | FALLBACK | COMPLETE |
| 2 | 4 | `nihonez-n1-jlpt-n1-mock-test-december-2024-9166` | A | FALLBACK | COMPLETE |
| 2 | 5 | `nihonez-n1-jlpt-n1-mock-test-december-2024-9167` | B | FALLBACK | COMPLETE |
| 2 | 6 | `nihonez-n1-jlpt-n1-mock-test-december-2024-9168` | B | FALLBACK | COMPLETE |
| 5 | 1 | `nihonez-n1-jlpt-n1-mock-test-december-2024-9185` | D | FALLBACK | COMPLETE |
| 5 | 2 | `nihonez-n1-jlpt-n1-mock-test-december-2024-9186` | A | FALLBACK | COMPLETE |
| 5 | 3 | `nihonez-n1-jlpt-n1-mock-test-december-2024-9187` | C | FALLBACK | COMPLETE |

Setiap konten memiliki lima bagian: Jawaban Benar, Transkrip Audio, Terjemahan Indonesia, Pembahasan Jawaban, dan Kosakata/Poin Penting. Tidak ada bagian spekulatif yang ditambahkan di luar transcript source.

## Source dan NEEDS_SOURCE

Transcript dan kunci dicocokkan dengan PDF source yang disimpan di `scripts/output/jlpt-n1-december-2024-source/`. Ketiga URL audio source merespons HTTP 200 `audio/mpeg` dan berhasil didekode Chromium:

| Audio | Ukuran | Durasi |
| --- | ---: | ---: |
| Task-based comprehension | 6.558.592 byte | 624,918 detik |
| Comprehension of key points | 9.299.320 byte | 918,916 detik |
| Integrated comprehension | 4.648.048 byte | 437,715 detik |

Mapping diperkuat oleh nama section pada file source, urutan mondai, pertanyaan, opsi, dan kunci yang cocok. Tidak ada gambar pada 14 soal. Hasil: `NEEDS_SOURCE = 0`.

## Investigasi 11 grup duplikasi

Tiga grup duplicate content adalah placeholder fallback yang disalin, bukan duplikasi materi aktual:

1. `nihonez-n1-jlpt-n1-mock-test-december-2024-9185`, `nihonez-n1-jlpt-n1-mock-test-december-2022-4932`, `nihonez-n1-jlpt-n1-mock-test-july-2022-5479`. Setelah pilot, item 2024 tidak lagi termasuk grup; dua placeholder lain tetap ada.
2. `nihonez-n1-jlpt-n1-mock-test-december-2020-9020`, `nihonez-n1-jlpt-n1-mock-test-december-2023-3966`, `nihonez-n1-jlpt-n1-mock-test-july-2021-6135`.
3. `nihonez-n1-jlpt-n1-mock-test-december-2021-5599`, `nihonez-n1-jlpt-practice-workbook-vol-2-published-2018-n1-3205`.

Delapan grup duplicate transcript menghubungkan N4 July 2017 dengan N4 Workbook 2012:

1. `nihonez-n4-jlpt-n4-mock-test-july-2017-7619` / `nihonez-n4-jlpt-official-practice-workbook-published-2012-n4-10044`
2. `nihonez-n4-jlpt-n4-mock-test-july-2017-7623` / `nihonez-n4-jlpt-official-practice-workbook-published-2012-n4-10048`
3. `nihonez-n4-jlpt-n4-mock-test-july-2017-7624` / `nihonez-n4-jlpt-official-practice-workbook-published-2012-n4-10049`
4. `nihonez-n4-jlpt-n4-mock-test-july-2017-7631` / `nihonez-n4-jlpt-official-practice-workbook-published-2012-n4-10056`
5. `nihonez-n4-jlpt-n4-mock-test-july-2017-7633` / `nihonez-n4-jlpt-official-practice-workbook-published-2012-n4-10058`
6. `nihonez-n4-jlpt-n4-mock-test-july-2017-7635` / `nihonez-n4-jlpt-official-practice-workbook-published-2012-n4-10060`
7. `nihonez-n4-jlpt-n4-mock-test-july-2017-7636` / `nihonez-n4-jlpt-official-practice-workbook-published-2012-n4-10061`
8. `nihonez-n4-jlpt-n4-mock-test-july-2017-7637` / `nihonez-n4-jlpt-official-practice-workbook-published-2012-n4-10062`

Transkrip tiap pasangan sama, tetapi package dan file audio berbeda. Belum ada bukti provenance yang cukup untuk menyatakan reuse resmi atau kesalahan import. Tidak ada data yang diubah/dihapus; delapan grup tetap ditandai untuk verifikasi source/acoustic manual. Hash bukan akibat normalisasi agresif karena teks transcript hasil ekstraksi sama.

## Snapshot attempt

Kontrak aplikasi adalah immutable snapshot: `startAttempt` menyalin pertanyaan, opsi, kunci, pembahasan, dan media efektif ke `jlpt_mock_exam_attempt_questions`. Review dan scoring membaca snapshot tersebut. Attempt lama dapat tetap menampilkan fallback walaupun source sudah lengkap; ini perilaku kontrak, bukan alasan untuk migrasi otomatis.

Audit final: 252 snapshot dalam 14 attempt, 171 konten berbeda dari source terkini, dan 0 kunci berbeda. Apply script membandingkan fingerprint seluruh snapshot, jawaban, serta scoring sebelum/sesudah. Semuanya identik. Regression E2E juga mengubah source explanation/kunci sementara dan membuktikan jawaban, skor, kunci, dan explanation snapshot lama tetap sama. Tidak ada migrasi snapshot dijalankan.

## Dry-run, apply, idempotensi

- Dry-run: tepat 14 target, 14 akan berubah, 14 FALLBACK, 0 manual transcript.
- Apply pertama: 14 berubah dalam satu transaksi; sesudahnya 0 FALLBACK dan 14 manual transcript.
- Apply kedua: 0 perubahan.
- Update dibatasi ke 14 ID eksplisit dan URL paket yang tepat.
- Script menolak mismatch level, tahun, periode, mondai, nomor, opsi, kunci, jumlah target, atau konten COMPLETE yang berbeda.
- Script tidak menulis tabel snapshot, jawaban, attempt, skor, kunci, opsi, atau paket lain.

## UI dan editor

Renderer reusable mem-parsing HTML lama, plain text/Markdown, dan Tiptap JSON. Listening terstruktur memakai success callout untuk jawaban, accordion native untuk transcript/translation, paragraf per pembicara, numbered list, sanitasi HTML, dan fallback renderer untuk konten non-listening. Accordion tertutup default dan terbuka melalui tombol Enter. Pada viewport 1440 px dan 390 px, `scrollWidth` sama dengan lebar viewport; tidak ada overflow. Sanitizer menghasilkan 0 script pada DOM.

Preview admin memakai renderer yang sama. Tiptap membuka 30 paragraf tanpa menghilangkan karakter Jepang atau line break. Screenshot before/after tersedia di `scripts/output/pilot-screenshots/` untuk review desktop, review mobile, dan admin.

## Quality gate

- `npm test`: 101 test lulus.
- `npx tsc --noEmit`: lulus.
- ESLint file terkait: lulus.
- `npm run build`: lulus dengan Next.js 16.2.6.
- Regression snapshot E2E: lulus.
- Empat E2E terkait deadline/lock, concurrency, mobile, dan offline: lulus ketika dijalankan terpisah.
- Full serial E2E: 4 test pertama lulus, lalu test ExamMode lama timeout karena `nextjs-portal` dev overlay mencegat klik `Keluar`; 4 test berikutnya tidak dijalankan oleh serial runner, tetapi semuanya lulus terpisah. Production runner juga memiliki perbedaan redirect guest (`/access-denied` vs ekspektasi `/login`). Kedua masalah harness dicatat dan tidak disamarkan sebagai kelulusan penuh.

## Koreksi yang diusulkan

Tidak ada perubahan kunci yang diusulkan. Opsi 1 pada `...-9186` dan `...-9187` tersimpan sebagai `ヒガシャ`, sedangkan transcript source menyebut `ヒガシヤ`. Ini usulan koreksi ejaan non-kunci saja; opsi source belum diubah pada pilot.

## File utama

- `scripts/apply-jlpt-n1-december-2024-listening-transcripts.mjs`
- `scripts/data/jlpt-n1-december-2024-listening-transcripts.json`
- `lib/jlpt/listening-explanation.ts`
- `lib/jlpt/explanation-format.ts`
- `components/jlpt/JlptExplanation.tsx`
- `components/admin/JlptExplanationEditor.tsx`
- `app/globals.css`
- `scripts/audit-jlpt-listening-integrity.mjs`
- `tests/unit/jlpt-explanation-format.test.ts`
- `tests/e2e/jlpt-exam.spec.ts`

Baseline, audit final, source evidence, dry-run output, dan screenshot tersimpan di `scripts/output/`. Script N1 July 2024 dan N1 December 2019 yang sudah ada tidak dimodifikasi dalam pilot ini.
