import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Dec 2021 — listening-structured-v1
//  8 questions (Problems 1, 5)
//  Source: YouTube transcript (odmqi2JgobE)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-december-2021/";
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
console.log("Found " + rows.length + " questions for Dec 2021 N2");

const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 1 — 課題理解 (orders 1216–1220)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1216) answer C — Music school → call teacher Kimura ──
  1216: {
    questionTranslation: "Di kantor kursus musik, staf wanita dan staf pria sedang berbicara. Apa yang akan dilakukan staf pria terlebih dahulu?",
    optionTranslations: [
      "Memeriksa apakah kelas Sabtu ada tempat kosong",
      "Menghubungi Yamada",
      "Menelepon guru Kimura",
      "Memperbaiki daftar peserta kursus",
    ],
    rationale: "Staf pria ditugaskan beberapa hal: (1) konfirmasi kelas tersedia → sudah OK, (2) tanya guru Kimura tentang materi pelajaran berikutnya, (3) hubungi Yamada, (4) perbaiki daftar peserta. \"先生に電話して確かめてもらえないかな\" (Tolong telepon guru untuk konfirmasi). Staf wanita: \"それを山田さんに伝えてくれる。今日私早退するので\" (Setelah itu sampaikan ke Yamada, saya pulang awal hari ini). Tugas pertama = telepon guru Kimura. Jawaban C.",
  },

  // ── Q2 (order 1217) answer C — Park → carry seedlings from warehouse ──
  1217: {
    questionTranslation: "Di taman, petugas berbicara kepada relawan. Apa yang akan dilakukan relawan terlebih dahulu?",
    optionTranslations: [
      "Mencabut rumput liar",
      "Memberi tanda posisi penanaman bibit",
      "Membawa bibit dari gudang",
      "Menyusun bibit sesuai tanda",
    ],
    rationale: "Petugas menjelaskan: pagi sudah membersihkan rumput, sore tanam bibit bunga. Petugas akan memberi tanda posisi tanam. \"皆さんには私と一緒にそちらの倉庫から花の苗を運んでいただきます。とりあえず花壇の前に置いていってください\" (Silakan bawa bibit dari gudang bersama saya, letakkan di depan bedeng bunga). Setelah itu susun bibit sesuai tanda. Jawaban C (membawa bibit dari gudang).",
  },

  // ── Q3 (order 1218) answer B — Students → donate to volunteer group ──
  1218: {
    questionTranslation: "Mahasiswi dan mahasiswa internasional sedang berbicara. Apa yang akan dilakukan mahasiswi dengan barang yang tidak diperlukan?",
    optionTranslations: [
      "Memberikan ke teman kerja",
      "Mendonasikan ke kelompok relawan",
      "Menjual ke toko daur ulang",
      "Menjual di internet",
    ],
    rationale: "Mahasiswi akan lulus dan pulang kampung. Teman menyarankan berikan ke teman kerja. Mahasiswi: masih layak pakai, sayang dibuang. Ada kelompok relawan yang mengambil furnitur senior dan memberikan ke mahasiswa baru. Juga disebut toko daur ulang (tapi elektronik lama mungkin tidak dibeli) dan internet (berisiko masalah). \"新入生に喜んでもらうのがいいんじゃない。手間かからないし\" (Lebih baik membuat mahasiswa senang, tidak repot). Jawaban B (donasi ke kelompok relawan).",
  },

  // ── Q4 (order 1219) answer B — Speech → fix introduction part ──
  1219: {
    questionTranslation: "Di universitas, mahasiswa dan dosen sedang membahas naskah pidato. Bagian mana yang akan diperbaiki mahasiswa terlebih dahulu?",
    optionTranslations: [
      "Struktur keseluruhan",
      "Bagian pendahuluan",
      "Bagian pengalaman",
      "Bagian kesimpulan",
    ],
    rationale: "Dosen: naskahnya setiap bagian sudah tertulis dengan baik, tapi saat dibaca utuh kurang kohesif. Saran: bagian pembuka dan pengumuman jadwal untuk peserta \"もっとシンプルにしてみましょう\" (buat lebih sederhana). Juga bagian pengalaman/jawaban pertanyaan ke-2 perlu ditulis lebih panjang. Mahasiswa: \"じゃあまず冒頭の所を直して、次に経験を書いた所を直します\" (Perbaiki bagian pembuka dulu, lalu bagian pengalaman). Jawaban B (bagian pendahuluan).",
  },

  // ── Q5 (order 1220) answer D — Report → image about grouping ──
  1220: {
    questionTranslation: "Di seminar universitas, dosen sedang berbicara tentang laporan. Menurut dosen, hal apa yang tidak bisa dilakukan banyak mahasiswa?",
    optionTranslations: [
      "1",
      "2",
      "3",
      "4",
    ],
    rationale: "Dosen menjelaskan: tema sama tapi cara menulis berbeda. Ada yang membagi paragraf jadi beberapa kelompok, ada yang tidak membagi sama sekali. Membagi jadi kelompok lebih mudah dibaca. Tapi 4+ kelompok justru membingungkan. \"2つか3つにまとめるのがいい\" (2-3 kelompok itu ideal). Banyak mahasiswa tidak bisa mengelompokkan dengan tepat. Jawaban D (gambar tentang pengelompokan).",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 統合理解 (orders 1221–1223)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1221) answer B — Library → themed book bags ──
  1221: {
    questionTranslation: "Di Perpustakaan Chino, kepala perpustakaan dan staf sedang berbicara. Apa yang akan mereka lakukan untuk meningkatkan jumlah pengunjung?",
    optionTranslations: [
      "1",
      "2",
      "3",
      "4",
    ],
    rationale: "Kepala: pengunjung kurang meningkat. Kartu poin kurang diminati. Usulan: (1) ganti hadiah poin, (2) kemas buku bertema dalam tas (isi rahasia sampai dibuka) → \"ユニークな案\", (3) promosikan tur perpustakaan, (4) tambah event orangtua-anak. Kepala: \"ポイントカードの経費がかかるからこの際やめていいかな。手間も経費も少なくて済みそうなさっきのユニークな案試してみましょう\" (Kartu poin biayanya mahal, ayo coba ide unik tadi yang butuh sedikit usaha dan biaya). Jawaban B (kemas buku bertema dalam tas).",
  },

  // ── Q2 (order 1222) answer B — Disaster fair → helicopter (venue 2) ──
  1222: {
    questionTranslation: "Di pameran pencegahan bencana, pria dan wanita sedang berbicara. Mereka akan pergi ke tempat yang mana terlebih dahulu?",
    optionTranslations: [
      "Lokasi ke-1",
      "Lokasi ke-2",
      "Lokasi ke-3",
      "Lokasi ke-4",
    ],
    rationale: "4 lokasi: Lokasi 1=olahraga/pertolongan pertama, Lokasi 2=lapangan/latihan helikopter (10 orang pertama bisa naik, 18+), Lokasi 3=parkir/mobil pemadam, Lokasi 4=kolam/renang pakai baju (jam 1 siang). Pria: \"ヘリコプターなかなか乗れないから乗ってみたいな\" (Jarang bisa naik helikopter, mau coba). Wanita: \"高いところ苦手だから下で見てるね\" (Takut ketinggian, lihat dari bawah). \"先着順だから急いで行こう\" (Berdasarkan urutan datang, ayo buruan). Mereka langsung ke lokasi helikopter (Lokasi 2). Jawaban B (Lokasi ke-2).",
  },

  // ── Q3 (order 1223) answer A — Disaster fair → first aid (venue 1) ──
  1223: {
    questionTranslation: "Di pameran pencegahan bencana, pria dan wanita sedang berbicara. Mereka akan pergi ke tempat yang mana berikutnya?",
    optionTranslations: [
      "Lokasi ke-1",
      "Lokasi ke-2",
      "Lokasi ke-3",
      "Lokasi ke-4",
    ],
    rationale: "Setelah dari helikopter (Lokasi 2). Wanita tertarik renang pakai baju: \"服を着たまま泳ぐっていうのを興味あるけどあと3時間にあるから\" (Tertarik renang pakai baju, tapi masih 3 jam lagi). Pria: \"応急手当はどう。役立ちそうだしそうだね。じゃあ次はそれに行こう\" (Bagaimana pertolongan pertama? Kedengarannya berguna. Ayo ke sana selanjutnya). Jawaban A (Lokasi ke-1 = pertolongan pertama).",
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

console.log(`\n${APPLY ? "Applied" : "Would apply"} ${updated} overrides for Dec 2021 N2`);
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
