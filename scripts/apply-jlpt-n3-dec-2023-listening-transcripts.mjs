import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n3-mock-test-december-2023/";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const rows = await sql`
  SELECT id, question_number, order_index, correct_answer, options, explanation
  FROM nihonez_questions
  WHERE test_url = ${PACKAGE_URL}
    AND level = 'N3' AND section_name = 'Listening'
  ORDER BY order_index
`;
console.log("Found " + rows.length + " questions for Dec 2023 N3");

const overrides = {
  // ── PROBLEM 1 (orders 1255–1260) ──

  // Q1 (1255) C — Put sweater and stamps in bag
  1255: {
    questionTranslation: "Di rumah, ibu angkat dan mahasiswa laki-laki asing berbicara tentang persiapan perjalanan sekolah. Apa yang akan dimasukkan mahasiswa ke dalam tasnya?",
    optionTranslations: ["A dan I", "A, I, dan U", "A dan U", "I dan U"],
    rationale: "Ibu: bawa sweter (A) dan perangko untuk kartu pos (U). Obat (I) sudah ada di tas. Jadi yang perlu ditambah: sweter dan perangko = AU. Jawaban C.",
  },

  // Q2 (1256) D — Go to bookstore
  1256: {
    questionTranslation: "Di kampus, mahasiswa laki-laki dan mahasiswi berbicara. Apa yang akan dilakukan mahasiswa laki-laki setelah ini?",
    optionTranslations: ["Cari di internet", "Catat resep", "Pinjam buku senior", "Pergi ke toko buku"],
    rationale: "Senior bilang resep dari Mina-sensei ada di buku baru. Mahasiswa: \"そうします\" (Saya lakukan itu) → pergi ke toko buku. Jawaban D.",
  },

  // Q3 (1257) B — Call at 3:30
  1257: {
    questionTranslation: "Di kampus, mahasiswi dan mahasiswa berbicara. Jam berapa mahasiswi akan menelepon?",
    optionTranslations: ["Jam 3", "Jam 3:30", "Jam 4:30", "Jam 5"],
    rationale: "Mahasiswa kelas sampai jam 3, langsung pulang. Usul telepon jam 3:30. Mahasiswi setuju. Mahasiswa kerja paruh waktu jam 5, keluar rumah jam 4:30. Jawaban B (3:30).",
  },

  // Q4 (1258) B — Mop floor and put umbrellas outside (image-based)
  1258: {
    questionTranslation: "Di restoran, pekerja paruh waktu pria dan pegawai wanita berbicara. Apa yang akan dilakukan pria terlebih dahulu?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Hari hujan, sepatu pelanggan basah. Langkah pertama: pel lantai jika basah, lalu letakkan payung pelanggan di luar pintu masuk. Jawaban B.",
  },

  // Q5 (1259) A — Reserve meeting room
  1259: {
    questionTranslation: "Di kantor, wanita dan pria berbicara tentang persiapan rapat besok. Apa yang akan dilakukan wanita terlebih dahulu?",
    optionTranslations: ["Pesan ruang rapat", "Kirim email ke pihak terkait", "Cetak dokumen", "Konfirmasi peserta"],
    rationale: "Wanita: ruang rapat belum ditentukan, sebaiknya Ruang Rapat 1. \"予約してもいいですか?\" (Boleh saya pesan?). Jawaban A.",
  },

  // Q6 (1260) B — Go in front of castle gate
  1260: {
    questionTranslation: "Di dalam bus wisata, pemandu berbicara. Apa yang pertama kali dilakukan wisatawan setelah turun dari bus?",
    optionTranslations: ["Beli tiket di pintu masuk kastil", "Ke depan gerbang kastil", "Tonton video", "Pergi ke restoran"],
    rationale: "Pemandu: setelah turun bus, kumpul di depan gerbang kastil (門の前にお集まりください). Lalu foto bersama. Jawaban B.",
  },

  // ── PROBLEM 2 (orders 1261–1266) ──

  // Q1 (1261) A — Painting by CEO's favorite painter
  1261: {
    questionTranslation: "Di ruang direktur, tamu wanita dan direktur berbicara. Siapa yang melukis lukisan di ruang direktur?",
    optionTranslations: ["Pelukis yang disukai direktur", "Pelukis yang mewakili Jepang", "Direktur itu sendiri", "Putri direktur"],
    rationale: "Direktur mengoleksi lukisan pelukis favoritnya (気に入っている画家). Putri juga melukis tapi dipajang di rumah. Jawaban A.",
  },

  // Q2 (1262) B — Friend coming to pick up forgotten wallet
  1262: {
    questionTranslation: "Di telepon, mahasiswa dan mahasiswi berbicara. Mengapa mahasiswa akan terlambat?",
    optionTranslations: ["Karena ketiduran", "Karena teman mengambil barang tertinggal", "Karena harus temui teman di kafe", "Karena salah turun stasiun"],
    rationale: "Mahasiswa awalnya bilang ketiduran, tapi koreksi: teman menginap semalam, dompet tertinggal, sekarang mau diambil. Jawaban B.",
  },

  // Q3 (1263) B — Learn to wear kimono
  1263: {
    questionTranslation: "Di kampus, mahasiswa dan mahasiswi asing berbicara. Apa yang ingin dilakukan mahasiswi sebelum pulang ke negaranya?",
    optionTranslations: ["Ingin ke onsen", "Ingin belajar pakai kimono", "Ingin belajar masak Jepang", "Ingin naik Shinkansen"],
    rationale: "Mahasiswi: sudah ke onsen dan tempat wisata. Dapat kimono dari teman, ingin bisa memakainya sendiri (自分で着られるようになりたい). Jawaban B.",
  },

  // Q4 (1264) C — Light and comfortable to walk
  1264: {
    questionTranslation: "Di kampus, mahasiswi dan mahasiswa berbicara. Mengapa mahasiswa memilih sepatu ini di toko?",
    optionTranslations: ["Karena sedang tren", "Karena warnanya cocok", "Karena ringan dan nyaman jalan", "Karena harganya murah"],
    rationale: "Mahasiswa: \"履いて歩いてみたら軽くて楽だったんだ\" (Saat dicoba jalan, ringan dan nyaman). Warna sebenarnya tidak disukai (kuning mencolok). Jawaban C.",
  },

  // Q5 (1265) C — Made Japanese friends
  1265: {
    questionTranslation: "Di sekolah bahasa Jepang, mahasiswa asing berpidato. Menurutnya, apa hal terbaik tentang belajar di Jepang?",
    optionTranslations: ["Bisa nonton film Jepang di bioskop", "Bisa kunjungi lokasi syuting film", "Bisa punya teman orang Jepang", "Bisa traveling bersama teman"],
    rationale: "\"もっと嬉しいのは日本人の友達ができたこと\" (Yang lebih membuat senang adalah bisa punya teman orang Jepang). Jawaban C.",
  },

  // Q6 (1266) D — Shops that can't be entered
  1266: {
    questionTranslation: "Di radio, pria pengguna kursi roda berbicara. Apa yang menurutnya mengecewakan saat traveling?",
    optionTranslations: ["Sedikit elevator di stasiun", "Toilet stasiun sulit dipakai", "Kamar hotel tidak nyaman", "Ada toko yang tidak bisa dimasuki"],
    rationale: "Beberapa toko ramen/sushi yang ingin dikunjungi sempit atau hanya ada tangga, tidak bisa dimasuki kursi roda. Jawaban D.",
  },

  // ── PROBLEM 5 (orders 1267–1270) ──

  // Q1 (1267) B — Has to go to hospital
  1267: {
    questionTranslation: "\"Jon, kamu pulang? Tidak ikut kelas berikutnya?\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"今日は病院に行かなくちゃいけなくて\" (Saya harus ke rumah sakit hari ini) — menjelaskan alasan pulang lebih awal. Jawaban B.",
  },

  // Q2 (1268) C — Was it that difficult?
  1268: {
    questionTranslation: "\"Wada-san, buku ekonomi yang kamu pinjamkan, aku sama sekali tidak mengerti.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"そんなに難しかった?\" (Sesulit itu?) — merespons dengan empati terhadap kesulitan teman. Jawaban C.",
  },

  // Q3 (1269) A — Can't eat here
  1269: {
    questionTranslation: "Staf hotel berkata: \"Maaf, mohon tidak makan dan minum di lobi.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"あ、ここで食べちゃいけないんですね\" (Oh, tidak boleh makan di sini ya) — mengakui aturan dengan sopan. Jawaban A.",
  },

  // Q4 (1270) C — Good work today
  1270: {
    questionTranslation: "Bawahan memberitahu atasan: \"Pak, seperti sudah saya kabarkan minggu lalu, hari ini saya permisi duluan.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"ああ。はい。お疲れ様でした\" (Oh, ya. Kerja bagus hari ini) — atasan mengakui bawahan pulang. Jawaban C.",
  },
};

let updated = 0, skipped = 0;
for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) { skipped++; continue; }
  const structuredHtml = buildStructuredHtml(row, ov);
  if (APPLY) {
    await sql`UPDATE nihonez_questions SET explanation_id = ${structuredHtml}, explanation_status = 'manual_transcript', explanation_translated_at = NOW(), explanation_translation_version = 'listening-structured-v1', explanation_translation_provider = 'manual-reviewed' WHERE id = ${row.id}`;
    console.log("✅ Updated order " + row.order_index + " (Q" + row.question_number + ")");
  } else {
    console.log("[DRY] Would update order " + row.order_index + " (Q" + row.question_number + ")");
  }
  updated++;
}
console.log("\n" + (APPLY ? "✅ Applied" : "[DRY RUN]") + " — " + updated + " updated, " + skipped + " skipped");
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
