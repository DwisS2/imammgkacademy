import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n4-mock-test-july-2025/";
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
console.log("Found " + rows.length + " questions for jul-2025 N4");

const overrides = {

  // ── PROBLEM 1 ──

  // Q1 (134) ans=A
  134: {
    questionTranslation: "Di rumah sakit, dokter dan pria berbicara. Obat apa dan berapa yang diminum pria malam ini?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Dokter memberikan 2 jenis obat. Obat besar: 1 tablet 2x sehari, pagi dan malam setelah makan. Obat kecil: obat penurun panas, diminum 1 tablet sebelum tidur malam. Kedua obat tidak boleh diminum lebih dari 2 tablet sekaligus. Malam ini pria akan minum 1 obat besar setelah makan malam dan 1 obat kecil sebelum tidur = total 2 obat. Jawaban A.",
  },

  // Q2 (135) ans=D
  135: {
    questionTranslation: "Di universitas, mahasiswa pria dan wanita dari klub yang sama berbicara. Berapa banyak hadiah yang disiapkan mahasiswi?",
    optionTranslations: ["4 buah", "5 buah", "9 buah", "10 buah"],
    rationale: "Pria meminta wanita menyiapkan hadiah untuk senior yang lulus. Ada 5 senior pria dan 4 senior wanita, jadi awalnya 9 hadiah. Tapi Kim, mahasiswa asing, juga pulang ke negaranya, jadi ditambah 1 lagi. Total 9 + 1 = 10 hadiah. Jawaban D.",
  },

  // Q3 (136) ans=C
  136: {
    questionTranslation: "Setelah kelas bahasa Jepang, mahasiswa pria dan guru berbicara. Kartu apa yang dimasukkan mahasiswa pria ke dalam kotak?",
    optionTranslations: ["Kartu hiragana, gambar, dan kanji", "Kartu hiragana dan kanji", "Kartu hiragana dan gambar", "Kartu kanji saja"],
    rationale: "Guru meminta memasukkan kartu hiragana dan kartu gambar ke dalam kotak. Mahasiswa bertanya apakah kartu kanji juga dimasukkan. Guru menjawab kartu kanji akan digunakan di kelas berikutnya, jadi jangan dimasukkan. Jadi yang dimasukkan hanya kartu hiragana dan kartu gambar. Jawaban C.",
  },

  // Q4 (137) ans=A
  137: {
    questionTranslation: "Suami dan istri berbicara di telepon. Suami berada di department store. Jaket mana yang dibeli suami?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Istri ingin jaket warna putih ukuran M. Suami menemukan label bertuliskan angka 0 atau 1. Di department store itu, 0 = ukuran M dan 1 = ukuran L. Jadi suami membeli jaket putih dengan angka 0 pada label, yaitu ukuran M. Jawaban A.",
  },

  // Q5 (138) ans=B
  138: {
    questionTranslation: "Di pintu masuk pabrik makanan kaleng, pemandu menjelaskan kepada tamu. Apa yang dilakukan tamu pertama kali setelah ini?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Pemandu menjelaskan urutan kegiatan: pertama foto bersama di depan poster makanan kaleng sebelum masuk karena tidak boleh foto di dalam pabrik, kedua memakai tanda nama, ketiga menitipkan tas di resepsionis. Jadi yang pertama dilakukan adalah berfoto bersama. Jawaban B.",
  },

  // Q6 (139) ans=B
  139: {
    questionTranslation: "Di parkiran, seorang pria penghuni gedung memberitahu wanita tentang tempat parkir. Di mana wanita harus memarkirkan mobil?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Pria memberitahu bahwa wanita boleh memarkirkan mobil di tempat parkir gedung. Wanita menanyakan di bagian mana. Pria menjawab masuk saja dan parkirkan di bagian paling belakang, dekat apartemen. Jawaban B.",
  },

  // Q7 (140) ans=A
  140: {
    questionTranslation: "Di kantor, seorang pria dan wanita berbicara. Apa yang akan dilakukan wanita?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Pria: Presiden Tanaka dari perusahaan elektronik Tanaka datang ke resepsionis tanpa pemberitahuan sebelumnya. Wanita: Tidak ada pemberitahuan ya. Pria: Cepat antar ke ruang rapat 1, aku akan membawakan materi dan teh. Wanita: Apakah saya perlu membantu fotokopi? Pria: Tidak apa-apa, cepat pergi saja. Jadi wanita akan mengantar Presiden Tanaka ke ruang rapat. Jawaban A.",
  },

  // Q8 (141) ans=B
  141: {
    questionTranslation: "Istri dan suami sedang berbicara. Apa yang akan dikeluarkan suami dari kulkas?",
    optionTranslations: ["アイウ", "アイエ", "アウエ", "イウエ"],
    rationale: "Istri minta suami mengambil timun dan ham dari kulkas. Suami bilang timun sudah habis yang dimakan pagi tadi adalah yang terakhir. Istri mengganti timun dengan lobak lettuce dan minta diambilkan mentega juga. Suami bertanya apakah perlu menggoreng telur, tapi istri menolak karena sudah ada ham. Jadi suami mengambil lobak, ham, dan mentega. Jawaban B.",
  },

  // ── PROBLEM 2 ──

  // Q1 (142) ans=C
  142: {
    questionTranslation: "Wanita dan pria sedang berbicara. Kapan wanita mengembalikan koper kepada pria?",
    optionTranslations: ["Kamis minggu ini", "Jumat minggu ini", "Kamis minggu depan", "Jumat minggu depan"],
    rationale: "Wanita akan berangkat Jumat minggu ini, tapi kopernya rusak. Pria bisa meminjamkan kopernya. Pria butuh kopernya kembali karena akan berangkat Jumat minggu depan. Wanita pulang dari perjalanan Rabu malam. Wanita berjanji mengembalikan secepatnya setelah pulang. Pria meminta wanita membawa koper pada Kamis pagi. Jadi wanita mengembalikan koper Kamis minggu depan. Jawaban C.",
  },

  // Q2 (143) ans=B
  143: {
    questionTranslation: "Di supermarket, pria membeli kue. Berapa harga 2 kue hari ini?",
    optionTranslations: ["2 buah 350 yen", "2 buah 500 yen", "2 buah 600 yen", "2 buah 700 yen"],
    rationale: "Harga normal kue 350 yen per buah. Hari ini diskon jadi 300 yen per buah. Pria mengira 2 kue = 600 yen. Tapi kasir menjelaskan ada promosi khusus hari ini: 2 kue seharga 500 yen. Biasanya 2 kue = 700 yen, tapi hari ini lebih murah. Jawaban B.",
  },

  // Q3 (144) ans=B
  144: {
    questionTranslation: "Mahasiswa pria asing bilang dia tidur terlambat. Mengapa dia tidur terlambat?",
    optionTranslations: ["Karena mengerjakan PR", "Karena menulis surat", "Karena membaca buku", "Karena menelepon"],
    rationale: "Teman bertanya mengapa pria tidur terlambat semalam. Pria bilang tidak ada PR jadi rencana tidur cepat. Tapi neneknya mengirim buku, jadi dia menulis surat terima kasih dan jadi terlambat tidur. Jawaban B.",
  },

  // Q4 (145) ans=A
  145: {
    questionTranslation: "Seorang pembicara di TV berbicara tentang survei kerja paruh waktu. Menurut survei, apa yang paling penting bagi mahasiswa saat memilih kerja paruh waktu?",
    optionTranslations: ["Mudah mengambil cuti", "Gaji yang banyak", "Dekat dari rumah", "Pekerjaan yang menyenangkan"],
    rationale: "Hasil survei menunjukkan kemudahan mengambil cuti adalah hal yang paling penting bagi mahasiswa saat memilih kerja paruh waktu. Alasan lain termasuk gaji banyak dan dekat dari rumah. Ada juga yang ingin bekerja di tempat yang bersih dan baru. Jawaban A.",
  },

  // Q5 (146) ans=D
  146: {
    questionTranslation: "Di dekat kantor, pria dan wanita berbicara. Apa yang sedang ditunggu wanita?",
    optionTranslations: ["Menunggu teman datang", "Menunggu kursi kosong di toko", "Menunggu hujan berhenti", "Menunggu taksi datang"],
    rationale: "Pria melihat wanita yang sudah lama keluar kantor masih berdiri di luar. Wanita bilang dia makan dengan teman di restoran dekat situ, tapi saat keluar hujan jadi dia memanggil taksi. Temannya jalan kaki karena rumahnya dekat. Wanita sedang menunggu taksi yang dipanggilnya. Jawaban D.",
  },

  // Q6 (147) ans=B
  147: {
    questionTranslation: "Dua mahasiswa berbicara. Untuk apa mereka pergi ke rumah wanita setelah ini?",
    optionTranslations: ["Untuk meminjam mobil", "Untuk mengganti sepatu yang nyaman", "Untuk mengambil topi", "Untuk makan siang"],
    rationale: "Pria mengajak wanita jalan-jalan. Mereka akan pergi ke Gunung Midori untuk berjalan kaki. Wanita bilang sepatu barunya mungkin akan sakit kalau jalan jauh. Pria menawarkan untuk mampir ke rumah wanita supaya bisa mengganti sepatu yang lebih nyaman. Wanita juga sudah bawa topi. Jawaban B.",
  },

  // Q7 (148) ans=A
  148: {
    questionTranslation: "Di kantor, wanita dan pria berbicara. Mengapa pria tidak bisa membantu wanita sekarang?",
    optionTranslations: ["Karena pergi ke ruang kepala bagian", "Karena mempersiapkan rapat", "Karena mencari komputer", "Karena istirahat makan siang sekarang"],
    rationale: "Wanita minta tolong pria menyiapkan ruang rapat untuk rapat sore. Tapi pria tidak bisa karena kepala bagian memanggilnya untuk memeriksa komputer yang rusak. Kalau bisa diperbaiki cepat, pria akan langsung ke ruang rapat. Kalau tidak, dia harus mencari komputer pengganti. Jawaban A.",
  },

  // ── PROBLEM 3 ──

  // Q1 (149) ans=C
  149: {
    questionTranslation: "Anda menjatuhkan cangkir kopi di rumah teman. Apa yang Anda katakan?",
    optionTranslations: ["Maaf (失礼します)", "Apakah sakit? (痛いですか)", "Maafkan saya (ごめんなさい)"],
    rationale: "Di rumah teman, Anda tidak sengaja menjatuhkan dan memecahkan cangkir kopi. Dalam situasi ini, yang tepat dikatakan adalah ごめんなさい (Maafkan saya). Opsi 1 失礼します digunakan saat masuk/keluar ruangan. Opsi 2 痛いですか berarti Apakah sakit, tidak relevan. Jawaban C.",
  },

  // Q2 (150) ans=A
  150: {
    questionTranslation: "Di dalam toko, Anda menemukan kursi kosong. Apa yang Anda katakan kepada teman?",
    optionTranslations: ["Bagaimana kalau di sini? (ここにする？)", "Sepertinya kursi akan kosong (席が空きそうだよ)", "Apakah di dekat kursi? (椅子の近くにある？)"],
    rationale: "Anda menemukan kursi kosong di dalam toko dan ingin memberitahu teman. Yang tepat dikatakan adalah ここにする？ (Bagaimana kalau di sini?). Opsi 2 berarti Sepertinya kursi akan kosong, padahal sudah kosong. Opsi 3 tidak relevan. Jawaban A.",
  },

  // Q3 (151) ans=B
  151: {
    questionTranslation: "Anda ingin pergi ke Universitas Minami tapi tidak tahu jalannya. Apa yang Anda katakan?",
    optionTranslations: ["Bagaimana kalau ke Universitas Minami? (南大学に行きたいですが)", "Bagaimana cara ke Universitas Minami? (南大学はどうやって行きますか)", "Universitas Minami itu tempat seperti apa? (南大学はどんな所ですか)"],
    rationale: "Anda tidak tahu cara pergi ke Universitas Minami dan ingin bertanya arah. Yang tepat ditanyakan adalah Bagaimana cara ke Universitas Minami. Opsi 1 mengajak pergi bersama. Opsi 3 menanyakan tempat seperti apa. Jawaban B.",
  },

  // Q4 (152) ans=A
  152: {
    questionTranslation: "Guru sedang berbicara. Karena suara guru kecil, Anda ingin guru berbicara lebih keras. Apa yang Anda katakan?",
    optionTranslations: ["Maaf, saya tidak bisa mendengar jelas (よく聞こえないんですが)", "Guru, saya ingin bicara keras (先生、大きい声で話したいです)", "Tolong bicara lebih pelan-pelan (もう少しうちと話してください)"],
    rationale: "Suara guru pelan sehingga Anda tidak bisa mendengar dengan jelas. Yang tepat dikatakan adalah Maaf, saya tidak bisa mendengar dengan jelas. Opsi 2 salah karena berarti Anda yang ingin bicara keras. Opsi 3 meminta pelan-pelan, bukan lebih keras. Jawaban A.",
  },

  // Q5 (153) ans=B
  153: {
    questionTranslation: "Anda terluka sehingga tidak bisa berlatih hari ini. Anda ingin mengamati latihan. Apa yang Anda katakan?",
    optionTranslations: ["Hari ini jangan berlatih (今日は練習しないでください)", "Izinkan saya mengamati hari ini (今日は見学させてください)", "Silakan amati latihan hari ini (ぜひ今日の練習を見学してください)"],
    rationale: "Karena terluka, Anda tidak bisa ikut berlatih dan ingin mengamati saja. Yang tepat dikatakan adalah Hari ini izinkan saya mengamati. Opsi 1 meminta orang lain jangan berlatih. Opsi 3 meminta orang lain mengamati. Jawaban B.",
  },

  // ── PROBLEM 4 ──

  // Q1 (154) ans=B
  154: {
    questionTranslation: "Seseorang bertanya kepada Yamamoto tentang olahraga. Jawaban mana yang tepat?",
    optionTranslations: ["Ide bagus, ayo lakukan sesuatu (いいね、何かしよう)", "Aku sesekali berenang (たまに泳いでいるよ)", "Aku tidak berolahraga (運動はしなかった)"],
    rationale: "Pertanyaan: Yamamoto, kamu sedang melakukan olahraga apa? Jawaban yang tepat adalah Aku sesekali berenang. Opsi 1 Ide bagus, ayo lakukan sesuatu tidak menjawab pertanyaan. Opsi 3 menggunakan bentuk lampau yang tidak tepat karena pertanyaan dalam bentuk present. Jawaban B.",
  },

  // Q2 (155) ans=B
  155: {
    questionTranslation: "Seseorang bertanya kepada senpai tentang pertandingan tenis besok. Jawaban mana yang tepat?",
    optionTranslations: ["Kudengar kamu memenangkan pertandingan (試合勝ったそうだね)", "Sepertinya tidak (たぶんないと思うよ)", "Oh, sudah diputuskan ya (え、そう決まったんだ)"],
    rationale: "Pertanyaan: Senpai, pertandingan tenis besok, apakah tetap diadakan kalau hujan? Jawaban yang tepat adalah Sepertinya tidak. Opsi 1 tentang menang pertandingan tidak menjawab. Opsi 3 menganggap sudah diputuskan padahal belum ada kepastian. Jawaban B.",
  },

  // Q3 (156) ans=A
  156: {
    questionTranslation: "Seseorang menawarkan mengantar ke stasiun dengan mobil. Jawaban mana yang tepat?",
    optionTranslations: ["Eh, bolehkah? (え、いいんですか？)", "Bukan, bukan mobil (いいえ、車じゃありません)", "Hati-hati di jalan (いってらっしゃい)"],
    rationale: "Pernyataan: Stasiun jauh, saya akan mengantar dengan mobil. Jawaban yang tepat adalah Eh, bolehkah? Opsi 2 Bukan mobil tidak masuk akal. Opsi 3 Hati-hati di jalan digunakan saat orang pergi, bukan saat ditawari tumpangan. Jawaban A.",
  },

  // Q4 (157) ans=C
  157: {
    questionTranslation: "Rekan kerja bertanya kepada Mori tentang acara hanami perusahaan. Jawaban mana yang tepat?",
    optionTranslations: ["Semua orang belum menjawab kan? Aku ikut (みんな返事がまだなんですね。僕、行きます)", "Eh, hanya aku yang ikut? Kalau begitu, batal (え、行くのは僕だけですか。じゃあ、やめます)", "Ah, maaf aku lupa. Aku ikut (あ、すみません忘れていました。行きます)"],
    rationale: "Pertanyaan: Mori-san, apakah kamu ikut hanami perusahaan? Hanya kamu yang belum menjawab. Jawaban yang tepat adalah Ah, maaf aku lupa. Aku ikut. Opsi 1 salah karena bilang semua orang belum menjawab. Opsi 2 langsung menolak. Jawaban C.",
  },

  // Q5 (158) ans=B
  158: {
    questionTranslation: "Seseorang memberitahu bahwa dia harus dirawat di rumah sakit. Jawaban mana yang tepat?",
    optionTranslations: ["Kamu belum ke rumah sakit? (まだ病院に行かなかったの？)", "Apakah ada yang sakit? (どこか悪いんですか)", "Kamu sudah dirawat selama ini? (ずっと入院していたの？)"],
    rationale: "Pernyataan: Mulai minggu depan aku harus dirawat di rumah sakit sebentar. Jawaban yang tepat adalah Apakah ada yang sakit? Opsi 1 tidak relevan karena dia sudah akan masuk. Opsi 3 menanyakan apakah sudah dirawat dari dulu, tidak tepat. Jawaban B.",
  },

  // Q6 (159) ans=C
  159: {
    questionTranslation: "Seseorang bertanya kepada Tanaka apakah dia kenal orang yang bisa berbahasa Inggris. Jawaban mana yang tepat?",
    optionTranslations: ["Siapa yang tahu? (誰が知っているんですか)", "Orang yang tidak saya kenal (知らない人です)", "Ada satu orang (一人いますよ)"],
    rationale: "Pertanyaan: Tanaka-san, apakah kamu kenal seseorang yang bisa berbahasa Inggris? Jawaban yang tepat adalah Ada satu orang. Opsi 1 Siapa yang tahu bukan jawaban yang tepat. Opsi 2 Orang yang tidak saya kenal tidak menjawab pertanyaan dengan benar. Jawaban C.",
  },

  // Q7 (160) ans=A
  160: {
    questionTranslation: "Seseorang ditanya tentang pengalaman pertamanya datang ke Jepang. Jawaban mana yang tepat?",
    optionTranslations: ["Saya kesulitan karena tidak mengerti bahasanya (言葉がわからなくて困りました)", "Bukan pertama kali saya (いえ、初めてじゃありませんでした)", "Saya ingin pergi ke Jepang (日本に行きたいと思いました)"],
    rationale: "Pertanyaan: Pertama kali datang ke Jepang, bagaimana? Jawaban yang tepat adalah Saya kesulitan karena tidak mengerti bahasanya. Opsi 2 mengatakan bukan pertama kali, tidak menjawab. Opsi 3 tentang keinginan pergi ke Jepang juga tidak menjawab. Jawaban A.",
  },

  // Q8 (161) ans=B
  161: {
    questionTranslation: "Seseorang ditanya apakah dia pergi ke suatu tempat selama liburan Tahun Baru. Jawaban mana yang tepat?",
    optionTranslations: ["Di antara sekolah dan stasiun (学校と駅の間にありました)", "Saya pilek dan terus tidur (風邪でずっと寝ていました)", "Saya pernah pergi ski (スキーに行ったことがあります)"],
    rationale: "Pertanyaan: Selama liburan Tahun Baru, apakah kamu pergi ke suatu tempat? Jawaban yang tepat adalah Saya pilek dan terus tidur sepanjang waktu. Opsi 1 tidak menjawab pertanyaan. Opsi 3 menggunakan bentuk pengalaman yang tidak tepat untuk menjawab pertanyaan tentang liburan spesifik. Jawaban B.",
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