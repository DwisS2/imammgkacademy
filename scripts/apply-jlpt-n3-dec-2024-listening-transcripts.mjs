import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n3-mock-test-december-2024/";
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
console.log("Found " + rows.length + " questions for Dec 2024 N3");

const overrides = {
  // ── PROBLEM 1 (orders 752–757) ──

  // Q1 (752) C — Fix the discussion part of the trip report
  752: {
    questionTranslation: "Di kantor, kepala bagian dan pria berbicara. Bagian mana dari laporan perjalanan dinas yang harus diperbaiki pria?",
    optionTranslations: ["Tujuan perjalanan dinas", "Informasi orang yang ditemui", "Hasil pembicaraan", "Tanggal kunjungan berikutnya"],
    rationale: "Kepala bagian: tujuan dan orang yang ditemui sudah OK. Tapi bagian pembicaraan sulit dipahami — apa yang akhirnya diputuskan tidak jelas. \"話し合いについては最終的にどうなったのかが分かりにくい\". Jawaban C.",
  },

  // Q2 (753) C — Write on application form and submit
  753: {
    questionTranslation: "Di perpustakaan, mahasiswa laki-laki dan petugas berbicara. Apa yang akan dilakukan mahasiswa untuk memesan buku?",
    optionTranslations: ["Daftar lewat komputer", "Buat kartu perpustakaan", "Tulis di formulir pendaftaran dan serahkan", "Kembalikan buku yang dipinjam"],
    rationale: "Komputer bermasalah. Petugas: kalau punya kartu perpustakaan, tulis di formulir pendaftaran dan serahkan (申し込み用紙に書いて出していただければ予約できます). Jawaban C.",
  },

  // Q3 (754) A — アイ (put program + arrange chairs)
  754: {
    questionTranslation: "Di ruang klub musik kampus, mahasiswi dan mahasiswa berbicara. Apa yang harus dilakukan mahasiswi setelah ini?",
    optionTranslations: ["アイ", "アウ", "アエ", "イウエ"],
    rationale: "Instruksi: taruh program di meja resepsionis gymnasium (ア), bantu susun kursi bersama-sama (イ). Alat musik besar sudah dibawa orang lain. Jadi アイ (A+I). Jawaban A.",
  },

  // Q4 (755) B — Ask the company president about his schedule
  755: {
    questionTranslation: "Di kantor, wanita dan pria berbicara tentang seminar karyawan baru. Apa yang harus dilakukan wanita terlebih dahulu?",
    optionTranslations: ["Ubah waktu pemesanan tempat", "Tanyakan jadwal kepada presiden direktur", "Temui guru", "Perbaiki jadwal"],
    rationale: "Tahun lalu mulai jam9, banyak keluhan. Tahun ini mau mundur30 menit ke9:30. Wanita diminta tanyakan ke presiden direktur apakah boleh30 menit lebih singkat (社長に去年より30分短くなってもいいかご都合を聞いてみて). Jawaban B.",
  },

  // Q5 (756) D — Change what he eats at night (cup ramen)
  756: {
    questionTranslation: "Di pemeriksaan kesehatan, dokter dan pria berbicara. Apa yang akan diubah pria?",
    optionTranslations: ["Kebiasaan melihat HP sebelum tidur", "Waktu masuk selimut malam hari", "Waktu makan", "Makanan yang dimakan malam hari"],
    rationale: "Pria susah tidur, makan cup ramen sebelum tidur (カップ麺を食べて寝る). Dokter: makan malam terlalu dekat dengan tidur memengaruhi kualitas tidur. Yang diubah: makanan malam hari. Jawaban D.",
  },

  // Q6 (757) C — Get on the bus
  757: {
    questionTranslation: "Di bus dalam perjalanan ke pasar untuk observasi, pria dan wanita berbicara. Apa yang akan dilakukan pria?",
    optionTranslations: ["Makan siang", "Mengamati pasar", "Naik bus", "Memasang tanda nama"],
    rationale: "Pria lupa tanda nama (名札) di meja kantor. Kalau kembali ambil, bus bisa berangkat tanpa dia. Jadi pria tetap naik bus. Jawaban C.",
  },

  // ── PROBLEM 2 (orders 758–763) ──

  // Q1 (758) B — Decided to drive to the company
  758: {
    questionTranslation: "Di kantor, wanita dan pria berbicara. Mengapa pria hari ini naik mobil ke kantor?",
    optionTranslations: ["Karena lupa dokumen", "Karena memutuskan naik mobil ke kantor", "Karena haus", "Karena lupa kartu pos"],
    rationale: "Pria biasanya naik kereta tapi hari ini naik mobil. Di mobil hampir lupa dokumen penting (車の中に忘れるところだった). Jawaban B.",
  },

  // Q2 (759) D — Family conversations increased
  759: {
    questionTranslation: "Di kantor, wanita dan pria berbicara tentang memelihara anjing. Menurut pria, apa yang paling bagus dari memelihara anjing?",
    optionTranslations: ["Jalan-jalan anjing jadi olahraga yang baik", "Bertambahnya kenalan", "Hidup jadi teratur", "Percakapan keluarga bertambah"],
    rationale: "Pria: \"家族で話す機会が多くなった。それが1番だなって思ってる\" (Kesempatan bicara dengan keluarga bertambah. Itu yang paling bagus). Jawaban D.",
  },

  // Q3 (760) B — Take photo of manager and wife
  760: {
    questionTranslation: "Di perusahaan majalah, pria dan wanita berbicara. Untuk apa wanita harus kembali ke toko roti?",
    optionTranslations: ["Untuk mendengar cerita manajer", "Untuk foto berdua manajer dan istri", "Untuk mencicipi roti baru", "Untuk membeli roti"],
    rationale: "Istri manajer tidak ada saat kunjungan pertama. Manajer ingin foto berdua untuk majalah (2人で映っている写真がいい). Jawaban B.",
  },

  // Q4 (761) C — Read books with various content
  761: {
    questionTranslation: "Di SMA, guru berbicara kepada siswa. Apa yang guru ingin siswa lakukan saat liburan musim panas?",
    optionTranslations: ["Berusaha keras dalam kegiatan klub", "Membuat rencana semester depan", "Membaca buku dengan berbagai isi", "Menulis karangan panjang"],
    rationale: "Guru: tantang diri dengan buku berbagai isi yang biasanya tidak dipilih (普段は選ばないような様々な内容の本にチャレンジしてください). Semester depan banyak menulis esai. Jawaban C.",
  },

  // Q5 (762) B — Figured out what work he wants to do
  762: {
    questionTranslation: "Di kampus, mahasiswi dan mahasiswa berbicara tentang bursa kerja. Menurut mahasiswa, apa yang bagus dari ikut bursa kerja?",
    optionTranslations: ["Menemukan perusahaan yang ingin dituju", "Memahami pekerjaan yang ingin dilakukan", "Bisa bicara dengan orang perusahaan yang diinginkan", "Bisa bertukar informasi dengan teman"],
    rationale: "Mahasiswa: \"自分がしたい仕事が見えてきたのが良かった\" (Yang bagus: jadi tahu pekerjaan apa yang ingin kulakukan). Jawaban B.",
  },

  // Q6 (763) C — Light and easy to move
  763: {
    questionTranslation: "Di perusahaan pindahan, pria dan wanita berbicara. Mengapa pria merekomendasikan kotak plastik?",
    optionTranslations: ["Karena sering merakit sendiri", "Karena tidak cedera walau terbentur", "Karena ringan dan mudah dipindahkan", "Karena harganya tidak mahal"],
    rationale: "Pria: kotak plastik ringan dan mudah dipindahkan (軽くて動かしやすい). Bisa ditumpuk, tidak pecah walau terbentur. Jawaban C.",
  },

  // ── PROBLEM 5 (orders 764–767) ──

  // Q1 (764) C — "Would you like one?" (offering sweets)
  764: {
    questionTranslation: "Membeli kue yang enak. Berkata akan memberi ke rekan kerja. Apa yang dikatakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Saat menawarkan makanan: \"1つ召し上がりませんか?\" (Mau satu?) adalah cara yang sopan. Jawaban C.",
  },

  // Q2 (765) B — "This is my seat" (someone in your cinema seat)
  765: {
    questionTranslation: "Di bioskop, orang lain duduk di kursi Anda. Apa yang Anda katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Memberitahu seseorang bahwa mereka duduk di kursi Anda: \"ここは私の席なんですけど\" (Ini kursi saya...). Jawaban B.",
  },

  // Q3 (766) B — "It's going to get on it" (warning about curry on tie)
  766: {
    questionTranslation: "Dasi teman akan terkena kari. Anda ingin memberitahu. Apa yang Anda katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Memperingatkan seseorang: \"ついちゃうよ\" (Akan kena!). Jawaban B.",
  },

  // Q4 (767) A — "May I borrow those scissors?" (asking senior)
  767: {
    questionTranslation: "Ingin menggunakan gunting tapi tidak punya. Apa yang dikatakan ke senior?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Meminjam dengan sopan: \"ハサミをちょっとお借りできますか?\" (Bolehkah saya pinjam guntingnya?). Jawaban A.",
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
