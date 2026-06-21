# Domain Glossary

## Video Learning

**VideoPlaylist**
Kumpulan video yang dikelompokkan berdasarkan topik/seri oleh admin. Memiliki status `draft` atau `published`. Murid hanya bisa melihat playlist yang sudah `published`.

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

## Access Control

**`"video-learning"` menu key**
String yang ditambahkan ke `allowedMenus` user untuk memberikan akses ke fitur Video Learning. Konsisten dengan pola `"kaigofukushi-tryout"` yang sudah ada. Akses juga tunduk pada `accessExpirationDate`.
