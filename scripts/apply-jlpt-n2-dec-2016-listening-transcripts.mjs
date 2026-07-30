import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Dec 2016 — listening-structured-v1
//  32 questions: 5 questions × 2 (問題1) + 6 questions × 2 (問題2+3) 
//              + 12 questions (問題4) + 4 questions (問題5)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-december-2016/";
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
console.log(`Found ${rows.length} questions for Dec 2016 N2`);

// ─── Overrides keyed by order_index ───
// Each override provides: questionTranslation, optionTranslations, rationale, points
// The existing Japanese transcript and Indonesian translation are extracted from explanation_id

const overrides = {
  // ════════════════════════════════════════════════════════
  //  問題1 — Q1 (order 269) answer A — 課題理解
  // ════════════════════════════════════════════════════════
  269: {
    questionTranslation: "Di sebuah perusahaan, seorang kepala seksi dan seorang pria sedang berbicara. Apa yang akan dilakukan pria itu selanjutnya?",
    optionTranslations: [
      "Membuat notulensi rapat minggu lalu",
      "Memasukkan hasil survei",
      "Menelepon Pak Hayashi",
      "Membuat materi presentasi",
    ],
    rationale: "Dalam percakapan, kepala seksi meminta pria itu untuk menggantikan Hayashi yang tidak masuk karena anaknya demam. Tugas pertama yang diberikan adalah merangkum notulensi rapat minggu lalu untuk digunakan dalam rapat besok. Pria itu menjawab \"はい\" (baik) dan langsung menyanggupi. Pekerjaan input hasil survei yang sedang dikerjakannya akan dialihkan ke orang lain. Oleh karena itu, jawaban A benar.",
    points: [
      "課長 (kachō): kepala seksi",
      "まとめる (matomeru): merangkum/menyusun",
      "代わりに (kawari ni): sebagai pengganti",
      "調査結果 (chōsa no kekka): hasil survei",
      "入力 (nyūryoku): input/memasukkan data",
      "共有フォルダ (kyōyū forudā): folder bersama/shared folder",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q2 (order 270) answer B — 課題理解
  // ════════════════════════════════════════════════════════
  270: {
    questionTranslation: "Di pintu gerbang tiket stasiun, seorang wanita dan petugas stasiun sedang berbicara. Berapa wanita itu membayar di sini sekarang?",
    optionTranslations: ["2000 yen", "1000 yen", "900 yen", "100 yen"],
    rationale: "Wanita itu kehilangan tiket dan naik dari Stasiun Yamakawa. Petugas menghitung: tiket dari Yamakawa seharusnya 900 yen, tetapi karena tiket hilang, ia harus membayar harga tiket baru ditambah biaya kehilangan. Totalnya adalah 1000 yen. Oleh karena itu, jawaban B benar.",
    points: [
      "切符 (kippu): tiket",
      "なくしてしまった (nakushite shimatta): kehilangan (tidak sengaja)",
      "改札口 (kaisatsuguchi): pintu gerbang tiket",
      "駅員 (ekiin): petugas stasiun",
      "払う (harau): membayar",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q3 (order 271) answer B — 課題理解
  // ════════════════════════════════════════════════════════
  271: {
    questionTranslation: "Di kampus, seorang mahasiswa dan mahasiswi sedang berbicara. Apa yang akan dilakukan mahasiswa itu pertama-tama setelah ini?",
    optionTranslations: [
      "Melihat pengumuman di tempat parkir sepeda",
      "Mempersiapkan formulir pengajuan di universitas",
      "Pergi ke kantor pemerintah untuk mengajukan formulir",
      "Fotokopi kartu mahasiswa di kantor pemerintah",
    ],
    rationale: "Mahasiswa itu ingin mendaftarkan tempat parkir sepeda dan perlu menyiapkan formulir pengajuan di universitas terlebih dahulu sebelum pergi ke kantor pemerintah. Mahasiswi menyarankan untuk melihat pengumuman di tempat parkir terlebih dahulu, tetapi mahasiswa memutuskan untuk langsung menyiapkan formulir. Oleh karena itu, jawaban B benar.",
    points: [
      "駐輪場 (chūrinjō): tempat parkir sepeda",
      "申請書 (shinseisho): formulir pengajuan",
      "市役所 (shiyakusho): kantor pemerintah kota",
      "張り紙 (harigami): pengumuman/tempelan",
      "準備 (junbi): persiapan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q4 (order 272) answer D — 課題理解
  // ════════════════════════════════════════════════════════
  272: {
    questionTranslation: "Seorang wanita dan pria sedang berbicara. Apa yang akan dilakukan wanita itu setelah ini?",
    optionTranslations: [
      "Mencari toko di internet",
      "Meminjam alat dari Pak Kimura",
      "Membeli alat di toko perlengkapan outdoor",
      "Mengikuti kursus untuk pemula",
    ],
    rationale: "Wanita itu berencana untuk kemping untuk pertama kalinya dan membutuhkan peralatan. Pria itu menyarankan untuk meminjam alat dari Pak Kimura, tetapi wanita itu memutuskan untuk mengikuti kursus untuk pemula terlebih dahulu karena belum tahu cara menggunakan peralatan. Oleh karena itu, jawaban D benar.",
    points: [
      "初心者 (shoshinsha): pemula",
      "アウトドア (autodoa): outdoor",
      "道具 (dōgu): alat/peralatan",
      "講座 (kōza): kursus/kuliah",
      "参加する (sanka suru): berpartisipasi/mengikuti",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q5 (order 273) answer C — 課題理解
  // ════════════════════════════════════════════════════════
  273: {
    questionTranslation: "Di sebuah perusahaan, seorang pria dan wanita sedang berbicara. Apa yang harus diperiksa wanita itu?",
    optionTranslations: [
      "Memeriksa situasi manajemen di pabrik",
      "Mendengarkan situasi kapasitas kontrak",
      "Mendengarkan situasi di perusahaan pengiriman",
      "Memeriksa situasi penyimpanan di gudang",
    ],
    rationale: "Pria itu menjelaskan ada masalah dengan pengiriman barang dan meminta wanita untuk menghubungi perusahaan pengiriman untuk mengetahui situasi terkini. Oleh karena itu, jawaban C benar.",
    points: [
      "運送会社 (unsō gaisha): perusahaan pengiriman",
      "工場 (kōjō): pabrik",
      "契約 (keiyaku): kontrak/perjanjian",
      "倉庫 (sōko): gudang",
      "保管 (hokan): penyimpanan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q1 (order 274) answer C — 要点理解
  // ════════════════════════════════════════════════════════
  274: {
    questionTranslation: "Seorang mahasiswa dan mahasiswi sedang berbicara. Apa tujuan polisi datang ke rumah mahasiswa itu?",
    optionTranslations: [
      "Untuk menyelidiki kejadian yang terjadi di sekitar",
      "Untuk memberitahu tempat evakuasi saat bencana",
      "Untuk mengetahui siapa yang tinggal di mana",
      "Untuk menyapa penduduk di wilayah tanggung jawab",
    ],
    rationale: "Dalam percakapan, mahasiswa menceritakan bahwa polisi datang bertanya apakah ia tinggal sendiri dan apakah ada keluarga yang tinggal bersama. Polisi menjelaskan bahwa hal ini dilakukan untuk memastikan keselamatan penduduk jika terjadi kebakaran atau bencana. Jadi tujuannya adalah untuk mengetahui siapa yang tinggal di mana demi keselamatan. Oleh karena itu, jawaban C benar.",
    points: [
      "警察官 (keisatsukan): polisi",
      "一人暮らし (hitoriguri): hidup sendiri",
      "災害 (saigai): bencana",
      "避難 (hinan): evakuasi",
      "住民 (jūmin): penduduk",
      "確認 (kakunin): konfirmasi/memastikan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q2 (order 275) answer B — 要点理解
  // ════════════════════════════════════════════════════════
  275: {
    questionTranslation: "Dalam seminar penelitian, seorang mahasiswi dan profesor sedang berbicara. Menurut profesor, apa yang bermasalah dalam presentasi mahasiswi itu?",
    optionTranslations: [
      "Tidak tenang karena gugup",
      "Alur penyampaian presentasi kurang tepat",
      "Suara kecil sehingga sulit didengar",
      "Respons terhadap pertanyaan kurang baik",
    ],
    rationale: "Profesor menjelaskan bahwa meskipun secara keseluruhan presentasi sudah cukup baik, dari segi alur seharusnya dimulai dari gambaran umum terlebih dahulu, baru masuk ke metode dan hasil secara lebih rinci. Profesor juga mengatakan volume suara sudah pas dan respons terhadap pertanyaan sudah menyenangkan. Jadi yang bermasalah adalah alur penyampaian. Oleh karena itu, jawaban B benar.",
    points: [
      "研究発表 (kenkyū happyō): presentasi penelitian",
      "表情 (hyōjou): ekspresi wajah",
      "落ち着く (ochitsuku): tenang",
      "流れ (nagare): alur",
      "概要 (gaiyō): gambaran umum",
      "詳細 (shōsai): detail",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q3 (order 276) answer A — 要点理解
  // ════════════════════════════════════════════════════════
  276: {
    questionTranslation: "Seorang pria dan seorang wanita sedang berbicara. Mengapa wanita itu memutuskan menunda pembukaan kafe?",
    optionTranslations: [
      "Karena jumlah staf belum lengkap",
      "Karena renovasi toko belum selesai",
      "Karena menu belum ditentukan",
      "Karena pesanan peralatan makan belum tiba",
    ],
    rationale: "Wanita bernama Maeda menjelaskan bahwa ia masih merekrut karyawan tetapi belum mencapai jumlah yang dibutuhkan, terutama yang bisa kerja sore hingga malam. Konstruksi toko memang sempat terlambat tapi sudah selesai tepat waktu. Karena kekurangan staf tersebut, pembukaan kafe ditunda satu bulan. Alasan utama penundaan adalah staf belum lengkap. Oleh karena itu, jawaban A benar.",
    points: [
      "カフェ (kafe): kafe",
      "オープン (ōpun): buka/grand opening",
      "従業員 (jūgyōin): karyawan",
      "募集 (boshū): rekrutmen",
      "工事 (kōji): renovasi/konstruksi",
      "届く (todoku): tiba/sampai",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q4 (order 277) answer B — 要点理解
  // ════════════════════════════════════════════════════════
  277: {
    questionTranslation: "Di kampus saat istirahat, seorang mahasiswa dan mahasiswi sedang berbicara. Mengapa mahasiswi itu terlihat melamun?",
    optionTranslations: [
      "Untuk memikirkan sesuatu",
      "Untuk menata isi pikiran",
      "Untuk mengistirahatkan otak",
      "Untuk merilekskan tubuh",
    ],
    rationale: "Mahasiswi menjelaskan bahwa ia melihat di TV bahwa melamun (menutup mata selama 5 menit tanpa memikirkan apa pun) membantu menata informasi di otak dan membuat ingatan lebih mudah menetap. Setelah kelas sebelumnya, ia menjejalkan banyak pengetahuan sampai kepalanya berantakan, jadi ia langsung mencoba metode 'melamun' itu. Alasannya adalah untuk menata isi pikiran. Oleh karena itu, jawaban B benar.",
    points: [
      "ぼんやりする (bon'yari suru): melamun/melongo",
      "整理 (seiri): mengatur/menata",
      "記憶が定着する (kioku ga teichaku suru): ingatan menetap",
      "ごちゃごちゃ (gogochagocha): berantakan",
      "リラックス (rirakkusu): rileks",
      "脳 (nō): otak",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q5 (order 278) answer D — 要点理解
  // ════════════════════════════════════════════════════════
  278: {
    questionTranslation: "Di sebuah universitas, seorang profesor sedang berbicara. Menurut profesor, apa masalah penelitian dasar saat ini?",
    optionTranslations: [
      "Penelitian yang langsung berguna untuk masyarakat sedikit",
      "Kerja sama dengan industri menjadi sulit didapat",
      "Terlalu lama hingga penelitian dapat diaplikasikan",
      "Penelitian dasar tidak lagi diprioritaskan",
    ],
    rationale: "Profesor menjelaskan bahwa masalah penelitian dasar saat ini adalah penelitian dasar tidak lagi diprioritaskan karena fokus pada penelitian yang langsung dapat diaplikasikan. Oleh karena itu, jawaban D benar.",
    points: [
      "基礎研究 (kiso kenkyū): penelitian dasar",
      "実用化 (jitsuyōka): aplikasi/penerapan",
      "産業界 (sangyōkai): industri",
      "協力 (kyōryoku): kerja sama",
      "重視 (jūshi): memprioritaskan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q6 (order 279) answer A — 要点理解
  // ════════════════════════════════════════════════════════
  279: {
    questionTranslation: "Di toko alat pencahayaan, seorang pramuniaga sedang menjelaskan produk baru. Fitur apa yang dimiliki produk ini?",
    optionTranslations: [
      "Bisa mengatur waktu lampu menyala",
      "Lampu menyala saat mendeteksi gerakan",
      "Bisa mengatur kecerahan lampu secara detail",
      "Kecerahan lampu berubah sesuai cahaya luar",
    ],
    rationale: "Pramuniaga menjelaskan bahwa lampu ini dirancang untuk keamanan rumah — dengan mengatur timer, lampu dalam ruangan bisa menyala dan mati pada waktu yang biasa, sehingga rumah tidak terlihat kosong saat ditinggal. Lampu luar biasanya pakai detektor gerakan, dan lampu dalam biasanya fokus hemat energi. Produk ini berbeda karena fokus keamanan dalam ruangan. Fitur utamanya adalah pengatur waktu. Oleh karena itu, jawaban A benar.",
    points: [
      "照明器具 (shōmei kigu): alat pencahayaan",
      "電気 (denki): lampu/listrik",
      "設定 (settei): pengaturan",
      "留守 (rusu): tidak di rumah",
      "反応 (hannō): respons/reaksi",
      "明るさ (akarusa): kecerahan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題3 — Q1 (order 280) answer B — 概要理解
  // ════════════════════════════════════════════════════════
  280: {
    questionTranslation: "Di radio, seorang pria sedang berbicara. Apa yang sedang dibicarakan pria itu?",
    optionTranslations: [
      "Cara membungkus barang dengan indah menggunakan washi",
      "Asal usul dan sejarah origami",
      "Alasan origami diperkenalkan dalam pendidikan",
      "Proses pembuatan washi",
    ],
    rationale: "Pria menceritakan pengalamannya mengunjungi toko khusus washi (kertas tradisional Jepang) dan melihat karya origami yang indah. Ia menjelaskan bahwa origami bermula sekitar 1000 tahun lalu sebagai cara membungkus hadiah dengan washi, lalu berkembang menjadi permainan anak-anak seiring harga washi yang lebih murah, dan kini dimasukkan ke pendidikan anak. Topik utamanya adalah asal usul dan sejarah origami. Oleh karena itu, jawaban B benar.",
    points: [
      "和紙 (washi): kertas tradisional Jepang",
      "折り紙 (origami): seni melipat kertas",
      "千年 (sennen): seribu tahun",
      "贈り物 (okurimono): hadiah",
      "包む (tsutsumu): membungkus",
      "工夫する (kufū suru): mengembangkan/mencari cara",
      "出版される (shuppan saru): diterbitkan",
      "教育現場 (kyōiku genba): lingkungan pendidikan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題3 — Q2 (order 281) answer A — 概要理解
  // ════════════════════════════════════════════════════════
  281: {
    questionTranslation: "Dalam rapat departemen perencanaan sebuah perusahaan, seorang wanita sedang berbicara. Apa yang sedang dibicarakan wanita itu?",
    optionTranslations: [
      "Arah pengembangan produk berdasarkan hasil survei",
      "Metode survei terhadap wanita pekerja",
      "Kinerja penjualan sampo",
      "Efek penghilang stres dari produk baru",
    ],
    rationale: "Wanita mempresentasikan hasil survei tentang stres dan aroma pada wanita pekerja usia 20-50 tahun. Hasilnya menunjukkan bahwa wanita yang mengalami stres cenderung memilih sampo berdasarkan aroma. Ia mengusulkan pengembangan sampo baru dengan aroma relaksasi untuk menarik wanita pekerja. Topik utamanya adalah arah pengembangan produk berdasarkan hasil survei. Oleh karena itu, jawaban A benar.",
    points: [
      "企画部 (kikakubu): departemen perencanaan",
      "アンケート調査 (ankēto chōsa): survei kuesioner",
      "ストレス (sutoresu): stres",
      "香り (kaori): aroma/wangi",
      "リラックス効果 (rirakkusu kōka): efek relaksasi",
      "販売数 (hanbaisū): jumlah penjualan",
      "アピール (apīru): menarik minat",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題3 — Q3 (order 282) answer C — 概要理解
  // ════════════════════════════════════════════════════════
  282: {
    questionTranslation: "Di kelas pengasuhan anak, seorang pria sedang berbicara. Apa yang sedang dibicarakan pria itu?",
    optionTranslations: [
      "Peran buku bergambar dalam pengasuhan anak",
      "Alasan anak-anak menyukai buku bergambar",
      "Cara memilih buku bergambar sesuai tahap pertumbuhan",
      "Pentingnya cerita dalam buku bergambar",
    ],
    rationale: "Pria menjelaskan cara memilih buku bergambar (絵本) sesuai tahap pertumbuhan anak: (1) Bayi — buku dengan warna, bentuk, dan irama; (2) Anak yang mulai besar — buku yang mengajarkan salam dan sopan santun; (3) Anak dengan kemampuan pemahaman lebih tinggi — buku dengan cerita yang menarik. Topik utamanya adalah cara memilih buku bergambar sesuai tahap pertumbuhan. Oleh karena itu, jawaban C benar.",
    points: [
      "子育て (kosodate): pengasuhan anak",
      "絵本 (ehon): buku bergambar",
      "欠かせない (kakasenai): tidak bisa ditinggalkan/sangat penting",
      "成長 (seichō): pertumbuhan",
      "理解力 (rikaichiryoku): kemampuan pemahaman",
      "ストーリー (sutōrī): cerita/alur",
      "親子で (oyako de): bersama anak",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題3 — Q4 (order 283) answer A — 概要理解
  // ════════════════════════════════════════════════════════
  283: {
    questionTranslation: "Di radio, seorang wanita sedang berbicara. Apa yang sedang diperkenalkan wanita itu?",
    optionTranslations: [
      "Cara memasukkan olahraga ke dalam kehidupan sehari-hari",
      "Cara menikmati olahraga",
      "Cara menghilangkan waktu yang terbuang",
      "Cara menyegarkan diri",
    ],
    rationale: "Wanita menjelaskan bahwa meskipun olahraga harian penting untuk kesehatan, banyak orang kesulitan konsisten. Ia menyarankan perubahan kecil dalam kehidupan sehari-hari yang setara dengan olahraga ringan — misalnya mengurangi waktu duduk 30 menit, berjalan kaki menggantikan menonton TV, atau window shopping menggantikan ngobrol di kafe. Topik utamanya adalah cara memasukkan olahraga ke dalam kehidupan sehari-hari. Oleh karena itu, jawaban A benar.",
    points: [
      "運動 (undō): olahraga",
      "同等の効果 (dōtō no kōka): efek yang setara",
      "日常生活 (nichijō seikatsu): kehidupan sehari-hari",
      "散歩 (sanpo): jalan-jalan",
      "見直す (minaosu): mengevaluasi ulang",
      "ウィンドウショッピング: window shopping",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題3 — Q5 (order 284) answer B — 概要理解
  // ════════════════════════════════════════════════════════
  284: {
    questionTranslation: "Di sekolah dasar, seorang guru sedang berbicara kepada orang tua murid. Apa yang dijelaskan guru?",
    optionTranslations: [
      "Jadwal ujian semester depan",
      "Aturan keselamatan saat liburan musim panas",
      "Kegiatan ekstrakurikuler baru",
      "Hasil belajar semester ini",
    ],
    rationale: "Guru mengingatkan orang tua tentang keselamatan anak selama liburan musim panas. Setiap tahun ada anak yang cedera saat berlibur di laut atau gunung. Guru menyarankan orang tua untuk membuat aturan bermain bersama anak — misalnya pemanasan sebelum berenang, bermain dekat pantai agar tidak terseret arus, dan aturan keselamatan di gunung. Topik utamanya adalah aturan keselamatan saat liburan musim panas. Oleh karena itu, jawaban B benar.",
    points: [
      "夏休み (natsuyasumi): liburan musim panas",
      "海水浴 (kaisuiyoku): berenang di laut",
      "登山 (tozan): mendaki gunung",
      "怪我 (kega): cedera",
      "台無し (dainashi): rusak/hancur",
      "ルール (rūru): aturan",
      "砂浜 (sunahama): pantai berpasir",
      "沖 (oki): laut lepas/tengah laut",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題4 — Q1-Q12 (orders 285-296) — 即時応答
  //  These have 3 options (A/B/C), shorter transcripts
  //  Question = statement/question from speaker; options = 3 possible responses
  // ════════════════════════════════════════════════════════
  285: {
    questionTranslation: "Direktur, setelah saya memeriksa perlengkapan bencana di kantor, ternyata banyak sekali yang kurang.",
    optionTranslations: [
      "Oh, jadi ternyata tidak ada yang kurang ya.",
      "Oh, ternyata kurang satu.",
      "Eh, banyak sekali yang kurang?",
    ],
    rationale: "Pembicara menyatakan bahwa perlengkapan bencana di kantor banyak yang kurang. Respons yang tepat adalah menunjukkan keterkejutan atas jumlahnya yang banyak. Pilihan C (\"え、足りないもの、そんなにあった？\") mengekspresikan keterkejutan yang sesuai dengan konteks. Pilihan A justru menyatakan tidak ada yang kurang (bertentangan), dan B menyatakan hanya kurang satu (tidak sesuai dengan \"だらけ\").",
    points: [
      "防災グッズ (bōsai guzzu): perlengkapan bencana",
      "足りない (tarinai): kurang/tidak cukup",
      "だらけ (darake): penuh dengan/banyak sekali",
      "確認する (kakunin suru): memeriksa/mengonfirmasi",
    ],
  },

  286: {
    questionTranslation: "Stasiun depan, restoran yang populer itu — kemarin aku sudah coba pergi, tapi rasanya tidak sebagus yang diharapkan.",
    optionTranslations: [
      "Eh? Padahal aku sudah mengharapkannya lho.",
      "Oh, makanya ramai ya.",
      "Eh? Kenapa bisa populer ya.",
    ],
    rationale: "Pembicara menyampaikan kekecewaan karena rasa restoran tidak sesuai harapan. Respons yang sesuai adalah menunjukkan keheranan tentang mengapa restoran itu tetap populer meskipun rasanya biasa. Pilihan C (\"ええ？何で人気があるんだろう\") adalah respons yang paling tepat karena menanggapi kekecewaan dengan keheranan. Pilihan A salah karena konteksnya bukan tentang harapan. Pilihan B salah karena tidak menjawab dengan tepat.",
    points: [
      "人気 (ninki): populer/terkenal",
      "期待 (kitai): harapan/ekspektasi",
      "味 (aji): rasa",
      "込む (komu): ramai/penuh",
    ],
  },

  287: {
    questionTranslation: "Pak Yamada, survei internal perusahaan — sudah didapat jawaban dari semua orang kecuali Pak Yamada.",
    optionTranslations: [
      "Pak Yamada, cepat juga ya jawabannya.",
      "Pak Yamada, katanya belum menjawab.",
      "Pak Yamada yang mengumpulkan semua jawaban ya.",
    ],
    rationale: "Pembicara memberitahu bahwa semua orang sudah menjawab survei kecuali Pak Yamada. Konteksnya mengimplikasikan Pak Yamada belum menjawab. Respons yang tepat adalah mengonfirmasi hal tersebut. Pilihan B (\"山田さん、答えてないの\") secara tepat menyampaikan informasi bahwa Pak Yamada belum menjawab. Pilihan A salah karena konteksnya bukan tentang cepat. Pilihan C salah karena tidak sesuai konteks.",
    points: [
      "社内アンケート (sha-nai ankēto): survei internal perusahaan",
      "全員 (zenin): semua orang",
      "回答 (kaitō): jawaban/respond",
      "除く (nozoku): mengecualikan",
    ],
  },

  288: {
    questionTranslation: "Pak Sato, shift kerja hari Minggu — bisakah kamu tukar jadwal denganku?",
    optionTranslations: [
      "Tidak masalah sih.",
      "Eh? Aku belum menukar jadwal lho.",
      "Aku, tidak ada yang minta tolong.",
    ],
    rationale: "Pembicara meminta tolong untuk bertukar jadwal kerja hari Minggu. Respons yang tepat adalah menunjukkan kesediaan atau ketidakbersediaan. Pilihan A (\"別にかまいませんけど\") menunjukkan kesediaan yang sopan. Pilihan B dan C tidak menjawab permintaan dengan tepat — B membantah sudah menukar (konteks berbeda), dan C menyatakan tidak ada yang meminta (konteks berbeda).",
    points: [
      "バイト (baito): kerja paruh waktu",
      "時間変える (jikan kaeru): menukar waktu/shift",
      "わけにいかない (wake ni ikanai): tidak bisa/tidak memungkinkan",
      "別に (betsu ni): tidak khusus/tidak masalah",
    ],
  },

  289: {
    questionTranslation: "Kemarin, untuk pertama kalinya aku nonton pertunjukan teater di gedung pertunjukan, dan rasanya ingin sekali pergi lagi.",
    optionTranslations: [
      "Apa yang sudah menumpuk?",
      "Kamu sudah pergi lagi?",
      "Sampai begitu terkesannya?",
    ],
    rationale: "Pembicara mengungkapkan betapa terkesannya dengan pertunjukan teater hingga ingin pergi lagi. Respons yang tepat adalah menanggapi ekspresi kekaguman tersebut. Pilihan C (\"そんなに感動したの？\") dengan tepat menanggapi perasaan terkesan yang diungkapkan. Pilihan A salah karena salah memahami \"たまらない\" (tidak bisa ditahan → ingin sekali). Pilihan B salah karena konteksnya bukan tentang sudah pergi lagi.",
    points: [
      "劇場 (gekijō): gedung pertunjukan/teater",
      "芝居 (shibai): pertunjukan/drama",
      "たまらない (tamaranai): tidak tahan/sangat sekali",
      "感動する (kandō suru): terharu/terkesan",
    ],
  },

  290: {
    questionTranslation: "Pak Kepala Seksi, printer sudah saya bawa ke tempat perbaikan, tapi katanya harus beli yang baru.",
    optionTranslations: [
      "Ya sudah, beli yang baru saja.",
      "Beli baru tidak perlu katanya?",
      "Kalau begitu, minta diperbaiki saja.",
    ],
    rationale: "Staf melaporkan bahwa printer tidak bisa diperbaiki dan harus dibeli baru. Respons yang tepat adalah menerima keputusan tersebut. Pilihan A (\"じゃ、新しいの、買わなきゃね\") menerima situasi dan menindaklanjuti dengan membeli baru. Pilihan B salah karena mempertanyakan keputusan yang sudah jelas. Pilihan C salah karena sudah dinyatakan tidak bisa diperbaiki.",
    points: [
      "プリンター (purintā): printer",
      "修理 (shūri): perbaikan",
      "買い替える (kaikaeru): membeli pengganti",
      "しかない (shika nai): tidak ada pilihan lain selain",
    ],
  },

  291: {
    questionTranslation: "Kim-san, laporan sudah saya periksa. Kalau angkanya saja diperbaiki, tidak ada masalah.",
    optionTranslations: [
      "Bagian selain angka, di mana ya?",
      "Saya akan segera memperbaikinya.",
      "Senangnya tidak ada masalah.",
    ],
    rationale: "Pembicara memberitahu bahwa laporan sudah diperiksa dan hanya perlu memperbaiki angka. Respons yang tepat adalah menunjukkan kesediaan untuk memperbaiki. Pilihan B (\"すぐに訂正します\") adalah respons yang tepat — langsung menyanggupi untuk memperbaiki. Pilihan A salah karena menanyakan hal yang tidak relevan. Pilihan C salah karena masalah belum selesai (angka belum diperbaiki).",
    points: [
      "レポート (repōto): laporan",
      "数字 (sūji): angka",
      "直す (naosu): memperbaiki",
      "訂正する (teisei suru): mengoreksi",
    ],
  },

  292: {
    questionTranslation: "Ruang rapat ini, mungkin karena warna dindingnya diubah, jadi terlihat lebih luas ya.",
    optionTranslations: [
      "Baik, saya akan mencobanya.",
      "Benar, mengubahnya itu tepat ya.",
      "Justru karena warnanya terlihat sempit?",
    ],
    rationale: "Pembicara mengamati bahwa ruang rapat terlihat lebih luas setelah warna dinding diubah. Respons yang tepat adalah menyetujui observasi tersebut. Pilihan B (\"本当、変えて正解ですね\") menyetujui bahwa mengubah warna adalah keputusan yang tepat. Pilihan A tidak relevan karena tidak ada yang perlu dicoba. Pilihan C justru berlawanan dengan pernyataan.",
    points: [
      "壁 (kabe): dinding",
      "色 (iro): warna",
      "変える (kaeru): mengubah",
      "正解 (seikai): jawaban benar/keputusan tepat",
      "広く見える (hirokumu mieru): terlihat luas",
    ],
  },

  293: {
    questionTranslation: "Apartemen ini, dari segi tata ruang dan fasilitas, dengan harga sewa segini, luar biasa ya.",
    optionTranslations: [
      "Benar, harga sewanya agak ya...",
      "Kondisi sebagus ini, tidak ada yang lain kan.",
      "Kalau begitu, ayo kita pasrah saja.",
    ],
    rationale: "Pembicara memuji apartemen dari segi tata ruang, fasilitas, dan harga sewa. Respons yang tepat adalah menyetujui bahwa kondisi tersebut sangat bagus. Pilihan B (\"こんないい条件、ほかにないよね\") menyetujui bahwa apartemen dengan kondisi seperti itu sulit ditemukan di tempat lain. Pilihan A justru mengkritik harga (bertentangan). Pilihan C tidak relevan.",
    points: [
      "間取り (madori): tata ruang/denah",
      "設備 (setsubi): fasilitas",
      "家賃 (yachin): harga sewa",
      "条件 (jōken): kondisi/syarat",
      "言うことなし (iu koto nashi): luar biasa/tidak ada celah",
    ],
  },

  294: {
    questionTranslation: "Minggu ini jadwal kerjanya sangat padat, jadi bosan deh.",
    optionTranslations: [
      "Kelihatan sibuk, tapi jangan dipaksa ya.",
      "Jadwalnya belum ditentukan?",
      "Minggu ini tidak ada kerjaan ya.",
    ],
    rationale: "Pembicara mengeluh tentang jadwal kerja yang sangat padat. Respons yang tepat adalah menunjukkan empati. Pilihan A (\"忙しそうだけど、無理しないようにね\") menunjukkan kepedulian dan mengingatkan untuk tidak memaksakan diri. Pilihan B salah karena tidak sesuai konteks (jadwal sudah ditentukan, hanya saja padat). Pilihan C justru berlawanan.",
    points: [
      "スケジュール (sukyūjuru): jadwal",
      "ぎっしり (gisshiri): padat/rapat",
      "嫌んっちゃう (iyancchau): jadi bosan/malas (bahasa informal)",
      "無理する (muri suru): memaksakan diri",
    ],
  },

  295: {
    questionTranslation: "Aku bermain ski, hari ini setelah 5 tahun lho. Kira-kira masih bisa ya.",
    optionTranslations: [
      "Kalau 5 tahun, tubuh masih ingat lho.",
      "Dari hari ini harus 5 tahun lagi baru bisa?",
      "Bertahan selama 5 tahun, hebat ya.",
    ],
    rationale: "Pembicara meragukan kemampuannya bermain ski setelah 5 tahun tidak bermain. Respons yang tepat adalah memberikan dorongan/meyakinkan. Pilihan A (\"五年なら体が覚えてますよ\") meyakinkan bahwa tubuh masih mengingat gerakan setelah 5 tahun. Pilihan B salah karena salah memahami konteks \"5 tahun\". Pilihan C salah karena salah memahami konteks.",
    points: [
      "スキー (sukī): ski",
      "久しぶり (hisashiburi): setelah sekian lama",
      "体が覚えてる (karada ga oboeteru): tubuh masih ingat (motor memory)",
      "できる (dekiru): bisa",
    ],
  },

  296: {
    questionTranslation: "Pak Kepala Cabang, setelah saya periksa perlengkapan bencana kantor, ternyata banyak sekali yang kurang.",
    optionTranslations: [
      "Oh, jadi tidak ada yang kurang ya.",
      "Eh, hanya kurang satu?",
      "Eh, yang kurang banyak sekali?",
    ],
    rationale: "Staf melaporkan bahwa perlengkapan bencana di kantor banyak yang kurang. Respons yang tepat adalah menunjukkan keterkejutan. Pilihan C (\"え、足りないもの、そんなにあった？\") mengekspresikan keterkejutan yang sesuai dengan laporan. Pilihan A justru menyatakan tidak ada yang kurang (bertentangan). Pilihan B menyatakan hanya kurang satu (tidak sesuai dengan \"だらけ\").",
    points: [
      "所長 (shochō): kepala cabang/direktur",
      "防災グッズ (bōsai guzzu): perlengkapan bencana",
      "足りない (tarinai): kurang/tidak cukup",
      "だらけ (darake): penuh dengan/banyak sekali",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題5 — Q1-Q4 (orders 297-300) — 統合理解
  //  These have 4 options, longer transcripts
  // ════════════════════════════════════════════════════════
  297: {
    questionTranslation: "Di universitas, seorang mahasiswa pria dan staf sedang berbicara. Pekerjaan paruh waktu mana yang dipilih mahasiswa pria itu?",
    optionTranslations: [
      "Minimarket",
      "Pompa bensin",
      "Restoran",
      "Department store",
    ],
    rationale: "Mahasiswa pria mencari kerja paruh waktu dengan syarat: bisa berinteraksi dengan pelanggan, upah minimal 900 yen/jam, dan maksimal 3 hari kerja per minggu. Staf menawarkan 4 pilihan: (1) Minimarket — 850 yen/jam, 3 hari (upah di bawah permintaan); (2) Pompa bensin — 1200 yen/jam, tapi perlu 4+ hari kerja (tidak memenuhi syarat hari); (3) Restoran — 1100 yen/jam, 2 hari, bisa berinteraksi dengan pelanggan; (4) Department store — 1300 yen/jam, tapi tidak berinteraksi langsung dengan pelanggan (kerja gudang). Mahasiswa memilih restoran karena memenuhi semua syarat: berinteraksi dengan pelanggan, upah cukup tinggi, dan hanya 2 hari per minggu.",
    points: [
      "アルバイト (arubaito): kerja paruh waktu",
      "時給 (jikyū): upah per jam",
      "接する (sessuru): berinteraksi/berhadapan",
      "勤務日数 (kinmu nissū): jumlah hari kerja",
      "正門前 (seimon mae): di depan gerbang utama",
      "早朝・深夜 (sōchō/shinya): dini hari & larut malam",
      "募集する (boshū suru): merekrut/mencari",
      "魅力的 (miryokuteki): menarik/memikat",
    ],
  },

  298: {
    questionTranslation: "Tiga mahasiswa yang mempelajari masalah lingkungan sedang mendiskusikan presentasi kelompok mereka. Agar presentasi selesai dalam 10 menit, perubahan apa yang mereka putuskan?",
    optionTranslations: [
      "Mempersingkat penjelasan di bagian pertama",
      "Berbicara lebih cepat di bagian pertama",
      "Menghilangkan kuis",
      "Mengurangi foto di bagian kedua",
    ],
    rationale: "Tiga mahasiswa mendiskusikan cara mempersingkat presentasi kelompok tentang perlindungan katak sakura agar muat dalam 10 menit. Beberapa opsi dibahas: (1) Mengurangi foto — ditolak karena menyulitkan penyampaian kondisi kegiatan; (2) Menghilangkan kuis — ditolak karena dianggap bagus untuk menarik minat pendengar; (3) Berbicara lebih cepat — ditolak karena khawatir sulit didengar; (4) Mempersingkat penjelasan di bagian pertama dengan memotong bagian yang berulang — diterima. Akhirnya mereka memutuskan untuk mempersingkat penjelasan di bagian pertama. Oleh karena itu, jawaban A benar.",
    points: [
      "グループ発表 (gurupu happyō): presentasi kelompok",
      "前半 (zenhan): bagian pertama",
      "後半 (kōhan): bagian kedua",
      "省略する (shōryaku suru): mempersingkat/meringkas",
      "繰り返す (kurikaesu): mengulang",
      "カットする (katto suru): memotong",
      "クイズ (kuizu): kuis",
      "工夫 (kufū): trik/cara kreatif",
    ],
  },

  299: {
    questionTranslation: "Di kuliah umum warga tentang keselamatan lalu lintas, sepasang suami istri mendengarkan penjelasan sambil berbicara. Wanita akan pergi melihat tempat mana?",
    optionTranslations: [
      "Jalan Kitanaka (depan stasiun)",
      "Jalan Okawa (sepanjang taman olahraga)",
      "Jalan Ueda (dekat sekolah dasar)",
      "Jalan Yamashita (kawasan perbelanjaan)",
    ],
    rationale: "Dalam kuliah umum tentang keselamatan lalu lintas, peserta diminta memilih satu area untuk ditinjau. Empat area ditawarkan: (1) Jalan Kitanaka — sepeda diparkir di trotoar depan stasiun; (2) Jalan Okawa — mobil parkir di jalan pada akhir pekan; (3) Jalan Ueda — trotoar sempit di dekat sekolah dasar; (4) Jalan Yamashita — lalu lintas sepeda padat di kawasan perbelanjaan. Awalnya suami tertarik pada Okawa (parkir mobil), tetapi istri lebih mengkhawatirkan keselamatan anak-anak yang setiap hari melewati Jalan Ueda untuk berangkat/pulang sekolah. Suami setuju, tetapi juga tertarik pada Yamashita (masalah sepeda). Mereka akhirnya memutuskan pergi terpisah. Istri pergi ke Jalan Ueda (dekat sekolah dasar). Oleh karena itu, jawaban C benar.",
    points: [
      "市民講座 (shimin kōza): kuliah umum warga",
      "交通安全 (kōtsū anzen): keselamatan lalu lintas",
      "通学 (tsūgaku): berangkat/pulang sekolah",
      "歩道 (hodō): trotoar",
      "駐車 (chūsha): parkir",
      "自転車 (jitensha): sepeda",
      "邪魔 (jama): menghalangi",
      "別々に (betsubetsu ni): secara terpisah",
    ],
  },

  300: {
    questionTranslation: "Di kuliah umum warga tentang keselamatan lalu lintas, sepasang suami istri mendengarkan penjelasan sambil berbicara. Pria akan pergi melihat tempat mana?",
    optionTranslations: [
      "Jalan Kitanaka (depan stasiun)",
      "Jalan Okawa (sepanjang taman olahraga)",
      "Jalan Ueda (dekat sekolah dasar)",
      "Jalan Yamashita (kawasan perbelanjaan)",
    ],
    rationale: "Ini adalah kelanjutan dari percakapan yang sama. Setelah istri memilih Jalan Ueda (keselamatan anak sekolah), suami menyatakan juga tertarik pada masalah sepeda di Jalan Yamashita. Ia menjelaskan bahwa saat pagi hari atau saat banyak orang lewat, sepeda yang diparkir di trotoar menghalangi jalan. Ia mengalami sendiri saat bersepeda ke kantor, merasa terganggu. Istri juga pernah hampir bertabrakan dengan sepeda di kawasan perbelanjaan. Suami memutuskan pergi ke Jalan Kitanaka (depan stasiun) untuk melihat masalah sepeda di trotoar. Oleh karena itu, jawaban A benar.",
    points: [
      "歩行者 (hokōsha): pejalan kaki",
      "通勤 (tsūkin): berangkat kerja/commute",
      "迷惑 (meiwaku): gangguan/merepotkan",
      "邪魔 (jama): menghalangi",
      "ぶつかりそうになる (butsukarisō ni naru): hampir bertabrakan",
      "置く (oku): meletakkan/memarkirkan",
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
    .replace(/<p><strong>Terjemahan<\/strong><\/p>/, "")
    .trim();
}

function extractQuestionFromID(idHtml) {
  if (!idHtml) return "";
  const clean = idHtml.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  // Question is at the end after dialogue
  // Look for patterns like "Apa yang..." or "Berapa..." at the end
  const sentences = clean.split(/(?<=[.?])\s*/);
  const lastSentences = sentences.slice(-2).join(" ");
  return lastSentences.replace(/^Terjemahan \(Bahasa Indonesia\)\s*/, "").trim();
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
  const vocabFromRuby = extractVocabFromRuby(jpHtml);

  let html = "";

  // 1. Jawaban Benar
  html += `<h2>Jawaban Benar</h2>\n`;
  html += `<p><strong>${escapeHtml(letter)}. ${escapeHtml(correctOpt)}</strong></p>\n`;

  // 2. Transkrip Audio (Japanese with ruby tags)
  html += `<h2>Transkrip Audio</h2>\n`;
  html += jpHtml + "\n";

  // 3. Terjemahan Indonesia
  html += `<h2>Terjemahan Indonesia</h2>\n`;
  html += idHtml + "\n";
  if (ov.questionTranslation) {
    html += `<p><strong>Pertanyaan：</strong>${escapeHtml(ov.questionTranslation)}</p>\n`;
  }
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
if (!APPLY) console.log("Run with --apply to write to database");

await sql.end();

// ── Load env files ──
function loadEnvFiles() {
  for (const f of [".env.local", ".env"]) {
    try {
      const content = fs.readFileSync(f, "utf8");
      for (const line of content.split("\n")) {
        const match = line.match(/^([^#=]+)=(.*)$/);
        if (match) {
          let value = match[2].trim();
          if (
            (value.startsWith('"') && value.endsWith('"')) ||
            (value.startsWith("'") && value.endsWith("'"))
          ) {
            value = value.slice(1, -1);
          }
          process.env[match[1].trim()] = value;
        }
      }
    } catch {}
  }
}
