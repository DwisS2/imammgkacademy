import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Jul 2018 — listening-structured-v1
//  14 questions (Problems 1, 2, 5)
//  Source: YouTube transcript from Ánh sensei (Z-7-Pj0of9E)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-july-2018/";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const rows = await sql`
  SELECT id, question_number, order_index, correct_answer, options, explanation
  FROM nihonez_questions
  WHERE test_url = ${PACKAGE_URL}
    AND level = 'N2' AND section_name = 'Listening'
  ORDER BY order_index
`;
console.log("Found " + rows.length + " questions for Jul 2018 N2");

// ─── Overrides keyed by order_index ───
const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 1 — 課題理解 (orders 627–631)
  //  Standard listening comprehension, 5 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 627) answer C — University report improvement ──
  627: {
    questionTranslation: "Di universitas, mahasiswa pria dan mahasiswa wanita sedang berbicara. Apa yang akan dilakukan mahasiswa wanita setelah ini?",
    optionTranslations: [
      "Menambah jumlah subjek penelitian",
      "Menulis analisis yang lebih detail",
      "Mengubah cara penyajian hasil",
      "Mengubah metode analisis",
    ],
    rationale: "Senior mengatakan laporan juniornya sudah bagus setelah disurvei ulang dan jumlah subjek bertambah. Namun ia menyarankan untuk mengubah cara penyajian hasil (結果の示し方): jangan hanya tabel, tapi tambahkan grafik agar lebih mudah dipahami sekilas. Jadi yang akan dilakukan mahasiswa wanita adalah mengubah cara penyajian hasil.",
    points: ["結果の示し方 (けっかのしめしかた) = cara menunjukkan hasil.", "グラフ (gurafu) = grafik.", "パッと見てわかる (patto mite wakaru) = langsung terlihat/sekilas mudah dipahami."],
  },

  // ── Q2 (order 628) answer B — Company mailing labels ──
  628: {
    questionTranslation: "Di kantor, seorang pria dan wanita sedang berbicara. Apa yang harus dilakukan wanita itu terlebih dahulu?",
    optionTranslations: [
      "Mencetak kartu pos undangan",
      "Membuat stiker alamat (label nama)",
      "Memperbarui file informasi anggota",
      "Membuat naskah email",
    ],
    rationale: "Pria menyuruh wanita untuk membuat stiker alamat (宛名のシール) untuk pengiriman kartu pos sale anggota. Ia menyuruh menggunakan file informasi anggota yang sudah diperbarui. Jadi tugas pertama wanita adalah membuat stiker alamat.",
    points: ["宛名のシール (あてなのシール) = stiker alamat/nama penerima.", "会員向けのセール (かいいんむけのセール) = sale untuk anggota.", "個人情報だから気をつけて (こじんじょうほうだからきをつけて) = karena data pribadi, hati-hati."],
  },

  // ── Q3 (order 629) answer B — Agriculture experience preparation ──
  629: {
    questionTranslation: "Di universitas, mahasiswa wanita dan mahasiswa pria sedang berbicara. Apa yang akan dilakukan mahasiswa wanita setelah ini?",
    optionTranslations: [
      "Menyerahkan fotokopi sertifikat kesehatan",
      "Menyiapkan baju yang akan dikenakan di dalam pakaian kerja",
      "Membeli sepatu bot",
      "Menyerahkan surat keterangan kesehatan",
    ],
    rationale: "Senior yang pernah mengikuti pengalaman pertanian menyarankan untuk membawa banyak T-shirt karena akan dipakai di dalam pakaian kerja (作業着). Karena berkeringat lebih dari yang dibayangkan, T-shirt perlu diganti. Pakaian kerja dan sepatu bot dipinjamkan. Mahasiswa wanita awalnya berpikir hanya perlu T-shirt untuk di kamar, jadi ia akan menyiapkan T-shirt lebih banyak.",
    points: ["作業着の中に着る (さぎょうぎのなかにきる) = dipakai di dalam pakaian kerja.", "想像以上に汗をかく (そうぞういじょうにあせをかく) = berkeringat lebih dari yang dibayangkan.", "健康診断 (けんこうしんだん) = pemeriksaan kesehatan."],
  },

  // ── Q4 (order 630) answer A — Cooking class ingredient consultation ──
  630: {
    questionTranslation: "Di bagian pertukaran internasional kantor walikota, seorang pria dan wanita sedang berbicara. Apa yang akan dilakukan wanita itu?",
    optionTranslations: [
      "Berkonsultasi dengan pengajar tentang bahan-bahan",
      "Membuat daftar bahan-bahan",
      "Mencari bahan pengganti",
      "Memberi tahu peserta tentang perubahan menu",
    ],
    rationale: "Wanita adalah pengajar kelas memasak. Ada peserta yang memiliki alergi terhadap beberapa bahan makanan. Pria menyarankan untuk berkonsultasi langsung dengan pengajar (講師) tentang bahan-bahan yang bisa digunakan sebagai pengganti. Jadi wanita akan berkonsultasi dengan pengajar.",
    points: ["講師に相談する (こうしそうだんする) = berkonsultasi dengan pengajar.", "アレルギー (arerugī) = alergi.", "材料 (ざいりょう) = bahan-bahan."],
  },

  // ── Q5 (order 631) answer D — University group research presentation ──
  631: {
    questionTranslation: "Di universitas, mahasiswa pria dan wanita sedang berbicara tentang presentasi kelompok. Apa yang akan mereka lakukan?",
    optionTranslations: [
      "Memilih pemimpin kelompok",
      "Memilih topik diskusi bersama",
      "Menyimpulkan pendapat dan mempresentasikan",
      "Mempresentasikan topik penelitian masing-masing",
    ],
    rationale: "Mereka berdiskusi tentang apa yang akan dilakukan untuk presentasi kelompok. Awalnya ada usulan untuk memilih pemimpin, tapi akhirnya diputuskan bahwa setiap orang akan memperkenalkan topik penelitian masing-masing (自分の研究テーマを紹介する) kepada kelompok lain terlebih dahulu. Ini karena presentasi antar kelompok membutuhkan pengenalan topik masing-masing.",
    points: ["研究テーマ (けんきゅうテーマ) = topik penelitian.", "紹介する (しょうかいする) = memperkenalkan.", "まずは (まずは) = pertama-tama."],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 2 — ポイント理解 (orders 632–636)
  //  Point comprehension, 5 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 632) answer C — Anime film circle discussion ──
  632: {
    questionTranslation: "Di universitas, mahasiswa pria dan wanita dari klub film sedang berbicara tentang sebuah anime. Bagian mana dari anime ini yang menurut mahasiswa wanita menarik?",
    optionTranslations: [
      "Bagian yang mencerminkan fakta sejarah",
      "Bagian yang menggunakan musik sesuai tema",
      "Bagian yang alur ceritanya tak terduga",
      "Bagian yang menggambarkan perasaan karakter dengan detail",
    ],
    rationale: "Mereka membahas anime yang memenangkan penghargaan emas di Festival Film Sakura. Settingnya Jepang 300 tahun lalu. Mahasiswa pria mengatakan anime ini menelusuri fakta sejarah dengan cermat. Namun mahasiswa wanita (yang berkecimpung di musik) biasanya fokus pada musik tema, tapi kali ini yang membuatnya terkesan adalah alur cerita yang berkali-kali mengkhawatirkan ekspektasinya (何度も予想を裏切られて). Jadi bagian yang menarik menurutnya adalah alur cerita yang tak terduga.",
    points: ["展開に意外性がある (てんかいにいがいせいがある) = alur ceritanya tak terduga.", "予想を裏切られる (よそうをうらぎられる) = ekspektasi dikhianati/dilanggar.", "ハラハラドキドキ = deg-degan/khawatir."],
  },

  // ── Q2 (order 633) answer A — Airport flight delay ──
  633: {
    questionTranslation: "Di bandara, seorang pria dan petugas sedang berbicara. Apa alasan keterlambatan keberangkatan pesawat ke Tokyo?",
    optionTranslations: [
      "Karena pesawat yang akan digunakan belum tiba",
      "Karena konter check-in ramai",
      "Karena pembersihan pesawat memakan waktu lama",
      "Karena ditemukan kerusakan pada pesawat",
    ],
    rationale: "Petugas mengatakan pesawat terlambat 1 jam (berangkat jam 12:15). Alasannya: pesawat yang akan digunakan untuk penerbangan Tokyo (東京便として使う予定の飛行機) belum tiba di bandara ini karena keberangkatannya terlambat akibat salju (雪で出発が遅れました). Jadi penyebabnya adalah pesawat yang akan digunakan belum tiba.",
    points: ["使う予定の飛行機 (つかうよていのひこうき) = pesawat yang direncanakan digunakan.", "到着が遅れている (とうちゃくがおくれている) = kedatangan terlambat.", "雪で出発が遅れました (ゆきでしゅっぱつがおくれました) = keberangkatan terlambat karena salju."],
  },

  // ── Q3 (order 634) answer C — Japanese language study motivation ──
  634: {
    questionTranslation: "Di kelas bahasa Jepang, seorang pria sedang berbicara. Mengapa pria itu belajar bahasa Jepang sekarang?",
    optionTranslations: [
      "Karena ingin menjadi pengrajin wagashi",
      "Karena ingin bekerja di perusahaan Jepang",
      "Karena kemampuannya belum cukup untuk bekerja",
      "Karena merasa kesulitan dalam kehidupan sehari-hari",
    ],
    rationale: "Pria datang ke Jepang 3 tahun lalu karena tertarik pada wagashi. Pernah bercita-cita menjadi pengrajin wagashi, tapi tahun lalu bekerja di perusahaan makanan. Ia tidak merasa kesulitan dalam kehidupan sehari-hari, tapi di tempat kerja masih merasa kemampuannya kurang (職場ではまだまだ力が足りない). Jadi alasan belajar bahasa Jepang sekarang adalah karena kemampuannya belum cukup untuk bekerja.",
    points: ["仕事をするのに十分ではない (しごとをするのにじゅうぶんでない) = belum cukup untuk bekerja.", "和菓子職人 (わがししょくにん) = pengrajin kue tradisional Jepang.", "不自由を感じない (ふじゆうをおぼえない) = tidak merasa kesulitan."],
  },

  // ── Q4 (order 635) answer A — Beetle care problem ──
  635: {
    questionTranslation: "Seorang wanita dan pria sedang berbicara tentang cara memelihara serangga. Apa masalah dalam cara memelihara wanita menurut pria?",
    optionTranslations: [
      "Kandungan air tanah tidak mencukupi",
      "Pengaturan suhu tidak dilakukan dengan baik",
      "Jumlah pakan tidak tepat",
      "Kandang terlalu kecil",
    ],
    rationale: "Wanita memelihara kumbang rhinoceros (カブトムシ) bersama anaknya tapi belakangan tidak aktif. Pria yang ahli serangga bertanya tentang empat aspek: tanah, suhu, pakan, ukuran kandang. Wanita menjawab kandang cukup besar, suhu diatur dengan kipas kecil, pakan juga cukup. Tapi tanahnya kering (土が乾いてる) karena kandangnya kena AC. Jadi masalahnya adalah kandungan air tanah tidak mencukupi.",
    points: ["土の水分が不足している (つちのすいぶんがふそくしている) = kandungan air tanah tidak mencukupi.", "湿度 (しつど) = kelembaban.", "エサの取り合い (えさのとりあい) = berebut pakan."],
  },

  // ── Q5 (order 636) answer D — City event feedback ──
  636: {
    questionTranslation: "Di kantor pemerintah kota, seorang pria dan wanita sedang berbicara tentang acara internasional yang telah diadakan. Menurut mereka, apa kekurangan acara tersebut?",
    optionTranslations: [
      "Tempat acara terlalu sempit",
      "Jumlah tempat pemasangan poster terlalu sedikit",
      "Tidak mengadakan survei/kuisioner",
      "Tidak membagikan materi kepada peserta",
    ],
    rationale: "Mereka mengevaluasi acara pertukaran internasional yang sudah diadakan. Jumlah peserta memenuhi target dan tempat acara juga tidak masalah. Namun setelah acara, beberapa peserta mengeluh karena tidak menerima materi/資料 (brosur tentang program pertukaran). Padahal sudah disiapkan tapi ternyata tidak dibagikan. Jadi kekurangannya adalah tidak membagikan materi kepada peserta.",
    points: ["資料を配る (しりょうをくばる) = membagikan materi/brosur.", "アンケート (ankēto) = survei/kuisioner.", "国際交流 (こくさいこうりゅう) = pertukaran internasional."],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 統合理解 (orders 637–640)
  //  Integrated comprehension with image/group options
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 637) answer B — Hotel reservation ──
  637: {
    questionTranslation: "Telepon reservasi hotel. Hotel mana yang dipesan wanita itu?",
    optionTranslations: [
      "1 — Ryokan Hana (有温泉, jalan kaki 5 menit, ¥13.000)",
      "2 — Hotel Midori (有温泉, naik bus 10 menit, ¥9.000)",
      "3 — Ryokan Asahi (有温泉, naik bus 10 menit, ¥10.000)",
      "4 — Hotel Moriyama (無温泉, jalan kaki 5 menit, ¥8.000)",
    ],
    rationale: "Empat pilihan akomodasi ditawarkan: (1) Ryokan Hana — jalan kaki 5 menit, onsen, ¥13.000; (2) Hotel Midori — bus 10 menit, onsen, ¥9.000; (3) Ryokan Asahi — bus 10 menit, onsen, ¥10.000; (4) Hotel Moriyama — jalan kaki 5 menit, tanpa onsen, ¥8.000. Wanita mengatakan ingin onsen (温泉がある方がいい), bus 10 menit dari kampus tidak masalah, dan yang lebih murah lebih baik. Hotel Midori adalah yang termurah di antara yang memiliki onsen. Jadi ia memilih Hotel Midori (緑ホテル) seharga ¥9.000.",
    points: ["緑ホテル (みどりホテル) = Hotel Midori — hotel yang dipilih, ¥9.000.", "温泉がある方がいい (おんせんがあるほうがいい) = lebih baik kalau ada onsen.", "少しでも安い方がいい (すこしでもやすいほうがいい) = yang sedikit lebih murah lebih baik."],
  },

  // ── Q2 (order 638) answer D — Choir circle improvement ──
  638: {
    questionTranslation: "Di lingkaran paduan suara daerah, pemimpin dan anggota sedang berbicara tentang cara meningkatkan motivasi. Apa yang akan mereka lakukan terlebih dahulu?",
    optionTranslations: [
      "1 — Mengganti tempat latihan",
      "2 — Latihan bersama dengan lingkaran lain",
      "3 — Merencanakan konser",
      "4 — Mencoba lagu yang lebih sulit",
    ],
    rationale: "Beberapa anggota kurang antusias latihan karena sudah lama bergabung dan sering menyanyikan lagu yang sudah dikenal. Ada tiga usulan: (1) ganti tempat latihan ke aula besar, (2) latihan gabungan dengan lingkaran lain, (3) adakan konser atau coba lagu sulit. Tempat latihan baru baru bisa dilakukan 3 bulan lagi. Konser butuh persiapan besar. Mencoba lagu sulit bisa dimulai dari latihan berikutnya. Jadi mereka memutuskan untuk mencoba lagu yang lebih sulit terlebih dahulu.",
    points: ["難しい曲にチャレンジする (むずかしいきょくにチャレンジする) = mencoba lagu yang lebih sulit.", "緊張感がなくなってきている (きんちょうかんがなくなっている) = rasa tegang/serius sudah hilang.", "すぐ始められること (すぐはじめられること) = hal yang bisa segera dimulai."],
  },

  // ── Q3 (order 639) answer B — Volunteer group (man) ──
  639: {
    questionTranslation: "Di radio, seorang pria menjelaskan tentang kegiatan relawan di Taman Midori. Kelompok mana yang ingin diikuti oleh pria itu?",
    optionTranslations: [
      "Kelompok 1 — Perawatan taman bunga",
      "Kelompok 2 — Perawatan pohon",
      "Kelompok 3 — Kebersihan taman",
      "Kelompok 4 — Asisten kelas pengalaman alam",
    ],
    rationale: "Empat kelompok relawan dijelaskan: G1=perawatan taman bunga, G2=perawatan pohon (termasuk membuat papan nama, pengalaman yang memotong dahan), G3=kebersihan, G4=asisten kelas alam untuk anak SD. Pria tertarik pada G2 karena baru-baru ini menonton dokumenter tentang tukang kebun/植木職人 dan menarik baginya. Ia juga bisa mengingat nama-nama pohon. Jadi pria memilih Kelompok 2.",
    points: ["植木職人のドキュメンタリー (うえきしょくにんのドキュメンタリー) = dokumenter tukang kebun.", "グループ2 (perawatan pohon) = pilihan pria.", "名前を覚える (まえをおぼえる) = mengingat nama."],
  },

  // ── Q4 (order 640) answer A — Volunteer group (woman) ──
  640: {
    questionTranslation: "Di radio yang sama tentang relawan Taman Midori. Kelompok mana yang ingin diikuti oleh wanita itu?",
    optionTranslations: [
      "Kelompok 1 — Perawatan taman bunga",
      "Kelompok 2 — Perawatan pohon",
      "Kelompok 3 — Kebersihan taman",
      "Kelompok 4 — Asisten kelas pengalaman alam",
    ],
    rationale: "Wanita awalnya tertarik pada G4 (kelas alam untuk anak SD) karena suka anak-anak, tapi ia tidak terampil membuat kerajinan (工作が苦手). Ia juga tidak suka membersihkan (掃除は苦手). Kemudian ia mengatakan selalu melihat taman bunga yang indah dan ingin berkontribusi pada taman bunga itu (綺麗な花壇に関わりたい). Pria menyarankan '那就这个吧' dan wanita setuju. Jadi wanita memilih Kelompok 1.",
    points: ["グループ1 (perawatan taman bunga) = pilihan wanita.", "花壇 (かだん) = taman bunga/flower bed.", "工作が苦手 (こうさくがにがて) = tidak terampil membuat kerajinan."],
  },
};

// ─── Process each row ───
let updated = 0;
let skipped = 0;

for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) {
    console.log("SKIP order " + row.order_index + " (no override)");
    skipped++;
    continue;
  }

  const html = buildStructuredHtml(row, ov);
  
  if (APPLY) {
    await sql`
      UPDATE nihonez_questions
      SET explanation_id = ${html},
          explanation_status = 'manual_transcript',
          explanation_translated_at = NOW(),
          explanation_translation_version = 'listening-structured-v1',
          explanation_translation_provider = 'manual-reviewed'
      WHERE id = ${row.id}
    `;
    console.log("APPLIED order " + row.order_index);
  } else {
    console.log("DRY-RUN order " + row.order_index + " — would apply " + html.length + " chars");
  }
  updated++;
}

console.log("");
console.log("Updated: " + updated + ", Skipped: " + skipped);
await sql.end();

// ─── Helper: build structured HTML ───
function buildStructuredHtml(row, ov) {
  const optionLabels = ["A", "B", "C", "D"];
  const correctIdx = optionLabels.indexOf(row.correct_answer);
  
  let optionsHtml = "";
  if (row.options && Array.isArray(row.options)) {
    for (let i = 0; i < row.options.length; i++) {
      const label = optionLabels[i] || String(i + 1);
      const isCorrect = i === correctIdx;
      const optTrans = ov.optionTranslations[i] || "";
      optionsHtml += '<div class="option' + (isCorrect ? ' correct' : '') + '">';
      optionsHtml += '<span class="label">' + label + '</span> ';
      optionsHtml += '<span class="ja">' + escapeHtml(row.options[i]) + '</span>';
      if (optTrans) {
        optionsHtml += '<br><span class="id">' + escapeHtml(optTrans) + '</span>';
      }
      optionsHtml += '</div>\n';
    }
  }

  let pointsHtml = "";
  if (ov.points && ov.points.length > 0) {
    pointsHtml = '<ul class="points">\n';
    for (const p of ov.points) {
      pointsHtml += '  <li>' + escapeHtml(p) + '</li>\n';
    }
    pointsHtml += '</ul>';
  }

  return [
    '<div class="listening-structured-v1">',
    '  <h2>Terjemahan Soal</h2>',
    '  <p class="question-translation">' + escapeHtml(ov.questionTranslation) + '</p>',
    '',
    '  <h2>Pilihan Jawaban</h2>',
    optionsHtml,
    '  <h2>Pembahasan</h2>',
    '  <p class="rationale">' + escapeHtml(ov.rationale) + '</p>',
    '',
    '  <h2>Poin Penting</h2>',
    pointsHtml,
    '</div>',
  ].join("\n");
}

function escapeHtml(str) {
  if (!str) return "";
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// ─── Load env files ───
function loadEnvFiles() {
  const envFiles = [".env.local", ".env"];
  for (const f of envFiles) {
    try {
      const content = fs.readFileSync(f, "utf8");
      for (const line of content.split("\n")) {
        const m = line.match(/^([^#=]+)=(.*)/);
        if (m) {
          const key = m[1].trim();
          let val = m[2].trim();
          if (
            (val.startsWith('"') && val.endsWith('"')) ||
            (val.startsWith("'") && val.endsWith("'"))
          ) {
            val = val.slice(1, -1);
          }
          process.env[key] = val;
        }
      }
    } catch {}
  }
}
