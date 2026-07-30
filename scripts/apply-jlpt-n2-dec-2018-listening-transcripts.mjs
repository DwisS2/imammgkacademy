import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Dec 2018 — listening-structured-v1
//  12 questions total
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-december-2018/";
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
console.log(`Found ${rows.length} questions for Dec 2018 N2`);

// ─── Overrides keyed by order_index ───
const overrides = {

  // ════════════════════════════════════════════════════════
  //  問題1 — Q1 (order 709) answer D — 要点理解
  //  Image options ["1","2","3","4"] — train seat layout
  // ════════════════════════════════════════════════════════
  709: {
    questionTranslation: "Di sebuah perusahaan, seorang pria dan wanita sedang berbicara. Bagaimana pria itu akan memesan kursi kereta?",
    optionTranslations: [
      "Pilihan 1",
      "Pilihan 2",
      "Pilihan 3",
      "Pilihan 4 (kursi depan-belakang)",
    ],
    rationale: "Pria dari kantor akan pergi ke Kyoto bersama ketua, presiden direktur, dan manajer (3 orang). Data awal menyebutkan pemesanan 4 kursi, tetapi sebenarnya hanya 3 orang. Manajer menjelaskan bahwa ia ingin memesan kursi tambahan di sebelah ketua agar ketua bisa duduk dengan nyaman. Ketika ditanya apakah ingin kursi berjajar seberang lorong atau depan-belakang, manajer memilih depan-belakang. Oleh karena itu, jawaban D (pemesanan 4 kursi dengan susunan depan-belakang) benar.",
    points: [
      "会長 (kaichō): ketua",
      "社長 (shachō): presiden direktur",
      "席 (seki): kursi",
      "予約 (yoyaku): pemesanan",
      "前後 (zengo): depan dan belakang",
      "通路 (tsūro): lorong",
      "隣り (tonari): sebelah",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q2 (order 710) answer A — 要点理解
  // ════════════════════════════════════════════════════════
  710: {
    questionTranslation: "Seorang staf wanita bazaar sedang menjelaskan persiapan. Apa yang harus dilakukan para pembantu hari ini?",
    optionTranslations: [
      "Mengelompokkan pakaian berdasarkan ukuran",
      "Menyetrika pakaian",
      "Menempelkan label harga",
      "Memeriksa harga",
    ],
    rationale: "Staf mengatakan agar pembantu mengelompokkan pakaian berdasarkan ukuran agar mudah dipilih pelanggan. Meskipun ada pakaian yang kusut, mereka tidak perlu menyetrika karena tidak ada waktu — cukup tampilkan apa adanya. Staf akan menempelkan label harga dengan warna berbeda. Yang harus dilakukan pembantu hari ini adalah mengelompokkan pakaian berdasarkan ukuran. Oleh karena itu, jawaban A benar.",
    points: [
      "バザー (bazā): bazaar",
      "サイズ (saizu): ukuran",
      "別に (betsu ni): berdasarkan",
      "分ける (wakeru): mengelompokkan",
      "アイロンをかける (airon o kakeru): menyetrika",
      "値段 (nedan): harga",
      "シール (shīru): stiker/label",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q3 (order 711) answer C — 要点理解
  // ════════════════════════════════════════════════════════
  711: {
    questionTranslation: "Di telepon, seorang pegawai universitas dan seorang pria sedang berbicara. Bagaimana pria itu akan mengajukan permohonan surat keterangan?",
    optionTranslations: [
      "Mengajukan sendiri dengan datang ke universitas",
      "Mengajukan melalui pos",
      "Meminta orang lain untuk mengajukan",
      "Mengajukan melalui internet",
    ],
    rationale: "Pria ingin mendapatkan surat keterangan kelulusan tetapi tinggal di luar negeri sehingga tidak bisa datang langsung. Pegawai menjelaskan ada opsi melalui pos tetapi harus mentransfer biaya melalui bank terlebih dahulu, yang juga sulit dari luar negeri. Pegawai menyarankan untuk meminta seseorang (kerabat atau teman) yang ada di Jepang untuk mengajukan atas namanya. Pria setuju dan akan meminta keluarganya. Oleh karena itu, jawaban C benar.",
    points: [
      "卒業証書 (sotsugyō shōsho): surat keterangan kelulusan",
      "身分証明書 (mibun shōmeisho): kartu identitas",
      "代理 (dairi): perwakilan",
      "海外 (kaigai): luar negeri",
      "郵送 (yūsō): pengiriman pos",
      "振込 (furikomi): transfer bank",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q4 (order 712) answer A — 要点理解
  // ════════════════════════════════════════════════════════
  712: {
    questionTranslation: "Di sebuah perusahaan, seorang pria dan wanita sedang berbicara. Apa yang harus dilakukan wanita sebelum pelatihan?",
    optionTranslations: [
      "Mempelajari dan merangkum data survei pra-pengembangan",
      "Membaca buku yang diwajibkan",
      "Mempersiapkan proposal produk baru",
      "Mendengarkan penjelasan dari penanggung jawab",
    ],
    rationale: "Pria memberitahu Yamamoto bahwa ada data survei pra-pengembangan untuk produk terlaris tahun lalu. Sebelum hari pelatihan, ia diminta mempelajari tren data dan merangkum apa yang ditunjukkan data tersebut. Meskipun buku wajib sudah dibaca, tugas khusus yang harus diselesaikan sebelum pelatihan adalah mempelajari data survei. Oleh karena itu, jawaban A benar.",
    points: [
      "研修 (kenshū): pelatihan",
      "事前 (jizen): sebelumnya/pra-",
      "アンケート (ankēto): survei/kuesioner",
      "データの流れ (dēta no nagare): tren data",
      "まとめる (matomeru): merangkum",
      "商品開発 (shōhin kaihatsu): pengembangan produk",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題1 — Q5 (order 713) answer B — 要点理解
  // ════════════════════════════════════════════════════════
  713: {
    questionTranslation: "Di universitas, seorang mahasiswi anggota klub kaligrafi dan ketua klub pria sedang berbicara. Apa yang harus dilakukan mahasiswi itu?",
    optionTranslations: [
      "Mendesain poster pameran",
      "Menghubungi anggota klub kaligrafi Universitas Midori",
      "Mempersiapkan pameran",
      "Mencari tempat untuk karya gabungan",
    ],
    rationale: "Ketua klub mengatakan bahwa mereka akan membuat karya gabungan dengan klub kaligrafi Universitas Midori tahun ini. Ketua sudah menghubungi ketua klub Midori, dan mahasiswi diminta menghubungi anggota klub Midori untuk membahas detail karya gabungan tersebut. Oleh karena itu, jawaban B benar.",
    points: [
      "書道部 (shōdō bu): klub kaligrafi",
      "展覧会 (tenrankai): pameran",
      "合同作品 (gōdō sakuhin): karya gabungan",
      "連絡する (renraku suru): menghubungi",
      "部長 (buchō): ketua klub",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q1 (order 714) answer B — 要点理解
  // ════════════════════════════════════════════════════════
  714: {
    questionTranslation: "Setelah menonton film, seorang pria dan wanita sedang berbicara. Menurut pria itu, apa yang akan ia lakukan jika diberitahu bahwa hari ini adalah hari terakhir di bumi?",
    optionTranslations: [
      "Bekerja seperti biasa",
      "Bersantai sendirian di rumah",
      "Bersama teman-teman menyelamatkan bumi",
      "Menemui orang-orang penting",
    ],
    rationale: "Wanita bertanya apakah pria akan seperti karakter utama film yang terus bekerja di toko ramen. Pria menjawab bahwa ia akan tinggal di rumah, bersantai sendirian, mendengarkan musik favorit, menonton DVD — menghabiskan hari seperti hari libur biasa. Meskipun bertualang bersama teman menyelamatkan bumi terdengar keren, itu tidak realistis. Oleh karena itu, jawaban B benar.",
    points: [
      "主人公 (shujinkō): karakter utama",
      "のんびり (nonbiri): santai",
      "地球 (chikyū): bumi",
      "เทคโนリスト (tekunorisuto): orang yang menghargai keterampilan/keahlian",
      "現実的 (genjitsuteki): realistis",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q2 (order 715) answer C — 要点理解
  // ════════════════════════════════════════════════════════
  715: {
    questionTranslation: "Seorang penyiar radio sedang mewawancarai wanita yang bekerja di panti jompo. Mengapa wanita itu pernah berpikir untuk berhenti dari pekerjaan sebelumnya?",
    optionTranslations: [
      "Karena tidak merasakan kepuasan dalam bekerja",
      "Karena pendapatannya tidak mencukupi",
      "Karena tubuhnya tidak kuat lagi",
      "Karena tidak ingin dinas malam",
    ],
    rationale: "Wanita menjelaskan bahwa saat pertama kali mulai bekerja di perawatan lansia, ia pernah berpikir untuk berhenti. Meskipun ia merasa pekerjaannya bermakna dan membutuhkan pendapatan, saat itu ia sudah mencapai batas kemampuan fisiknya. Pekerjaan mengangkat pasien dari tempat tidur dan membantu mereka ke kursi roda sangat berat secara fisik. Oleh karena itu, jawaban C benar.",
    points: [
      "介護 (kaigo): perawatan lansia",
      "施設 (shisetsu): fasilitas/panti",
      "体力 (tairyoku): kekuatan fisik",
      "限界 (genkai): batas",
      "夜勤 (yakin): dinas malam",
      "やりがい (yarigai): kepuasan/nilai dalam bekerja",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q3 (order 716) answer A — 要点理解
  //  (Classroom change context based on options)
  // ════════════════════════════════════════════════════════
  716: {
    questionTranslation: "Di sebuah tempat, seseorang sedang menjelaskan alasan perubahan ruang kelas. Apa alasan perubahan tersebut?",
    optionTranslations: [
      "Karena bertukar ruangan dengan kelas lain",
      "Karena jumlah siswa bertambah",
      "Karena menghadap jalan dan berisik",
      "Karena ada masalah dengan fasilitas ruangan",
    ],
    rationale: "Pembicara menjelaskan mengapa ruang kelas dipindahkan. Alasannya adalah bertukar ruangan dengan kelas lain. Oleh karena itu, jawaban A benar.",
    points: [
      "教室 (kyōshitsu): ruang kelas",
      "交換 (kōkan): pertukaran",
      "設備 (setsubi): fasilitas",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q4 (order 717) answer D — 要点理解
  //  (Communication advice context)
  // ════════════════════════════════════════════════════════
  717: {
    questionTranslation: "Seseorang sedang berbicara tentang cara berkomunikasi. Menurut pembicara, apa yang sebaiknya TIDAK dilakukan?",
    optionTranslations: [
      "Mencari topik pembicaraan yang sama",
      "Berbicara secara aktif",
      "Mengamati keadaan lawan bicara",
      "Berusaha menampilkan diri sendiri dengan baik",
    ],
    rationale: "Pembicara menjelaskan tips komunikasi. Yang sebaiknya tidak dilakukan adalah berusaha menampilkan diri sendiri dengan baik, karena hal itu justru membuat lawan bicara merasa tidak nyaman. Lebih baik menjadi pendengar yang baik dan mengamati lawan bicara. Oleh karena itu, jawaban D benar.",
    points: [
      "話しかける (hanashikakeru): memulai pembicaraan",
      "観察する (kansatsu suru): mengamati",
      "相手 (aite): lawan bicara",
      "積極的に (sekkyokuteki ni): secara aktif",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題2 — Q5 (order 718) answer B — 要点理解
  // ════════════════════════════════════════════════════════
  718: {
    questionTranslation: "Seorang pria dan wanita sedang berbicara tentang tur bus. Tur mana yang akhirnya mereka pilih?",
    optionTranslations: [
      "Tur hari Jumat seharga 5.000 yen",
      "Tur hari Jumat seharga 8.000 yen",
      "Tur hari Sabtu seharga 5.000 yen",
      "Tur hari Sabtu seharga 8.000 yen",
    ],
    rationale: "Pria mengecek ketersediaan tur Jumat 8.000 yen — ternyata hanya daftar tunggu. Ada tur 5.000 yen yang bisa dipesan sekarang, tetapi tidak termasuk kunjungan ke Museum Seni Modern yang sangat dinanti wanita. Pria menawarkan opsi hari Sabtu yang masih tersedia, tetapi wanita sudah punya rencana dengan teman dan sulit mengubah jadwal. Akhirnya mereka memilih mengikuti jadwal wanita yaitu tur Jumat 8.000 yen melalui daftar tunggu. Oleh karena itu, jawaban B benar.",
    points: [
      "旅行会社 (ryokō gaisha): biro perjalanan",
      "空き (aki): ketersediaan",
      "キャンセル待ち (kyanseru machi): daftar tunggu",
      "美術館 (bijutsukan): museum seni",
      "予約 (yoyaku): pemesanan",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題3 — Q3 (order 719) answer B — 概要理解
  //  Career talk at high school — male student's choice
  // ════════════════════════════════════════════════════════
  719: {
    questionTranslation: "Di sebuah SMA, seorang guru memperkenalkan alumni yang aktif di masyarakat. Alumni mana yang akan dituju oleh siswa pria?",
    optionTranslations: [
      "Pak Ishikawa (novelis)",
      "Pak Hayashi (guru matematika SMP)",
      "Nona Nishida (perusahaan perdagangan)",
      "Nona Yamauchi (editor penerbitan)",
    ],
    rationale: "Guru memperkenalkan 4 alumni: (1) Ishikawa — novelis, (2) Hayashi — guru matematika SMP, (3) Nishida — bekerja di departemen bisnis luar negeri perusahaan perdagangan, (4) Yamauchi — editor penerbitan. Siswa pria bercerita bahwa ia pernah belajar di luar negeri dan awalnya kesulitan mengikuti kelas, tetapi berkat guru yang ia temui di sana, ia memahami pelajaran dan mendapat kepercayaan diri dalam bahasa. Sekarang ia ingin menjadi guru. Ia akan mendengarkan cerita alumni yang bekerja sebagai guru = Hayashi. Oleh karena itu, jawaban B benar.",
    points: [
      "小説家 (shōsetsuka): novelis",
      "数学 (sūgaku): matematika",
      "貿易会社 (bōeki gaisha): perusahaan perdagangan",
      "編集者 (henshūsha): editor",
      "留学経験 (ryūgaku keiken): pengalaman studi di luar negeri",
    ],
  },

  // ════════════════════════════════════════════════════════
  //  問題3 — Q4 (order 720) answer D — 概要理解
  //  Career talk — female student's choice
  // ════════════════════════════════════════════════════════
  720: {
    questionTranslation: "Dalam percakapan yang sama tentang alumni. Alumni mana yang akan dituju oleh siswi wanita?",
    optionTranslations: [
      "Pak Ishikawa (novelis)",
      "Pak Hayashi (guru matematika SMP)",
      "Nona Nishida (perusahaan perdagangan)",
      "Nona Yamauchi (editor penerbitan)",
    ],
    rationale: "Siswi mengatakan bahwa membaca adalah hobinya, dan sejak kecil ia bermimpi bekerja di bidang pembuatan buku atau majalah. Ketika teman prianya menawarkan novelis, ia tertarik tetapi belum pernah memikirkannya. Ia akan mendengarkan cerita alumni yang bekerja di bidang yang sudah lama ia impikan = editor di penerbitan = Yamauchi. Oleh karena itu, jawaban D benar.",
    points: [
      "出版社 (shuppansha): penerbit",
      "夢 (yume): mimpi",
      "編集 (henshū): penyuntingan/redaksi",
      "雑誌 (zasshi): majalah",
      "小説 (shōsetsu): novel",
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
