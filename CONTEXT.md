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

## Ujian Simulasi JLPT

**JLPTMockExam**
Paket ujian simulasi JLPT tetap untuk satu level (N1–N5), berasal dari satu tes sumber. Semua paket yang tersedia ditampilkan per level dengan susunan soal published yang dipertahankan; berbeda dari latihan cepat yang memilih soal secara acak.

**JLPTMockExamAttempt**
Satu pengerjaan JLPTMockExam oleh seorang user dengan status `active`, `completed`, atau `abandoned`. Hanya satu attempt aktif per user dan paket; attempt selesai dapat dibuat tanpa batas. PracticeMode kedaluwarsa setelah 30 hari tanpa aktivitas, sedangkan timer ExamMode tetap berjalan saat ditutup dan status waktunya direkonsiliasi oleh server saat diakses.

Invariant satu attempt aktif dijamin oleh partial unique index `(userId, examId) WHERE status = 'active'`. Pembuatan attempt juga memakai transaction advisory lock agar dua request bersamaan mengembalikan attempt aktif yang sama.

**ExamMode**
Mode pengerjaan JLPTMockExam dengan batas waktu ketat per ExamSection. Saat waktu bagian habis, bagian dikunci dan attempt berpindah ke bagian berikutnya. Kunci jawaban dan pembahasan hanya tersedia setelah attempt diserahkan.

**ExamSection**
Bagian bertimer dalam JLPTMockExam dengan kode `vocabulary`, `grammar_reading`, `language_reading`, atau `listening`. Nama bagian sumber tetap disimpan untuk audit. Durasi memiliki default per level dan dapat diubah admin; attempt menyimpan snapshot durasi saat dimulai. Bagian dapat diserahkan lebih awal setelah konfirmasi soal kosong, lalu terkunci permanen.

**ExamSubsection**
Kelompok `もんだい` di dalam ExamSection yang mempertahankan nama dan urutan sumber. Navigasi ujian disusun sebagai bagian, subbagian, lalu nomor soal.

**ExamBreak**
Jeda maksimal lima menit antara dua ExamSection. User dapat melewatinya. ExamSection berikutnya dimulai saat user memilih mulai atau otomatis ketika jeda habis.

**SimulationScore**
Ringkasan hasil JLPTMockExam berupa jumlah benar, total soal, dan akurasi per bagian serta keseluruhan. Bukan skor resmi JLPT 0–180 dan tidak menentukan status lulus resmi.

**AttemptAnswer**
Jawaban user untuk satu soal dalam JLPTMockExamAttempt. Disimpan otomatis setiap kali pilihan berubah agar attempt aman dilanjutkan, tanpa mengungkap kunci jawaban sebelum attempt selesai.

**AttemptQuestionSnapshot**
Salinan soal, opsi, kunci, urutan, dan media yang melekat pada JLPTMockExamAttempt saat dimulai. Koreksi admin setelah attempt dibuat hanya berlaku untuk attempt baru sehingga pengerjaan aktif dan riwayat lama tetap konsisten.

**AttemptReview**
Tampilan permanen untuk JLPTMockExamAttempt yang selesai. Menyajikan hasil per bagian dan keseluruhan serta jawaban semua, salah, atau kosong; audio Listening dapat diputar ulang dan pembahasan ditampilkan jika tersedia.

**FocusViolation**
Catatan bahwa user meninggalkan tab atau jendela selama ExamMode. Timer tetap berjalan dan pelanggaran terlihat oleh admin, tetapi tidak otomatis menggagalkan attempt.

**JLPTMockExamQuestion**
Satu soal kaya-format dalam JLPTMockExam, mencakup HTML pertanyaan/opsi/passage, teks plain sebagai fallback, serta gambar atau audio bila ada. Soal `published` dapat muncul; soal `reviewed` ditahan. Ketiadaan pembahasan tidak menghalangi publikasi.

**JLPTMockExamQuestionOverride**
Koreksi admin terhadap JLPTMockExamQuestion yang disimpan terpisah dari data sumber dan di-merge saat digunakan. Re-import data sumber tidak menghapus koreksi admin.

**JLPTMockExamQuestionBookmark**
Tanda pribadi bahwa user menyimpan JLPTMockExamQuestion untuk ditinjau lagi. Tersedia dari PracticeMode dan AttemptReview, tetapi tidak ditampilkan saat ExamMode aktif.

**JLPTMockExamQuestionNote**
Catatan pribadi user pada JLPTMockExamQuestion. Tersedia dari PracticeMode dan AttemptReview, tidak terlihat oleh user lain, dan tidak ditampilkan saat ExamMode aktif.

**JLPTMockExamQuestionReport**
Laporan user tentang typo, kunci, opsi, media, atau masalah lain pada JLPTMockExamQuestion. Dibuat dari PracticeMode atau AttemptReview dan masuk antrean admin untuk ditindaklanjuti melalui override.

**PracticeMode**
Mode pengerjaan JLPTMockExam tanpa batas waktu ketat, navigasi bebas ke semua bagian, dan satu penyerahan akhir untuk seluruh paket. Kunci jawaban dan pembahasan hanya tersedia setelah attempt diserahkan.

**ListeningPlayback**
Aturan pemutaran audio pada bagian Listening. Media diperiksa sebelum timer bagian dimulai; kegagalan tidak menghabiskan waktu. Dalam ExamMode, audio diputar otomatis satu kali tanpa pause, seek, atau replay. Dalam PracticeMode, kontrol audio penuh dan replay tersedia.

Pada ExamMode, claim pemutaran disimpan sebagai `playedAudioQuestions` di attempt. Navigasi ulang, refresh, atau tab kedua tidak mereset hak putar. Tombol konfirmasi user memulai playback karena browser melarang autoplay audio tanpa interaksi.

Audio ExamMode memakai token one-use di `audioPlaybackClaims`. Claim menyiapkan token; route media memvalidasi ownership, attempt, section aktif, dan token, lalu mengonsumsi token secara atomik sebelum stream dikirim. URL audio tanpa konteks attempt atau token ditolak. PracticeMode dan AttemptReview tetap dapat replay.

**Latihan Cepat JLPT**
Latihan JLPT yang memilih subset soal secara acak berdasarkan level dan bagian. Berbeda dari JLPTMockExam yang memakai paket dan urutan soal tetap.

**`"practice-test"` menu key**
Hak akses untuk fitur latihan dan ujian JLPT, termasuk JLPTMockExam pada route baru. Dipertahankan saat UI latihan lama diganti agar akses user yang sudah ada tetap berlaku.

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
