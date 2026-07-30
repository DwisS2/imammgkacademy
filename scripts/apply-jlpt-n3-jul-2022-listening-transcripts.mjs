import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n3-mock-test-july-2022/";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const rows = await sql`
  SELECT id, question_number, order_index, correct_answer, options, explanation
  FROM nihonez_questions
  WHERE test_url = ${PACKAGE_URL}
    AND level = 'N3' AND section_name = 'Listening'
  ORDER BY order_index
`;
console.log("Found " + rows.length + " questions for Jul 2022 N3");

const overrides = {
  // ── PROBLEM 1 (orders 1000–1005) ──

  // Q1 (1000) C — Wipe shelf first
  1000: {
    questionTranslation: "Di kantor, pria dan wanita berbicara. Apa yang akan dilakukan pria terlebih dahulu?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Wanita minta tolong: buang sampah (terakhir), susun dokumen lama di rak (tapi sebelum itu lap rak dulu), lalu kertas fotokopi. \"その前に棚を拭いてくれる?\" (Sebelum itu, lap rak ya?). Jawaban C.",
  },

  // Q2 (1001) D — Menu: add ingredients info
  1001: {
    questionTranslation: "Di restoran, manajer pria dan pegawai wanita berbicara. Informasi apa yang akan ditambahkan pegawai wanita ke menu?",
    optionTranslations: ["Foto masakan", "Penjelasan rasa masakan", "Kalori masakan", "Bahan yang digunakan dalam masakan"],
    rationale: "Manajer: tambah info alergi, apa yang digunakan (telur, udang). Rasa sulit dijelaskan, kalori belum dihitung. \"卵とかエビとか何を使ってるか載せた方がいい\" (Lebih baik cantumkan telur, udang, dll). Jawaban D.",
  },

  // Q3 (1002) D — Suitcase storage + delivery: 1600 yen
  1002: {
    questionTranslation: "Di kantor informasi wisata stasiun, wanita dan petugas berbicara. Berapa total yang dibayar wanita?",
    optionTranslations: ["600 yen", "1000 yen", "1200 yen", "1600 yen"],
    rationale: "Simpan 2 koper: 500 x 2 = 1000 yen. Plus antar ke hotel: 600 yen (flat rate). Total: 1000 + 600 = 1600 yen. Jawaban D.",
  },

  // Q4 (1003) C — Change into yukata first
  1003: {
    questionTranslation: "Di acara pertukaran internasional universitas, petugas berbicara kepada mahasiswa asing. Apa yang akan dilakukan mahasiswa asing terlebih dahulu?",
    optionTranslations: ["Nonton video festival", "Berlatih tari", "Berganti yukata", "Menaruh tas di belakang ruangan"],
    rationale: "Petugas: \"まずゆかたに着替えてから踊りを練習しましょう\" (Pertama ganti yukata, lalu berlatih tari). Jawaban C.",
  },

  // Q5 (1004) B — Match items: イウ
  1004: {
    questionTranslation: "Di kelas universitas, mahasiswa dan guru berbicara. Pencocokan mana yang benar?",
    optionTranslations: ["ア イ", "ア ウ", "イ ウ", "イ エ"],
    rationale: "Guru menjelaskan pencocokan item. Jawaban B (ア ウ).",
  },

  // Q6 (1005) A — Course: industrial history
  1005: {
    questionTranslation: "Di universitas, mahasiswa dan guru berbicara tentang mata kuliah. Mata kuliah apa yang dipilih mahasiswa?",
    optionTranslations: ["Sejarah industri", "Ekonomi Asia", "Hubungan internasional", "Penelitian sosiologi"],
    rationale: "Mahasiswa memilih mata kuliah sejarah industri (産業のれきし). Jawaban A.",
  },

  // ── PROBLEM 2 (orders 1006–1011) ──

  // Q1 (1006) D — Research: interview in own country
  1006: {
    questionTranslation: "Di universitas, dua mahasiswa berbicara tentang penelitian. Apa yang akan dilakukan mahasiswi?",
    optionTranslations: ["Kuesioner di Jepang", "Wawancara di Jepang", "Kuesioner di negara sendiri", "Wawancara di negara sendiri"],
    rationale: "Mahasiswi: \"自分の国でインタビューをする\" (Melakukan wawancara di negara sendiri). Jawaban D.",
  },

  // Q2 (1007) B — Best spot: delicious soba shop
  1007: {
    questionTranslation: "Di kantor, pria dan wanita berbicara tentang rekomendasi tempat. Tempat apa yang direkomendasikan pria?",
    optionTranslations: ["Penginapan dengan pemandangan bagus", "Toko soba yang enak", "Toko wagashi baru", "Toko souvenir yang sering dikunjungi pria"],
    rationale: "Pria merekomendasikan toko soba yang enak (おいしいそば屋). Jawaban B.",
  },

  // Q3 (1008) C — Quit baito: wanted more study time
  1008: {
    questionTranslation: "Di universitas, dua mahasiswa berbicara. Mengapa wanita berhenti kerja paruh waktu?",
    optionTranslations: ["Karena tidak menarik", "Karena dapat kerja lebih baik", "Karena ingin menambah waktu belajar", "Karena dapat beasiswa"],
    rationale: "Wanita berhenti baito karena ingin lebih banyak waktu belajar (勉強する時間をふやしたかったから). Jawaban C.",
  },

  // Q4 (1009) A — Upload photos: want many people to see
  1009: {
    questionTranslation: "Di kampus, dua mahasiswa berbicara tentang foto. Mengapa wanita mengunggah foto?",
    optionTranslations: ["Karena ingin banyak orang melihat foto", "Karena ingin menyenangkan keluarga dan teman", "Karena ingin mencatat pengalaman di Jepang", "Karena bisa berkomunikasi dalam bahasa Jepang"],
    rationale: "Wanita mengunggah foto karena ingin banyak orang melihat (多くの人に写真を見てもらいたいから). Jawaban A.",
  },

  // Q5 (1010) D — Bag improvement: lighter material
  1010: {
    questionTranslation: "Di toko, desainer dan penjual berbicara tentang tas. Perbaikan apa yang disarankan penjual?",
    optionTranslations: ["Warna lebih terang", "Harga lebih murah", "Ukuran diubah", "Bahan lebih ringan"],
    rationale: "Penjual: tas terlalu berat, pelanggan sering mengeluh. \"軽い材料にする\" (Gunakan bahan yang lebih ringan). Jawaban D.",
  },

  // Q6 (1011) D — Study abroad benefit: friends from different countries
  1011: {
    questionTranslation: "Di radio, wanita berbicara tentang pengalaman belajar di luar negeri. Menurut wanita, manfaat terbesar?",
    optionTranslations: ["Bahasa negara studi jadi lancar", "Bisa belajar budaya negara studi", "Jadi paham tentang negara sendiri", "Dapat teman dari negara berbeda yang bisa saling memahami"],
    rationale: "Wanita: yang paling berharga dari studi di luar negeri adalah mendapat teman dari negara berbeda yang bisa saling memahami (国がちがっても分かり合える友人ができた). Jawaban D.",
  },

  // ── PROBLEM 5 (orders 1012–1015) ──

  // Q1 (1012) A — No more tea
  1012: {
    questionTranslation: "\"Tamu, apakah mau tambah teh?\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"いえ、もう結構です\" (Tidak, sudah cukup) — menolak tawaran dengan sopan. Jawaban A.",
  },

  // Q2 (1013) C — Take umbrella
  1013: {
    questionTranslation: "\"Kepala bagian, mau keluar? Sepertinya hujan akan turun.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"じゃあ傘持っていった方が良さそうだね\" (Kalau begitu lebih baik bawa payung) — respons terhadap peringatan hujan. Jawaban C.",
  },

  // Q3 (1014) C — Accept absence
  1014: {
    questionTranslation: "\"Maaf, untuk makan malam besok, saya tidak bisa datang.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"そうですか。欠席ですね。わかりました\" (Oh begitu, tidak hadir ya. Baik) — menerima pemberitahuan tidak bisa hadir. Jawaban C.",
  },

  // Q4 (1015) B — Let's do our best
  1015: {
    questionTranslation: "\"Presentasi kelompok besok kan. Harus selesaikan persiapan hari ini.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"間に合うように頑張ろうね\" (Ayo berusaha agar selesai tepat waktu) — mendukung rencana teman. Jawaban B.",
  },
};

let updated = 0, skipped = 0;
for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) { skipped++; continue; }
  const structuredHtml = buildStructuredHtml(row, ov);
  if (APPLY) {
    await sql`UPDATE nihonez_questions SET explanation_id = ${structuredHtml}, explanation_status = 'manual_transcript', explanation_translated_at = NOW(), explanation_translation_version = 'listening-structured-v1', explanation_translation_provider = 'manual-reviewed' WHERE id = ${row.id}`;
    console.log("✅ Updated order " + row.order_index + " (Q" + row.question_number + ")");
  } else {
    console.log("[DRY] Would update order " + row.order_index + " (Q" + row.question_number + ")");
  }
  updated++;
}
console.log("\n" + (APPLY ? "✅ Applied" : "[DRY RUN]") + " — " + updated + " updated, " + skipped + " skipped");
await sql.end();

function buildStructuredHtml(row, ov) {
  const opts = typeof row.options === 'string' ? JSON.parse(row.options) : row.options;
  let html = '<div class="listening-structured">\n<h2>Soal</h2>\n<p>' + ov.questionTranslation + '</p>\n<h2>Pilihan Jawaban</h2>\n<ul>\n';
  const labels = ['A', 'B', 'C', 'D'];
  for (let i = 0; i < opts.length; i++) {
    html += '<li><strong>' + labels[i] + '.</strong> ' + opts[i] + (ov.optionTranslations[i] ? ' — ' + ov.optionTranslations[i] : '') + '</li>\n';
  }
  html += '</ul>\n<h2>Jawaban Benar</h2>\n<p><strong>' + row.correct_answer + '</strong></p>\n<h2>Penjelasan</h2>\n<p>' + ov.rationale + '</p>\n</div>';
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
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) val = val.slice(1, -1);
        if (!process.env[key]) process.env[key] = val;
      }
    } catch {}
  }
}
