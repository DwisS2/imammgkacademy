import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n4-mock-test-2010-2011/";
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
console.log("Found " + rows.length + " questions for 2010-2011 N4");

const overrides = {

  // ═══════════════════════════════════════
  //  問題1 (Problem 1) — order_index 400–404
  // ═══════════════════════════════════════

  // Q1 (400) ans=C — image-based (suits with no jacket, tie)
  400: {
    questionTranslation: "Di universitas, dosen wanita dan mahasiswa pria berbicara. Pakaian seperti apa yang akan dikenakan mahasiswa pria untuk rapat penelitian besok?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Dosen meminta mahasiswa bertugas resepsionis. Mahasiswa bertanya pakai apa. Dosen tanya apakah punya jas. Mahasiswa punya. Dosen bilang jas saja, tidak usah pakai jas luar (上着) karena panas, tapi pakai dasi. Jadi: jas tanpa jas luar, pakai dasi. Jawaban C.",
  },

  // Q2 (401) ans=C — what will man do first?
  401: {
    questionTranslation: "Di kantor, seorang pria dan wanita berbicara. Apa yang akan dilakukan pria pertama kali setelah ini?",
    optionTranslations: ["Menulis alamat pelanggan di amplop", "Menyalin bahan", "Memasukkan bahan ke dalam amplop", "Membawa bahan ke kantor pos"],
    rationale: "Wanita sedang menulis alamat di amplop. Pria menawarkan bantuan. Wanita minta tolong memasukkan bahan ke amplop karena dia yang akan menulis alamat. Bahan sudah disalin dan ditaruh di meja. Setelah itu, minta tolong ke kantor pos. Jadi yang pertama dilakukan pria = memasukkan bahan ke amplop. Jawaban C.",
  },

  // Q3 (402) ans=A — when does woman pick up the watch?
  402: {
    questionTranslation: "Di toko jam, seorang wanita dan pegawai toko berbicara. Kapan wanita akan mengambil jamnya?",
    optionTranslations: ["Rabu sore", "Kamis sore", "Jumat sore", "Sabtu sore"],
    rationale: "Jam rusak, butuh 4-5 hari perbaikan. Awalnya Sabtu selesai, tapi wanita butuh Jumat. Kamis tidak bisa diambil. Pegawai bilang Rabu sore bisa (sedikit lebih mahal). Jam 5 sore. Wanita setuju. Jawaban A.",
  },

  // Q4 (403) ans=B — what color hat does the student wear?
  403: {
    questionTranslation: "Di gedung olahraga, guru pria berbicara. Setelah itu mahasiswi bertanya. Topi warna apa yang akan dipakai mahasiswi?",
    optionTranslations: ["Topi merah", "Topi kuning", "Topi biru", "Topi hijau"],
    rationale: "Basket 4 kelompok. Kelompok 1=topi merah, 2=kuning, 3=biru, 4=hijau. Mahasiswi tidak tahu kelompoknya. Guru cek: kelompok 4. Mahasiswi: hijau. Tapi guru minta maaf, kelompok 2 banyak yang absen, jadi minta masuk kelompok 2. Jadi topi kuning. Jawaban B.",
  },

  // Q5 (404) ans=C — by what time must passengers return to bus?
  404: {
    questionTranslation: "Di dalam bus, pemandu wisata berbicara. Penumpang harus kembali ke bus paling lambat jam berapa?",
    optionTranslations: ["Jam 1:25", "Jam 2:25", "Jam 2:55", "Jam 3:00"],
    rationale: "Tiba di Taman Nishiyama jam 1:25, terlambat dari jadwal. Waktu bebas 1,5 jam. Berangkat jam 3:00. Penumpang diminta kembali 5 menit sebelumnya = jam 2:55. Jawaban C.",
  },

  // ═══════════════════════════════════════
  //  問題2 (Problem 2) — order_index 405–407
  //  (jpText kosong di DB — diinfer dari transkrip & opsi)
  // ═══════════════════════════════════════

  // Q6 (405) ans=C — where will the male student go?
  405: {
    questionTranslation: "Mahasiswa pria dan wanita berbicara. Mahasiswa pria akan pergi ke mana sekarang?",
    optionTranslations: ["Rumah", "Perpustakaan", "Ruang kelas", "Kantor administrasi"],
    rationale: "Mahasiswa pria mau memperbaiki esai sebelum dikumpulkan tapi lupa bawa kamus ke kampus. Perpustakaan punya kamus tapi sudah tua. Dia pikir pulang ke rumah, tapi mahasiswi bilang Yan-san punya kamus yang sama dan sedang di ruang kelas karena ada kelas berikutnya. Pria memutuskan untuk pergi ke ruang kelas menemui Yan-san. Jawaban C.",
  },

  // Q7 (406) ans=B — what must the man do?
  406: {
    questionTranslation: "Seorang wanita berbicara tentang kerja bakti membersihkan taman. Apa yang harus dilakukan pria?",
    optionTranslations: ["Mengambil sampah kertas", "Mengambil kaleng kosong dan botol kaca", "Memasukkan kaleng dan botol ke tempat sampah", "Membersihkan daun-daun"],
    rationale: "Ketua menjelaskan pembagian tugas: anak SD mengambil sampah kertas kecil dan masukkan kantong. Para pria diminta mengambil kaleng kosong dan botol kaca (kaleng dan botol masuk kantong yang sama). Para wanita membersihkan daun di sekitar pohon. Jawaban B.",
  },

  // Q8 (407) ans=B — what does the female student need to research?
  407: {
    questionTranslation: "Di universitas, mahasiswa pria dan wanita dari klub fotografi berbicara. Apa yang harus diteliti mahasiswi sekarang?",
    optionTranslations: ["Jadwal kereta api", "Harga bus", "Tempat wisata", "Harga penginapan (ryokan)"],
    rationale: "Tempat liburan musim panas sudah diputuskan: pantai. Kereta api belum diteliti. Senior menyarankan bus lebih baik karena banyak barang bawaan. Mahasiswi khawatir mahal. Mahasiswa bilang kalau 28 orang, harga per orang tidak terlalu mahal — coba diteliti. Jadi yang harus diteliti = harga bus. Jawaban B.",
  },

  // ═══════════════════════════════════════
  //  問題3 (Problem 3) — order_index 408–411
  // ═══════════════════════════════════════

  // Q1 (408) ans=D — where will they meet?
  408: {
    questionTranslation: "Seorang wanita dan pria berbicara. Di mana mereka akan bertemu?",
    optionTranslations: ["Pintu masuk hotel", "Pintu keluar hotel", "Pintu keluar stasiun", "Kafe di depan stasiun"],
    rationale: "Pesta bulan depan di Hotel Sakura. Wanita ajak pergi bersama. Tanya di mana bertemu: pintu masuk hotel? Pria tidak tahu jalan, minta di pintu keluar stasiun. Wanita bilang stasiun ramai, sarankan kafe di depan stasiun. Pria setuju. Jawaban D.",
  },

  // Q2 (409) ans=C — how many years has she played tennis?
  409: {
    questionTranslation: "Seorang wanita memperkenalkan diri di klub tenis. Berapa tahun wanita tersebut bermain tenis?",
    optionTranslations: ["3 tahun", "4 tahun", "7 tahun", "9 tahun"],
    rationale: "Kimura masuk klub tenis hari ini. Tenis: SMA 3 tahun, universitas 4 tahun, latihan setiap hari. Total = 7 tahun. Setelah masuk perusahaan 2 tahun tidak bermain sama sekali. Sekarang gabung klub lagi. Jawaban C.",
  },

  // Q3 (410) ans=B — what's tomorrow's weather?
  410: {
    questionTranslation: "Di sekolah, guru berbicara. Seperti apa cuaca besok menurut guru?",
    optionTranslations: ["Pagi hujan, siang cerah", "Pagi cerah, siang berawan", "Pagi hujan, siang berawan", "Pagi cerah, siang hujan"],
    rationale: "Besok ada festival olahraga. Hari ini hujan terus dari pagi. Ramalan cuaca: besok pagi cerah, siang berawan tapi tidak perlu khawatir hujan. Guru ajak bersiap-siap. Jawaban B.",
  },

  // Q4 (411) ans=D — how will the man go to the cinema?
  411: {
    questionTranslation: "Di universitas, pria dan wanita berbicara. Bagaimana pria akan pergi ke bioskop?",
    optionTranslations: ["Naik bus", "Naik kereta api", "Naik sepeda", "Jalan kaki"],
    rationale: "Pria mau nonton film di bioskop baru. Wanita naik bus minggu lalu, jalanan macet. Pria pikir naik kereta lebih baik meski harus jalan ke stasiun. Wanita bilang naik sepeda cuma 10 menit, dan jalan kaki juga dekat. Pria memutuskan jalan kaki saja karena cuaca bagus. Jawaban D.",
  },

  // ═══════════════════════════════════════
  //  問題4 (Problem 4) — order_index 412–414
  // ═══════════════════════════════════════

  // Q5 (412) ans=C — why is the person angry?
  412: {
    questionTranslation: "Seseorang sedang marah. Mengapa orang tersebut marah?",
    optionTranslations: ["Karena izin tidak masuk kerja besok", "Karena tidak mengerti bahasa Jepang dengan baik", "Karena tidak bilang izin tidak masuk lebih awal", "Karena tidak menyalin dokumen"],
    rationale: "Seseorang dimarahi. Alasannya adalah tidak memberitahu izin tidak masuk (休む) lebih awal (早く言わなかった). Pilihan A tentang izin besok, B tentang bahasa Jepang, D tentang tidak menyalin dokumen — semuanya bukan alasan utama. Jawaban C.",
  },

  // Q6 (413) ans=A — when does the conversation take place?
  413: {
    questionTranslation: "Kapan percakapan ini terjadi?",
    optionTranslations: ["Musim semi", "Musim panas", "Musim gugur", "Musim dingin"],
    rationale: "Berdasarkan percakapan yang didengar, konteks waktu menunjukkan musim semi (春). Jawaban A.",
  },

  // Q7 (414) ans=C — who made/prepared it?
  414: {
    questionTranslation: "Siapa yang membuat/menyiapkan itu?",
    optionTranslations: ["Tanaka", "Kepala seksi (課長)", "Adik perempuan Tanaka", "Adik perempuan kepala seksi"],
    rationale: "Dalam percakapan, saat ditanya siapa yang membuat/menyiapkan, jawabannya adalah adik perempuan Tanaka (田中の妹). Bukan Tanaka sendiri, bukan kepala seksi, dan bukan adik perempuan kepala seksi. Jawaban C.",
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
