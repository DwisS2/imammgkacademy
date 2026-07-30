import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n3-mock-test-december-2022/";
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
console.log("Found " + rows.length + " questions for Dec 2022 N3");

const overrides = {
  // ── PROBLEM 1 (orders 1085–1090) ──

  // Q1 (1085) C — Give money to Kawano-san
  1085: {
    questionTranslation: "Di kampus, mahasiswa pria dan mahasiswi berbicara. Apa yang harus dilakukan mahasiswi?",
    optionTranslations: ["Ke loket tiket beli tiket", "Beli tiket lewat internet", "Serahkan uang ke Kawano-san", "Ambil kupon diskon"],
    rationale: "Kawano-san beli tiket untuk semua lewat internet. Mahasiswi harus serahkan uang tiket ke Kawano-san. \"チケット代は川野さんが払っておいてくれるから直接渡してくれる?\" (Uang tiket dibayar Kawano-san, tolong serahkan langsung ke dia). Jawaban C.",
  },

  // Q2 (1086) B — Email documents to teacher
  1086: {
    questionTranslation: "Di universitas, mahasiswa asing pria dan guru wanita berbicara. Apa yang harus dilakukan mahasiswa terlebih dahulu?",
    optionTranslations: ["Cetak dokumen", "Kirim dokumen ke guru lewat email", "Balas email guru", "Tentukan waktu bertemu guru"],
    rationale: "Guru: \"後でメールで送ってください。チェックして返信しますね\" (Kirim lewat email nanti, saya cek dan balas). Mahasiswa harus kirim dokumen dulu. Jawaban B.",
  },

  // Q3 (1087) A — Match: アイ
  1087: {
    questionTranslation: "Di toko kue, manajer pria dan pegawai wanita berbicara. Pencocokan mana yang benar?",
    optionTranslations: ["ア イ", "ア エ", "イ ウ", "ウ エ"],
    rationale: "Manajer minta tolong masukkan kue ke kotak, 50 kotak. Kotak dirakit dulu lalu diisi. Pegawai tidak bisa bungkus dan pita. Jawaban A (アイ).",
  },

  // Q4 (1088) B — Ask all members for address
  1088: {
    questionTranslation: "Di pusat warga, wanita dan petugas resepsionis berbicara. Apa yang harus dilakukan wanita terlebih dahulu?",
    optionTranslations: ["Tulis nama perwakilan", "Tanyakan alamat semua anggota", "Konfirmasi aturan penggunaan", "Bayar biaya penggunaan"],
    rationale: "Petugas: formulir sudah lengkap tapi perlu alamat semua anggota. \"メンバー全員に住所を聞いて\" (Tanyakan alamat semua anggota). Jawaban B.",
  },

  // Q5 (1089) D — Go to literature department resource room
  1089: {
    questionTranslation: "Di perpustakaan universitas, mahasiswa dan pustakawan berbicara. Apa yang akan dilakukan mahasiswa?",
    optionTranslations: ["Ke perpustakaan universitas lain", "Minta pengiriman buku", "Minta fotokopi buku", "Ke ruang bahan departemen sastra"],
    rationale: "Buku yang dicari tidak ada di perpustakaan ini. Pustakawan: \"文学部の資料室に行く\" (Pergi ke ruang bahan departemen sastra). Jawaban D.",
  },

  // Q6 (1090) B — Carry chairs
  1090: {
    questionTranslation: "Di aula, dua orang berbicara tentang persiapan acara. Apa yang akan dilakukan wanita?",
    optionTranslations: ["Pindahkan meja", "Angkut kursi", "Berishkan vas bunga", "Sapu lantai"],
    rationale: "Pria sudah bersihkan vas dan sapu lantai. Meja terlalu berat untuk wanita. \"じゃあ椅子を運んでもらえる?\" (Kalau begitu, bantu angkut kursi ya?). Jawaban B.",
  },

  // ── PROBLEM 2 (orders 1091–1096) ──

  // Q1 (1091) B — Speak a little more slowly
  1091: {
    questionTranslation: "Di universitas, mahasiswa dan guru berbicara tentang presentasi. Nasihat apa yang diberikan guru?",
    optionTranslations: ["Melihat ke depan saat bicara", "Bicara lebih pelan", "Selesai dalam waktu yang ditentukan", "Persingkat presentasi"],
    rationale: "Guru nasihati mahasiswa tentang presentasi. \"もう少しゆっくり話す\" (Bicara lebih pelan sedikit). Jawaban B.",
  },

  // Q2 (1092) B — Zoo with animal interaction area
  1092: {
    questionTranslation: "Pria dan wanita berbicara tentang kebun binatang. Kebun binatang seperti apa yang disukai wanita?",
    optionTranslations: ["Tempat yang luas dan indah", "Ada tempat bermain dengan hewan", "Ada hewan langka", "Jenis hewan banyak"],
    rationale: "Wanita suka kebun binatang yang bisa berinteraksi dengan hewan (動物とあそべる場所があるところ). Jawaban B.",
  },

  // Q3 (1093) D — Rest 1 day a week from practice
  1093: {
    questionTranslation: "Pria dan wanita berbicara tentang olahraga. Strategi apa yang dipilih wanita?",
    optionTranslations: ["Berlatih setiap hari", "Tambah latihan dasar", "Kurangi waktu latihan per hari", "Istirahat 1 hari seminggu dari latihan"],
    rationale: "Wanita memilih istirahat 1 hari seminggu (週1日はれんしゅうを休む) agar tubuh pulih dan performa meningkat. Jawaban D.",
  },

  // Q4 (1094) C — Departure day 6 AM
  1094: {
    questionTranslation: "Di kantor agen perjalanan, petugas dan pelanggan berbicara. Sampai kapan pelanggan bisa membatalkan?",
    optionTranslations: ["Sore hari sebelum keberangkatan jam 6", "Sore hari sebelum keberangkatan jam 8", "Hari keberangkatan jam 6 pagi", "Hari keberangkatan jam 8 pagi"],
    rationale: "Petugas menjelaskan batas pembatalan: \"出発の日の午前6時\" (Hari keberangkatan jam 6 pagi). Jawaban C.",
  },

  // Q5 (1095) B — Wanted to build physical strength
  1095: {
    questionTranslation: "Di radio, wanita berbicara tentang anaknya. Mengapa wanita mendaftarkan anak ke kamp sepak bola?",
    optionTranslations: ["Karena anak mau", "Karena ingin meningkatkan stamina", "Karena ingin meningkatkan kemandirian", "Karena dengar anak akan lebih rajin belajar"],
    rationale: "Wanita daftarkan anak ke kamp sepak bola karena ingin meningkatkan stamina (体力をつけさせたかったから). Jawaban B.",
  },

  // Q6 (1096) A — Efforts to sell products
  1096: {
    questionTranslation: "Di TV, pemilik toko berbicara tentang tokonya. Apa yang dibahas?",
    optionTranslations: ["Upaya menjual produk", "Produk terlaris di toko", "Persiapan sebelum buka toko", "Tahun toko didirikan"],
    rationale: "Pemilik toko membahas upaya menjual produk (しょうひんを売るためのくふう). Jawaban A.",
  },

  // ── PROBLEM 5 (orders 1097–1100) ──

  // Q1 (1097) B — Have been to many places
  1097: {
    questionTranslation: "\"D-san, sejak datang ke Jepang, sudah jalan-jalan ke mana?\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"結構いろんなとこ行ったよ\" (Sudah ke banyak tempat) — menjawab pertanyaan tentang perjalanan. Jawaban B.",
  },

  // Q2 (1098) A — Thanks to everyone's support
  1098: {
    questionTranslation: "\"Nishino-san, pertama kali marathon tapi berhasil sampai akhir.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"みんなの応援があったからだよ\" (Itu berkat dukungan semua orang) — merendah dan berterima kasih. Jawaban A.",
  },

  // Q3 (1099) C — Offer chocolate
  1099: {
    questionTranslation: "\"Lapar nih. Punya snack atau apa?\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"あ、チョコレートあるよ\" (Oh, ada cokelat) — menawarkan apa yang dimiliki. Jawaban C.",
  },

  // Q4 (1100) B — Ask about something
  1100: {
    questionTranslation: "\"Mori-san, ada yang ingin saya tanyakan tentang dokumen perjalanan dinas.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"どんなことですか?\" (Apa itu?) — respons terhadap permintaan bertanya. Jawaban B.",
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
