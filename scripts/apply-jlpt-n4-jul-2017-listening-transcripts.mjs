import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n4-mock-test-july-2017/";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const rows = await sql`
  SELECT id, question_number, order_index, correct_answer, options, explanation
  FROM nihonez_questions
  WHERE test_url = ${PACKAGE_URL}
    AND level = 'N4' AND section_name = 'Listening'
  ORDER BY order_index
`;
console.log("Found " + rows.length + " questions for jul-2017 N4");

const overrides = {

  // ── PROBLEM 1 ──

  // Q1 (737) ans=A
  737: {
    questionTranslation: "Seorang pria dan wanita berbicara. Pria pergi ke museum seni dengan apa?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Pria ingin ke museum seni dan bertanya transportasi apa yang nyaman. Wanita bilang naik mobil 10 menit, lalu bertanya apakah pria punya sepeda. Karena pria punya sepeda, wanita menyarankan sepeda lebih nyaman. Pria setuju. Jawaban A.",
  },

  // Q2 (738) ans=D
  738: {
    questionTranslation: "Mahasiswa pria dan wanita berbicara. Apa yang akan dibeli mahasiswa pria?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Minggu depan ulang tahun Sato. Mahasiswi sudah beli tas. Pria bingung belum memutuskan. Disarankan cangkir tapi mungkin sudah banyak, lalu disarankan handuk karena Sato sering olahraga. Pria setuju pilih handuk. Jawaban D.",
  },

  // Q3 (739) ans=C
  739: {
    questionTranslation: "Seorang pria dan wanita berbicara. Berapa tiket yang dipesan wanita?",
    optionTranslations: ["2 lembar", "4 lembar", "5 lembar", "6 lembar"],
    rationale: "Pria minta wanita pesan tiket konser. Awalnya 2 orang + 4 teman = 6 tiket. Tapi 1 teman tidak bisa, jadi tinggal 5 orang. Wanita pesan 5 tiket. Jawaban C.",
  },

  // Q4 (740) ans=D
  740: {
    questionTranslation: "Pria dan wanita berbicara tentang foto. Foto mana yang akan dikirim wanita?",
    optionTranslations: ["A dan I (laut & kamar)", "A dan E (laut & universitas)", "I dan U (kamar & universitas)", "I dan E (gunung & universitas)"],
    rationale: "Wanita ingin kirim foto ke orang tua. Foto laut: wajah terlalu kecil, ditolak. Foto gunung: pria bilang bagus, dipilih (I). Foto kamar: kurang rapi, ditolak. Pria sarankan foto depan universitas, dipilih (E). Jadi kirim foto gunung dan depan universitas = I dan E. Jawaban D.",
  },

  // Q5 (741) ans=C
  741: {
    questionTranslation: "Mahasiswa asing pria dan wanita berbicara. Apa yang akan dibawa mahasiswa pria?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Teman pria terluka dan dirawat di rumah sakit. Wanita sarankan bunga, buah, atau buku karena banyak waktu luang di RS. Pria pilih buku karena temannya suka membaca. Jawaban C.",
  },

  // Q6 (742) ans=B
  742: {
    questionTranslation: "Di kantor, pria dan wanita berbicara. Apa yang akan dilakukan wanita hari ini?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Pria diminta atasan gandakan dokumen rapat dan minta wanita mengerjakannya. Pria juga minta siapkan kursi ruang rapat, tapi ruangan sedang dipakai, jadi ditunda besok. Hari ini wanita hanya menggandakan dokumen. Jawaban B.",
  },

  // Q7 (743) ans=B
  743: {
    questionTranslation: "Di kelas, guru berbicara. Besok, jam berapa dan di mana siswa harus berkumpul?",
    optionTranslations: ["Jam 8:30 di kelas", "Jam 8:30 di depan gedung olahraga", "Jam 9:00 di kelas", "Jam 9:00 di depan gedung olahraga"],
    rationale: "Guru menjelaskan perjalanan bis besok. Datang jam 8:30 (biasanya jam 9, 30 menit lebih awal). Kumpul di depan gedung olahraga (体育館の前), bukan di kelas. Jawaban B.",
  },

  // Q8 (744) ans=A
  744: {
    questionTranslation: "Di perpustakaan, pria dan petugas berbicara. Tombol mana yang akan ditekan pria?",
    optionTranslations: ["Merah dan kuning", "Merah dan putih", "Biru dan kuning", "Biru dan putih"],
    rationale: "Pria tekan tombol biru tapi tulisan jadi kecil. Petugas: untuk memperbesar → tombol merah, untuk lebih tebal/pekat → tombol kuning, untuk lebih tipis → tombol putih. Pria ingin perbesar dan perjelas, jadi tekan tombol merah dan kuning. Jawaban A.",
  },

  // ── PROBLEM 2 ──

  // Q1 (745) ans=D
  745: {
    questionTranslation: "Mahasiswa pria dan wanita berbicara. Dengan siapa mahasiswi tinggal?",
    optionTranslations: ["Orang tua", "Kakak perempuan", "Adik perempuan", "Adik laki-laki"],
    rationale: "Mahasiswi pindah ke kehidupan baru. Pria tanya tinggal sama orang tua? Tidak, tapi tinggal bersama adik laki-laki (弟). Dia punya kakak perempuan (姉), tapi kakak tinggal bersama orang tua. Jadi tinggal dengan adik laki-laki. Jawaban D.",
  },

  // Q2 (746) ans=B
  746: {
    questionTranslation: "Di universitas, mahasiswi berbicara dengan mahasiswa pria. Kapan mahasiswi akan berkonsultasi?",
    optionTranslations: ["Sekarang", "Hari ini jam 4", "Hari ini jam 6", "Besok siang"],
    rationale: "Mahasiswi ingin konsultasi. Pria sekarang ada kelas. Sore ini: pria ada janji jam 6 tapi jam 4 bisa. Besok siang: mahasiswi ada urusan. Akhirnya hari ini jam 4 sore. Jawaban B.",
  },

  // Q3 (747) ans=C
  747: {
    questionTranslation: "Di sekolah, guru pria dan mahasiswi asing berbicara. Mengapa mahasiswi ingin kerja paruh waktu?",
    optionTranslations: ["Karena ingin jalan-jalan", "Karena ingin belanja di departemen store", "Karena ingin tahu cara kerja orang Jepang", "Karena ingin belajar bahasa Jepang"],
    rationale: "Libur musim dingin, guru tanya mau jalan-jalan? Tidak, mahasiswi akan kerja paruh waktu di department store. Alasannya: ingin mengetahui cara kerja orang Jepang (日本人の働き方が知りたい). Jawaban C.",
  },

  // Q4 (748) ans=C
  748: {
    questionTranslation: "Anda mendengar prakiraan cuaca. Hari apa yang hujan sepanjang hari?",
    optionTranslations: ["Selasa", "Rabu", "Kamis", "Jumat"],
    rationale: "Prakiraan cuaca Tokyo: Senin-Selasa cerah. Rabu pagi cerah, sore berawan, malam hujan. Kamis hujan sepanjang hari (一日ずっと雨). Jumat-Sabtu cerah. Jawaban C.",
  },

  // Q5 (749) ans=A
  749: {
    questionTranslation: "Wanita dan pria berbicara. Baru-baru ini, berapa banyak buku yang dibaca pria?",
    optionTranslations: ["Sama sekali tidak baca", "1 buku per bulan", "3 buku per bulan", "10 buku atau lebih per bulan"],
    rationale: "Pria (Yamada) bilang waktu kecil baca 10+ buku/bulan, tapi baru-baru ini sama sekali tidak membaca karena sibuk kerja. Wanita (Tanaka) baca 3 buku/bulan. Pria ingin minimal 1 buku/bulan. Jawaban A.",
  },

  // Q6 (750) ans=B
  750: {
    questionTranslation: "Mahasiswa pria dan wanita berbicara. Apa yang ingin jadi mahasiswi waktu kecil?",
    optionTranslations: ["Guru sekolah dasar", "Pianis", "Polisi", "Perawat"],
    rationale: "Wanita ingin jadi guru SD di masa depan. Tapi waktu kecil ingin jadi pianis (ピアニスト). Pria waktu kecil bercita-cita jadi polisi, sekarang ingin jadi perawat. Yang ditanya cita-cita kecil wanita = pianis. Jawaban B.",
  },

  // Q7 (751) ans=C
  751: {
    questionTranslation: "Di pelabuhan, Anda mendengar pengumuman. Jam berapa kapal berikutnya berangkat?",
    optionTranslations: ["Jam 10:00", "Jam 10:10", "Jam 10:20", "Jam 10:30"],
    rationale: "Pengumuman pelabuhan: kapal segera berangkat, keliling pulau 30 menit, pemandangan indah. Keberangkatan jam 10:20, masih 10 menit lagi. Tiket beli di kapal. Jawaban C.",
  },

  // ── PROBLEM 3 ──

  // Q1 (752) ans=A
  752: {
    questionTranslation: "Anda membeli oleh-oleh dan akan memberikannya kepada senior. Apa yang Anda katakan?",
    optionTranslations: ["1. Ini oleh-oleh. Silakan.", "2. Saya terima oleh-olehnya.", "3. Saya akan beli oleh-oleh."],
    rationale: "Memberikan oleh-oleh ke senior. Pilihan 1「これ、お土産です。どうぞ」= memberikan dengan sopan, benar. Pilihan 2 untuk menerima. Pilihan 3 untuk berencana membeli. Jawaban A.",
  },

  // Q2 (753) ans=B
  753: {
    questionTranslation: "Anda ingin pergi berdua nonton film besok. Apa yang Anda katakan?",
    optionTranslations: ["1. Besok, ayo ajak orang nonton film.", "2. Besok, maukah kamu pergi nonton film?", "3. Besok, katanya dia mau nonton film."],
    rationale: "Mengajak lawan bicara nonton. Pilihan 1 mengajak pihak ketiga. Pilihan 2「〜ませんか」mengajak lawan bicara langsung dengan sopan. Pilihan 3 melaporkan keinginan orang lain. Jawaban B.",
  },

  // Q3 (754) ans=A
  754: {
    questionTranslation: "Tulisan di papan tulis terlalu kecil, tidak terbaca. Apa yang Anda katakan ke guru?",
    optionTranslations: ["1. Maaf, saya tidak bisa lihat dengan jelas.", "2. Maaf, bolehkah saya bacakan?", "3. Maaf, saya tuliskan ya?"],
    rationale: "Tidak bisa baca tulisan di papan. Pilihan 1「よく見えません」mengeluh tidak bisa melihat jelas, tepat. Pilihan 2 minta izin membacakan. Pilihan 3 menawarkan menulis. Jawaban A.",
  },

  // Q4 (755) ans=B
  755: {
    questionTranslation: "Anda ingin konsultasi dengan guru sekarang. Apa yang Anda katakan?",
    optionTranslations: ["1. Permisi, kapan ya?", "2. Permisi, bolehkah sebentar?", "3. Tolong konsultasikan saya."],
    rationale: "Ingin konsultasi sekarang. Pilihan 1 bertanya kapan. Pilihan 2「ちょっとよろしいでしょうか」meminta waktu sebentar dengan sopan, cara tepat membuka konsultasi. Pilihan 3 tata bahasa aneh. Jawaban B.",
  },

  // Q5 (756) ans=A
  756: {
    questionTranslation: "Anda ingin pinjam pulpen teman. Apa yang Anda katakan?",
    optionTranslations: ["1. Pinjamkan pulpen?", "2. Aku ambilkan pulpenmu.", "3. Kamu mau pakai pulpen?"],
    rationale: "Ingin meminjam pulpen dari teman. Pilihan 1「貸してもらえる？」meminta dipinjamkan dengan kasual, tepat. Pilihan 2「取ってあげる」mengambilkan untuk orang lain. Pilihan 3「使ってくれる？」menanyakan penggunaan. Jawaban A.",
  },
};

let updated = 0, skipped = 0;
for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) { skipped++; continue; }
  const structured = buildStructuredHtml(row, ov);
  if (!APPLY) {
    console.log("[DRY] order " + row.order_index + " Q" + row.question_number + " ans=" + row.correct_answer);
    continue;
  }
  await sql`UPDATE nihonez_questions SET explanation_id = ${structured}, explanation_status = 'manual_transcript', explanation_translated_at = NOW(), explanation_translation_version = 'listening-structured-v1', explanation_translation_provider = 'manual-reviewed' WHERE id = ${row.id}`;
  updated++;
}

console.log(`Updated: ${updated}, Skipped: ${skipped}`);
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