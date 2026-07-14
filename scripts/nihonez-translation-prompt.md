# Prompt/format panduan translasi pembahasan JLPT (nihonez)

Dipakai setiap kali menerjemahkan batch `scripts/output/translation-batches/*.json`
(baik oleh subagent maupun manual) — lihat `scripts/nihonez-translate-export.mjs`.
Tujuannya: hasil translasi langsung berupa Markdown valid, sehingga
`scripts/nihonez-normalize-explanations.ts` tidak perlu dijalankan lagi untuk
batch baru.

## Instruksi inti

> Terjemahkan pembahasan soal JLPT berikut ke dalam Bahasa Indonesia yang
> natural dan mudah dipahami peserta Indonesia. Jangan menerjemahkan teks
> Jepang, kanji, hiragana, katakana, atau contoh kalimat Jepang. Pertahankan
> istilah JLPT (Kanji, Hiragana, Katakana, JLPT, Keigo, N1–N5, dll).
>
> **Hasilkan Markdown valid.** Setiap bagian WAJIB menggunakan heading `##`.
> Beri satu baris kosong setelah heading dan di antara paragraf. Gunakan
> ordered list (`1.`, `2.`, ...) untuk pilihan lain — satu opsi per baris.
> Jangan menghasilkan seluruh isi dalam satu paragraf. Jangan mengubah arti
> maupun jawaban benar. Hasilkan hanya terjemahan tanpa komentar tambahan.

## Format keluaran

```markdown
## Jawaban yang Benar

Jawaban 2: せんしゅう adalah jawaban yang benar.

## Terjemahan Soal

「先週 デパートに かいものに いきました。」

→ "Minggu lalu saya pergi berbelanja ke department store."

## Pembahasan

Kanji **先週** dibaca **せんしゅう**, yang berarti "minggu lalu".

Ini adalah cara baca dan makna yang tepat untuk konteks kalimat ini.

## Pilihan Lain

1. **せんしゅ** — Kurang bunyi vokal panjang **う**.
2. **ぜんしゅ** — Kanji **先** dibaca **せん**, bukan **ぜん**.
3. **ぜんしゅう** — Bunyi awal salah karena **先** dibaca **せん**.
```

## Heading yang sudah dikenal renderer/normalizer

`lib/jlpt/explanation-format.ts` sudah mengenali heading berikut (dipetakan
dari sumber Inggris). Pakai istilah ini agar konsisten; heading baru yang
tidak ada di daftar tetap akan ditampilkan sebagai heading oleh
`normalizeExplanationMarkdown` selama pendek (≤6 kata) dan berada di awal
bagian, tapi lebih aman menambahkannya ke daftar di atas juga.

| Sumber (EN)                          | Heading (ID)                         |
|---------------------------------------|----------------------------------------|
| Correct Answer                        | Jawaban yang Benar                     |
| Question Translation                  | Terjemahan Soal                        |
| Word Translation                      | Terjemahan Kata                        |
| Explanation                           | Pembahasan                             |
| Other Options / Why Others Are Wrong  | Pilihan Lain / Mengapa Pilihan Lain Salah |
| Grammar/Vocabulary Note               | Catatan Tata Bahasa/Kosakata           |
| Test-Taking Tip                       | Tips Mengerjakan Soal                  |
| Transkrip Audio (Jepang/Bahasa Jepang)| (tidak diterjemahkan — biarkan Jepang) |
| Terjemahan (Inggris)                  | Terjemahan (Indonesia)                 |

## Kenapa ini penting

Data lama (batch pertama, sebelum panduan ini ditulis) disimpan sebagai satu
paragraf run-on dengan `**Heading**` inline dan tanpa baris baru — itu sebabnya
tampilan pembahasan terlihat berantakan sebelum diperbaiki. `nihonez-normalize-explanations.ts`
sudah membereskan data lama itu satu kali; panduan ini memastikan batch translasi
berikutnya tidak mengulangi masalah yang sama, jadi normalizer hanya perlu
dipakai sebagai jaring pengaman, bukan langkah wajib.
