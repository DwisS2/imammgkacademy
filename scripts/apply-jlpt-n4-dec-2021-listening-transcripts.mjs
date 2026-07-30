import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n4-mock-test-december-2021/";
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
console.log("Found " + rows.length + " questions for dec-2021 N4");

const overrides = {

  // ── PROBLEM 1 ──

  // Q1 (883) ans=B
  883: {
    questionTranslation: "Seorang pria sedang membantu memasak di rumah teman. Setelah memasukkan daging, apa yang dimasukkan pria?",
    optionTranslations: ["sayur", "gula", "air", "kecap (shoyu)"],
    rationale: "Pria sedang membantu memasak di rumah teman. Setelah memasukkan daging, ia bertanya apakah selanjutnya sayur. Wanita bilang tunggu, sebelumnya masukkan gula (砂糖), baru sayur. Lalu air, terakhir kecap. Setelah daging, yang dimasukkan pertama adalah gula. Jawaban B.",
  },

  // Q2 (884) ans=D
  884: {
    questionTranslation: "Seorang anak laki-laki dan ibunya bicara di telepon. Sandal mana yang dibeli anak?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Anak laki-laki ada di toko sepatu dekat stasiun. Sandal yang ibunya inginkan diskon 1000 yen. Ibu pilih warna hitam (karena putih mudah kotor) dan ukuran L (karena M pernah kecil saat dicoba). Sandal yang dibeli: hitam ukuran L. Jawaban D.",
  },

  // Q3 (885) ans=A
  885: {
    questionTranslation: "Seorang wanita dan pria berbicara. Apa yang akan dilakukan wanita?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Wanita bertanya apakah ada yang bisa dibantu untuk pesta besok. Pria bilang kamar sudah rapi, besok pagi akan dibersihkan. Makanan sudah banyak, jadi pria minta tolong beli minuman. Wanita setuju. Wanita akan membeli minuman. Jawaban A.",
  },

  // Q4 (886) ans=A
  886: {
    questionTranslation: "Di resepsionis hotel, seorang wanita dan petugas hotel berbicara. Apa yang akan dilakukan wanita terlebih dahulu?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Wanita (Ibu Mori) check-in hotel. Kamar belum siap (butuh 1 jam). Ia bertanya apakah bisa ikut kelas ski hotel. Resepsionis bilang bisa, pakaian ski di kamar sebelah, peralatan di kelas di belakang hotel. Wanita akan pergi ke kelas ski terlebih dahulu. Jawaban A.",
  },

  // Q5 (887) ans=C
  887: {
    questionTranslation: "Mahasiswa pria dan wanita berbicara. Mahasiswa pria akan pergi ke mana sekarang?",
    optionTranslations: ["rumah sendiri", "perpustakaan", "ruang kelas", "kantor urusan"],
    rationale: "Mahasiswa pria mau memperbaiki tugas sebelum dikumpulkan, tapi lupa bawa kamus. Perpustakaan punya tapi edisi lama. Teman wanita bilang Pak Yang (楊さん) punya kamus yang sama dan ada di ruang kelas karena ada kuliah berikutnya. Pria akan pergi ke ruang kelas. Jawaban C.",
  },

  // Q6 (888) ans=C
  888: {
    questionTranslation: "Seorang wanita dan pria berbicara di ruang rapat. Apa yang akan dirapikan pria?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Wanita minta pria beres-beres ruang rapat. Abu rokok dibiarkan. Cangkir (コップ) ditaruh di meja. Karena hari ini tidak perlu bunga, vas bunga tidak dipakai (disimpan). Komputer tetap dikeluarkan karena dipakai. Yang disingkirkan adalah vas bunga. Jawaban C.",
  },

  // Q7 (889) ans=B
  889: {
    questionTranslation: "Di kelas bahasa Jepang, guru berbicara kepada siswa. Berapa buku catatan yang harus disiapkan siswa sendiri?",
    optionTranslations: ["1 buku", "2 buku", "3 buku", "4 buku"],
    rationale: "Guru menjelaskan: 1 buku catatan untuk menyalin dari papan tulis, dan 1 buku catatan untuk tugas mingguan yang ditulis di buku catatan. Buku latihan kanji disediakan sekolah. Jadi siswa menyiapkan 2 buku catatan sendiri. Jawaban B.",
  },

  // Q8 (890) ans=B
  890: {
    questionTranslation: "Di konbini, petugas toko dan mahasiswi paruh waktu berbicara. Jam berapa mahasiswi bekerja besok?",
    optionTranslations: ["Pukul 06.00–10.00", "Pukul 06.00–13.00", "Pukul 10.00–13.00", "Pukul 10.00–17.00"],
    rationale: "Manajer minta Tanaka datang besok. Yamamoto sudah datang jam 6–10 pagi. Tanaka bilang ada kuliah siang, tapi jam 1 siang masih bisa. Yamamoto akan datang jam 1 siang menggantikan. Jadi Tanaka diminta datang jam 6 pagi sampai jam 1 siang. Jawaban B.",
  },

  // ── PROBLEM 2 ──

  // Q1 (891) ans=D
  891: {
    questionTranslation: "Di kampus, mahasiswa pria dan wanita berbicara. Mengapa mahasiswa pria tidak pergi karaoke?",
    optionTranslations: ["Karena ada urusan", "Karena tidak suka karaoke", "Karena minggu ini ada ujian", "Karena tenggorokan sakit"],
    rationale: "Wanita mengajak pria karaoke malam ini. Pria menolak. Bukan karena ada urusan, bukan karena tidak suka karaoke, juga bukan karena ujian (ujian sudah ditunda minggu depan). Alasannya: kemarin juga pergi karaoke dan tenggorokannya sakit. Jawaban D.",
  },

  // Q2 (892) ans=A
  892: {
    questionTranslation: "Di klub tenis meja universitas, mahasiswa pria berbicara kepada anggota klub. Apa yang diminta mahasiswa pria?",
    optionTranslations: ["Menyiapkan tempat pertandingan", "Berlatih sebelum pertandingan", "Menyewa tempat pertandingan", "Berlatih sebelum pertandingan"],
    rationale: "Mahasiswa pria memberi tahu klub: Sabtu depan ada pertandingan di gym. Ia meminta bantuan menyiapkan gym pada Jumat. Biasanya sewa dari jam 6 sore, tapi Jumat bisa dari jam 4 sore. Semua diminta datang jam 4 untuk membantu persiapan tempat pertandingan. Jawaban A.",
  },

  // Q3 (893) ans=C
  893: {
    questionTranslation: "Seorang wanita dan pria berbicara. Mengapa wanita tidak banyak makan?",
    optionTranslations: ["Karena tidak suka sushi", "Karena kondisi badan tidak enak", "Karena makan siang terlalu sore", "Karena sedang diet"],
    rationale: "Pria heran wanita tidak banyak makan sushi. Bukan karena tidak suka sushi, bukan karena sakit. Alasannya: hari ini tidak ada waktu, makan siang sekitar jam 2 siang (terlambat), jadi belum lapar. Pria mengira sedang diet, tapi sebenarnya makan siangnya terlambat. Jawaban C.",
  },

  // Q4 (894) ans=B
  894: {
    questionTranslation: "Mahasiswi pergi belanja kemarin dengan cara apa?",
    optionTranslations: ["Naik bus", "Mengemudi mobil", "Jalan kaki", "Naik sepeda"],
    rationale: "Pria melihat seseorang mirip Takahashi mengemudi mobil di Minami-machi kemarin sore. Takahashi mengaku pergi belanja ke Minami-machi atas suruhan ibunya. Biasanya naik sepeda, tapi kemarin turun salju jadi meminjam mobil kakak laki-lakinya. Jawaban B.",
  },

  // Q5 (895) ans=A
  895: {
    questionTranslation: "Kepala bagian (Kacho) akan ada di kantor hari apa minggu depan?",
    optionTranslations: ["Selasa dan Rabu", "Selasa dan Jumat", "Rabu dan Jumat", "Selasa, Rabu, dan Jumat"],
    rationale: "Wanita ingin konsultasi dengan Kacho tentang perjalanan kantor. Kacho: Senin libur, Selasa ada di kantor. Rabu pergi ke Kyoto tapi sampai jam 6 sore masih bisa di kantor. Jumat kembali dari Kyoto tapi langsung pulang ke rumah (malam hari). Jadi Kacho ada di kantor: Selasa dan Rabu. Jawaban A.",
  },

  // Q6 (896) ans=B
  896: {
    questionTranslation: "Apa yang dikatakan tentang cuaca besok?",
    optionTranslations: ["Hujan sepanjang hari", "Cerah sepanjang hari", "Pagi cerah, sore hujan", "Pagi hujan, sore cerah"],
    rationale: "Prakiraan cuaca: Hari ini hujan dan lebih dingin dari kemarin, tapi hujan akan berhenti malam ini. Besok (Jumat): sepanjang hari langit biru dan cerah. Cerah berlanjut sampai Sabtu pagi, Sabtu sore hujan. Hujan sampai Minggu pagi, Minggu sore cerah. Besok = cerah sepanjang hari. Jawaban B.",
  },

  // Q7 (897) ans=D
  897: {
    questionTranslation: "Kapan wanita mulai belajar bahasa Jepang?",
    optionTranslations: ["Saat SD", "Saat SMP", "Saat SMA", "Saat kuliah"],
    rationale: "Wanita tertarik bahasa Jepang sejak SD (menonton anime). Sejak SMP ingin membaca manga bahasa Jepang. Saat SMA, belajar keras agar masuk universitas yang ada jurusan bahasa Jepang. Baru mulai belajar bahasa Jepang saat sudah menjadi mahasiswa (大学生). Jawaban D.",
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
      const content = fs.readFileSync(new URL("../" + file, import.meta.url), "utf8");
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
