# JLPT Scraper: nihonez.com → DB

## Ringkasan

Scrape seluruh soal JLPT N1–N5 dari nihonez.com (sudah ada izin tertulis), ekstrak semua detail soal, simpan ke file JSON untuk validasi manual, lalu sediakan import script ke tabel `nihonez_questions` yang baru di PostgreSQL.

---

## Keputusan yang Sudah Disepakati

| Aspek | Keputusan |
|---|---|
| Level | Semua: N1, N2, N3, N4, N5 |
| Izin | Ada izin tertulis dari nihonez.com |
| Storage | Tabel **baru**: `nihonez_questions` |
| Scraping tool | **Playwright** (sudah ada di project) |
| Autentikasi | Login via Playwright dengan credentials yang disediakan |
| Output | File JSON per level → validasi manual → import ke DB |
| Sync | One-time script (re-run manual kapan saja) |

---

## Open Questions

> [!IMPORTANT]
> Satu hal yang belum bisa dikonfirmasi sebelum browser subagent selesai inspect: **struktur HTML exact** dari halaman soal (apakah pakai quiz plugin WordPress, atau custom React, atau HTML statis). Script akan ditulis adaptif untuk menangani ini.

---

## Proposed Changes

### 1. Schema — Tabel Baru

#### [NEW] `db/schema/nihonez_questions.ts`

Kolom:
```
id                text PK         -- e.g. "nihonez-n5-test1-q01"
testName          text NOT NULL   -- e.g. "JLPT N5 Practice Test #1"
testUrl           text NOT NULL   -- URL sumber halaman test
level             text NOT NULL   -- "N1" | "N2" | "N3" | "N4" | "N5"
sectionName       text NOT NULL   -- e.g. "Vocabulary" | "Grammar" | "Reading"
questionNumber    integer         -- nomor soal dalam test asli
questionText      text NOT NULL   -- teks soal lengkap
options           jsonb           -- string[] 4 pilihan
correctAnswer     text NOT NULL   -- "A" | "B" | "C" | "D"
explanation       text            -- pembahasan jawaban
imageUrls         jsonb           -- string[] URL gambar jika ada
audioUrl          text            -- URL audio jika ada
status            text default 'imported'
scrapedAt         timestamp       -- kapan soal ini di-scrape
createdAt         timestamp defaultNow
```

---

### 2. Scraper Script

#### [NEW] `scripts/scrape-nihonez-jlpt.mjs`

**Alur kerja:**

```
1. LOGIN
   └─ Buka nihonez.com/wp-login.php atau login form
   └─ Isi credentials, submit, simpan session

2. DISCOVER TEST PAGES (per level)
   └─ Buka /jlpt-test/?level=N5 (atau pakai category filter)
   └─ Paginate melalui semua halaman listing
   └─ Kumpulkan semua URL test posts per level

3. SCRAPE SETIAP TEST PAGE
   └─ Buka URL test
   └─ Tunggu konten soal ter-render (JS)
   └─ Ekstrak semua pertanyaan:
       - Nomor soal
       - Teks soal
       - 4 pilihan (A/B/C/D)
       - Jawaban benar
       - Penjelasan/pembahasan
       - Nama seksi (Vocabulary, Grammar, dll)
       - Gambar/audio jika ada
   └─ Rate-limit: delay 1-2 detik per request

4. OUTPUT
   └─ Simpan ke: scripts/output/nihonez-n5.json
                  scripts/output/nihonez-n4.json
                  ... dst per level
   └─ Summary report: total soal, error, missing fields
```

---

### 3. Import Script (setelah validasi manual)

#### [NEW] `scripts/import-nihonez-to-db.mjs`

- Baca file JSON yang sudah divalidasi
- Insert ke tabel `nihonez_questions`
- Skip duplikat (upsert by id)
- Log summary

---

### 4. DB Migration

#### [NEW] `drizzle/migrations/XXXX_create_nihonez_questions.sql`

Migration Drizzle akan di-generate otomatis via `drizzle-kit generate`.

---

## Verification Plan

### Automated
```bash
# Generate migration
npx drizzle-kit generate

# Run scraper (output ke JSON)
node scripts/scrape-nihonez-jlpt.mjs

# Validasi output (cek kelengkapan)
node scripts/validate-nihonez-output.mjs
```

### Manual Verification
1. Buka file `scripts/output/nihonez-n5.json` dan cek 5-10 soal secara acak
2. Bandingkan dengan soal yang tampil di browser nihonez.com
3. Pastikan `correctAnswer` dan `explanation` match
4. Setelah validasi: jalankan import script

---

## Urutan Eksekusi

```
[x] 1. Buat schema nihonez_questions.ts
[x] 2. Run drizzle-kit generate untuk migration SQL
[x] 3. Tulis script scrape-nihonez-jlpt.mjs dengan Playwright
[x] 4. Test run untuk 1 level (N5) dulu
[x] 5. Full run semua N1-N5
[x] 6. Tulis validation script
[x] 7. Tulis import script (nihonez → DB)
[x] 8. Update db/schema/index.ts untuk export tabel baru
```
