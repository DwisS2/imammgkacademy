import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Dec 2019 — listening-structured-v1
//  14 questions (Problems 1, 2, 5)
//  Source: YouTube transcript from Ánh sensei (ccZpnkULx6E)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-december-2019/";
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
console.log("Found " + rows.length + " questions for Dec 2019 N2");

const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 1 — 課題理解 (orders 874–878)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 874) answer B — PC disposal → send to manufacturer ──
  874: {
    questionTranslation: "Di apartemen, seorang wanita dan pengelola sedang berbicara. Apa yang akan dilakukan wanita dengan PC rusaknya?",
    optionTranslations: [
      "Membuang di tempat yang ditentukan apartemen",
      "Mengirim ke produsen",
      "Membawa ke toko tempat membeli",
      "Memasukkan ke kotak pengumpulan kota",
    ],
    rationale: "PC rusak tidak bisa dibuang sebagai sampah besar. Pengelola menjelaskan: hubungi produsen, mereka akan mengirim formulir khusus, tempelkan pada PC yang sudah dibungkus, lalu kirim lewat pos. \"メーカーに連絡すれば専用の伝票を送ってくれますからそれを梱包したパソコンに貼って郵送すればいい\" → Jawaban B (mengirim ke produsen).",
  },

  // ── Q2 (order 875) answer A — Company → relay message to Nakamura ──
  875: {
    questionTranslation: "Di kantor, kepala bagian dan staf wanita sedang berbicara. Apa yang harus dilakukan wanita setelah ini?",
    optionTranslations: [
      "Menyampaikan pesan ke Nakamura",
      "Memperbaiki kesalahan pada faktur",
      "Menghadiri rapat",
      "Melaporkan jumlah pesanan ke kepala bagian",
    ],
    rationale: "Kepala bagian ingin tahu alasan pesanan plastik berkurang. Nakamura (sales) sedang keluar. Kepala bagian harus ke rapat: \"中村君に戻ったらこの件について私のところに説明に来るよう伝えといて\" (Saat Nakamura kembali, tolong sampaikan agar dia datang menjelaskan ke saya). → Jawaban A (menyampaikan pesan ke Nakamura).",
  },

  // ── Q3 (order 876) answer D — Shopping district → history of development ──
  876: {
    questionTranslation: "Di kelas bahasa Jepang, guru sedang berbicara kepada mahasiswa asing. Rencana wawancara akan dibuat tentang apa dari distrik perbelanjaan?",
    optionTranslations: [
      "Produk populer terbaru",
      "Tantangan ke depan",
      "Masalah yang dihadapi toko",
      "Sejarah perkembangan",
    ],
    rationale: "Tema wawancara: \"商店街全体がこれまでどのように困難を乗り越え変化発展してきたのか話を伺います\" (Bagaimana seluruh distrik perbelanjaan mengatasi kesulitan, berubah, dan berkembang selama ini). Toko tertua di prefektur. → Jawaban D (sejarah perkembangan).",
  },

  // ── Q4 (order 877) answer B — University → submit application ──
  877: {
    questionTranslation: "Di kantor administrasi universitas, mahasiswa dan staf sedang berbicara. Apa yang harus dilakukan mahasiswa terlebih dahulu?",
    optionTranslations: [
      "Berkonsultasi dengan Prof. Nishiyama",
      "Mengajukan formulir aplikasi",
      "Ke rumah sakit untuk mendapatkan surat diagnosis",
      "Mengonfirmasi papan pengumuman",
    ],
    rationale: "Mahasiswa sakit influenza dan tidak bisa ikut ujian semester ekonomi. Staf: \"まずは先生に試験が受けられるか確認して...受けられるということならこちらの申請書を書いて...\". Tapi lalu staf melunak: \"仕方ないですねじゃ今日は申請書だけで\" (Baiklah, hari ini cukup dengan formulir saja). Mahasiswa tinggal mengisi dan mengajukan formulir. Surat diagnosis rumah sakit tidak disebutkan harus diambil duluan. → Jawaban B (mengajukan formulir aplikasi).",
  },

  // ── Q5 (order 878) answer D — Party → decoration + video (イ エ) ──
  878: {
    questionTranslation: "Seorang pria dan wanita sedang berbicara. Apa yang akan dilakukan wanita pada hari pesta?",
    optionTranslations: [
      "ア ウ",
      "ア エ",
      "イ ウ",
      "イ エ",
    ],
    rationale: "Wanita awalnya diminta mengurus resepsi (受付), tapi pria berubah pikiran karena bentrok dengan tugas video. Akhirnya: \"山下さんには受付やめて会場の飾り付けのグループに入ってもらおうかな...当日2時間前に来られる...係を2つお願いすることになるけど\" (Dekorasi + 2 tugas). Video editing: \"撮影係は動画の編集までやってもらいたい...私動画作るの得意\". Wanita melakukan dekorasi + video → Jawaban D (イ エ).",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 2 — ポイント理解 (orders 879–883)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 879) answer A — Thesis → start with simple tasks ──
  879: {
    questionTranslation: "Di universitas, mahasiswi dan mahasiswa sedang berbicara tentang skripsi. Metode apa yang disarankan mahasiswa?",
    optionTranslations: [
      "Mulai dari tugas yang mudah",
      "Buat rencana jangka panjang",
      "Bayangkan kesuksesan",
      "Laporkan kemajuan ke teman",
    ],
    rationale: "Mahasiswi sulit mulai mengerjakan skripsi. Mahasiswa menyarankan: \"とりあえず資料を集めるとか簡単なことからやってみればそうするうちにだんだん集中していくと思うよ\" (Coba kumpulkan materi dulu atau mulai dari yang mudah, nanti lama-lama akan fokus sendiri). → Jawaban A (mulai dari tugas yang mudah).",
  },

  // ── Q2 (order 880) answer B — Job offer → possibility of regional transfer ──
  880: {
    questionTranslation: "Seorang wanita dan pria sedang berbicara tentang hasil ujian kerja. Mengapa pria tidak masuk perusahaan yang menerimanya?",
    optionTranslations: [
      "Karena tidak bisa memanfaatkan keahlian",
      "Karena kemungkinan ditugaskan di daerah",
      "Karena suasana perusahaan tidak cocok",
      "Karena gaji lebih rendah dari perkiraan",
    ],
    rationale: "Pria lulus wawancara akhir tapi memutuskan menolak: \"入社後3年以内に少なくとも5年は東京じゃなくて地方の支店に転勤してもらうことになる...家庭の事情もあって東京勤務以外は考えられない\" (Setelah masuk, dalam 3 tahun harus pindah ke cabang daerah minimal 5 tahun. Karena urusan keluarga, hanya bisa bekerja di Tokyo). → Jawaban B (kemungkinan ditugaskan di daerah).",
  },

  // ── Q3 (order 881) answer D — Disaster prep → stockpile food & drinks ──
  881: {
    questionTranslation: "Seorang wanita dan pria sedang berbicara. Menurut wanita, apa yang perlu dilakukan pria di rumahnya ke depan?",
    optionTranslations: [
      "Mengamankan furnitur agar tidak jatuh",
      "Mengonfirmasi rute ke tempat evakuasi",
      "Menentukan metode komunikasi saat darurat",
      "Menyimpan makanan dan minuman dalam jumlah cukup",
    ],
    rationale: "Wanita sudah menyiapkan makanan dan minuman di rumah. Pria mengakui: \"うちももう少し家族で意識高めないとなぁ...家族で3日分ぐらいしかなくて1週間分は置いとかなきゃって思ってるとこです\" (Keluarga kami baru stok 3 hari, harusnya 1 minggu). → Jawaban D (menyimpan makanan dan minuman dalam jumlah cukup).",
  },

  // ── Q4 (order 882) answer C — Negotiation → ideal negotiation ──
  882: {
    questionTranslation: "Mahasiswi dan mahasiswa sedang berbicara. Apa yang dipelajari mahasiswi tentang negosiasi di kelas?",
    optionTranslations: [
      "Bagaimana bernegosiasi agar barang bisa dibeli murah",
      "Apa yang bisa dipelajari melalui negosiasi",
      "Seperti apa negosiasi yang ideal",
      "Bagaimana meminta negosiasi ke lawan bicara",
    ],
    rationale: "Mahasiswi belajar di kelas ekonomi: \"ちゃんとお互いの利益になるよう歩み寄って交渉を通してより高い価値を生み出すっていうのが賢い交渉なんだって\" (Bernegosiasi dengan bergerak menuju keuntungan bersama dan menciptakan nilai lebih tinggi itu negosiasi yang cerdas). Mahasiswa menambahkan: \"互いに譲れない交渉となると厳しいやり取りが求められる\". → Jawaban C (seperti apa negosiasi yang ideal).",
  },

  // ── Q5 (order 883) answer B — Service → research scientifically ──
  883: {
    questionTranslation: "Di seminar, seorang ahli sedang berbicara. Menurut ahli, bagaimana seharusnya layanan/jasa dikembangkan ke depan?",
    optionTranslations: [
      "Lebih mengutamakan pengalaman",
      "Melakukan penelitian secara ilmiah",
      "Mengejar keuntungan",
      "Menjadikannya industri utama domestik",
    ],
    rationale: "Ahli menjelaskan: manufaktur sudah maju secara ilmiah, tapi layanan masih bergantung pada pengalaman dan intuisi. \"サービスの質と価格の関係をデータから分析したり効果を測定し評価するなど科学的なアプローチによる研究が十分に行われてきたとは言えません\". Perlu pendekatan ilmiah. → Jawaban B (melakukan penelitian secara ilmiah).",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 統合理解 (orders 884–887)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 884) answer A — Anime event → purpose (image options) ──
  884: {
    questionTranslation: "Di TV, reporter sedang mewawancarai seorang pria. Tentang apa pria tersebut berbicara?",
    optionTranslations: [
      "1",
      "2",
      "3",
      "4",
    ],
    rationale: "Reporter di lokasi event anime. Yamamoto-san (penyelenggara): \"年に一度のこの機会に...ファン同士の交流を深めて...楽しんでもらいたい...アニメを通して日本のことをもっと知って好きになってもらう\" (Tujuan: memperdalam interaksi antar penggemar, membuat orang lebih mengenal dan menyukai Jepang melalui anime). → Jawaban A (gambar 1: tujuan penyelenggaraan event).",
  },

  // ── Q2 (order 885) answer A — Radio: elderly care → inconvenience has benefits (image options) ──
  885: {
    questionTranslation: "Di radio, seorang wanita sedang berbicara. Apa yang ingin disampaikan wanita tersebut?",
    optionTranslations: [
      "1",
      "2",
      "3",
      "4",
    ],
    rationale: "Wanita bercerita tentang fasilitas perawatan lansia yang sengaja memasang tangga dan perbedaan tingkat untuk mencegah penurunan fungsi tubuh. Lalu: menulis tangan lebih merepotkan dari komputer tetapi membantu mempertahankan emosi. Penyedot debunya rusak, membersihkan manual ternyata menghilangkan kurang olahraga. Inti: ketidaknyamanan juga memiliki manfaat. → Jawaban A (gambar 1).",
  },

  // ── Q3 (order 886) answer D — Marathon → Linda joins 西町 ──
  886: {
    questionTranslation: "Mahasiswi asing akan ikut lomba maraton di kota mana?",
    optionTranslations: [
      "北町 (Kitamachi)",
      "東町 (Higashimachi)",
      "南町 (Minamimachi)",
      "西町 (Nishimachi)",
    ],
    rationale: "4 lomba maraton: 北町 (onigiri di titik air), 東町 (panen sayuran + kari), 南町 (foto kontes di pantai), 西町 (lari ke kuil di gunung, tangga). Linda (hobi fotografi) ditawari 南町 oleh teman, tapi Linda menolak: \"カメラ持って走るなんて落としたらやだ\" (Takut kamera jatuh). Linda memilih: \"足腰に自信あるから階段を駆け上がるのにする\" (Percaya diri kaki kuat, pilih tangga). Tangga = 西町. Opsi D = 西町. → Jawaban D (西町).",
  },

  // ── Q4 (order 887) answer B — Marathon → man joins 東町 ──
  887: {
    questionTranslation: "Mahasiswa pria akan ikut lomba maraton di kota mana?",
    optionTranslations: [
      "北町 (Kitamachi)",
      "東町 (Higashimachi)",
      "南町 (Minamimachi)",
      "西町 (Nishimachi)",
    ],
    rationale: "Setelah Linda memilih 西町 (tangga), pria berkata: \"じゃあ僕は野菜を収穫する奴に出てみよう大会の後でご馳走するよ\" (Kalau begitu aku ikut yang panen sayuran. Setelah lomba aku traktir). Panen sayuran = 東町. Opsi B = 東町. → Jawaban B (東町).",
  },
};

// ─── Apply ───
let updated = 0;
for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) {
    console.log(`  SKIP order ${row.order_index} — no override`);
    continue;
  }

  const baseExplanation = row.explanation || "";
  const explanationHtml = buildExplanation(row, ov, baseExplanation);

  if (!APPLY) {
    console.log(`  [DRY] order ${row.order_index} Q${row.question_number} answer ${row.correct_answer} → would update`);
    continue;
  }

  await sql`
    UPDATE nihonez_questions
    SET
      explanation_id = ${explanationHtml},
      explanation_status = 'manual_transcript',
      explanation_translated_at = NOW(),
      explanation_translation_version = 'listening-structured-v1',
      explanation_translation_provider = 'manual-reviewed'
    WHERE id = ${row.id}
  `;
  updated++;
  console.log(`  ✅ order ${row.order_index} Q${row.question_number} answer ${row.correct_answer}`);
}

console.log(`\n${APPLY ? "Applied" : "Would apply"} ${updated} overrides for Dec 2019 N2`);
await sql.end();

function buildExplanation(row, ov, baseExplanation) {
  const opts = typeof row.options === "string" ? JSON.parse(row.options) : row.options;
  const answerIdx = "ABCD".indexOf(row.correct_answer);

  let html = `<div class="listening-structured-v1">\n`;
  html += `  <h2>📝 Soal</h2>\n`;
  html += `  <p class="question-text">${ov.questionTranslation}</p>\n\n`;
  html += `  <h2>📋 Opsi Jawaban</h2>\n`;
  html += `  <ol class="options">\n`;
  for (let i = 0; i < opts.length; i++) {
    const letter = "ABCD"[i];
    const isCorrect = i === answerIdx;
    const marker = isCorrect ? " ✅" : "";
    html += `    <li value="${i + 1}"><strong>${letter}.</strong> ${opts[i]}${marker}<br><em>${ov.optionTranslations[i]}</em></li>\n`;
  }
  html += `  </ol>\n\n`;
  html += `  <h2>💡 Pembahasan</h2>\n`;
  html += `  <p>${ov.rationale}</p>\n`;
  if (baseExplanation && baseExplanation.trim()) {
    html += `\n  <h2>🎧 Transkrip Jawaban</h2>\n`;
    html += `  <div class="transcript">${baseExplanation.trim()}</div>\n`;
  }
  html += `</div>`;
  return html;
}

function loadEnvFiles() {
  for (const file of [".env.local", ".env"]) {
    try {
      const content = fs.readFileSync(file, "utf8");
      for (const line of content.split("\n")) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith("#")) continue;
        const eqIdx = trimmed.indexOf("=");
        if (eqIdx === -1) continue;
        const key = trimmed.slice(0, eqIdx).trim();
        let val = trimmed.slice(eqIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        if (!process.env[key]) process.env[key] = val;
      }
    } catch {}
  }
}
