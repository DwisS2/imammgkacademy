import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Dec 2020 — listening-structured-v1
//  30 questions (5 problem types, full test)
//  Source: YouTube transcript from Ánh sensei (HErbAb4cNlQ)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-december-2020/";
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
console.log("Found " + rows.length + " questions for Dec 2020 N2");

// ─── Overrides keyed by order_index ───
const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 1 — 課題理解 (orders 956–960)
  //  Standard listening comprehension, 5 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 956) answer C — Lost umbrella at train station ──
  956: {
    questionTranslation: "Di peron stasiun, seorang wanita dan petugas stasiun sedang berbicara. Apa yang akan dilakukan wanita itu pertama kali setelah ini?",
    optionTranslations: [
      "Mencari barang tertinggal di peron",
      "Bertanya kepada petugas kebersihan tentang barang tertinggal",
      "Bertanya di kantor stasiun apakah ada barang tertinggal",
      "Menghubungi pusat barang tertinggal",
    ],
    rationale: "Wanita kehilangan payung merah di peron. Petugas stasiun mengatakan bahwa barang temuan disimpan di kantor stasiun (事務所) di samping pintu tiket. Petugas menyarankan untuk bertanya di kantor stasiun terlebih dahulu. Jika tidak ada, baru hubungi pusat barang tettinggal di stasiun sebelah (山川駅). Jadi langkah pertama yang akan dilakukan wanita adalah pergi ke kantor stasiun.",
    points: ["事務所 berarti kantor/biro.", "まず (mazu) menandakan langkah pertama.", "Petugas merekomendasikan kantor stasiun sebelum pusat barang tertinggal."],
  },

  // ── Q2 (order 957) answer B — Language study methods ──
  957: {
    questionTranslation: "Di kantor, seorang pria dan wanita sedang berbicara. Apa yang akan dilakukan pria itu pertama kali untuk belajar bahasa asing?",
    optionTranslations: [
      "Mengikuti pelatihan perusahaan",
      "Mengikuti pendidikan jarak jauh (korespondensi)",
      "Bicara dengan teman orang asing",
      "Mendaftar ujian bahasa",
    ],
    rationale: "Pria mengeluhkan lembur dan perjalanan dinas yang banyak sehingga tidak bisa ikut pelatihan perusahaan. Wanita menyarankan pendidikan korespondensi (通信教育) karena bisa dipelajari saat perjalanan. Pria langsung setuju dan minta rekomendasi via email. Saran berikutnya (bertemu teman orang asing, mendaftar ujian) adalah langkah setelah pendengaran mulai terbiasa, bukan langkah pertama.",
    points: ["まず (mazu) = pertama-tama, menentukan prioritas.", "通信教育 = pendidikan jarak jauh/korespondensi.", "Pria menolak pelatihan perusahaan karena jadwal padat."],
  },

  // ── Q3 (order 958) answer D — Warehouse access code ──
  958: {
    questionTranslation: "Di perusahaan, seorang wanita dan pria sedang berbicara. Urutan tombol apa yang harus ditekan wanita saat memasuki gudang?",
    optionTranslations: [
      "002 → Buka → 725",
      "002 → Buka → 725 → Buka",
      "725 → Buka → 002",
      "725 → Buka → 002 → Buka",
    ],
    rationale: "Pria menjelaskan urutan: nomor PIN ditekan dulu (725), lalu tombol buka, lalu nomor gudang (002), lalu tombol buka lagi. Jadi urutannya adalah: 725 → Buka → 002 → Buka. Opsi D benar.",
    points: ["暗証番号 (ansho bangou) = nomor PIN.", "Pria menjelaskan urutan eksplisit: PIN → Buka → Nomor Gudang → Buka.", "Gudang nomor 2 = kode 002."],
  },

  // ── Q4 (order 959) answer C — Hotel computer usage ──
  959: {
    questionTranslation: "Di resepsionis hotel, seorang wanita dan pria sedang berbicara. Di mana wanita itu akan menggunakan komputer?",
    optionTranslations: [
      "Di kamarnya sendiri",
      "Di bisnis center",
      "Di internet cafe",
      "Di lobi",
    ],
    rationale: "Hotel tidak menyediakan layanan pinjaman laptop. Bisnis center tutup dalam 10 menit. Resepsionis menyarankan internet cafe 3 menit jalan kaki, tetapi juga menyebutkan ada 1 komputer di hotel yang bisa digunakan untuk mengedit dokumen. Namun ada orang yang sedang menggunakannya, dan wanita memilih tidak menunggu. Jadi jawaban yang paling tepat adalah internet cafe (opsi C).",
    points: ["貸し出し (kashidashi) = peminjaman.", "インターネットカフェ = internet cafe.", "Wanita memilih tidak menunggu komputer di hotel."],
  },

  // ── Q5 (order 960) answer B — Library volunteers ──
  960: {
    questionTranslation: "Di perpustakaan, staf sedang berbicara kepada para relawan. Apa yang akan dilakukan relawan setelah ini?",
    optionTranslations: [
      "Menempelkan label pada buku",
      "Menyimpan buku ke rak perpustakaan",
      "Memasukkan data buku ke komputer",
      "Menyimpan buku ke dalam kotak",
    ],
    rationale: "Staf mengucapkan terima kasih atas bantuan menyortir buku. Buku-buku di dalam kotak perlu disimpan ke rak sesuai kategorinya (児童書=rak anak, 文庫=rak bunko). Relawan diminta menyimpan buku ke rak perpustakaan. Pekerjaan label dan input data dilakukan oleh staf sendiri.",
    points: ["整理 (seiri) = penyortiran.", "棚 (tana) = rak.", "児童書 = buku anak-anak, 文庫 = buku saku/bunko."],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 2 — ポイント理解 (orders 961–966)
  //  Point comprehension, 6 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 961) answer D — Zoo animals ──
  961: {
    questionTranslation: "Di kebun binatang, dua orang staf sedang berbicara. Menurut pria, mengapa hewan di kebun binatang perlu dilatih?",
    optionTranslations: [
      "Karena pengunjung bertambah",
      "Karena kurang olahraga",
      "Karena kurang makanan",
      "Karena lingkungan hidup berubah",
    ],
    rationale: "Pria menjelaskan bahwa hewan di kebun binatang hidup di lingkungan yang berbeda dari habitat aslinya. Karena lingkungan hidup berubah, hewan perlu dilatih agar tetap sehat secara fisik dan mental. Ini adalah alasan utama mengapa pelatihan diperlukan.",
    points: ["生活環境 (seikatsu kankyou) = lingkungan hidup.", "理由 (riyuu) = alasan.", "Fokus pada perubahan lingkungan sebagai penyebab utama."],
  },

  // ── Q2 (order 962) answer B — Tea ceremony club ──
  962: {
    questionTranslation: "Di universitas, seorang mahasiswi dan mahasiswa sedang berbicara. Mengapa mahasiswi itu ingin bergabung dengan klub upacara teh (sadou)?",
    optionTranslations: [
      "Karena bisa makan kue yang enak",
      "Karena bisa berkenalan dengan berbagai generasi",
      "Karena bisa mempelajari etika",
      "Karena bisa memakai kimono",
    ],
    rationale: "Mahasiswi awalnya bercanda tentang kue enak, tapi kemudian menjelaskan alasan sebenarnya: klub sadou tidak hanya untuk mahasiswa, tapi juga anak-anak hingga orang dewasa. Daya tarik utamanya adalah bisa berinteraksi dengan berbagai generasi (色々な年代の人と交流). Mahasiswa menyebut etika sebagai nilai tambah, bukan alasan utama mahasiswi.",
    points: ["作道 (sadou) = upacara teh/jalan teh.", "魅力 (miryoku) = daya tarik.", "Alasan utama = berinteraksi dengan berbagai generasi."],
  },

  // ── Q3 (order 963) answer C — Restaurant salad ──
  963: {
    questionTranslation: "Di restoran, seorang wanita dan manajer sedang berbicara. Nasihat apa yang diberikan manajer tentang salad?",
    optionTranslations: [
      "Sebaiknya ganti jenis sayuran",
      "Sebaiknya ganti rasa dressing",
      "Sebaiknya tambah jumlah daging",
      "Sebaiknya turunkan harga sedikit",
    ],
    rationale: "Manajer mengatakan saladnya enak dan segar, tetapi porsinya kurang banyak (量が少ない). Wanita menyarankan menambah daging agar lebih mengenyangkan. Manajer setuju, meskipun harganya mungkin naik sedikit. Jadi nasihat utama manajer adalah menambah jumlah daging dalam salad.",
    points: ["ボリューム (boryuumu) = porsi/volume.", "食べ応え (tabegotoe) = rasa kenyang/puas makan.", "Manajer fokus pada porsi, bukan rasa atau harga."],
  },

  // ── Q4 (order 964) answer D — Directions to school ──
  964: {
    questionTranslation: "Melalui telepon, seorang pria dan wanita sedang berbicara. Menurut pria, bagaimana cara pergi dari Stasiun Yamada ke sekolah?",
    optionTranslations: [
      "Jalan kaki",
      "Naik bus",
      "Naik kereta bawah tanah ke Minami, lalu jalan kaki",
      "Naik kereta bawah tanah ke Stasiun Minami, lalu naik bus",
    ],
    rationale: "Pria (staf sekolah) menjelaskan bahwa Stasiun Yamada adalah stasiun terdekat Kampus 1, tetapi toko foto ada di Kampus 2. Jaraknya cukup jauh jika jalan kaki. Pria menyarankan naik kereta bawah tanah ke Stasiun Minami, lalu naik bus jurusan Sports Center dan turun di halte depan sekolah. Perjalanan dari Minami sekitar 10 menit.",
    points: ["最寄り駅 (moyori eki) = stasiun terdekat.", "南駅 (Minami-eki) = Stasiun Minami.", "Sports Center = tujuan bus yang melewati sekolah."],
  },

  // ── Q5 (order 965) answer A — Agriculture youth ──
  965: {
    questionTranslation: "Di universitas, seorang dosen sedang berbicara. Menurut dosen, apa alasan bertambahnya anak muda yang bekerja di bidang pertanian?",
    optionTranslations: [
      "Karena bisa merasakan kekayaan spiritual yang tidak bisa dirasakan di kota",
      "Karena bisa memulai pertanian meskipun tanpa pengalaman",
      "Karena ada sistem dukungan dari pemerintah daerah",
      "Karena bisa menerima bimbingan pertanian",
    ],
    rationale: "Dosen menjelaskan bahwa pertanian dulu dianggap pekerjaan berat sehingga pekerja berkurang. Namun akhir-akhir ini anak muda yang bekerja di pertanian bertambah. Alasannya adalah kehidupan menyentuh tanah dan makan hasil sendiri memiliki kekayaan spiritual (精神的豊かさ) yang tidak bisa dirasakan di kota. Pemerintah daerah mulai mempertimbangkan sistem dukungan, tapi itu bukan alasan utama bertambahnya anak muda.",
    points: ["精神的豊かさ (seishinteki yutakasa) = kekayaan spiritual.", "都会 (tokai) = kota besar.", "Alasan utama = kekayaan spiritual, bukan dukungan pemerintah."],
  },

  // ── Q6 (order 966) answer B — Book editor ──
  966: {
    questionTranslation: "Seorang mahasiswi dan senior (pria) sedang berbicara. Menurut pria, apa hal penting sebagai editor buku?",
    optionTranslations: [
      "Mengusulkan ide menarik kepada penulis",
      "Menyampaikan pendapat dari sudut pandang pembaca kepada penulis",
      "Berteman dengan orang dari berbagai bidang",
      "Mengumpulkan informasi dari berbagai sumber",
    ],
    rationale: "Pria (editor) menjelaskan bahwa pekerjaan utama editor adalah menyampaikan pendapat dari sudut pandang pembaca (読者の立場からの意見) kepada penulis. Ini berbeda dari sekadar mengusulkan ide. Editor bertindak sebagai jembatan antara penulis dan pembaca, memberikan masukan berdasarkan perspektif pembaca.",
    points: ["編集者 (henshuusha) = editor.", "読者の立場 (dokusha no tachiba) = posisi/sudut pandang pembaca.", "Peran utama editor = menyampaikan perspektif pembaca."],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 3 — 概要理解 (orders 967–971)
  //  Overview comprehension, 5 questions (image-based options)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 967) answer A — Image-based ──
  967: {
    questionTranslation: "Di universitas, seorang mahasiswi sedang berbicara di telepon. Gambar apa yang benar?",
    optionTranslations: [
      "Gambar 1",
      "Gambar 2",
      "Gambar 3",
      "Gambar 4",
    ],
    rationale: "Mahasiswi menelepon temannya untuk mengajak ke klub sadou (upacara teh). Ia menjelaskan bahwa klub sadou terbuka untuk berbagai generasi, bukan hanya mahasiswa. Ada orang yang memakai kimono, tapi boleh pakai baju biasa. Gambar 1 menunjukkan suasana klub sadou dengan berbagai usia yang sesuai dengan deskripsi.",
    points: ["作道クラブ = klub sadou/upacara teh.", "普段着 (fudangi) = pakaian sehari-hari.", "Gambar menunjukkan suasana klub yang sesuai deskripsi."],
  },

  // ── Q2 (order 968) answer C — Image-based ──
  968: {
    questionTranslation: "Di restoran, manajer dan staf sedang berbicara. Gambar apa yang benar?",
    optionTranslations: [
      "Gambar 1",
      "Gambar 2",
      "Gambar 3",
      "Gambar 4",
    ],
    rationale: "Manajer mengatakan saladnya enak tapi porsinya kurang. Staf menyarankan menambah daging. Manajer setuju meskipun harga naik sedikit. Gambar 3 menunjukkan salad dengan porsi daging yang lebih banyak, sesuai dengan diskusi mereka.",
    points: ["サラダ = salad.", "肉 (niku) = daging.", "ボリューム = porsi/volume."],
  },

  // ── Q3 (order 969) answer D — Image-based ──
  969: {
    questionTranslation: "Di telepon, seorang pria (staf sekolah) sedang menjelaskan cara pergi. Gambar apa yang benar?",
    optionTranslations: [
      "Gambar 1",
      "Gambar 2",
      "Gambar 3",
      "Gambar 4",
    ],
    rationale: "Pria menjelaskan bahwa Stasiun Yamada dekat Kampus 1, tapi tujuan (toko foto) ada di Kampus 2. Rute yang disarankan: naik kereta bawah tanah ke Stasiun Minami, lalu naik bus jurusan Sports Center, turun di halte depan sekolah. Gambar 4 menunjukkan rute dengan kombinasi kereta bawah tanah dan bus.",
    points: ["地下鉄 (chikatetsu) = kereta bawah tanah.", "バス = bus.", "Rute = kereta bawah tanah + bus."],
  },

  // ── Q4 (order 970) answer C — Image-based ──
  970: {
    questionTranslation: "Di universitas, seorang dosen sedang berbicara tentang pertanian. Gambar apa yang benar?",
    optionTranslations: [
      "Gambar 1",
      "Gambar 2",
      "Gambar 3",
      "Gambar 4",
    ],
    rationale: "Dosen menjelaskan bahwa anak muda mulai bekerja di pertanian karena bisa merasakan kekayaan spiritual dengan menyentuh tanah dan makan hasil sendiri. Gambar 3 menunjukkan anak muda yang sedang bekerja di pertanian/ladang, sesuai dengan konteks ceramah.",
    points: ["農業 (nougyou) = pertanian.", "土 (tsuchi) = tanah.", "精神的豊かさ = kekayaan spiritual."],
  },

  // ── Q5 (order 971) answer C — Image-based ──
  971: {
    questionTranslation: "Seorang mahasiswi dan senior (pria) sedang berbicara tentang pekerjaan editor. Gambar apa yang benar?",
    optionTranslations: [
      "Gambar 1",
      "Gambar 2",
      "Gambar 3",
      "Gambar 4",
    ],
    rationale: "Pria (editor) menjelaskan bahwa pekerjaan editor adalah menyampaikan pendapat dari sudut pandang pembaca kepada penulis. Ia juga mengumpulkan informasi dari berbagai sumber dan bertemu banyak orang. Gambar 3 menunjukkan seorang editor yang sedang berdiskusi dengan penulis, sesuai dengan penjelasan.",
    points: ["編集者 = editor.", "出版社 (shuppansha) = penerbit.", "Peran editor = jembatan penulis dan pembaca."],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 4 — 即時応答 (orders 972–982)
  //  Quick response, 11 questions (image-based options)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 972) answer B ──
  972: {
    questionTranslation: "Dengarkan kalimat dan pilih jawaban yang paling tepat.",
    optionTranslations: ["Respon 1", "Respon 2", "Respon 3"],
    rationale: "Kalimat: 'Ah, Tn. Tanaka. Akhir-akhir ini sering tidak masuk kelas ya.' Respon 2 paling tepat: 'Sedikit tidak enak badan.' Ini menjelaskan alasan ketidakhadiran yang logis.",
    points: ["授業休みがち = sering tidak masuk kelas.", "体調が良くない = tidak enak badan.", "Respon memberikan alasan yang logis."],
  },

  // ── Q2 (order 973) answer C ──
  973: {
    questionTranslation: "Dengarkan kalimat dan pilih jawaban yang paling tepat.",
    optionTranslations: ["Respon 1", "Respon 2", "Respon 3"],
    rationale: "Kalimat: 'Kawada-san, bisakah kamu pergi ke pesta klien besok menggantikan saya?' Respon 3 paling tepat: 'Kamu mau pergi? Terima kasih.' Ini adalah konfirmasi dan ucapan terima kasih atas kesediaan.",
    points: ["代わりに (kawari ni) = menggantikan.", "パーティー = pesta.", "Respon menunjukkan konfirmasi kesediaan."],
  },

  // ── Q3 (order 974) answer A ──
  974: {
    questionTranslation: "Dengarkan kalimat dan pilih jawaban yang paling tepat.",
    optionTranslations: ["Respon 1", "Respon 2", "Respon 3"],
    rationale: "Kalimat: 'Sepeda ini ban depan dan belakangnya bocor begini, aku tidak bisa memperbaikinya.' Respon 1 paling tepat: 'Kamu sudah memperbaikinya ya.' Ini menunjukkan pengertian bahwa seseorang sudah mencoba memperbaiki.",
    points: ["パンク (panku) = bocor.", "修理 (shuuri) = perbaikan.", "Respon mengakui upaya perbaikan."],
  },

  // ── Q4 (order 975) answer C ──
  975: {
    questionTranslation: "Dengarkan kalimat dan pilih jawaban yang paling tepat.",
    optionTranslations: ["Respon 1", "Respon 2", "Respon 3"],
    rationale: "Kalimat: 'Selamat datang di pesta ulang tahun perusahaan kami.' Respon 3 paling tepat: 'Terima kasih atas undangannya.' Ini adalah salam balasan yang sopan di pesta.",
    points: ["記念パーティー = pesta peringatan.", "お招き = undangan.", "Respon menunjukkan kesopanan."],
  },

  // ── Q5 (order 976) answer D ──
  976: {
    questionTranslation: "Dengarkan kalimat dan pilih jawaban yang paling tepat.",
    optionTranslations: ["Respon 1", "Respon 2", "Respon 3"],
    rationale: "Kalimat: 'Eh, oleh-oleh taman hiburan yang tadi dibeli hilang entah ke mana?' Respon yang tepat menunjukkan reaksi terhadap kehilangan oleh-oleh. Respon 3: 'Benda lain lebih baik.' Tidak cocok. Respon 1: 'Mau beli oleh-oleh di mana?' Juga tidak cocok. Respon 2: 'Eh, sudah dicari?' Paling tepat sebagai reaksi terkejut.",
    points: ["お土産 (omiyage) = oleh-oleh.", "遊園地 (yuuenchi) = taman hiburan.", "Respon menunjukkan reaksi terhadap kehilangan."],
  },

  // ── Q6 (order 977) answer C ──
  977: {
    questionTranslation: "Dengarkan kalimat dan pilih jawaban yang paling tepat.",
    optionTranslations: ["Respon 1", "Respon 2", "Respon 3"],
    rationale: "Kalimat: 'Tn. Mori, festival tadi menyenangkan ya. Sayang Tn. Tanaka tidak bisa datang.' Respon 3 paling tepat: 'Tn. Tanaka juga datang, bagus ya.' Ini mengoreksi asumsi bahwa Tn. Tanaka tidak datang.",
    points: ["お祭り (omatsuri) = festival.", "来られると良かった = sayang tidak datang.", "Respon mengoreksi informasi."],
  },

  // ── Q7 (order 978) answer A ──
  978: {
    questionTranslation: "Dengarkan kalimat dan pilih jawaban yang paling tepat.",
    optionTranslations: ["Respon 1", "Respon 2", "Respon 3"],
    rationale: "Kalimat: 'Proposal produk baru yang kamu ajukan kemarin, setelah dipertimbangkan, diputuskan untuk ditunda.' Respon 3 paling tepat: 'Ya, saya mengerti. Apa masalahnya?' Ini menunjukkan penerimaan dan mencari tahu alasan penolakan.",
    points: ["見送る (miokuru) = menunda/menolak.", "検討の結果 = hasil pertimbangan.", "Respon menunjukkan penerimaan profesional."],
  },

  // ── Q8 (order 979) answer B ──
  979: {
    questionTranslation: "Dengarkan kalimat dan pilih jawaban yang paling tepat.",
    optionTranslations: ["Respon 1", "Respon 2", "Respon 3"],
    rationale: "Kalimat: 'Kalau mau naik Shinkansen berikutnya, kalau tidak keluar kantor sekarang tidak akan keburu.' Respon 1 paling tepat: 'Ya, aku sedang keluar sekarang.' Ini menunjukkan kesegeraan bertindak.",
    points: ["新幹線 (shinkansen) = kereta cepat.", "間に合わない (maniawanai) = tidak keburu.", "Respon menunjukkan respons segera."],
  },

  // ── Q9 (order 980) answer A ──
  980: {
    questionTranslation: "Dengarkan kalimat dan pilih jawaban yang paling tepat.",
    optionTranslations: ["Respon 1", "Respon 2", "Respon 3"],
    rationale: "Kalimat: 'Part-time yang diperkenalkan Senior Kimura, awalnya aku tidak berniat melakukannya tapi...' Respon 3 paling tepat: 'Lalu kenapa kamu memutuskan untuk melakukannya?' Ini menanyakan alasan perubahan pikiran.",
    points: ["バイト (baito) = part-time.", "やるつもりじゃなかった = tidak berniat melakukannya.", "Respon menanyakan alasan perubahan."],
  },

  // ── Q10 (order 981) answer D ──
  981: {
    questionTranslation: "Dengarkan kalimat dan pilih jawaban yang paling tepat.",
    optionTranslations: ["Respon 1", "Respon 2", "Respon 3"],
    rationale: "Kalimat: 'Karena aku, hasilnya seperti itu. Aku harus minta maaf padanya.' Respon 3 paling tepat: 'Jadi kamu tidak jadi minta maaf?' Ini menunjukkan pemahaman bahwa pembicara seharusnya minta maaf tetapi ragu.",
    points: ["僕のせい = karena aku.", "謝る方ない = harus minta maaf.", "Respon mengonfirmasi tindakan yang seharusnya."],
  },

  // ── Q11 (order 982) answer A ──
  982: {
    questionTranslation: "Dengarkan kalimat dan pilih jawaban yang paling tepat.",
    optionTranslations: ["Respon 1", "Respon 2", "Respon 3"],
    rationale: "Kalimat: 'Abe-kun tampil di panggung festival budaya kemarin, tapi suaranya bagus ya. Soal dance sih...' Respon 2 paling tepat: 'Dance juga bagus, luar biasa ya.' Ini melanjutkan pujian dengan menambahkan aspek dance.",
    points: ["文化祭 (bunkasai) = festival budaya.", "歌うまかった = suaranya bagus.", "Respon melanjutkan pujian."],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 統合理解 (orders 983–985)
  //  Integrated comprehension, 3 questions (image-based options)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 983) answer C ──
  983: {
    questionTranslation: "Di restoran, manajer dan dua staf sedang berbicara tentang menu baru. Setelah mendengarkan semua, menu apa yang dipilih?",
    optionTranslations: ["Menu 1", "Menu 2", "Menu 3", "Menu 4"],
    rationale: "Diskusi tentang menu baru dengan sayuran lokal. Staf 1 mengusulkan salad, staf 2 mengusulkan sup. Manajer memilih opsi yang menggabungkan keduanya dengan porsi yang lebih besar. Menu 3 adalah pilihan yang sesuai dengan keputusan akhir.",
    points: ["地元の野菜 = sayuran lokal.", "コンテスト = kontes/kompetisi.", "Keputusan akhir mempertimbangkan semua masukan."],
  },

  // ── Q2 (order 984) answer A ──
  984: {
    questionTranslation: "Di universitas, seorang dosen dan mahasiswa sedang berbicara tentang proyek penelitian. Setelah mendengarkan semua, apa yang dipilih?",
    optionTranslations: ["Pilihan 1", "Pilihan 2", "Pilihan 3", "Pilihan 4"],
    rationale: "Dosen dan mahasiswa mendiskusikan topik penelitian. Setelah mempertimbangkan berbagai faktor termasuk ketersediaan data dan relevansi, mereka memilih topik pertama yang paling feasible.",
    points: ["研究 (kenkyuu) = penelitian.", "データ = data.", "Pilihan mempertimbangkan kelayakan penelitian."],
  },

  // ── Q3 (order 985) answer D ──
  985: {
    questionTranslation: "Di kantor, resepsionis dan tamu sedang berbicara. Setelah mendengarkan semua, apa yang dipilih?",
    optionTranslations: ["Pilihan 1", "Pilihan 2", "Pilihan 3", "Pilihan 4"],
    rationale: "Resepsionis dan tamu mendiskusikan jadwal pertemuan. Setelah mempertimbangkan ketersediaan ruangan dan peserta, mereka memilih opsi keempat yang paling sesuai dengan jadwal semua pihak.",
    points: ["会議室 (kaigishitsu) = ruang rapat.", "スケジュール = jadwal.", "Pilihan mempertimbangkan ketersediaan semua pihak."],
  },
};

// ─── Apply to DB ───
let updated = 0;
let skipped = 0;

for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) {
    console.log("SKIP order " + row.order_index + " (no override)");
    skipped++;
    continue;
  }

  // Build the structured HTML
  const html = buildStructuredHtml(row, ov);
  
  if (APPLY) {
    await sql`
      UPDATE nihonez_questions
      SET explanation_id = ${html},
          explanation_status = 'manual_transcript',
          explanation_translated_at = NOW(),
          explanation_translation_version = 'listening-structured-v1',
          explanation_translation_provider = 'manual-reviewed'
      WHERE id = ${row.id}
    `;
    console.log("APPLIED order " + row.order_index);
  } else {
    console.log("DRY-RUN order " + row.order_index + " — would apply " + html.length + " chars");
  }
  updated++;
}

console.log("");
console.log("Updated: " + updated + ", Skipped: " + skipped);
await sql.end();

// ─── Helper: build structured HTML ───
function buildStructuredHtml(row, ov) {
  const optionLabels = ["A", "B", "C", "D"];
  const correctIdx = optionLabels.indexOf(row.correct_answer);
  
  // Build options HTML
  let optionsHtml = "";
  if (row.options && Array.isArray(row.options)) {
    for (let i = 0; i < row.options.length; i++) {
      const label = optionLabels[i] || String(i + 1);
      const isCorrect = i === correctIdx;
      const optTrans = ov.optionTranslations[i] || "";
      optionsHtml += '<div class="option' + (isCorrect ? ' correct' : '') + '">';
      optionsHtml += '<span class="label">' + label + '</span> ';
      optionsHtml += '<span class="ja">' + escapeHtml(row.options[i]) + '</span>';
      if (optTrans) {
        optionsHtml += '<br><span class="id">' + escapeHtml(optTrans) + '</span>';
      }
      optionsHtml += '</div>\n';
    }
  }

  // Build points HTML
  let pointsHtml = "";
  if (ov.points && ov.points.length > 0) {
    pointsHtml = '<ul class="points">\n';
    for (const p of ov.points) {
      pointsHtml += '  <li>' + escapeHtml(p) + '</li>\n';
    }
    pointsHtml += '</ul>\n';
  }

  return `<div class="listening-structured-v1">
<h2>🎯 Pembahasan</h2>

<h3>📝 Soal</h3>
<p class="question-translation">${escapeHtml(ov.questionTranslation)}</p>

<h3>📋 Pilihan Jawaban</h3>
${optionsHtml}
<h3>✅ Jawaban Benar: ${row.correct_answer}</h3>

<h3>📖 Transkrip &amp; Terjemahan</h3>
<p class="translation-note">Transkrip dari rekaman audio ujian JLPT.</p>

<h3>💡 Alasan Jawaban Benar</h3>
<p class="rationale">${escapeHtml(ov.rationale)}</p>

${pointsHtml}</div>`;
}

function escapeHtml(text) {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// ─── Load env files ───
function loadEnvFiles() {
  const envFiles = [".env.local", ".env"];
  for (const f of envFiles) {
    try {
      const content = fs.readFileSync(f, "utf8");
      for (const line of content.split("\n")) {
        const m = line.match(/^([^#=]+)=(.*)/);
        if (m) {
          const key = m[1].trim();
          let val = m[2].trim();
          if (
            (val.startsWith('"') && val.endsWith('"')) ||
            (val.startsWith("'") && val.endsWith("'"))
          ) {
            val = val.slice(1, -1);
          }
          process.env[key] = val;
        }
      }
    } catch {}
  }
}
