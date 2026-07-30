import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Jul 2019 — listening-structured-v1
//  14 questions (Problems 1, 2, 5)
//  Source: YouTube transcript from MoMo Nihongo (JKwOeN1UZ2o)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-july-2019/";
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
console.log("Found " + rows.length + " questions for Jul 2019 N2");

// ─── Overrides keyed by order_index ───
const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 1 — 課題理解 (orders 793–797)
  //  Standard listening comprehension, 5 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 793) answer D — Refrigerator disposal → moving company ──
  793: {
    questionTranslation: "Seorang pria dan wanita sedang berbicara. Apa yang akan dilakukan pria setelah ini?",
    optionTranslations: [
      "Memberikan kulkas ke teman",
      "Membuang kulkas sebagai sampah besar",
      "Mengurus prosedur di kantor pemerintah",
      "Menghubungi perusahaan pindahan",
    ],
    rationale: "Pria akan pindah minggu depan dan ingin membuang kulkas. Temannya tidak ada yang mau. Wanita menjelaskan bahwa kulkas tidak bisa dibuang sebagai粗大ゴミ (sampah besar) — perlu prosedur khusus. Lalu ia menyarankan: \"Perusahaan pindahan ada yang mau mengurus prosedur dan mengambil kulkas pada hari pindahan kalau diberitahu sebelumnya.\" Pria langsung setelah: \"Kalau begitu lebih mudah, aku akan tanyakan.\" → Jawaban D (menghubungi perusahaan pindahan).",
  },

  // ── Q2 (order 794) answer C — Speech manuscript → add connecting expressions ──
  794: {
    questionTranslation: "Di sekolah bahasa Jepang, guru sedang berbicara. Bagaimana siswa akan memperbaiki naskah pidatonya setelah ini?",
    optionTranslations: [
      "Menambahkan perkenalan diri",
      "Menjelaskan kata-kata sulit",
      "Menambah kata penghubung antar kalimat",
      "Memperpendek secara keseluruhan",
    ],
    rationale: "Guru mengembalikan naskah pidato dan memuji bagian perkenalan serta penjelasan kata sulit. Namun ia menegaskan: \"文と文をつなぐ表現がほとんど使われていませんでした\" (ekspresi penghubung antar kalimat hampir tidak digunakan). Ia meminta siswa untuk menambahkan kata penghubung. → Jawaban C (menambah kata penghubung antar kalimat).",
  },

  // ── Q3 (order 795) answer D — Pants hem → fold outward + thread ──
  795: {
    questionTranslation: "Di departemen pakaian di department store, staf dan pelanggan pria sedang berbicara. Bagaimana staf akan menyelesaikan ujung celana?",
    optionTranslations: [
      "Lipat ke dalam, kancingkan",
      "Lipat ke dalam, jahit dengan benang",
      "Lipat ke luar, kancingkan",
      "Lipat ke luar, jahit dengan benang",
    ],
    rationale: "Pelanggan minta celana dipendekkan dengan 2 permintaan khusus: (1) lipat ke luar seperti pajangan di toko: \"外側に折るようにしてもらえますか\" (2) jahit dengan benang, bukan kancing: \"糸で止めてもらいたいんです...ボタンだと汚れなどのお手入れがしやすい\". Pelanggan menolak kancing karena tidak butuh. → Jawaban D (lipat ke luar, jahit dengan benang).",
  },

  // ── Q4 (order 796) answer A — Event planning → confirm president's schedule ──
  796: {
    questionTranslation: "Di kantor, pria dan wanita sedang berbicara tentang persiapan event. Pria harus melakukan apa terlebih dahulu?",
    optionTranslations: [
      "Mengonfirmasi jadwal presiden direktur",
      "Menerbitkan laporan event",
      "Memesan tempat acara",
      "Membuat daftar nama orang yang akan diundang",
    ],
    rationale: "Mereka sedang merencanakan event perusahaan. Pria berkata: \"まず社長の予定を確認して...候補日を絞らないといけない\" (Pertama-tama konfirmasi jadwal presiden direktur, lalu persempit tanggal kandidat). Karena jadwal presiden belum diketahui, langkah pertama adalah mengonfirmasi jadwalnya. → Jawaban A (mengonfirmasi jadwal presiden direktur).",
  },

  // ── Q5 (order 797) answer C — Apartment bike → move bicycle to parking ──
  797: {
    questionTranslation: "Seorang pria sedang berbicara di telepon. Apa yang harus dilakukan pria?",
    optionTranslations: [
      "Membantu mengecat",
      "Membersihkan tempat parkir sepeda",
      "Memindahkan sepeda sendiri ke tempat parkir",
      "Menitipkan kunci sepeda",
    ],
    rationale: "Tetangga meminta pria memindahkan sepedanya dari area yang akan dicat: \"自転車をアパートの前の駐車場に移動して欲しいんです...明日の朝7時から10時の間にお願いします\" (Tolong pindahkan sepeda ke parkir di depan apartemen besok pagi jam 7-10). Pria diminta memindahkan sepedanya sendiri. → Jawaban C (memindahkan sepeda sendiri ke tempat parkir).",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 2 — ポイント理解 (orders 798–802)
  //  "What is the main point?" — 5 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 798) answer D — Printer → scan documents ──
  798: {
    questionTranslation: "Di kantor, wanita dan pria sedang berbicara tentang printer. Alasan wanita memilih printer ini?",
    optionTranslations: [
      "Karena bisa mencetak foto dengan bagus",
      "Karena kapasitas tintanya besar",
      "Karena kecepatan cetaknya cepat",
      "Karena bisa mengubah dokumen kertas jadi data digital",
    ],
    rationale: "Wanita menjelaskan fitur printer yang ia pilih: \"文字を取り込む...紙の書類を電子ファイルとしてパソコンに保存したい時ってあるでしょ\" (Ada fitur menangkap teks... Kan kadang ada saatnya ingin menyimpan dokumen kertas sebagai file digital di komputer). Fitur scan dokumen adalah alasan utamanya. → Jawaban D (bisa mengubah dokumen kertas jadi data digital).",
  },

  // ── Q2 (order 799) answer C — Company → acquaintance praised product ──
  799: {
    questionTranslation: "Di kantor, wanita dan pria sedang berbicara. Apa yang paling membuat pria senang?",
    optionTranslations: [
      "Produk yang direncanakan penjualannya jadi nomor 1",
      "Atasan membiarkannya bekerja secara bebas",
      "Kenalan memuji produk yang direncanakannya",
      "Ekspektasi tinggi untuk perencanaan berikutnya",
    ],
    rationale: "Produk baru pria mencapai penjualan nomor 1, tapi ia merasa itu kebetulan. Yang paling membuatnya senang: \"この間大学時代の友人と話してたらこの商品のことをすごくいいねって言ってくれた...知ってる人からこう言ってもらえるのはどんな言葉より嬉しい\" (Teman kuliah bilang produknya bagus sekali... Dari orang yang kenal, itu lebih menyenangkan dari kata-kata apa pun). → Jawaban C (kenalan memuji produk yang direncanakannya).",
  },

  // ── Q3 (order 800) answer C — Volunteer → listen to children ──
  800: {
    questionTranslation: "Di kelas untuk anak-anak setelah sekolah, mahasiswa pria dan pengurus sedang berbicara. Pengurus menginginkan sukarelawan seperti apa?",
    optionTranslations: [
      "Orang yang pernah menjadi sukarelawan di kelas ini",
      "Orang yang pandai mengajari permainan",
      "Orang yang mau mendengarkan cerita anak-anak",
      "Orang yang pandai mengajari pelajaran",
    ],
    rationale: "Pengurus menjelaskan kelas ini untuk anak SD bermain dan mengerjakan PR. Yang dibutuhkan: \"子供の話に耳を傾けてくれる人がいいんです子供って自分の話を聞いてもらえたらそれだけで嬉しい\" (Orang yang mau mendengarkan cerita anak itu yang bagus. Anak-anak kalau ceritanya didengar saja sudah senang). Bermain/mengajar tidak perlu. → Jawaban C (mau mendengarkan cerita anak-anak).",
  },

  // ── Q4 (order 801) answer B — Store → always beside customer ──
  801: {
    questionTranslation: "Di kelas bahasa Jepang, mahasiswa asing sedang berpidato tentang pengalaman di Jepang. Perlakuan seperti apa dari pegawai toko yang tidak disukainya?",
    optionTranslations: [
      "Langsung menyapa saat masuk toko",
      "Selalu berada di sampingnya saat berbelanja",
      "Penggunaan kata-kata yang sulit",
      "Merekomendasikan barang mahal",
    ],
    rationale: "Mahasiswa asing membeli sepatu. Awalnya senang disapa, tapi: \"その後ずっと離れなかった...近くにいられると気になってゆっくり見られませんでした\" (Setelah itu [pegawai] tidak pernah pergi... Karena dekat terus, jadi tidak nyaman dan tidak bisa melihat-lihat dengan tenang). Berbeda dengan negaranya di mana pegawai hanya mendekat saat ditanya. → Jawaban B (selalu berada di sampingnya saat berbelanja).",
  },

  // ── Q5 (order 802) answer B — Library → adult events at night ──
  802: {
    questionTranslation: "Di perpustakaan, wanita dan pria sedang berbicara. Menurut pria, apa yang sebaiknya dilakukan terlebih dahulu untuk menambah pengunjung perpustakaan?",
    optionTranslations: [
      "Menambah program untuk anak-anak",
      "Mengadakan event untuk orang dewasa juga di malam hari",
      "Meningkatkan fasilitas ruang belajar",
      "Mencari cara promosi perpustakaan yang lebih baik",
    ],
    rationale: "Perpustakaan pengunjungnya berkurang. Sebelumnya program anak berhasil. Pria menyarankan: \"対象を子供以外にも広げて...大人向けのイベントなら今までもやってましたよね...ただ今まで昼間しかやってなかったでしょ今度は夜の時間にもやってみるとか\" (Perluas sasaran selain anak... Event dewasa pernah diadakan, tapi selama ini hanya siang hari. Coba malam hari juga). Fasilitas ruang belajar adalah rencana masa depan. → Jawaban B (mengadakan event untuk orang dewasa di malam hari).",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 統合理解 (orders 803–806)
  //  Long-form comprehension, 4 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 803) answer B — Gym class visit → 柔軟体操 ──
  803: {
    questionTranslation: "Di resepsionis gedung olahraga kota, seorang wanita dan staf pria sedang berbicara. Kelas mana yang ingin dikunjungi wanita?",
    optionTranslations: [
      "1",
      "2",
      "3",
      "4",
    ],
    rationale: "Wanita ingin olahraga ringan di hari kerja pagi, bisa lanjut, dan bisa berteman. Pilihan: ① ボール体操 (Selasa 9:30) ② 柔軟体操 (Rabu 10:00, ada kumpul-kumpul/交流会) ③ リズム運動 (Kamis 10:00, berkeringat banyak) ④ 筋肉トレーニング (Sabtu, tapi wanita ingin akhir pekan tetap kosong). Wanita ingin yang bisa berteman (仲良くなれる機会) → 柔軟体操 punya交流会. → Jawaban B (柔軟体操 / kelas 2).",
  },

  // ── Q2 (order 804) answer D — Festival waste → raise sign height ──
  804: {
    questionTranslation: "3 mahasiswa yang bertanggung jawab atas festival kampus sedang berbicara. Apa yang mereka putuskan untuk dilakukan demi menyelesaikan masalah?",
    optionTranslations: [
      "1",
      "2",
      "3",
      "4",
    ],
    rationale: "Masalah: sampah berserakan di festival tahun lalu. Flyer sudah dibagikan tapi tulisannya kurang terbaca. Tanda/sudah ada tapi: \"混んでたからね...行列もあちこちにできてたし...それで見えにくかったのかもしれない\" (Karena ramai dan antrian di mana-mana, mungkin jadi kurang terlihat). Solusi: \"もう少し高さがあるものにしてみようか目につきやすいように\" (Coba yang lebih tinggi agar lebih mudah terlihat). → Jawaban D (看板の高さを高くする / menaikkan tinggi papan tanda).",
  },

  // ── Q3 (order 805) answer B — Schools → 西小学校 (movie theater) ──
  805: {
    questionTranslation: "Di TV, pembawa acara sedang membahas pemanfaatan kembali gedung sekolah yang tidak terpakai. Pria akan pergi ke sekolah yang mana?",
    optionTranslations: [
      "東小学校",
      "西小学校",
      "南小学校",
      "北小学校",
    ],
    rationale: "4 sekolah: 東小学校 (山の中, penginapan, hiking, sungai), 西小学校 (event/konser/pameran, lantai 2 bioskop bergaya Showa), 南小学校 (pantai, toko roti handmade & seni), 北小学校 (pedesaan, restoran sayuran lokal). Teman pria: \"自分で映画を撮っててね見に行くことになってる\" (Teman sedang buat film, aku mau menonton). Film → bioskop → 西小学校. → Jawaban B (西小学校).",
  },

  // ── Q4 (order 806) answer A — Schools → 東小学校 (mountain lodging) ──
  806: {
    questionTranslation: "Wanita akan pergi ke sekolah yang mana?",
    optionTranslations: [
      "東小学校",
      "西小学校",
      "南小学校",
      "北小学校",
    ],
    rationale: "Wanita: \"私は一度でいいから学校に泊まってみたかったんだよね今度の夏休みに山登りのサークルのみんなで行ってみない\" (Aku ingin sekali menginap di sekolah... Ayo pergi dengan anggota klub hiking saat liburan musim panas). Menginap + gunung = 東小学校 (penginapan di pegunungan). → Jawaban A (東小学校).",
  },
};

// ─── Apply ───
let updated = 0;
for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) {
    console.log(`  SKIP order ${row.order_index} — no override`);
    continue;
  }

  const baseExplanation = row.explanation || "";
  const explanationHtml = buildExplanation(row, ov, baseExplanation);

  if (!APPLY) {
    console.log(`  [DRY] order ${row.order_index} Q${row.question_number} answer ${row.correct_answer} → would update`);
    continue;
  }

  await sql`
    UPDATE nihonez_questions
    SET
      explanation_id = ${explanationHtml},
      explanation_status = 'manual_transcript',
      explanation_translated_at = NOW(),
      explanation_translation_version = 'listening-structured-v1',
      explanation_translation_provider = 'manual-reviewed'
    WHERE id = ${row.id}
  `;
  updated++;
  console.log(`  ✅ order ${row.order_index} Q${row.question_number} answer ${row.correct_answer}`);
}

console.log(`\n${APPLY ? "Applied" : "Would apply"} ${updated} overrides for Jul 2019 N2`);
await sql.end();

// ──────────────────────────────────────────────────────────
function buildExplanation(row, ov, baseExplanation) {
  const opts = typeof row.options === "string" ? JSON.parse(row.options) : row.options;
  const answerIdx = "ABCD".indexOf(row.correct_answer);

  let html = `<div class="listening-structured-v1">\n`;

  // Question
  html += `  <h2>📝 Soal</h2>\n`;
  html += `  <p class="question-text">${ov.questionTranslation}</p>\n\n`;

  // Options
  html += `  <h2>📋 Opsi Jawaban</h2>\n`;
  html += `  <ol class="options">\n`;
  for (let i = 0; i < opts.length; i++) {
    const letter = "ABCD"[i];
    const isCorrect = i === answerIdx;
    const marker = isCorrect ? " ✅" : "";
    html += `    <li value="${i + 1}"><strong>${letter}.</strong> ${opts[i]}${marker}<br><em>${ov.optionTranslations[i]}</em></li>\n`;
  }
  html += `  </ol>\n\n`;

  // Rationale
  html += `  <h2>💡 Pembahasan</h2>\n`;
  html += `  <p>${ov.rationale}</p>\n`;

  // Raw transcript (if available)
  if (baseExplanation && baseExplanation.trim()) {
    html += `\n  <h2>🎧 Transkrip Jawaban</h2>\n`;
    html += `  <div class="transcript">${baseExplanation.trim()}</div>\n`;
  }

  html += `</div>`;
  return html;
}

// ──────────────────────────────────────────────────────────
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
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        if (!process.env[key]) process.env[key] = val;
      }
    } catch {}
  }
}
