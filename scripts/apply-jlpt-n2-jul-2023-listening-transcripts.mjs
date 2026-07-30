import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Jul 2023 — listening-structured-v1
//  14 questions (Problems 1, 2, 5)
//  Source: YouTube transcript (eHpJHzOjcIA)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-july-2023/";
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
console.log("Found " + rows.length + " questions for Jul 2023 N2");

const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 1 — 課題理解 (orders 1453–1457)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1453) answer C — Orientation → study tips ──
  1453: {
    questionTranslation: "Di universitas, mahasiswi internasional dan guru sedang berbicara. Topik apa yang akan dibahas mahasiswi di orientasi mahasiswa baru?",
    optionTranslations: [
      "Kegiatan klub",
      "Cara memilih pekerjaan paruh waktu",
      "Tips dan trik belajar",
      "Persiapan untuk mencari kerja",
    ],
    rationale: "Guru meminta Han berbagi pengalaman di orientasi karena prestasinya yang unggul. \"優秀な成績だということでハさんの勉強の進め方やその工夫などについて紹介して欲しいんです\" (Karena prestasi excellent, ingin kamu perkenalkan cara belajar dan tips-tipsnya). Han bertanya tentang klub/kerja → guru bilang mahasiswa lain yang akan membahas itu. Jawaban C (tips dan trik belajar).",
  },

  // ── Q2 (order 1454) answer B — Farm → pull weeds ──
  1454: {
    questionTranslation: "Di pertanian, petani wanita dan pekerja paruh waktu pria sedang berbicara. Pekerjaan apa yang akan dilakukan pria terlebih dahulu?",
    optionTranslations: [
      "Memanen bawang daun",
      "Mencabut rumput liar",
      "Menabur bayam",
      "Menggolah tanah",
    ],
    rationale: "Petani: musim ini panen bawang daun. \"ネギの畑の雑草を抜く作業やってもらえますか?\" (Bisa tolong cabut rumput di ladang bawang?). Besok panen pakai mesin, kalau ada rumput bisa tersangkut di mesin. Setelah selesai, tabur benih bayam bersama. \"土を耕すのは住んでるから\" (Menggolah tanah nanti). Jawaban B (mencabut rumput liar).",
  },

  // ── Q3 (order 1455) answer B — Seminar → check transfer details ──
  1455: {
    questionTranslation: "Di universitas, mahasiswa pria dan wanita sedang berbicara. Apa yang akan dilakukan mahasiswa pria terlebih dahulu?",
    optionTranslations: [
      "Mendaftar dari website",
      "Memeriksa detail transfer",
      "Membayar biaya di bank",
      "Membuat kartu kredit",
    ],
    rationale: "Pria mau daftar seminar bisnis tapi belum punya kartu kredit. Wanita: \"ホームページに振り込み先の銀行名と講座番号が書いてあるから振り込みでも払えるよ。確認してみて\" (Di website ada nama bank dan nomor rekening, bisa bayar transfer. Coba cek). Pria: \"もう一度ホームページ見てみる\" (Lihat website lagi). Jawaban B (memeriksa detail transfer).",
  },

  // ── Q4 (order 1456) answer B — Lighting → change fixture material ──
  1456: {
    questionTranslation: "Di kantor arsitektur, wanita dan kepala bagian sedang berbicara tentang desain pencahayaan. Apa yang akan diubah wanita?",
    optionTranslations: [
      "Posisi lampu",
      "Material lampu",
      "Kekuatan cahaya",
      "Warna cahaya",
    ],
    rationale: "Mereka mendiskusikan desain pencahayaan. Kepala bagian menyarankan mengubah material lampu. \"照明器具の素材を変える\" (Mengubah material perangkat pencahayaan). Jawaban B (material lampu).",
  },

  // ── Q5 (order 1457) answer C — Event → place envelopes on desks ──
  1457: {
    questionTranslation: "Di tempat acara, staf sedang menyiapkan. Apa yang akan dilakukan wanita?",
    optionTranslations: [
      "Menyusun meja dan kursi",
      "Memasang komputer",
      "Meletakkan amplop di meja",
      "Menyambut pengunjung",
    ],
    rationale: "Persiapan acara. Wanita diminta meletakkan amplop di atas meja. \"机に封筒を置く\" (Meletakkan amplop di meja). Jawaban C.",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 2 — ポイント理解 (orders 1458–1463)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1458) answer B — Forestry event → work experience ──
  1458: {
    questionTranslation: "Acara kehutanan. Wanita paling tertarik dengan kegiatan yang mana?",
    optionTranslations: [
      "Ceramah tentang kehutanan daerah",
      "Pengalaman kerja dasar di gunung",
      "Latihan pernapasan buatan",
      "Kerajinan dari kayu",
    ],
    rationale: "Ada 4 kegiatan: ceramah kehutanan, pengalaman kerja dasar di gunung, latihan napas buatan, kerajinan kayu. Pria tertarik kerajinan kayu. Wanita: \"でも私はやっぱり作業が1番楽しみ\" (Tapi saya paling menantikan pengalaman kerja). Jawaban B (pengalaman kerja dasar di gunung).",
  },

  // ── Q2 (order 1459) answer C — Bakery → create homepage ──
  1459: {
    questionTranslation: "Di toko roti, manajer dan staf sedang berbicara. Apa yang mereka putuskan untuk meningkatkan pelanggan?",
    optionTranslations: [
      "Menurunkan harga roti",
      "Mempercepat jam tutup",
      "Membuat website",
      "Menempelkan kupon di selebaran",
    ],
    rationale: "Pelanggan berkurang. Harga bahan naik → tidak bisa turunkan harga. Buka pagi → sulit cari pegawai. Sebelumnya bagi selebaran + kupon → tidak efektif. Staf: \"今はスマートフォンと聞けば遠くでもお店の情報を検索して買いに行く人多い\" (Sekarang banyak yang cari info toko lewat smartphone). \"ホームページを作ろう\" (Ayo buat website). Jawaban C (membuat website).",
  },

  // ── Q3 (order 1460) answer A — School → meet other parents ──
  1460: {
    questionTranslation: "Wanita dengan anak SD dan pria sedang berbicara. Apa alasan pria mulai membantu di sekolah?",
    optionTranslations: [
      "Bisa kenal dengan orang tua lain",
      "Bisa berguna untuk daerah",
      "Bisa mengenal guru-guru",
      "Bisa melihat keadaan anak di sekolah",
    ],
    rationale: "Pria (Yamamoto): \"息子が入学した頃、ちょうど仕事以外でも人間関係を広げたいと思っていたから、他の保護者の皆さんと知り合えないかと思って\" (Saat anak masuk SD, ingin memperluas hubungan di luar kerja, berharap bisa kenal orang tua lain). Jawaban A (bisa kenal dengan orang tua lain).",
  },

  // ── Q4 (order 1461) answer C — Kimono → enjoy combining accessories ──
  1461: {
    questionTranslation: "Pria dan wanita sedang berbicara tentang kimono. Mengapa wanita menjadi suka kimono?",
    optionTranslations: [
      "Karena bisa memilih dari berbagai harga",
      "Karena barang lama pun tidak terasa usang",
      "Karena bisa menikmati kombinasi dengan obi dan aksesoris",
      "Karena bisa menarik perhatian",
    ],
    rationale: "Wanita beli kimono murah di flea market. Pria tertarik tapi sulit. Wanita: \"お店の人が教えてくれたんだけど、合わせるもので同じ着物とは思えないってぐらい印象が変わるんだよ。私そこから毎日着るのが好きになっちゃった\" (Toko mengajarkan: kombinasi berbeda bisa mengubah kesan kimono yang sama, sejak itu suka pakai setiap hari). Jawaban C (menikmati kombinasi obi dan aksesoris).",
  },

  // ── Q5 (order 1462) answer A — Health → walking contest ──
  1462: {
    questionTranslation: "Di kantor, pria dan wanita sedang berbicara tentang kesehatan karyawan. Metode apa yang akan diterapkan?",
    optionTranslations: [
      "Pelaksanaan lomba jalan kaki",
      "Publikasi video senam",
      "Pemberian alat olahraga",
      "Saran makanan",
    ],
    rationale: "Mereka mendiskusikan cara meningkatkan kesehatan karyawan. \"ウォーキングコンテストの実施\" (Pelaksanaan kontes jalan kaki). Jawaban A.",
  },

  // ── Q6 (order 1463) answer C — Ocean → international cooperation ──
  1463: {
    questionTranslation: "Di TV, peneliti sedang berbicara tentang pengukuran suhu laut. Menurut peneliti, apa yang paling penting?",
    optionTranslations: [
      "Mengukur suhu laut dalam",
      "Mengembangkan alat ukur suhu permukaan laut",
      "Mendapatkan kerja sama dari berbagai negara",
      "Menganalisis data yang sangat banyak",
    ],
    rationale: "Peneliti menjelaskan pentingnya kerja sama internasional dalam pengukuran suhu laut. \"世界各国の協力を得ること\" (Mendapatkan kerja sama dari negara-negara di seluruh dunia). Jawaban C.",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 統合理解 (orders 1464–1466)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1464) answer C — Museum → children choose one craft ──
  1464: {
    questionTranslation: "Di museum, 3 staf sedang berbicara tentang perencanaan kelas sains untuk anak SD. Apa yang mereka putuskan untuk ubah?",
    optionTranslations: [
      "1",
      "2",
      "3",
      "4",
    ],
    rationale: "Kelas sains \"bagaimana suara merambat di udara\". Saat ini: paruh pertama penjelasan teori, paruh kedua kerajinan 2 alat musik (seruling sedotan & drum kaleng). Ingin dipotong. (1) Kurangi jadi 1 kerajinan → ditolak, sudah banyak uji coba. (2) Singkatkan penjelasan → sudah cukup singkat. (4) Potong bahan sebelumnya → tidak banyak menghemat waktu. (3) \"子供に選んでもらうさっきの案にしよう\" (Anak pilih salah satu dari 2 kerajinan). Jawaban C (anak membuat 1 kerajinan saja dari pilihan).",
  },

  // ── Q2 (order 1465) answer A — Film festival → 白い雲 (anime/singing) ──
  1465: {
    questionTranslation: "Mahasiswa pria dan wanita mendengarkan radio tentang festival film. Film mana yang dipilih pria?",
    optionTranslations: [
      "『白い雲』",
      "『緑の列車』",
      "『美しい一日』",
      "『旅の空』",
    ],
    rationale: "4 film: 白い雲=anime (boleh nyanyi & tepuk tangan), 緑の列車=misteri (orkestra live), 美しい一日=romantis (outdoor di taman), 旅の空=musikal (makan di restoran). Pria: \"僕前に映画の音楽に合わせてみんなで歌ってもいいっていう映画見に行ったことがあるんだけど一体感があって楽しかったよ...あの雰囲気をまた味わいたい\" (Pernah nonton film yang boleh nyanyi bersama, seru, mau rasakan lagi). Film yang boleh nyanyi = 白い雲. Jawaban A (白い雲).",
  },

  // ── Q3 (order 1466) answer C — Film festival → 美しい一日 (outdoor) ──
  1466: {
    questionTranslation: "Mahasiswa pria dan wanita mendengarkan radio tentang festival film. Film mana yang dipilih wanita?",
    optionTranslations: [
      "『白い雲』",
      "『緑の列車』",
      "『美しい一日』",
      "『旅の空』",
    ],
    rationale: "Setelah pria memilih 白い雲. Wanita: \"美味しい食事を楽しみながらっていうのも魅力的だけど、解放感がある。外で見てみたいな\" (Makan enak menarik, tapi saya mau nonton di luar dengan perasaan bebas). Film outdoor = 美しい一日 (di Yamakawa Park). \"じゃあそうしよう\" (Kalau begitu pilih itu). Jawaban C (美しい一日).",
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

console.log(`\n${APPLY ? "Applied" : "Would apply"} ${updated} overrides for Jul 2023 N2`);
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
