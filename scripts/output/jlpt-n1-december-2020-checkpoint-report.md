# JLPT N1 Listening Batch 2 - Checkpoint Desember 2020

Tanggal audit: 20 Juli 2026

## Keputusan

**NO-GO. Paket Desember 2020 tidak di-apply dan Batch 2 berhenti pada checkpoint pertama.**

Satu record memiliki urutan opsi yang tidak konsisten dengan naskah sumber. Menulis pembahasan terstruktur tanpa memperbaiki record tersebut akan menampilkan jawaban benar yang secara semantik salah. Instruksi Batch 2 melarang perubahan `options` dan `correct_answer`, sehingga perbaikannya memerlukan persetujuan terpisah.

## Blocker

Record: `nihonez-n1-jlpt-n1-mock-test-december-2020-9001`

- Paket: N1 Desember 2020
- Mondai: 2
- Nomor: 7
- Kunci tersimpan: `C`
- Status: `fallback_answer_only`

Urutan opsi sumber:

1. 食料品を自宅まで届けること
2. 弁当を自宅まで届けること
3. 車で移動販売を行うこと
4. 店への移動手段を増やすこと

Urutan opsi database:

1. 食料品を自宅まで届けること
2. 車で移動販売を行うこと
3. 弁当を自宅まで届けること
4. 店への移動手段を増やすこと

Transkrip menyatakan bahwa langkah yang paling disukai adalah `商品を載せた車が定期的に住宅街を回る`, yaitu penjualan keliling dengan mobil. Tabel jawaban PDF memberi Mondai 2 nomor 7 jawaban `3`. Dengan urutan sumber, kunci `C` benar; urutan opsi database menukar opsi 2 dan 3 sehingga `C` saat ini menunjuk ke pengantaran bento.

Usulan koreksi, **belum dijalankan**: kembalikan urutan opsi database ke urutan sumber dengan menukar elemen `B` dan `C`, lalu pertahankan `correct_answer = C`. Snapshot attempt historis tidak boleh dimigrasi.

## Verifikasi sumber

Sumber yang diperiksa:

- PDF jawaban dan transkrip: `scripts/output/jlpt-n1-december-2020-source/answer-transcript.pdf`
- Salinan halaman transkrip Aixin: `scripts/output/jlpt-n1-december-2020-source/aixin-transcript.html`
- Salinan tiga audio Nihonez: `scripts/output/jlpt-n1-december-2020-source/mondai-{1,2,5}.mp3`
- Halaman soal independen JPNihon, yang menampilkan opsi nomor 2 sebagai pengantaran bento dan nomor 3 sebagai mobil penjualan keliling.

PDF dan Aixin memuat kalimat penentu yang sama. Audio source dan objek R2 juga terbukti identik byte-for-byte:

| Mondai | Ukuran | Durasi Chromium | SHA-256 | R2 identik |
| --- | ---: | ---: | --- | --- |
| 1 | 8.728.362 byte | 590,184 detik | `ec3b9c3c430a7b941fdfa7eb9e2ec6f37a2b432bbf646c9b000383053051fa31` | Ya |
| 2 | 10.114.770 byte | 850,785 detik | `2bd0f1763b93859608d223ea14a94fa9e7717c1e28a35fbf97d891e54f638316` | Ya |
| 5 | 4.979.154 byte | 347,203 detik | `da17d3694bcce8ddc1c73cffba172675cfbf6edec0045c589197c74facea3ad9` | Ya |

Ketiga file mencapai `readyState = 4`, berhasil menjalankan playback di Chromium, dan posisi putar maju. Mapping audio paket dengan objek R2 terbukti; blocker berada pada urutan opsi record.

## Cakupan paket

Enam belas target yang ditahan:

| Mondai | Nomor | ID |
| ---: | ---: | --- |
| 1 | 1 | `nihonez-n1-jlpt-n1-mock-test-december-2020-8989` |
| 1 | 2 | `nihonez-n1-jlpt-n1-mock-test-december-2020-8990` |
| 1 | 3 | `nihonez-n1-jlpt-n1-mock-test-december-2020-8991` |
| 1 | 4 | `nihonez-n1-jlpt-n1-mock-test-december-2020-8992` |
| 1 | 5 | `nihonez-n1-jlpt-n1-mock-test-december-2020-8993` |
| 1 | 6 | `nihonez-n1-jlpt-n1-mock-test-december-2020-8994` |
| 2 | 1 | `nihonez-n1-jlpt-n1-mock-test-december-2020-8995` |
| 2 | 2 | `nihonez-n1-jlpt-n1-mock-test-december-2020-8996` |
| 2 | 3 | `nihonez-n1-jlpt-n1-mock-test-december-2020-8997` |
| 2 | 4 | `nihonez-n1-jlpt-n1-mock-test-december-2020-8998` |
| 2 | 5 | `nihonez-n1-jlpt-n1-mock-test-december-2020-8999` |
| 2 | 6 | `nihonez-n1-jlpt-n1-mock-test-december-2020-9000` |
| 2 | 7 | `nihonez-n1-jlpt-n1-mock-test-december-2020-9001` |
| 5 | 1 | `nihonez-n1-jlpt-n1-mock-test-december-2020-9020` |
| 5 | 2 | `nihonez-n1-jlpt-n1-mock-test-december-2020-9021` |
| 5 | 3 | `nihonez-n1-jlpt-n1-mock-test-december-2020-9022` |

Tidak ada script apply Desember 2020 yang dibuat dan tidak ada perubahan database dijalankan. Seluruh 16 target tetap `FALLBACK`.

## Duplikasi

Record `9020` sebelumnya muncul dalam grup exact-explanation reuse bersama `3966` (Desember 2023) dan `6135` (Juli 2021). Isi yang sama adalah placeholder fallback generik, bukan bukti bahwa materi audio sama. File audio dan identitas paket tetap berbeda; tidak ada record yang digabung, dihapus, atau dipakai ulang.

## Integritas akhir checkpoint

- Listening total: 1.247
- `COMPLETE/manual_transcript`: 31
- `FALLBACK`: 123
- Paket Desember 2020: 0 COMPLETE, 16 FALLBACK
- Record baru bertanda `listening-structured-v1`: 0
- Mutasi pertanyaan, opsi, kunci, attempt, jawaban, skor, atau snapshot: 0
- Paket kedua dan seterusnya: belum diproses

Audit final pilot dibuat pukul `2026-07-20T07:23:45.663Z` dengan 252 snapshot listening dalam 14 attempt. Database saat checkpoint ini dimulai sudah memiliki satu attempt Desember 2024 tambahan (`8730927b-007a-4900-baf5-c9c34c17c9f8`), dimulai pukul `2026-07-20T09:49:54.717Z`, yang menambah 14 snapshot listening. Kondisi runtime saat ini adalah 266 snapshot listening dalam 15 attempt. Attempt tersebut tidak dibuat atau diubah oleh pekerjaan Batch 2 dan tidak dihapus karena merupakan data historis. Fingerprint seluruh snapshot, jawaban, dan attempt tetap identik antara awal dan akhir checkpoint ini.

Quality gate aplikasi dan UI tidak diulang karena checkpoint berhenti sebelum perubahan kode maupun data. Setelah koreksi opsi disetujui dan diverifikasi, paket Desember 2020 harus dimulai kembali dari pre-apply validation, bukan dilanjutkan dari keadaan parsial.
