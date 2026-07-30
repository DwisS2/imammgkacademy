import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Jul 2022 — listening-structured-v1
//  14 questions (Problems 1, 2, 5)
//  Source: YouTube transcript (U1oZgHdJCa0)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-july-2022/";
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
console.log("Found " + rows.length + " questions for Jul 2022 N2");

const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 1 — 課題理解 (orders 1291–1295)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1291) answer D — Japanese class → research town history ──
  1291: {
    questionTranslation: "Di kelas bahasa Jepang, guru sedang berbicara kepada siswa. Apa yang akan dilakukan siswa di kelas hari ini?",
    optionTranslations: [
      "Menentukan tema",
      "Mewawancarai orang di distrik perbelanjaan",
      "Berdiskusi di kelas",
      "Meneliti tentang kota",
    ],
    rationale: "Guru menjelaskan: laporan akhir semester bertema \"kota kita\". Kelas berikutnya: wawancara penduduk lama tentang perubahan kota. Kelas ini: \"今回の授業は町の歴史などを各自図書館に行って詳しく調べてみましょう\" (Kelas ini: silakan pergi ke perpustakaan masing-masing dan teliti sejarah kota secara detail). Jawaban D (meneliti tentang kota).",
  },

  // ── Q2 (order 1292) answer A — Company → focus on survey results ──
  1292: {
    questionTranslation: "Di kantor, wanita dan pria sedang berbicara. Apa yang harus dilakukan pria terlebih dahulu?",
    optionTranslations: [
      "Menyimpulkan hasil survei sebelumnya",
      "Menangani pendaftaran briefing berikutnya",
      "Menerbitkan materi sesi berikutnya",
      "Mengirim email terima kasih ke peserta sebelumnya",
    ],
    rationale: "Wanita sudah menyelesaikan rekap survei, besok lapor di rapat. Pria sibuk dengan pendaftaran briefing dan pengiriman materi. Wanita: \"対応の方は私がやるから資料の発送の方はまだ時間があるから今日じゃなくても大丈夫でしょ。とりあえず結果の方に集中してくれるかな\" (Saya urus pendaftarannya, materi belum mendesak, fokus ke hasil survei dulu). Email terima kasih sudah dikirim. Jawaban A (menyimpulkan hasil survei).",
  },

  // ── Q3 (order 1293) answer C — Poster → add comparison diagram ──
  1293: {
    questionTranslation: "Di kantor, wanita dan kepala bagian sedang berbicara tentang poster produk. Apa yang akan diperbaiki wanita?",
    optionTranslations: [
      "Mengubah warna tulisan nama produk",
      "Membuat angka ketebalan lebih besar",
      "Menambahkan diagram perbandingan dengan produk sebelumnya",
      "Menambahkan poin perubahan performa",
    ],
    rationale: "Kepala: nama produk kurang menonjol tapi kesan seragam sudah baik. Keunggulan: paling tipis → harus lebih ditonjolkan. Angka ketebalan sudah besar tapi sulit dipahami sendiri. \"今までのものと図で比較するとかそういう感じの方がいいんじゃないかな\" (Lebih baik dibandingkan dengan produk lama dalam bentuk diagram). Perubahan performa sudah dirangkum dengan baik. Yang diperbaiki: tambah diagram perbandingan. Jawaban C.",
  },

  // ── Q4 (order 1294) answer B — University → read activity documents ──
  1294: {
    questionTranslation: "Di universitas, mahasiswi dan mahasiswa sedang berbicara. Apa yang akan dilakukan mahasiswi terlebih dahulu?",
    optionTranslations: [
      "Membuat karya seni tentang masalah lingkungan",
      "Membaca dokumen yang merangkum kegiatan",
      "Mengikuti event masalah lingkungan",
      "Berkonsultasi dengan orang lain",
    ],
    rationale: "Mahasiswi: tema skripsi = seni tentang masalah lingkungan. Sudah riset beberapa perusahaan. Mendengar presentasi senior, ada pertanyaan. Senior: \"発表の後で時間が取れると思うからその時に\" (Setelah presentasi ada waktu). Mahasiswi: \"じゃあ私は自分の卒論のために活動をまとめた文献を読んでおきます\" (Saya baca dokumen kegiatan untuk skripsi saya). Jawaban B (membaca dokumen kegiatan).",
  },

  // ── Q5 (order 1295) answer C — Food distribution → arrange food on desk ──
  1295: {
    questionTranslation: "Di universitas, mahasiswa dan staf sedang berbicara tentang pembagian makanan. Apa yang akan dilakukan mahasiswa?",
    optionTranslations: [
      "Memasukkan makanan ke dalam kantong",
      "Meletakkan kardus di bawah meja",
      "Menyusun makanan di atas meja",
      "Memeriksa jumlah makanan yang diambil mahasiswa",
    ],
    rationale: "Staf menjelaskan acara pembagian makanan. Mahasiswa diminta menyusun makanan di atas meja agar terlihat oleh yang mengambil. \"食品を机の上にならべる\" (Susun makanan di atas meja). Jawaban C.",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 2 — ポイント理解 (orders 1296–1301)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1296) answer A — Job interview → bright expression ──
  1296: {
    questionTranslation: "Di kelas pelatihan kerja, instruktur berbicara tentang wawancara kerja. Nasihat apa yang diberikan?",
    optionTranslations: [
      "Jaga ekspresi cerah selama wawancara",
      "Buat catatan sebelum wawancara",
      "Memberi salam di awal wawancara",
      "Berlatih dengan teman orang Jepang",
    ],
    rationale: "Instruktur memberikan tips wawancara kerja. \"面接中は明るい顔をするようにする\" (Selama wawancara usahakan ekspresi wajah yang cerah). Jawaban A.",
  },

  // ── Q2 (order 1297) answer D — Singer → won music contest ──
  1297: {
    questionTranslation: "Di acara wawancara, wanita berbicara tentang bagaimana dia menjadi penyanyi profesional. Apa yang membuatnya menjadi penyanyi profesional?",
    optionTranslations: [
      "Direkomendasikan guru sekolah musik",
      "Didekati orang musik di depan stasiun",
      "Mengirim rekaman ke kantor musik",
      "Menang kontes musik",
    ],
    rationale: "Wanita mulai bernyanyi di restoran orang tua. \"コンテストに出たら...\" (Ikut kontes musik...). Menang kontes → mendapat tawaran tampil di berbagai tempat → menjadi profesional. \"音楽のコンテストでゆうしょうした\" (Menang kontes musik). Jawaban D.",
  },

  // ── Q3 (order 1298) answer C — Company → didn't report to boss ──
  1298: {
    questionTranslation: "Di kantor, kepala bagian dan pria sedang berbicara. Apa yang dikatakan kepala bagian sebagai kekurangan pria?",
    optionTranslations: [
      "Pesanan terlambat",
      "Salah memesan jumlah ke pabrik",
      "Tidak melapor ke atasan saat masalah terjadi",
      "Berkonsultasi dengan manajer cabang Kyoto",
    ],
    rationale: "Pria salah hitung jumlah pesanan, sudah menghubungi cabang Kyoto untuk memperbaiki. Kepala: \"ミスは誰にでもあるけど私聞いてなかったから...岡田様と話が合わなくて上司に一言も報告がなかったのはどうかな\" (Kesalahan bisa terjadi, tapi saya tidak dengar apa-apa... tidak ada laporan sama sekali ke atasan). Yang dikritik = tidak melapor ke atasan. Jawaban C.",
  },

  // ── Q4 (order 1299) answer B — Doctor → eat at regular times ──
  1299: {
    questionTranslation: "Di TV, dokter sedang berbicara. Menurut dokter, apa yang penting tentang makan di musim panas?",
    optionTranslations: [
      "Makan saat lapar",
      "Makan 3 kali pada waktu yang ditentukan",
      "Makan makanan yang mudah dan dingin",
      "Makan makanan yang mudah ditelan",
    ],
    rationale: "Dokter: \"お腹がすいたら食べようでは体が食事を受け付けるリズムがつかめないので決まった時間に朝昼晩毎日食べること\" (Kalau makan hanya saat lapar, tubuh tidak punya ritme menerima makanan. Yang penting: makan pagi-siang-malam pada waktu tetap setiap hari). Juga: makanan ringan-dingin terus bisa melemahkan pencernaan. Jawaban B (makan 3 kali waktu tetap).",
  },

  // ── Q5 (order 1300) answer A — Lost item → pick up at Sakura station ──
  1300: {
    questionTranslation: "Di telepon, petugas stasiun dan wanita sedang berbicara. Apa yang akan dilakukan wanita untuk mengambil barang hilang?",
    optionTranslations: [
      "Pergi mengambil ke stasiun Sakura",
      "Menelepon stasiun Morikawa",
      "Bertanya ke kantor polisi",
      "Mengurus pengiriman di stasiun Nishiyama",
    ],
    rationale: "Kartu commuter hilang di stasiun Morikawa, dikirim ke stasiun Sakura. Petugas: besok akan dikirim ke kantor polisi. Wanita: bisa dikirim? Petugas: biaya 1000 yen, butuh 2 hari. Wanita: \"2日もかかるのは困るのでなんとか今日中にそちらに伺います\" (2 hari terlalu lama, saya usahakan datang hari ini). \"承知いたしました\" (Baik). Jawaban A (pergi ambil ke stasiun Sakura hari ini).",
  },

  // ── Q6 (order 1301) answer C — Disaster prevention → try using goods ──
  1301: {
    questionTranslation: "Di kelas pencegahan bencana, instruktur sedang berbicara. Menurut instruktur, apa yang penting tentang persiapan bencana?",
    optionTranslations: [
      "Memiliki minat pada barang bencana",
      "Membeli perlengkapan bencana",
      "Mencoba menggunakan perlengkapan bencana",
      "Secara berkala meninjau perlengkapan bencana",
    ],
    rationale: "Instruktur di kelas pencegahan bencana menjelaskan: memiliki perlengkapan saja tidak cukup, yang penting adalah \"ぼうさいグッズを使ってみること\" (mencoba menggunakan perlengkapan bencana) agar tahu cara pakainya saat benar-benar dibutuhkan. Jawaban C.",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 統合理解 (orders 1302–1304)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1302) answer B — School play → sew decoration over stain ──
  1302: {
    questionTranslation: "Di sekolah, siswa pria dan wanita sedang berbicara tentang kostum drama. Apa yang mereka putuskan untuk dilakukan?",
    optionTranslations: [
      "1",
      "2",
      "3",
      "4",
    ],
    rationale: "Kostum gaun putih pemeran utama terkena cat. Solusi: (1) cuci dengan deterjen → bisa rusak kain, (2) jahitkan hiasan/flower besar untuk menutup noda, (3) ganti gaun biru tahun lalu → ada dialog tentang warna putih, (4) pinjam gaun ibunya teman → khawatir kotor. Akhirnya: \"やっぱりペンキが見えないように何か縫い付けるのがいいんじゃないですか\" (Jahit sesuatu untuk menutup cat). \"わかりましたそうします\" (Baik, lakukan itu). Jawaban B (jahit hiasan untuk menutup noda).",
  },

  // ── Q2 (order 1303) answer B — Travel morning → writer's house by bicycle ──
  1303: {
    questionTranslation: "Dalam perjalanan kelompok, pria dan wanita sedang berbicara. Kursus mana yang akan mereka ikuti besok pagi?",
    optionTranslations: [
      "Kursus 1",
      "Kursus 2",
      "Kursus 3",
      "Kursus 4",
    ],
    rationale: "4 kursus: 1=taman alam/jalan kaki danau, 2=rumah penulis/sepeda, 3=kuil/shrine/bus, 4=pabrik kuas/pengalaman. Mau aktivitas luar: \"明日は天気が良さそうだから外を歩いたり自転車に乗ったりするのにしよう\" (Besok cuaca bagus, ayo aktivitas luar). Danau: \"2時間近く歩くって書いてあったよちょっと自信ないな\" (Jalan 2 jam, kurang percaya diri). Rumah penulis: \"作家の家とかを回る方ならいいけど\" (Kalau keliling rumah penulis oke). \"じゃあ午前中はそれにして\" (Pagi = kursus 2). Jawaban B (kursus 2 = rumah penulis naik sepeda).",
  },

  // ── Q3 (order 1304) answer D — Travel afternoon → brush factory ──
  1304: {
    questionTranslation: "Dalam perjalanan kelompok, pria dan wanita sedang berbicara. Kursus mana yang akan mereka ikuti besok sore?",
    optionTranslations: [
      "Kursus 1",
      "Kursus 2",
      "Kursus 3",
      "Kursus 4",
    ],
    rationale: "Sore: awalnya mau ke kuil/shrine. Tapi wanita: \"今読んでる歴史小説主人公が書道の名人っていう設定で筆とかの道具の話もよく出てくるんだからすごく興味があって\" (Sedang baca novel sejarah, tokohnya ahli kaligrafi, sering bicara tentang kuas, sangat tertarik). \"午後はそれがいいなじゃあそうよう\" (Sore pilih itu). Kursus 4 = pabrik kuas. Jawaban D (kursus 4 = pengalaman membuat kuas).",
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

console.log(`\n${APPLY ? "Applied" : "Would apply"} ${updated} overrides for Jul 2022 N2`);
await sql.end();

function buildExplanation(row, ov, baseExplanation) {
  const opts = typeof row.options === "string" ? JSON.parse(row.options) : row.options;
  const answerIdx = "ABCD".indexOf(row.correct_answer);

  let html = `<div class="listening-structured-v1">\n`;
  html += `  <h2>📝 Soal</h2>\n`;
  html += `  <p class="question-text">${ov.questionTranslation}</p>\n\n`;
  html += `  <h2>📋 Opsi Jawaban</h2>\n`;
  html += `  <ol class="options">\n`;
  for (let i = 0; i < opts.length; i++) {
    const letter = "ABCD"[i];
    const isCorrect = i === answerIdx;
    const marker = isCorrect ? " ✅" : "";
    html += `    <li value="${i + 1}"><strong>${letter}.</strong> ${opts[i]}${marker}<br><em>${ov.optionTranslations[i]}</em></li>\n`;
  }
  html += `  </ol>\n\n`;
  html += `  <h2>💡 Pembahasan</h2>\n`;
  html += `  <p>${ov.rationale}</p>\n`;
  if (baseExplanation && baseExplanation.trim()) {
    html += `\n  <h2>🎧 Transkrip Jawaban</h2>\n`;
    html += `  <div class="transcript">${baseExplanation.trim()}</div>\n`;
  }
  html += `</div>`;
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
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        if (!process.env[key]) process.env[key] = val;
      }
    } catch {}
  }
}
