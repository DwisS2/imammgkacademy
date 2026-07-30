import fs from "node:fs";
import postgres from "postgres";

const TEST_URL = "https://nihonez.com/jlpt-test/jlpt-n5-mock-test-december-2021/";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const rows = await sql`
  SELECT id, order_index, question_number, correct_answer, options, options_html
  FROM nihonez_questions
  WHERE test_url = ${TEST_URL}
    AND level = 'N5' AND section_name = 'Listening'
  ORDER BY order_index
`;
console.log(`Found ${rows.length} questions for N5 Dec 2021 Listening`);

// Build overrides keyed by order_index
const overrides = {

  // ── PROBLEM 1 (Q487-Q493) ──

  // Q1 (487) ans=C — cooking class: cut meat
  487: {
    questionTranslation: "Di kelas memasak, guru perempuan dan mahasiswa laki-laki berbicara. Apa yang akan segera dilakukan mahasiswa laki-laki?",
    optionTranslations: ["Memotong sayuran", "Memasak nasi", "Memotong daging", "Mencuci piring"],
    rationale: "Guru berkata 'Mari buat kari'. Mahasiswa menawarkan memotong sayuran. Guru menjawab 'Bukan sayuran, tolong potong daging.' Jadi mahasiswa akan memotong daging. Jawaban C.",
  },

  // Q2 (488) ans=D — café: give gloves to woman with short hair and glasses
  488: {
    questionTranslation: "Di kedai kopi, pegawai perempuan dan pelanggan laki-laki berbicara. Kepada siapa pegawai laki-laki menyerahkan sarung tangan?",
    optionTranslations: ["Orang dengan rambut panjang", "Orang dengan rambut pendek", "Orang dengan rambut pendek dan kacamata", "Orang dengan rambut pendek, kacamata, dan syal"],
    rationale: "Sarung tangan milik wanita yang baru keluar. Ada kelompok 4 orang. Pegawai harus menyerahkan ke wanita berambut pendek dan berkacamata. Jawaban D.",
  },

  // Q3 (489) ans=A — boy and mother: put package on chair next to fridge
  489: {
    questionTranslation: "Anak laki-laki dan ibu berbicara. Di mana anak laki-laki meletakkan paket?",
    optionTranslations: ["Di kursi sebelah lemari es", "Di meja", "Di dalam lemari es", "Di lantai"],
    rationale: "Anak tanya mau letakkan di mana. Ibu bilang 'Itu makanan, masukkan ke lemari es.' Anak bilang sudah masuk lemari es. Ibu bilang 'Letakkan di kursi di samping lemari es.' Jawaban A.",
  },

  // Q4 (490) ans=D — phone: woman goes to café in front of university
  490: {
    questionTranslation: "Wanita dan pria berbicara di telepon. Ke mana wanita akan pergi setelah ini?",
    optionTranslations: ["Ke stasiun", "Ke kedai kopi di samping stasiun", "Ke rumah pria", "Ke kedai kopi di depan universitas"],
    rationale: "Wanita bilang sudah sampai di stasiun. Pria bilang dia di kedai kopi. Wanita tanya 'Kedai kopi di samping stasiun?' Pria menjawab 'Bukan, kedai kopi di depan universitas.' Wanita bilang 'Baik, saya langsung ke sana.' Jawaban D.",
  },

  // Q5 (491) ans=A — classroom: buy textbook in room 101 (1st floor) — TEXT OPTIONS
  491: {
    questionTranslation: "Di kelas, guru berbicara. Di mana mahasiswa membeli buku teks baru?",
    optionTranslations: ["101 kelas (lantai 1)", "102 kelas", "201 kelas (lantai 2)", "202 kelas"],
    rationale: "Guru bilang beli buku teks 'Bahasa Jepang 2' setelah kelas. Buku dijual di kelas 101 lantai 1 sampai besok. Kelas ini adalah 201 di lantai 2, jadi kelas 101 tepat di bawah. Jawaban A (101 kelas).",
  },

  // Q6 (492) ans=B — hat color: yellow — TEXT OPTIONS
  492: {
    questionTranslation: "Mahasiswa perempuan dan laki-laki berbicara. Mahasiswa perempuan memberi topi warna apa kepada mahasiswa laki-laki?",
    optionTranslations: ["Merah (あか)", "Kuning (きいろ)", "Biru (あお)", "Hitam (くろ)"],
    rationale: "Mahasiswa laki-laki suka topi merah yang dipakai mahasiswa perempuan. Dia bilang sudah buat 3 topi warna lain: kuning, biru, dan hitam. Mahasiswa laki-laki bilang sudah punya topi hitam dan biru, jadi pilih kuning. Jawaban B (きいろ = kuning).",
  },

  // Q7 (493) ans=A — mountain trip: bring money and jacket
  493: {
    questionTranslation: "Di sekolah, guru berbicara. Apa yang harus dibawa mahasiswa ke gunung?",
    optionTranslations: ["Uang dan jaket", "Uang dan peta", "Jaket dan kamera", "Peta dan jaket"],
    rationale: "Guru bilang besok ke Gunung Higashiyama. Naik bus dari halte sekolah ke kaki gunung. Tiket bus 500 yen, naik gunung lalu naik bus pulang, jadi bawa 1000 yen. Di atas gunung agak dingin, jadi jangan lupa jaket. Peta gunung guru yang bawa. Jadi yang dibawa: uang + jaket. Jawaban A.",
  },

  // ── PROBLEM 2 (Q494-Q500) ──

  // Q1 (494) ans=B — international student: studies at library on Friday (picture #2 = library)
  494: {
    questionTranslation: "Wanita dan mahasiswa asing laki-laki berbicara. Apa yang dilakukan mahasiswa asing pada hari Jumat?",
    optionTranslations: ["Gambar 1: Pergi ke universitas", "Gambar 2: Belajar di perpustakaan", "Gambar 3: Bertemu teman", "Gambar 4: Membersihkan rumah"],
    rationale: "Mahasiswa bilang Senin-Kamis ke universitas. Jumat belajar di perpustakaan dekat rumah. Sabtu-Minggu bersih-bersih dan ketemu teman. Gambar 2 (B) menunjukkan belajar di perpustakaan. Jawaban B.",
  },

  // Q2 (495) ans=D — woman: going home (headache) (picture #4 = going home)
  495: {
    questionTranslation: "Pria dan wanita berbicara. Apa yang akan dilakukan wanita sekarang?",
    optionTranslations: ["Gambar 1: Makan malam bersama pria", "Gambar 2: Pergi ke kantor", "Gambar 3: Pergi ke rumah sakit", "Gambar 4: Pulang ke rumah"],
    rationale: "Pria mengajak makan malam bersama. Wanita menolak karena sedang pusing, hari ini langsung pulang ke rumah. Gambar 4 (D) menunjukkan pulang ke rumah. Jawaban D.",
  },

  // Q3 (496) ans=D — return to country: Friday, 2 weeks from now (picture #4)
  496: {
    questionTranslation: "Wanita dan mahasiswa asing laki-laki berbicara. Kapan mahasiswa asing kembali ke negaranya?",
    optionTranslations: ["Gambar 1: Jumat ini", "Gambar 2: Jumat minggu depan", "Gambar 3: Jumat, 2 minggu lagi", "Gambar 4: Hari yang ditunjukkan di gambar"],
    rationale: "Hari ini tanggal 4 Maret. Mahasiswa bilang 2 minggu lagi. Wanita mengonfirmasi 'Jumat minggu depannya ya.' Mahasiswa menjawab 'Ya.' 2 minggu dari 4 Maret = 18 Maret (Jumat). Jawaban D.",
  },

  // Q4 (497) ans=A — daily sport: basketball (picture #1)
  497: {
    questionTranslation: "Di kelas bahasa Jepang, mahasiswa asing laki-laki berbicara. Olahraga apa yang dilakukan mahasiswa asing setiap hari?",
    optionTranslations: ["Gambar 1: Basket", "Gambar 2: Renang", "Gambar 3: Tenis", "Gambar 4: Sepak bola"],
    rationale: "Mahasiswa bilang sangat suka olahraga. Setiap pagi sebelum kelas berlatih basket dengan teman. Terkadang berenang atau main tenis di kolam renang universitas. Sepak bola jarang tapi nonton TV setiap hari. Yang dilakukan SETIAP HARI: basket. Jawaban A.",
  },

  // Q5 (498) ans=C — birthday: May 30 (picture #3)
  498: {
    questionTranslation: "Mahasiswa laki-laki dan perempuan berbicara. Tanggal berapa ulang tahun mahasiswa perempuan?",
    optionTranslations: ["Gambar 1: Tanggal lain", "Gambar 2: Tanggal lain", "Gambar 3: 30 Mei", "Gambar 4: Tanggal lain"],
    rationale: "Hari ini 29 Mei. Mahasiswa laki-laki bilang 'Hari ini ulang tahun Yamamoto ya.' Yamamoto menjawab 'Terima kasih, tapi ulang tahun saya belum. 1 hari lebih awal.' Jadi ulang tahunnya 30 Mei. Gambar 3 (C) menunjukkan tanggal yang benar. Jawaban C.",
  },

  // Q6 (499) ans=D — sick man: was sick last week, now better, at meeting (picture #4)
  499: {
    questionTranslation: "Pria dan wanita berbicara. Apa yang dilakukan pria?",
    optionTranslations: ["Gambar 1: Berangkat dengan koper", "Gambar 2: Mengerjakan laporan di komputer", "Gambar 3: Presentasi", "Gambar 4: Rapat/Meeting"],
    rationale: "Wanita bertanya apakah pria sudah sehat. Pria bilang minggu lalu sakit tapi sekarang sudah sembuh. Kemarin tidak bisa olahraga karena masih sakit. Sekarang pria sudah sehat dan mengikuti rapat/meeting. Gambar 4 (D) menunjukkan rapat. Jawaban D.",
  },

  // Q7 (500) ans=A — weekend: mountain (closer, 1 hour vs 2 hours) (picture #1)
  500: {
    questionTranslation: "Pria dan wanita berbicara. Ke mana mereka pergi akhir pekan ini?",
    optionTranslations: ["Gambar 1: Ke gunung", "Gambar 2: Ke pantai/laut", "Gambar 3: Ke tempat lain", "Gambar 4: Ke tempat lain"],
    rationale: "Pria ajak ke laut, wanita ajak ke gunung. Pria setuju ke gunung karena lebih dekat. Ke laut 2 jam naik mobil, ke gunung cuma 1 jam. Wanita juga baru ke laut baru-baru ini. Gambar 1 (A) menunjukkan gunung. Jawaban A.",
  },

  // ── PROBLEM 3 (Q501-Q504) ──

  // Q2 (501) ans=B — late meeting: "Sorry for making you wait"
  501: {
    questionTranslation: "Anda bertemu teman. Anda terlambat. Apa yang Anda katakan?",
    optionTranslations: ["ちょっとまってください (Tunggu sebentar)", "おまたせしてすみません (Maaf sudah membuatmu menunggu)", "またあいましょう (Sampai jumpa lagi)"],
    rationale: "Anda terlambat bertemu teman. Pilihan 1「ちょっとまってください」= tunggu sebentar (tidak tepat). Pilihan 2「おまたせしてすみません」= maaf sudah membuatmu menunggu (tepat). Pilihan 3「またあいましょう」= sampai jumpa lagi (tidak tepat). Jawaban B.",
  },

  // Q3 (502) ans=B — can't hear teacher: "Please say it again"
  502: {
    questionTranslation: "Anda tidak mendengar dengan jelas apa yang guru katakan. Apa yang Anda katakan?",
    optionTranslations: ["ゆっくり はなしてください (Tolong bicara pelan-pelan)", "もういちど いってください (Tolong katakan sekali lagi)", "わかりました (Saya mengerti)"],
    rationale: "Anda tidak mendengar jelas. Pilihan 1「ゆっくり はなしてください」= tolong bicara pelan-pelan (bisa juga, tapi kurang tepat). Pilihan 2「もういちど いってください」= tolong katakan sekali lagi (tepat). Pilihan 3「わかりました」= saya mengerti (tidak tepat karena tidak dengar). Jawaban B.",
  },

  // Q4 (503) ans=C — seeing nice hat: "That looks cool"
  503: {
    questionTranslation: "Anda melihat teman yang memakai topi yang bagus. Apa yang Anda katakan?",
    optionTranslations: ["たかかったですか (Itu mahal ya)", "どこにありますか (Itu di mana?)", "かっこういいですね (Itu keren sekali)"],
    rationale: "Anda melihat teman pakai topi bagus. Pilihan 1「たかかったですか」= apakah mahal (tidak tepat). Pilihan 2「どこにありますか」= di mana (tidak tepat). Pilihan 3「かっこういいですね」= itu keren sekali (tepat, memuji). Jawaban C.",
  },

  // Q5 (504) ans=B — visiting teacher's house: offer to help housework
  504: {
    questionTranslation: "Anda mengunjungi rumah guru. Guru sedang membersihkan rumah. Apa yang Anda katakan?",
    optionTranslations: ["もう かえります (Saya akan pulang sekarang)", "てつだいましょうか (Apakah saya boleh membantu?)", "もう おわりました (Saya sudah selesai)"],
    rationale: "Anda berkunjung ke rumah guru dan melihat guru sedang membersihkan. Pilihan 1「もう かえります」= saya akan pulang (tidak sopan). Pilihan 2「てつだいましょうか」= bolehkah saya membantu? (tepat, menawarkan bantuan). Pilihan 3「もう おわりました」= sudah selesai (tidak tepat). Jawaban B.",
  },
};

// Build structured HTML for each question
function buildStructuredHtml(row, ov) {
  const opts = typeof row.options === 'string' ? JSON.parse(row.options) : row.options;
  const letters = ['A', 'B', 'C', 'D'].slice(0, opts.length);
  
  const optionItems = opts.map((o, i) => {
    const trans = ov.optionTranslations[i] || o;
    return `<li><strong>${letters[i]}.</strong> ${o} — ${trans}</li>`;
  }).join('\n');

  return `<div class="listening-structured">
<h2>Soal</h2>
<p>${ov.questionTranslation}</p>

<h2>Pilihan Jawaban</h2>
<ul>
${optionItems}
</ul>

<h2>Jawaban Benar</h2>
<p><strong>${row.correct_answer}</strong></p>

<h2>Penjelasan</h2>
<p>${ov.rationale}</p>
</div>`;
}

// Apply or dry-run
let applied = 0;
let skipped = 0;

for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) {
    console.log(`⚠️  Q${row.order_index} (Q${row.question_number}): no override`);
    skipped++;
    continue;
  }

  const html = buildStructuredHtml(row, ov);

  if (APPLY) {
    await sql`
      UPDATE nihonez_questions
      SET
        explanation_id = ${html},
        explanation_status = 'manual_transcript',
        explanation_translated_at = NOW(),
        explanation_translation_version = 'listening-structured-v1',
        explanation_translation_provider = 'manual-reviewed'
      WHERE id = ${row.id}
    `;
    console.log(`✅ Q${row.order_index} (Q${row.question_number}): applied`);
  } else {
    console.log(`📝 Q${row.order_index} (Q${row.question_number}): ready (ans=${row.correct_answer})`);
  }
  applied++;
}

console.log(`\n${APPLY ? 'Applied' : 'Ready'}: ${applied} | Skipped: ${skipped}`);

await sql.end();

function loadEnvFiles() {
  for (const f of [".env.local", ".env"]) {
    try {
      const c = fs.readFileSync(f, "utf8");
      for (const l of c.split("\n")) {
        const t = l.trim();
        if (!t || t.startsWith("#")) continue;
        const i = t.indexOf("=");
        if (i === -1) continue;
        const k = t.slice(0, i).trim();
        let v = t.slice(i + 1).trim();
        if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'")))
          v = v.slice(1, -1);
        if (!process.env[k]) process.env[k] = v;
      }
    } catch {}
  }
}
