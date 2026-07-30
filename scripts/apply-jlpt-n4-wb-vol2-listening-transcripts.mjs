import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-practice-workbook-vol-2-published-2018-n4/";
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
console.log("Found " + rows.length + " questions for N4 Practice Workbook Vol.2");

const overrides = {

  // ── PROBLEM 1 ──

  // Q1 (1036) ans=A — bookstore wrapping (picture-based)
  1036: {
    questionTranslation: "Di toko buku, pegawai toko dan seorang wanita berbicara. Apa yang digunakan pegawai toko untuk membungkus buku gambar?",
    optionTranslations: ["Kertas kapal + pita tipis", "Kertas kapal + pita tebal", "Kertas bunga + pita tipis", "Kertas bunga + pita tebal"],
    rationale: "Wanita minta buku gambar dibungkus sebagai hadiah. Ada 2 jenis kertas pembungkus: motif kapal (船の絵) dan motif bunga (花の絵). Wanita pilih kapal. Ada 2 jenis pita: tipis (細い) dan tebal (太い). Wanita pilih pita tipis. Jadi kertas kapal + pita tipis = アウ. Jawaban A.",
  },

  // Q2 (1037) ans=C — return book
  1037: {
    questionTranslation: "Di ruangan guru, mahasiswa pria dan guru berbicara. Sampai kapan mahasiswa pria harus mengembalikan buku?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Mahasiswa pinjam buku. Hari ini tanggal 7. Guru bilang Jumat minggu depan tanggal 23 butuh untuk kuliah, jadi kembalikan sebelum hari itu. Mahasiswa bilang Kamis. Guru koreksi: sebelum Kamis (Rabu), karena guru tidak datang ke sekolah hari Kamis. Jadi kembalikan hari Rabu. Jawaban C.",
  },

  // Q3 (1038) ans=B — elementary school visit
  1038: {
    questionTranslation: "Di sekolah bahasa Jepang, guru berbicara. Apa yang harus dibawa mahasiswa asing ke sekolah dasar?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Minggu depan ke SD Minami untuk mengajar origami. Mahasiswa akan menunjukkan foto tentang negara sendiri — jangan lupa bawa foto. Origami pakai yang sudah ada di SD. Harus lepas sepatu saat masuk gedung, jadi bawa sandal (スリッパ). Makan siang tidak perlu, SD yang menyediakan. Yang dibawa: foto + sandal. Jawaban B.",
  },

  // Q4 (1039) ans=D — what to write (picture-based)
  1039: {
    questionTranslation: "Di sekolah bahasa Jepang, staf kantor dan mahasiswa pria berbicara. Apa yang ditulis mahasiswa pria?",
    optionTranslations: ["Nama + alamat baru + no. telepon + kelas", "Nama + alamat baru + no. telepon", "Alamat baru + no. telepon + kelas", "Nama + alamat baru"],
    rationale: "Kim pindah rumah minggu lalu. Staf minta tulis nama, alamat baru, dan nomor telepon. Kim tanya: nomor telepon juga? Yang berubah hanya alamat. Staf bilang: nomor telepon tidak usah. Kelas juga minggu depan berubah, jangan ditulis. Jadi yang ditulis hanya: nama + alamat baru. Jawaban D (イウ).",
  },

  // Q5 (1040) ans=C — getting documents
  1040: {
    questionTranslation: "Di kantor, wanita dan pria berbicara lewat telepon. Dari mana wanita mengambil dokumen?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Kimura telepon Suzuki, minta ambil dokumen ke ruang rapat. Dokumen ada di laci meja Kimura, di amplop coklat. Awalnya bilang laci ke-2 dari bawah (下から2番目). Lalu dikoreksi: satu laci lebih atas lagi (もう一つ上). Jawaban C.",
  },

  // Q7 (1041) ans=C — where to buy textbook (picture-based, no jpText but covered by transcript)
  1041: {
    questionTranslation: "Di universitas, guru berbicara. Di mana mahasiswa asing di kelas ini membeli buku teks?",
    optionTranslations: ["Toko buku di depan stasiun", "Toko buku di dalam universitas", "Kantor (事務所)", "Di depan kantin"],
    rationale: "Buku teks '日本語1'. Tidak dijual di toko buku depan stasiun maupun di dalam universitas. Guru akan memesan untuk semua mahasiswa. Bayar di kantor (事務所) sebelum kuliah minggu depan dan ambil buku teksnya. Ada juga buku teks dijual di depan kantin, tapi bukan yang ini (namanya mirip, jangan sampai salah). Jawaban C (事務所).",
  },

  // Q8 (1042) ans=A — gym ping pong (picture-based)
  1042: {
    questionTranslation: "Di gedung olahraga kota, pria dan petugas resepsionis berbicara. Apa yang harus dibawa pria ke gedung olahraga hari Minggu depan?",
    optionTranslations: ["Sepatu + uang", "Sepatu + peralatan tenis meja", "Uang + peralatan tenis meja", "Uang saja"],
    rationale: "Pria mau main tenis meja hari Minggu depan. Biaya 300 yen per orang untuk 2 jam. Tulis nama dan waktu pemakaian. Bayar saat menggunakan. Perlu sepatu khusus dalam ruangan (体育館で履く靴). Peralatan tenis meja tersedia di gedung olahraga, bebas pakai. Jadi yang harus dibawa: sepatu + uang. Jawaban A (アイ).",
  },

  // ── PROBLEM 2 ──

  // Q1 (1043) ans=A
  1043: {
    questionTranslation: "Pria dan wanita berbicara. Apa yang wanita katakan dia lakukan bersama temannya kemarin?",
    optionTranslations: ["Makan di dekat laut", "Mendaki gunung", "Berenang di laut", "Jalan-jalan di pantai"],
    rationale: "Cuaca bagus kemarin. Wanita pergi dengan teman ke toko di dekat laut dan makan bersama. Teman dari zaman kuliah, dulu sering mendaki gunung bersama, rencana mau mendaki lagi. Pria tanya: berenang di laut? Tidak, teman ada urusan, setelah makan langsung pulang. Yang dilakukan: makan di dekat laut. Jawaban A.",
  },

  // Q2 (1044) ans=B
  1044: {
    questionTranslation: "Di kelas, guru berbicara kepada siswa. Saat membuat apa siswa akan mengunjungi pabrik?",
    optionTranslations: ["Jus", "Es krim", "Permen", "Kue kering"],
    rationale: "Kunjungan pabrik perusahaan yang terkenal dengan jus. Pabrik juga membuat es krim, permen, dan kue kering. Inginnya melihat pembuatan jus, tapi minggu depan jus sedang tidak dibuat. Jadi siswa akan melihat pembuatan es krim. Setelah kunjungan dapat oleh-oleh kue kering. Jawaban B (es krim).",
  },

  // Q3 (1045) ans=D
  1045: {
    questionTranslation: "Setelah kelas, mahasiswa pria dan wanita berbicara di koridor. Kapan mahasiswa pria akan memberikan surat kepada Yamamoto?",
    optionTranslations: ["Saat Yamamoto masih di kelas", "Saat Yamamoto keluar kelas", "Saat Yamamoto masih di perpustakaan", "Saat Yamamoto keluar perpustakaan"],
    rationale: "Mahasiswa suka Yamamoto, sudah menulis perasaannya di surat tapi tidak bisa memberikan. Pagi di kelas terlalu malu. Saat Yamamoto keluar kelas juga tidak berhasil. Teman sarankan: Yamamoto biasanya 30 menit di perpustakaan setelah kelas. Tapi perpustakaan ramai, malu. Lalu teman bilang: tunggu saat dia keluar saja. Mahasiswa setuju tunggu di luar dan beri surat sendiri. Jawaban D.",
  },

  // Q4 (1046) ans=B
  1046: {
    questionTranslation: "Anda mendengar radio. Apa yang terjadi di Kebun Binatang Sakura pada hari pembukaan?",
    optionTranslations: ["Jam buka lebih awal", "Jam tutup lebih malam", "Siswa SMP gratis masuk", "Tiket lebih murah"],
    rationale: "Radio: Kebun Binatang Sakura buka tanggal 20 (Jumat). Biasanya 10.00-17.00, tapi hari pembukaan buka sampai jam 20.00. Tutup setiap Kamis. Tiket 600 yen, SMP 500 yen, SD ke bawah gratis. Sabtu pertama setiap bulan tiket 300 yen. Hari pembukaan: jam tutup lebih malam dari biasanya (sampai 20.00). Jawaban B.",
  },

  // Q5 (1047) ans=B
  1047: {
    questionTranslation: "Mahasiswi asing dan mahasiswa asing berbicara. Tentang mesin penjual otomatis Jepang, apa yang mengejutkan mahasiswi?",
    optionTranslations: ["Ada di berbagai tempat", "Jenis barang yang dijual banyak", "Bisa bicara", "Uang tidak dicuri"],
    rationale: "Pria kaget mesin penjual ada di mana-mana (taman, rumah sakit, laut). Wanita kaget akan jenisnya. Di negaranya hampir hanya minuman. Di Jepang ada pisang, bunga, bahkan pakaian. Juga ada mesin yang bisa bicara (bahasa Tokyo/Osaka). Uang juga tidak dicuri dari mesin di luar. Yang mengejutkan wanita: jenis barang yang dijual sangat banyak. Jawaban B.",
  },

  // Q6 (1048) ans=D — supermarket egg discount time
  1048: {
    questionTranslation: "Di supermarket, pelanggan dan pegawai toko berbicara. Jam berapa sampai jam berapa waktu telur menjadi murah?",
    optionTranslations: ["Jam 5 sampai jam 5.30", "Jam 5 sampai jam 6", "Jam 5.30 sampai jam 6", "Jam 5.30 sampai jam 6.30"],
    rationale: "Pelanggan lihat di website bahwa hari ini ada promo telur murah. Pegawai menjelaskan layanan itu hanya 1 jam di sore hari (夕方の1時間だけ). Pelanggan tanya jam berapa dan apakah sudah selesai. Pegawai bilang belum, sekarang baru jam 5 (今ちょうど5時ですから), jadi masih 30 menit lagi sampai mulai. Artinya promo mulai jam 5.30. Karena durasinya 1 jam, maka promo berlangsung dari jam 5.30 sampai jam 6.30. Jawaban D.",
  },

  // Q7 (1049) ans=C
  1049: {
    questionTranslation: "Di kantor, wanita dan pria berbicara tentang tempat melihat bunga (hanami). Mengapa pria bilang Taman Timur bagus?",
    optionTranslations: ["Banyak toko makanan", "Ada festival dan ramai", "Bisa lihat sakura dari perahu", "Bisa jalan kaki dari kantor"],
    rationale: "Sabtu setelah kerja, mau hanami. Taman Utara terkenal tapi sangat ramai, banyak toko makanan sampai susah jalan. Taman Timur juga ramai tapi ada kolam, bisa naik perahu dan lihat sakura (舟に乗って桜が見られる). Dari kantor naik bus 15 menit. Pria pilih Taman Timur karena bisa lihat sakura dari perahu. Jawaban C.",
  },

  // ── PROBLEM 3 ──

  // Q1 (1050) ans=B
  1050: {
    questionTranslation: "Teman memakai kalung yang lucu. Anda ingin tahu di mana dia membelinya. Apa yang Anda katakan?",
    optionTranslations: ["Toko mana yang akan kamu beli?", "Itu dibeli di mana?", "Beritahu apakah sudah dibeli atau belum."],
    rationale: "Ingin tahu di mana teman membeli kalung. Pilihan 1「どの店で買うつもりですか」= toko mana yang akan dibeli (belum beli, tidak tepat). Pilihan 2「それはどこで買ったんですか」= itu dibeli di mana (sudah dibeli, tepat). Pilihan 3「買ったかどうか教えてください」= tanya apakah sudah dibeli (tidak tepat). Jawaban B.",
  },

  // Q2 (1051) ans=B
  1051: {
    questionTranslation: "Penghapus jatuh di bawah meja. Anda ingin teman mengambilkannya. Apa yang Anda katakan?",
    optionTranslations: ["Aku ambilkan penghapumu ya?", "Maaf, tolong ambilkan penghapus?", "Hei, katanya penghapus jatuh."],
    rationale: "Ingin teman mengambilkan penghapus. Pilihan 1「消しゴムを取ってあげようか」= saya ambilkan untukmu (menawarkan, bukan meminta). Pilihan 2「消しゴムを拾ってくれる？」= tolong ambilkan/pungutkan (meminta tolong, tepat). Pilihan 3「消しゴムが落ちたそうだよ」= katanya penghapus jatuh (memberitahu saja). Jawaban B.",
  },

  // Q3 (1052) ans=A
  1052: {
    questionTranslation: "Di dalam elevator. Setelah orang lain turun, Anda juga akan turun. Apa yang Anda katakan?",
    optionTranslations: ["Silakan duluan.", "Saya ke depan.", "Tolong nanti ya."],
    rationale: "Di elevator, orang lain sudah turun, kita juga mau turun. Pilihan 1「どうぞお先に」= silakan duluan (sopan, tepat). Pilihan 2「前へ行きます」= saya ke depan (aneh dalam konteks elevator). Pilihan 3「あとでお願いします」= tolong nanti (tidak cocok). Jawaban A.",
  },

  // Q4 (1053) ans=C
  1053: {
    questionTranslation: "Teman lupa menutup tasnya. Apa yang Anda katakan?",
    optionTranslations: ["Tasnya dibuka ya (menyuruh buka).", "Tasnya masih tertutup.", "Tasnya terbuka."],
    rationale: "Teman lupa menutup tas. Pilihan 1「かばんを開けておいてね」= tolong buka tasnya (menyuruh buka, bukan memberitahu). Pilihan 2「かばんが閉まったままだよ」= tas masih tertutup (bertentangan dengan fakta). Pilihan 3「かばんが開いているよ」= tasnya terbuka (memberitahu teman bahwa tas terbuka, tepat). Jawaban C.",
  },

  // Q5 (1054) ans=B
  1054: {
    questionTranslation: "Anda ingin tahu cara membaca sesuatu. Apa yang Anda katakan?",
    optionTranslations: ["Bagaimana cara menulisnya?", "Apa yang tertulis di situ?", "Apa yang harus ditulis?"],
    rationale: "Ingin tahu cara membaca. Pilihan 1「どうやって書いたんですか」= bagaimana cara menulis (tentang menulis, bukan membaca). Pilihan 2「何と書いてあるんですか」= apa yang tertulis di situ / bagaimana dibaca (tepat). Pilihan 3「何を書いておきましょうか」= apa yang harus ditulis (tentang menulis). Jawaban B.",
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
