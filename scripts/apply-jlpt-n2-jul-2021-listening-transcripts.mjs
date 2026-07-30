import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Jul 2021 — listening-structured-v1
//  14 questions (Problems 1, 2, 5)
//  Source: YouTube transcript from 日本語 Luyện Nghe (_9EfBlVt9vQ)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-july-2021/";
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
console.log("Found " + rows.length + " questions for Jul 2021 N2");

const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 1 — 課題理解 (orders 1135–1139)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1135) answer D — Dance club → distribute flyers ──
  1135: {
    questionTranslation: "Di universitas, mahasiswa pria dan mahasiswi klub dansa sedang berbicara. Apa yang akan dilakukan mahasiswa pria hari ini?",
    optionTranslations: [
      "Memasang poster di papan pengumuman",
      "Mendapat izin untuk memasang poster",
      "Membuat selebaran",
      "Membagikan selebaran",
    ],
    rationale: "Mahasiswa pria akan ke kantor mahasiswa untuk mendapat izin pemasangan poster. Dia sudah membuat selebaran dan berencana membagikannya hari ini di kampus. \"チラシも作ってあるんだけど、それを今日大学の中で配る予定なんだ。その時何人か必要だから手伝ってくれる?\" (Selebaran sudah dibuat, hari ini akan dibagikan di kampus. Butuh beberapa orang, mau bantu?). Jawaban D (membagikan selebaran).",
  },

  // ── Q2 (order 1136) answer D — Train ticket → non-smoking free seat (image 4) ──
  1136: {
    questionTranslation: "Di loket stasiun, seorang wanita sedang membeli tiket kereta. Tiket mana yang dibeli wanita?",
    optionTranslations: [
      "1",
      "2",
      "3",
      "4",
    ],
    rationale: "Wanita ingin ke 西川 dan harus tiba sebelum jam 3:30 sore. Shinkansen harus transfer di 北山, tapi wanita khawatir salah transfer. Pilih limited express tanpa transfer. Tapi gerbong smoking penuh, jadi pilih non-smoking free seat. \"13時40分の特急ですね...自由席\" (Limited express jam 13:40, free seat). Jawaban D (gambar 4: tiket ekspres bebas non-smoking).",
  },

  // ── Q3 (order 1137) answer B — Company → talk to Tanaka first ──
  1137: {
    questionTranslation: "Di kantor, pria dan wanita sedang berbicara. Apa yang akan dilakukan wanita setelah ini terlebih dahulu?",
    optionTranslations: [
      "Membeli panci",
      "Bicara dengan Tanaka",
      "Mengumpulkan uang",
      "Membeli bunga",
    ],
    rationale: "Mereka ingin memberikan hadiah untuk Tanaka yang akan pensiun. Pria menyarankan bertanya langsung ke Tanaka. Wanita ingat Tanaka pernah bilang ingin panci. Pria: \"もう買っちゃったってこともあるからそれとなく本人に探ってみてよ\" (Mungkin sudah dibeli, coba tanyakan secara tidak langsung). Wanita: \"今日のランチの時にでも\" (Saat makan siang nanti). Setelah itu baru kumpulkan uang dan beli bunga. Jawaban B (bicara dengan Tanaka).",
  },

  // ── Q4 (order 1138) answer C — Tea → headache = rainbow ──
  1138: {
    questionTranslation: "Seorang wanita sedang memperkenalkan produk baru. Orang yang sakit kepala akan memilih produk yang mana?",
    optionTranslations: [
      "つき (Tsuki/Bulan)",
      "ほし (Hoshi/Bintang)",
      "にじ (Niji/Pelangi)",
      "そら (Sora/Langit)",
    ],
    rationale: "Teh Tiongkok 4 jenis: 月 (menghangatkan tubuh), 星 (mata lelah karena komputer), 虹 (sakit kepala), 空 (sulit tidur). \"虹のお茶は頭痛でお悩みの方に最適です\" (Teh pelangi paling cocok untuk yang menderita sakit kepala). Jawaban C (にじ/Pelangi).",
  },

  // ── Q5 (order 1139) answer C — University → fill reissuance form ──
  1139: {
    questionTranslation: "Di kantor universitas, mahasiswa dan staf sedang berbicara. Apa yang harus dilakukan mahasiswa terlebih dahulu?",
    optionTranslations: [
      "Membayar biaya administrasi",
      "Membawa foto",
      "Mengisi formulir permohonan penerbitan ulang",
      "Mengubah informasi kontak",
    ],
    rationale: "Kartu mahasiswa hilang. Staf: \"先に写真いただきます。それからこちらの再発行の申し込み書を書いてもらえますか?\" (Ambil foto dulu, lalu isi formulir penerbitan ulang). Staf juga bilang: \"手数料はここではなく会計化で払ってもらいます\" (Biaya dibayar di bagian keuangan). Alamat tidak berubah. Urutan: foto → isi formulir → bayar. Jawaban C (mengisi formulir permohonan penerbitan ulang).",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 2 — ポイント理解 (orders 1140–1145)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1140) answer D — Post office → day after tomorrow night ──
  1140: {
    questionTranslation: "Di kantor pos, seorang wanita akan mengirim paket. Kapan paket akan tiba?",
    optionTranslations: [
      "Besok pagi",
      "Besok malam",
      "Lusa pagi",
      "Lusa malam",
    ],
    rationale: "Wanita ingin mengirim makanan, besok sudah tidak bisa. Staf: \"明日は無理ですね\" (Besok tidak bisa). Wanita awalnya pilih pagi, lalu berubah: \"やっぱり夜8時以降で\" (Malam setelah jam 8). Jadi: lusa malam setelah jam 8. Jawaban D (lusa malam).",
  },

  // ── Q2 (order 1141) answer C — Soccer → players followed coach instructions ──
  1141: {
    questionTranslation: "Di TV, komentator dan pria sedang membahas pertandingan sepak bola. Menurut pria, apa alasan kemenangan Tim Green?",
    optionTranslations: [
      "Karena banyak pemain yang unggul secara teknis",
      "Karena stamina pemain lebih unggul",
      "Karena pemain mengikuti instruksi pelatih dengan baik",
      "Karena penilaian pelatih tepat",
    ],
    rationale: "Komentator menjelaskan Tim Blue punya pemain teknis bagus tapi kalah. \"選手1人1人の体力の差が出ましたね\" (Perbedaan stamina antar pemain terlihat). Tim Green mempertahankan aktivitas sampai akhir meskipun cuaca lembab. Pelatih Tim Green aktif memberi instruksi dari bangku cadangan. Jawaban C (pemain mengikuti instruksi pelatih dengan baik).",
  },

  // ── Q3 (order 1142) answer C — Japanese class → practical Japanese ──
  1142: {
    questionTranslation: "Wanita dan pria sedang berbicara tentang kelas bahasa Jepang di daerah. Sisi baik apa yang disukai pria tentang kelas ini?",
    optionTranslations: [
      "Bisa bebas memilih hari yang disukai",
      "Ada guru yang pandai menjelaskan tata bahasa",
      "Bisa belajar bahasa Jepang yang praktis",
      "Semua peserta akrab satu sama lain",
    ],
    rationale: "Pria terkejut kelas ini bukan belajar grammar dari guru, tapi menggunakan bahasa Jepang melalui perencanaan event. \"イベントの計画や準備を通して日本語を使ってみるっていう教室なんだ...だから実際に使う表現が覚えられるんだ\" (Kelas menggunakan bahasa Jepang lewat perencanaan event... jadi bisa mengingat ekspresi yang benar-benar dipakai). Jawaban C (bisa belajar bahasa Jepang yang praktis).",
  },

  // ── Q4 (order 1143) answer A — Job → workplace far from home ──
  1143: {
    questionTranslation: "Wanita melihat selebaran lowongan kerja supermarket dan menelepon. Mengapa wanita memutuskan tidak melamar?",
    optionTranslations: [
      "Karena tempat kerja jauh dari rumah",
      "Karena isi pekerjaan berbeda dari harapan",
      "Karena tidak punya SIM",
      "Karena hari kerja tidak sesuai harapan",
    ],
    rationale: "Toko桜 sudah penuh. Ditawari toko南, tapi wanita bilang: \"桜店はうちから近いのでお電話したんですが、南店だとちょっと遠い\" (Toko桜 dekat rumah, makanya menelepon, tapi toko南 agak jauh). Juga weekend only. Akhirnya: \"今回はやめておきます\" (Kali ini tidak jadi). Alasan utama: jarak. Jawaban A (tempat kerja jauh dari rumah).",
  },

  // ── Q5 (order 1144) answer A — Weather → sunny morning, cloudy afternoon ──
  1144: {
    questionTranslation: "Di TV, pembawa acara cuaca sedang berbicara. Cuaca Tokyo besok seperti apa?",
    optionTranslations: [
      "Pagi cerah, sore mulai mendung",
      "Pagi cerah, sore mulai hujan",
      "Pagi mendung, sore mulai hujan",
      "Dari pagi hujan, sore hujan lebat",
    ],
    rationale: "Cuaca Tokyo: \"今日木曜日の東京は雲1つない爽やかなお天気...明日の午前中までとなりそうです\" (Hari ini cerah, besok pagi masih cerah). Tapi: \"東京は明日の午後から曇りとなり\" (Besok sore mulai mendung). Lusa pagi hujan, sore hujan lebat. Jawaban A (pagi cerah, sore mulai mendung).",
  },

  // ── Q6 (order 1145) answer D — Fire → curtain in living room caught fire ──
  1145: {
    questionTranslation: "Di lokasi kebakaran, pembawa acara sedang berbicara. Apa penyebab kebakaran?",
    optionTranslations: [
      "Api kompor menyala di lantai 2",
      "Api kompor menyala di dapur",
      "Api dari kompor merambat ke tirai di dapur",
      "Api dari kompor merambat ke tirai di ruang tamu",
    ],
    rationale: "Reporter menjelaskan: \"1階の今と台所が1番ひどく燃えています。今に置いてあったストーブにカーテンが触れ、火がつき燃えたものと思われます\" (Lantai 1 yang paling parah terbakar. Tungku yang diletakkan di ruang tamu menyentuh tirai, api menyala). 居間 = ruang tamu. Jawaban D (api dari kompor merambat ke tirai di ruang tamu).",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 統合理解 (orders 1146–1148)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1146) answer A — Wagashi store → post promotional poster ──
  1146: {
    questionTranslation: "Di toko kue Jepang, manajer dan karyawan sedang berbicara. Apa yang akan dilakukan agar produk baru lebih laku?",
    optionTranslations: [
      "1",
      "2",
      "3",
      "4",
    ],
    rationale: "Karyawan menyarankan: ① pasang poster promosi \"年末のお土産にどうぞ\", ② ganti kemasan desain lucu, ③ sebar selebaran ke rumah tetangga, ④ pindahkan ke tempat lebih menonjol. Manajer: kemasan butuh biaya, selebaran repot di musim sibuk, tempat sekarang sudah yang terbaik. \"お金と手間をかけずにできることをやりましょう\" (Lakukan yang bisa tanpa biaya dan tenaga). Pilih pasang poster. Jawaban A (gambar 1: pasang poster promosi di toko).",
  },

  // ── Q2 (order 1147) answer B — Event → weather observation at 南大学 ──
  1147: {
    questionTranslation: "Wanita akan pergi ke acara mana bersama keponakan SD-nya?",
    optionTranslations: [
      "子ども未来館 (Museum Anak Masa Depan)",
      "南大学 (Universitas Minami)",
      "ちゅうおう図書館 (Perpustakaan Pusat)",
      "自然科学館 (Museum Sains Alam)",
    ],
    rationale: "Wanita: \"夏休みに小学生のおいが遊びに来るから今言ってた天気予報のプログラム一緒に参加するんだ\" (Keponakan SD datang saat liburan, jadi ikut program pengamatan cuaca). Program cuaca = 南大学. Robot di 子供未来館 jadwalnya tidak cocok. Jawaban B (南大学).",
  },

  // ── Q3 (order 1148) answer C — Event → star seminar at ちゅうおう図書館 ──
  1148: {
    questionTranslation: "Pria dan wanita akan pergi bersama ke acara mana?",
    optionTranslations: [
      "子ども未来館 (Museum Anak Masa Depan)",
      "南大学 (Universitas Minami)",
      "ちゅうおう図書館 (Perpustakaan Pusat)",
      "自然科学館 (Museum Sains Alam)",
    ],
    rationale: "Wanita tertarik tema observasi bintang: \"昔の人が夜空を見て何を考えてたのかっていうのに興味ある\" (Tertarik apa yang dipikirkan orang dulu saat melihat langit malam). Mereka memutuskan: \"じゃあそれにしよう\" (Kalau begitu pilih itu). Observasi bintang = ちゅうおう図書館. Jawaban C (ちゅうおう図書館).",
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

console.log(`\n${APPLY ? "Applied" : "Would apply"} ${updated} overrides for Jul 2021 N2`);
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
