import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n3-mock-test-december-2025/";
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
console.log("Found " + rows.length + " questions for Dec 2025 N3");

const overrides = {
  // ── PROBLEM 1 (orders 69–74) ──

  // Q1 (69) B — Dentist: today 6PM because urgent toothache
  69: {
    questionTranslation: "Di telepon, pria dan resepsionis dokter gigi berbicara. Kapan pria akan pergi ke dokter gigi?",
    optionTranslations: ["Hari ini jam 10 pagi", "Hari ini jam 6 sore", "Besok jam 10 pagi", "Lusa jam 6 sore"],
    rationale: "Pria: sakit gigi kambuh, ingin besok jam 10. Resepsionis: besok tidak ada slot, tapi hari ini jam 6 sore bisa (mungkin tunggu). Pria: hari ini ada rencana tapi sakit banget, tolong hari ini. Jawaban B = hari ini jam 6 sore.",
  },

  // Q2 (70) D — Shoe store: first task is distribute sale flyers
  70: {
    questionTranslation: "Di toko sepatu, karyawan wanita dan manajer berbicara. Apa yang akan dilakukan wanita pertama?",
    optionTranslations: ["Cek produk baru", "Merapikan gudang", "Membersihkan rak", "Mengambil dan mengirim selebaran sale"],
    rationale: "Manajer: banyak yang harus dilakukan (gudang, rak), tapi selebaran sale sudah siap dan harus dikirim duluan karena sale sudah dekat. Setelah itu baru gudang dan rak bersama-sama. Jawaban D.",
  },

  // Q3 (71) C — Delivery order: イ→ウ→ア (光書店 first, then 港テル, then 青空機械)
  71: {
    questionTranslation: "Di perusahaan percetakan, wanita dan pria berbicara tentang pengiriman. Urutan apa yang akan dipilih pria?",
    optionTranslations: ["ア→イ→ウ", "ウ→イ→ア", "イ→ウ→ア", "イ→ア→ウ"],
    rationale: "Normalnya dari dekat ke jauh: ア(青空機械)→イ(光書店)→ウ(港テル). Tapi sekitar 港テル macet siang hari, jadi urutan terbalik lebih baik. Lalu wanita bilang光書店 telpon minta dikirim duluan sebelum港テル. Akhir: イ(光書店)→ウ(港テル)→ア(青空機械). Jawaban C.",
  },

  // Q4 (72) B — Hotel cancellation: call hotel by phone
  72: {
    questionTranslation: "Di kampus, mahasiswi dan mahasiswa berbicara. Apa yang harus dilakukan mahasiswi?",
    optionTranslations: ["Email hotel", "Telepon hotel", "Transfer biaya pembatalan", "Hubungi semua orang"],
    rationale: "Typhoon datang, trip dibatalkan. Mahasiswa: hotel sudah dipesan, tolong hubungi untuk batalkan. Mahasiswi: oke, akan telepon. Jawaban B = telepon hotel.",
  },

  // Q5 (73) A — Send reference by email to professor
  73: {
    questionTranslation: "Di kampus, mahasiswi dan dosen berbicara. Apa yang harus dilakukan mahasiswi setelah ini?",
    optionTranslations: ["Kirim materi ke dosen lewat email", "Print materi", "Pinjam buku di perpustakaan", "Bawa buku"],
    rationale: "Dosen: minta dikirim materi lewat email duluan (メールで送っておいて). Tidak perlu print. Soal buku: perpustakaan atau beli, bawa besok. Tapi yang pertama: kirim email. Jawaban A.",
  },

  // Q6 (74) C — Cake shop: first taste-test apple pie
  74: {
    questionTranslation: "Di toko kue, manajer berbicara ke karyawan baru. Apa yang harus dilakukan karyawan pertama?",
    optionTranslations: ["Ganti seragam", "Membagikan selebaran", "Mencicipi pai apel", "Mengemas produk ke kotak"],
    rationale: "Manajer: sudah ganti seragam. Akan bagi selebaran pai apel baru. Tapi sebelum itu: cicipi dulu pai apelnya supaya bisa jelaskan ke pelanggan. Nanti panggil saat pai kedua matang, bantu masukkan ke kotak. Setelah itu lanjut bagi selebaran. Jawaban C = mencicipi pai apel.",
  },

  // ── PROBLEM 2 (orders 75–80) ──

  // Q1 (75) D — Gift for newborn: family-happy food/snacks
  75: {
    questionTranslation: "Di kantor, pria dan wanita berbicara. Hadiah apa yang akan dibeli pria?",
    optionTranslations: ["Handuk yang biasa dipakai", "Baju anak yang bagus", "Buku bergambar yang bisa dibaca saat besar", "Makanan yang disukai keluarga"],
    rationale: "Wanita: handuk kurang, baju anak bagus (tapi cepat kekecilan). Pria: buku? Wanita: mungkin sudah dapat yang sama. Oh, camilan/buah yang bisa dimakan seluruh keluarga? Karena orangtuanya pasti capek mengurus bayi. Pria setuju. Jawaban D.",
  },

  // Q2 (76) A — Can't sleep: room temperature too high
  76: {
    questionTranslation: "Di kantor, pria dan wanita berbicara. Menurut pria, apa penyebab wanita susah tidur?",
    optionTranslations: ["Ruangan terlalu hangat", "Pakai komputer sebelum tidur", "Ruangan terang", "Bantal terlalu tinggi"],
    rationale: "Pria: internet bilang insomnia bisa karena suhu ruangan. Wanita: pasang pemanas karena dingin. Pria: suhu terlalu tinggi juga bikin susah tidur. Soal komputer: sudah tahu dan sudah berhenti. Ruangan gelap, bantal sudah diganti. Jadi: suhu ruangan. Jawaban A.",
  },

  // Q3 (77) B — Onsen used to raise fish
  77: {
    questionTranslation: "Di kampus, mahasiswi dan mahasiswa asing berbicara. Di daerah asal mahasiswi, onsen digunakan untuk apa?",
    optionTranslations: ["Membuat kosmetik", "Memelihara ikan", "Menghasilkan listrik", "Menghangatkan rumah"],
    rationale: "Mahasiswi: di daerah asalku yang terkenal onsen, air onsen digunakan untuk memelihara ikan yang dijual (温泉の水を利用して育てた魚). Laut jauh tapi bisa pakai air onsen. Mahasiswa: kota lain pakai onsen untuk listrik dan pemanas rumah. Jawaban B.",
  },

  // Q4 (78) B — Tomorrow: rain and cold
  78: {
    questionTranslation: "Di radio, wanita menyampaikan prakiraan cuaca. Cuaca besok seperti apa?",
    optionTranslations: ["Cerah dan hangat", "Hujan dan dingin", "Hujan tapi hangat", "Cerah tapi dingin"],
    rationale: "Besok Sabtu 8: hujan dingin dari pagi sampai malam. Minggu hujan berhenti tapi dingin tetap. Senin mulai hangat tapi kadang hujan. Jawaban B = hujan dan dingin.",
  },

  // Q5 (79) C — Best rose: suits the growing environment
  79: {
    questionTranslation: "Di TV, ahli bunga berbicara. Mawar seperti apa yang sebaiknya dipilih?",
    optionTranslations: ["Mawar dengan warna/bentuk favorit", "Mawar dengan aroma favorit", "Mawar yang cocok dengan lingkungan tumbuh", "Mawar yang tidak butuh waktu perawatan"],
    rationale: "Ahli: berbagai cara memilih, tapi yang terbaik: lihat tempat tanam, apakah cukup sinar matahari, lalu pilih mawar yang cocok dengan tempat itu. Bunga akan lebih cantik dan banyak. Soal hama dan waktu perawatan: nikmati saja. Jawaban C.",
  },

  // Q6 (80) A — Ice cream not selling: price too high
  80: {
    questionTranslation: "Di toko es krim, karyawan pria dan wanita berbicara. Menurut pria, mengapa es krim baru kurang laku?",
    optionTranslations: ["Karena harganya mahal", "Karena suhu udara rendah", "Karena stroberi kurang banyak", "Karena kurang promosi"],
    rationale: "Pria: harga agak mahal menurutku (価格がちょっと高い). Wanita: mungkin karena hari tidak terlalu panas. Pria: es krim lain laku, jadi bukan soal suhu. Wanita: harganya menurutku tidak mahal, rasanya enak. Pria: rasanya enak, promosi sudah cukup. Jawaban A.",
  },

  // ── PROBLEM 3 (orders 81–83) ──

  // Q1 (81) B — Farming experience: hard but satisfying
  81: {
    questionTranslation: "Di kantor, pria dan wanita berbicara tentang program pertanian. Bagaimana pria mengikuti program itu?",
    optionTranslations: ["Lebih mudah dari yang dibayangkan, bagus", "Berat tapi puas", "Pekerjaannya mudah dan membosankan", "Capek, tidak mau pergi lagi"],
    rationale: "Pria: tanam, angkat tanah, banyak kerja berat — lebih berat dari bayangan. Tapi bergerak di alam, onigiri makan siang enak. Pengalaman yang tidak bisa didapat di tempat lain. Jawaban B = berat tapi puas.",
  },

  // Q2 (82) C — Cherry blossoms that bloom in cold season
  82: {
    questionTranslation: "Di TV, wanita melaporkan. Apa yang wanita bicarakan?",
    optionTranslations: ["Festival Gunung Midori", "Lingkungan yang cocok untuk sakura", "Sakura yang mekar di musim dingin", "Etika hanami"],
    rationale: "Wanita: di Gunung Midori, ada sakura yang mekar dari musim gugur ke musim dingin. Banyak orang pikir sakura hanya mekar saat hangat, tapi ada jenis yang mekar saat suhu rendah. Untuk yang tidak sabar menunggu hanami musim semi, silakan datang. Jawaban C.",
  },

  // Q3 (83) D — Uniform design: changing attitudes toward student opinions
  83: {
    questionTranslation: "Di radio, pria berbicara. Apa yang pria bicarakan?",
    optionTranslations: ["Pendapat siswa tentang seragam", "Keuntungan memakai seragam", "Desain seragam yang populer", "Perubahan cara pandang terhadap seragam"],
    rationale: "Pria: dulu siswa tidak bisa pilih jenis seragam. Sekarang banyak yang anggap pendapat siswa yang memakai itu penting — siapkan beberapa pilihan, boleh pilih tanpa peduli gender. Desain baru juga ditentukan dengan masukan siswa. Jawaban D = perubahan cara pandang.",
  },

  // ── PROBLEM 4 / DB Problem 5 Set 1 (orders 84–87) ──

  // Q1 (84) C — Copying pages, someone waiting → "どうぞお先に"
  84: {
    questionTranslation: "Banyak halaman yang harus difotokopi. Ada orang yang menunggu. Apa yang Anda katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Saat Anda menghalangi jalan seseorang: \"どうぞお先に\" (Silakan duluan) adalah cara sopan mempersilakan. Jawaban C.",
  },

  // Q2 (85) B — Want catalog → "これいいですか?"
  85: {
    questionTranslation: "Sedang berbelanja. Ingin mendapat katalog produk. Apa yang Anda katakan ke pegawai toko?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Saat ingin katalog: \"これいいですか?\" (Bolehkah saya ambil ini?) adalah cara sopan meminta. Jawaban B.",
  },

  // Q3 (86) A — Want space at cinema → "ちょっと詰めて"
  86: {
    questionTranslation: "Akan menonton film bersama teman. Ingin minta orang lain memberi sedikit ruang. Apa yang Anda katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Minta orang bergeser: \"ちょっと詰めて\" (Geser sedikit) adalah cara langsung dan natural. Jawaban A.",
  },

  // Q4 (87) A — Ask reception for Section Chief Yamada
  87: {
    questionTranslation: "Di resepsionis, ingin bertemu Kepala Bagian Yamada. Apa yang Anda katakan ke petugas resepsionis?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Saat ingin bertemu seseorang di resepsionis: \"山田課長にお目にかかりたいんですが\" (Saya ingin bertemu Kepala Bagian Yamada) adalah cara sangat sopan. Jawaban A.",
  },

  // ── PROBLEM 5 / DB Problem 5 Set 2 (orders 88–96) ──

  // Q1 (88) C — Can't go to concert (part-time work) → "じゃあ別の日に行こうか"
  88: {
    questionTranslation: "A bilang tidak bisa pergi ke konser karena tiba-tiba ada kerja paruh waktu. Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "A tidak bisa karena part-time job. Respons terbaik: \"じゃあ別の日に行こうか\" (Kalau begitu ayo pergi hari lain). Jawaban C.",
  },

  // Q2 (89) A — Ate snack, couldn't stop → "そんなに美味しかったの?"
  89: {
    questionTranslation: "A bilang beli camilan kemarin, makan satu langsung tidak bisa berhenti. Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "A bilang tidak bisa berhenti makan. Respons natural: \"そんなに美味しかったの?\" (Seenak itu?). Jawaban A.",
  },

  // Q3 (90) A — Junior wants to join study session → "分かった。参加していいよ"
  90: {
    questionTranslation: "Junior meminta izin ikut belajar bersama setelah seminar. Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Junior: \"Saya juga mau ikut belajar bersama.\" Respons: \"分かった。参加していいよ\" (Baik, silakan ikut). Jawaban A.",
  },

  // Q4 (91) C — Leave AC on in meeting room → "あ、消さなくていいんですね"
  91: {
    questionTranslation: "A bilang ruang rapat akan segera dipakai lagi, jadi AC tetap dinyalakan. Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "A: segera dipakai lagi, jadi AC tetap nyalakan. Respons: \"あ、消さなくていいんですね\" (Oh, tidak perlu dimatikan ya). Jawaban C.",
  },

  // Q5 (92) B — First seminar presentation, nervous → "きっと大丈夫だよ"
  92: {
    questionTranslation: "A bilang hari ini pertama kali presentasi seminar. Berharap berjalan lancar. Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "A: pertama kali presentasi seminar, semoga lancar. Respons menyemangati: \"きっと大丈夫だよ\" (Pasti baik-baik saja). Jawaban B.",
  },

  // Q6 (93) C — First business trip → "おかげ様で特に問題ありませんでした"
  93: {
    questionTranslation: "A bertanya ke junior: kemarin pertama kali perjalanan dinas sendiri, ada kesulitan? Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "A bertanya apakah ada kesulitan saat perjalanan dinas pertama. Respons sopan: \"おかげ様で特に問題ありませんでした\" (Berkat Anda, tidak ada masalah khusus). Jawaban C.",
  },

  // Q7 (94) C — Move bicycle from store entrance → "すぐ移動します。すみません"
  94: {
    questionTranslation: "Pegawai toko meminta pelanggan memindahkan sepeda dari pintu masuk toko. Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Pegawai: ini pintu masuk toko, tolong pindahkan sepeda. Respons: \"すぐ移動します。すみません\" (Saya pindahkan segera. Maaf). Jawaban C.",
  },

  // Q8 (95) B — Ask Ito-san about machine usage → "伊藤さんですね。わかりました"
  95: {
    questionTranslation: "A memberitahu: kalau ada yang tidak dimengerti tentang mesin, tanya Ito-san. Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "A: kalau tidak paham soal mesin, selalu tanya Ito-san. Respons konfirmasi: \"伊藤さんですね。わかりました\" (Ito-san ya. Baik, saya mengerti). Jawaban B.",
  },

  // Q9 (96) A — Strong wind, train might stop → "そうだね。止まらないといいね"
  96: {
    questionTranslation: "A bilang angin sangat kuat, kalau kereta berhenti tidak aneh. Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "A: angin kuat, kapan saja kereta bisa berhenti. Respons setuju: \"そうだね。止まらないといいね\" (Iya ya. Semoga tidak berhenti). Jawaban A.",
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
console.log(APPLY ? "Updated " + updated + ", skipped " + skipped : "Dry run complete (" + Object.keys(overrides).length + " overrides mapped)");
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
