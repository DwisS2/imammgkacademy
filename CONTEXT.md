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

## Access Control

**`"video-learning"` menu key**
String yang ditambahkan ke `allowedMenus` user untuk memberikan akses ke fitur Video Learning. Konsisten dengan pola `"kaigofukushi-tryout"` yang sudah ada. Akses juga tunduk pada `accessExpirationDate`.
