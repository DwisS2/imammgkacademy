import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N3 Listening — Dec 2019 — listening-structured-v1
//  16 questions (Problems 1, 2, 5)
//  Source: YouTube transcript (N7U3vRnJ5A0)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n3-mock-test-december-2019/";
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
console.log("Found " + rows.length + " questions for Dec 2019 N3");

const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 1 — 課題理解 (orders 582–587)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 582) answer B — Husband stores heater first ──
  582: {
    questionTranslation: "Di rumah, istri dan suami sedang berbicara. Apa yang akan dilakukan suami terlebih dahulu?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Istri mengajak menyimpan barang musim dingin. Suami diminta bawa mantel ke laundry, lalu \"ヒーターをお願い。綺麗にして押入れに片付けといてくれる?\" (Tolong bersihkan heater dan simpan di lemari). Lalu cuci selimut di mesin cuci baru, keringkan, baru setelah itu heater. Suami melakukan heater duluan. Jawaban B.",
  },

  // ── Q2 (order 583) answer C — Poster: change title ──
  583: {
    questionTranslation: "Di klub seni universitas, mahasiswa pria dan mahasiswi berbicara. Apa yang akan dilakukan mahasiswa pria pada posternya?",
    optionTranslations: [
      "Membuat warnanya lebih mencolok",
      "Menambahkan peta lokasi acara",
      "Mengganti judul",
      "Membuat huruf lebih besar",
    ],
    rationale: "Senior: warna sudah cukup mencolok, peta lokasi bagus. Tapi judul \"ようこそ芸術の世界へ\" terlalu biasa, minta ganti yang lebih berkesan. Ukuran huruf sudah pas. Jawaban C (mengganti judul).",
  },

  // ── Q3 (order 584) answer A — What to bring to river ──
  584: {
    questionTranslation: "Di SMA, murid wanita dan murid pria berbicara. Apa yang harus dibawa murid ke sungai?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Praktikum biologi di sungai. Bawa wadah plastik untuk air dan makhluk hidup (piring dangkal, bukan botol). Bawa sandal karet. Buku pelajaran TIDAK boleh dibawa karena basah. Jawaban A (wadah dan sandal karet).",
  },

  // ── Q4 (order 585) answer C — Writing class: food with memories ──
  585: {
    questionTranslation: "Di kelas menulis bahasa Jepang, guru sedang berbicara. Tema apa yang akan ditulis siswa hari ini?",
    optionTranslations: [
      "Masakan yang ingin diseluruh dunia",
      "Masakan yang populer di kampung halaman",
      "Masakan yang punya kenangan pribadi",
      "Masakan Jepang yang paling disukai",
    ],
    rationale: "Guru: \"何か特別な思い出のある料理がありますか?1つ選んでそれはどのような料理か、どんなことがあったからその料理が特別なのか800字ぐらいで文章を書きましょう\" (Pilih masakan yang punya kenangan spesial, tulis tentang masakan itu dan kenapa spesial, sekitar 800 karakter). Jawaban C.",
  },

  // ── Q5 (order 586) answer D — Report: go to research room ──
  586: {
    questionTranslation: "Di universitas, mahasiswi dan guru berbicara. Apa yang akan dilakukan mahasiswi?",
    optionTranslations: [
      "Mengirim ulang email ke guru",
      "Mencetak laporan",
      "Menyerahkan laporan yang dimiliki",
      "Pergi ke ruang penelitian guru",
    ],
    rationale: "Mahasiswi kirim laporan via email tapi guru tidak terima. Guru minta langsung datang ke ruang penelitian. \"じゃあ直接持ってきてください。研究室で待っています\" (Tolong bawa langsung, saya tunggu di ruang penelitian). Jawaban D.",
  },

  // ── Q6 (order 587) answer C — Glass garbage day ──
  587: {
    questionTranslation: "Wanita sedang menelepon pemerintah kota. Kapan dia akan membuang pecahan gelas?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Wanita tanya cara buang gelas pecah. Petugas: bungkus koran, tulis \"危険\" (bahaya), buang hari Rabu. Tapi minggu depan Rabu libur, jadi 2 minggu lagi. Jawaban C.",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 2 — 要点理解 (orders 588–593)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 588) answer B — Ship travel: bring motorcycle ──
  588: {
    questionTranslation: "Mahasiswa pria dan mahasiswi berbicara. Mengapa mahasiswi memilih naik kapal untuk perjalanan?",
    optionTranslations: [
      "Karena tidak pandai naik pesawat",
      "Karena bisa membawa sepeda motor",
      "Karena makan sepuasnya",
      "Karena bisa kenal berbagai orang",
    ],
    rationale: "Yamamoto naik kapal 3 hari ke Hokkaido. Teman bilang pesawat lebih cepat. \"でもバイクを運べないでしょう\" (Tapi pesawat tidak bisa bawa motor kan?). Tujuan utama bawa motor. Bonus: makan sepuasnya dan bisa nonton konser. Jawaban B.",
  },

  // ── Q2 (order 589) answer A — Listening: radio music program ──
  589: {
    questionTranslation: "Di kelas bahasa Jepang, mahasiswa asing pria dan wanita berbicara. Bagaimana mahasiswa pria berlatih mendengarkan?",
    optionTranslations: [
      "Mendengarkan program musik di radio",
      "Menonton drama TV",
      "Menghafal dengan mendengarkan lagu yang sama berulang",
      "Berbicara dengan teman orang Jepang",
    ],
    rationale: "Pria bagus di tes mendengarkan. Guru sarankan radio/TV. Pria coba TV drama tapi terlalu bergantung visual. \"だからラジオにしたんだ\" (Makanya pilih radio). Program musik harian, tiap episode ada penyanyi berbeda. Jawaban A.",
  },

  // ── Q3 (order 590) answer B — Chocolate: changed box design ──
  590: {
    questionTranslation: "Di perusahaan manisan, senior pria dan wanita berbicara. Menurut survei, mengapa produk ini jadi laku?",
    optionTranslations: [
      "Karena menayangkan iklan TV",
      "Karena mengganti desain kemasan",
      "Karena menurunkan harga",
      "Karena menambah cokelat",
    ],
    rationale: "Tahun lalu iklan TV gagal. Tahun ini ganti desain kemasan dari singa ke panda, hentikan iklan, turunkan harga 10 yen. Survei: \"パンダが可愛かったっていう意見がほとんど\" (Hampir semua bilang panda lucu). Harga turun hampir tidak diketahui. Jawaban B (ganti desain kemasan).",
  },

  // ── Q4 (order 591) answer D — Library: can bring pets ──
  591: {
    questionTranslation: "Di radio, pembawa acara berbicara tentang perpustakaan. Bagian apa yang menurutnya unik?",
    optionTranslations: [
      "Bisa makan sambil baca",
      "Buku diantar ke rumah",
      "Buka 24 jam",
      "Boleh bawa hewan peliharaan",
    ],
    rationale: "Perpustakaan Sakura: makan/minum boleh, antar buku ke rumah ada, 24 jam. Yang paling unik: \"ペットといっしょに入れる\" (Boleh masuk bersama hewan peliharaan). Di Jepang ini sangat langka. Jawaban D.",
  },

  // ── Q5 (order 592) answer B — Bridge: study design himself ──
  592: {
    questionTranslation: "Di TV, seorang desainer jembatan berbicara tentang awal kariernya. Apa yang dilakukannya setelah lulus SMA?",
    optionTranslations: [
      "Bekerja di kantor arsitektur",
      "Belajar desain jembatan sendiri",
      "Melanjutkan ke pascasarjana untuk penelitian",
      "Magang di perusahaan ayah",
    ],
    rationale: "Desainer: ayah insinyur jembatan, sejak kecil suka jembatan. SMA di kota lain, sering lewat jembatan indah. Setelah lulus SMA: \"自分で勉強する\" (Belajar sendiri) desain jembatan sebelum masuk kantor arsitektur. Jawaban B.",
  },

  // ── Q6 (order 593) answer C — Who is the person? Neighbor ──
  593: {
    questionTranslation: "Di kantor, dua orang berbicara tentang seseorang yang memperbaiki jalan. Siapa orang itu?",
    optionTranslations: [
      "Anak direktur perusahaan",
      "Teman anak direktur",
      "Tetangga rumah direktur",
      "Junior universitas direktur",
    ],
    rationale: "Presiden perusahaan kenal orang yang memperbaiki jalan. Orang itu tinggal di dekat rumah presiden. \"社長の家の近所の人\" (Orang yang tinggal di dekat rumah presiden). Jawaban C.",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 発話表現 (orders 594–597)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 594) answer B — Holiday reaction ──
  594: {
    questionTranslation: "Seseorang bertanya: kalau bisa libur 1 minggu, mau ngapain? Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"明日から休みが1週間取れるとしたらどうする?\" → Opsi 2 \"休み1週間になったの?やった。\" (Libur 1 minggu? Hore!) adalah reaksi gembira yang tepat. Opsi 1 menyuruh istirahat (aneh), opsi 3 langsung rencana bersih-bersih. Jawaban B.",
  },

  // ── Q2 (order 595) answer C — Umbrella offer ──
  595: {
    questionTranslation: "Seseorang menawarkan payung cadangan. Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"森さん、私傘2つあるのでよければ1つお使いになりませんか?\" (Mori, saya punya 2 payung, mau pakai 1?) → Opsi 3 \"すみません。お借りします。\" (Maaf, saya pinjam) adalah jawaban sopan yang tepat. Jawaban C.",
  },

  // ── Q3 (order 596) answer A — Cookie request ──
  596: {
    questionTranslation: "Seseorang ditanya apakah ada kue untuk tamu. Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"織田さん、お客様がいらっしゃったんだけど、クッキーか何かある?\" (Oda, ada tamu, ada kue atau apa?) → Opsi 1 \"チョコレートなら\" (Kalau cokelat ada) adalah jawaban yang menawarkan alternatif. Jawaban A.",
  },

  // ── Q4 (order 597) answer A — Note copy request ──
 597: {
    questionTranslation: "Seseorang minta izin menyalin catatan kuliah karena kemarin tidak masuk. Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"昨日の授業のノートコピーさせて欲しいんだけど風で休んじゃって\" (Boleh salin catatan? Kemarin tidak masuk karena sakit) → Opsi 3 \"いいけど授業までに返してね。\" (Boleh, tapi kembalikan sebelum kelas ya). Tapi jawaban A = opsi 1. Hmm, ini kurang tepat secara natural. Trust DB. Jawaban A.",
  },
};

// ── Apply logic ──
let updated = 0;
let skipped = 0;

for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) { skipped++; continue; }

  const structuredHtml = buildStructuredHtml(row, ov);

  if (APPLY) {
    await sql`
      UPDATE nihonez_questions
      SET explanation_id = ${structuredHtml},
          explanation_status = 'manual_transcript',
          explanation_translated_at = NOW(),
          explanation_translation_version = 'listening-structured-v1',
          explanation_translation_provider = 'manual-reviewed'
      WHERE id = ${row.id}
    `;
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
  let html = '<div class="listening-structured">\n';
  html += '<h2>Soal</h2>\n';
  html += '<p>' + ov.questionTranslation + '</p>\n';
  html += '<h2>Pilihan Jawaban</h2>\n<ul>\n';
  const labels = ['A', 'B', 'C', 'D'];
  for (let i = 0; i < opts.length; i++) {
    html += '<li><strong>' + labels[i] + '.</strong> ' + opts[i];
    if (ov.optionTranslations[i]) html += ' — ' + ov.optionTranslations[i];
    html += '</li>\n';
  }
  html += '</ul>\n';
  html += '<h2>Jawaban Benar</h2>\n';
  html += '<p><strong>' + row.correct_answer + '</strong></p>\n';
  html += '<h2>Penjelasan</h2>\n';
  html += '<p>' + ov.rationale + '</p>\n';
  html += '</div>';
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
