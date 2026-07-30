import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Jul 2025 — listening-structured-v1
//  30 questions (5 problem types, full test)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-july-2025/";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const rows = await sql`
  SELECT id, question_number, order_index, correct_answer, options, explanation
  FROM nihonez_questions
  WHERE test_url = ${PACKAGE_URL}
    AND level = 'N2' AND section_name = 'Listening'
  ORDER BY order_index
`;
console.log(`Found ${rows.length} questions for Jul 2025 N2`);

// ─── Overrides keyed by order_index ───
const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 1 — 課題理解 (orders 368–372)
  //  Standard listening comprehension, 5 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 368) answer B — Library, register book data ──
  368: {
    questionTranslation: "Di perpustakaan, staf pria dan staf wanita sedang berbicara. Apa yang akan dilakukan staf wanita pertama kali setelah ini?",
    optionTranslations: [
      "Memasang sampul pada buku-buku baru",
      "Mendaftarkan data buku baru ke komputer",
      "Memeriksa halaman yang hilang dari buku baru",
      "Memilih buku yang akan digunakan untuk acara anak-anak",
    ],
    rationale: "Staf pria memberitahu Nakamura bahwa buku untuk sudut bacaan baru sudah tiba. Kato sedang memeriksa apakah ada halaman yang hilang (opsi C sedang dilakukan oleh Kato). Setelah Kato selesai, Nakamura diminta mendaftarkan data buku ke komputer. Staf pria sendiri akan memasang sampul buku (opsi A dilakukan oleh staf pria) dan menatanya di sudut pada Sabtu pagi. Pemilihan buku untuk acara anak-anak (opsi D) adalah tugas untuk minggu depan, harus selesai sebelum rapat Jumat depan. Jadi yang dilakukan staf wanita pertama kali adalah mendaftarkan data buku ke komputer. Jawaban B benar.",
    points: [
      "カバーをつける (kabā o tsukeru): memasang sampul",
      "データを登録する (dēta o tōroku suru): mendaftarkan data",
      "抜きページ (nuki pēji): halaman yang hilang",
      "ピックアップする (pikku appu suru): memilih/memilah",
      "貸出中 (kashidashchū): sedang dipinjam",
    ],
  },

  // ── Q2 (order 369) answer C — Science museum, print lecture materials ──
  369: {
    questionTranslation: "Di museum sains, staf pria dan staf wanita sedang berbicara tentang ceramah. Apa yang akan dilakukan staf wanita setelah ini?",
    optionTranslations: [
      "Mengirim rangkuman pertanyaan kepada dosen/pembicara",
      "Memperbarui halaman situs web",
      "Mencetak materi yang akan dibagikan pada hari-H",
      "Mengubah ruangan untuk ceramah",
    ],
    rationale: "Untuk ceramah minggu depan, ruangan harus diganti karena acara lain. Staf pria akan menangani pengiriman pertanyaan dari peserta ke pembicara (opsi A dilakukan staf pria). Pencetakan materi sudah ditunda oleh staf wanita — ia akan segera memulainya. Yamashita sudah setuju memperbarui situs web (opsi B dilakukan Yamashita). Pengubahan ruangan sudah selesai. Jadi yang dilakukan staf wanita adalah mencetak materi hari-H. Jawaban C benar.",
    points: [
      "講演会 (kōenkai): ceramah/kuliah umum",
      "資料を配る (shiryō o kubaru): membagikan materi",
      "印刷する (insatsu suru): mencetak",
      "ホームページ (hōmupēji): situs web",
      "申し込み者 (mōshikomisha): pendaftar/peserta",
    ],
  },

  // ── Q3 (order 370) answer C — Stationery company, assign roles first ──
  370: {
    questionTranslation: "Di perusahaan alat tulis, kepala seksi dan seorang pria sedang berbicara. Apa yang akan dilakukan pria pertama kali setelah ini?",
    optionTranslations: [
      "Memeriksa jadwal materi rapat",
      "Menambah anggota pengembangan produk baru",
      "Membagi peran dan tanggung jawab tim",
      "Melakukan survei pasar gunting anak-anak",
    ],
    rationale: "Kepala seksi memberitahu Ito bahwa ia akan memimpin tim pengembangan produk baru (gunting anak-anak). Anggota sudah dipilih — perempuan1 orang, laki-laki3 orang. Ito sudah mencoba menghubungi tapi peran/tanggung jawab belum dibagi — ia akan segera membaginya. Riset pasar dari3 perusahaan lain dijadwalkan bulan depan — Ito yang akan menangani. Jadwal anggota dari R&D perlu dikonfirmasi. Yang dilakukan pertama kali: membagi peran dan tanggung jawab. Jawaban C benar.",
    points: [
      "役割分担 (yakuwari buntan): pembagian peran",
      "新商品開発 (shin shōhin kaihatsu): pengembangan produk baru",
      "市場調査 (shijō chōsa): survei pasar",
      "研究開発 (kenkyū kaihatsu): riset dan pengembangan",
      "スケジュールを確認する (sukejūru o kakunin suru): memeriksa jadwal",
    ],
  },

  // ── Q4 (order 371) answer C — Baseball field, wear work gloves first ──
  371: {
    questionTranslation: "Di lapangan baseball, pegawai pemerintah kota sedang berbicara kepada pekerja paruh waktu. Apa yang akan dilakukan pekerja paruh waktu pertama kali setelah ini?",
    optionTranslations: [
      "Mengumpulkan kuesioner dari peserta",
      "Mulai membereskan tenda",
      "Memakai sarung tangan kerja",
      "Mengangkut meja resepsionis",
    ],
    rationale: "Pegawai kota mengucapkan terima kasih atas kerja keras membersihkan setelah event baseball kemarin. Hujan membuat lapangan licin dan sarung tangan basah. Ia meminta semua orang terlebih dahulu memakai sarung tangan kerja baru yang sudah disediakan. Setelah itu: angkut meja dari resepsionis ke tempat parkir, kumpulkan kuesioner peserta, lalu bereskan tenda. Yang dilakukan pertama kali: memakai sarung tangan kerja. Jawaban C benar.",
    points: [
      "手袋を着用する (tebukuro o chakuyō suru): memakai sarung tangan",
      "アンケート (ankēto): kuesioner/survei",
      "片付け始める (katazuke hajimeru): mulai membereskan",
      "机を運ぶ (tsukue o hakobu): mengangkut meja",
      "滑りやすい (suberiyasui): licin/mudah tergelincir",
    ],
  },

  // ── Q5 (order 372) answer B — Art club, adjust lighting ──
  372: {
    questionTranslation: "Di universitas, ketua klub seni pria dan mahasiswi sedang berbicara. Apa yang akan dilakukan mahasiswi pertama kali setelah ini?",
    optionTranslations: [
      "Mengubah tata letak lukisan",
      "Menyesuaikan pencahayaan",
      "Mendekorasi dengan bunga",
      "Memeriksa ukuran ruang kelas",
    ],
    rationale: "Pameran klub seni besok. Ketua berterima kasih karena mahasiswi datang membantu sendirian (anggota lain sibuk). Rencana: lukisan sudah ditata, tapi pencahayaan masih kurang terang — mahasiswi diminta menyesuaikannya. Bunga akan dibawa oleh ketua nanti. Mengubah tata letak lukisan akan dilakukan paling akhir jika diperlukan. Ukuran ruang kelas sudah diperiksa kemarin. Yang dilakukan pertama: menyesuaikan pencahayaan. Jawaban B benar.",
    points: [
      "展示会 (tenjikai): pameran",
      "照明を調整する (shōmei o chōsei suru): menyesuaikan pencahayaan",
      "飾る (kazaru): mendekorasi/menghias",
      "配置 (haichi): tata letak/penempatan",
      "助かる (tasukaru): sangat terbantu",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 2 — ポイント理解 (orders 373–378)
  //  Point-focused listening, 6 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 373) answer D — Plant specialist publisher ──
  373: {
    questionTranslation: "Di universitas, mahasiswi dan mahasiswa pria sedang berbicara. Apa yang dikatakan mahasiswi ingin ia lakukan setelah lulus?",
    optionTranslations: [
      "Bekerja di perusahaan makanan",
      "Melanjutkan penelitian tumbuhan di pascasarjana",
      "Menjadi penulis buku panduan tumbuhan",
      "Bekerja di penerbit khusus tumbuhan",
    ],
    rationale: "Murakami mengenakan seragam perusahaan makanan (magang). Mahasiswi mengira ia akan bekerja di sana, tapi Murakami justru bertanya tentang rencananya. Mahasiswi mengambil jurusan biologi tumbuhan, bukan perusahaan makanan (A). Ia tidak berencana lanjut pascasarjana (B) atau menjadi penulis buku panduan (C). Ia ingin bekerja di penerbit yang berspesialisasi dalam buku-buku tentang tumbuhan, karena ia suka membaca dan menyukai tumbuhan. Jawaban D benar.",
    points: [
      "植物 (shokubutsu): tumbuhan",
      "出版社 (shuppansha): penerbit",
      "専門 (senmon): spesialis/khusus",
      "就職する (shūshoku suru): mendapat pekerjaan",
      "大学院 (daigakuin): pascasarjana",
    ],
  },

  // ── Q2 (order 374) answer A — Walking exercise, long time ──
  374: {
    questionTranslation: "Di klinik, dokter dan pasien pria sedang berbicara tentang olahraga jalan kaki. Menurut pria, apa yang sulit tentang jalan kaki?",
    optionTranslations: [
      "Harus berjalan dalam waktu yang lama",
      "Harus minum obat",
      "Harus mengendarai sepeda",
      "Harus menggunakan tongkat",
    ],
    rationale: "Dokter merekomendasikan jalan kaki sebagai olahraga. Pria setuju jalan kaki bagus untuk kesehatan, tapi mengeluhkan bahwa berjalan dalam waktu yang lama cukup berat/sulit. Ia pernah mencoba bersepeda tapi lututnya sakit, dan tongkat terasa merepotkan. Minum obat bukan bagian dari olahraga jalan kaki. Kesulitan utama menurut pria: harus berjalan dalam waktu lama. Jawaban A benar.",
    points: [
      "散歩 (sanpo): jalan kaki/berjalan-jalan",
      "長時間 (nagai jikan): waktu yang lama",
      "薬 (kusuri): obat",
      "杖 (tsue): tongkat",
      "健康 (kenkō): kesehatan",
    ],
  },

  // ── Q3 (order 375) answer C — Farming class, unexpected classmate ──
  375: {
    questionTranslation: "Di sebuah acara, seorang wanita dan pria sedang berbicara tentang kelas bertani di masa SMA. Menurut mereka, apa yang paling berkesan dari kelas tersebut?",
    optionTranslations: [
      "Belajar cara membedakan sayuran yang lezat",
      "Merasakan kekayaan alam secara langsung",
      "Mengetahui sisi tak terduga dari teman sekelas",
      "Mengalami keseruan pertanian",
    ],
    rationale: "Mereka berbicara tentang kelas bertani saat SMA. Pria mengatakan menanam sayuran sendiri lalu memakannya — menyenangkan. Wanita mengatakan yang paling berkesan: teman sekelas yang biasanya pendiam ternyata bisa membedakan jenis sayuran hanya dari rasanya — itu mengejutkan. Mereka sepakat bahwa mengetahui sisi tak terduga dari teman sekelas adalah hal yang paling berkesan. Jawaban C benar.",
    points: [
      "農業 (nōgyō): pertanian",
      "野菜 (yasai): sayuran",
      "見分け方 (miwakekata): cara membedakan",
      "意外な一面 (igai na ichimen): sisi tak terduga",
      "体験 (taiken): pengalaman",
    ],
  },

  // ── Q4 (order 376) answer A — Park volunteer, wanted to grow flowers ──
  376: {
    questionTranslation: "Seorang wanita dan pria sedang berbicara. Mengapa pria mulai menjadi relawan di taman?",
    optionTranslations: [
      "Karena ingin mencoba menanam bunga",
      "Karena diajak teman",
      "Karena ingin memperindah taman di lingkungan",
      "Karena ingin berbicara dengan orang dari berbagai generasi",
    ],
    rationale: "Pria (Yamada) sudah3 bulan menjadi relawan taman — menanam bunga, mencabut rumput, membersihkan. Ia tinggal di apartemen dan tidak punya kebun, tetapi selalu ingin mencoba menanam bunga (A). Ia bilang ke teman dan teman memperkenalkannya ke kegiatan ini. Bukan karena diajak teman semata (B) — keinginan menanam bunga yang utama. Berbicara dengan berbagai generasi (D) dan memperindah kota (C) adalah manfaat sampingan. Jawaban A benar.",
    points: [
      "ボランティア (borantia): relawan",
      "花を育てる (hana o sodateru): menanam/membesarkan bunga",
      "草むしり (kusa mushiri): mencabut rumput",
      "アパート (apāto): apartemen",
      "庭がない (niwa ga nai): tidak punya kebun",
    ],
  },

  // ── Q5 (order 377) answer B — Bento, reduce rice amount ──
  377: {
    questionTranslation: "Di departemen pengembangan toko bento, seorang wanita dan pria sedang berbicara. Bagaimana mereka memutuskan untuk mengubah bento percobaan sebelum dijual?",
    optionTranslations: [
      "Membuat bumbu/rasa lebih kuat",
      "Mengurangi jumlah nasi",
      "Menambah jumlah nasi",
      "Menambah jenis lauk pauk",
    ],
    rationale: "Bento percobaan untuk pekerja kantoran paruh baya. Wanita mencicipi: rasa secara keseluruhan ringan, tapi target pasarnya peduli asupan garam untuk kesehatan, jadi tingkat keasinan sudah pas. Pria bertanya soal jumlah nasi — ia membuat lebih banyak berpikir lebih baik. Wanita menyarankan mengurangi sedikit untuk kesehatan → pria setuju. Jumlah salad sudah pas. Jenis lauk bisa ditambah tapi mempertimbangkan harga, tetap seperti sekarang. Perubahan: mengurangi jumlah nasi. Jawaban B benar.",
    points: [
      "味付け (ajitsuke): pembumbuan/rasa",
      "塩分 (enbun): asupan garam",
      "お弁当 (obentō): bento",
      "試作品 (shisakuhin): produk percobaan",
      "量を減らす (ryō o herasu): mengurangi jumlah",
    ],
  },

  // ── Q6 (order 378) answer D — Cat, tail shape ──
  378: {
    questionTranslation: "Di radio, seorang wanita sedang bercerita tentang kucing peliharaannya. Apa alasan nomor satu ia memilih kucing ini di acara adopsi?",
    optionTranslations: [
      "Karena kucing itu berkepribadian santai/tenang",
      "Karena wajah kucing itu unik dan lucu",
      "Karena kucing itu tenang berbeda dari kucing lain",
      "Karena bentuk ekor kucing itu (ujung bengkok seperti tanda tanya)",
    ],
    rationale: "Di acara pencarian pemilik kucing, kucing lain aktif melompat-lompat, tapi kucing ini tidur sepanjang waktu atau menguah — wanita mengira \"kucing yang santai\" (A — ini kesan awal, bukan alasan utama). Yang membuatnya benar-benar terpikat adalah bentuk ekornya — ujungnya bengkok seperti tanda tanya (D). Nama \"Hatena\" (tanda tanya) terlintas dan ia langsung memutuskan. Wajah dengan bulu hitam di sekitar hidung membuatnya terlihat unik/lucu (B — ini bonus). Alasan utama: bentuk ekor. Jawaban D benar.",
    points: [
      "マイペース (mai pēsu): santai/berjalan sendiri",
      "尻尾 (shippo): ekor",
      "曲がっている (magatte iru): bengkok/tertekuk",
      "不思議 (fushigi): aneh/misterius",
      "引き取る (hikitoru): mengadopsi/menerima",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 3 — 概要理解 (orders 379–383)
  //  Main idea comprehension, 5 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 379) answer D — Solo travel merits ──
  379: {
    questionTranslation: "Di radio, seorang wanita sedang berbicara. Apa yang sedang dibicarakan wanita?",
    optionTranslations: [
      "Kesepian bepergian sendirian",
      "Kesamaan antara perjalanan solo dan rombongan",
      "Hal yang perlu diperhatikan saat bepergian sendirian",
      "Kelebihan/memanfaat perjalanan solo",
    ],
    rationale: "Wanita menjelaskan hobi travelling-nya. Dibandingkan perjalanan berkelompok dengan keluarga/teman, ia merasa saat solo travelling ia bisa merasakan setiap pengalaman di tujuan secara lebih mendalam. Orang bilang \"tidak kesepian tanpa teman makan/bicara?\", tapi saat ia berjalan sendiri dan menikmati pemandangan indah dengan tenang, ia merasa damai. Topik: kelebihan perjalanan solo. Jawaban D benar.",
    points: [
      "一人旅 (hitoritabi): perjalanan solo",
      "深く味わう (fuku ajikau): merasakan secara mendalam",
      "穏やかに (odayaka ni): dengan tenang",
      "自分ペース (jibun pēsu): sesuai ritme sendiri",
      "のんびり (nonbiri): santai/tenang",
    ],
  },

  // ── Q2 (order 380) answer C — Wooden furniture appeal ──
  380: {
    questionTranslation: "Di sebuah ceramah, seorang pengrajin furnitur sedang berbicara. Apa yang sedang dibicarakan pengrajin furnitur?",
    optionTranslations: [
      "Cara memilih furnitur yang tidak mudah tergores",
      "Alasan kayu berubah warna",
      "Daya tarik furnitur kayu",
      "Cara menggunakan furnitur dalam waktu lama",
    ],
    rationale: "Pengrajin menjelaskan pesona furnitur kayu: seiring waktu, serat kayu menjadi lebih indah dan warnanya berubah. Goresan saat digunakan bisa dianggap sebagai sejarah penghuni rumah — bahkan bisa membuat kita semakin menyayanginya. Ia mengajak pendengar memilih furnitur sambil membayangkan seperti apa furnitur itu10-20 tahun ke depan. Topik: daya tarik furnitur kayu. Jawaban C benar.",
    points: [
      "木製家具 (mokusei kagu): furnitur kayu",
      "木目 (mokume): serat kayu",
      "傷 (kizu): goresan/luka",
      "年月とともに (toshitsuki to tomo ni): seiring waktu",
      "愛着が湧く (aichaku ga waku): tumbuh rasa sayang",
    ],
  },

  // ── Q3 (order 381) answer A — Candy shop, joy of running shop ──
  381: {
    questionTranslation: "Di TV, reporter pria sedang mewawancarai pemilik toko permen. Apa yang sedang dibicarakan pemilik toko?",
    optionTranslations: [
      "Kegembiraan menjalankan toko",
      "Permen yang populer di kalangan anak-anak",
      "Perbedaan permen dulu dan sekarang",
      "Ide untuk menjaga toko tetap bertahan lama",
    ],
    rationale: "Hashimoto, pemilik toko permen selama50 tahun di Nishiyama Town. Anak-anak membawa uang saku dan berlari menghampiri dengan senyum — justru Hashimoto yang merasa bersemangat dan bersyukur. Mantan anak-anak yang dulu datang sekarang mengunjungi untuk melaporkan sudah bekerja, atau datang bersama bayi mereka — itu membuatnya sangat senang. Topik: kegembiraan/kebahagiaan menjalankan toko. Jawaban A benar.",
    points: [
      "駄菓子屋 (dagashiya): toko permen tradisional",
      "お小遣い (okozukai): uang saku",
      "元気がもらえる (genki ga moraeru): mendapat semangat",
      "長年 (naganen): bertahun-tahun/lama",
      "嬉しい (ureshii): senang/bahagia",
    ],
  },

  // ── Q4 (order 382) answer A — Sleep conditions ──
  382: {
    questionTranslation: "Di kuliah masyarakat, seorang ahli sedang berbicara. Apa yang sedang dibicarakan ahli tersebut?",
    optionTranslations: [
      "Kondisi untuk mendapatkan tidur yang berkualitas",
      "Jam tidur yang ideal",
      "Suhu kamar yang tepat untuk tidur",
      "Tips menjaga kesehatan melalui tidur",
    ],
    rationale: "Ahli menjelaskan: merasa mengantuk di siang hari meskipun sudah tidur lama? Bukan berarti semakin lama tidur semakin baik. Yang penting adalah merasa sudah beristirahat cukup melalui tidur. Untuk itu, kondisi kamar tidur penting: tenang, gelap, suhu dan kelembapan nyaman, piyama sesuai untuk termoregulasi. Topik: kondisi untuk mendapatkan tidur yang baik/berkualitas. Jawaban A benar.",
    points: [
      "快適な睡眠 (kaiteki na suimin): tidur yang nyaman",
      "寝室 (shinshitsu): kamar tidur",
      "温度・湿度 (ondo/shitsudo): suhu dan kelembapan",
      "寝具 (shingu): perlengkapan tidur",
      "十分な休息 (jūbun na kyūsoku): istirahat yang cukup",
    ],
  },

  // ── Q5 (order 383) answer D — Rice field robots (image options) ──
  383: {
    questionTranslation: "Di TV, seorang penyiar sedang berbicara. Apa yang sedang dibicarakan penyiar?",
    optionTranslations: [
      "Pilihan 1: Masalah teknik pencabutan gulma",
      "Pilihan 2: Rasa beras yang ditanam tanpa pestisida",
      "Pilihan 3: Kesulitan membuat robot pertanian",
      "Pilihan 4: Pemanfaatan robot dalam budidaya padi",
    ],
    rationale: "Penyiar melaporkan dari sawah di Kota Yamakawa. Petani muda menanam padi tanpa pestisida. Tanpa pestisida, gulma tumbuh dan mengambil nutrisi sehingga hasil panen berkurang. Solusinya: robot kecil yang mengapung di air sawah. Robot bergerak otomatis, mengaduk air dan tanah — air menjadi keruh sehingga menghalangi cahaya dan gulma sulit tumbuh. Membersihkan gulma secara manual sangat berat, tetapi dengan teknologi robot baru ini, pekerjaan tersebut bisa dikurangi. Topik: pemanfaatan robot dalam budidaya padi. Jawaban D benar.",
    points: [
      "無農薬 (mu nōyō): tanpa pestisida",
      "雑草 (zassō): gulma/rumput liar",
      "養分 (yōbun): nutrisi",
      "水田 (suida): sawah",
      "自動的に (jidōteki ni): secara otomatis",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 4 — 即時応答 (orders 384–394)
  //  Quick response, 11 questions, 3 image options each
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 384) answer B — Couldn't eat porridge ──
  384: {
    questionTranslation: "Kemarin perut saya sakit dan bahkan bubur pun tidak bisa saya makan.",
    optionTranslations: [
      "Pilihan 1: Setidaknya bubur bisa dimakan — itu bagus.",
      "Pilihan 2: Tidak bisa makan apa-apa?",
      "Pilihan 3: Bahkan saat tidak enak badan, bubur bisa dimakan, lho.",
    ],
    rationale: "Pembicara mengatakan bahkan bubur pun tidak bisa dimakan. Respon yang tepat adalah menunjukkan simpati/prihatin: \"Tidak bisa makan apa-apa?\" (opsi2). Opsi1 dan3 justru mengatakan bubur bisa dimakan, yang bertentangan dengan pernyataan pembicara. Jawaban B benar.",
    points: [
      "お粥 (okayu): bubur nasi",
      "お腹が痛い (onaka ga itai): perut sakit",
      "何も食べられない (nani mo taberarenai): tidak bisa makan apa-apa",
    ],
  },

  // ── Q2 (order 385) answer C — Rainy trip wonderful ──
  385: {
    questionTranslation: "Perjalanan minggu lalu — hujan ya, tapi justru indah ya, dengan caranya sendiri.",
    optionTranslations: [
      "Pilihan 1: Jadi tidak bisa menikmati karena hujan?",
      "Pilihan 2: Akan lebih bagus kalau cerah.",
      "Pilihan 3: Pemandangan saat hujan juga indah ya.",
    ],
    rationale: "Pembicara mengatakan perjalanan hujan tapi \"indah dengan caranya sendiri\" (justru bagus). Respon yang sesuai adalah menyetujui: \"Pemandangan hujan juga indah ya\" (opsi3). Opsi1 dan2 berpandangan negatif terhadap hujan, bertentangan dengan nada positif pembicara. Jawaban C benar.",
    points: [
      "ちょっと (chotto): agak/sedikit",
      "雨の日 (ame no hi): hari hujan",
      "景色 (keshiki): pemandangan",
    ],
  },

  // ── Q3 (order 386) answer A — President calling ──
  386: {
    questionTranslation: "Watanabe, presiden direktur sedang memanggilmu.",
    optionTranslations: [
      "Pilihan 1: Presiden direktur? Saya segera ke sana.",
      "Pilihan 2: Jadi saya harus menelepon presiden direktur?",
      "Pilihan 3: Presiden direktur datang ke ruangan ini?",
    ],
    rationale: "\"Presiden direktur sedang memanggilmu\" (呼び出す) berarti dipanggil untuk menemui. Respon tepat: \"Saya segera ke sana\" (opsi1). Opsi2 salah menafsirkan sebagai menelepon. Opsi3 salah menafsirkan sebagai presiden yang datang. Jawaban A benar.",
    points: [
      "社長 (shachō): presiden direktur",
      "呼んでいる (yonde iru): memanggil",
      "すぐ行きます (sugu ikimasu): saya segera ke sana",
    ],
  },

  // ── Q4 (order 387) answer A — Can't finish meal ──
  387: {
    questionTranslation: "Lihatlah porsi makan ini. Porsi sebanyak ini saya tidak bisa habiskan.",
    optionTranslations: [
      "Pilihan 1: Mau saya makan sedikit untukmu?",
      "Pilihan 2: Pesan sesuatu yang lain juga?",
      "Pilihan 3: Porsinya pas.",
    ],
    rationale: "Pembicara mengatakan tidak bisa menghabiskan makanan. Respon yang sesuai: menawarkan bantuan — \"Mau saya makan sedikit untukmu?\" (opsi1). Opsi2 malah menambah pesanan. Opsi3 bertentangan (mengatakan pas padahal kebanyakan). Jawaban A benar.",
    points: [
      "定食 (teishoku): makanan set/paket",
      "この量 (kono ryō): jumlah/porsi ini",
      "食べられない (taberarenai): tidak bisa makan",
    ],
  },

  // ── Q5 (order 388) answer B — Consult parents ──
  388: {
    questionTranslation: "Ono, setelah berkonsultasi dengan orang tua, silakan putuskan sekolah mana yang akan didaftari.",
    optionTranslations: [
      "Pilihan 1: Jadi boleh kalau saya putuskan sendiri?",
      "Pilihan 2: Saya akan berbicara dengan orang tua dengan baik.",
      "Pilihan 3: Berarti tidak masalah walau tidak konsultasi dengan orang tua?",
    ],
    rationale: "Diminta berkonsultasi dengan orang tua lalu memutuskan. Respon sesuai: menyanggupi untuk berbicara dengan orang tua (opsi2). Opsi1 dan3 justru bertentangan dengan instruksi — seolah ingin memutuskan sendiri tanpa konsultasi. Jawaban B benar.",
    points: [
      "相談する (sōdan suru): berkonsultasi",
      "親 (oya): orang tua",
      "決める (kimeru): memutuskan",
      "受験 (juken): ujian masuk/pendaftaran",
    ],
  },

  // ── Q6 (order 389) answer B — Scholarship deadline ──
  389: {
    questionTranslation: "Untuk pendaftaran beasiswa, kalau tidak segera menyiapkan, batas waktunya segera tiba.",
    optionTranslations: [
      "Pilihan 1: Lega masih ada waktu.",
      "Pilihan 2: Ah, terima kasih. Saya harus bergegas.",
      "Pilihan 3: Jadi pelan-pelan menyiapkan juga tidak apa-apa.",
    ],
    rationale: "Pembicara mengingatkan bahwa batas waktu beasiswa segera tiba. Respon sesuai: menyadari urgensi dan berterima kasih — \"Saya harus bergegas\" (opsi2). Opsi1 \"masih ada waktu\" bertentangan. Opsi3 \"pelan-pelan\" juga bertentangan. Jawaban B benar.",
    points: [
      "奨学金 (shōgakkin): beasiswa",
      "締め切り (shimekiri): batas waktu",
      "急ぐ (isogu): bergegas",
      "準備する (junbi suru): menyiapkan",
    ],
  },

  // ── Q7 (order 390) answer C — Earphones popular ──
  390: {
    questionTranslation: "Earphone yang baru dirilis begitu populer sampai tidak ada toko yang tersisa.",
    optionTranslations: [
      "Pilihan 1: Jadi tidak ada hubungannya dengan popularitas.",
      "Pilihan 2: Padahal tidak populer, ya.",
      "Pilihan 3: Itu karena sangat populer sekali.",
    ],
    rationale: "Earphone terbaru sangat populer sampai habis di semua toko. Respon sesuai: menjelaskan alasan popularitas — \"Karena sangat populer sekali\" (opsi3). Opsi1 dan2 bertentangan dengan fakta bahwa earphone memang populer. Jawaban C benar.",
    points: [
      "イヤホン (iyahon): earphone",
      "発売された (hatsubai sareta): dirilis/dijual",
      "品切れ (shinagire): stok habis",
      "人気 (ninki): populer",
    ],
  },

  // ── Q8 (order 391) answer A — Brother, 2 years ──
  391: {
    questionTranslation: "Saya bertengkar dengan kakak laki-laki dua tahun lalu, dan sejak itu saya belum pernah bertemu dengannya.",
    optionTranslations: [
      "Pilihan 1: Benarkah? Sudah selama itu tidak bertemu?",
      "Pilihan 2: Syukurlah sudah berbaikan ya.",
      "Pilihan 3: Jadi sering bertemu kakak ya.",
    ],
    rationale: "Pembicara mengatakan sudah2 tahun tidak bertemu kakak sejak bertengkar. Respon sesuai: kaget/mengonfirmasi — \"Sudah selama itu tidak bertemu?\" (opsi1). Opsi2 mengasumsikan sudah berbaikan (bertentangan). Opsi3 mengatakan sering bertemu (bertentangan). Jawaban A benar",
    points: [
      "喧嘩 (kenka): pertengkaran",
      "兄 (ani): kakak laki-laki",
      "それ以来 (sore irai): sejak itu",
      "会っていない (atte inai): tidak bertemu",
    ],
  },

  // ── Q9 (order 392) answer B — Thank you for invitation ──
  392: {
    questionTranslation: "Terima kasih banyak telah datang ke acara presentasi produk hari ini.",
    optionTranslations: [
      "Pilihan 1: Demikian juga; saya mohon maaf.",
      "Pilihan 2: Terima kasih atas undangannya.",
      "Pilihan 3: Terima kasih banyak sudah datang.",
    ],
    rationale: "Pembicara (tuan rumah/penyelenggara) berterima kasih karena sudah datang. Respon dari tamu yang sesuai: \"Terima kasih atas undangannya\" (opsi2). Opsi1 aneh (mohon maaf tidak relevan). Opsi3 membalas terima kasih dengan terima kasih yang sama — kurang tepat karena peran berbeda. Jawaban B benar.",
    points: [
      "商品説明会 (shōhin setsumeikai): presentasi produk",
      "お招きいただき (omaneki itadaki): atas undangannya",
      "ご来場 (goraijō): kehadiran",
    ],
  },

  // ── Q10 (order 393) answer C — Almost first place ──
  393: {
    questionTranslation: "Maraton kemarin, Tamura hampir menyusul peringkat pertama ya.",
    optionTranslations: [
      "Pilihan 1: Jadi akhirnya jadi peringkat pertama?",
      "Pilihan 2: Jaraknya jauh dari peringkat pertama.",
      "Pilihan 3: Hampir berhasil jadi peringkat pertama.",
    ],
    rationale: "\"Hampir menyusul peringkat pertama\" (closing in on first place) berarti nyaris menang. Respon sesuai: mengonfirmasi — \"Hampir berhasil jadi peringkat pertama\" (opsi3). Opsi1 mengatakan \"akhirnya jadi\" (padahal belum — hanya hampir). Opsi2 mengatakan jauh (bertentangan). Jawaban C benar.",
    points: [
      "マラソン (marason): maraton",
      "一番に迫る (ichiban ni semaru): mendekati peringkat pertama",
      "あと少し (ato sukoshi): sedikit lagi",
    ],
  },

  // ── Q11 (order 394) answer B — Sato was busy ──
  394: {
    questionTranslation: "Hara, akan lebih baik kalau Sato juga membantu membersihkan ruang klub.",
    optionTranslations: [
      "Pilihan 1: Syukurlah Sato juga datang membantu.",
      "Pilihan 2: Sepertinya Sato sedang sibuk.",
      "Pilihan 3: Oh, jadi Sato juga membantu.",
    ],
    rationale: "Pembicara mengatakan \"akan lebih baik kalau Sato juga membantu\" — ini berarti Sato TIDAK membantu (harapan yang tidak terpenuhi). Respon yang tepat adalah membela Sato: \"Sepertinya Sato sedang sibuk\" (opsi2). Opsi1 dan3 justru mengatakan Sato datang membantu, yang bertentangan dengan konteks. Jawaban B benar.",
    points: [
      "部室 (bushitsu): ruang klub",
      "掃除 (sōji): membersihkan",
      "手伝う (tetsudau): membantu",
      "忙しい (isogashii): sibuk",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 統合理解 (orders 395–397)
  //  Integrated understanding, 3 questions, 4 image options each
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 395) answer C — Soccer class, small group event ──
  395: {
    questionTranslation: "Di pusat olahraga kota, staf sedang mendiskusikan sebuah acara. Keputusan apa yang mereka ambil tentang kelas sepak bola orang tua-anak?",
    optionTranslations: [
      "Pilihan 1: Mengubah jadwal acara",
      "Pilihan 2: Memperpanjang batas waktu pendaftaran dan memasang poster",
      "Pilihan 3: Menjalankan sebagai acara kelompok kecil dengan lapangan latihan kecil",
      "Pilihan 4: Menambah jumlah staf dan mengundang lebih banyak peserta",
    ],
    rationale: "Diskusi kelas sepak bola orang tua-anak: batas waktu hari ini, hanya20 dari50 pasangan yang mendaftar.3 pemain profesional diundang sebagai instruktur. Opsi ganti jadwal — tidak cocok karena sudah ada pendaftar dan jadwal pemain. Perpanjang batas waktu + pasang poster (B) — disetujui M2. Tapi F mengusulkan: jalankan sebagai acara kelompok kecil — gunakan lapangan latihan kecil (bukan lapangan pertandingan besar) agar lebih mudah berkomunikasi dengan pemain dan butuh lebih sedikit staf. Karena kelompok kecil, bisa ubah kegiatan secara drastis, bahkan mengadakan pertandingan. Tapi ini rekrutmen untuk pemula — jadi latihan dasar saja. Keputusan: acara kelompok kecil dengan lapangan latihan kecil. Jawaban C benar.",
    points: [
      "サッカー教室 (sakkā kyōshitsu): kelas sepak bola",
      "親子 (oyako): orang tua dan anak",
      "小規模 (shō kibo): skala kecil/kelompok kecil",
      "練習場 (renshūjō): lapangan latihan",
      "締め切りを延ばす (shimekiri o nobasu): memperpanjang batas waktu",
    ],
  },

  // ── Q2 (order 396) answer A — Sunset day 1: Sunset Street ──
  396: {
    questionTranslation: "Mendengar radio, seorang pria dan wanita sedang berbicara. Hari pertama, ke mana mereka akan pergi melihat matahari terbenam?",
    optionTranslations: [
      "Pilihan 1: Sunset Street (pantai berpasir, laut berwarna oranye)",
      "Pilihan 2: Nishigaoka (bukit kecil, kuil di kaki bukit)",
      "Pilihan 3: Sakura Park (matahari terbenam terpantul di danau)",
      "Pilihan 4: Higashiyama (spot20 menit naik mobil, matahari tenggelam ke laut)",
    ],
    rationale: "Radio memperkenalkan4 tempat melihat matahari terbenam di Kota Midori. Pria dan dua wanita (pasangan + teman) berdiskusi. Teman (F2) mengatakan: \"Ketika matahari terbenam terpantul di air, berkilau indah.\" Pria: \"Tempat di mana bisa melihat burung?\" (ini Sakura Park). F2: \"Bukan, yang tepi laut. Dekat hotel, cocok untuk jalan-jalan malam pertama.\" Yang tepi laut = Sunset Street (pantai berpasir, laut berwarna oranye). Hari pertama: Sunset Street. Jawaban A benar.",
    points: [
      "夕焼け (yūyake): matahari terbenam/senja",
      "砂浜 (sunahama): pantai berpasir",
      "反射する (hansha suru): memantul",
      "散歩 (sanpo): jalan-jalan",
      "湖 (mizūmi): danau",
    ],
  },

  // ── Q3 (order 397) answer B — Sunset day 2: Nishigaoka ──
  397: {
    questionTranslation: "Dalam percakapan yang sama. Hari kedua, ke mana mereka akan pergi melihat matahari terbenam?",
    optionTranslations: [
      "Pilihan 1: Sunset Street (pantai berpasir, laut berwarna oranye)",
      "Pilihan 2: Nishigaoka (bukit kecil, kuil di kaki bukit)",
      "Pilihan 3: Sakura Park (matahari terbenam terpantul di danau)",
      "Pilihan 4: Higashiyama (spot20 menit naik mobil, matahari tenggelam ke laut)",
    ],
    rationale: "Melanjutkan percakapan. Pria mengatakan hari kedua mereka akan ke museum seni di sore hari. \"Tempat di dekat kuil itu dekat museum kan? Ayo kita foto matahari terbenam dengan kuil di dalam bingkai.\" F2 setuju. Melihat matahari terbenam dari tempat tinggi (Higashiyama) juga bagus, tapi jauh. Yang dekat kuil = Nishigaoka (bukit kecil, kuil di kaki bukit). Hari kedua: Nishigaoka. Jawaban B benar.",
    points: [
      "美術館 (bijutsukan): museum seni",
      "お寺 (otera): kuil",
      "近く (chikaku): dekat",
      "写真を撮る (shashin o toru): mengambil foto",
      "少し遠い (sukoshi tōi): agak jauh",
    ],
  },
};

// ── Helper functions ──

function extractJP(html) {
  if (!html) return "";
  const idx = html.indexOf("Terjemahan");
  const jpSection = idx > 0 ? html.substring(0, idx) : html;
  return jpSection
    .replace(/<p><strong>Transkrip Audio \(Jepang\)<\/strong><\/p>/, "")
    .replace(/<p><strong>Transkrip Audio<\/strong><\/p>/, "")
    .trim();
}

function escapeHtml(s) {
  if (!s) return "";
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function buildExplanation(row, ov) {
  const letter = row.correct_answer;
  const opts = row.options || [];
  const correctIdx = "ABCD".indexOf(letter);
  const correctOpt = opts[correctIdx] || "";
  const jpHtml = extractJP(row.explanation);

  let html = "";

  // 1. Jawaban Benar
  html += `<h2>Jawaban Benar</h2>\n`;
  html += `<p><strong>${escapeHtml(letter)}. ${escapeHtml(correctOpt)}</strong></p>\n`;

  // 2. Transkrip Audio (Japanese with ruby tags)
  html += `<h2>Transkrip Audio</h2>\n`;
  html += jpHtml + "\n";

  // 3. Terjemahan Indonesia
  html += `<h2>Terjemahan Indonesia</h2>\n`;
  html += `<p><em>${escapeHtml(ov.questionTranslation)}</em></p>\n`;
  if (ov.optionTranslations && ov.optionTranslations.length > 0) {
    html += "<ol>\n";
    for (const t of ov.optionTranslations) {
      html += `  <li>${escapeHtml(t)}</li>\n`;
    }
    html += "</ol>\n";
  }

  // 4. Pembahasan Jawaban
  html += `<h2>Pembahasan Jawaban</h2>\n`;
  html += `<p>${escapeHtml(ov.rationale)}</p>\n`;

  // 5. Kosakata/Poin Penting
  html += `<h2>Kosakata/Poin Penting</h2>\n`;
  html += "<ul>\n";
  for (const p of (ov.points || [])) {
    html += `  <li>${escapeHtml(p)}</li>\n`;
  }
  html += "</ul>\n";

  return html;
}

// ── Main logic ──

let updated = 0;
let skipped = 0;

for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) {
    console.log(`  [SKIP] order=${row.order_index} qn=${row.question_number} — no override`);
    skipped++;
    continue;
  }

  const structured = buildExplanation(row, ov);

  if (APPLY) {
    await sql`
      UPDATE nihonez_questions
      SET explanation_id = ${structured},
        explanation_status = 'manual_transcript',
        explanation_translated_at = NOW(),
        explanation_translation_version = 'listening-structured-v1',
        explanation_translation_provider = 'manual-reviewed'
      WHERE id = ${row.id}
    `;
  }

  console.log(`  [${APPLY ? "OK" : "DRY"}] qn=${row.question_number} order=${row.order_index} ans=${row.correct_answer} len=${structured.length}`);
  updated++;
}

console.log(`\n${APPLY ? "Applied" : "Would apply"}: ${updated}/${rows.length} questions (${skipped} skipped)`);
await sql.end();

function loadEnvFiles() {
  for (const f of [".env.local", ".env"]) {
    try {
      const txt = fs.readFileSync(f, "utf8");
      for (const line of txt.split("\n")) {
        const m = line.match(/^([^#=]+)=(.*)$/);
        if (m) {
          const key = m[1].trim();
          let val = m[2].trim().replace(/^["']|["']$/g, "");
          if (!process.env[key]) process.env[key] = val;
        }
      }
    } catch {}
  }
}
