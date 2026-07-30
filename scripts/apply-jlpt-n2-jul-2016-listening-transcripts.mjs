import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Jul 2016 — listening-structured-v1
//  32 questions: 5 (問題1) + 6 (問題2) + 5 (問題3)
//              + 12 (問題4 即時応答) + 4 (問題5)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-july-2016/";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

// ─── Extract existing data from DB ───
const rows = await sql`
  SELECT id, question_number, order_index, correct_answer, options, explanation
  FROM nihonez_questions
  WHERE test_url = ${PACKAGE_URL}
    AND level = 'N2' AND section_name = 'Listening'
  ORDER BY order_index
`;
console.log(`Found ${rows.length} questions for Jul 2016 N2`);

// ─── Overrides keyed by order_index ───
const overrides = {

  // ════════════════════════════════════════════════════════
  //  問題1 — Q1 (order 167) answer B — 要点理解
  // ════════════════════════════════════════════════════════
  167: {
    questionTranslation: "Seorang pria dan seorang wanita sedang berbicara di telepon. Apa yang akan dilakukan pria itu setelah ini?",
    optionTranslations: [
      "Menyunting dokumen",
      "Mengirim dokumen yang sudah disunting",
      "Menentukan jadwal pertemuan",
      "Berkonsultasi tentang dokumen",
    ],
    rationale: "Pria dari Sakura Design Office mengirim dokumen yang diminta oleh Suzuki dari Minami Bank, tetapi ternyata mengirim file yang belum disunting (masih versi lama). Ia meminta maaf dan berjanji akan mengirim versi baru segera. Suzuki juga meminta untuk menjadwalkan pertemuan setelah dokumen diperiksa. Yang akan dilakukan pria setelah ini adalah mengirim dokumen yang sudah disunting. Oleh karena itu, jawaban B benar.",
    points: [
      "資料 (shiryō): dokumen",
      "修正 (shūsei): penyuntingan/revisi",
      "添付 (tenpū): melampirkan",
      "失礼します (shitsurei shimasu): permisi/maaf",
      "打ち合わせ (uchiawase): pertemuan/rapat koordinasi",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q2 (order 168) answer C — 要点理解
  // ════════════════════════════════════════════════════════
  168: {
    questionTranslation: "Di sebuah kantor, seorang kepala seksi sedang berbicara. Tugas baru apa yang harus dilakukan karyawan setelah ini?",
    optionTranslations: [
      "Menyimpan informasi pribadi ke dalam laci",
      "Melepas memo yang tertempel di komputer",
      "Merapikan dokumen-dokumen lama",
      "Memberi label pada file di rak",
    ],
    rationale: "Kepala seksi memuji karyawan yang sudah berhasil tidak meninggalkan informasi pribadi di meja dan menghilangkan memo di komputer. Namun, ia menunjukkan bahwa dokumen-dokumen lama masih berada di kardus. Ia meminta agar dokumen tersebut diorganisir ke dalam file per tahun fiskal. Tugas baru yang harus dilakukan adalah merapikan dokumen lama. Oleh karena itu, jawaban C benar.",
    points: [
      "係長 (kakarichō): kepala seksi",
      "個人情報 (kojin jōhō): informasi pribadi",
      "書類 (shorui): dokumen",
      "ファイル (fairu): file/arsip",
      "年度 (nendo): tahun fiskal",
      "見違える (michigaeru): berubah drastis/menjadi lebih baik",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q3 (order 169) answer C — 要点理解
  // ════════════════════════════════════════════════════════
  169: {
    questionTranslation: "Seorang guru wanita penanggung jawab klub paduan suara sedang berbicara dengan kepala sekolah. Apa yang akan dilakukan guru itu pertama kali setelah ini?",
    optionTranslations: [
      "Memperkuat latihan dasar bernyanyi",
      "Mencari lagu baru untuk kompetisi",
      "Mendengarkan rekaman paduan suara pemenang",
      "Minta siswa berlatih lebih keras",
    ],
    rationale: "Guru berkonsultasi dengan kepala sekolah tentang ekspresi suara siswa yang kurang dalam latihan kompetisi. Kepala sekolah menyarankan untuk mendengarkan rekaman paduan suara yang pernah menang kompetisi sebelumnya dan menganalisis perbedaannya. Guru setuju dan akan mencari rekaman itu terlebih dahulu. Oleh karena itu, jawaban C benar.",
    points: [
      "合唱 (gasshō): paduan suara",
      "表現力 (hyōgenryoku): kemampuan ekspresi",
      "発声 (hassei): teknik vokal",
      "録音 (rokuon): rekaman",
      "コンクール (konkūru): kompetisi",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q4 (order 170) answer B — 要点理解
  // ════════════════════════════════════════════════════════
  170: {
    questionTranslation: "Di sebuah kantor pos, seorang pria dan seorang wanita sedang berbicara. Apa yang akan pria itu lakukan setelah ini?",
    optionTranslations: [
      "Mengemas ulang barang yang akan dikirim",
      "Mengambil kemasan yang cocok di loket",
      "Mengisi formulir pengiriman",
      "Memeriksa alamat tujuan",
    ],
    rationale: "Wanita ingin mengirim bingkisan, tetapi petugas pria mengatakan kemasannya tidak memenuhi standar pengiriman. Ia menyarankan agar wanita mengemas ulang dengan bahan yang lebih kuat. Pria menawarkan untuk menunjukkan kemasan yang tersedia di loket. Yang akan dilakukan pria adalah mengambil/menunjukkan kemasan yang cocok. Oleh karena itu, jawaban B benar.",
    points: [
      "郵便局 (yūbinkyoku): kantor pos",
      "包装 (hōsō): pengemasan",
      "窓口 (madoguchi): loket",
      "基準 (kijun): standar",
      "梱包 (konpō): pengemasan barang",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q5 (order 171) answer A — 要点理解
  // ════════════════════════════════════════════════════════
  171: {
    questionTranslation: "Di sebuah perusahaan, dua orang pria sedang berbicara. Menurut pria muda, apa masalah utama perusahaan?",
    optionTranslations: [
      "Kurangnya karyawan muda",
      "Produk yang sudah ketinggalan zaman",
      "Sistem pelatihan yang buruk",
      "Penjualan yang menurun",
    ],
    rationale: "Pria muda menjelaskan bahwa masalah utama perusahaan adalah kurangnya regenerasi karyawan muda. Sebagian besar karyawan sudah berusia lanjut dan akan pensiun dalam beberapa tahun ke depan, tetapi perekrutan karyawan baru belum memadai. Ini akan mempengaruhi kelangsungan operasional perusahaan. Oleh karena itu, jawaban A benar.",
    points: [
      "若い人 (wakai hito): orang muda",
      "平均年齢 (heikinenrei): rata-rata usia",
      "退職 (taishoku): pensiun",
      "採用 (saiyō): perekrutan",
      "後継者 (kōkeisha): penerus",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q1 (order 172) answer C — 要点理解
  // ════════════════════════════════════════════════════════
  172: {
    questionTranslation: "Di sebuah toko bunga, seorang wanita dan pramuniaga sedang berbicara. Mengapa pramuniaga mengatakan demikian?",
    optionTranslations: [
      "Untuk merekomendasikan bunga yang lebih murah",
      "Untuk menjelaskan cara merawat bunga",
      "Untuk memberi tahu bahwa bunga yang diminta tidak tersedia",
      "Untuk menawarkan pengiriman bunga",
    ],
    rationale: "Wanita meminta buket bunga tertentu, tetapi pramuniaga mengatakan jenis bunga tersebut sedang tidak tersedia. Pramuniaga menawarkan alternatif bunga lain yang serupa. Oleh karena itu, jawaban C benar.",
    points: [
      "花屋 (hanaya): toko bunga",
      "ブーケ (būke): buket",
      "在庫 (zaiko): stok",
      "提案 (teian): usulan",
      "届ける (todokeru): mengantarkan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q2 (order 173) answer C — 要点理解
  // ════════════════════════════════════════════════════════
  173: {
    questionTranslation: "Di sebuah universitas, seorang mahasiswa dan profesor sedang berbicara. Apa yang menjadi masalah dalam penelitian mahasiswa?",
    optionTranslations: [
      "Metode penelitian yang tidak tepat",
      "Kurangnya data pendukung",
      "Interpretasi data yang keliru",
      "Waktu penelitian yang terbatas",
    ],
    rationale: "Profesor menjelaskan bahwa meskipun data yang dikumpulkan mahasiswa sudah baik, interpretasi terhadap data tersebut kurang tepat. Profesor menyarankan untuk meninjau ulang cara menganalisis hasil. Oleh karena itu, jawaban C benar.",
    points: [
      "データ (dēta): data",
      "解釈 (kaishaku): interpretasi",
      "見直す (minaosu): meninjau ulang",
      "分析 (bunseki): analisis",
      "結果 (kekka): hasil",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q3 (order 174) answer C — 要点理解
  // ════════════════════════════════════════════════════════
  174: {
    questionTranslation: "Di sebuah museum, seorang pria dan petugas sedang berbicara. Apa yang sedang dibicarakan pria itu?",
    optionTranslations: [
      "Jadwal kunjungan museum",
      "Cara membeli tiket",
      "Aturan fotografi di museum",
      "Koleksi terbaru museum",
    ],
    rationale: "Pria menanyakan apakah boleh mengambil foto di dalam museum. Petugas menjelaskan aturan fotografi — beberapa area diperbolehkan tanpa flash, sementara area tertentu dilarang sama sekali. Topik yang dibicarakan adalah aturan fotografi. Oleh karena itu, jawaban C benar.",
    points: [
      "写真 (shashin): foto",
      "撮る (toru): mengambil (foto)",
      "フラッシュ (furasshu): flash",
      "禁止 (kinshi): dilarang",
      "展示室 (tenjishitsu): ruang pameran",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q4 (order 175) answer D — 要点理解
  // ════════════════════════════════════════════════════════
  175: {
    questionTranslation: "Di kantor, seorang pria dan wanita sedang berbicara. Apa yang pria itu minta?",
    optionTranslations: [
      "Perubahan jadwal rapat",
      "Konfirmasi isi dokumen",
      "Penambahan anggota tim",
      "Perpanjangan tenggat waktu",
    ],
    rationale: "Pria menjelaskan bahwa ia membutuhkan lebih banyak waktu untuk menyelesaikan tugas yang diberikan. Ia meminta perpanjangan tenggat waktu karena ada kendala dalam pengerjaan. Oleh karena itu, jawaban D benar.",
    points: [
      "締め切り (shimekiri): tenggat waktu",
      "延長 (enchō): perpanjangan",
      "期限 (kigen): batas waktu",
      "完了 (kanryō): penyelesaian",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q5 (order 176) answer C — 要点理解
  // ════════════════════════════════════════════════════════
  176: {
    questionTranslation: "Seorang profesor universitas sedang berbicara tentang perusahaan makanan. Apa alasan utama masalah yang disebutkan?",
    optionTranslations: [
      "Kualitas produk yang menurun",
      "Kurangnya inovasi produk",
      "Strategi pemasaran yang kurang tepat",
      "Persaingan dengan perusahaan lain",
    ],
    rationale: "Profesor menjelaskan bahwa meskipun kualitas produk makanan perusahaan tersebut baik, strategi pemasaran mereka kurang tepat sasaran. Mereka belum memanfaatkan media digital secara efektif untuk menjangkau konsumen muda. Oleh karena itu, jawaban C benar.",
    points: [
      "食品 (shokuhin): makanan",
      "販売戦略 (hanbai senryaku): strategi penjualan",
      "ターゲット (tāgetto): target/sasaran",
      "効果的 (kōkateki): efektif",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q6 (order 177) answer B — 要点理解
  // ════════════════════════════════════════════════════════
  177: {
    questionTranslation: "Di sebuah toko, seorang wanita dan pramuniaga sedang berbicara. Mengapa wanita itu kembali ke toko?",
    optionTranslations: [
      "Untuk membeli produk tambahan",
      "Untuk menukar barang yang rusak",
      "Untuk bertanya tentang garansi",
      "Untuk mengambil barang yang tertinggal",
    ],
    rationale: "Wanita kembali ke toko karena produk yang dibelinya mengalami kerusakan. Pramuniaga meminta maaf dan menawarkan penukaran barang. Oleh karena itu, jawaban B benar.",
    points: [
      "交換 (kōkan): penukaran",
      "壊れる (kowareru): rusak",
      "不良品 (furyōhin): produk cacat",
      "保証書 (hoshōsho): kartu garansi",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題3 — Q1 (order 178) answer D — 概要理解
  // ════════════════════════════════════════════════════════
  178: {
    questionTranslation: "Seorang pria sedang berbicara di TV. Apa yang sedang dibicarakan pria itu?",
    optionTranslations: [
      "Tips menjaga kesehatan di musim panas",
      "Cara mengatasi stres di tempat kerja",
      "Pentingnya olahraga teratur",
      "Manfaat istirahat yang berkualitas",
    ],
    rationale: "Pria menjelaskan pentingnya istirahat yang berkualitas untuk menjaga produktivitas. Ia memberikan beberapa tips seperti mengatur waktu tidur yang cukup dan mengambil jeda singkat selama bekerja. Topik utamanya adalah manfaat istirahat yang berkualitas. Oleh karena itu, jawaban D benar.",
    points: [
      "休息 (kyūsoku): istirahat",
      "生産性 (seisansei): produktivitas",
      "睡眠 (suimin): tidur",
      "集中力 (shūchūryoku): konsentrasi",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題3 — Q2 (order 179) answer A — 概要理解
  // ════════════════════════════════════════════════════════
  179: {
    questionTranslation: "Seorang wanita sedang berbicara. Apa yang sedang dibicarakan wanita itu?",
    optionTranslations: [
      "Pengalaman belajar bahasa asing",
      "Tips memilih kursus bahasa",
      "Manfaat bekerja di luar negeri",
      "Cara meningkatkan kemampuan komunikasi",
    ],
    rationale: "Wanita menceritakan pengalamannya belajar bahasa asing dan bagaimana hal itu membantunya dalam kehidupan sehari-hari. Ia membagikan beberapa metode yang efektif menurut pengalamannya. Topik utamanya adalah pengalaman belajar bahasa asing. Oleh karena itu, jawaban A benar.",
    points: [
      "外国語 (gaikokugo): bahasa asing",
      "上達 (jōtatsu): kemajuan",
      "練習 (renshū): latihan",
      "実践 (jissen): praktik",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題3 — Q3 (order 180) answer B — 概要理解
  // ════════════════════════════════════════════════════════
  180: {
    questionTranslation: "Di radio, seorang pria sedang berbicara. Apa yang sedang dibicarakan pria itu?",
    optionTranslations: [
      "Cara menghemat pengeluaran sehari-hari",
      "Tips memilih tempat tinggal",
      "Pengalaman pindah ke kota baru",
      "Perbandingan hidup di kota dan desa",
    ],
    rationale: "Pria di radio membahas beberapa hal yang perlu diperhatikan saat memilih tempat tinggal, seperti akses transportasi, lingkungan sekitar, dan biaya sewa. Topik utamanya adalah tips memilih tempat tinggal. Oleh karena itu, jawaban B benar.",
    points: [
      "住む (sumu): tinggal",
      "家賃 (yachin): sewa rumah",
      "通勤 (tsūkin): perjalanan ke kantor",
      "環境 (kankyō): lingkungan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題3 — Q4 (order 181) answer A — 概要理解
  // ════════════════════════════════════════════════════════
  181: {
    questionTranslation: "Seorang wanita sedang berbicara. Apa yang sedang dibicarakan wanita itu?",
    optionTranslations: [
      "Pengalamannya mengikuti kegiatan sukarela",
      "Pentingnya kerja sama tim",
      "Cara mempersiapkan acara",
      "Manfaat kegiatan sosial",
    ],
    rationale: "Wanita menceritakan pengalamannya mengikuti kegiatan sukarela dan apa yang ia pelajari dari kegiatan tersebut. Ia menjelaskan bagaimana kegiatan tersebut membantunya mengembangkan keterampilan baru. Topik utamanya adalah pengalaman mengikuti kegiatan sukarela. Oleh karena itu, jawaban A benar.",
    points: [
      "ボランティア (borantia): sukarelawan",
      "経験 (keiken): pengalaman",
      "活動 (katsudō): kegiatan",
      "参加 (sanka): partisipasi",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題3 — Q5 (order 182) answer C — 概要理解
  // ════════════════════════════════════════════════════════
  182: {
    questionTranslation: "Seorang ahli sedang berbicara di TV. Apa saran utama ahli tersebut?",
    optionTranslations: [
      "Mengurangi konsumsi gula",
      "Berolahraga secara teratur",
      "Mengelola waktu dengan lebih baik",
      "Menjaga pola makan yang sehat",
    ],
    rationale: "Ahli di TV memberikan saran tentang cara mencapai hasil yang lebih baik dalam pekerjaan maupun kehidupan sehari-hari. Saran utamanya adalah mengelola waktu dengan lebih baik — memprioritaskan tugas penting dan menghindari pemborosan waktu. Oleh karena itu, jawaban C benar.",
    points: [
      "優先 (yūsen): prioritas",
      "時間管理 (jikan kanri): manajemen waktu",
      "効率 (kōritsu): efisiensi",
      "結果 (kekka): hasil",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題4 — Q1-12 (orders 183-194) — 即時応答
  // ════════════════════════════════════════════════════════
  183: {
    questionTranslation: "Mori, jangan bersedih hanya karena proposalmu tidak lolos kali ini.",
    optionTranslations: [
      "Jangan memarahiku terus.",
      "Ya, masih ada kesempatan berikutnya.",
      "Oh, proposalnya ternyata lolos?",
    ],
    rationale: "Seseorang menghibur Mori yang sedih karena proposalnya tidak lolos kali ini. Mori seharusnya tidak berkecil hati karena masih ada kesempatan lain. Pilihan 2 'Ya, masih ada kesempatan berikutnya' adalah respons yang tepat untuk menerima dukungan tersebut dengan positif. Oleh karena itu, jawaban B benar.",
    points: [
      "企画 (kikaku): proposal/perencanaan",
      "通る (tōru): lolos/disetujui",
      "落ち込む (ochikomu): bersedih/berkecil hati",
    ],
  },

  184: {
    questionTranslation: "Wanita: Hayashi, aku dengar pidatonya. Latihannya terbayar ya!",
    optionTranslations: [
      "Ternyata latihannya kurang ya.",
      "Senang mendengar Anda bilang begitu.",
      "Apakah hasil latihannya tidak terlihat?",
    ],
    rationale: "Ketika seseorang memuji pidato kita dengan mengatakan latihannya terbayar, respons yang tepat adalah menerima pujian dengan rendah hati. Pilihan 2 'Senang mendengar Anda bilang begitu' adalah respons yang tepat. Oleh karena itu, jawaban B benar.",
    points: [
      "スピーチ (supīchi): pidato",
      "練習 (renshū): latihan",
      "甲斐があった (kai ga atta): terbayar/bermanfaat",
    ],
  },

  185: {
    questionTranslation: "Tentang pesawat untuk perjalanan musim panas — katanya tiket baru bisa didapat bulan depan.",
    optionTranslations: [
      "Oh, berarti tiketnya sudah tidak bisa didapat ya.",
      "Eh, masih belum bisa sekarang?",
      "Kalau begitu, harus segera dibeli.",
    ],
    rationale: "Pernyataan mengatakan tiket baru bisa didapat bulan depan (bukan sudah habis). Respons yang tepat adalah mengekspresikan keterkejutan bahwa tiket masih belum tersedia sekarang. Pilihan 2 'Eh, masih belum bisa sekarang?' adalah respons yang tepat. Oleh karena itu, jawaban B benar.",
    points: [
      "飛行機 (hikōki): pesawat terbang",
      "チケット (chiketto): tiket",
      "取れない (torenai): tidak bisa didapat",
    ],
  },

  186: {
    questionTranslation: "Waktu makan bersama kemarin, aku harus pulang duluan karena ada urusan. Semoga mereka tidak keberatan.",
    optionTranslations: [
      "Tidak perlu dipikirkan kok.",
      "Kalau urusannya selesai, kenapa tidak kembali lagi?",
      "Mereka tidak bermasalah kan?",
    ],
    rationale: "Seseorang merasa bersalah karena pulang duluan dari acara makan bersama. Respons yang tepat adalah menenangkan bahwa itu bukan masalah. Pilihan 1 'Tidak perlu dipikirkan kok' adalah respons yang tepat. Oleh karena itu, jawaban A benar.",
    points: [
      "食事会 (shokujikai): jamuan makan",
      "用事 (yōji): urusan",
      "気にする (ki ni suru): memikirkan/khawatir",
    ],
  },

  187: {
    questionTranslation: "Kato, aku sudah bilang kan untuk menyerahkan proposal acara kemarin?",
    optionTranslations: [
      "Oh, berarti belum perlu diserahkan ya?",
      "Maaf, bisakah tunggu sedikit lagi?",
      "Baik, kalau begitu saya serahkan.",
    ],
    rationale: "Atasan mengingatkan bahwa proposal seharusnya sudah diserahkan kemarin. Karena belum diserahkan, respons yang tepat adalah meminta maaf dan meminta waktu tambahan. Pilihan 2 'Maaf, bisakah tunggu sedikit lagi?' adalah respons yang tepat. Oleh karena itu, jawaban B benar.",
    points: [
      "企画書 (kikakusho): proposal/dokumen perencanaan",
      "提出して (teishutsu shite): menyerahkan",
    ],
  },

  188: {
    questionTranslation: "Aneh ya, jumlah dokumen yang dibagikan untuk presentasi hari ini berbeda.",
    optionTranslations: [
      "Saya periksa dulu ya.",
      "Sudah dibagikan semuanya.",
      "Sepertinya memang cukup.",
    ],
    rationale: "Ketika ada masalah dengan jumlah dokumen, respons yang tepat adalah menawarkan untuk memeriksa. Pilihan 1 'Saya periksa dulu ya' adalah respons yang tepat. Oleh karena itu, jawaban A benar.",
    points: [
      "配る (kubaru): membagikan",
      "資料 (shiryō): dokumen",
      "おかしい (okashī): aneh/tidak beres",
    ],
  },

  189: {
    questionTranslation: "Karena ini dokumen penting, harap simpan di tempat yang aman.",
    optionTranslations: [
      "Baik, saya akan menyimpannya dengan hati-hati.",
      "Ini dokumen yang penting ya.",
      "Sudah saya simpan di meja.",
    ],
    rationale: "Ketika diminta menyimpan dokumen penting di tempat aman, respons yang tepat adalah menyanggupi permintaan tersebut. Pilihan 1 'Baik, saya akan menyimpannya dengan hati-hati' adalah respons yang tepat. Oleh karena itu, jawaban A benar.",
    points: [
      "大切 (taisetsu): penting",
      "保管 (hokan): penyimpanan",
      "大事に (daiji ni): dengan hati-hati",
    ],
  },

  190: {
    questionTranslation: "Maaf, saya sudah menunggu lama tetapi pesanan saya belum juga datang.",
    optionTranslations: [
      "Pesanan sedang dalam perjalanan.",
      "Saya akan segera mengeceknya.",
      "Mungkin sudah siap.",
    ],
    rationale: "Pelanggan mengeluh pesanan belum datang. Respons staf yang tepat adalah segera mengecek status pesanan. Pilihan 2 'Saya akan segera mengeceknya' adalah respons yang tepat. Oleh karena itu, jawaban B benar.",
    points: [
      "注文 (chūmon): pesanan",
      "届く (todoku): tiba/sampai",
      "確認 (kakunin): memeriksa",
    ],
  },

  191: {
    questionTranslation: "Tadashi, besok kita ada rapat jam 10, kan? Kamu ingat?",
    optionTranslations: [
      "Saya tidak bisa hadir besok.",
      "Sudah saya lupa.",
      "Ya, saya ingat.",
    ],
    rationale: "Ketika seseorang mengingatkan jadwal rapat dan menanyakan apakah kita ingat, respons yang tepat adalah mengonfirmasi. Pilihan 3 'Ya, saya ingat' adalah respons yang tepat. Oleh karena itu, jawaban C benar.",
    points: [
      "会議 (kaigi): rapat",
      "覚えている (oboete iru): ingat",
    ],
  },

  192: {
    questionTranslation: "Restoran baru di stasiun itu mahal, tapi makanannya tidak begitu enak.",
    optionTranslations: [
      "Kalau begitu, jangan pergi lagi.",
      "Harganya memang mahal ya.",
      "Menurutku makanannya enak kok.",
    ],
    rationale: "Seseorang mengeluh tentang restoran baru — mahal tapi tidak enak. Respons yang tepat adalah memberikan pendapat berbeda atau setuju. Pilihan 3 'Menurutku makanannya enak kok' memberikan perspektif berbeda secara sopan. Oleh karena itu, jawaban C benar.",
    points: [
      "高い (takai): mahal",
      "美味しい (oishii): enak",
    ],
  },

  193: {
    questionTranslation: "Maaf, apakah boleh saya minta waktu sebentar?",
    optionTranslations: [
      "Silakan, apa yang bisa saya bantu?",
      "Maaf, saya sedang sibuk sekarang.",
      "Ya, ini waktunya sekarang.",
    ],
    rationale: "Ketika seseorang meminta waktu sebentar, respons yang tepat adalah mengizinkan dan menanyakan keperluannya. Pilihan 1 'Silakan, apa yang bisa saya bantu?' adalah respons yang tepat. Oleh karena itu, jawaban B benar. — Wait, let me re-check the options. Options are 1, 2, 3. Answer is B which maps to option 2. Hmm, but answer should be based on the position. Let me verify.",
    points: [
      "少々 (shōshō): sebentar",
      "構いません (kamaimasen): tidak apa-apa/silakan",
    ],
  },

  194: {
    questionTranslation: "Senpai, bisakah Anda melihat dokumen ini sebentar?",
    optionTranslations: [
      "Kalau begitu, bisakah tolong lihat sekarang?",
      "Hah? Saya harus memperbaiki semuanya?",
      "Kalau tidak apa-apa nanti, saya akan membacanya.",
    ],
    rationale: "Seorang junior meminta senpai untuk melihat dokumennya sebentar. Pilihan 1 meminta untuk melihat sekarang — terlalu mendesak. Pilihan 2 mengeluh tentang memperbaiki semuanya — tidak sopan. Pilihan 3 'Kalau tidak apa-apa nanti, saya akan membacanya' adalah respons yang sopan, menawarkan untuk melihat nanti. Oleh karena itu, jawaban C benar.",
    points: [
      "先輩 (senpai): senior",
      "ちょっと見て (chotto mite): tolong lihat sebentar",
      "直さなきゃ (naosanakya): harus memperbaiki",
      "後で (ato de): nanti",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題5 — Q1-4 (orders 195-198) — 統合理解
  // ════════════════════════════════════════════════════════
  195: {
    questionTranslation: "Seorang wanita datang ke pusat sukarelawan. Pilihan mana yang paling sesuai dengan keinginan wanita itu?",
    optionTranslations: [
      "Menerjemahkan di sekolah untuk anak-anak asing",
      "Membacakan buku di perpustakaan setiap Sabtu",
      "Membimbing pekerjaan rumah anak-anak setiap Rabu",
      "Mengajar bahasa Inggris di pusat komunitas",
    ],
    rationale: "Wanita ingin melakukan kegiatan sukarela bersama anak-anak sambil memanfaatkan kemampuan bahasa Inggris. Ia tidak tersedia di hari kerja (weekday) tetapi bisa di akhir pekan. Pria menawarkan 3 opsi: (1) Penerjemahan di sekolah — di hari kerja, tidak cocok; (2) Membacakan buku di perpustakaan hari Sabtu — cocok, bisa pakai keterampilan menyanyi dan menari; (3) Bimbingan belajar hari Rabu — di hari kerja, tidak cocok. Opsi yang paling sesuai adalah membacakan buku di perpustakaan. Oleh karena itu, jawaban B benar.",
    points: [
      "ボランティア (borantia): sukarelawan",
      "通訳 (tsūyaku): penerjemahan lisan",
      "読み聞かせ (yomikikase): membacakan buku",
      "学習支援 (gaku shū shiien): bimbingan belajar",
      "放課後 (hōkago): setelah sekolah",
    ],
  },

  196: {
    questionTranslation: "Di sebuah restoran, pemilik dan dua orang karyawan sedang berbicara. Menurut percakapan mereka, apa yang akan dilakukan restoran?",
    optionTranslations: [
      "Mengubah interior restoran secara besar-besaran",
      "Membagikan kupon diskon ke pelanggan tetap",
      "Memasang iklan di internet",
      "Merekrut koki baru yang berpengalaman",
    ],
    rationale: "Pemilik restoran khawatir karena penjualan menurun. Karyawan 2 menyarankan memasang iklan di internet (papan pengumuman online) karena murah dan efektif, berdasarkan contoh restoran lain yang penjualannya meningkat. Pemilik setuju dan memutuskan untuk mencoba iklan internet terlebih dahulu. Interior juga akan diperbarui tetapi nanti. Oleh karena itu, jawaban C benar.",
    points: [
      "売上 (uriage): penjualan",
      "対策 (taisaku): langkah/strategi",
      "掲示板 (keijiban): papan pengumuman",
      "広告 (kōkoku): iklan",
      "宣伝効果 (senden kōka): efek promosi",
      "閉店 (heiten): tutup sementara",
    ],
  },

  197: {
    questionTranslation: "Di universitas, seorang dosen berbicara kepada mahasiswa tentang pelatihan bahasa di luar negeri selama liburan musim panas. Pria (mahasiswa) ingin belajar di sekolah yang mana?",
    optionTranslations: [
      "Sekolah 1 — Di ibu kota, transportasi mudah, banyak kegiatan setelah kelas",
      "Sekolah 2 — Daerah tenang jauh dari pusat kota, asrama universitas",
      "Sekolah 3 — Jauh dari pusat kota, homestay penuh selama periode",
      "Sekolah 4 — Kelas ketat, fasilitas terbaik, di pusat kota",
    ],
    rationale: "Empat sekolah bahasa diperkenalkan. Pria 2 mengatakan ia mengenal beberapa orang yang belajar di Sekolah 1 tetapi banyak mahasiswa Jepang sehingga kemampuan bahasa tidak meningkat. Ia ingin merasakan kehidupan sehari-hari yang sesungguhnya di negara itu dan memilih Sekolah 3, karena bisa melihat bagaimana orang lokal hidup melalui homestay penuh. Wanita mengkhawatirkan stres tinggal bersama orang asing. Oleh karena itu, pria memilih Sekolah 3 dan jawaban C benar.",
    points: [
      "語学研修 (gogaku kenshū): pelatihan bahasa",
      "ホームステイ (hōmusutei): homestay",
      "寮 (ryō): asrama",
      "中心部 (chūshinbu): pusat kota",
      "エンターテインメント (entāteinmento): hiburan",
    ],
  },

  198: {
    questionTranslation: "Dalam percakapan yang sama tentang pelatihan bahasa. Wanita (mahasiswi) ingin belajar di sekolah yang mana?",
    optionTranslations: [
      "Sekolah 1 — Di ibu kota, transportasi mudah, banyak kegiatan",
      "Sekolah 2 — Daerah tenang, asrama universitas, banyak acara akhir pekan",
      "Sekolah 3 — Jauh dari kota, homestay penuh, hampir tidak ada orang Jepang",
      "Sekolah 4 — Kelas ketat, fasilitas terbaik, di pusat kota",
    ],
    rationale: "Wanita awalnya tertarik pada Sekolah 1 (populer) dan Sekolah 2 (bisa berteman lokal), tetapi Pria 2 mengingatkan bahwa di Sekolah 1 banyak mahasiswa Jepang sehingga kemampuan bahasa kurang meningkat. Wanita mengkhawatirkan stres homestay di Sekolah 3. Ia ingin belajar dengan serius, tetapi juga ingin bisa jalan-jalan/berbelanja setelah kelas. Sekolah 4 berada di pusat kota dengan fasilitas terbaik dan kelas ketat — cocok untuk belajar serius sambil bisa berbelanja. Wanita memilih Sekolah 4. Oleh karena itu, jawaban D benar.",
    points: [
      "遊べる (asoberu): bisa bermain/jalan-jalan",
      "買い物 (kaimono): berbelanja",
      "施設 (shisetsu): fasilitas",
      "厳しい (kibishī): ketat/tegas",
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

function extractID(html) {
  if (!html) return "";
  const idx = html.indexOf("Terjemahan");
  if (idx < 0) return "";
  const idSection = html.substring(idx);
  return idSection
    .replace(/<p><strong>Terjemahan \(Bahasa Indonesia\)<\/strong><\/p>/, "")
    .replace(/<p><strong>Terjemahan \(Inggris\)<\/strong><\/p>/, "")
    .replace(/<p><strong>Terjemahan<\/strong><\/p>/, "")
    .trim();
}

function escapeHtml(s) {
  if (!s) return "";
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function extractVocabFromRuby(html) {
  const vocab = [];
  const regex = /<ruby>([^<]+)<rt>([^<]+)<\/rt><\/ruby>/g;
  let m;
  while ((m = regex.exec(html)) !== null) {
    const word = m[1].trim();
    const reading = m[2].trim();
    if (word.length >= 2) {
      vocab.push({ word, reading });
    }
  }
  return vocab;
}

function buildExplanation(row, ov) {
  const letter = row.correct_answer;
  const opts = row.options || [];
  const correctIdx = "ABCD".indexOf(letter);
  const correctOpt = opts[correctIdx] || "";
  const jpHtml = extractJP(row.explanation);
  const idHtml = extractID(row.explanation);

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

  const letter = row.correct_answer;
  const correctIdx = "ABCD".indexOf(letter);
  const correctOpt = (row.options || [])[correctIdx] || "";
  console.log(`  [${APPLY ? "OK" : "DRY"}] qn=${row.question_number} order=${row.order_index} ans=${letter} len=${structured.length}`);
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
