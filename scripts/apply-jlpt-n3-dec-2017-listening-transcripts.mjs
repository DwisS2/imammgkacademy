import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n3-mock-test-december-2017/";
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
console.log("Found " + rows.length + " questions for Dec 2017 N3");

const overrides = {
  // ── PROBLEM 1 (orders 262–267) ──

  // Q1 (262) C — Wife buys bento box (2-tier, narrow type)
  262: {
    questionTranslation: "Di rumah, suami dan istri berbicara. Apa yang akan dibeli istri?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Suami: bento box sekarang susah masuk tas, mau yang tipis panjang. Istri: besok lewat department store, belikan. Suami: yang 2 tier, bisa ditumpuk. Yang 1 tier sedikit, sore pasti lapar. Suami: juga bilang soal termos. Istri: kali ini tidak usah. Jawaban C = beli bento box 2 tier.",
  },

  // Q2 (263) D — Wait in reception room (応接室)
  263: {
    questionTranslation: "Di resepsionis perusahaan, pria dan resepsionis berbicara. Di mana pria akan menunggu Direktur Yamamoto?",
    optionTranslations: ["Di dalam pabrik", "Ruang rapat", "Lobi", "Ruang tamu"],
    rationale: "Resepsionis: Yamamoto terlambat karena macet. Ada ruang tamu di belakang lobi (ロビーの奥に客室がございます). Sudah siapkan materi rapat dan teh. Setelah Yamamoto datang, langsung ke pabrik. Jawaban D = ruang tamu (応接室).",
  },

  // Q3 (264) A — Teach exchange student how to use cafeteria
  264: {
    questionTranslation: "Di laboratorium kampus, dosen dan mahasiswi berbicara. Apa yang akan diajarkan mahasiswi ke mahasiswa asing?",
    optionTranslations: ["Cara menggunakan kantin", "Cara menyerahkan dokumen ke asrama", "Cara melihat pengumuman", "Cara menggunakan perpustakaan"],
    rationale: "Dosen: tolong bantu guide mahasiswa asing. Mahasiswi: akan ajar cara pakai kantin (食堂の使い方注文の仕方). Soal asrama: jam 12-1 istirahat, mahasiswi ada kelas jam 1. Dosen: asrama dan pengumuman minta orang lain. Jawaban A = cara menggunakan kantin.",
  },

  // Q4 (265) B — Restaurant: call to order more vegetables
  265: {
    questionTranslation: "Di restoran baru buka, karyawan wanita dan manajer berbicara. Apa yang harus dilakukan wanita setelah ini?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Manajer: pelanggan wanita banyak, mungkin pesan salad banyak. Sudah siap sayur ekstra tapi kalau kurang, segera telepon pesan dan minta antar (電話で注文して届けてもらう). Jawaban B = telepon pesan sayur.",
  },

  // Q5 (266) A — Go get printed papers
  266: {
    questionTranslation: "Di universitas, dosen berbicara ke mahasiswa. Apa yang harus dilakukan mahasiswa?",
    optionTranslations: ["Ambil kertas yang sudah dicetak", "Bagikan brosur di luar kampus", "Staples kertas", "Rapikan lantai"],
    rationale: "Dosen: tolong ambil kertas yang sudah dicetak (印刷した紙を取りに行って). Jawaban A.",
  },

  // Q6 (267) C — Write what you know about the temple
  267: {
    questionTranslation: "Di kelas, guru berbicara. Apa yang harus dilakukan siswa tentang kuil?",
    optionTranslations: ["Tonton video tentang kuil", "Riset berbagai hal tentang kuil", "Tulis apa yang diketahui tentang kuil", "Diskusi dengan teman sebelah tentang kuil"],
    rationale: "Guru: tulis apa yang kalian ketahui tentang kuil (寺について知っていることを書く). Jawaban C.",
  },

  // ── PROBLEM 2 (orders 268–273) ──

  // Q1 (268) B — Train transfers are difficult
  268: {
    questionTranslation: "Pria dan wanita berbicara. Apa yang pria katakan sebagai kesulitan saat pergi ke Jepang?",
    optionTranslations: ["Ke mana-mana selalu ramai", "Pindah kereta itu sulit", "Ditanya orang tidak dikenal", "Bahasa Jepang kurang dimengerti"],
    rationale: "Pria: pindah-pindah kereta sulit (電車の乗り換えが難しい). Jawaban B.",
  },

  // Q2 (269) A — Calling out to teammates
  269: {
    questionTranslation: "Di TV, pelatih olahraga berbicara. Menurut pelatih, hal terpenting dalam tim?",
    optionTranslations: ["Saling memanggil/menyemangati teman satu tim", "Aktif mencetak gol", "Melihat bola dengan baik dan bertahan", "Berpikir sebelum mengoper bola"],
    rationale: "Pelatih: yang penting saling memanggil dan menyemangati (仲間と声をかけ合う). Jawaban A.",
  },

  // Q3 (270) A — Beautiful view from room
  270: {
    questionTranslation: "Di TV, wanita memperkenalkan hotel. Mengapa hotel ini populer?",
    optionTranslations: ["Karena pemandangan dari kamar indah", "Karena akses transportasi bagus", "Karena lunch buffet enak", "Karena setiap hari ada konser"],
    rationale: "Wanita: kamar ini pemandangannya sangat indah (部屋からの眺めがきれい). Jawaban A.",
  },

  // Q4 (271) C — Got golf equipment
  271: {
    questionTranslation: "Di kantor, pria dan wanita berbicara. Alasan apa pria mulai bermain golf?",
    optionTranslations: ["Karena terlihat seru di TV", "Karena diajak teman", "Karena dapat peralatan golf", "Karena kurang olahraga"],
    rationale: "Pria: dapat peralatan golf dari kenalan (ゴルフ用品が手に入った). Awalnya latihan ternyata menyenangkan. Jawaban C.",
  },

  // Q5 (272) D — Tell audience you're nervous
  272: {
    questionTranslation: "Di kelas berbicara, guru berbicara. Metode apa yang membuat guru tidak gugup saat pidato?",
    optionTranslations: ["Bicara sambil menganggap latihan", "Latihan dengan cukup", "Ambil napas dalam sebelum mulai", "Sampaikan bahwa Anda gugup"],
    rationale: "Guru: sudah coba latihan cukup dan napas dalam, tetap gagal. Lalu coba jujur bilang ke penonton bahwa saya gugup (緊張していることを正直に話して). Langsung rileks. Jawaban D.",
  },

  // Q6 (273) A — Write about things he didn't understand from lecture
  273: {
    questionTranslation: "Di kampus, mahasiswa dan mahasiswi berbicara. Apa yang akan ditulis mahasiswa untuk laporan sosiologi?",
    optionTranslations: ["Hal yang tidak dipahami dari kuliah", "Hal yang pertama kali diketahui dari kuliah", "Hal yang paling menarik dari kuliah", "Hal yang tidak dibahas di kuliah"],
    rationale: "Mahasiswa: riset hal yang tidak dimengerti dari kuliah (よく分からなかったことを調べて書く). Mahasiswi: ide itu bagus, dia juga mau coba. Jawaban A.",
  },

  // ── PROBLEM 3 (orders 274–276) ──

  // Q1 (274) B — Zoo popular because animals are close
  274: {
    questionTranslation: "Di TV, pembawa acara berbicara. Apa yang pembawa acara bicarakan?",
    optionTranslations: ["Keadaan pengunjung kebun binatang", "Alasan kebun binatang ini populer", "Keimutan hewan", "Hewan yang paling populer saat ini"],
    rationale: "Pembawa acara: Kebun Binatang Aoba — jarak dengan hewan sangat dekat, bisa observasi wajah/tubuh/gerakan. Bisa beri makan langsung berbagai hewan. Sekarang juga bisa lihat bayi singa. Jawaban B = alasan kebun binatang populer.",
  },

  // Q2 (275) D — Purpose of using movies in class
  275: {
    questionTranslation: "Di kelas bahasa Jepang, guru berbicara ke mahasiswa asing. Apa yang guru bicarakan?",
    optionTranslations: ["Cerita film yang ditonton di kelas", "Ciri khas film Jepang", "Kebiasaan Jepang di film", "Tujuan menggunakan film di kelas"],
    rationale: "Guru: film efektif untuk latihan mendengar, bisa latihan percakapan, dan belajar budaya. Jawaban D = tujuan menggunakan film di kelas.",
  },

  // Q3 (276) A — Ways to reduce garbage
  276: {
    questionTranslation: "Di tempat sampah apartemen, pria dan wanita berbicara. Apa yang mereka bicarakan?",
    optionTranslations: ["Cara mengurangi sampah", "Banyaknya jenis sampah", "Aturan saat membuang sampah", "Daur ulang sampah"],
    rationale: "Wanita: dulu banyak botol/kaleng, sekarang bikin teh sendiri jadi berkurang. Pria: kalau masak, wadah bento berkurang. Cuci sayur, masak dengan kulitnya. Jawaban A = cara mengurangi sampah.",
  },

  // ── PROBLEM 4 / DB Problem 5 Set 1 (orders 277–280) ──

  // Q1 (277) B — Ask someone to take photo → "撮っていただけませんか"
  277: {
    questionTranslation: "Ingin minta orang terdekat memotret Anda. Apa yang Anda katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Sopan: \"あの写真を撮っていただけませんか\" (Bisakah Anda memotret kami?). Jawaban B.",
  },

  // Q2 (278) A — Friend forgot umbrella → "忘れてるんじゃない"
  278: {
    questionTranslation: "Teman akan keluar kelas. Ada payung teman di kursi. Apa yang Anda katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Memperingatkan teman lupa: \"ねえ傘忘れてるんじゃない\" (Hei, bukannya kamu lupa payung?). Jawaban A.",
  },

  // Q3 (279) C — No staff in store → "どなたかいらっしゃいませんか"
  279: {
    questionTranslation: "Masuk toko tapi tidak ada pegawai. Ingin memanggil. Apa yang Anda katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Mencari pegawai: \"すみません、どなたかいらっしゃいませんか\" (Permisi, apakah ada orang?). Jawaban C.",
  },

  // Q4 (280) B — Want to use computer → "そのままにしておいてください"
  280: {
    questionTranslation: "Rapat selesai. Wanita sedang membereskan komputer. Anda akan menggunakan komputer itu. Apa yang Anda katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Memberitahu tidak perlu dibereskan: \"そのままにしておいてください\" (Biarkan saja). Jawaban B.",
  },

  // ── PROBLEM 5 / DB Problem 5 Set 2 (orders 281–289) ──

  // Q1 (281) C — Thirsty → "水ならあるけど"
  281: {
    questionTranslation: "A bilang sangat haus, punya teh atau apa? Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "A: haus, punya teh? Respons: \"水ならあるけど\" (Kalau air ada). Jawaban C.",
  },

  // Q2 (282) C — Convey meeting opinions to boss → "わかりました報告します"
  282: {
    questionTranslation: "A bilang: tolong sampaikan pendapat rapat hari ini ke manajer. Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Diminta menyampaikan ke manajer. Respons: \"わかりました報告します\" (Baik, saya laporkan). Jawaban C.",
  },

  // Q3 (283) A — Taxi offer in rain → "そうしていただけますか"
  283: {
    questionTranslation: "Staf hotel bilang: hujan, mau saya panggilkan taksi? Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Staf menawarkan panggil taksi. Respons: \"すみません、そうしていただけますか\" (Maaf, bisakah Anda lakukan itu?). Jawaban A.",
  },

  // Q4 (284) B — "Haven't we met?" → "いえ多分ないと思います"
  284: {
    questionTranslation: "A bilang: bukannya kita pernah bertemu? Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "A: pernah bertemu sebelumnya? Respons menyangkal sopan: \"いえ、多分ないと思いますが\" (Rasanya tidak). Jawaban B.",
  },

  // Q5 (285) A — Going to supermarket → "アイスクリーム頼む"
  285: {
    questionTranslation: "A bilang: mau ke supermarket, belikan sesuatu? Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "A menawarkan belikan sesuatu. Respons: \"じゃあアイスクリーム頼むよ\" (Kalau begitu, tolong beli es krim). Jawaban A.",
  },

  // Q6 (286) A — Sushi place closed → "えいつ頃から"
  286: {
    questionTranslation: "A bilang: restoran sushi yang dulu sering kita datangi sudah lama tutup. Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "A: restoran sushi sudah lama tutup. Respons kaget: \"え、いつ頃から?\" (Eh, sejak kapan?). Jawaban A.",
  },

  // Q7 (287) B — Sent email, did you get it? → "ごめん受け取ったのに返事しなくて"
  287: {
    questionTranslation: "A bilang: kemarin kirim dokumen lewat email, sudah diterima? Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "A: sudah kirim email, diterima? Respons: \"ごめん、受け取ったのに返事しなくて\" (Maaf, sudah terima tapi tidak balas). Jawaban B.",
  },

  // Q8 (288) A — Curry portion too big → "本当量多いですね"
  288: {
    questionTranslation: "A bilang: kari di toko ini porsi satu orang, tidak bisa makan sebanyak ini. Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "A: tidak bisa makan sebanyak ini. Respons setuju: \"本当、量多いですね\" (Benar, porsinya banyak ya). Jawaban A.",
  },

  // Q9 (289) B — Sorry couldn't go bowling → "気にしないで"
  289: {
    questionTranslation: "A minta maaf kemarin tidak bisa pergi bowling padahal sudah diajak. Apa jawaban terbaik?",
    optionTranslations: ["1", "2", "3"],
    rationale: "A minta maaf tidak bisa bowling. Respons menenangkan: \"うんうん、気にしないで\" (Iya iya, tidak usah dipikirkan). Jawaban B.",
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
