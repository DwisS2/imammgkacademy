# Domain Glossary

## Video Learning

**VideoGroup**
Kategori tingkat atas yang mengelompokkan beberapa VideoPlaylist. Independen dari KokushiSubject. Memiliki `name`, `colorKey`, `iconPath`, `orderIndex`, dan `status (draft/published)`. Satu VideoPlaylist masuk ke tepat satu VideoGroup (many-to-one via nullable `groupId` FK).

**VideoPlaylist**
Kumpulan video yang dikelompokkan berdasarkan topik/seri oleh admin. Memiliki status `draft` atau `published`. Murid hanya bisa melihat playlist yang sudah `published`. Milik satu VideoGroup (kolom `groupId`, nullable di DB, required di admin UI).

**Video**
Konten video individual yang merupakan bagian dari satu VideoPlaylist. Merujuk ke video YouTube via URL. Bisa memiliki satu file PDF pendamping (attachment). Urutan dalam playlist ditentukan oleh `orderIndex`.

**VideoProgress**
Rekaman bahwa seorang murid telah menyelesaikan (menandai selesai) sebuah Video. Murid yang menandai sendiri, bukan otomatis dari YouTube.

**VideoNote**
Catatan pribadi yang ditulis murid pada sebuah Video. Tidak terlihat oleh murid lain maupun admin.

**VideoComment**
Pertanyaan atau komentar yang ditulis murid pada sebuah Video. Hanya admin yang bisa membalas. Murid lain tidak bisa reply ke sesama murid.

**VideoAttachment**
File PDF yang di-attach admin ke sebuah Video. Disimpan di Cloudflare R2. Murid hanya bisa membaca via embedded viewer di browser — URL R2 tidak diekspos dan tombol download tidak tersedia.

## 国試ナビ (Kokushi Navi)

**KokushiSubject**
Salah satu dari 13 bidang ujian 介護福祉士国家試験 (contoh: 認知症の理解, 生活支援技術). Setiap bidang memiliki satu atau lebih KokushiPdf. Diidentifikasi dengan slug string (contoh: `"ninchisho"`).

**KokushiPdf**
Dokumen PDF materi belajar yang merupakan bagian dari satu KokushiSubject. Disimpan di Cloudflare R2. Pengguna hanya bisa membaca via embedded viewer di browser — URL R2 tidak diekspos dan tombol download tidak tersedia.

**`"kokushi-navi"` menu key**
String yang ditambahkan ke `allowedMenus` user untuk memberikan akses ke fitur 国試ナビ. Independen dari menu key lain (`"video-learning"`, `"kaigofukushi-tryout"`).

## Teori JLPT

**TheoryItem**
Satu entri materi belajar JLPT — bisa berupa Kanji, Kosakata (javi), atau Tata Bahasa (grammar). Dikelompokkan berdasarkan level JLPT (N1–N5) dan unit. Data core disimpan sebagai kolom flat di DB; data nested (contoh kalimat, makna, detail kanji) disimpan sebagai JSONB. Sumber asli dari Migii API.

**TheoryType**
Enum tiga nilai: `"kanji"` | `"javi"` | `"grammar"`. Menentukan struktur detail JSONB sebuah TheoryItem.

**TheoryOverride**
Koreksi manual yang dibuat admin terhadap field-field tertentu sebuah TheoryItem. Tidak menggantikan data asli — disimpan terpisah dan di-merge saat serve ke client. Memungkinkan koreksi tanpa re-import.

**TheoryBookmark**
Tanda bahwa seorang user menyimpan sebuah TheoryItem untuk referensi. Satu user bisa bookmark banyak item; satu item bisa di-bookmark banyak user.

**TheoryUnitProgress**
Rekaman progress user per unit dalam satu level+type combo. Status `complete` dicapai via: (a) lulus unit-test, atau (b) user manual mark. Kedua cara bisa coexist — field `completedVia` menyimpan `"unit_test"` | `"manual"`.

**`"theory"` menu key**
String yang ditambahkan ke `allowedMenus` user untuk memberikan akses ke fitur Teori JLPT. Akses juga tunduk pada `accessExpirationDate`.

## Flashcard

**FlashcardGroup**
Kategori tingkat atas yang mengelompokkan beberapa FlashcardSet. Memiliki `name`, `colorKey`, `orderIndex`, dan `status (draft/published)`.

**FlashcardSet**
Kumpulan FlashcardCard yang dikelompokkan berdasarkan topik oleh admin. Milik satu FlashcardGroup. Memiliki `status (draft/published)`.

**FlashcardCard**
Satu kartu kosakata dalam sebuah FlashcardSet. Memiliki `term` (JP), `reading` (furigana), `definition` (ID), dan opsional `audioUrl`.

**FlashcardCardStatus**
Enum tiga nilai yang merepresentasikan kemajuan belajar user terhadap satu FlashcardCard: `belum_dipelajari` (belum pernah di-review) | `masih_dipelajari` (sudah di-review, belum dikuasai) | `dikuasai` (user sudah tandai "Tahu").
_Avoid_: learned, progress level, stage

**FlashcardCardProgress**
Rekaman status belajar seorang user terhadap satu FlashcardCard. Disimpan per user per kartu di DB. Status berubah saat user menekan tombol "Tahu" (→ `dikuasai`) atau "Masih Belajar" (→ `masih_dipelajari`) di study session. Kartu tanpa record dianggap `belum_dipelajari`.

**FlashcardCardBookmark**
Tanda bahwa seorang user menyimpan sebuah FlashcardCard untuk perhatian khusus. Disimpan per user per kartu di DB. Dapat digunakan sebagai filter sesi belajar ("Berbintang").
_Avoid_: favorite, starred

**StudyFilter**
Pilihan subset kartu yang digunakan sebelum memulai study session. Nilai: `semua` | `belum_dipelajari` | `masih_dipelajari` | `berbintang`. Filter `semua` mencakup semua kartu termasuk yang berstatus `dikuasai`.

**StudySession**
Sesi belajar interaktif (flip card) atas subset FlashcardCard yang ditentukan oleh StudyFilter. Setiap kali user menekan "Tahu" atau "Masih Belajar", FlashcardCardProgress langsung ditulis ke DB (fire-and-forget).

## Access Control

**`"video-learning"` menu key**
String yang ditambahkan ke `allowedMenus` user untuk memberikan akses ke fitur Video Learning. Konsisten dengan pola `"kaigofukushi-tryout"` yang sudah ada. Akses juga tunduk pada `accessExpirationDate`.
