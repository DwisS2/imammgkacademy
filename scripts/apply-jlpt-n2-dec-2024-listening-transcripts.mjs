import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Dec 2024 — listening-structured-v1
//  14 questions total
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-december-2024/";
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
console.log(`Found ${rows.length} questions for Dec 2024 N2`);

// ─── Overrides keyed by order_index ───
const overrides = {

  // ════════════════════════════════════════════════════════
  //  Group 1 — Q1 (order 1053) answer D — 要点理解
  //  Choir club recital prep
  // ════════════════════════════════════════════════════════
  1053: {
    questionTranslation: "Di klub paduan suara universitas, seorang mahasiswi dan mahasiswa sedang membicarakan persiapan pentas. Apa yang akan dilakukan mahasiswi?",
    optionTranslations: [
      "Membagi tugas hari H pentas",
      "Membuat isi kuesioner",
      "Mengirim email undangan kepada pihak terkait",
      "Membuat draf poster",
    ],
    rationale: "Setelah latihan, mahasiswa kelas tiga akan mendiskusikan persiapan pentas bulan depan. Mahasiswi harus pulang lebih awal, jadi ia akan mengerjakan sesuatu di rumah. Mahasiswa akan mengirim email pengumuman, jadi ia meminta mahasiswi untuk menangani poster. Mahasiswa mengatakan jika ia membuat draf, semua orang akan memeriksanya, jadi selesaikan dalam minggu ini. Oleh karena itu, jawaban D benar — mahasiswi akan membuat draf poster.",
    points: [
      "発表会 (happyōkai): pertunjukan/pentas",
      "当日 (tōjitsu): hari-H",
      "係 (kakari): penanggung jawab/bagi tugas",
      "アンケート (ankēto): kuesioner",
      "案内 (annai): undangan/pengumuman",
      "ポスター (posutā): poster",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  Group 1 — Q2 (order 1054) answer B — 要点理解
  //  Movie theater training — today's tasks
  //  Options: ア=①, イ=②, ウ=③, アイ=①②, アウ=①③, etc.
  // ════════════════════════════════════════════════════════
  1054: {
    questionTranslation: "Di bioskop, seorang manajer wanita sedang berbicara dengan pekerja paruh waktu pria. Apa yang harus dilakukan pria hari ini?",
    optionTranslations: [
      "① saja (floor — cek tiket & pandu pengunjung)",
      "① dan ③ (floor + bersih-bersih)",
      "① dan ② (floor + konter makanan)",
      "①, ②, dan ③ (semua)",
    ],
    rationale: "Manajer menjelaskan bahwa hari ini adalah sesi pelatihan ketiga. Pria diminta bekerja di floor (①) — berdiri di pintu masuk aula untuk mengecek tiket dan mengarahkan pengunjung, 30 menit sebelum film dimulai. Lalu di sekitar istirahat makan siang, ia dimembersihkan kursi dan lantai setelah film selesai (③). Konter makanan (②) adalah tugas sesi sebelumnya, bukan hari ini. Oleh karena itu, jawaban B (①③ = アウ) benar.",
    points: [
      "フロア (furoa): lantai/area utama (istilah bioskop)",
      "案内する (annai suru): mengarahkan/memandu",
      "上映 (jōei): pemutaran film",
      "掃除 (sōji): bersih-bersih",
      "販売 (hanbai): penjualan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  Group 1 — Q3 (order 1055) answer A — 要点理解
  //  Graduate school — what to do first
  // ════════════════════════════════════════════════════════
  1055: {
    questionTranslation: "Di pascasarjana, seorang profesor dan mahasiswi asing sedang berbicara. Apa yang akan dilakukan mahasiswi terlebih dahulu?",
    optionTranslations: [
      "Memperbaiki riwayat hidup dalam bahasa Inggris",
      "Meminta profesor untuk memperkenalkannya ke perusahaan",
      "Mencari informasi perusahaan yang menerima pekerja asing",
      "Menghadiri seminar wawancara",
    ],
    rationale: "Profesor menyarankan mahasiswi untuk memperbaiki riwayat hidup dalam bahasa Inggris yang sudah dibuatnya, karena dalam resume bahasa Inggris ada beberapa hal yang perlu diubah agar lebih sesuai. Mahasiswa setuju bahwa riwayat hidup adalah fondasi dalam mencari kerja. Profesor juga akan menyiapkan daftar perusahaan yang mempekerjakan orang asing dan mengadakan seminar wawancara, tetapi yang dilakukan terlebih dahulu adalah memperbaiki resume. Oleh karena itu, jawaban A benar.",
    points: [
      "履歴書 (rirekisho): riwayat hidup/CV",
      "留学生 (ryūgakusei): mahasiswa asing",
      "就職活動 (shūshoku katsudō): pencarian kerja",
      "面接 (mensetsu): wawancara",
      "基礎 (kiso): dasar/fondasi",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  Group 1 — Q4 (order 1056) answer B — 要点理解
  //  Café opening plan
  // ════════════════════════════════════════════════════════
  1056: {
    questionTranslation: "Di universitas, seorang mahasiswi dan mahasiswa sedang berbicara tentang rencana membuka kafe. Apa yang akan dilakukan mahasiswi?",
    optionTranslations: [
      "Mengumpulkan informasi kafe yang sudah ada",
      "Membuat rencana bisnis",
      "Mencari lokasi yang bagus",
      "Mendesain interior kafe",
    ],
    rationale: "Mahasiswa mengatakan ia akan mengumpulkan informasi kafe yang sudah ada. Mahasiswi akan membuat rencana bisnis — menghitung biaya sewa, peralatan, dan operasional, lalu memperkirakan target penjualan untuk menentukan harga jual. Mereka akan membahas hasilnya di pertemuan berikutnya. Oleh karena itu, jawaban B benar — mahasiswi akan membuat rencana bisnis.",
    points: [
      "ビジネスプラン (bijinesu puran): rencana bisnis",
      "家賃 (yachin): biaya sewa",
      "設備 (setsubi): peralatan/fasilitas",
      "運営費 (uneihi): biaya operasional",
      "販売価格 (hanbai kakaku): harga jual",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  Group 1 — Q5 (order 1057) answer B — 要点理解
  //  Hotel autumn fair
  // ════════════════════════════════════════════════════════
  1057: {
    questionTranslation: "Di hotel, seorang manajer departemen pria dan seorang wanita sedang berbicara. Apa yang harus dilakukan wanita selanjutnya?",
    optionTranslations: [
      "Mengusulkan hadiah untuk tamu",
      "Membuat usulan acara di lobi",
      "Mendekorasi lobi",
      "Merencanakan mini tur",
    ],
    rationale: "Manajer mengatakan bahwa hadiah untuk tamu (yang diusulkan wanita) sudah disetujui. Selanjutnya yang harus dilakukan adalah membuat usulan acara yang akan diadakan di lobi hotel. Manajer meminta sekitar 3 usulan acara untuk pertemuan bulan depan, berbeda dari tahun lalu (membuat rangkaian bunga musim gugur). Acara harus sebelum makan malam karena setelahnya ada mini tur melihat daun musim gugur. Dekorasi lobi akan dikerjakan oleh perusahaan langganan, bukan wanita ini. Oleh karena itu, jawaban B benar.",
    points: [
      "秋のフェア (aki no fea): pameran/pekan musim gugur",
      "企画 (kikaku): usulan/rencana",
      "体験イベント (taiken ibento): acara pengalaman langsung",
      "ロビーデコレーション (robī dekorēshon): dekorasi lobi",
      "紅葉狩り (momijigari): melihat daun musim gugur",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  Group 2 — Q1 (order 1058) answer C — 要点理解
  //  Portable projector popularity
  // ════════════════════════════════════════════════════════
  1058: {
    questionTranslation: "Di waktu istirahat makan siang di kantor, seorang wanita dan pria sedang membicarakan produk. Menurut pria, apa alasan produk ini menjadi populer?",
    optionTranslations: [
      "Dimuat di artikel majalah bisnis",
      "Menggunakan aktor terkenal dalam iklan",
      "Seorang penyanyi menyebutkannya di TV",
      "Digunakan dalam drama",
    ],
    rationale: "Pria menjelaskan bahwa proyektor portabel yang dikembangkan timnya menjadi populer berkat penyanyi Yoshida Natsuki yang menyebutkan di acara TV bahwa itu adalah barang favoritnya. Orang-orang yang melihat acara tersebut mulai membeli dan menyebarkan informasinya. Meskipun akan dimuat di majalah bulan depan, itu bukan penyebab awal. Iklan dengan aktor terkenal juga tidak dilakukan. Oleh karena itu, jawaban C benar.",
    points: [
      "プロジェクター (purojekutā): proyektor",
      "持ち運び (mochihakobi): portabel/dapat dibawa",
      "ヒット (hitto): populer/laris",
      "口コミ (kuchikomi): informasi dari mulut ke mulut",
      "特集 (tokushū): artikel khusus/fitur",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  Group 2 — Q2 (order 1059) answer D — 要点理解
  //  Internship expectations
  // ════════════════════════════════════════════════════════
  1059: {
    questionTranslation: "Di universitas, seorang mahasiswi dan mahasiswa sedang membicarakan magang di perusahaan. Apa yang paling diharapkan mahasiswi dari magangnya?",
    optionTranslations: [
      "Mudah mendapat pekerjaan di perusahaan makanan",
      "Meningkatkan kemampuan komunikasi",
      "Mengetahui kehidupan seorang karyawan secara konkret",
      "Menemukan kekuatan diri sendiri dalam pekerjaan",
    ],
    rationale: "Mahasiswi mengatakan bahwa meskipun beberapa orang memilih tempat magang yang membantu pencarian kerja, ia belum berpikir sejauh itu. Ia sedang berusaha menganalisis kekuatan diri untuk pencarian kerja tetapi belum percaya diri. Melalui magang di Aoba Foods, ia ingin mengetahui bagaimana ia dapat memanfaatkan keahliannya di tempat kerja, sehingga ia dapat memikirkan pekerjaan atau perusahaan yang cocok. Meskipun mengetahui kehidupan karyawan secara konkret juga penting, fokus utamanya adalah menemukan kekuatan diri. Oleh karena itu, jawaban D benar.",
    points: [
      "インターンシントā (intānshippu): magang",
      "就職 (shūshoku): mendapat pekerjaan",
      "強み (tsuyomi): kekuatan/kelebihan",
      "コミュニケーション能力 (komyunikēshon nōryoku): kemampuan komunikasi",
      "活かす (ikasu): memanfaatkan/menggunakan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  Group 2 — Q3 (order 1060) answer C — 要点理解
  //  Presentation materials advice
  // ════════════════════════════════════════════════════════
  1060: {
    questionTranslation: "Di radio, seorang wanita sedang berbicara. Menurutnya, apa yang harus diperhatikan saat membuat materi presentasi?",
    optionTranslations: [
      "Membuat materi dengan huruf besar",
      "Menyampaikan inti dengan ekspresi yang ringkas",
      "Menyadari siapa pendengarnya",
      "Membuat catatan memo poin-poin penting",
    ],
    rationale: "Wanita yang sering melakukan presentasi di perusahaan berbagi pengalaman. Ia dulu membuat materi dengan huruf besar dan ekspresi ringkas, tetapi presentasinya tidak lancar. Penyebabnya adalah ia hanya fokus pada isi materi tanpa memikirkan siapa pendengarnya. Setelah ia mulai menyadari siapa pendengar sebelum membuat materi, presentasinya menjadi lebih baik. Oleh karena itu, jawaban C benar.",
    points: [
      "プレゼン (purezen): presentasi",
      "資料 (shiryō): materi/dokumen",
      "聞き手 (kikite): pendengar",
      "意識する (ishiki suru): menyadari",
      "伝える (tsutaeru): menyampaikan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  Group 2 — Q4 (order 1061) answer B — 要点理解
  //  Actor making furniture
  // ════════════════════════════════════════════════════════
  1061: {
    questionTranslation: "Di radio, seorang aktor sedang berbicara. Menurutnya, apa daya tarik membuat furnitur?",
    optionTranslations: [
      "Lebih murah dibanding membeli",
      "Mewujudkan ide sendiri dalam bentuk nyata",
      "Ada waktu untuk berkonsentrasi pada pekerjaan",
      "Dapat menghilangkan stres",
    ],
    rationale: "Aktor menjelaskan bahwa membuat furnitur sebagai hobi memungkinkannya menciptakan barang persis sesuai imajinasinya. Meskipun murah beli di toko, sulit menemukan yang benar-benar diinginkan. Proses mengubah ide yang terlintas di kepala menjadi furnitur jadi dengan tangan sendiri sangat memuaskan. Meskipun kadang stres saat tidak berjalan lancar, kesenangan utamanya adalah mewujudkan ide ke dalam bentuk. Oleh karena itu, jawaban B benar.",
    points: [
      "家具 (kagu): furnitur",
      "アイデア (aidea): ide/gagasan",
      "形にする (katachi ni suru): mewujudkan",
      "集中する (shūchū suru): berkonsentrasi",
      "満足感 (manzokukan): kepuasan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  Group 2 — Q5 (order 1062) answer A — 要点理解
  //  Track athlete winning reason
  // ════════════════════════════════════════════════════════
  1062: {
    questionTranslation: "Di perlombaan atletik, seorang pembawa acara sedang mewawancarai seorang atlet. Menurut atlet, mengapa ia bisa menang hari ini?",
    optionTranslations: [
      "Karena bisa mempercepat dengan cukup di akhir",
      "Karena bisa berlari dengan kecepatan sendiri dari awal hingga akhir",
      "Karena pernah memperlambat kecepatan di tengah jalan",
      "Karena sejak awal sudah berada di depan",
    ],
    rationale: "Atlet wanita 5000 meter mengatakan bahwa akhirnya berat, tetapi ia memutuskan untuk mencoba, meningkatkan kecepatan, dan ia pikir itu berhasil. Ia mengakui seharusnya ke depan lebih awal dan mempertahankan kecepatan sendiri, tetapi karena hari ini berangin, ia tidak yakin bisa mempertahankan kecepatan. Jadi ia tetap bersama pelari lain hingga separuh jalan. Jadi alasan menang adalah akselerasi di akhir. Oleh karena itu, jawaban A benar.",
    points: [
      "加速 (kasoku): akselerasi/mempercepat",
      "先頭 (sentō): posisi terdepan",
      "ペース (pēsu): kecepatan/ritme",
      "追い越す (oikosu): menyalip",
      "風 (kaze): angin",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  Group 2 — Q6 (order 1063) answer C — 要点理解
  //  Study meeting critique
  // ════════════════════════════════════════════════════════
  1063: {
    questionTranslation: "Di universitas, seorang mahasiswi dan mahasiswa sedang membicarakan diskusi belajar kerja sama internasional. Menurut mahasiswa, apa yang kurang baik dari diskusi tersebut?",
    optionTranslations: [
      "Membatasi dosen hanya satu orang",
      "Ruang kelas yang dipinjam terlalu luas",
      "Waktu mulai terlalu pagi",
      "Tidak ada materi bacaan sebelumnya",
    ],
    rationale: "Mahasiswa sebagai fasilitator mengatakan reaksi peserta bagus, terutama karena mereka mengundang lulusan sebagai pembicara. Namun ia mengakui waktunya terlalu pagi sehingga mahasiswa pascasarjana lain yang juga sibuk tidak bisa datang. Meskipun membatasi pembicara menjadi satu orang dan ruangan yang luas adalah fakta, yang ia sebut sebagai masalah adalah waktu mulai yang terlalu pagi. Oleh karena itu, jawaban C benar.",
    points: [
      "ファシリテーター (fashiritētā): fasilitator",
      "参加者 (sankasha): peserta",
      "国際協力 (kokusai kyōryoku): kerja sama internasional",
      "院生 (insei): mahasiswa pascasarjana",
      "学会 (gakkai): pertemuan ilmiah",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  Group 3 — Q1 (order 1064) answer C — 要点理解
  //  Food court congestion — image options
  // ════════════════════════════════════════════════════════
  1064: {
    questionTranslation: "Dalam rapat, seorang atasan dan dua karyawan sedang mendiskusikan kepadatan di food court. Apa yang diputuskan untuk dilakukan terlebih dahulu?",
    optionTranslations: [
      "Pilihan 1: Menambah kursi di area acara",
      "Pilihan 2: Meminta pelanggan pergi setelah makan",
      "Pilihan 3: Memberikan kupon kepada pelanggan yang pergi lebih awal",
      "Pilihan 4: Menambah kursi di dalam food court",
    ],
    rationale: "Dalam diskusi tentang kepadatan food court, beberapa opsi dibahas: menambah kursi di ruang acara (sulit karena rutin digunakan), meminta pelanggan pergi (terlalu kasar dan sulit diawasi), memberikan kupon kepada pelanggan yang pergi dalam 30 menit (bisa dilakukan tetapi staf terbatas), dan menambah kursi di food court (membuat jarak antar kursi sempit). Keputusan akhir: menambah staf sedikit dan menguji cara mendorong pelanggan lebih cepat mengosongkan kursi = memberikan kupon kepada pelanggan yang pergi lebih awal. Oleh karena itu, jawaban C benar.",
    points: [
      "フードコート (fūdo kōto): food court",
      "混雑 (konzatsu): kepadatan/macet",
      "クーポン (kūpon): kupon",
      "空席 (kūseki): kursi kosong",
      "イベントスペース (ibento supēsu): ruang acara",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  Group 3 — Q2 (order 1065) answer A — 要点理解
  //  City health event — man's choice
  // ════════════════════════════════════════════════════════
  1065: {
    questionTranslation: "Di acara kesehatan kota, seorang pria dan wanita sedang berbicara. Aula mana yang akan dikunjungi pria terlebih dahulu?",
    optionTranslations: [
      "Aula 1 (pengukuran kebugaran)",
      "Aula 2 (pengenalan olahraga)",
      "Aula 3 (rencana makan sehat)",
      "Aula 4 (konsultasi dokter)",
    ],
    rationale: "Aula 1 untuk pengukuran kebugaran, Aula 2 untuk pengenalan olahraga, Aula 3 untuk rencana makan sehat, Aula 4 untuk konsultasi dokter. Pria mengatakan ia ingin bertanya tentang olahraga yang bisa dilakukan di kantor saat sibuk, tetapi ia akan terlebih dahulu mengukur tingkat kebugarannya agar termotivasi. Oleh karena itu, jawaban A (Aula 1) benar.",
    points: [
      "体力測定 (tairyoku sokutei): pengukuran kebugaran",
      "健康 (kenkō): kesehatan",
      "フィットネス (fittonesu): kebugaran",
      "運動 (undō): olahraga/gerak badan",
      "食事 (shokuji): makan/pola makan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  Group 3 — Q3 (order 1066) answer D — 要点理解
  //  City health event — woman's choice
  // ════════════════════════════════════════════════════════
  1066: {
    questionTranslation: "Dalam percakapan yang sama di acara kesehatan kota. Aula mana yang akan dikunjungi wanita terlebih dahulu?",
    optionTranslations: [
      "Aula 1 (pengukuran kebugaran)",
      "Aula 2 (pengenalan olahraga)",
      "Aula 3 (rencana makan sehat)",
      "Aula 4 (konsultasi dokter)",
    ],
    rationale: "Wanita awalnya mengatakan ia tertarik pada Aula 3 (rencana makan sehat) karena ingin memperbaiki pola makannya. Tetapi pria mengingatkan bahwa ia baru-baru ini mengeluhkan gangguan tidur, jadi sebaiknya berkonsultasi dengan dokter. Wanita setuju dan memutuskan untuk ke Aula 4 terlebih dahulu. Oleh karena itu, jawaban D (Aula 4) benar.",
    points: [
      "睡眠 (suimin): tidur",
      "相談 (sōdan): konsultasi",
      "医者 (isha): dokter",
      "食生活 (shoku seikatsu): pola makan",
      "栄養 (eiyō): nutrisi",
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
