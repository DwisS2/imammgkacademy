import fs from "node:fs";
import postgres from "postgres";

const TEST_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-december-2022/";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const rows = await sql`
  SELECT id, order_index, question_number, correct_answer, options, options_html
  FROM nihonez_questions
  WHERE test_url = ${TEST_URL}
    AND level = 'N2' AND section_name = 'Listening'
  ORDER BY order_index
`;
console.log(`Found ${rows.length} questions for N2 Dec 2022 Listening`);

const overrides = {

  // ── PROBLEM 1 (Q1372-Q1376) — task identification, 4 options ──

  // Q1 (1372) ans=C — tell pension about arrival time change
  1372: {
    questionTranslation: "Di universitas, senior wanita dan mahasiswa pria berbicara tentang pemusatan latihan klub. Apa yang harus dilakukan mahasiswa pria?",
    optionTranslations: ["Memberitahu perusahaan bus tentang perubahan jam keberangkatan", "Memberitahu pelatih tentang waktu berkumpul", "Memberitahu penginapan tentang waktu kedatangan", "Memberitahu anggota klub tentang barang yang harus dibawa"],
    rationale: "Senior mengonfirmasi: peserta 20 orang (termasuk pelatih). Bus sewaan sudah diberitahu tentang perubahan jam keberangkatan (30 menit lebih lambat). Anggota klub lain sudah diberitahu waktu kumpul baru. Tapi mahasiswa pria LUPA memberitahu penginapan (ペンション) tentang perubahan waktu kedatangan. Jawaban C.",
  },

  // Q2 (1373) ans=A — poster: move photo to center (picture)
  1373: {
    questionTranslation: "Dari pesan suara ketua klub ikebana. Bagian poster mana yang perlu diperbaiki setelah mendengar pesan ini?",
    optionTranslations: ["Gambar 1: Pindahkan posisi foto ke tengah", "Gambar 2: Perbesar huruf judul", "Gambar 3: Turunkan posisi tanggal", "Gambar 4: Ubah warna latar belakang"],
    rationale: "Pesan dari ketua: (1) Huruf tempat dan judul sudah dibuat lebih besar — bagus. (2) Foto ikebana posisinya agak ke kiri, geser ke tengah. (3) Soal usulan menurunkan posisi tanggal — jangan diturunkan, biarkan saja. Jawaban A (geser foto ke tengah).",
  },

  // Q3 (1374) ans=B — change box design
  1374: {
    questionTranslation: "Di perusahaan kue, pria dan wanita berbicara. Bagian mana dari rencana kue yang akan diubah wanita?",
    optionTranslations: ["Target pasar (era sasaran)", "Desain kotak", "Harga jual", "Waktu peluncuran"],
    rationale: "Pria bilang rencana kue untuk dewasa bagus. Tapi desain kotak kurang menarik di rak toko — warnanya kurang mencolok. Wanita akan memperbaiki desain kotak (tambah warna mencolok). Harga akan disesuaikan nanti. Peluncuran tetap musim semi tahun depan. Jawaban B (desain kotak).",
  },

  // Q4 (1375) ans=D — move the case location
  1375: {
    questionTranslation: "Di universitas, mahasiswa wanita dan pria berbicara tentang akuarium ikan mas. Apa yang akan dilakukan mahasiswa wanita setelah ini?",
    optionTranslations: ["Menambah frekuensi membersihkan akuarium", "Menambah jumlah kerang di akuarium", "Mengurangi makanan ikan", "Memindahkan akuarium ke lokasi lain"],
    rationale: "Mahasiswi: akuarium cepat kotor, sudah punya kerang pembersih. Pria: apakah makanan terlalu banyak? Mahasiswi: tidak, sudah sesuai toko. Pria: pencahayaan bagus? Mahasiswi: iya, kamar dapat sinar matahari. Pria: taruh di tempat gelap (玄関), kurangi makanan. Mahasiswi: soal makanan sudah oke, yang akan diubah adalah lokasi akuarium. Jawaban D.",
  },

  // Q5 (1376) ans=C — shorten the video
  1376: {
    questionTranslation: "Di kantor, kepala bagian dan pria berbicara. Apa yang harus dilakukan pria setelah ini?",
    optionTranslations: ["Memperbesar huruf pada buku petunjuk sederhana", "Mengurangi isi buku petunjuk sederhana", "Memperpendek video", "Menambah subtitle pada video"],
    rationale: "Kepala: buku petunjuk detail sudah OK. Buku petunjuk sederhana: huruf sudah diperbesar, gambar sederhana, kata-kata singkat — bagus. Video: bagian memasukkan deterjen terlalu lama, perlu dipersingkat. Subtitle multi bahasa sudah bagus. Yang perlu dilakukan: persingkat video. Jawaban C.",
  },

  // ── PROBLEM 2 (Q1377-Q1382) — point identification, 4 options ──

  // Q1 (1377) ans=C — hopeful last scene of movie
  1377: {
    questionTranslation: "Pria dan wanita berbicara tentang film yang baru ditonton. Menurut wanita, apa yang paling bagus dari film ini?",
    optionTranslations: ["Musik yang mengesankan", "Gambar laut yang indah", "Adegan terakhir yang memberi harapan", "Akting aktor utama anak laki-laki"],
    rationale: "Wanita: musik dan gambar memang bagus. Tapi yang paling bagus: novel aslinya berakhir tanpa harapan, tapi film berakhir dengan perasaan cerah tentang masa depan protagonis — itu yang paling bagus. Jawaban C.",
  },

  // Q2 (1378) ans=B — people who sleep 6+ hours
  1378: {
    questionTranslation: "Di radio, pembawa acara berbicara. Siapa yang memenuhi syarat untuk eksperimen baru?",
    optionTranslations: ["Orang yang berolahraga setiap hari", "Orang yang tidur 6 jam atau lebih per hari", "Orang yang menonton video 30 menit setiap hari", "Orang yang pernah ikut eksperimen sebelumnya"],
    rationale: "Pembawa acara: eksperimen baru tentang tidur. Syarat: tidur minimal 6 jam per hari (bukan yang kurang dari 6 jam). Tidak boleh yang pernah ikut eksperimen sebelumnya. Jawaban B.",
  },

  // Q3 (1379) ans=B — small class size
  1379: {
    questionTranslation: "Di kantor, wanita dan pria berbicara. Alasan utama pria memilih sekolah khusus IT Yamakawa?",
    optionTranslations: ["Karena mudah dijangkau dari kantor", "Karena jumlah siswa per kelas sedikit", "Karena biaya kuliah murah", "Karena tingkat kelulusan ujian sertifikasi tinggi"],
    rationale: "Pria: Yamakawa punya kelas jumlah siswa sedikit (少人数制), jadi bisa dapat bimbingan lebih baik. Biaya tidak bisa dibilang murah, tapi worth it. Kursus sertifikasi juga ada dan kelulusannya tinggi. Tapi alasan UTAMA: kelas kecil. Jawaban B.",
  },

  // Q4 (1380) ans=A — work as high school soccer coach
  1380: {
    questionTranslation: "Di pesta perpisahan kantor, pria berbicara. Apa yang akan dilakukan pria setelah pensiun?",
    optionTranslations: ["Bekerja sebagai pelatih sepak bola di SMA", "Menjadi pemain sepak bola profesional", "Meneliti metode pelatihan sepak bola di universitas", "Membuka kelas sepak bola untuk anak-anak"],
    rationale: "Pria: setelah pensiun, dapat kesempatan menjadi pelatih di klub sepak bola SMA tempatnya lulus (tim kuat yang sering masuk nasional). Dulu ingin jadi pro, sekarang sudah dapat lisensi pelatih dan mengajar anak-anak sukarela. Ingin fokus di jalur sepak bola. Jawaban A.",
  },

  // Q5 (1381) ans=C — talk at child's eye level
  1381: {
    questionTranslation: "Di taman kanak-kanak, guru dan mahasiswa magang pria berbicara. Apa yang guru minta untuk diperhatikan mahasiswa magang?",
    optionTranslations: ["Memperhatikan keselamatan anak", "Memberikan instruksi yang mudah dipahami anak", "Berbicara sejajar dengan mata anak", "Menyapa dengan ceria dan enerjik"],
    rationale: "Guru: saat berinteraksi dengan anak, lebih baik membungkuk sedikit agar anak tidak perlu mendongak. Ini yang perlu diperhatikan. Tapi menyapa orang tua dan anak dengan ceria sudah bagus, pertahankan. Jawaban C.",
  },

  // Q6 (1382) ans=D — increase variety of fish in store
  1382: {
    questionTranslation: "Di toko ikan, manajer pria dan pegawai paruh waktu wanita berbicara. Apa yang baru akan dilakukan untuk menambah pelanggan?",
    optionTranslations: ["Menurunkan harga jual", "Menambah jenis makanan siap saji", "Melakukan layanan antar", "Menambah jenis ikan yang dijual di toko"],
    rationale: "Manajer: pelanggan berkurang, supermarket lebih murah. Wanita: sudah coba jual lauk-pauk (そうざい) dan katering, tapi sulit bersaing. Wanita: bagaimana kalau tambah jenis ikan? Banyak pelanggan ingin beli berbagai ikan sekaligus. Manajer setuju. Jawaban D.",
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
