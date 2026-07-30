import fs from "node:fs";
import postgres from "postgres";

const TEST_URL = "https://nihonez.com/jlpt-test/jlpt-n5-mock-test-december-2012/";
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
console.log(`Found ${rows.length} questions for N5 Dec 2012 Listening`);

// Build overrides keyed by order_index
const overrides = {

  // ── PROBLEM 1 (Q272-Q278) ──

  // Q1 (272) ans=B — Cup: "small cup's neighbor" (white cup)
  272: {
    questionTranslation: "Pria dan wanita berbicara. Pria akan mengambil yang mana?",
    optionTranslations: ["Gambar 1: Cangkir tertentu", "Gambar 2: Cangkir putih di sebelah cangkir kecil", "Gambar 3: Cangkir lain", "Gambar 4: Cangkir lain"],
    rationale: "Wanita bilang 'Tolong ambil cangkir putih itu.' Pria tanya 'Yang mana?' Wanita menjawab 'Yang di sebelah cangkir kecil.' Jawaban B.",
  },

  // Q2 (273) ans=B — Student brings postcards + pen
  273: {
    questionTranslation: "Di kelas, guru berbicara. Apa yang harus dibawa mahasiswa besok?",
    optionTranslations: ["Gambar 1: Barang lain", "Gambar 2: Kartu pos dan pulpen", "Gambar 3: Barang lain", "Gambar 4: Barang lain"],
    rationale: "Guru bilang besok latihan menulis kartu pos, jadi bawa kartu pos. Pensil tidak perlu, harus pakai pulpen. Jadi yang dibawa: kartu pos + pulpen. Jawaban B.",
  },

  // Q3 (274) ans=C — Turn off AC + electricity (TEXT options)
  274: {
    questionTranslation: "Di kantor, wanita dan pria berbicara. Apa yang dimatikan pria?",
    optionTranslations: ["TV dan AC", "TV dan listrik", "AC dan listrik", "TV, AC, dan listrik"],
    rationale: "Wanita bilang pekerjaan hari ini sudah selesai, ayo pulang. Pria bilang TV sudah dimatikan. Wanita minta matikan AC. Pria juga diminta matikan listrik. Jadi yang dimatikan pria: AC + listrik. Jawaban C.",
  },

  // Q4 (275) ans=C — Cooking class: cut meat (PICTURE)
  275: {
    questionTranslation: "Di kelas memasak, guru wanita dan mahasiswa pria berbicara. Apa yang akan segera dilakukan mahasiswa pria?",
    optionTranslations: ["Gambar 1: Memotong sayuran", "Gambar 2: Memasak nasi", "Gambar 3: Memotong daging", "Gambar 4: Mencuci piring"],
    rationale: "Guru bilang 'Ayo buat kari.' Mahasiswa menawarkan memotong sayuran. Guru menjawab 'Bukan sayuran, tolong potong daging.' Jadi mahasiswa akan memotong daging. Jawaban C.",
  },

  // Q5 (276) ans=D — Hospital: Tuesday 3:30pm (TEXT options)
  276: {
    questionTranslation: "Di rumah sakit, dokter dan pasien wanita berbicara. Kapan wanita datang ke rumah sakit minggu depan?",
    optionTranslations: ["Senin jam 3", "Senin jam 3:30", "Selasa jam 3", "Selasa jam 3:30"],
    rationale: "Dokter bilang 'Datang lagi Senin jam 3.' Wanita bilang 'Senin sibuk.' Dokter menawarkan Selasa. Wanita setuju. Dokter bilang 'Datang jam 3:30.' Jadi: Selasa jam 3:30. Jawaban D.",
  },

  // Q6 (277) ans=B — Post office: next to restaurant (PICTURE)
  277: {
    questionTranslation: "Pria dan wanita berbicara. Ke mana pria akan pergi?",
    optionTranslations: ["Gambar 1: Lokasi lain", "Gambar 2: Kantor pos (di sebelah restoran)", "Gambar 3: Lokasi lain", "Gambar 4: Lokasi lain"],
    rationale: "Pria tanya jalan ke kantor pos. Wanita menjelaskan: ada toko buku, di sebelah kiri toko buku ada restoran, di sebelah restoran ada kantor pos (antara restoran dan bank). Jawaban B.",
  },

  // Q7 (278) ans=C — Classroom moved to 3rd floor (TEXT options)
  278: {
    questionTranslation: "Di universitas, mahasiswa pria dan wanita berbicara. Mahasiswa pria akan pergi ke mana?",
    optionTranslations: ["Kelas lantai 1", "Kelas lantai 2", "Kelas lantai 3", "Kelas lantai 4"],
    rationale: "Mahasiswa bilang dia ke kelas lantai 2 tapi kosong. Wanita bilang 'Mulai minggu ini pindah ke lantai 3, tepat di atas kelas minggu lalu.' Mahasiswa bilang 'Minggu lalu saya tidak masuk, jadi tidak tahu.' Jawaban C (kelas lantai 3).",
  },

  // ── PROBLEM 2 (Q279-Q284) ──

  // Q1 (279) ans=B — Fruits: apple + orange (PICTURE)
  279: {
    questionTranslation: "Wanita dan pria berbicara. Buah apa yang mereka gunakan?",
    optionTranslations: ["Gambar 1: Buah lain", "Gambar 2: Apel dan jeruk", "Gambar 3: Buah lain", "Gambar 4: Buah lain"],
    rationale: "Mereka membuat jus buah. Pria tanya apel, wanita bilang suka. Wanita bilang ada jeruk juga. Pria bilang masukkan keduanya. Pria tanya pisang, wanita bilang tidak ada. Jadi: apel + jeruk. Jawaban B.",
  },

  // Q2 (280) ans=D — Drink: cold tea (TEXT options)
  280: {
    questionTranslation: "Wanita dan pria berbicara. Apa yang diminum pria?",
    optionTranslations: ["Kopi panas", "Kopi dingin", "Teh panas", "Teh dingin"],
    rationale: "Wanita menawarkan kopi atau teh. Pria minta kopi atau teh. Wanita bilang ada teh yang diberikan teman kemarin, enak. Pria mau minum. Wanita tanya panas atau dingin. Pria minta yang dingin. Jawaban D (teh dingin).",
  },

  // Q3 (281) ans=D — Woman's child: drawing under tree (PICTURE)
  281: {
    questionTranslation: "Di taman, pria dan wanita berbicara. Anak wanita yang mana?",
    optionTranslations: ["Gambar 1: Anak lain", "Gambar 2: Anak lain", "Gambar 3: Anak di dekat kolam", "Gambar 4: Anak laki-laki menggambar di bawah pohon"],
    rationale: "Pria bilang hari ini banyak anak, ada yang baca buku dan menggambar. Wanita bilang anaknya juga sedang menggambar. Pria tanya 'Anak laki-laki di dekat kolam?' Wanita menjawab 'Bukan, sedang menggambar di bawah pohon.' Jawaban D.",
  },

  // Q4 (282) ans=C — Meet at cafeteria (TEXT options)
  282: {
    questionTranslation: "Di sekolah, mahasiswi dan mahasiswa berbicara. Di mana mereka bertemu?",
    optionTranslations: ["Bioskop", "Di depan gerbang", "Kantin", "Kelas"],
    rationale: "Mahasiswi mengajak nonton film. Mahasiswa setuju. Mahasiswi ajak ketemu jam 2 di depan gerbang. Mahasiswa bilang kelas sampai jam 2:30. Mahasiswi bilang 'Saya tunggu di kantin.' Mahasiswa bilang oke. Jawaban C (kantin).",
  },

  // Q5 (283) ans=A — Start from page 17 (TEXT options)
  283: {
    questionTranslation: "Guru wanita dan mahasiswa pria berbicara. Minggu depan mulai dari halaman berapa?",
    optionTranslations: ["Halaman 17", "Halaman 18", "Halaman 19", "Halaman 20"],
    rationale: "Guru bilang minggu depan mulai dari halaman 20. Mahasiswa bilang halaman 18 dan 19 belum selesai. Guru bilang itu latihan, pelajari sendiri. Mahasiswa bilang halaman 17 sangat sulit, minta diajarkan lagi. Guru setuju: 'Oke, halaman 17 dulu baru halaman 20.' Jawaban A (halaman 17).",
  },

  // Q6 (284) ans=A — Library Saturday: 9am-6pm (TEXT options)
  284: {
    questionTranslation: "Di perpustakaan, pria berbicara kepada mahasiswa asing. Perpustakaan buka jam berapa sampai jam berapa hari Sabtu?",
    optionTranslations: ["Jam 9 pagi - jam 6 sore", "Jam 9 pagi - jam 10 malam", "Jam 10 pagi - jam 6 sore", "Jam 10 pagi - jam 10 malam"],
    rationale: "Pria bilang perpustakaan buka jam 9 pagi dan tutup jam 10 malam. Tapi Sabtu dan Minggu tutup jam 6 sore. Jadi Sabtu: jam 9 pagi - jam 6 sore. Jawaban A.",
  },

  // ── PROBLEM 3 (Q285-Q289) ──

  // Q1 (285) ans=A — Friend's birthday: "Congratulations" (PICTURE)
  285: {
    questionTranslation: "Hari ini ulang tahun teman. Apa yang Anda katakan?",
    optionTranslations: ["おめでとう (Selamat)", "どうぞよろしく (Mohon bantuannya)", "どういたしまして (Sama-sama)"],
    rationale: "Hari ini ulang tahun teman. Pilihan 1「おめでとう」= selamat (tepat). Pilihan 2「どうぞよろしく」= mohon bantuannya (tidak tepat). Pilihan 3「どういたしまして」= sama-sama (tidak tepat). Jawaban A.",
  },

  // Q2 (286) ans=B — Want hot tea: "Do you have hot tea?" (PICTURE)
  286: {
    questionTranslation: "Anda ingin membeli teh panas. Apa yang Anda katakan?",
    optionTranslations: ["Silakan minum teh panas", "Apakah ada teh panas?", "Tolong belikan teh panas"],
    rationale: "Anda ingin membeli teh panas. Pilihan 1「あついお茶をどうぞ」= silakan minum teh panas (memberi, bukan meminta). Pilihan 2「あついお茶はありますか」= apakah ada teh panas? (tepat, menanyakan ketersediaan). Pilihan 3「あついお茶を買ってください」= tolong belikan (kurang sopan). Jawaban B.",
  },

  // Q3 (287) ans=C — Talk to class: "Please listen" (PICTURE)
  287: {
    questionTranslation: "Anda ingin berbicara di depan kelas. Apa yang Anda katakan?",
    optionTranslations: ["Anda mau bicara?", "Baik, ya", "Tolong dengarkan"],
    rationale: "Anda ingin berbicara kepada teman-teman sekelas. Pilihan 1「話しますか」= apakah Anda mau bicara? (tidak tepat). Pilihan 2「わかりましたね」= sudah paham ya (tidak tepat). Pilihan 3「聞いてください」= tolong dengarkan (tepat, meminta perhatian). Jawaban C.",
  },

  // Q4 (288) ans=C — Choose restaurant: "Which restaurant is good?" (PICTURE)
  288: {
    questionTranslation: "Anda ingin makan siang dengan teman. Anda memilih restoran. Apa yang Anda katakan?",
    optionTranslations: ["Siapa yang makan bersama?", "Kapan ke restoran?", "Restoran mana yang bagus?"],
    rationale: "Anda dan teman ingin makan siang bersama. Pilihan 1「誰と食べますか」= siapa yang makan? (tidak relevan). Pilihan 2「いつ店に行きますか」= kapan ke restoran? (bukan untuk memilih). Pilihan 3「どの店がいいですか」= restoran mana yang bagus? (tepat, meminta saran). Jawaban C.",
  },

  // Q5 (289) ans=A — Friend has lots of luggage: "Shall I carry?" (PICTURE)
  289: {
    questionTranslation: "Teman membawa banyak barang. Apa yang Anda katakan?",
    optionTranslations: ["Mau saya bawakan?", "Anda tidak mau bawa?", "Tolong bawa ini"],
    rationale: "Teman membawa banyak barang. Pilihan 1「持ちましょうか」= mau saya bawakan? (tepat, menawarkan bantuan). Pilihan 2「持ちませんか」= tidak mau bawa? (tidak tepat). Pilihan 3「持ってください」= tolong bawa ini (menyuruh, tidak sopan). Jawaban A.",
  },
};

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
