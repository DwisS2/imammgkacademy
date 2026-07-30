import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Dec 2023 — listening-structured-v1
//  14 questions (Problems 1, 2, 5)
//  Source: YouTube transcript (6HYxkbEdGYM)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-december-2023/";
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
console.log("Found " + rows.length + " questions for Dec 2023 N2");

const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 1 — 課題理解 (orders 1534–1538)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1534) answer C — Presentation → speak slowly ──
  1534: {
    questionTranslation: "Di universitas, mahasiswi dan mahasiswa pria sedang berbicara setelah latihan presentasi. Apa yang harus dilakukan mahasiswi sekarang?",
    optionTranslations: [
      "Mengatur isi materi",
      "Menambah isi ke naskah",
      "Berlatih berbicara pelan-pelan",
      "Menghafal naskah",
    ],
    rationale: "Mahasiswi selesai latihan presentasi untuk seminar gabungan antar-universitas. Seniornya menyarankan: \"速度を少し落として話す練習をしといて\" (Berlatih bicara lebih pelan). \"現稿を読むのに一生懸命になっちゃって早くなりがちだったから聞いている人の理解が追いつかなくなっちゃうよ\" (Terlalu fokus baca naskah jadi cepat, pendengar tidak bisa mengikuti). Jawaban C (berlatih berbicara pelan-pelan).",
  },

  // ── Q2 (order 1535) answer B — Shinkansen seats → boss alone ──
  1535: {
    questionTranslation: "Di kantor, pria dan wanita sedang berbicara. Bagaimana wanita akan memesan kursi Shinkansen?",
    optionTranslations: [
      "A, I, U",
      "A, I, E",
      "A, U, E",
      "I, U, E",
    ],
    rationale: "3 orang (wanita, teman, dan bos). Bos minta kursi dekat jendela. Kursi A (dekat jendela) belum ada orang. 3 kursi bersebelahan tidak tersedia. Wanita: \"私たちの席は部長も私たちがずっと横にいるより1人の方がリラックスできるでしょうから、私たちは今開いている残りの2席でいいよね\" (Bos lebih rileks sendirian, kita berdua di 2 kursi yang tersisa). Jadi bos = A (sendiri, jendela), wanita & teman = I + E (bersebelahan). Jawaban B (A, I, E).",
  },

  // ── Q3 (order 1536) answer B — Japanese class → which country to research ──
  1536: {
    questionTranslation: "Di kelas bahasa Jepang, guru sedang berbicara dengan siswa asing. Apa yang harus diputuskan siswa di akhir kelas hari ini?",
    optionTranslations: [
      "Tema presentasi",
      "Negara yang akan dipresentasikan",
      "Posisi/jabatan dalam kelompok",
      "Pembagian tugas pengumpulan bahan",
    ],
    rationale: "Guru: \"前回の授業でグループのリーダーや記録係など役割を分担しました\" (Kemarin sudah bagi peran: ketua kelompok, sekretaris). Hari ini: \"どの国について調べるかグループで話し合って\" (Diskusikan negara mana yang akan diteliti). Jawaban B (negara yang akan dipresentasikan).",
  },

  // ── Q4 (order 1537) answer D — Music → submit application documents ──
  1537: {
    questionTranslation: "Di universitas, mahasiswa pria dan wanita sedang berbicara. Apa yang akan dilakukan mahasiswi sekarang?",
    optionTranslations: [
      "Membuat video penampilan",
      "Mengirimkan video penampilan",
      "Membuat dokumen lamaran",
      "Mengirimkan dokumen lamaran",
    ],
    rationale: "Mahasiswi mau ikut audisi. \"書類はもう出来上がってますから\" (Dokumen sudah selesai dibuat). Yang perlu dilakukan sekarang adalah mengirimkan dokumen yang sudah jadi. Jawaban D (mengirimkan dokumen lamaran).",
  },

  // ── Q5 (order 1538) answer A — Plant → move location ──
  1538: {
    questionTranslation: "Di kantor, wanita dan pria sedang berbicara tentang tanaman. Apa yang akan dilakukan wanita?",
    optionTranslations: [
      "Mengubah tempat meletakkan",
      "Memberi air yang cukup",
      "Memotong cabang yang lemah",
      "Menanam di pot lain",
    ],
    rationale: "Tanaman wanita layu. Pria: \"ここは日が当たらないから\" (Di sini tidak kena sinar matahari). Disarankan pindahkan ke tempat yang terkena cahaya. Jawaban A (mengubah tempat meletakkan).",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 2 — ポイント理解 (orders 1539–1544)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1539) answer C — TV → good at progressing show as viewer ──
  1539: {
    questionTranslation: "Di TV, wanita baru mulai menjadi komentator. Menurut penonton, titik kuat wanita apa?",
    optionTranslations: [
      "Memberi kesan yang mudah didekati",
      "Memiliki suara yang mudah didengar",
      "Pandai membawa acara dari sudut pandang penonton",
      "Pandai menggali cerita narasumber dalam wawancara",
    ],
    rationale: "Wanita mulai komentar TV. Penonton: \"視聴者として番組を進めるのが上手\" (Pandai membawa acara dari perspektif penonton). Jawaban C.",
  },

  // ── Q2 (order 1540) answer A — Event → no parking at venue ──
  1540: {
    questionTranslation: "Di rapat, staf sedang membahas rencana acara. Poin apa yang menjadi masalah?",
    optionTranslations: [
      "Tempat acara tidak memiliki tempat parkir",
      "Biaya melebihi anggaran",
      "Sasaran peserta belum difokuskan",
      "Tindakan keamanan tidak cukup",
    ],
    rationale: "Masalah yang disebutkan: \"会場に駐車場がない\" (Tempat acara tidak ada tempat parkir). Jawaban A.",
  },

  // ── Q3 (order 1541) answer C — Shirt → use as knitting material ──
  1541: {
    questionTranslation: "Di radio, wanita sedang berbicara tentang daur ulang baju. Apa yang dilakukan wanita dengan kemeja yang sudah tidak dipakai?",
    optionTranslations: [
      "Memberikan ke kenalan",
      "Mengubah menjadi baju yang berbeda",
      "Digunakan sebagai bahan rajutan",
      "Dijual ke toko daur ulang",
    ],
    rationale: "Wanita: \"私は紐に細く切ってクッションのカバーや花瓶の下に敷くものを編むに使っています\" (Saya potong jadi strip dan merajut penutup bantal/alas vas). Jawaban C (digunakan sebagai bahan rajutan).",
  },

  // ── Q4 (order 1542) answer D — Drawing → erase and redo ──
  1542: {
    questionTranslation: "Di kantor saat istirahat, pria dan wanita sedang berbicara. Titik mana yang paling disukai pria dari menggambar dengan pensil hitam?",
    optionTranslations: [
      "Bisa menggambar seperti foto",
      "Pemula pun cepat jadi mahir",
      "Tidak butuh biaya",
      "Bisa dihapus dan digambar ulang",
    ],
    rationale: "Pria: \"鉛筆なら繰り返し描いたり消したりできる...自分が納得いくまで何度でも消してやり直せるっていうところが特にいい\" (Pensil bisa dihapus, bisa gambar ulang berkali-kali sampai puas. Itu yang paling bagus). Jawaban D (bisa dihapus dan digambar ulang).",
  },

  // ── Q5 (order 1543) answer B — Beach combing → make furniture ──
  1543: {
    questionTranslation: "Di radio, penyiar dan pria sedang berbicara. Mengapa pria mengumpulkan benda yang terdampar di pantai?",
    optionTranslations: [
      "Untuk membuat aksesoris",
      "Untuk membuat furnitur",
      "Untuk meneliti kerang",
      "Untuk menyampaikan masalah sampah pantai",
    ],
    rationale: "Banyak orang membuat aksesoris dari kerang/pecahan kaca. Tapi pria: \"私は流れてきた木の枝を拾ってテーブルや椅子なんかを作っています\" (Saya mengumpulkan ranting kayu dan membuat meja serta kursi). Jawaban B (untuk membuat furnitur).",
  },

  // ── Q6 (order 1544) answer D — Robot vacuum → low step threshold ──
  1544: {
    questionTranslation: "Di ruang pengembangan produk, pemimpin tim sedang berbicara tentang robot penyedot debu. Titik mana yang bermasalah dibanding produk lain?",
    optionTranslations: [
      "Berisik",
      "Lama mengisi daya",
      "Daya hisap lemah",
      "Ambang tangga yang bisa diatasi rendah",
    ],
    rationale: "Robot penyedot debu \"Green\": suara lebih sunyi, charging lebih cepat, daya hisap lebih kuat. Tapi: \"他者製品は2cm以上の段差があっても自動で乗り越えることができる...グリーンは1cm以上に対応できず\" (Produk lain bisa melewati 2cm, Green tidak bisa melewati 1cm). Jawaban D (ambang tangga yang bisa diatasi rendah).",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 統合理解 (orders 1545–1547)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 1545) answer C — Children's event → puppet show ──
  1545: {
    questionTranslation: "Di pusat kota, atasan dan 2 staf sedang berbicara tentang perencanaan acara anak-anak. Rencana mana yang akan dilanjutkan?",
    optionTranslations: [
      "1",
      "2",
      "3",
      "4",
    ],
    rationale: "4 opsi: (1) Konser klasik - orkestra kota perkenalkan alat musik, beberapa anak naik panggung. (2) Boneka tangan - 2-3 anak naik panggung bersama. (3) Teater boneka - interaksi dengan penonton, nyanyi bersama. (4) Balet - atasan suka tapi pernah bosan saat kecil. Keputusan: \"一部の子供だけ舞台に上がるより客席からみんなが声を出して参加できるっていうのがいい\" (Lebih baik semua ikut dari kursi penonton daripada hanya sebagian anak naik panggung). Itu = teater boneka (opsi 3). Jawaban C.",
  },

  // ── Q2 (order 1546) answer A — Language program → Type 1 (on campus) ──
  1546: {
    questionTranslation: "Di universitas, 2 mahasiswa mendengarkan penjelasan program pelatihan bahasa di luar negeri. Tipe mana yang dipilih mahasiswa pria (Sato)?",
    optionTranslations: [
      "Tipe 1",
      "Tipe 2",
      "Tipe 3",
      "Tipe 4",
    ],
    rationale: "4 tipe penginapan: Tipe 1=asrama kampus (4 orang/kamar, shared, termurah). Tipe 2=homestay (kedua termurah). Tipe 3=apartemen 1 orang (paling mahal). Tipe 4=apartemen bersama (kamar pribadi, shared kitchen, lebih murah dari Tipe 3). Sato: \"今回は宿泊費が1番抑えられるのにするよ\" (Kali ini pilih yang paling hemat biaya). Jawaban A (Tipe 1, termurah).",
  },

  // ── Q3 (order 1547) answer D — Language program → Type 4 (shared apartment) ──
  1547: {
    questionTranslation: "Di universitas, 2 mahasiswa mendengarkan penjelasan program pelatihan bahasa di luar negeri. Tipe mana yang dipilih mahasiswi?",
    optionTranslations: [
      "Tipe 1",
      "Tipe 2",
      "Tipe 3",
      "Tipe 4",
    ],
    rationale: "Mahasiswi: \"大学に近くて...自分の部屋がちゃんとあってプライバシーが守られるのがいい...キッチンとかは共同っていうのにする\" (Dekat kampus, punya kamar sendiri untuk privasi, kitchen bersama). Itu = Tipe 4 (apartemen bersama, kamar pribadi, dekat kampus). Jawaban D (Tipe 4).",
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

console.log(`\n${APPLY ? "Applied" : "Would apply"} ${updated} overrides for Dec 2023 N2`);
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
