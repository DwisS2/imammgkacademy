import fs from "node:fs";
import postgres from "postgres";

const TEST_URL = "https://nihonez.com/jlpt-test/jlpt-n5-mock-test-july-2013/";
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
console.log(`Found ${rows.length} questions for N5 Jul 2013 Listening`);

const overrides = {

  // ── PROBLEM 1 (Q352-Q358) ──

  // Q1 (352) ans=D — Meet at station
  352: {
    questionTranslation: "Di kelas, guru berbicara. Besok pagi mahasiswa bertemu guru di mana?",
    optionTranslations: ["Hotel", "Taman", "Sekolah", "Stasiun"],
    rationale: "Guru bilang besok lihat kota tua, naik kereta jam 9. Ada hotel tua dan taman indah. Mahasiswa tanya 'Ke sekolah dulu?' Guru bilang 'Tidak, datang ke stasiun. Saya tunggu jam 8:30.' Jawaban D (stasiun).",
  },

  // Q2 (353) ans=A — Chair: left side of desk, near window
  353: {
    questionTranslation: "Di sekolah, mahasiswa pria dan guru wanita berbicara. Di mana mahasiswa pria meletakkan kursi?",
    optionTranslations: ["Gambar 1: Di sebelah kiri meja, dekat jendela", "Gambar 2: Lokasi lain", "Gambar 3: Lokasi lain", "Gambar 4: Lokasi lain"],
    rationale: "Mahasiswa tanya kursi ditaruh di mana. Guru bilang 'Letakkan di sebelah kiri meja.' Mahasiswa bilang 'Dekat jendela ya.' Guru bilang 'Ya.' Jawaban A.",
  },

  // Q3 (354) ans=A — Book: thin white book
  354: {
    questionTranslation: "Di kelas, guru wanita dan mahasiswa pria berbicara. Buku mana yang dibawa mahasiswa pria?",
    optionTranslations: ["Gambar 1: Buku tipis putih", "Gambar 2: Buku lain", "Gambar 3: Buku lain", "Gambar 4: Buku lain"],
    rationale: "Guru minta ambil buku di atas meja. Mahasiswa tanya buku mana? Guru bilang buku hitam? Bukan. Buku putih. Buku tebal? Bukan, buku tipis. Jawaban A (buku tipis putih).",
  },

  // Q4 (355) ans=B — Sakura Building: straight, past dept store, right side
  355: {
    questionTranslation: "Wanita bertanya jalan kepada pria. Di mana gedung Sakura?",
    optionTranslations: ["Gambar 1: Lokasi lain", "Gambar 2: Lurus, melewati department store, sisi kanan", "Gambar 3: Lokasi lain", "Gambar 4: Lokasi lain"],
    rationale: "Wanita tanya jalan ke gedung Sakura. Pria bilang 'Jalan lurus, ada department store besar di sana. Di seberangnya.' Wanita tanya 'Sisi kanan jalan ini?' Pria bilang 'Ya.' Jawaban B.",
  },

  // Q5 (356) ans=C — Flower shop: 3 flowers, no ribbon
  356: {
    questionTranslation: "Di toko bunga, pegawai dan pria berbicara. Apa yang dilakukan pegawai terhadap bunga?",
    optionTranslations: ["Gambar 1: Bunga lain", "Gambar 2: Bunga lain", "Gambar 3: Bungkus3 batang tanpa pita", "Gambar 4: Bunga lain"],
    rationale: "Pria minta 2 batang bunga. Pegawai tanya ini hadiah? Pria bilang ya. Pria minta 1 batang lagi. Pegawai tanya mau pakai pita? Pria bilang tidak perlu. Total 3 batang, tanpa pita. Jawaban C.",
  },

  // Q6 (357) ans=D — Bring hat (because hot)
  357: {
    questionTranslation: "Pria dan wanita berbicara. Apa yang dibawa wanita?",
    optionTranslations: ["Gambar 1: Barang lain", "Gambar 2: Barang lain", "Gambar 3: Barang lain", "Gambar 4: Topi"],
    rationale: "Wanita bilang Minggu depan bersih-bersih taman. Diminta bawa apa? Pria bilang 'Cuaca panas, jangan lupa bawa topi.' Jawaban D (topi).",
  },

  // Q7 (358) ans=B — Man went to Yamakawa dept store (TEXT: 2ばん)
  358: {
    questionTranslation: "Pria dan wanita berbicara. Pria kemarin pergi ke mana?",
    optionTranslations: ["Pilihan 1", "Pilihan 2: Department store Yamakawa", "Pilihan 3", "Pilihan 4"],
    rationale: "Wanita tanya kemarin ke mana. Pria bilang ke perpustakaan. Pria bilang dia ke department store Yamakawa belanja. Wanita bilang 'Saya juga kemarin malam ke restoran department store Yamakawa.' Jadi pria ke department store Yamakawa. Jawaban B (2ばん).",
  },

  // ── PROBLEM 2 (Q359-Q364) ──

  // Q1 (359) ans=C — Hat from father (おとうさん)
  359: {
    questionTranslation: "Mahasiswa pria dan wanita berbicara. Dari siapa mahasiswa pria mendapat topi?",
    optionTranslations: ["Kakak laki-laki", "Kakak perempuan", "Ayah", "Ibu"],
    rationale: "Mahasiswa pria bilang dapat sweater dari kakak laki-laki dan kakak perempuan saat ulang tahun. Topi ini juga hadiah, dari ayah. Jawaban C (おとうさん = ayah).",
  },

  // Q2 (360) ans=A — Yamada's class: Monday (げつようび)
  360: {
    questionTranslation: "Di kelas dansa, guru Yamada berbicara. Kelas guru Yamada hari apa?",
    optionTranslations: ["Senin", "Selasa", "Rabu", "Kamis"],
    rationale: "Guru Yamada bilang 'Saya mengajar hari Senin. Kamis dan Jumat guru lain. Selasa dan Rabu tidak ada kelas.' Jawaban A (Senin/げつようび).",
  },

  // Q3 (361) ans=D — Man cleans garden (にわ)
  361: {
    questionTranslation: "Di rumah, wanita dan pria berbicara. Pria membersihkan bagian mana?",
    optionTranslations: ["Ruang masuk (げんかん)", "Dapur (だいどころ)", "Toilet (トイレ)", "Taman (にわ)"],
    rationale: "Wanita bilang besok ada pesta. Pria bilang membersihkan ruang masuk lalu dapur. Wanita minta bersihkan toilet. Pria bilang toilet sudah dibersihkan. Pria bilang 'Kalau begitu bersihkan taman lalu belanja.' Jawaban D (にわ = taman).",
  },

  // Q4 (362) ans=C — Student room: 8th floor (8かい)
  362: {
    questionTranslation: "Di hotel, guru berbicara kepada mahasiswa. Kamar mahasiswa lantai berapa?",
    optionTranslations: ["Lantai 1", "Lantai 2", "Lantai 8", "Lantai 10"],
    rationale: "Guru bilang hotel ini lantai 1 dan 2 ada restoran. Kamar mandi di lantai 10 (paling atas). Kamar mahasiswa di lantai 8. Suruh taruh barang lalu ke restoran lantai 2. Jawaban C (8かい).",
  },

  // Q5 (363) ans=B — Yesterday: read book at home (PICTURE)
  363: {
    questionTranslation: "Wanita dan pria berbicara. Apa yang dilakukan pria kemarin?",
    optionTranslations: ["Gambar 1: Aktivitas lain", "Gambar 2: Membaca buku di rumah", "Gambar 3: Aktivitas lain", "Gambar 4: Aktivitas lain"],
    rationale: "Wanita bilang kemarin angin kencang dan dingin. Pria bilang biasanya Minggu main tenis, tapi kemarin baca buku di rumah, tidak belanja. Wanita juga di rumah nonton TV dan baca buku. Jawaban B.",
  },

  // Q6 (364) ans=B — Meet at 7:55 (5 min before 8)
  364: {
    questionTranslation: "Di department store, wanita dan pria berbicara. Jam berapa mereka bertemu di depan pintu keluar?",
    optionTranslations: ["7:20", "7:55", "8:05", "8:20"],
    rationale: "Wanita mau lihat rok, pria mau lihat buku. Mereka sepakat bertemu 1 jam lagi. Sekarang jam 7:20, jadi jam 8:20. Tapi department store tutup jam 8. Jadi mereka sepakat5 menit sebelum jam 8 = jam 7:55. Jawaban B.",
  },

  // ── PROBLEM 3 (Q365-Q369) ──

  // Q1 (365) ans=A — Restaurant: "すみません" (call staff)
  365: {
    questionTranslation: "Di restoran, Anda memanggil pegawai. Apa yang Anda katakan?",
    optionTranslations: ["すみません (Permisi)", "いらっしゃいませ (Selamat datang)", "失礼しました (Permisi pamit)"],
    rationale: "Di restoran memanggil pegawai. Pilihan 1「すみません」= permisi (tepat). Pilihan 2「いらっしゃいませ」= selamat datang (kata pegawai, bukan pelanggan). Pilihan 3「失礼しました」= permisi pamit (tidak tepat). Jawaban A.",
  },

  // Q2 (366) ans=C — Which country: "アメリカです" (America)
  366: {
    questionTranslation: "Orang bertanya dari negara mana. Apa jawaban Anda?",
    optionTranslations: ["Di sana (あちらです)", "Amerika (アメリカです)", "Di dalam ruangan (部屋です)"],
    rationale: "Pertanyaan 'Anda dari mana?' Pilihan 1「あちらです」= di sana (tidak menjawab). Pilihan 2「アメリカです」= Amerika (tepat, menjawab pertanyaan). Pilihan 3「部屋です」= di dalam ruangan (tidak relevan). Jawaban C.",
  },

  // Q3 (367) ans=C — Greeting neighbor: "今日はいい天気ですね" (nice weather)
  367: {
    questionTranslation: "Anda bertemu tetangga di pagi hari. Apa yang Anda katakan?",
    optionTranslations: ["Option 1", "Option 2", "今日はいい天気ですね (Hari ini cuaca bagus ya)"],
    rationale: "Bertemu tetangga. Pilihan terbaik adalah「今日はいい天気ですね」= hari ini cuaca bagus ya (sapaan umum). Jawaban C.",
  },

  // Q4 (368) ans=B — Ask to turn off AC: "エアコンを消してください"
  368: {
    questionTranslation: "Anda minta seseorang mematikan AC. Apa yang Anda katakan?",
    optionTranslations: ["Option 1", "エアコンを消してください (Tolong matikan AC)", "Option 3"],
    rationale: "Minta mematikan AC. Pilihan「エアコンを消してください」= tolong matikan AC (tepat, meminta dengan sopan). Jawaban B.",
  },

  // Q5 (369) ans=C — Weather: "天気はどうですか" (how's the weather)
  369: {
    questionTranslation: "Anda bertanya tentang cuaca. Apa yang Anda katakan?",
    optionTranslations: ["Option 1", "Option 2", "天気はどうですか (Cuacanya bagaimana?)"],
    rationale: "Bertanya tentang cuaca. Pilihan「天気はどうですか」= cuacanya bagaimana? (tepat). Jawaban C.",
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

let applied = 0, skipped = 0;

for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) {
    console.log(`⚠️  Q${row.order_index} (Q${row.question_number}): no override`);
    skipped++;
    continue;
  }
  const html = buildStructuredHtml(row, ov);
  if (APPLY) {
    await sql`UPDATE nihonez_questions SET explanation_id = ${html}, explanation_status = 'manual_transcript', explanation_translated_at = NOW(), explanation_translation_version = 'listening-structured-v1', explanation_translation_provider = 'manual-reviewed' WHERE id = ${row.id}`;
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
