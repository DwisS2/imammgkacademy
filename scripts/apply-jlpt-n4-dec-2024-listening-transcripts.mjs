import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n4-mock-test-december-2024/";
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
console.log("Found " + rows.length + " questions for dec-2024 N4");

const overrides = {

  // ── PROBLEM 1 ──

  // Q1 (215) ans=B — Art museum ticket price with passport
  215: {
    questionTranslation: "Di loket tiket museum seni, seorang wanita asing dan petugas berbicara. Berapa yang dibayar wanita itu?",
    optionTranslations: ["500 yen", "700 yen", "1.000 yen", "1.200 yen"],
    rationale: "Harga tiket normal 1.200 yen. Hari ini Hari Budaya (文化の日) jadi diskon jadi 1.000 yen. Karena wanita itu turis dari luar negeri dan punya paspor, harga spesial turis adalah 700 yen. Wanita itu bilang \"Tiket 1.200 yen jadi 500 yen lebih murah?\" (diskon 500 yen dari 1.200 = 700). Jadi wanita itu membayar 700 yen. Jawaban B.",
  },

  // Q2 (216) ans=A — Son takes dog for walk
  216: {
    questionTranslation: "Di telepon, seorang ibu dan anak laki-lakinya berbicara. Apa yang akan dilakukan anak itu setelah ini?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Ibu menyuruh anaknya mengajak Taro (太郎, anjing peliharaan) jalan-jalan. Anak bertanya apakah perlu belanja makan malam, tapi ibu bilang ayah akan mampir ke supermarket. Ibu juga menanyakan cucian sudah dimasukkan (sudah). Jadi tugas anak selanjutnya adalah mengajak Taro jalan-jalan. Jawaban A.",
  },

  // Q3 (217) ans=C — Bring scissors and glue
  217: {
    questionTranslation: "Di kelas bahasa Jepang, guru sedang berbicara. Apa yang harus dibawa siswa besok?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Guru bilang besok akan membuat hadiah (hewan dari kertas) untuk anak-anak SD yang berkunjung. Kertas akan disiapkan oleh sekolah. Guru meminta siswa membawa gunting (はさミ) DAN lem (のり). Jawaban C.",
  },

  // Q4 (218) ans=C — Man first cleans up computers in meeting room
  218: {
    questionTranslation: "Di kantor, seorang pria dan wanita berbicara. Apa yang akan dilakukan pria pertama kali?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Wanita (Tanaka) punya beberapa pekerjaan: menyalin dokumen, membawa paket ke lantai 2, membereskan komputer dan cangkir kopi di ruang rapat. Wanita meminta pria membereskan komputer di ruang rapat terlebih dahulu (dia akan membereskan cangkir kopi). Setelah itu pria diminta membawa paket. Jadi pria pertama-tama membereskan komputer di ruang rapat. Jawaban C.",
  },

  // Q5 (219) ans=D — Cut cake in middle then triangles
  219: {
    questionTranslation: "Di pesta, seorang pria dan wanita berbicara. Bagaimana wanita itu akan memotong kue?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Awalnya wanita akan memotong kue jadi 3 potong (untuk 3 orang). Tapi pria bilang adiknya akan datang, jadi minta 4 potong. Pria menyarankan: potong tengah dulu jadi 2, lalu masing-masing dipotong segitiga (3 sudut). Wanita setuju cara itu lebih mudah. Jadi kue dipotong di tengah dulu, lalu masing-masing setengah dipotong segitiga. Jawaban D.",
  },

  // Q6 (220) ans=B — First bus is zoo-bound
  220: {
    questionTranslation: "Di halte bus, seorang wanita dan pria berbicara. Bus mana yang akan dinaiki wanita pertama kali?",
    optionTranslations: ["Ke gedung olahraga (たいいくかん行き)", "Kebun binatang (どうぶつえん行き)", "Depan rumah sakit (びょういん前行き)", "Taman Nakayama (中山こうえん行き)"],
    rationale: "Wanita ingin ke Nakayama Sports Hall (中山体育館). Pria menjelaskan dari halte ini tidak ada bus langsung ke sana. Wanita harus naik bus tujuan kebun binatang (どうぶつえん行き) dulu, lalu pindah di halte \"Depan rumah sakit\" (3 halte), lalu naik bus tujuan Taman Nakayama (中山こうえん行き). Jadi bus pertama yang dinaiki adalah どうぶつえん行き. Jawaban B.",
  },

  // Q7 (221) ans=A — Add sugar to dressing
  221: {
    questionTranslation: "Suami dan istri sedang memasak sambil berbicara. Apa yang akan dimasukkan suami ke dalam dressing setelah ini?",
    optionTranslations: ["Gula (さとう)", "Lemon (レモン)", "Garam (しお)", "Minyak (あぶら)"],
    rationale: "Suami minta istri mencicipi dressing salad yang dirasa kurang kaya rasa. Istri menyarankan menambah gula (砂糖) sedikit agar rasanya lebih kuat. Suami tadinya mengira kurang lemon, tapi istri bilang selain gula sudah cukup, jangan ditambah lagi. Dressing sudah mengandung minyak. Jadi suami akan menambahkan gula. Jawaban A.",
  },

  // Q8 (222) ans=C — Meet at bookstore
  222: {
    questionTranslation: "Di telepon, seorang pria dan wanita berbicara. Di mana pria akan bertemu wanita setelah ini?",
    optionTranslations: ["Stasiun (えき)", "Department store (デパート)", "Toko buku (ほんや)", "Tempat karaoke (カラオケの店)"],
    rationale: "Wanita (Hayashi) sudah sampai di Stasiun Sakura. Tadi dia belanja di department store dekat stasiun, lalu keluar dan sekarang sedang di toko buku (本屋) depan stasiun untuk beli majalah. Pria sedang naik taksi, akan terlambat 20 menit. Wanita bilang tunggu di toko buku itu (sebelahnya ada karaoke besar). Jadi mereka bertemu di toko buku. Jawaban C.",
  },

  // ── PROBLEM 2 ──

  // Q1 (223) ans=B — Part-time job: Monday and Saturday
  223: {
    questionTranslation: "Mahasiswi dan pegawai toko berbicara. Hari apa mahasiswi akan datang kerja paruh waktu minggu depan?",
    optionTranslations: ["Senin dan Jumat (月ようびと 金ようび)", "Senin dan Sabtu (月ようびと 土ようび)", "Jumat dan Sabtu (金ようびと 土ようび)", "Senin, Jumat, dan Sabtu (月ようびと 金ようびと 土ようび)"],
    rationale: "Mahasiswi (Nakayama) biasanya kerja setiap Senin. Minggu depan toko ramai, pegawai minta dia datang Jumat dan Sabtu juga (3x seminggu). Mahasiswi bilang 3 kali terlalu banyak, pegawai bilang 2 kali juga boleh. Mahasiswi tidak bisa Jumat (ada kuliah), tapi Sabtu bisa. Jadi minggu depan dia kerja Senin dan Sabtu. Jawaban B.",
  },

  // Q2 (224) ans=A — New chief: strict but capable
  224: {
    questionTranslation: "Seorang wanita dan pria berbicara. Menurut pria, seperti apa kepala seksi baru itu?",
    optionTranslations: ["Orang tegas dan bisa bekerja (きびしい人で、しごとが できる)", "Orang tegas tapi tidak bisa bekerja (きびしい人で、しごとが できない)", "Orang baik dan bisa bekerja (やさしい人で、しごとが できる)", "Orang baik tapi tidak bisa bekerja (やさしい人で、しごとが できない)"],
    rationale: "Wanita bilang Kepala seksi Yamada tegas (厳しい). Pria setuju memang tegas, TAPI pekerjaannya sangat bagus (仕事はすごくできる). Wanita lebih suka yang baik, tapi pria bilang perusahaan juga butuh orang tegas. Jadi menurut pria, Yamada adalah orang tegas yang bisa bekerja dengan baik. Jawaban A.",
  },

  // Q3 (225) ans=B — Wants to use new umbrella
  225: {
    questionTranslation: "Di restoran, mahasiswi dan mahasiswa berbicara. Mengapa mahasiswi senang hujan turun?",
    optionTranslations: ["Karena suka suara hujan (雨の おとが すきだから)", "Karena ingin memakai payung baru (新しい かさを つかいたいから)", "Karena kopi jadi gratis di toko (店で コーヒーが ただに なるから)", "Karena toko sepi (店が すいて いるから)"],
    rationale: "Pria suka hujan karena suka suara hujan. Tapi mahasiswi (Kimura) senang hujan karena dia baru beli payung baru dan ingin segera memakainya (新しい傘を買ったから早く使いたくて). Info kopi gratis saat hujan datang dari pria, bukan alasan mahasiswi. Jawaban B.",
  },

  // Q4 (226) ans=D — Research in library book first
  226: {
    questionTranslation: "Di sekolah bahasa Jepang, mahasiswa pria dan wanita berbicara. Apa yang akan mereka lakukan terlebih dahulu?",
    optionTranslations: ["Bertanya ke guru (先生に しつもんする)", "Mencari di internet (インターネットで しらべる)", "Bertanya ke teman (友だちに しつもんする)", "Mencari di buku perpustakaan (としょかんの 本で しらべる)"],
    rationale: "Pria sudah mencoba mencari di internet tapi tidak ketemu. Wanita bilang sebelum bertanya ke guru, mau cek dulu di buku tata bahasa di perpustakaan (direkomendasikan temannya, mudah dipahami). Pria mau ikut lihat. Kalau masih tidak paham baru ke guru. Jadi mereka akan mencari di buku perpustakaan dulu. Jawaban D.",
  },

  // Q5 (227) ans=A — Couldn't read kanji menu
  227: {
    questionTranslation: "Mahasiswi asing dan mahasiswa pria berbicara. Masalah apa yang dialami mahasiswi asing di restoran?",
    optionTranslations: ["Tidak bisa membaca menu (メニューが 読めなかったこと)", "Tidak mengerti penjelasan pegawai (店の人の せつめいが 分からなかったこと)", "Tidak ada makanan favorit (すきな りょうりが なかったこと)", "Tidak tahu cara memesan (りょうりの たのみかたが 分からなかったこと)"],
    rationale: "Mahasiswi pergi ke restoran kemarin, tapi menu hampir semua ditulis kanji sehingga dia tidak bisa membacanya dan tidak tahu jenis masakannya. Dia tidak bertanya ke pegawai karena merasa tidak sopan menanyakan satu per satu. Akhirnya dia memesan nomor 7 (angka favoritnya) dan ternyata ikan, enak sekali. Masalahnya adalah tidak bisa membaca menu. Jawaban A.",
  },

  // Q6 (228) ans=D — Meeting on 18th evening
  228: {
    questionTranslation: "Di kantor, seorang pria dan wanita berbicara. Kapan rapat diadakan?",
    optionTranslations: ["Tanggal 16 pagi (16日の あさ)", "Tanggal 16 sore (16日の ゆうがた)", "Tanggal 18 pagi (18日の あさ)", "Tanggal 18 sore (18日の ゆうがた)"],
    rationale: "Pilihan dari manajer: Senin 16 atau Rabu 18, pagi atau sore. Ogawa bilang tanggal 16 kapan saja boleh, tanggal 18 sore OK tapi pagi dia cuti. Pria memilih Rabu (tanggal 18) karena kalau sore, ada lebih banyak waktu menyiapkan materi. Jadi rapat diadakan Rabu 18 sore. Jawaban D.",
  },

  // Q7 (229) ans=A — Takashi taught him studying
  229: {
    questionTranslation: "Seorang pria berbicara di pernikahan temannya Takashi. Apa yang diajarkan Takashi kepada pria itu?",
    optionTranslations: ["Belajar (べんきょう)", "Gitar (ギター)", "Menyanyi (うた)", "Memasak (りょうり)"],
    rationale: "Soal: 男の人はたかし君に何を教えてもらいましたか = Apa yang pria DIAJARI oleh Takashi? Di pidato pernikahan, pria bilang: \"Takashi paling pintar di kelas dan sering mengajariku BELAJAR\" (よく僕に勉強を教えてくれました). Pria yang mengajari Takashi gitar, tapi yang dipelajari pria dari Takashi adalah belajar. Jawaban A.",
  },

  // ── PROBLEM 3 ──

  // Q1 (230) ans=B — Interrupting a meeting
  230: {
    questionTranslation: "Anda ingin menyampaikan sesuatu kepada kepala bagian yang sedang rapat. Anda masuk ke ruang rapat. Apa yang Anda katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Anda masuk ke ruang rapat menyela rapat. Jawaban yang tepat: 会議中失礼します (Maaf menyela rapat). Opsi 1 \"Apakah waktu rapat itu bagus?\" tidak relevan. Opsi 3 \"Maaf, sedang rapat\" seharusnya diucapkan oleh orang dalam rapat, bukan yang masuk menyela. Jawaban B.",
  },

  // Q2 (231) ans=B — Found wallet at police box
  231: {
    questionTranslation: "Anda menemukan dompet di jalan dan membawanya ke kantor polisi. Apa yang Anda katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Anda menemukan dompet di jalan dan membawanya ke kantor polisi. Jawaban yang tepat: 道に財布が落ちていました (Ada dompet tergeletak di jalan). Opsi 1 \"Saya pernah menemukan dompet\" tidak tepat untuk konteks pelaporan. Opsi 3 \"Saya menjatuhkan ini di jalan\" artinya Anda yang kehilangan, bukan menemukan. Jawaban B.",
  },

  // Q3 (232) ans=C — Friend going on trip
  232: {
    questionTranslation: "Teman Anda akan pergi ke luar negeri. Apa yang Anda katakan kepada teman?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Teman akan pergi berlibur ke luar negeri. Jawaban yang tepat: 楽しんきて (Selamat bersenang-senang). Opsi 1 お帰り artinya \"Selamat datang kembali\" — digunakan saat orang pulang, bukan berangkat. Opsi 2 \"Baiklah, aku pergi dulu\" diucapkan oleh yang pergi sendiri, bukan yang mengantar. Jawaban C.",
  },

  // Q4 (233) ans=B — Credit card payment
  233: {
    questionTranslation: "Anda sedang membeli baju. Anda ingin membayar dengan kartu kredit. Apa yang Anda katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Anda ingin membayar dengan kartu kredit. Jawaban yang tepat: カードで払えますか (Bisakah saya bayar dengan kartu?). Opsi 1 \"Tolong keluarkan kartu Anda\" aneh karena seharusnya Anda yang mengeluarkan kartu. Opsi 3 \"Apakah tidak apa-apa tidak memakai kartu?\" justru kebalikan dari keinginan Anda. Jawaban B.",
  },

  // Q5 (234) ans=A — Carry desk together
  234: {
    questionTranslation: "Anda sedang mengangkat meja dari ruang rapat. Anda ingin seseorang membantu memegangnya. Apa yang Anda katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Anda mengangkat meja dan butuh bantuan memegang sisi lain. Jawaban yang tepat: そっち側を持ってくれる？(Bisa pegang sisi itu?). Opsi 2 \"Ayo kerja bareng di meja itu?\" tidak relevan dengan konteks mengangkat. Opsi 3 \"Itu berat, biar aku bantu\" seharusnya diucapkan oleh orang lain yang menawarkan bantuan, bukan Anda yang minta tolong. Jawaban A.",
  },

  // ── PROBLEM 4 ──

  // Q1 (235) ans=C — Thank you (after someone says get well soon)
  235: {
    questionTranslation: "Seseorang bertanya: \"Kamu flu ya? Semoga lekas sembuh.\" Jawaban mana yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Seseorang bertanya apakah Anda flu dan berharap lekas sembuh. Jawaban yang tepat: ありがとうございます (Terima kasih). Opsi 1 おかげさまで artinya \"Berkat Anda\" — tidak tepat untuk konteks ini. Opsi 2 こちらこそ artinya \"Saya juga\" atau \"Sebaliknya\" — tidak cocok. Jawaban C.",
  },

  // Q2 (236) ans=A — Yes, climbed mountain for first time
  236: {
    questionTranslation: "Seseorang bertanya: \"An, apakah kamu pernah mendaki gunung di Jepang?\" Jawaban mana yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Pertanyaan: apakah pernah mendaki gunung di Jepang? Jawaban yang tepat: ええ、去年初めて登りました (Ya, tahun lalu pertama kali mendaki). Opsi 2 \"Apakah gunungnya menyenangkan?\" bukan jawaban atas pertanyaan pengalaman. Opsi 3 \"Kudengar kamu naik bus\" juga bukan jawaban yang tepat. Jawaban A.",
  },

  // Q3 (237) ans=A — Childhood dream: wanted to be singer
  237: {
    questionTranslation: "Seseorang bertanya: \"Apa cita-citamu waktu kecil?\" Jawaban mana yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Pertanyaan: apa cita-cita waktu kecil? Jawaban yang tepat: 歌手になりたかったです (Saya ingin menjadi penyanyi). Opsi 2 \"Saya sangat energik\" tidak menjawab pertanyaan tentang cita-cita. Opsi 3 \"Saya kadang-kadang menontonnya\" juga tidak menjawab. Jawaban A.",
  },

  // Q4 (238) ans=B — Change meeting from 6 to 7
  238: {
    questionTranslation: "Seseorang berkata: \"Hei, bolehkah janji bertemu besok jam 6 diubah jadi jam 7?\" Jawaban mana yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Seseorang minta mengubah janji dari jam 6 ke jam 7. Jawaban yang tepat: 7時でも大丈夫だよ (Jam 7 juga tidak masalah). Opsi 1 \"Jam 6 ya. Oke\" menyetujui jam 6, bukan jam 7. Opsi 3 \"Jam 6 atau 7, mana yang lebih baik?\" tidak menjawab permintaan. Jawaban B.",
  },

  // Q5 (239) ans=C — Comfortable shoes
  239: {
    questionTranslation: "Seseorang berkata: \"Matsuda, sepatumu kelihatan nyaman dipakai jalan.\" Jawaban mana yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Seseorang komentar sepatu Matsuda kelihatan enak dipakai jalan. Jawaban yang tepat: うん、足が全然疲れないよ (Ya, kakiku sama sekali tidak capek). Opsi 1 \"Harganya sangat murah\" tidak menjawab soal kenyamanan. Opsi 2 \"Tapi aku mau jalan\" tidak masuk akal. Jawaban C.",
  },

  // Q6 (240) ans=A — Memorize kanji by writing
  240: {
    questionTranslation: "Seseorang bertanya: \"Maria, biasanya bagaimana cara menghafal kanji?\" Jawaban mana yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Pertanyaan: bagaimana cara menghafal kanji? Jawaban yang tepat: たくさん書いて覚えています (Saya menghafal dengan banyak menulis). Opsi 2 \"Sekitar 300 karakter\" menjawab berapa banyak, bukan bagaimana caranya. Opsi 3 \"Karena diperlukan saat membaca koran\" menjawab mengapa, bukan bagaimana. Jawaban A.",
  },

  // Q7 (241) ans=B — Looks like it might snow
  241: {
    questionTranslation: "Seseorang berkata: \"Lihat langit. Malam ini mungkin saja turun salju.\" Jawaban mana yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Seseorang bilang mungkin akan turun salju malam ini. Jawaban yang tepat: ああ、降りそうだね (Ya, kelihatan akan turun). Opsi 1 \"Sejak kapan sudah turun?\" tidak tepat karena salju belum turun. Opsi 3 \"Benar-benar tidak turun?\" meragukan padahal lawan bicara bilang \"mungkin turun\". Jawaban B.",
  },

  // Q8 (242) ans=C — Go check the window together
  242: {
    questionTranslation: "Seseorang berkata: \"Ah, mungkin aku membiarkan jendela kantor terbuka.\" Jawaban mana yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Seseorang bilang mungkin jendela kantor dibiarkan terbuka. Jawaban yang tepat: 一緒に見に行ってみる？(Ayo kita periksa bersama?). Opsi 1 \"Kalau begitu, ayo buka jendela?\" tidak logis karena jendela sudah terbuka. Opsi 2 \"Kamu sudah menutupnya? Bagus\" mengira sudah ditutup, padahal belum jelas. Jawaban C.",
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