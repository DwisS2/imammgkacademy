# JLPT N1 Listening Juli 2021 - Checkpoint Preflight

Tanggal: 21 Juli 2026

## Keputusan

**NO-GO / NEEDS_SOURCE. Apply dan koreksi `6115` dihentikan sebelum mengubah database.**

Preflight menemukan mismatch teks opsi pada soal `6115`, dan audit bersyarat menemukan istilah meragukan pada soal `6105`. Persetujuan koreksi `6115` mensyaratkan bukti visual/audio dan keputusan berbasis bukti untuk `6105`; bukti tersebut belum tersedia lengkap. Tidak ada skrip apply Juli 2021 yang dibuat dan tidak ada record yang diubah.

## 1. Target

Tepat 16 soal N1 Juli 2021 teridentifikasi:

| Mondai | Nomor | ID |
| ---: | ---: | --- |
| 1 | 1-6 | `6104-6109` |
| 2 | 1-7 | `6110-6116` |
| 5 | 1-3 | `6135-6137` |

Semua target memiliki paket N1 Juli 2021, level N1, section Listening, audio R2, empat opsi, `options_html` tersedia, dan status `fallback_answer_only`. Tidak ada target yang termasuk 28 `MISSING_OPTIONS_HTML`. Tidak ada snapshot yang terhubung ke target.

## 2. Matriks preflight

| ID | Mondai | No. | Kunci | options/options_html | Status |
| --- | ---: | ---: | --- | --- | --- |
| 6104 | 1 | 1 | C | MATCH | OK |
| 6105 | 1 | 2 | A | MATCH | OK; teks `随康保険証` dikonfirmasi sama dengan sumber independen |
| 6106 | 1 | 3 | C | MATCH | OK |
| 6107 | 1 | 4 | B | MATCH | OK |
| 6108 | 1 | 5 | D | MATCH | OK |
| 6109 | 1 | 6 | C | MATCH | OK |
| 6110 | 2 | 1 | D | MATCH | OK |
| 6111 | 2 | 2 | C | MATCH | OK |
| 6112 | 2 | 3 | C | MATCH | OK |
| 6113 | 2 | 4 | B | MATCH | OK |
| 6114 | 2 | 5 | B | MATCH | OK |
| 6115 | 2 | 6 | D | MATCH internal, TEXT_MISMATCH terhadap sumber | BLOCKER |
| 6116 | 2 | 7 | A | MATCH | OK |
| 6135 | 5 | 1 | C | MATCH | OK; duplicate investigation below |
| 6136 | 5 | 2 | B | MATCH | OK |
| 6137 | 5 | 3 | D | MATCH | OK |

Blocker `6115`:

- Database: `前半、速いペースで走ったことたま`
- Sumber independen: `前半、速いぺ一スで走ったこと`
- Koreksi belum dilakukan karena belum disetujui.

Sumber independen juga menampilkan `随康保険証を取ってくる` untuk `6105`, sehingga item tersebut tidak dihentikan oleh perbedaan ejaan sumber.

## 3. Verifikasi sumber dan audio

Halaman sumber independen N1 Listening Juli 2021 berhasil diambil dan memuat pilihan untuk seluruh kelompok target. Audio database memetakan tiga objek R2 berbeda untuk Mondai 1, 2, dan 5; tidak ada indikasi audio lintas-paket pada mapping source.

Halaman sumber digital mengonfirmasi bentuk `ペース` untuk `6115` dan tidak memuat fragmen tambahan `たま`, tetapi ini bukan pengganti pemeriksaan PDF visual dan audio yang diwajibkan. Untuk `6105`, dua sumber digital sama-sama menampilkan `随康保険証`; karena keduanya dapat berasal dari rantai scraping yang sama, bentuk kanonik `健康保険証` belum dapat disahkan.

Verifikasi penuh ukuran, SHA-256, durasi Chromium, playback, PDF visual, dan kecocokan audio belum selesai. Tidak ada PDF sumber Juli 2021 di workspace saat checkpoint ini dijalankan. Status `6105` menjadi `NEEDS_SOURCE` sampai dokumen visual dan audio tersedia.

## 4. Investigasi record 6135

Record `6135` tidak boleh memakai pembahasan `9020` atau `3966`:

| Record | Paket | Audio R2 | Status | Explanation hash |
| --- | --- | --- | --- | --- |
| 9020 | N1 Desember 2020 | `7dfd33c0...` | COMPLETE | `949c2e5b...` |
| 3966 | N1 Desember 2023 | `0904c283...` | FALLBACK | `addf171e...` |
| 6135 | N1 Juli 2021 | `bba56576...` | FALLBACK | `addf171e...` |

`6135` dan `3966` berbagi placeholder fallback, tetapi audio, source URL, dan identitas paket berbeda. `9020` memiliki audio dan pembahasan berbeda. Kemiripan adalah reuse placeholder, bukan bukti materi audio identik. Tidak ada record yang digabung, dihapus, atau disalin.

## 5. Snapshot dan statistik

Tidak ada mutation. Fingerprint baseline terbaru:

- 1.071 total snapshot question
- 282 snapshot listening
- 16 attempt
- 19 jawaban
- Snapshot hash: `dd5e1d51ba111615f1c2bde3e5355a37b0a14b7aaaf6b04350b8dce81b31d4c6`
- Answer hash: `7073270464041ff3e6337e7cde0f95cec274f1027cbb8c6fe09113efbc33ff1a`
- Attempt hash: `5a0e8b2153313d078fc7ec2d0288b936eca667786e0691b33e5d93bbce155647`

Statistik database tetap 47 COMPLETE, 107 FALLBACK, INVALID 0, dan NEEDS_SOURCE 0. Paket Juli 2021 tetap 16 FALLBACK.

## 6. Tindak lanjut yang memerlukan persetujuan

1. Setujui koreksi terbatas teks opsi `6115` pada `options` dan `options_html`, atau berikan sumber yang membuktikan teks database benar.
2. Ulangi preflight dan verifikasi audio lengkap.
3. Hanya jika seluruh 16 target bersih, buat skrip apply terpisah yang hanya mengubah pembahasan dan metadata format.
4. Jangan memproses N1 Desember 2021 atau paket lain sebelum checkpoint Juli 2021 GO.

## 7. Status setelah persetujuan bersyarat

- `6115`: koreksi yang diusulkan adalah menghapus fragmen tambahan `たま` dan mempertahankan bentuk baku `ペース`; belum diterapkan.
- `6105`: belum boleh dikoreksi; perlu bukti visual/audio untuk membedakan typo/OCR `随康保険証` dari `健康保険証`.
- Snapshot terbaru tetap: 1.071 total, 282 listening, 16 attempt, 19 jawaban.
- Tidak ada perubahan pada `options`, `options_html`, `correct_answer`, explanation, snapshot, jawaban, skor, atau attempt.

## 8. Pencarian sumber lanjutan

Pencarian read-only pada 21 Juli 2026 mencakup:

- aset lokal proyek dan `scripts/data`;
- database question/package metadata dan URL `source_audio_url`;
- Cloudflare R2 bucket `jlpt-exam/media`;
- `scripts/output` dan artifact audit lama;
- URL sumber publik yang tersimpan pada record.

Tidak ditemukan PDF/gambar soal, PDF transkrip, atau artifact audio lokal Juli 2021. R2 memiliki tiga objek audio yang dipetakan database, seluruhnya `audio/mpeg`: Mondai 1 berukuran 8.124.180 byte, Mondai 2 berukuran 10.875.879 byte, dan Mondai 5 berukuran 5.269.781 byte. Metadata R2 berhasil dibaca, tetapi durasi, SHA-256 isi, dan playback Chromium belum diverifikasi karena sumber visual/transkrip tidak tersedia.

Sumber publik yang ditemukan hanya memuat opsi digital dan/atau menyatakan audio penuh tersedia dalam mode terbatas. Sumber tersebut tidak cukup untuk memenuhi provenance visual/audio yang disyaratkan. Paket Juli 2021 tetap dikarantina sebagai `NEEDS_SOURCE`; tidak ada mutasi.

## 9. Preflight N1 Desember 2021

Paket N1 Desember 2021 kemudian diperiksa secara read-only sebagai checkpoint terpisah:

- tepat 16 soal: Mondai 1 = 6, Mondai 2 = 7, Mondai 5 = 3;
- seluruh 16 `options/options_html` berstatus `MATCH` setelah normalisasi whitespace/entity;
- tidak ada target `MISSING_OPTIONS_HTML`;
- tiga objek audio R2 tersedia dan bertipe `audio/mpeg`;
- seluruh 16 soal masih `fallback_answer_only`;
- belum ada snapshot terkait target.

Preflight Desember 2021 juga belum GO karena PDF/gambar soal, transkrip, dan verifikasi playback/durasi/hash lengkap belum tersedia. Detail dicatat pada laporan [jlpt-n1-december-2021-checkpoint-report.md](jlpt-n1-december-2021-checkpoint-report.md). Tidak ada materi Juli 2021 yang digunakan.

## 10. Pemeriksaan langsung halaman Nihonez

Halaman publik `https://nihonez.com/jlpt-test/jlpt-n1-mock-test-july-2021/` dapat dibuka dengan HTTP 200 dan judul paket yang sesuai. Metadata halaman menampilkan Listening 35 soal dengan struktur 6/7/6/13/3 dan pilihan Practice Mode.

Namun, sesi publik menampilkan `Login to track progress` dan `Just log in or create a free account to start`. Practice Mode tidak dapat dibuka tanpa sesi login yang sah. Karena tidak ada akun pengujian yang tersedia, proses berhenti sesuai aturan:

- tidak membuat akun baru;
- tidak mencoba melewati autentikasi;
- tidak membuat attempt;
- tidak mengirim jawaban;
- tidak mengambil data pengguna lain.

Pada sesi publik tidak ada elemen `<audio>`, opsi soal 6105/6115, atau request API quiz/audio. Resource yang terlihat hanya endpoint WordPress publik dan asset halaman. Screenshot metadata tersimpan di `scripts/output/jlpt-n1-july-2021-nihonez-evidence/package.png`.

Kesimpulan akses langsung: Nihonez mengonfirmasi identitas paket dan struktur soal, tetapi tidak memberikan bukti independen untuk teks opsi atau audio 6105/6115 tanpa login. Status Juli 2021 tetap `NEEDS_SOURCE` dan paket diparkir.

## 11. Pemeriksaan dengan sesi login yang tersedia

Kredensial yang sudah tersimpan di environment berhasil melewati login Firebase resmi Nihonez dan mengarahkan browser kembali ke paket Juli 2021. Sesi login menampilkan riwayat dua practice attempt yang sudah ada pada akun tersebut.

Radio `test-mode=practice` dapat dipilih secara lokal di halaman. Setelah itu, langkah berikutnya adalah tombol `Start Practice`, yang akan membuat attempt baru. Karena akun ini tidak ditandai sebagai fixture pengujian dan instruksi melarang menyentuh attempt pengguna, tombol tersebut tidak ditekan. Tidak ada jawaban dikirim, audio tidak dimuat, dan tidak ada attempt baru dibuat.

Screenshot sesi login dan pemilihan mode tersimpan di `scripts/output/jlpt-n1-july-2021-nihonez-evidence/logged-in-practice-selection.png`. Kesimpulan tidak berubah: bukti langsung 6105/6115 tetap `NEEDS_SOURCE` sampai tersedia fixture yang sah untuk membuat attempt sementara atau artifact sumber visual/audio yang dapat diverifikasi.

## 12. Addendum: temporary Practice Mode attempt

Atas izin terbatas pada 21 Juli 2026, dibuat tepat satu attempt sementara melalui alur UI Practice Mode resmi. Attempt lama tidak dibuka ulang, tidak dihapus, dan tidak disentuh.

### Baseline dan identitas

- Sebelum Start Practice, riwayat yang terlihat berisi 2 practice attempt lama.
- UI tidak mengekspos UUID/ID attempt pada URL maupun halaman. Identitas teknis yang terlihat adalah paket `test_id=6034`, mode `practice`, URL `?start=test`, dan waktu klik konfirmasi `2026-07-21T00:58:58.782Z`.
- Karena sistem tidak menyediakan pemilihan section atau Mondai, attempt yang dibuat mencakup seluruh 104 soal. Tidak ada attempt kedua dibuat.
- Halaman attempt aktif menampilkan tombol `Submit Test`; tombol tersebut tidak ditekan. Tidak ada pilihan jawaban, jawaban acak, atau submit yang dikirim.
- Request yang diamati hanya request yang dipicu UI resmi. Nilai token, nonce, cookie, header otorisasi, dan kredensial tidak disimpan dalam laporan atau screenshot.

### Audio yang dimuat oleh UI

UI memuat lima audio Listening berikut, semuanya selesai dimuat di Chromium (`readyState=4`):

| Mondai | Durasi UI (detik) | Status |
| ---: | ---: | --- |
| 1 | 673.777007 | loaded; belum diputar |
| 2 | 922.960000 | loaded; belum diputar |
| 3 | 698.228005 | loaded; belum diputar |
| 4 | 466.075986 | loaded; belum diputar |
| 5 | 400.821293 | loaded; belum diputar |

Audio yang dimuat memiliki URL publik Nihonez untuk paket Juli 2021 dan dipetakan oleh UI berdasarkan Mondai. Tidak ada timestamp percakapan yang dapat dicatat karena inspeksi dihentikan sebelum navigasi ke target dan audio tidak diputar. Durasi/audio ini membuktikan resource paket tersedia pada flow resmi, tetapi belum membuktikan isi opsi 6105 atau 6115.

### 6105 dan 6115

Keduanya belum dapat dibuka melalui navigasi resmi pada attempt yang dibuat. Practice Mode tidak menyediakan pemilih Mondai/section, dan sesi baru pada URL `?start=test` kembali ke layar konfirmasi; menekan konfirmasi lagi berisiko membuat attempt kedua dan karenanya tidak dilakukan.

- Tidak ada screenshot target 6105 atau 6115.
- Tidak ada teks DOM target yang dikumpulkan dari UI aktif.
- Tidak ada `options_html` response target yang diambil.
- Tidak ada bukti visual atau timestamp audio untuk `随康保険証`/`健康保険証` maupun fragmen `たま`.
- Tidak ada dasar untuk mengubah `options`, `options_html`, `correct_answer`, atau explanation.

Screenshot yang tersedia hanya menunjukkan baseline, layar konfirmasi, dan attempt awal: `scripts/output/jlpt-n1-july-2021-nihonez-evidence/baseline-practice-selection.png`, `temporary-attempt-start.png`, dan `temporary-attempt-started.png`.

### Pembersihan dan keputusan

Tidak ditemukan kontrol penghapusan resmi pada flow yang digunakan. Tidak ada endpoint tersembunyi yang dipanggil dan tidak ada penghapusan langsung. Attempt sementara dibiarkan sebagai fixture audit minimal dengan identitas `test_id=6034` dan timestamp di atas. Status verifikasi: **PARTIALLY_VERIFIED / NEEDS_SOURCE**.

Tidak ada mutasi pada database KaigoLearn, question, options, options_html, correct_answer, explanation, snapshot, jawaban, skor, atau attempt. Paket Juli 2021 tetap dikarantina dan tidak dapat kembali ke tahap koreksi sampai bukti visual dan audio target tersedia.

## 13. Addendum lanjutan: audit resource yang sudah dimuat

Temporary attempt tidak dapat dilanjutkan melalui tombol Resume/Continue atau URL resmi yang dapat diidentifikasi tanpa kembali ke layar konfirmasi `Start Practice`. Karena itu tidak ada klik Resume, tidak ada request tambahan berbasis ID tebakan, dan tidak dibuat attempt baru. Data yang digunakan di bawah hanya berasal dari URL audio paket yang sudah dimuat oleh UI resmi dan mapping package yang sudah tersimpan.

### Mapping resource dan integritas audio

| Target | Mapping Nihonez | R2 key | Ukuran | SHA-256 | Durasi Chromium | Playback |
| --- | --- | --- | ---: | --- | ---: | --- |
| 6105 / Mondai 1 | `sourceId=6105` | `jlpt-exam/media/8633776e96c8d2766944501f5cc63aadd0864e5d01e5403e011266f17897a984.mp3` | 8,124,180 | `519b620bf4050498b07a0d06313d66b92ec2a208ce732791cf35841c36d9442c` | 673.777007 s | maju dari 0 ke 0.976886 s |
| 6115 / Mondai 2 | `sourceId=6115` | `jlpt-exam/media/2acc54e74fc4efdb457df5ed8df5b16b2d22ac60e504c9a5563637332143ba41.mp3` | 10,875,879 | `c65e620bf34ce389ac27593fe97369270332a5865f534ac6deea209f43fb28da` | 922.960000 s | maju dari 0 ke 1.142846 s |

Kedua file Nihonez dan R2 terbukti byte-identical. MIME keduanya `audio/mpeg`. File kerja audio disimpan hanya di direktori temporary sistem, tidak di bawah workspace dan tidak masuk git. Query/credential/token tidak ditulis ke artifact.

### DOM, bootstrap, dan request

Attempt aktif sebelumnya memuat seluruh 104 soal dan lima elemen audio. Bukti yang tersimpan dari halaman awal menunjukkan audio, `test_id=6034`, mode `practice`, serta form question source ID. Tidak ada artifact response lengkap atau bootstrap JSON target yang tersimpan dari sesi tersebut. Export package lokal memetakan:

- `6105` -> Listening, Mondai 1 nomor 2, audio task-based, jawaban A;
- `6115` -> Listening, Mondai 2 nomor 6, audio comprehension-of-key-points, jawaban D.

Export package tersebut bukan bukti visual independen. Karena target tidak berhasil ditampilkan melalui kontrol UI resmi sebelum sesi berakhir, tidak ada klaim bahwa DOM Nihonez menampilkan bentuk kanji tertentu.

### Verifikasi isi audio

Chromium berhasil memuat dan memutar kedua resource, tetapi hanya playback smoke test pada awal file yang dilakukan. Tidak tersedia speech-to-text Jepang lokal pada environment ini, dan tidak dilakukan upload audio ke layanan pihak ketiga. Timestamp percakapan, transkripsi manual, dan kecocokan bunyi untuk `健康保険証` atau fragmen `たま` **belum terbukti**.

### Matriks bukti

| Soal | DOM/response resmi target | Audio resource | Sumber digital | Teks kanonik | Keyakinan |
| --- | --- | --- | --- | --- | --- |
| 6105 | Mapping package/source ID ada; teks target dari DOM attempt tidak terkumpul | Resource dan mapping audio terbukti; segmen frasa belum didengar | Digital menampilkan `随康保険証`, belum independen penuh | Belum dapat memilih `随康保険証` vs `健康保険証` | **NEEDS_SOURCE** |
| 6115 | Mapping package/source ID ada; teks target dari DOM attempt tidak terkumpul | Resource dan mapping audio terbukti; segmen penentu belum didengar | Digital tidak memuat fragmen `たま`, tetapi bukan bukti visual asli | Usulan tetap `前半、速いペースで走ったこと`, belum terverifikasi | **NEEDS_SOURCE** |

### Keputusan

Tidak ada koreksi yang dijalankan atau diajukan sebagai VERIFIED. `options`, `options_html`, `correct_answer`, explanation, snapshot, jawaban, skor, dan attempt KaigoLearn tetap tidak berubah. Attempt Nihonez tetap tidak disubmit; jumlah attempt tidak ditambah setelah temporary attempt yang telah dicatat. Paket N1 Juli 2021 tetap diparkir sebagai `NEEDS_SOURCE`.

## 14. Apply editorial normalization yang disetujui

Persetujuan editorial terbatas mengizinkan normalisasi tekstual tanpa klaim bahwa PDF visual resmi telah diverifikasi. Preflight mutasi pada 21 Juli 2026 memenuhi seluruh precondition:

- tepat dua row target ditemukan;
- package URL, level N1, section Listening, dan nomor soal cocok;
- status keduanya masih `fallback_answer_only`;
- teks lama masih persis sama;
- `options` dan `options_html` masih MATCH;
- `correct_answer` tetap A untuk 6105 dan D untuk 6115;
- audio mapping tidak berubah;
- tidak ada snapshot attempt untuk kedua target.

Skrip khusus dibuat di [scripts/fix-jlpt-n1-july-2021-editorial-option-typos.mjs](../fix-jlpt-n1-july-2021-editorial-option-typos.mjs). Skrip menggunakan transaksi, optimistic precondition, target allowlist tepat dua ID, validasi semantik `options/options_html`, dan tidak memiliki update untuk explanation, kunci, snapshot, jawaban, skor, atau attempt.

Perubahan yang diterapkan pada 21 Juli 2026 pukul 08:59 WIB:

| ID | Perubahan | Kunci | Provenance |
| --- | --- | --- | --- |
| 6105 | `随康保険証を取ってくる` -> `健康保険証を取ってくる` | A tetap | `editorial_normalization` |
| 6115 | `前半、速いペースで走ったことたま` -> `前半、速いペースで走ったこと` | D tetap | `editorial_normalization` |

Metadata provenance tidak memiliki kolom schema khusus dan tidak dibuat migration. Informasi dicatat pada laporan ini dan konstanta audit skrip: `official_visual_source_verified=false`, `audio_resource_verified=true`, `audio_segment_manually_verified=false`.

## 15. Verifikasi setelah apply

- Paket tepat 16 soal Listening N1 Juli 2021.
- 16/16 tetap `fallback_answer_only`; pembahasan belum dibuat.
- `options/options_html`: 16/16 MATCH; semantic mismatch: 0.
- 6105 menampilkan `健康保険証を取ってくる`, kunci A.
- 6115 menampilkan `前半、速いペースで走ったこと`, kunci D.
- Pilihan lain pada kedua target tidak berubah.
- Audio R2, ukuran, SHA-256, durasi Chromium, dan smoke playback tetap sesuai addendum resource di atas.
- Dry-run kedua setelah apply: `0 changes (already applied)`.
- ESLint skrip koreksi: lulus.
- Snapshot target tetap 0; tidak ada mutasi snapshot, jawaban, skor, atau attempt.
- Statistik global tetap `COMPLETE=47`, `FALLBACK=107`, `INVALID=0`, `NEEDS_SOURCE=0` pada audit database.

Audit global mengembalikan exit code nonzero karena anomaly historis yang sudah ada pada dataset, bukan karena target Juli 2021. Paket belum boleh dinyatakan `COMPLETE`: tahap berikutnya tetap memerlukan pembahasan 16 soal dengan transkrip yang didukung sumber/audio dan apply terpisah.
