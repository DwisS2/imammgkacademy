import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n3-mock-test-december-2021/";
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
console.log("Found " + rows.length + " questions for Dec 2021 N3");

const overrides = {
  // ── PROBLEM 1 (orders 918–921) ──

  // Q1 (918) C — Flower watering: water roots only, not from above
  918: {
    questionTranslation: "Di toko bunga, pria dan pegawai berbicara. Bagaimana pria menyiram bunga?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Pegawai: siram saat tanah kering, siram ke akar saja. \"根っこの方にだけやるようにしてください。葉っぱにかからないように上からかけちゃいけない\" (Siram ke akar saja, jangan siram dari atas karena kena daun). Jawaban C.",
  },

  // Q3 (919) D — Train: wrong exit (north vs south)
  919: {
    questionTranslation: "Di sekolah, mahasiswi dan mahasiswa berbicara. Mengapa mahasiswa tidak bisa ikut hiking kemarin?",
    optionTranslations: ["アウ", "アエ", "イウ", "イエ"],
    rationale: "Mahasiswa tunggu di depan pintu utara (北口). Padahal kumpul di pintu selatan (南口). \"北口の改札に行ったんじゃない。南口に集合だった\" (Kamu ke pintu utara kan? Kumpulnya di selatan). Jawaban D (イエ).",
  },

  // Q4 (920) B — Visit professor: next Saturday 3pm
  920: {
    questionTranslation: "Di universitas, guru dan mahasiswi berbicara. Kapan mahasiswi pergi ke guru untuk konsultasi penelitian?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Awalnya Sabtu ini jam 3. Guru ada rapat mendadak. Rabu sore mahasiswi ada kuliah sampai 4:30, guru ada kelas jam 5. Akhirnya: \"今週の約束を1週間延ばしましょう。時間も同じ\" (Tunda 1 minggu, waktu sama). Jadinya Sabtu depan jam 3. Jawaban B.",
  },

  // Q6 (921) B — Memo: company rules + photos of family
  921: {
    questionTranslation: "Di kantor, pria dan wanita berbicara. Apa isi memo yang ditulis wanita?",
    optionTranslations: ["ア", "アイ", "イウ", "アイウ"],
    rationale: "Wanita menulis memo. Pria bilang perlu menulis aturan perusahaan (イ) dan foto keluarga (エ). Jawaban B (アイ).",
  },

  // ── PROBLEM 2 (orders 922–927) ──

  // Q1 (922) C — Best thing about new house: has a yard
  922: {
    questionTranslation: "Pria dan wanita berbicara tentang rumah baru wanita. Menurut wanita, apa yang paling bagus dari rumah baru?",
    optionTranslations: ["Lebih luas dari rumah lama", "Dekat stasiun", "Ada halaman", "Dekat kantor"],
    rationale: "Wanita: rumah lebih luas, dekat stasiun. Tapi yang paling disukai: \"一番気に入ってるのは庭があること\" (Yang paling disukai adalah ada halaman). Jawaban C.",
  },

  // Q2 (923) A — Restaurant best thing: taste of food
  923: {
    questionTranslation: "Pria dan wanita berbicara tentang restoran. Menurut wanita, apa yang paling bagus dari restoran?",
    optionTranslations: ["Rasa masakan", "Jumlah masakan", "Piring", "Pelayanan staf restoran"],
    rationale: "Ada pembicaraan tentang rasa, porsi, piring cantik, dan pelayanan. Wanita: \"でもやっぱり料理が最高\" (Tapi memang masakan yang terbaik). Jawaban A.",
  },

  // Q3 (924) D — Hiking: wrong exit (south vs north)
  924: {
    questionTranslation: "Di sekolah, mahasiswi dan mahasiswa berbicara. Mengapa mahasiswa tidak bisa ikut hiking kemarin?",
    optionTranslations: ["Karena salah hari", "Karena salah stasiun", "Karena salah waktu", "Karena salah pintu keluar"],
    rationale: "Mahasiswa tunggu di depan pintu utara (北口) padahal kumpul di pintu selatan (南口). \"間違った\" (Salah). Jawaban D (かいさつぐちをまちがえたから).",
  },

  // Q4 (925) C — Next Saturday 3pm
  925: {
    questionTranslation: "Di universitas, guru dan mahasiswi berbicara. Kapan mahasiswi pergi ke guru untuk konsultasi?",
    optionTranslations: ["Sabtu minggu ini jam 3", "Rabu minggu ini jam 4:30", "Sabtu minggu depan jam 3", "Rabu minggu depan jam 4:30"],
    rationale: "Rabu sore mahasiswi ada kuliah sampai 4:30, guru ada kelas jam 5 (hanya 30 menit). Guru: tunda 1 minggu, waktu sama. \"今週の約束を1週間延ばしましょう。時間も同じで\" (Tunda 1 minggu, waktu sama = Sabtu jam 3). Jawaban C.",
  },

  // Q5 (926) B — Grandmother's best change: got to know neighbors
  926: {
    questionTranslation: "Di radio, wanita berbicara tentang kehidupannya setelah pindah. Menurut wanita, apa perubahan terbaik?",
    optionTranslations: ["Bisa bangun pagi", "Tetangga jadi kenal", "Tidak beli sayur di toko", "Cucu jadi suka sayur"],
    rationale: "Wanita pindah ke pedesaan. Bisa bangun pagi, kebun sayur, tetangga mengajak bicara. \"近所に知り合いがふえたこと\" (Bertambah kenalan di sekitar). Jawaban B.",
  },

  // Q6 (927) C — Photo: birds in the pond
  927: {
    questionTranslation: "Di universitas, dua mahasiswa berbicara. Foto apa yang diambil pria?",
    optionTranslations: ["Foto anak bermain di halaman", "Foto bunga di taman", "Foto burung di kolam", "Foto ikan langka"],
    rationale: "Pria ambil foto burung di kolam (いけにいた鳥の写真). Jawaban C.",
  },

  // ── PROBLEM 5 (orders 928–931) ──

  // Q1 (928) A — Going to party
  928: {
    questionTranslation: "\"Kato, kamu ikut pesta besok kan? Semua teman sekelas juga ikut.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"うんできれば行きたいんだけど\" (Ya, kalau bisa mau ikut) — respons menunjukkan keinginan pergi. Jawaban A.",
  },

  // Q2 (929) A — Got part-time job from senior
  929: {
    questionTranslation: "\"Saya akhirnya dapat kerja paruh waktu yang diperkenalkan senior.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"よかったねどんなバイト\" (Syukurlah, kerja apa?) — respons gembira dan bertanya. Jawaban A.",
  },

  // Q3 (930) C — Payment deadline
  930: {
    questionTranslation: "\"Ini harus dibayar sampai kapan?\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"できるだけ早く払ってください\" (Bayar secepat mungkin) — menjawab pertanyaan tentang tenggat. Jawaban C.",
  },

  // Q4 (931) B — One month vacation: travel
  931: {
    questionTranslation: "\"Kalau bisa ambil libur 1 bulan, mau ngapain?\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"やっぱり旅行がいいな\" (Memang traveling yang paling bagus) — menanggapi pertanyaan tentang liburan panjang. Jawaban B.",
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
