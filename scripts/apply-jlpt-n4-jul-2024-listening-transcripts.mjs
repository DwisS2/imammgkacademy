import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n4-mock-test-july-2024/";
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
console.log("Found " + rows.length + " questions for jul-2024 N4");

const overrides = {

  // ── PROBLEM 1 ──

  // Q1 (951) ans=B
  951: {
    questionTranslation: "Setelah kelas, seorang mahasiswi asing sedang berbicara dengan gurunya. Kapan dia akan pergi ke ruang guru?",
    optionTranslations: ["Istirahat siang hari ini", "Sore hari ini", "Istirahat siang besok", "Sore hari besok"],
    rationale: "Mahasiswi ingin bertanya tentang tata bahasa yang dipelajari kemarin. Guru bilang sebentar lagi ada kelas berikutnya dan bertanya apakah istirahat siang bisa. Mahasiswi menjawab dia lupa membawa buku teks kelas sore ke sekolah, jadi istirahat siang dia harus pulang untuk mengambilnya, tapi besok juga tidak apa-apa. Guru berkata besok tidak ada waktu, jadi minta mahasiswi datang sore ini setelah kelas sore. Mahasiswi setuju. Jadi jawabannya adalah B: sore hari ini.",
  },

  // Q2 (952) ans=D
  952: {
    questionTranslation: "Di universitas, seorang mahasiswi dan mahasiswa sedang berbicara. Pakaian seperti apa yang akan dipakai mahasiswa saat pertemuan studi?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Mahasiswi meminta Yamamoto bertugas di resepsionis pertemuan studi besok. Yamamoto bertanya apakah harus pakai jas — dia tidak punya dasi. Mahasiswi menjawab dasi tidak diperlukan. Karena dingin, jaket diperlukan, tapi karena juga akan membantu mengangkat barang, sesuatu yang mudah bergerak seperti kardigan lebih baik daripada jaket jas. Jadi Yamamoto akan memakai kardigan (pilihan 4). Jawaban D.",
  },

  // Q3 (953) ans=C
  953: {
    questionTranslation: "Di klub olahraga, resepsionis dan pria sedang berbicara. Di mana wanita akan menempel pengumuman pesta setelah ini?",
    optionTranslations: ["Resepsionis", "Kolam renang", "Di dalam lift", "Ruang kelas dansa"],
    rationale: "Pengumuman pesta hanami sudah dipasang di resepsionis sejak minggu lalu, tapi banyak pelanggan yang tidak tahu. Wanita juga sudah menempel di pintu masuk kolam renang, tapi tetap sedikit yang datang. Pria menyarankan menempel di dalam lift karena orang bisa melihatnya saat naik lift. Wanita setuju ini ide bagus. Jadi pengumuman akan ditempel di dalam lift. Jawaban C.",
  },

  // Q4 (954) ans=C
  954: {
    questionTranslation: "Di sekolah, guru sedang berbicara. Apa yang akan digunakan siswa untuk menulis?",
    optionTranslations: ["Pensil hitam", "Pulpen hitam", "Pulpen merah", "Pulpen biru"],
    rationale: "Guru meminta siswa saling memeriksa pekerjaan kanji teman sebelah. Karena tulisan dengan pensil atau pulpen hitam sulit terlihat, guru menyuruh siswa menggunakan pulpen merah. Jika tidak punya, ada pulpen merah yang bisa dipinjam di meja guru. Jadi siswa akan menggunakan pulpen merah. Jawaban C.",
  },

  // Q5 (955) ans=D
  955: {
    questionTranslation: "Di toko suvenir, pria dan wanita sedang berbicara. Apa yang akan dibeli pria?",
    optionTranslations: ["ア", "イ", "アウ", "イウ"],
    rationale: "Pria ingin membeli suvenir untuk teman yang punya anak perempuan berusia 6 tahun. Wanita menyarankan permen apel karena apel terkenal di daerah sana. Pria setuju tapi juga ingin memberi sesuatu untuk anak kecil. Wanita menyarankan kaos bergambar apel yang dijual di toko itu. Jadi pria akan membeli permen apel (イ) dan kaos apel (ウ) = イウ. Jawaban D.",
  },

  // Q6 (956) ans=A
  956: {
    questionTranslation: "Di rumah, ibu dan anak sedang berbicara. Kue mana yang akan diambil anak untuk tamu?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Ibu meminta Ichiro menyajikan kue untuk tamu. Ichiro bertanya apakah yang bulan besar. Ibu menjawab bukan yang bulan — ambil yang kotak, yang lebih kecil. Kue itu enak, jadi berikan ke tamu. Ichiro setuju dan bertanya apakah dia bisa makan yang bulan besar nanti, lalu ibu mengizinkan. Jadi yang diambil untuk tamu adalah kue kotak kecil (pilihan 1). Jawaban A.",
  },

  // Q7 (957) ans=D
  957: {
    questionTranslation: "Di restoran ramen, pelanggan pria dan pegawai wanita sedang berbicara. Apa yang akan dilakukan pria selanjutnya?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Pria ingin memesan ramen shoyu. Pegawai menyuruhnya membeli tiket ramen dari mesin di luar. Pria bertanya karena mesin di luar tidak menerima uang lembaran 10.000 yen, apakah bisa bayar dengan uang 10.000 yen atau kartu kredit di dalam toko. Pegawai bilang tidak bisa — ada ATM Bank Selatan dua pintu ke sana, tapi jika pakai kartu bank lain ada biaya kecil. Pria bilang tidak apa-apa dan akan ke ATM. Jawaban D.",
  },

  // Q8 (958) ans=A
  958: {
    questionTranslation: "Pria dan wanita sedang berbicara. Di mana wanita akan menempatkan staf untuk memandu orang?",
    optionTranslations: ["アウ", "アエ", "イウ", "イエ"],
    rationale: "Untuk acara olahraga perusahaan minggu depan, mereka mendiskusikan di mana staf harus berdiri. Pria menyarankan di persimpangan pertama setelah keluar stasiun (ア) karena orang mungkin salah jalan. Kemudian di tikungan kedua dekat lapangan olahraga (ウ). Wanita akan meminta dua staf berdiri di kedua titik itu. Jawaban A (アウ).",
  },

  // ── PROBLEM 2 ──

  // Q1 (959) ans=D
  959: {
    questionTranslation: "Seorang wanita sedang menelepon dengan pria dari toko elektronik. Kapan pemasangan AC dijadwalkan ulang?",
    optionTranslations: ["Tanggal 5 jam 2 siang", "Tanggal 5 jam 5 sore", "Tanggal 12 jam 2 siang", "Tanggal 12 jam 5 sore"],
    rationale: "Wanita (Morita) awalnya memesan pemasangan AC tanggal 5 bulan ini jam 2 siang, tapi ada halangan. Pria dari Nishikawa Electric menawarkan minggu berikutnya — tanggal 12 jam 2 siang atau jam 5 sore. Wanita memilih jam 5 sore. Jadi pemasangan dijadwalkan ulang ke tanggal 12 jam 5 sore. Jawaban D.",
  },

  // Q2 (960) ans=B
  960: {
    questionTranslation: "Di rumah, ibu dan anak laki-laki sedang berbicara. Mengapa anak tersebut pergi ke perpustakaan lagi?",
    optionTranslations: ["Karena buku yang dipesan sudah tiba", "Karena ingin mencari syal", "Karena ada buku yang lupa dipinjam", "Karena meninggalkan dokumen"],
    rationale: "Anak baru saja pulang dari perpustakaan mengambil buku yang dipesan. Tapi dia menyadari syal-nya mungkin tertinggal di sana — saat sampai di perpustakaan dia masih memakainya, tapi kepanasan saat mencari materi tugas musim dingin sehingga mungkin syal-nya tertinggal di kursi. Jadi dia pergi lagi untuk mencari syal. Jawaban B.",
  },

  // Q3 (961) ans=A
  961: {
    questionTranslation: "Di universitas, mahasiswi dan mahasiswa asing sedang berbicara. Apa yang mahasiswa asing ingin lakukan pertama kali setelah lulus?",
    optionTranslations: ["Belajar di pascasarjana Jepang", "Melanjutkan belajar di negara sendiri", "Membuat perusahaan di negara sendiri", "Bekerja di perusahaan Jepang"],
    rationale: "Mahasiswa asing (Wang) berkata setelah lulus dia berencana masuk pascasarjana di Jepang untuk belajar perdagangan. Di masa depan dia ingin kembali ke negaranya dan membuat perusahaan perdagangan. Setelah pascasarjana, dia ingin bekerja di perusahaan perdagangan Jepang untuk mendapat pengalaman sebelum pulang. Jadi yang pertama kali dilakukan adalah belajar di pascasarjana Jepang. Jawaban A.",
  },

  // Q4 (962) ans=C
  962: {
    questionTranslation: "Di kantor, pria dan senior wanita sedang berbicara. Mengapa pria tidak bisa pergi ke tukang cukur langganannya?",
    optionTranslations: ["Karena ingin coba tukang cukur lain", "Karena lokasi tokonya jadi jauh", "Karena ramai sehingga tidak bisa reservasi", "Karena biayanya naik"],
    rationale: "Pria sudah pergi ke toko dekat rumah sejak mahasiswa, tapi belakangan tidak bisa reservasi sama sekali. Tukang cukur di situ sangat pandai memotong dan harganya tidak mahal, sehingga diliput TV. Toko jadi terkenal dan ramai pengunjung siang dan malam, reservasi penuh terus. Jadi alasannya adalah ramai sehingga tidak bisa mendapat reservasi. Jawaban C.",
  },

  // Q5 (963) ans=C
  963: {
    questionTranslation: "Di dalam bus, pria dan wanita sedang berbicara. Di halte bus mana pria akan turun?",
    optionTranslations: ["Depan museum seni", "Rumah sakit warga", "Depan SD Sakura", "Departemen store Asahiya"],
    rationale: "Pria ingin ke rumah sakit warga (shimin byouin), tapi wanita menjawab tidak ada halte bernama 'Rumah sakit warga'. Halte terdekat adalah 'Depan SD Sakura'. Urutan halte dari posisi mereka: depan museum seni (sekarang) → departemen store Asahiya (berikutnya) → depan SD Sakura (berikutnya lagi, 2 halte dari sini). Pria konfirmasi 'setelah departemen store Asahiya, ya'. Jawaban C.",
  },

  // Q6 (964) ans=B
  964: {
    questionTranslation: "Di radio, penyiar sedang berbicara. Apa yang penyiar katakan tentang cuaca besok?",
    optionTranslations: ["Hujan seharian", "Cerah seharian", "Pagi cerah, siang hujan", "Pagi hujan, siang cerah"],
    rationale: "Penyiar mengatakan hari ini hujan dan lebih dingin dari kemarin, tapi hujan akan berhenti malam ini. Besok (Jumat) langit akan cerah sepanjang hari. Cuaca cerah bertahan sampai Sabtu pagi, lalu hujan di sore hari. Jadi cuaca besok adalah cerah seharian. Jawaban B.",
  },

  // Q7 (965) ans=D
  965: {
    questionTranslation: "Di kelas bahasa Jepang, guru sedang berbicara. Apa yang TIDAK BOLEH dilakukan saat membaca buku?",
    optionTranslations: ["Hanya membaca buku yang ingin dibaca", "Memilih buku yang mudah dibaca", "Membaca buku lain di tengah jalan", "Mencari arti kata sambil membaca"],
    rationale: "Guru menjelaskan aturan kelas: siswa boleh memilih buku yang ingin dibaca, mulai dari yang mudah. Jika ceritanya bosan, boleh ganti buku di tengah jalan. NAMUN ada aturan penting: meskipun menemukan kata yang tidak dimengerti, JANGAN mencari artinya — terus saja membaca. Kata penting akan diulang-ulang sehingga lama-lama akan dipahami. Jadi yang TIDAK BOLEH dilakukan adalah mencari arti kata sambil membaca. Jawaban D.",
  },

  // ── PROBLEM 3 ──

  // Q1 (966) ans=A
  966: {
    questionTranslation: "Kamu sedang membuat sup dan meminta temanmu mencicipi. Apa yang kamu katakan?",
    optionTranslations: ["1", "2", "3"],
    rationale: "Situasi: kamu sedang membuat sup dan meminta teman mengecek rasanya. Pilihan 1 (Cicipi sedikit, ya) adalah cara yang tepat untuk meminta seseorang mencicipi makanan. Pilihan 2 (Saya akan mengambil sup) bukan permintaan mencicipi. Pilihan 3 (Buat yang enak, ya) tidak masuk akal karena kamu yang membuat sup. Jawaban A.",
  },

  // Q2 (967) ans=C
  967: {
    questionTranslation: "Kamu ada urusan dan akan pulang duluan. Apa yang kamu katakan kepada teman?",
    optionTranslations: ["Saya baru saja sampai rumah", "Hah, kamu sudah mau pergi?", "Saya harus segera pergi"],
    rationale: "Situasi: kamu harus pulang duluan karena ada urusan. Pilihan 3 (Saya harus segera pergi) adalah cara sopan untuk pamit pulang duluan. Pilihan 1 (Saya baru sampai rumah) tidak tepat karena kamu belum pulang. Pilihan 2 (Hah, sudah mau pergi?) adalah respons yang diberikan oleh orang lain, bukan yang kamu katakan. Jawaban C.",
  },

  // Q3 (968) ans=C
  968: {
    questionTranslation: "Kamu ingin duduk. Apa yang kamu katakan?",
    optionTranslations: ["Silakan duduk di kursi itu", "Bagaimana kalau kursi itu?", "Apakah kursi itu kosong?"],
    rationale: "Situasi: kamu ingin duduk dan perlu menanyakan apakah kursi tersedia. Pilihan 3 (Apakah kursi itu kosong?) adalah cara tepat untuk menanyakan ketersediaan tempat duduk. Pilihan 1 (Silakan duduk di kursi itu) adalah menyuruh orang lain duduk. Pilihan 2 (Bagaimana kalau kursi itu?) tidak jelas konteksnya. Jawaban C.",
  },

  // Q4 (969) ans=B
  969: {
    questionTranslation: "Temanmu sedang membaca buku di kelas yang gelap. Apa yang kamu katakan?",
    optionTranslations: ["Bolehkah saya matikan lampu?", "Mau saya nyalakan lampu?", "Lampunya masih menyala"],
    rationale: "Situasi: teman membaca di kelas gelap. Pilihan 2 (Mau saya nyalakan lampu?) adalah tawaran yang tepat untuk membantu teman yang kesulitan melihat karena gelap. Pilihan 1 (Matikan lampu) justru akan memperburuk keadaan. Pilihan 3 (Lampu masih menyala) tidak relevan karena memang gelap. Jawaban B.",
  },

  // Q5 (970) ans=A
  970: {
    questionTranslation: "Catatan yang kamu tinggalkan di meja hilang. Apa yang kamu katakan?",
    optionTranslations: ["Apakah kamu tahu catatan yang ada di sini?", "Apakah kamu punya sesuatu untuk dicatat?", "Bagian mana dari catatanku yang kamu lihat?"],
    rationale: "Situasi: memo di meja hilang dan kamu ingin mencarinya. Pilihan 1 (Apakah kamu tahu catatan yang ada di sini?) adalah cara tepat untuk bertanya kepada orang lain apakah mereka tahu tentang memo yang hilang. Pilihan 2 (Apakah punya sesuatu untuk dicatat?) tidak relevan. Pilihan 3 (Bagian mana yang kamu lihat?) terkesan menuduh. Jawaban A.",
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