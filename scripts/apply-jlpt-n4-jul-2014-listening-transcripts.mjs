import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n4-mock-test-july-2014/";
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
console.log("Found " + rows.length + " questions for jul-2014 N4");

const overrides = {

  // ── PROBLEM 1 ──

  // Q1 (653) ans=C
  653: {
    questionTranslation: "Di telepon genggam, seorang wanita dan pria sedang berbicara. Di mana wanita akan bertemu pria sekarang?",
    optionTranslations: ["Halte bus", "Bioskop", "Kedai kopi", "Toko buku"],
    rationale: "Wanita baru tiba di halte bus dan menelepon pria. Pria mengatakan dia sedang minum kopi di kedai kopi (喫茶店) dekat bioskop. Di sebelah kedai kopi ada toko buku, jadi mudah ditemukan. Wanita langsung menuju ke sana. Jawaban C: kedai kopi (きっさてん).",
  },

  // Q2 (654) ans=C
  654: {
    questionTranslation: "Di sekolah bahasa Jepang, guru sedang berbicara. Apa yang harus dibawa siswa besok?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Guru mengatakan besok kelas akan memasak masakan Jepang. Daging dan ikan disediakan sekolah, teh juga disediakan. Sumpit dan piring menggunakan punya sekolah. Karena sering cuci tangan, siswa diminta tidak lupa membawa handuk (タオル). Besok tidak ada kelas bahasa Jepang jadi buku teks tidak perlu dibawa. Yang harus dibawa adalah handuk. Jawaban C.",
  },

  // Q3 (655) ans=A
  655: {
    questionTranslation: "Di rumah, seorang wanita dan pria sedang berbicara. Ke mana pria akan pergi setelah ini?",
    optionTranslations: ["Minimarket", "Supermarket", "Toko sayur", "Departemen store"],
    rationale: "Wanita meminta pria membeli wortel di minimarket. Pria menyarankan supermarket lebih dekat, tapi wanita bilang supermarket tutup hari ini. Pria menyarankan toko sayur, tapi wanita bilang toko sayur sudah tutup bulan lalu. Departemen store memang barangnya lebih bagus tapi agak jauh, jadi hari ini ke minimarket saja. Pria akhirnya pergi ke minimarket. Jawaban A: コンビニ (minimarket).",
  },

  // Q4 (656) ans=A
  656: {
    questionTranslation: "Di ruang kelas, guru sedang berbicara. Jam berapa siswa harus datang ke kelas?",
    optionTranslations: ["Jam 12.55", "Jam 1.00", "Jam 1.05", "Jam 1.10"],
    rationale: "Guru mengatakan hari ini akan pergi ke museum melihat lukisan kuno Jepang. Rencana berangkat jam 1 siang dari kelas. Siswa diminta berkumpul 5 menit sebelumnya (5分前 = 12:55). Begitu semua terkumpul langsung berangkat. Jalan kaki ke museum sekitar 10 menit. Jadi siswa harus datang jam 12:55. Jawaban A.",
  },

  // Q5 (657) ans=D
  657: {
    questionTranslation: "Di klub universitas, mahasiswi dan mahasiswa berbicara. Berapa botol air yang harus disiapkan mahasiswi?",
    optionTranslations: ["5 botol", "10 botol", "15 botol", "20 botol"],
    rationale: "Mahasiswi awalnya mengira 5 botol untuk 5 anggota klub. Senior mengatakan guru dan pembantu juga datang, jadi 10 botol. Selain itu, karena pertandingan diadakan di universitas mereka, air untuk tim Sakura University juga harus disiapkan oleh mereka, yaitu 10 botol lagi. Total 10 + 10 = 20 botol. Jawaban D.",
  },

  // Q6 (658) ans=C
  658: {
    questionTranslation: "Di universitas, dosen wanita dan mahasiswa pria berbicara. Apa yang akan dilakukan mahasiswa setelah ini?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Dosen bertanya apakah papan petunjuk konser musik sudah dipasang (sudah, 6 lembar). Piano sudah dipindahkan. Kursi sudah 30 buah diangkut. Dosen meminta 10 kursi lagi diangkut. Peralatan video sudah disiapkan. Jadi yang perlu dilakukan mahasiswa selanjutnya adalah mengangkut 10 kursi lagi. Jawaban C.",
  },

  // Q7 (659) ans=C
  659: {
    questionTranslation: "Di ruang kelas, mahasiswa pria dan guru berbicara. Kapan mahasiswa akan ke ruangan guru?",
    optionTranslations: ["Istirahat siang hari ini", "Jam 6 hari ini", "Istirahat siang besok", "Jam 6 besok"],
    rationale: "Mahasiswa ingin bertanya tentang buku teks. Guru bilang kelas hari ini selesai jam 6, tapi mahasiswa punya kerja paruh waktu setiap hari jam 6. Istirahat siang hari ini guru ada rapat. Guru bilang istirahat siang besok tidak ada rapat. Jadi mahasiswa akan datang besok saat istirahat siang. Jawaban C.",
  },

  // Q8 (660) ans=B
  660: {
    questionTranslation: "Di universitas, mahasiswi dan mahasiswa berbicara. Apa yang akan dilakukan mahasiswa pertama kali setelah ini?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Setelah pesta selesai, mereka mulai membereskan. Meja akan diurus oleh kantor universitas. Tapi di atas meja masih ada buah. Mahasiswi menyuruh mahasiswa memindahkan buah ke satu piring sebelum petugas kantor datang. Setelah itu baru memungut sampah di lantai. Jadi yang pertama dilakukan adalah memindahkan buah dari meja ke piring. Jawaban B.",
  },

  // ── PROBLEM 2 ──

  // Q1 (661) ans=B
  661: {
    questionTranslation: "Di universitas, mahasiswa pria dan wanita berbicara. Apa yang dikatakan mahasiswi tentang cita-citanya?",
    optionTranslations: ["Dokter", "Dosen universitas", "Insinyur", "Pegawai bank"],
    rationale: "Pria bertanya rencana setelah lulus. Wanita bilang waktu kecil ingin jadi dokter, tapi sekarang ingin melakukan penelitian di pascasarjana dan mengajar di universitas (大学の先生). Pria bertanya apakah pria jadi insinyur (karena jurusan komputer), tapi pria bilang ingin bekerja di bank. Yang ditanyakan cita-cita wanita = dosen universitas. Jawaban B.",
  },

  // Q2 (662) ans=B
  662: {
    questionTranslation: "Mahasiswa pria dan wanita berbicara. Apa yang akan dilakukan mahasiswi besok sore?",
    optionTranslations: ["Nonton film", "Bersih-bersih kamar dan hias dengan gambar", "Main ke kamar teman", "Beli bunga"],
    rationale: "Pria mengajak wanita nonton film besok sore. Wanita menolak karena kamar berantakan dan ingin membersihkan kamar, lalu menghiasnya dengan gambar yang dibeli kemarin. Wanita juga menolak ajakan main ke kamar teman. Jawaban B: bersih-bersih kamar dan menghias dengan gambar.",
  },

  // Q3 (663) ans=B
  663: {
    questionTranslation: "Anda sedang mendengarkan prakiraan cuaca. Seperti apa cuaca besok?",
    optionTranslations: ["Cerah dan hangat", "Cerah tapi angin dingin", "Dari siang mendung", "Seharian hujan lebat"],
    rationale: "Cuaca hari ini cerah dan enak. Besok (Jumat) juga cerah tapi akan menjadi hari dengan angin yang dingin. Lusa (Sabtu) dari siang mendung, dan Minggu hujan lebat seharian. Yang ditanyakan cuaca besok = cerah tapi angin dingin. Jawaban B.",
  },

  // Q4 (664) ans=A
  664: {
    questionTranslation: "Di radio, pembawa acara berbicara. Paling banyak orang yang melakukan apa di hari ulang tahun ibu?",
    optionTranslations: ["Makan bersama", "Memberi bunga atau pakaian sebagai hadiah", "Mengirim surat atau kartu", "Membuat kue"],
    rationale: "Survei terhadap 60 mahasiswa. Jawaban terbanyak: makan bersama (30 orang). Memberi bunga/pakaian (15 orang). Mengirim surat/kartu (10 orang). Membuat kue (5 orang). Paling banyak = makan bersama. Jawaban A.",
  },

  // Q5 (665) ans=C
  665: {
    questionTranslation: "Di kantor, wanita dan pria berbicara. Apa yang diminta wanita kepada pria?",
    optionTranslations: ["Ikut rapat", "Buat bahan rapat", "Perbaiki komputer", "Susun kursi dan meja"],
    rationale: "Wanita sedang menyiapkan rapat. Pria menawarkan untuk menggantikan wanita ikut rapat (karena wanita kurang sehat/ada sedikit demam). Tapi wanita bilang itu tidak masalah. Yang bermasalah adalah komputer yang digunakan untuk rapat tidak bisa dinyalakan. Wanita minta pria memperbaiki komputer. Kursi dan meja sudah disusun. Jawaban C: perbaiki komputer.",
  },

  // Q6 (666) ans=C
  666: {
    questionTranslation: "Di universitas, mahasiswi dan mahasiswa berbicara. Mengapa mahasiswa mengatakan dia mengantuk?",
    optionTranslations: ["Karena semalam kerja paruh waktu", "Karena pagi bangun awal", "Karena tidak bisa tidur sampai pagi", "Karena semalam belajar sampai larut"],
    rationale: "Wanita bertanya apakah pria kerja paruh waktu semalam. Pria bilang tidak, karena ada ujian hari ini dia libur kerja. Dia capek jadi tidur awal, berniat belajar pagi. Tapi karena memikirkan soal ujian, dia tidak bisa tidur (眠れなくなってしまった). Sampai pagi tidak bisa tidur. Jadi penyebab mengantuk = tidak bisa tidur sampai pagi. Bukan karena belajar larut atau kerja. Jawaban C.",
  },

  // Q7 (667) ans=D
  667: {
    questionTranslation: "Di universitas, guru berbicara. Pekerjaan rumah hari ini halaman berapa sampai berapa?",
    optionTranslations: ["Halaman 3 sampai 6", "Halaman 4 sampai 6", "Halaman 4 sampai 9", "Halaman 7 sampai 9"],
    rationale: "PR dilakukan 3 halaman per hari. Kemarin PR dari halaman 4 sampai 6. Jadi hari ini dimulai dari halaman 7, yaitu halaman 7 sampai 9. (Catatan: ujian minggu depan dari halaman 4 sampai 9, tapi itu info tambahan). Yang ditanyakan PR hari ini = halaman 7 sampai 9. Jawaban D.",
  },

  // ── PROBLEM 3 ──

  // Q1 (668) ans=B
  668: {
    questionTranslation: "Anda menjenguk guru yang sakit. Anda akan pulang. Apa yang Anda katakan kepada guru?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Anda datang menjenguk guru yang sakit dan sekarang akan pulang. Yang tepat dikatakan: \"Guru, permisi saya duluan\" (先生、お先に失礼します). Opsi 1 \"Semoga lekas sembuh\" (どうぞお大事に) digunakan saat pamit dari orang sakit, tapi lebih umum untuk pergi setelah kunjungan singkat. Opsi 3 \"Lama tidak bertemu\" (お久しぶりです) digunakan saat bertemu lama. Yang paling tepat untuk pamit dari rumah sakit guru adalah opsi 2. Jawaban B.",
  },

  // Q2 (669) ans=B
  669: {
    questionTranslation: "Di pos polisi. Anda sedang mencari kantor pos. Apa yang Anda katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Anda di pos polisi dan ingin mencari kantor pos. Yang tepat dikatakan: \"Saya ingin pergi ke kantor pos\" (あのう、郵便局に行きたいんですが). Opsi 1 \"Bolehkah saya lihat peta ke kantor pos\" terdengar kurang sopan. Opsi 3 \"Silakan jalan lurus ke kantor pos\" adalah jawaban petunjuk arah, bukan pertanyaan. Jawaban B.",
  },

  // Q3 (670) ans=A
  670: {
    questionTranslation: "Anda tidak tahu cara makan buah itu. Apa yang Anda katakan kepada pegawai toko?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Anda tidak tahu cara makan buah tersebut. Yang tepat ditanyakan: \"Bagaimana cara memakannya?\" (どうやって食べるんですか). Opsi 2 \"Sebaiknya saya makan ini?\" tidak menanyakan cara makan. Opsi 3 \"Mau coba satu?\" adalah ajakan, bukan pertanyaan. Jawaban A.",
  },

  // Q4 (671) ans=C
  671: {
    questionTranslation: "Bus yang akan Anda tumpangi tiba di halte. Anda memberitahu teman. Apa yang Anda katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Bus yang akan ditumpangi baru tiba di halte. Yang tepat dikatakan: \"Bus sudah datang\" (バスが来たよ). Opsi 1 \"Bus sudah pergi\" (バスが行ったよ) berarti bus sudah tidak ada. Opsi 2 \"Saya sudah naik bus\" (バスに乗ったよ) berarti sudah di dalam bus. Jawaban C.",
  },

  // Q5 (672) ans=B
  672: {
    questionTranslation: "Anda mengajak teman bermain game. Apa yang Anda katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Anda mengajak teman bermain game bersama. Yang tepat dikatakan: \"Yuk main bareng\" (一緒にやらない？). Opsi 1 \"Bolehkah saya main game?\" (ゲームをしてもいい？) meminta izin, bukan mengajak. Opsi 3 \"Aku juga mau main\" (僕もしたいんだ) menyatakan keinginan, bukan ajakan. Jawaban B.",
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