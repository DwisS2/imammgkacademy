import fs from "node:fs";
import postgres from "postgres";

const TEST_URL = "https://nihonez.com/jlpt-test/jlpt-n5-mock-test-july-2024/";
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
console.log(`Found ${rows.length} questions for N5 Jul 2024 Listening`);

const overrides = {

  // ── PROBLEM 1 (Q544-Q550) ──

  // Q1 (544) ans=B — restaurant: 2 spaghetti + 1 juice
  544: {
    questionTranslation: "Di restoran, wanita dan pegawai restoran berbicara. Apa saja yang dibawa pegawai?",
    optionTranslations: ["Gambar 1: 2 spaghetti + 2 jus", "Gambar 2: 2 spaghetti + 1 jus", "Gambar 3: 1 spaghetti + 1 jus", "Gambar 4: 2 spaghetti saja"],
    rationale: "Wanita pesan 2 spaghetti dan 1 jus apel. Pegawai salah bawa 2 jus. Wanita koreksi: jus 1 saja. Jadi pegawai bawa 2 spaghetti + 1 jus. Jawaban B.",
  },

  // Q2 (545) ans=A — green box (みどり)
  545: {
    questionTranslation: "Mahasiswa asing pria dan mahasiswi berbicara. Kotak warna apa yang diberikan pria kepada wanita?",
    optionTranslations: ["Hijau", "Biru", "Kuning", "Cokelat"],
    rationale: "Pria menawarkan kotak cokelat. Warnanya: hijau, biru, kuning, cokelat. Wanita memilih hijau ('みどり') karena kotaknya lucu dan ingin dipakai lagi. Jawaban A.",
  },

  // Q3 (546) ans=B — homework: Wednesday (すいようび)
  546: {
    questionTranslation: "Di kelas, mahasiswa pria dan guru berbicara. Kapan mahasiswa pria mengumpulkan tugas?",
    optionTranslations: ["Selasa", "Rabu", "Kamis", "Jumat"],
    rationale: "Hari ini Selasa. Tugas dikumpulkan Kamis. Mahasiswa bilang Kamis akan ke rumah sakit. Guru bilang 'Kalau begitu, kumpulkan besok.' Besok = Rabu. Jawaban B.",
  },

  // Q4 (547) ans=B — pool: 500 yen
  547: {
    questionTranslation: "Di pintu masuk kolam renang, wanita dan pria berbicara. Berapa uang yang diberikan wanita?",
    optionTranslations: ["300 yen", "500 yen", "600 yen", "800 yen"],
    rationale: "Wanita beli 1 tiket dewasa dan 2 tiket anak-anak. Dewasa 500 yen/orang. Hari ini hari anak-anak, jadi anak-anak gratis. Total = 500 yen. Jawaban B.",
  },

  // Q5 (548) ans=C — phone: man goes to 1F umbrella section
  548: {
    questionTranslation: "Di telepon, pria dan wanita berbicara. Ke mana pria akan pergi sekarang?",
    optionTranslations: ["Gambar 1: Lantai 3 toko topi", "Gambar 2: Lantai 1 toko tas", "Gambar 3: Lantai 1 bagian payung", "Gambar 4: Lantai 2 kafe"],
    rationale: "Wanita di lantai 3 sedang lihat topi. Pria baru sampai departemen store. Pria bilang 'Sekarang mau ke lantai 1 lihat payung.' Jawaban C.",
  },

  // Q6 (549) ans=C — bring pen and drink from home
  549: {
    questionTranslation: "Di kelas, guru berbicara kepada mahasiswa. Apa yang harus dibawa mahasiswa dari rumah besok?",
    optionTranslations: ["Buku catatan dan pulpen", "Buku catatan dan makan siang", "Pulpen dan minuman", "Minuman dan makan siang"],
    rationale: "Guru: 'Buku catatan akan dibagikan besok di kelas. Bawa pulpen sendiri. Jangan lupa bawa minuman karena panas. Makan siang di kantin kota, jadi tidak perlu.' Yang dibawa dari rumah: pulpen dan minuman. Jawaban C.",
  },

  // Q7 (550) ans=D — door code: 1006 (close 10pm, open 6am)
  550: {
    questionTranslation: "Di gerbang apartemen, pria berbicara kepada mahasiswa baru. Bagaimana cara membuka kunci gerbang malam hari?",
    optionTranslations: ["Gambar 1: Tekan tombol hitam lalu masukkan 0610", "Gambar 2: Tekan tombol merah lalu masukkan 1006", "Gambar 3: Geser kartu lalu masukkan 6100", "Gambar 4: Tekan tombol hitam lalu masukkan 1006"],
    rationale: "Gerbang terkunci jam 10 malam - 6 pagi. Cara buka: tekan tombol hitam paling atas, lalu masukkan 1006 (jam tutup 10, jam buka 6). Jawaban D.",
  },

  // ── PROBLEM 2 (Q551-Q556) ──

  // Q1 (551) ans=A — woman's favorite sport: tennis
  551: {
    questionTranslation: "Mahasiswa pria dan wanita berbicara. Olahraga apa yang paling disukai wanita?",
    optionTranslations: ["Gambar 1: Tenis", "Gambar 2: Basket", "Gambar 3: Sepak bola", "Gambar 4: Lari di taman"],
    rationale: "Wanita bilang paling suka tenis, berlatih setiap hari. Juga suka basket dan sepak bola, serta sering lari di taman. Yang PALING disukai: tenis. Jawaban A.",
  },

  // Q2 (552) ans=D — painting: mountain and river with big tree (no bridge)
  552: {
    questionTranslation: "Di kelas melukis, wanita dan pria berbicara. Gambar mana yang dilukis pria?",
    optionTranslations: ["Gambar 1: Gunung dan jembatan", "Gambar 2: Sungai dan rumah", "Gambar 3: Gunung dan bunga", "Gambar 4: Gunung dan sungai dengan pohon besar"],
    rationale: "Pria bilang lukisannya 'gunung dan sungai'. Wanita tanya 'yang ada jembatan?' Pria koreksi: 'Bukan, yang di sebelah sungai ada pohon besar.' Jawaban D.",
  },

  // Q3 (553) ans=D — wedding gift: vase (花瓶)
  553: {
    questionTranslation: "Pria dan wanita berbicara. Apa yang akan mereka berikan kepada Yamada-san?",
    optionTranslations: ["Gambar 1: Cangkir kopi", "Gambar 2: Sendok", "Gambar 3: Kue", "Gambar 4: Vas bunga"],
    rationale: "Mereka membahas hadiah pernikahan Yamada. Pilihan: cangkir kopi, sendok, vas bunga. Wanita bilang Yamada sering beli bunga, jadi vas bunga lebih cocok. Jawaban D.",
  },

  // Q4 (554) ans=C — lunch at udon shop (うどんや)
  554: {
    questionTranslation: "Di kantor, pria dan wanita berbicara. Hari ini mereka makan siang di mana?",
    optionTranslations: ["Kantin perusahaan", "Toko ramen", "Toko udon", "Toko kari"],
    rationale: "Awalnya mau ke kantin. Pria bilang ada toko udon baru dekat kantor, lebih murah dan enak daripada kantin. Wanita mau coba. Mereka ke toko udon. Jawaban C.",
  },

  // Q5 (555) ans=B — borrow DVD about parks
  555: {
    questionTranslation: "Wanita dan pria berbicara. Apa yang akan dilakukan wanita?",
    optionTranslations: ["Gambar 1: Membeli buku tentang taman", "Gambar 2: Meminjam DVD tentang taman", "Gambar 3: Pergi ke taman", "Gambar 4: Menonton TV di rumah pria"],
    rationale: "Pria bilang punya DVD 'Taman Indah di Dunia'. Wanita suka taman dan mau pinjam. Pria bilang boleh, tapi besok harus dikembalikan. Jawaban B.",
  },

  // Q6 (556) ans=D — lives on 7th floor (だい7かい)
  556: {
    questionTranslation: "Wanita dan pria berbicara. Wanita tinggal di lantai berapa?",
    optionTranslations: ["Lantai 4", "Lantai 5", "Lantai 6", "Lantai 7"],
    rationale: "Wanita bilang tinggal di lantai 7. Biasanya jalan kaki dari lantai 4. Tapi hari ini bawa tas berat, jadi pakai lift. Jawaban D (だい7かい).",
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
