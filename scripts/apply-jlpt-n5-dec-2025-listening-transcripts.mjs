import fs from "node:fs";
import postgres from "postgres";

const TEST_URL = "https://nihonez.com/jlpt-test/jlpt-n5-mock-test-december-2025/";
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
console.log(`Found ${rows.length} questions for N5 Dec 2025 Listening`);

const overrides = {

  // ── PROBLEM 1 (Q39-Q45) ──

  // Q1 (39) ans=D — hospital: come Tuesday at 3:30
  39: {
    questionTranslation: "Di rumah sakit, dokter dan wanita berbicara. Kapan wanita akan ke rumah sakit minggu depan?",
    optionTranslations: ["Senin jam 3", "Senin jam 3:30", "Selasa jam 3", "Selasa jam 3:30"],
    rationale: "Dokter bilang 'Datang lagi Senin depan jam 3.' Wanita bilang Senin sibuk. Dokter menawarkan Selasa. Wanita setuju. Dokter: 'Datang jam 3:30 ya.' Jawaban D (Selasa jam 3:30).",
  },

  // Q2 (40) ans=D — subway: exit 4
  40: {
    questionTranslation: "Di stasiun kereta bawah tanah, wanita dan petugas stasiun berbicara. Wanita keluar dari pintu keluar nomor berapa?",
    optionTranslations: ["Pintu keluar 1", "Pintu keluar 2", "Pintu keluar 3", "Pintu keluar 4"],
    rationale: "Wanita mau ke Hotel Akiyama. Pintu keluar terdekat nomor 3 tapi sudah tutup. Petugas bilang keluar lewat pintu 4, jalan menyeberang, ada pintu keluar 2 di seberang. Jawaban D (pintu keluar 4).",
  },

  // Q3 (41) ans=C — company: put package on desk, right side, in front of fruit picture
  41: {
    questionTranslation: "Di kantor, pria dan wanita berbicara. Di mana pria meletakkan paket?",
    optionTranslations: ["Gambar 1: Di atas meja dekat jendela", "Gambar 2: Di depan pintu", "Gambar 3: Di atas meja Nakayama, sisi kanan, di depan gambar buah", "Gambar 4: Di meja resepsionis"],
    rationale: "Wanita bilang letakkan di meja Nakayama, sisi kanan, di depan gambar buah. Jawaban C.",
  },

  // Q4 (42) ans=C — park: go to police box (交番) to get wallet
  42: {
    questionTranslation: "Di taman, pria dan wanita berbicara. Apa yang akan dilakukan pria sekarang?",
    optionTranslations: ["Gambar 1: Pergi ke toilet", "Gambar 2: Pergi ke pintu timur", "Gambar 3: Pergi ke pos polisi (交番)", "Gambar 4: Kembali ke meja"],
    rationale: "Pria kehilangan dompet hijau di meja taman. Wanita bilang menemukan dompet di depan toilet dan membawanya ke pos polisi (交番). Pos polisi di seberang persimpangan pintu timur. Pria akan ke pos polisi. Jawaban C.",
  },

  // Q5 (43) ans=B — woman's coat: white with black buttons, 3 pockets
  43: {
    questionTranslation: "Wanita dan pria berbicara. Mantel wanita yang mana?",
    optionTranslations: ["Gambar 1: Mantel hitam dengan kancing putih", "Gambar 2: Mantel putih dengan kancing hitam dan 3 kantong", "Gambar 3: Mantel merah dengan 2 kantong", "Gambar 4: Mantel biru dengan kancing hitam"],
    rationale: "Wanita minta ambilkan mantel. 'Yang putih, dengan kancing hitam... punya 3 kantong.' Jawaban B.",
  },

  // Q6 (44) ans=A — buy textbook + notebook
  44: {
    questionTranslation: "Di sekolah, guru dan mahasiswa laki-laki berbicara. Apa yang akan dibeli mahasiswa?",
    optionTranslations: ["Gambar 1: Buku teks dan buku catatan kanji", "Gambar 2: Buku teks dan kamus", "Gambar 3: Kamus dan buku catatan", "Gambar 4: Buku teks saja"],
    rationale: "Guru tanya apakah John sudah beli buku teks. John belum. Guru bilang kelasnya pakai 'Nihongo 2'. John beli hari ini. Guru tambahkan: kamus ada, tapi buku catatan kanji tidak ada, jadi beli juga. Yang dibeli: buku teks + buku catatan kanji. Jawaban A.",
  },

  // Q7 (45) ans=D — read composition seated in chair at front
  45: {
    questionTranslation: "Di kelas, guru berbicara. Bagaimana mahasiswa membaca karangan?",
    optionTranslations: ["Gambar 1: Berdiri di depan pintu", "Gambar 2: Duduk di meja sendiri", "Gambar 3: Berdiri di depan papan tulis", "Gambar 4: Duduk di kursi di depan papan tulis"],
    rationale: "Guru: 'Hari ini baca karangan di depan semua orang. Duduk di kursi di depan papan tulis dan baca. Tidak berdiri ya.' Jawaban D.",
  },

  // ── PROBLEM 2 (Q46-Q51) ──

  // Q1 (46) ans=D — brother: eating bread while reading book
  46: {
    questionTranslation: "Di kelas, mahasiswa pria dan wanita melihat ke luar dan berbicara. Kakak laki-laki pria yang mana?",
    optionTranslations: ["Gambar 1: Orang berbicara dengan teman", "Gambar 2: Orang bermain basket", "Gambar 3: Orang duduk di bangku", "Gambar 4: Orang makan roti sambil baca buku"],
    rationale: "Pria bilang kakaknya ada di luar. 'Ada 4 orang, yang mana?' 'Yang sedang makan roti.' 'Yang bicara dengan teman?' 'Bukan, makan sambil baca buku.' Jawaban D.",
  },

  // Q2 (47) ans=C — currently: swimming (basketball was past)
  47: {
    questionTranslation: "Wanita dan pria berbicara. Olahraga apa yang sedang dilakukan pria sekarang?",
    optionTranslations: ["Gambar 1: Sepak bola", "Gambar 2: Basket", "Gambar 3: Berenang", "Gambar 4: Tenis"],
    rationale: "Pria suka nonton sepak bola di TV. Basket dulu waktu mahasiswa. Sekarang renang 1x seminggu di kolam renang setelah kerja. Bulan depan mau mulai tenis. Yang SEKARANG: renang. Jawaban C.",
  },

  // Q3 (48) ans=B — tomorrow: cook together at woman's house (man brings nothing)
  48: {
    questionTranslation: "Mahasiswa pria dan wanita berbicara. Apa yang akan mereka lakukan besok?",
    optionTranslations: ["Gambar 1: Makan di restoran", "Gambar 2: Masak bersama di rumah wanita", "Gambar 3: Belanja di supermarket", "Gambar 4: Nonton DVD di rumah pria"],
    rationale: "Restoran masakan negara wanita kurang enak. Wanita mengajak masak bersama di rumahnya besok. Pria mau belanja di supermarket, tapi wanita bilang semua bahan sudah ada. Jawaban B.",
  },

  // Q4 (49) ans=A — woman's birthday: April 28
  49: {
    questionTranslation: "Mahasiswa pria dan wanita berbicara. Ultah wanita tanggal berapa?",
    optionTranslations: ["28 April", "3 Mei", "28 Mei", "3 April"],
    rationale: "Wanita bilang ultahnya 28 April. Pria bilang ultahnya 3 Mei. Jawaban A (28 April).",
  },

  // Q5 (50) ans=D — birthday present: buy bag at department store on weekend
  50: {
    questionTranslation: "Wanita dan pria berbicara. Apa yang akan diberikan pria kepada wanita?",
    optionTranslations: ["Gambar 1: Buku di toko buku", "Gambar 2: Kue di toko kue", "Gambar 3: Baju di mal", "Gambar 4: Tas di department store"],
    rationale: "Wanita bilang butuh tas baru. Pria bilang 'Aku belikan. Weekend ini ke department store, ayo pilih bersama.' Jawaban D.",
  },

  // Q6 (51) ans=C — science museum: go May 30
  51: {
    questionTranslation: "Pria dan wanita berbicara. Kapan mereka pergi ke museum sains?",
    optionTranslations: ["28 Mei", "29 Mei", "30 Mei", "31 Mei"],
    rationale: "Museum sains tutup Rabu dan Jumat. Wanita bilang 'Tanggal 30 mau pergi.' Pria bilang 'Tanggal 29 tidak bisa.' Wanita bilang 'Kalau begitu tanggal 30 ya.' Jawaban C (30 Mei).",
  },

  // ── PROBLEM 3 (Q52-Q56) ──

  // Q1 (52) ans=C — want to see camera: "見せてください"
  52: {
    questionTranslation: "Anda ingin melihat kamera di toko. Apa yang Anda katakan kepada pegawai?",
    optionTranslations: ["'Saya ingin menunjukkan kamera ini'", "'Apakah Anda mau menunjukkan kamera ini?'", "'Tolong tunjukkan kamera ini'"],
    rationale: "Anda mau lihat kamera. Pilihan 1「見せたいです」= saya ingin menunjukkan (salah, seharusnya minta diperlihatkan). Pilihan 2「見ますか？」= apakah Anda melihat (tidak tepat). Pilihan 3「見せてください」= tolong tunjukkan (tepat). Jawaban C.",
  },

  // Q2 (53) ans=B — going to sleep: "おやすみなさい"
  53: {
    questionTranslation: "Anda akan tidur. Apa yang Anda katakan kepada keluarga?",
    optionTranslations: ["'Selamat datang kembali'", "'Selamat malam (おやすみなさい)'", "'Selamat sore'"],
    rationale: "Anda mau tidur. Pilihan 1「お帰りなさい」= selamat datang kembali (tidak tepat). Pilihan 2「おやすみなさい」= selamat malam (tepat, sebelum tidur). Pilihan 3「こんばんは」= selamat sore/malam (sapaan biasa). Jawaban B.",
  },

  // Q3 (54) ans=A — neighbor forgot eraser: offer to lend
  54: {
    questionTranslation: "Sebelum ujian, tetangga Anda lupa membawa penghapus. Apa yang Anda katakan?",
    optionTranslations: ["'Mau pinjam ini (貸しましょうか)?'", "'Berikan penghapusnya'", "'Apakah Anda sudah pakai penghapus ini?'"],
    rationale: "Tetangga lupa penghapus. Pilihan 1「貸しましょうか」= maukah saya pinjamkan? (tepat, menawarkan bantuan). Pilihan 2「ください」= berikan (tidak tepat). Pilihan 3「使いましたか」= sudah dipakai? (tidak relevan). Jawaban A.",
  },

  // Q4 (55) ans=C — want to go see something with friend: "一緒に...行きませんか"
  55: {
    questionTranslation: "Anda ingin pergi melihat sesuatu bersama teman. Apa yang Anda katakan?",
    optionTranslations: ["'Apakah kita sudah melihat ini bersama?'", "'Apakah dengan saya?'", "'Maukah pergi bersama ke sini (一緒に...行きませんか)?'"],
    rationale: "Anda mau mengajak teman. Pilihan 1「一緒に見ましたか」= sudah lihat bersama? (tidak tepat). Pilihan 2「私と」= dengan saya? (tidak lengkap). Pilihan 3「一緒に...行きませんか」= mau ke sini bersama? (tepat, mengajak). Jawaban C.",
  },

  // Q5 (56) ans=A — 2 cakes, give 1 to friend: "which one do you want?"
  56: {
    questionTranslation: "Ada 2 kue. Anda ingin memberi 1 kepada teman. Apa yang Anda katakan?",
    optionTranslations: ["'Yang mana yang kamu mau (どっちがいい)?'", "'Ada kue apa saja?'", "'Apakah kue lebih enak?'"],
    rationale: "Ada 2 kue, mau kasih 1 ke teman. Pilihan 1「どっちがいいですか」= yang mana yang kamu mau? (tepat, menawarkan pilihan). Pilihan 2「どんなのがありますか」= ada apa saja? (tidak tepat). Pilihan 3「ケーキの方がいいですか」= apakah kue lebih baik? (tidak tepat). Jawaban A.",
  },

  // ── PROBLEM 4 (Q57-Q62) ──

  // Q1 (57) ans=B — "Whose pen?" → "Oh, that's mine"
  57: {
    questionTranslation: "Seseorang bertanya: 'Pena ini milik siapa?' Jawaban yang tepat:",
    optionTranslations: ["'Ya, benar'", "'Oh, itu punya saya (私のです)'", "'Ada di sini'"],
    rationale: "'Pena ini milik siapa?' Pilihan 1「そうですよ」= ya benar (tidak menjawab). Pilihan 2「私のです」= punya saya (tepat). Pilihan 3「ここにあります」= ada di sini (tidak menjawab siapa pemiliknya). Jawaban B.",
  },

  // Q2 (58) ans=B — "How long to station by taxi?" → "About 10 minutes"
  58: {
    questionTranslation: "Seseorang bertanya: 'Dari sini ke stasiun naik taksi berapa menit?' Jawaban yang tepat:",
    optionTranslations: ["'Sekitar 1000 yen'", "'Sekitar 10 menit'", "'Ada di stasiun'"],
    rationale: "'Berapa menit ke stasiun naik taksi?' Pilihan 1「1000円」= harga (bukan waktu). Pilihan 2「10分」= 10 menit (tepat). Pilihan 3「駅にあります」= ada di stasiun (tidak menjawab). Jawaban B.",
  },

  // Q3 (59) ans=A — "Basketball was fun!" → "I want to do it again"
  59: {
    questionTranslation: "Teman bilang: 'Basket tadi seru ya!' Jawaban yang tepat:",
    optionTranslations: ["'Ingin main lagi (またやりたいね)'", "'Mau lebih banyak lagi'", "'Kapan mau main?'"],
    rationale: "'Basket tadi seru!' Pilihan 1「またやりたい」= mau main lagi (tepat, menanggapi keseruan). Pilihan 2「もっと欲しい」= mau lebih banyak (tidak tepat). Pilihan 3「いつがいい」= kapan? (langsung ke jadwal, kurang tepat). Jawaban A.",
  },

  // Q4 (60) ans=C — "Where did you go last Sunday?" → "I climbed a mountain"
  60: {
    questionTranslation: "Seseorang bertanya: 'Minggu lalu pergi ke mana?' Jawaban yang tepat:",
    optionTranslations: ["'Ayo ke laut'", "'Sudah pergi'", "'Saya mendaki gunung'"],
    rationale: "'Minggu lalu pergi ke mana?' Pilihan 1「海に行きましょう」= ayo ke laut (ajakan, bukan jawaban). Pilihan 2「もう行きました」= sudah pergi (tidak spesifik). Pilihan 3「山に登りました」= mendaki gunung (tepat). Jawaban C.",
  },

  // Q5 (61) ans=A — "What time do you sleep?" → "Around 10"
  61: {
    questionTranslation: "Seseorang bertanya: 'Setiap hari tidur jam berapa?' Jawaban yang tepat:",
    optionTranslations: ["'Sekitar jam 10 (10時頃寝ます)'", "'Sampai jam 10'", "'Tidur 9 jam'"],
    rationale: "'Setiap hari tidur jam berapa?' Pilihan 1「10時頃寝ます」= sekitar jam 10 (tepat). Pilihan 2「10時まで寝てます」= sampai jam 10 (artinya bangun jam 10). Pilihan 3「9時間寝ました」= tidur 9 jam (durasi, bukan jam). Jawaban A.",
  },

  // Q6 (62) ans=C — "Kobayashi-san, have some time after class?" → "Yes" (quick response)
  62: {
    questionTranslation: "Seseorang bilang: 'Kobayashi-san, ada waktu setelah kelas? Dari jam 1.' Jawaban yang tepat:",
    optionTranslations: ["'Dari jam 1 ya'", "'Ah, tidak ada waktu'", "'Ya (うん)'"],
    rationale: "'Kobayashi-san, sedikit waktu setelah kelas. Dari jam 1.' Pilihan 1「1時からだよ」= dari jam 1 (mengulang, bukan jawaban). Pilihan 2「時間がない」= tidak ada waktu (menolak). Pilihan 3「うん。何？」= ya, ada apa? (tepat). Jawaban C.",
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
  
  console.log(`  ${APPLY ? '✅' : '📋'} Q${row.order_index} (Q${row.question_number}): ans=${row.correct_answer}`);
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
