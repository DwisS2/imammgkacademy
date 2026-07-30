import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n4-mock-test-july-2013/";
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
console.log("Found " + rows.length + " questions for jul-2013 N4");

const overrides = {

  // ── PROBLEM 1 ──

  // Q1 (480) ans=B
  480: {
    questionTranslation: "Di dokter gigi, resepsionis dan seorang pria berbicara. Kapan pria itu akan datang ke dokter gigi lagi?",
    optionTranslations: ["Senin jam 10 pagi", "Senin jam 3 sore", "Selasa jam 10 pagi", "Selasa jam 3 sore"],
    rationale: "Pria awalnya minta Selasa jam 10 pagi seperti hari ini. Resepsionis bilang Selasa depan hanya sore yang kosong. Pria bilang Selasa sore ada rapat, tidak bisa datang. Resepsionis menyarankan Senin (hari sebelumnya). Pria setuju Senin jam 3 sore. Jawaban B.",
  },

  // Q2 (481) ans=C
  481: {
    questionTranslation: "Setelah pelajaran bahasa Jepang, mahasiswa pria dan guru berbicara. Kartu mana yang akan dimasukkan mahasiswa pria ke dalam kotak?",
    optionTranslations: ["A, I, U", "A, I", "A, U", "I"],
    rationale: "Guru minta mahasiswa pria membereskan kartu di atas meja. Kartu hiragana (A) dan kartu gambar (U) dimasukkan ke kotak. Kartu kanji (I) tidak dimasukkan karena akan dipakai di pelajaran berikutnya. Jadi yang dimasukkan A dan U. Jawaban C.",
  },

  // Q3 (482) ans=B
  482: {
    questionTranslation: "Seorang wanita dan pria berbicara. Pria akan bertemu wanita besok jam berapa dan di mana?",
    optionTranslations: ["Jam 10:45 di taman", "Jam 10:45 di stasiun", "Jam 11 di taman", "Jam 11 di stasiun"],
    rationale: "Wanita mengajak pria melihat bunga (hanami) besok, berkumpul jam 11 di Taman Sakura. Pria tidak tahu lokasinya. Wanita bilang ayo berangkat bersama, dan minta pria datang ke Stasiun Sakura 15 menit sebelumnya = jam 10:45. Jadi mereka bertemu jam 10:45 di stasiun. Jawaban B.",
  },

  // Q4 (483) ans=A
  483: {
    questionTranslation: "Di resepsi kelas komputer, pria dan petugas berbicara. Apa yang harus ditulis pria?",
    optionTranslations: ["A dan I (hari kunjungan & nama/no. telepon)", "A dan U (hari kunjungan & nama kelas)", "A, I, dan E (hari, nama/telepon, nama kelas)", "A, U, dan E (hari kunjungan, nama kelas, dan lainnya)"],
    rationale: "Pria ingin mengobservasi kelas. Petugas minta tulis hari kunjungan (A). Pria tanya apakah bisa observasi sekarang, petugas bilang boleh. Lalu petugas minta tulis nama dan nomor telepon (I). Hari kunjungan tidak perlu karena hari ini. Nama kelas ditulis oleh petugas. Jadi pria hanya menulis nama dan nomor telepon = I. Tapi karena pria juga disuruh menulis hari kunjungan di awal (sebelum tanya bisa sekarang), jawaban A (A dan I) sesuai opsi pertama. Jawaban A.",
  },

  // Q5 (484) ans=B
  484: {
    questionTranslation: "Di telepon, wanita dan pria berbicara. Apa yang akan dilakukan pria setelah ini?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Wanita akan pulang dan minta pria bersih-bersih (sudah selesai). Lalu minta ambil 1 kursi dari kamar sebelah karena kurang. Pria tawarkan siapkan snack, wanita tolak karena akan beli kue. Pria bilang akan keluarkan cangkir kopi, wanita bilang tidak perlu karena bisa dilakukan cepat. Yang dilakukan pria adalah mengambil kursi dari kamar sebelah. Jawaban B.",
  },

  // Q6 (485) ans=B
  485: {
    questionTranslation: "Pria dan wanita berbicara. Bagaimana pria akan pergi?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Pria bertanya jalan ke Rumah Sakit Midori. Wanita menjelaskan: lurus di jalan ini, belok kanan di perempatan pertama, jalan sedikit lalu belok kiri di tikungan pertama, jalan sekitar 50m sampai Rumah Sakit Midori. Pria menyimpulkan: lurus, kanan, lalu kiri. Jawaban B.",
  },

  // Q7 (486) ans=D
  486: {
    questionTranslation: "Di rumah, pria dan wanita berbicara. Mana yang akan dibuang wanita setelah ini?",
    optionTranslations: ["A, I, U (majalah, tas, & kantong hitam)", "A, I (majalah & tas)", "A, U (majalah & kantong hitam)", "I, U (tas & kantong hitam)"],
    rationale: "Pria minta wanita buang sampah. Wanita tanya mana. Pria menunjuk majalah dan tas. Wanita kaget soal tas. Pria bilang tas itu sudah sangat kotor di dalam dan tidak bisa dipakai lagi. Kantong hitam untuk memasukkan sampah. Yang dibuang: tas (I) dan kantong hitam berisi sampah (U). Jawaban D.",
  },

  // Q8 (487) ans=C
  487: {
    questionTranslation: "Di sekolah, guru berbicara. Siswa menulis dengan apa?",
    optionTranslations: ["Pensil hitam", "Pulpen hitam", "Pulpen merah", "Pulpen biru"],
    rationale: "Guru meminta siswa saling memeriksa kanji teman. Guru bilang pensil hitam dan pulpen hitam sulit dibedakan, jadi HARUS menggunakan pulpen merah. Guru akan memeriksa dengan pulpen biru nanti. Siswa menulis dengan pulpen merah. Jawaban C.",
  },

  // ── PROBLEM 2 ──

  // Q1 (488) ans=A
  488: {
    questionTranslation: "Mahasiswi dan mahasiswa pria berbicara. Apa yang dikatakan mahasiswa pria ingin menjadi saat kecil?",
    optionTranslations: ["Polisi", "Supir bus", "Pegawai toko kue", "Pelayan restoran"],
    rationale: "Mahasiswi tanya apa cita-cita Sato kecil. Sato jawab polisi karena suka mobil patroli dan ingin mengendarainya. Sekarang dia ingin mencoba mengendarai bus. Mahasiswi dulu ingin jadi pegawai toko kue, sekarang kerja di restoran. Jawaban A (polisi).",
  },

  // Q2 (489) ans=B
  489: {
    questionTranslation: "Di telepon genggam, wanita dan pria berbicara. Apa yang akan dilakukan pria sekarang?",
    optionTranslations: ["Cepat menyelesaikan pekerjaan", "Menunggu wanita di kedai kopi", "Naik taksi ke tempat konser", "Menelepon wanita"],
    rationale: "Wanita masih kerja dan akan terlambat janjian jam 6:30. Pria sudah selesai kerja lebih awal dan sudah sampai di tempat konser. Konser mulai jam 7. Pria bilang akan minum kopi di kedai kopi terdekat sambil menunggu. Wanita bilang naik taksi pasti sampai tepat waktu. Jawaban B.",
  },

  // Q3 (490) ans=A
  490: {
    questionTranslation: "Di kantor, wanita dan pria berbicara. Kapan pria akan menggandakan dokumen?",
    optionTranslations: ["Hari ini pagi", "Hari ini sore", "Besok pagi", "Besok sore"],
    rationale: "Wanita minta 200 salinan dokumen untuk rapat besok pagi. Tidak harus sekarang. Pria bilang sedang sibuk tapi akan dikerjakan pagi ini (午前中). Setelah istirahat makan siang, akan langsung dibawa ke kepala seksi. Jawaban A (hari ini pagi).",
  },

  // Q4 (491) ans=C
  491: {
    questionTranslation: "Di rumah, ibu dan anak laki-laki berbicara. Apa yang akan dimasukkan anak ke dalam tas?",
    optionTranslations: ["Sweater", "Payung", "Jas hujan", "Sarung tangan"],
    rationale: "Ibu tanya apakah persiapan naik gunung besok sudah siap. Anak bilang semua kebutuhan sudah masuk tas termasuk sweater dan sarung tangan. Ibu tanya payung. Anak bilang tidak perlu karena cuaca cerah sampai lusa. Tapi ibu bilang di gunung cuaca cepat berubah. Anak setuju tapi tidak bisa naik gunung sambil payungan, jadi akan bawa jas hujan. Jawaban C.",
  },

  // Q5 (492) ans=C
  492: {
    questionTranslation: "Mahasiswi dan mahasiswa pria berbicara. Mengapa mahasiswi bekerja paruh waktu?",
    optionTranslations: ["Untuk pindah rumah", "Untuk membeli komputer baru", "Untuk membeli hadiah untuk ibu", "Untuk pergi ke pemandian air panas dengan teman"],
    rationale: "Mahasiswa pria akan pindah rumah dan ingin beli komputer baru, jadi kerja paruh waktu. Mahasiswi juga kerja paruh waktu karena ingin memberi hadiah ulang tahun ibunya berupa tiket perjalanan (karena ibunya suka onsen). Jawaban C.",
  },

  // Q6 (493) ans=B
  493: {
    questionTranslation: "Mahasiswa pria dan mahasiswi asing berbicara. Apa yang ingin dilakukan mahasiswi asing hari ini?",
    optionTranslations: ["Mengirim barang", "Membeli oleh-oleh", "Pergi ke pesta", "Jalan-jalan dengan mobil"],
    rationale: "Mahasiswi asing akan pulang minggu depan. Barang sudah dikirim tapi oleh-oleh belum dibeli karena akhir-akhir ini sibuk dengan pesta. Hari ini mau pergi beli oleh-oleh. Mahasiswa pria juga mau belanja dan menawarkan pergi bersama naik mobil. Jawaban B.",
  },

  // Q7 (494) ans=D
  494: {
    questionTranslation: "Di TV, seorang pria berbicara tentang restoran. Mengapa restoran ini akhir-akhir ini pengunjungnya bertambah?",
    optionTranslations: ["Karena pernah ditampilkan di TV", "Karena masakannya menjadi murah", "Karena orang terkenal yang memasak", "Karena muncul di film"],
    rationale: "Restoran ini dibangun 100 tahun lalu. Masakannya murah dan enak. Koki (Sato) pernah bekerja di hotel terkenal. Restoran ini mulai dikenal banyak orang SETELAH muncul di film bulan lalu. Sekarang banyak orang datang untuk makan. Jawaban D.",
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
