import fs from "node:fs";
import postgres from "postgres";

const TEST_URL = "https://nihonez.com/jlpt-test/jlpt-n5-mock-test-july-2017/";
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
console.log(`Found ${rows.length} questions for N5 Jul 2017 Listening`);

// Build overrides keyed by order_index
const overrides = {

  // ── PROBLEM 1 (Q430-Q436) ──

  // Q1 (430) ans=B PIC — café, woman wants warm drink
  430: {
    questionTranslation: "Di kedai kopi, wanita dan pria berbicara. Apa yang akan diminum wanita?",
    optionTranslations: ["Gambar 1: Minuman dingin", "Gambar 2: Minuman panas", "Gambar 3: Jus jeruk", "Gambar 4: Es kopi"],
    rationale: "Pria memilih jus jeruk. Wanita bilang sudah minum jus jeruk pagi ini, jadi ingin minuman lain. Pria menawarkan es kopi. Wanita menjawab sudah minum minuman dingin siang ini, jadi ingin yang hangat. Jadi wanita akan minum minuman panas. Jawaban B.",
  },

  // Q2 (431) ans=B PIC — post office, 872 yen
  431: {
    questionTranslation: "Di kantor pos, wanita dan petugas berbicara. Berapa total yang harus dibayar wanita?",
    optionTranslations: ["Gambar 1: 820 yen", "Gambar 2: 872 yen", "Gambar 3: 520 yen", "Gambar 4: 920 yen"],
    rationale: "Wanita membeli 10 perangko masing-masing 82 yen = 820 yen. Lalu 1 kartu pos 52 yen. Total = 820 + 52 = 872 yen. Jawaban B.",
  },

  // Q3 (432) ans=C PIC — bag, small black one
  432: {
    questionTranslation: "Di toko, wanita dan pegawai toko berbicara. Tas mana yang ingin dilihat wanita?",
    optionTranslations: ["Gambar 1: Tas putih besar", "Gambar 2: Tas hitam besar", "Gambar 3: Tas hitam kecil", "Gambar 4: Tas putih kecil"],
    rationale: "Wanita minta melihat tas hitam ('yang hitam'). Pegawai bertanya 'yang kecil?' Wanita mengonfirmasi. Jadi tas hitam kecil. Jawaban C.",
  },

  // Q4 (433) ans=C PIC — sister with glasses
  433: {
    questionTranslation: "Pria dan wanita melihat foto dan berbicara. Adik perempuan pria yang mana?",
    optionTranslations: ["Gambar 1: Orang berambut pendek", "Gambar 2: Orang berambut panjang", "Gambar 3: Orang berkacamata", "Gambar 4: Orang bersyal"],
    rationale: "Wanita bertanya apakah orang berambut panjang itu adik perempuan. Pria menjawab itu kakak perempuan. Adik perempuannya memakai kacamata. Jawaban C.",
  },

  // Q5 (434) ans=A PIC — party setup: tables with sandwiches, chairs against wall
  434: {
    questionTranslation: "Pria dan wanita sedang menyiapkan pesta. Bagaimana keadaan ruangan sekarang?",
    optionTranslations: ["Gambar 1: Meja dengan makanan, kursi di dinding", "Gambar 2: Meja kosong, kursi di sekitar meja", "Gambar 3: Makanan di dinding", "Gambar 4: Kursi di tengah ruangan"],
    rationale: "Mereka meletakkan 2 meja. Kursi tidak diletakkan dekat meja, tapi dijejerkan di dinding. Sandwich di atas meja, minuman di kulkas. Jawaban A.",
  },

  // Q6 (435) ans=D PIC — meet at 3:00 (1 hour before 4:00 movie)
  435: {
    questionTranslation: "Pria dan wanita berbicara. Jam berapa mereka akan bertemu?",
    optionTranslations: ["Gambar 1: 3:30", "Gambar 2: 3:15", "Gambar 3: 2:00", "Gambar 4: 3:00"],
    rationale: "Film mulai jam 4. Awalnya ditawar 3:30, lalu 3:15. Akhirnya seseorang bilang 'ayo 1 jam sebelumnya' = jam 3:00. Keduanya setuju. Jawaban D.",
  },

  // Q7 (436) ans=D TXT — after breakfast: blue medicine (2 pills)
  436: {
    questionTranslation: "Di rumah sakit, wanita (suster/dokter) dan pria berbicara. Obat apa yang diminum pria setelah sarapan?",
    optionTranslations: ["1 obat putih", "2 obat putih", "1 obat biru", "2 obat biru"],
    rationale: "Obat putih diminum pagi dan malam setelah makan (1 butir). Obat biru diminum hanya setelah sarapan, 2 butir. Jadi setelah sarapan: 2 obat biru. Jawaban D.",
  },

  // ── PROBLEM 2 (Q437-Q442) ──

  // Q1 (437) ans=D — sick for 2 weeks
  437: {
    questionTranslation: "Di rumah sakit, dokter dan pasien wanita berbicara. Sudah berapa lama wanita sakit?",
    optionTranslations: ["1 hari", "3 hari", "1 minggu", "2 minggu"],
    rationale: "Dokter bertanya sudah berapa lama sakit. Wanita menjawab sekitar 2 minggu, sejak kembali dari perjalanan. Jawaban D (2 minggu).",
  },

  // Q2 (438) ans=C — phone number 512-7743
  438: {
    questionTranslation: "Wanita dan pria berbicara. Berapa nomor telepon Tanaka-san?",
    optionTranslations: ["512-7733", "512-7734", "512-7743", "512-7744"],
    rationale: "Pria bilang 'Nomor telepon Tanaka-san, 512-7743 ya.' Wanita mengonfirmasi 'Ya.' Jawaban C (512-7743).",
  },

  // Q3 (439) ans=B — Yamada's younger sister wears glasses
  439: {
    questionTranslation: "Wanita dan Yamada-san berbicara tentang keluarga Yamada-san. Siapa yang memakai kacamata?",
    optionTranslations: ["Orang tua", "Adik perempuan", "Adik laki-laki", "Kakak perempuan"],
    rationale: "Wanita bertanya apakah keluarga Yamada ada 4 orang. Yamada menjawab ada orang tua, kakak perempuan, adik perempuan, dan dirinya. Yang pakai kacamata adik perempuannya. Jawaban B.",
  },

  // Q4 (440) ans=D — buy bread at bakery
  440: {
    questionTranslation: "Wanita dan pria berbicara. Di mana wanita bisa membeli roti?",
    optionTranslations: ["Kantin", "Kafe", "Toko roti", "Ruang kelas"],
    rationale: "Wanita bilang ingin membeli roti dan bertanya di mana. Pria bilang ada toko roti (パンや) dekat sana. Jawaban D (Toko roti).",
  },

  // Q5 (441) ans=A — black ballpoint pen
  441: {
    questionTranslation: "Wanita dan pria berbicara. Benda apa yang ditemukan pria?",
    optionTranslations: ["Pulpen hitam", "Pulpen merah", "Pensil hitam", "Pensil merah"],
    rationale: "Wanita bilang sepertinya meninggalkan pulpen hitam. Pria bilang menemukan pulpen hitam di sini. Jawaban A (Pulpen hitam).",
  },

  // Q6 (442) ans=C — going to coffee shop near park
  442: {
    questionTranslation: "Pria dan wanita berbicara. Mereka akan pergi ke mana?",
    optionTranslations: ["Taman", "Stasiun", "Kafe", "Restoran"],
    rationale: "Pria bertanya apakah ada kafe (喫茶店) di dekat taman. Wanita menjawab ada dan dekat, bisa jalan kaki. Mereka akan ke kafe. Jawaban C.",
  },

  // ── PROBLEM 3 (Q443-Q447) ──

  // Q1 (443) ans=A — memo: buy 2 CDs at bookstore
  443: {
    questionTranslation: "Pesan dari Takeda-san. Takeda-san minta orang itu melakukan apa?",
    optionTranslations: ["Membeli 2 CD di toko buku", "Membeli 2 buku", "Menelepon Takeda", "Pergi ke kantor pos"],
    rationale: "Pesan dari Takeda: 'Tolong beli 2 CD di toko buku.' Jawaban A.",
  },

  // Q2 (444) ans=C — memo: meet in front of station at 10 tomorrow
  444: {
    questionTranslation: "Pesan dari Shimada-san kepada Tanaka-san. Mereka akan bertemu di mana?",
    optionTranslations: ["Di depan sekolah", "Di dalam kelas", "Di depan stasiun", "Di depan kantor pos"],
    rationale: "Pesan: 'Besok kelas dibatalkan. Jam 10 bertemu di depan stasiun ya.' Jawaban C (Di depan stasiun).",
  },

  // Q3 (445) ans=B — memo: it will rain tomorrow, don't forget umbrella
  445: {
    questionTranslation: "Pesan dari seseorang. Apa isi pesan tersebut?",
    optionTranslations: ["Besok cerah", "Besok akan hujan, jangan lupa payung", "Bawa jaket", "Beli payung"],
    rationale: "Pesan: 'Besok akan hujan. Jangan lupa bawa payung.' Jawaban B.",
  },

  // Q4 (446) ans=C — memo: class cancelled, sensei going to hospital
  446: {
    questionTranslation: "Pesan dari Yamada-sensei. Apa isi pesan tersebut?",
    optionTranslations: ["Kelas akan dimulai jam 3", "Kelas diganti hari lain", "Kelas tanggal 15 dibatalkan karena sensei ke rumah sakit", "Sensei sakit di rumah"],
    rationale: "Pesan: 'Kelas tanggal 15 dibatalkan. Saya akan ke rumah sakit.' Jawaban C.",
  },

  // Q5 (447) ans=B — memo: not here, please call and leave name
  447: {
    questionTranslation: "Pesan di pintu. Apa yang harus dilakukan pengunjung?",
    optionTranslations: ["Tunggu di depan pintu", "Telepon dan tinggalkan nama", "Tulis pesan di kertas", "Kembali besok"],
    rationale: "Pesan di pintu: 'Saya sedang tidak di tempat. Silakan telepon ke nomor ini. Tinggalkan nama dan pesan.' Jawaban B.",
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
    console.log(`  SKIP Q${row.order_index} (no override)`);
    skipped++;
    continue;
  }

  const html = buildStructuredHtml(row, ov);
  
  if (APPLY) {
    await sql`
      UPDATE nihonez_questions
      SET explanation_id = ${html},
          explanation = ${html},
          explanation_status = 'manual_transcript',
          explanation_translated_at = NOW(),
          explanation_translation_version = 'listening-structured-v1',
          explanation_translation_provider = 'manual-reviewed'
      WHERE id = ${row.id}
    `;
  }
  
  const qLabel = row.question_number || `Q${row.order_index}`;
  console.log(`  ${APPLY ? '✅' : '📋'} Q${row.order_index} (${qLabel}): ans=${row.correct_answer} ${row.options?.length > 10 ? 'TXT' : 'PIC'}`);
  applied++;
}

console.log(`\n${APPLY ? 'Applied' : 'Would apply'} ${applied} questions, skipped ${skipped}`);
await sql.end();

function loadEnvFiles() {
  for (const f of ['.env.local', '.env']) {
    try {
      const txt = fs.readFileSync(f, 'utf8');
      for (const line of txt.split('\n')) {
        const m = line.match(/^\s*([\w]+)\s*=\s*(.+?)\s*$/);
        if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
      }
    } catch {}
  }
}
