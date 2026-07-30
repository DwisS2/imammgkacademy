import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Jul 2024 — listening-structured-v1
//  14 questions (Problem 1–3, 5; no Problem 4)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-july-2024/";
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
console.log(`Found ${rows.length} questions for Jul 2024 N2`);

// ─── Overrides keyed by order_index ───
const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 1 — 課題理解 (orders 1615–1619)
  //  Standard listening comprehension, 5 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1615) answer B — Symposium, male student makes schedule first ──
  1615: {
    questionTranslation: "Di universitas, seorang mahasiswi dan mahasiswa pria sedang berbicara. Apa yang akan dilakukan mahasiswa pria pertama kali setelah ini?",
    optionTranslations: [
      "Menempel poster simposium",
      "Membuat jadwal harian untuk staf hari-H",
      "Menyalin materi yang akan dibagikan hari-H",
      "Menghubungi pembicara/presentator",
    ],
    rationale: "Mahasiswi mengucapkan terima kasih karena mahasiswa pria sudah menempel poster simposium (opsi A sudah selesai). Mahasiswi meminta dibuatkan jadwal untuk staf hari-H — saat ini belum ada dan dibutuhkan minggu ini. Untuk materi yang akan dibagikan (100 salinan), belum semua materi dari pembicara terkumpul. Mahasiswi akan menghubungi pembicara untuk meminta materi, dan setelah terkumpul baru disalin. Pembicara diminta menyerahkan materi awal minggu depan. Jadi yang dilakukan pertama kali oleh mahasiswa pria adalah membuat jadwal staf hari-H. Jawaban B benar.",
    points: [
      "シンポジウム (shinpojiumu): simposium",
      "掲示板 (keijiban): papan pengumuman",
      "スケジュール表 (sukejūruhyō): jadwal",
      "配る資料 (kubaru shiryō): materi yang dibagikan",
      "発表者 (happyou sha): pembicara/presentator",
    ],
  },

  // ── Q2 (order 1616) answer A — Supermarket, clerk puts discount stickers first ──
  1616: {
    questionTranslation: "Di supermarket, manajer pria dan karyawan wanita sedang berbicara. Apa yang akan dilakukan karyawan wanita pertama kali setelah ini?",
    optionTranslations: [
      "Menempel stiker diskon pada produk",
      "Menghitung jumlah kopi Minami di gudang",
      "Membantu di kasir",
      "Menata produk di rak samping kasir",
    ],
    rationale: "Manajer memberitahu Morita bahwa hari ini ia seharusnya menempel stiker diskon, dan Morita sedang mempersiapkannya. Manajer meminta Morita pergi ke gudang menghitung kopi Minami — tapi ini bisa dilakukan SETELAH menempel stiker. Manajer sendiri akan membantu di kasir karena antrean panjang. Menata produk di rak samping kasir bisa dilakukan besok sebelum toko buka. Jadi yang dilakukan pertama kali adalah menempel stiker diskon. Jawaban A benar.",
    points: [
      "値引きシール (nebiki shīru): stiker diskon",
      "倉庫 (sōko): gudang",
      "レジ (reji): kasir",
      "商品 (shōhin): produk/barang dagangan",
      "開店前 (kaiten mae): sebelum toko buka",
    ],
  },

  // ── Q3 (order 1617) answer B — Restaurant photo, interior shot ──
  1617: {
    questionTranslation: "Di penerbitan, seorang wanita dan pria sedang berbicara. Foto apa yang harus diambil pria?",
    optionTranslations: [
      "Foto hidangan paling populer di restoran",
      "Foto suasana bagian dalam restoran",
      "Foto koki/restoran chef",
      "Foto pintu masuk restoran",
    ],
    rationale: "Wanita menjelaskan tugas penggantinya untuk memotret restoran soba. Biasanya mereka mengambil foto hidangan paling populer, tetapi kali ini foto hidangan akan disediakan oleh restoran. Interior restoran boleh difoto dengan izin restoran, asalkan pelanggan tidak terlihat dalam foto. Foto koki tidak diperbolehkan untuk majalah ini. Foto eksterior pintu masuk sudah diambil sebelumnya saat cuaca cerah. Jadi satu-satunya foto yang harus diambil pria adalah foto suasana bagian dalam restoran. Jawaban B benar.",
    points: [
      "人気料理 (ninki ryōri): hidangan populer",
      "店内 (tennai): bagian dalam toko/restoran",
      "調理人 (chōrinin): koki/juru masak",
      "入り口 (iriguchi): pintu masuk",
      "撮影 (satsuei): pemotretan",
    ],
  },

  // ── Q4 (order 1618) answer C — Graduation ceremony, attach name labels to chairs ──
  1618: {
    questionTranslation: "Di sekolah bahasa Jepang, staf wanita dan kepala seksi pria sedang berbicara. Apa yang akan dilakukan staf wanita pertama kali setelah ini?",
    optionTranslations: [
      "Memasukkan cendera mata ke dalam kantong",
      "Mengangkut vas bunga ke atas panggung",
      "Menempelkan kertas nama peserta pada kursi",
      "Berlatih sambutan dengan perwakilan siswa",
    ],
    rationale: "Kepala seksi menjelaskan persiapan pesta wisuda. Cendera mata belum tiba (pengiriman jam3). Ia meminta staf mengangkut vas bunga dari pintu masuk ke atas panggung, tetapi ini dilakukan BERSAMA setelah cendera mata tiba (karena vas berat, dikhawatirkan jatuh). Sambil menunggu cendera mata, staf diminta menempelkan kertas nama peserta pada kursi. Latihan sambutan dengan perwakilan siswa dilakukan besok pagi. Jadi yang dilakukan pertama kali adalah menempel kertas nama pada kursi. Jawaban C benar.",
    points: [
      "卒業式 (sotsugyōshiki): wisuda",
      "記念品 (kinenpin): cendera mata",
      "花瓶 (kabin): vas bunga",
      "名前の紙 (namae no kami): kertas nama",
      "あいさつ (aisatsu): sambutan/salam",
    ],
  },

  // ── Q5 (order 1619) answer C — Bicycle relocated, check storage location ──
  1619: {
    questionTranslation: "Di universitas, seorang mahasiswi dan mahasiswa pria sedang berbicara. Apa yang akan dilakukan mahasiswi setelah ini?",
    optionTranslations: [
      "Mencari sepeda di depan stasiun",
      "Pergi ke kantor pemerintah kota untuk mengambil sepeda",
      "Mencari tahu tempat penyimpanan sepeda",
      "Membayar uang di kantor polisi",
    ],
    rationale: "Mahasiswi memarkir sepeda di depan stasiun kemarin, tetapi saat mau pulang sepedanya sudah dipindahkan. Ada catatan di tanah bertuliskan \"Dipindahkan karena area larangan parkir sepeda.\" Ia awalnya berpikir ke kantor polisi, tapi mahasiswa pria mengatakan bukan polisi — seharusnya catatan itu memberitahu lokasi penyimpanan. Mahasiswi tidak membaca catatan itu dengan teliti. Mahasiswa pria menyarankan mengecek situs web pemerintah kota terlebih dahulu, baru setelah itu mengambil. Juga perlu membawa tanda pengenal dan membayar biaya penyimpanan. Jadi yang dilakukan pertama kali adalah mencari tahu tempat penyimpanan sepeda. Jawaban C benar.",
    points: [
      "自転車 (jitensha): sepeda",
      "預かり場所 (azukarī basho): tempat penyimpanan",
      "市役所 (shiyakusho): kantor pemerintah kota",
      "移された (utsusareta): dipindahkan",
      "駐輪禁止 (chūrin kinshi): larangan parkir sepeda",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 2 — ポイント理解 (orders 1620–1625)
  //  Point-focused listening, 6 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1620) answer C — Bakery owner, fulfill mother's dream ──
  1620: {
    questionTranslation: "Di TV, pembawa acara wanita sedang mewawancarai pemilik toko roti. Menurut pemilik, mengapa ia memulai toko roti ini?",
    optionTranslations: [
      "Karena ingin menjalankan toko roti bersama ibu",
      "Karena diminta oleh ibu",
      "Karena ingin mewujudkan mimpi ibu",
      "Karena ingin melestarikan rasa roti buatan ibu",
    ],
    rationale: "Pemilik toko Yamamoto menjelaskan bahwa toko ini awalnya direncanakan oleh ibunya yang suka membuat roti. Saat sedang mempersihaan pembukaan toko, ibunya jatuh sakit. Ibu selalu ingin memiliki toko roti sendiri dan sangat kecewa harus menyerah. Meskipun ibu tidak secara langsung memintanya, Yamamoto ingin mewujudkan mimpi ibunya. Ia belajar membuat roti dari nol di sekolah kejuruan dan sebelum lulus, ibunya meninggal. Ia bukan diminta (B) dan bukan untuk melestarikan rasa roti ibu (D) — tetapi murni untuk mewujudkan mimpi ibu. Jawaban C benar.",
    points: [
      "パン屋 (panya): toko roti",
      "夢をかなえる (yume o kanaeru): mewujudkan mimpi",
      "開店準備 (kaiten junbi): persiapan pembukaan toko",
      "職業学校 (shokugyō gakkō): sekolah kejuruan",
      "諦める (akirameru): menyerah",
    ],
  },

  // ── Q2 (order 1621) answer A — Moving costs, find sofa taker ──
  1621: {
    questionTranslation: "Seorang pria dan wanita sedang berbicara di rumah. Apa yang mereka putuskan untuk dilakukan agar biaya pindahan lebih murah?",
    optionTranslations: [
      "Mencari orang yang mau mengambil sofa",
      "Menjual kulkas",
      "Meminta kerabat membantu pindahan",
      "Mencari perusahaan pindahan yang murah",
    ],
    rationale: "Estimasi biaya pindahan jauh melebihi anggaran. Mereka memutuskan mengurangi barang-barang besar: sofa, kulkas, dan rak buku. Rak buku bisa dibongkar. Sofa jarang dipakai, jadi bisa diberikan ke orang yang mau (wanita menyebut saudaranya sedang mencari furnitur dan akan menghubunginya). Kulkas masih berfungsi, jadi tidak perlu dijual. Paman punya truk, tetapi mengangkat sendiri cukup berat. Perusahaan pindahan termurah hanya menyediakan truk +1 orang. Keputusan: mencari orang yang mau mengambil sofa. Jawaban A benar.",
    points: [
      "引っ越し (hikkoshi): pindahan",
      "見積もり (mitsumori): estimasi/penawaran harga",
      "ソファー (sofā): sofa",
      "解体する (kaitai suru): membongkar",
      "引っ越し業者 (hikkoshi gyōsha): perusahaan pindahan",
    ],
  },

  // ── Q3 (order 1622) answer B — Company survey, simplify leave application ──
  1622: {
    questionTranslation: "Di kantor, seorang pria dan wanita sedang berbicara tentang survei perusahaan. Apa yang wanita katakan akan ia tulis di survei?",
    optionTranslations: [
      "Menaikkan jumlah uang lembur",
      "Menyederhanakan metode pengajuan cuti",
      "Menambah hari kerja dari rumah",
      "Mengganti komputer/laptop dengan yang baru",
    ],
    rationale: "Survei internal tentang perbaikan cara kerja. Wanita mengatakan kenaikan uang lembur tercapai karena karyawan menyuarakan pendapat. Ia ingin mengajukan penyederhanaan proses pengajuan cuti berbayar (有給) — saat ini terlalu rumit. Pria berpikir akan menulis tentang menambah hari kerja dari rumah (saat ini seminggu2 hari) dan mengganti komputer lama. Wanita mendengar komputer akan diganti tahun fiskal ini. Yang akan ditulis wanita di survei: menyederhanakan pengajuan cuti. Jawaban B benar.",
    points: [
      "アンケート (ankēto): survei/kuesioner",
      "有給 (yūkyū): cuti berbayar",
      "申請 (shinsei): pengajuan",
      "在宅勤務 (zaitaku kinmu): kerja dari rumah",
      "残業代 (zangyōdai): uang lembur",
    ],
  },

  // ── Q4 (order 1623) answer C — Fashion advice, wear simple clothes daily ──
 1623: {
    questionTranslation: "Seorang mahasiswi dan mahasiswa pria sedang berbicara tentang pakaian sehari-hari. Menurut mahasiswa pria, apa yang terbaik bagi mahasiswi?",
    optionTranslations: [
      "Merujuk majalah fashion",
      "Meminta profesional fashion memilihkan baju",
      "Memakai baju simpel setiap hari",
      "Membeli baju di toko pakaian bekas",
    ],
    rationale: "Mahasiswi (Okada, mahasiswi fashion) bingung memilih baju setiap hari. Mahasiswa pria menyarankan layanan online pengiriman baju bulanan oleh profesional, tetapi wanita merasa repot jika harus mengembalikan. Pria sendiri mengenakan baju simpel setiap hari seperti seragam (kemeja putih + celana hitam) — dan wanita mengakui tidak membosankan berkat aksesori. Toko pakaian bekas memiliki banyak pilihan, tapi wanita ragu. Akhirnya pria menyimpulkan \"cara saya (baju simpel) yang terbaik untukmu.\" Jawaban C benar.",
    points: [
      "ファッション (fasshon): fashion",
      "シンプル (shinpuru): simpel",
      "アクセサリー (akusesarī): aksesori",
      "リサイクルショップ (risaikuru shoppu): toko pakaian bekas",
      "服を選ぶ (fuku o erabu): memilih baju",
    ],
  },

  // ── Q5 (order 1624) answer D — Job change, wanted new field ──
  1624: {
    questionTranslation: "Di TV, pembawa acara pria sedang mewawancarai seorang wanita. Mengapa wanita tersebut pindah ke perusahaan yang sekarang?",
    optionTranslations: [
      "Karena bisa memanfaatkan pengalaman sebelumnya",
      "Karena gaji dan kondisi kerja yang baik tersedia",
      "Karena ada ketidakpuasan di tempat kerja sebelumnya",
      "Karena ingin mencoba pekerjaan di bidang baru",
    ],
    rationale: "Wanita Uchida sudah dua kali pindah kerja. Pindahan pertama memang karena tidak nyaman di tempat kerja (C — ini alasan pindahan PERTAMA, bukan yang sekarang). Untuk pindahan saat ini: ia bergabung dengan perusahaan yang didirikan temannya. Bukan karena tidak puas di perusahaan sebelumnya, melainkan ingin melihat dunia baru (新しい世界を見たかった). Meskipun bidangnya sangat berbeda, ia bisa memanfaatkan keahlian khususnya. Alasan utama pindah ke perusahaan sekarang adalah ingin mencoba bidang kerja baru. Jawaban D benar.",
    points: [
      "転職 (tenshoku): pindah kerja",
      "新しい世界 (atarashii sekai): dunia baru",
      "経験を生かす (keiken o ikasu): memanfaatkan pengalaman",
      "分野 (bunya): bidang",
      "不満 (fuman): ketidakpuasan",
    ],
  },

  // ── Q6 (order 1625) answer D — Soccer club, judgment ability ──
  1625: {
    questionTranslation: "Pelatih klub sepak bola anak sedang memperkenalkan klubnya. Kemampuan seperti apa yang dikatakan pelatih ingin dikembangkan secara khusus pada pemain?",
    optionTranslations: [
      "Kemampuan teknis yang tinggi",
      "Kemampuan fisik yang tinggi",
      "Kekuatan mental yang kuat",
      "Kemampuan penilaian/keputusan yang baik",
    ],
    rationale: "Pelatih menjelaskan bahwa untuk menang dalam sepak bola, diperlukan kemampuan teknis tinggi (menendang bola dengan akurat), kemampuan fisik tinggi (kecepatan kaki), dan kekuatan mental. Selain itu, kemampuan untuk memilih dengan tepat kapan dan bagaimana bermain (判断力/judgment) juga sangat penting. Meskipun setiap individu memiliki teknik, fisik, dan mental yang baik, tanpa penilaian yang tepat tidak akan menghasilkan kemenangan tim. Oleh karena itu, klub ini secara khusus berusaha mengembangkan kemampuan penilaian/keputusan pada pemain. Jawaban D benar.",
    points: [
      "技術力 (gijutsuryoku): kemampuan teknis",
      "身体能力 (shintai nōryoku): kemampuan fisik",
      "精神力 (seishinryoku): kekuatan mental",
      "判断力 (handanryoku): kemampuan penilaian/keputusan",
      "不可欠 (fukaketsu): sangat penting/tidak bisa diabaikan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 3 — 概要理解 (order 1626)
  //  Main idea comprehension, 1 question, 4 image options
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1626) answer B — Park garbage, repaint benches ──
  1626: {
    questionTranslation: "Pemimpin dan dua anggota kelompok relawan lokal sedang berbicara. Apa yang mereka putuskan untuk usulkan ke kantor pemerintah kota untuk mengurangi sampah di taman?",
    optionTranslations: [
      "Pilihan 1: Membuat taman bunga dekat bangku",
      "Pilihan 2: Mengecat ulang bangku agar terlihat bersih/terawat",
      "Pilihan 3: Memasang lebih banyak papan tanda",
      "Pilihan 4: Berpatroli mengelilingi taman",
    ],
    rationale: "Kelompok relawan mendiskusikan masalah sampah di Taman Timur. Karena kebijakan kota tidak menyediakan tempat sampah, banyak orang membuang sembarangan. M2 mengusulkan membuat taman bunga seperti di taman lain, tetapi area terbanyak sampah di sekitar bangku — sulit membuat taman bunga di sana. M2 mengusulkan mengecat ulang bangku dengan warna cerah dan desain bunga — agar terlihat terawat sehingga orang enggan membuang sampah. F mengusulkan lebih banyak papan tanda, tetapi sudah cukup banyak. F juga mengusulkan patroli relawan, tapi memberatkan relawan. Keputusan: mengecat ulang bangku dan mengusulkan ke kantor kota. Jawaban B benar.",
    points: [
      "ごみ拾い (gomi hiroi): memungut sampah",
      "ベンチ (bench): bangku/taman",
      "花壇 (kadan): taman bunga",
      "塗り直す (nuri naosu): mengecat ulang",
      "清潔 (seiketsu): bersih/terawat",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 統合理解 (orders 1627–1628)
  //  Integrated understanding, 2 questions, 4 text options
  //  (Same conversation about Sakura Port Festival)
  // ════════════════════════════════════════════════════════

  // ── Q2 (order 1627) answer A — First venue: Central (grill fish) ──
  1627: {
    questionTranslation: "Setelah mendengar pengumuman di acara festival pelabuhan, seorang pria dan wanita sedang berbicara. Venue mana yang akan mereka kunjungi pertama kali?",
    optionTranslations: [
      "Venue pusat (makan ikan segar bakar di tempat)",
      "Venue selatan (kelas memancing untuk pemula)",
      "Venue timur (mengamati kehidupan laut dari dekat)",
      "Venue barat (penjualan seafood segar)",
    ],
    rationale: "Festival Pelabuhan Sakura memiliki4 venue: Pusat (ikan segar dipanggang di tempat, tutup kalau habis), Selatan (kelas memancing pemula), Timur (pengamatan kehidupan laut), Barat (penjualan seafood segar). Wanita mengajak ke venue Pusat duluan karena ikan segar terdengar lezat dan tempatnya akan tutup kalau habis. Pria setuju. Setelah itu mereka akan ke venue Timur (pengamatan kehidupan laut). Pria tidak ikut kelas memancing (untuk pemula). Belanja seafood dilakukan terakhir. Venue pertama: Pusat. Jawaban A benar.",
    points: [
      "会場 (kaijō): venue/tempat acara",
      "焼く (yaku): memanggang/membakar",
      "釣り教室 (tsuri kyōshitsu): kelas memancing",
      "海の生き物 (umi no ikimono): makhluk laut",
      "鮮魚 (sengyo): ikan segar",
    ],
  },

  // ── Q3 (order 1628) answer C — Second venue: East (observe marine life) ──
  1628: {
    questionTranslation: "Dalam percakapan yang sama di Festival Pelabuhan Sakura. Venue mana yang akan mereka kunjungi kedua?",
    optionTranslations: [
      "Venue pusat (makan ikan segar bakar di tempat)",
      "Venue selatan (kelas memancing untuk pemula)",
      "Venue timur (mengamati kehidupan laut dari dekat)",
      "Venue barat (penjualan seafood segar)",
    ],
    rationale: "Melanjutkan percakapan sebelumnya — setelah dari venue Pusat (ikan segar bakar), pria mengajak ke venue Timur untuk mengamati kehidupan laut dari dekat. Wanita menyetujui. Wanita bertanya apakah pria mau ikut kelas memancing, tapi pria menolak karena kelas itu untuk pemula. Belanja seafood di venue Barat dilakukan terakhir sesuai rencana. Venue kedua: Timur (pengamatan kehidupan laut). Jawaban C benar.",
    points: [
      "港祭り (minato matsuri): festival pelabuhan",
      " marine life (kaiyō seibutsu): kehidupan laut",
      "初心者 (shoshinsha): pemula",
      "最後に (saigo ni): di akhir/terakhir",
      "買物 (kaimono): belanja",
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
