import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n4-mock-test-december-2013/";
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
console.log("Found " + rows.length + " questions for dec-2013 N4");

const overrides = {

  // ══════════════════════════════════════════════════════════
  // PROBLEM 1 — Gambar / Picture-based Listening (Q1–Q8)
  // ══════════════════════════════════════════════════════════

  // Q1 (560) ans=C
  560: {
    questionTranslation: "Di kantor, seorang wanita dan pria sedang menyiapkan rapat. Apa yang pertama kali dilakukan pria?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Wanita menanyakan apakah kursi dan meja sudah ditata → pria bilang sudah. Teh? → Kato yang membawakan. Lalu wanita minta pria memfotokopi materi rapat. Terakhir wanita tanya komputer sudah disiapkan? → pria bilang akan menyiapkannya setelah selesai fotokopi. Jadi yang pertama dilakukan pria adalah memfotokopi materi. Jawaban C.",
  },

  // Q2 (561) ans=B
  561: {
    questionTranslation: "Di kelas memasak, pria dan wanita sedang berbicara. Bagaimana wanita memotong sayuran?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Pria meminta wanita memotong timun, kentang, dan wortel. Timun: potong tipis. Kentang: potong memanjang (seperti korek api). Wortel: potong tipis lalu bentuk bintang. Jawaban B.",
  },

  // Q3 (562) ans=D
  562: {
    questionTranslation: "Di universitas, mahasiswa pria dan wanita dari klub yang sama berbicara. Berapa banyak hadiah yang disiapkan mahasiswi?",
    optionTranslations: ["4 buah", "5 buah", "9 buah", "10 buah"],
    rationale: "Pria minta wanita menyiapkan hadiah untuk senior yang lulus. Ada 5 senior pria dan 4 senior wanita → total 9. Lalu ditambah 1 untuk Kim (mahasiswa asing yang pulang ke negaranya). Jadi 9 + 1 = 10 hadiah. Jawaban D (10こ).",
  },

  // Q4 (563) ans=B
  563: {
    questionTranslation: "Pria dan wanita sedang berbicara. Pria akan naik apa ke pemandian air panas?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Pria berencana ke Pemandian Kitahara dengan 3 teman. Wanita bilang: pesawat mahal dan jauh dari bandara, shinkansen lebih praktis dan stasiunnya dekat. Bus/mobil memakan waktu lama. Mobil juga melelahkan meskipun praktis untuk barang banyak. Pria memutuskan naik shinkansen. Jawaban B.",
  },

  // Q5 (564) ans=D
  564: {
    questionTranslation: "Mahasiswi asing dan mahasiswa pria sedang berbicara. Souvenir apa yang dibeli mahasiswi?",
    optionTranslations: ["kue dan boneka", "kue dan sumpit", "teh dan boneka", "teh dan sumpit"],
    rationale: "Wanita mencari souvenir Jepang. Cokelat? → keluarganya tidak terlalu makan kue. Teh? → oke, itu juga populer. Boneka dan sumpit? → cantik tapi boneka mudah pecah. Pria menyarankan sumpit karena ringan dan tidak mudah rusak. Wanita memutuskan membeli teh dan sumpit. Jawaban D (おちゃと はし).",
  },

  // Q6 (565) ans=C
  565: {
    questionTranslation: "Di kelas, guru pria sedang berbicara. Apa yang harus dibawa siswa ke kelas minggu depan?",
    optionTranslations: ["peta", "foto", "esai tentang festival", "esai tentang makanan"],
    rationale: "Guru menjelaskan tugas membuat poster tentang negara masing-masing. Poster harus memuat: peta (guru yang siapkan), foto (guru yang ambil minggu depan), festival (siswa tulis esai dan bawa minggu depan), dan makanan (akan ditulis di kelas minggu depan). Jadi yang harus dibawa minggu depan adalah esai tentang festival. Jawaban C (「まつり」の さくぶん).",
  },

  // Q7 (566) ans=D
  566: {
    questionTranslation: "Di telepon, anak laki-laki dan ibunya berbicara. Apa yang akan dibeli anak?",
    optionTranslations: ["ayam dan terong", "ayam dan apel", "tomat dan terong", "tomat dan apel"],
    rationale: "Anak mau membuat kari untuk teman yang datang besok. Ibu bilang kari pakai: ayam, terong, dan tomat. Anak bilang punya ayam dan terong, tapi tidak punya tomat → harus beli tomat. Ibu juga bilang tambahkan apel → anak juga tidak punya apel → beli apel juga. Jadi yang dibeli: tomat dan apel. Jawaban D (トマトと りんご).",
  },

  // Q8 (567) ans=C
  567: {
    questionTranslation: "Di rumah, anak perempuan dan kakak laki-lakinya berbicara. Apa yang akan dibawa anak perempuan besok?",
    optionTranslations: ["アイ", "アイエ", "アウエ", "イウエ"],
    rationale: "Kakak menawarkan kamera → adik menerima (ア). Kakak tanya sudah minum obat? → adik bilang sudah sembuh, tidak perlu obat (エ tidak dibawa). Kakak bilang bawa payung karena sering hujan di gunung, dan jaket karena besok dingin → adik bilang akan membawa keduanya. Jadi yang dibawa: kamera (ア), payung (ウ), jaket (エ). Jawaban C (アウエ).",
  },

  // ══════════════════════════════════════════════════════════
  // PROBLEM 2 — Listening Comprehension (Q1–Q7)
  // ══════════════════════════════════════════════════════════

  // Q1 (568) ans=C
  568: {
    questionTranslation: "Wanita dan pria sedang berbicara. Kapan wanita akan mengembalikan koper kepada pria?",
    optionTranslations: ["Kamis minggu ini", "Jumat minggu ini", "Kamis minggu depan", "Jumat minggu depan"],
    rationale: "Wanita akan pergi Jumat ini dan kembali Rabu malam 10 Agustus. Pria butuh kopernya Jumat depan. Wanita berjanji mengembalikan segera setelah pulang. Pria minta dikembalikan Kamis pagi minggu depan (来週の木ようび). Wanita setuju. Jawaban C (来週の 木ようび).",
  },

  // Q2 (569) ans=B
  569: {
    questionTranslation: "Mahasiswi dan mahasiswa sedang bicara di telepon. Apa yang diminta mahasiswa kepada mahasiswi?",
    optionTranslations: ["mengantar ke rumah sakit", "mengembalikan buku ke perpustakaan", "berbelanja", "memasak makanan"],
    rationale: "Mahasiswa terluka kaki, sudah ke dokter tapi tidak bisa jalan. Dia minta tolong mengembalikan buku ke perpustakaan karena batas waktunya besok. Mahasiswi menawarkan bawa makanan, tapi mahasiswa bilang makanannya cukup. Jadi yang diminta: mengembalikan buku ke perpustakaan. Jawaban B (としょかんに 本を かえすこと).",
  },

  // Q3 (570) ans=D
  570: {
    questionTranslation: "Pria dan wanita sedang berbicara. Seberapa sering pria berolahraga belakangan ini?",
    optionTranslations: ["setiap hari", "2 kali seminggu", "1 kali seminggu", "1 kali sebulan"],
    rationale: "Pria dulu lari setiap hari sampai tahun lalu, tapi sekarang sibuk sehingga tidak lari sama sekali. Dia bermain tenis dengan teman 1 kali sebulan, selain itu tidak olahraga. Dia ingin olahraga seminggu sekali tapi sulit mencari waktu. Jawaban D (1か月に 1かい).",
  },

  // Q4 (571) ans=C
  571: {
    questionTranslation: "Mahasiswi dan pria sedang berbicara. Mengapa mahasiswi tidak bisa menemani pria?",
    optionTranslations: ["karena memfotokopi materi", "karena membantu pekerjaan guru", "karena pergi mengumpulkan laporan", "karena ke kantor"],
    rationale: "Pria mengajak wanita ke kantin, tapi wanita tidak bisa karena harus segera mengumpulkan laporan (レポート) ke professor. Pria juga minta tolong fotokopi materi, tapi wanita tidak sempat karena harus ke kelas dulu lalu mengumpulkan laporan. Jadi alasan utama: pergi mengumpulkan laporan. Jawaban C (レポートを 出しに 行くから).",
  },

  // Q5 (572) ans=B
  572: {
    questionTranslation: "Pria dan wanita sedang berbicara. Apa yang akan diberikan pria kepada wanita?",
    optionTranslations: ["kulkas dan microwave", "hanya kulkas", "microwave dan meja", "hanya meja"],
    rationale: "Pria punya kulkas, microwave, dan meja tambahan dari kakaknya yang pindah. Wanita minta kulkas (kulkasnya sudah tua). Microwave? → wanita sudah punya yang baru di rumah. Meja? → kamar wanita kecil, tidak ada tempat. Jadi pria hanya memberikan kulkas. Jawaban B (れいぞうこだけ).",
  },

  // Q6 (573) ans=A
  573: {
    questionTranslation: "Pria dan wanita sedang berbicara di kota. Apa yang dikatakan belum berubah sejak kecil?",
    optionTranslations: ["gedung bank", "gedung bioskop", "tempat parkir", "taman"],
    rationale: "Kota sudah banyak berubah, apartemen baru bermunculan. Dulu gedung bank adalah yang tertinggi, sekarang terlihat kecil. Bioskop kecil yang dulu sudah menjadi tempat parkir. Gedung bank akan dirobohkan tahun depan untuk dibuat taman. Yang belum berubah (sampai sekarang) adalah gedung bank. Jawaban A (ぎんこうの たてもの).",
  },

  // Q7 (574) ans=A
  574: {
    questionTranslation: "Seorang pria berbicara di pernikahan temannya, Takashi. Apa yang pria pelajari dari Takashi?",
    optionTranslations: ["belajar", "gitar", "nyanyian", "memasak"],
    rationale: "Pria menceritakan: Takashi paling pintar di kelas dan sering mengajarinya belajar (勉強). Pria yang mengajari Takashi main gitar, tapi Takashi cepat lebih mahir dan bisa sambil bernyanyi. Takashi juga jago masak. Jadi yang pria pelajari DARI Takashi adalah belajar. Jawaban A (べんきょう).",
  },

  // ══════════════════════════════════════════════════════════
  // PROBLEM 3 — Ekspresi / What to Say (Q1–Q5)
  // ══════════════════════════════════════════════════════════

  // Q1 (575) ans=B
  575: {
    questionTranslation: "Anda sedang naik taksi dan ingin turun di sini. Apa yang seharusnya Anda katakan?",
    optionTranslations: ["Di sini sudah berhenti.", "Tolong berhenti di sini.", "Anda akan membiarkan saya turun, kan?"],
    rationale: "Ketika ingin turun dari taksi, kita meminta sopir berhenti dengan sopan menggunakan bentuk permintaan 「とめてください」. Opsi 1 「とまっています」 artinya sudah berhenti (bukan permintaan). Opsi 3 「降りてもらいますね」 terkesan memerintah sopir. Jawaban B (ここでとめてください).",
  },

  // Q2 (576) ans=B
  576: {
    questionTranslation: "Teman Anda sedang membawa barang berat dan Anda ingin membantu. Apa yang seharusnya Anda katakan?",
    optionTranslations: ["Saya akan pergi membantu.", "Mau saya bantu?", "Bisakah Anda membantu saya?"],
    rationale: "Menawarkan bantuan menggunakan 「～ようか」 (shall I?). Opsi 1 「手伝ってくるよ」 terlalu langsung dan tidak menawarkan. Opsi 3 「手伝ってもらえる？」 artinya meminta orang lain membantu kita (kebalikan). Jawaban B (手伝おうか).",
  },

  // Q3 (577) ans=C
  577: {
    questionTranslation: "Anda telah menyelesaikan dokumen yang diminta oleh atasan. Apa yang Anda katakan kepada atasan?",
    optionTranslations: ["Bisakah Anda menunjukkan dokumennya?", "Saya akan segera membuat dokumennya.", "Dokumennya sudah selesai."],
    rationale: "Karena dokumen sudah selesai dibuat, Anda melapor kepada atasan bahwa 「資料ができました」 (dokumennya sudah selesai). Opsi 1 meminta atasan menunjukkan dokumen. Opsi 2 bilang akan segera membuat (padahal sudah selesai). Jawaban C (資料ができました).",
  },

  // Q4 (578) ans=A
  578: {
    questionTranslation: "Anda belum melakukan reservasi tetapi ingin menginap di hotel ini. Apa yang Anda katakan?",
    optionTranslations: ["Permisi, apakah ada kamar yang kosong?", "Apakah Anda menginap di sini?", "Coba saya buat reservasi sekarang?"],
    rationale: "Saat walk-in ke hotel tanpa reservasi, kita bertanya ketersediaan kamar dengan 「部屋はあいていますか」 (apakah kamar kosong?). Opsi 2 bertanya apakah lawan bicara menginap di situ. Opsi 3 menawarkan membuat reservasi (bukan untuk diri sendiri). Jawaban A (あのう、部屋はあいていますか).",
  },

  // Q5 (579) ans=B
  579: {
    questionTranslation: "Ujian akan segera dimulai dan Anda ingin tahu apakah boleh menggunakan kamus. Apa yang Anda katakan kepada guru?",
    optionTranslations: ["Permisi, bisakah Anda mencarinya di kamus untuk saya?", "Pak/Bu, bolehkah saya melihat kamus?", "Um, tolong ajari saya cara menggunakan kamus."],
    rationale: "Minta izin menggunakan 「～てもいいですか」 (may I?). Opsi 1 meminta guru yang mencari di kamus (bukan minta izin). Opsi 3 meminta diajari cara pakai kamus (bukan minta izin memakai). Jawaban B (先生、辞書を見てもいいですか).",
  },

  // ══════════════════════════════════════════════════════════
  // PROBLEM 4 — Jawaban Cepat / Quick Response (Q1–Q5)
  // ══════════════════════════════════════════════════════════

  // Q1 (580) ans=A
  580: {
    questionTranslation: "Berapa lama berjalan kaki dari rumah ke sekolah?",
    optionTranslations: ["Lima belas menit.", "500 meter.", "500 yen."],
    rationale: "Pertanyaan menanyakan durasi waktu (どのぐらい). Jawaban yang tepat adalah durasi: 「十五分です」 (15 menit). Opsi 2 menjawab jarak (meter), bukan waktu. Opsi 3 menjawab harga (yen), tidak relevan. Jawaban A.",
  },

  // Q2 (581) ans=B
  581: {
    questionTranslation: "\"Ah, Tanaka, lama tidak bertemu! Bagaimana pekerjaan akhir-akhir ini?\"",
    optionTranslations: ["Kurang mahir.", "Akhir-akhir ini agak sibuk.", "Saya rasa dia sangat sehat."],
    rationale: "Pertanyaan menanyakan kondisi pekerjaan 「お仕事はいかがですか」. Jawaban yang tepat menjawab tentang pekerjaan: 「最近はちょっと忙しいです」 (belakangan agak sibuk). Opsi 1 terlalu negatif dan tidak natural. Opsi 3 membicarakan orang ketiga (bukan tentang diri sendiri). Jawaban B.",
  },

  // Q3 (582) ans=C
  582: {
    questionTranslation: "\"Pernah ke toko ini sebelumnya?\"",
    optionTranslations: ["Itu ada di depan toko.", "Baru saja datang sekarang.", "Ini pertama kali ke sini."],
    rationale: "Pertanyaan 「前に来たことがある？」 menanyakan pengalaman di masa lalu. Jawaban yang tepat: 「はじめて来ました」 (pertama kali ke sini). Opsi 1 menjawab tentang lokasi (di depan toko). Opsi 2 「来たところです」 artinya baru tadi datang, bukan menjawab pengalaman. Jawaban C.",
  },

  // Q4 (583) ans=C
  583: {
    questionTranslation: "\"Hari ini menyenangkan. Ayo kita jalan-jalan lagi.\"",
    optionTranslations: ["Saya belum pergi bermain.", "Hati-hati di jalan.", "Ya, lain kali ke pantai yuk."],
    rationale: "Lawan bicara mengajak jalan-jalan lagi. Jawaban yang tepat merespons ajakan: 「うん、今度は海がいいな」 (ya, lain kali ke pantai). Opsi 1 tidak menjawab ajakan. Opsi 2 「行ってらっしゃい」 digunakan untuk orang yang akan pergi (bukan merespons ajakan). Jawaban C.",
  },

  // Q5 (584) ans=A
  584: {
    questionTranslation: "\"Maria, biasanya bagaimana cara menghafal kanji?\"",
    optionTranslations: ["Dengan banyak menulis sehingga hafal.", "Sekitar 300 karakter kurasa.", "Karena diperlukan saat membaca koran."],
    rationale: "Pertanyaan 「どうやって覚えるんですか」 menanyakan cara/metode. Jawaban yang tepat: 「たくさん書いて覚えています」 (banyak menulis sehingga hafal). Opsi 2 menjawab jumlah (berapa banyak), bukan cara. Opsi 3 menjawab alasan (mengapa), bukan cara. Jawaban A.",
  },

  // ══════════════════════════════════════════════════════════
  // PROBLEM 5 — Jawaban Cepat / Quick Response (Q6–Q8)
  // ══════════════════════════════════════════════════════════

  // Q6 (585) ans=A
  585: {
    questionTranslation: "\"Saya ingin mulai berolahraga. Menurut Anda apa yang bagus?\"",
    optionTranslations: ["Bagaimana kalau jogging?", "Saya rasa olahraga itu bagus.", "Mulai apa?"],
    rationale: "Lawan bicara meminta saran olahraga. Jawaban yang tepat memberikan saran spesifik: 「ジョギングはどうですか」 (bagaimana kalau jogging?). Opsi 2 hanya mengulang pertanyaan tanpa memberi saran. Opsi 3 「何を始めたんですか」 menanya dalam bentuk past tense (bukan saran). Jawaban A.",
  },

  // Q7 (586) ans=C
  586: {
    questionTranslation: "\"Tolong antarkan dokumen ini ke Yamada di kantor.\"",
    optionTranslations: ["Itu akan diantarkan kapan?", "Saya akan mengambil dokumennya sekarang.", "Baik, saya pergi dulu."],
    rationale: "Atasan meminta mengantarkan dokumen ke Yamada. Jawaban yang tepat: 「じゃあ、ちょっと行ってきます」 (baik, saya pergi dulu) — menunjukkan kesediaan menjalankan tugas. Opsi 1 bertanya kapan dikirim (tidak menjalankan). Opsi 2 salah arah: mengambil dokumen (bukan mengantarkan). Jawaban C.",
  },

  // Q8 (587) ans=B
  587: {
    questionTranslation: "\"Tolong pesan ruangan untuk rapat hari Senin yang muat 16 orang.\"",
    optionTranslations: ["Saya akan taruh di ruang rapat.", "16 orang ya, baik saya mengerti.", "Apakah kita memesan 16 ruangan?"],
    rationale: "Perintah: pesan ruangan untuk 16 orang. Jawaban yang tepat menunjukkan konfirmasi: 「十六人ですね、分かりました」 (16 orang ya, baik mengerti). Opsi 1 「会議室においておきます」 artinya menaruh sesuatu di ruang rapat (bukan memesan). Opsi 3 salah memahami: mengira memesan 16 ruangan (padahal 1 ruangan untuk 16 orang). Jawaban B.",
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
