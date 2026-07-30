import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n3-mock-test-july-2023/";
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
console.log("Found " + rows.length + " questions for Jul 2023 N3");

const overrides = {
  // ── PROBLEM 1 (orders 1170–1175) ──

  // Q1 (1170) C — Leave dog at pet hotel
  1170: {
    questionTranslation: "Pria dan wanita berbicara. Apa yang akan dilakukan pria dengan anjingnya akhir pekan depan?",
    optionTranslations: ["Titip ke Nishida-san", "Bawa ke rumah orang tua", "Titip di hotel hewan", "Tinggal di rumah"],
    rationale: "Pria harus pulang ke rumah orang tua, ayah alergi anjing. Nishida-san mau pergi traveling. \"ペットホテルに預けたら\" (Coba titip di hotel hewan). Pria setuju. Jawaban C.",
  },

  // Q2 (1171) D — Copy 13 sets, give to Kimura-san
  1171: {
    questionTranslation: "Di kantor, kepala bagian dan pria berbicara. Berapa salinan dokumen yang difotokopi pria dan kepada siapa diserahkan?",
    optionTranslations: ["3 salinan, serahkan ke kepala bagian", "3 salinan, serahkan ke Kimura-san", "13 salinan, serahkan ke kepala bagian", "13 salinan, serahkan ke Kimura-san"],
    rationale: "Awalnya 10 salinan, lalu tambah 3 untuk tim penjualan. Total 13. Serahkan ke Kimura-san di ruang rapat. Jawaban D.",
  },

  // Q3 (1172) B — Cook chicken and cabbage dinner
  1172: {
    questionTranslation: "Di rumah, mahasiswa asing dan ibu angkat berbicara. Apa yang akan dilakukan mahasiswa asing sore ini?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Ibu minta masak masakan yang dulu dibuat (ayam dan kol). Mahasiswa setuju. Printer sudah diperbaiki (tinta habis). Jawaban B.",
  },

  // Q4 (1173) D — Work part-time until March 22 (Saturday)
  1173: {
    questionTranslation: "Di restoran, manajer dan mahasiswi berbicara. Sampai tanggal berapa mahasiswi kerja paruh waktu?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Mahasiswi kerja 3 hari seminggu. Maret penuh terlalu lama, akhirnya sampai 22 Maret (Sabtu terakhir yang bisa). Jawaban D.",
  },

  // Q5 (1174) B — Prepare venue
  1174: {
    questionTranslation: "Di universitas, dua mahasiswa berbicara tentang persiapan acara. Apa yang akan dilakukan wanita?",
    optionTranslations: ["Siapkan brosur", "Persiapkan tempat acara", "Kirim email ke peserta", "Buat ulang jadwal"],
    rationale: "Wanita akan menyiapkan tempat acara (会場のじゅんびをする). Jawaban B.",
  },

  // Q6 (1175) A — Write name on schedule table
  1175: {
    questionTranslation: "Di universitas, guru dan mahasiswa berbicara tentang persiapan wawancara kerja. Apa yang akan dilakukan mahasiswa terlebih dahulu?",
    optionTranslations: ["Tulis nama di tabel jadwal", "Latihan wawancara", "Pikirkan jawaban pertanyaan", "Siapkan jas"],
    rationale: "Guru: tulis nama di tabel jadwal wawancara (日時を書いたひょうに名前を書く) terlebih dahulu. Jawaban A.",
  },

  // ── PROBLEM 2 (orders 1176–1181) ──

  // Q1 (1176) B — Meet sister's children
  1176: {
    questionTranslation: "Di kampus, dua mahasiswa berbicara. Apa yang paling ingin dilakukan wanita saat liburan?",
    optionTranslations: ["Jalan-jalan dengan teman", "Bertemu keponakan (anak kakak)", "Pergi onsen dengan keluarga", "Mulai kerja paruh waktu baru"],
    rationale: "Wanita paling ingin bertemu anak kakaknya (姉の子どもに会うこと). Jawaban B.",
  },

  // Q2 (1177) C — Today 4 PM from tomorrow
  1177: {
    questionTranslation: "Di toko, pelanggan dan pegawai berbicara. Kapan kemeja bisa diambil?",
    optionTranslations: ["Hari ini jam 4 sore", "Hari ini jam 5 sore", "Besok jam 4 sore", "Besok jam 5 sore"],
    rationale: "Pegawai: \"じゃあ明日の午後4時にお取りください\" (Ambil besok jam 4 sore). Jawaban C.",
  },

  // Q3 (1178) C — Easy to make delicious food
  1178: {
    questionTranslation: "Di TV, komentator berbicara tentang panci. Keunggulan apa yang paling disukai?",
    optionTranslations: ["Ringan dan mudah digunakan", "Bisa masak sehat", "Bisa masak enak dengan mudah", "Pegangan bisa dilepas"],
    rationale: "Komentator: yang paling bagus adalah bisa masak enak dengan mudah (かんたんにおいしい料理ができること). Jawaban C.",
  },

  // Q4 (1179) B — Japanese sounds beautiful
  1179: {
    questionTranslation: "Di radio, pria asing berbicara. Mengapa pria mulai belajar bahasa Jepang?",
    optionTranslations: ["Karena ingin kerja di Jepang", "Karena merasa suara bahasa Jepang indah", "Karena tertarik manga Jepang", "Karena ingin tahu budaya berbeda"],
    rationale: "Pria: \"日本語の音がきれいだと思ったから\" (Karena merasa suara bahasa Jepang indah). Jawaban B.",
  },

  // Q5 (1180) D — Put title on table
  1180: {
    questionTranslation: "Di universitas, guru berbicara tentang laporan eksperimen. Apa yang perlu dilakukan mahasiswa?",
    optionTranslations: ["Tulis tujuan eksperimen", "Tulis metode eksperimen dengan benar", "Buat tabel hasil", "Beri judul pada tabel"],
    rationale: "Guru: tabel sudah bagus tapi perlu diberi judul (ひょうにタイトルをつけること). Jawaban D.",
  },

  // Q6 (1181) C — Upload photos to internet
  1181: {
    questionTranslation: "Di kampus, dua mahasiswa berbicara. Mengapa wanita belajar komputer?",
    optionTranslations: ["Karena dibutuhkan untuk kerja", "Karena ingin lihat berbagai situs", "Karena ingin unggah foto ke internet", "Karena suami sarankan belajar"],
    rationale: "Wanita ingin mengunggah foto ke internet (インターネットに写真をのせたいから). Jawaban C.",
  },

  // ── PROBLEM 5 (orders 1182–1185) ──

  // Q1 (1182) A — Help with organizing warehouse
  1182: {
    questionTranslation: "\"Tanaka-san, saya minta tolong bantu beres-beres gudang.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"いいですよ。今からですか?\" (Boleh. Sekarang?) — menerima permintaan bantuan. Jawaban A.",
  },

  // Q2 (1183) A — Happy to be helpful
  1183: {
    questionTranslation: "\"Rin-san, berkat saran kamu, presentasi sosiologi saya lancar.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"役に立てて嬉しいよ\" (Senang bisa membantu) — merespons terima kasih dengan hangat. Jawaban A.",
  },

  // Q3 (1184) B — Knows a lot about baseball
  1184: {
    questionTranslation: "Kato-san di kelas itu paham baseball ya. Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"野球のことよく知ってるよね\" (Dia memang tahu banyak tentang baseball) — setuju dengan penilaian. Jawaban B.",
  },

  // Q4 (1185) C — Thank you, will ask if needed
  1185: {
    questionTranslation: "\"Yamada-san, kalau ada yang tidak jelas tentang kerja, tanyakan saja.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"わかりました。ありがとうございます\" (Baik, terima kasih) — menerima tawaran bantuan dengan sopan. Jawaban C.",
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
