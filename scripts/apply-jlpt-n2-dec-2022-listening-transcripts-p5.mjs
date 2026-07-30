/**
 * Apply listening transcripts for N2 Dec 2022 — remaining3 questions (Problem 5)
 * Q1383 (q=1, ans=D): Dance contest — answer 4 (手に持つものを取り入れる)
 * Q1384 (q=2, ans=B): 桜遊園地 group trip — answer 11月
 * Q1385 (q=3, ans=D): 桜遊園地 skating — answer 2月
 *
 * Usage: node scripts/apply-jlpt-n2-dec-2022-listening-transcripts-p5.mjs [--apply]
 */
import postgres from 'postgres';
import fs from 'node:fs';

loadEnvFiles();

const APPLY = process.argv.includes('--apply');
const TEST_URL = 'https://nihonez.com/jlpt-test/jlpt-n2-mock-test-december-2022/';

const sql = postgres(process.env.DATABASE_URL || process.env.POSTGRES_URL, { max: 1 });

const overrides = {
  // Problem 5 Q1 (1383) ans=D — dance contest: introduce hand props (扇子/fans)
  1383: {
    questionTranslation: "Di universitas, guru tari dan 2 mahasiswa klub tari berbicara. Apa yang klub tari putuskan untuk dilakukan?",
    optionTranslations: [
      "Memasukkan gerakan yang lebih sulit",
      "Mengubah sebagian lagu",
      "Mengganti kostum dengan yang lain",
      "Menambahkan benda yang dipegang di tangan"
    ],
    html: `<div class="listening-structured">
<h2>Soal</h2>
<p>Di universitas, guru tari dan 2 anggota klub tari berbicara tentang persiapan kontes tari tinggal 1 bulan lagi. Mereka merasa ada yang kurang dan mendiskusikan berbagai ide untuk membuat tarian mereka lebih menarik. Apa yang akhirnya klub tari putuskan untuk lakukan?</p>

<h2>Transkrip</h2>
<p><strong>Guru:</strong> Kontes tari tinggal 1 bulan lagi ya. Tahun ini kita harus menang.</p>
<p><strong>Mahasiswi:</strong> Ya. Kita sedikit orang, jadi ada sesuatu yang kurang ya.</p>
<p><strong>Mahasiswi:</strong> Walaupun sedikit orang, untuk terlihat keren, bagaimana kalau memasukkan gerakan yang lebih sulit?</p>
<p><strong>Guru:</strong> Hmm, dari segi waktu, memasukkan gerakan sulit sekarang agak sulit.</p>
<p><strong>Mahasiswi:</strong> Tahun lalu ada tim yang kostumnya berubah saat menari, saya kaget. Bagaimana kalau kita variasikan dengan kostum atau alat peraga?</p>
<p><strong>Guru:</strong> Kostum sudah jadi ya?</p>
<p><strong>Mahasiswi:</strong> Ya.</p>
<p><strong>Mahasiswi:</strong> Kalau ingin memberi kesan, bagaimana kalau mengganti sebagian lagu menjadi lagu yang keren? Ada satu lagi lagu kandidat. Bisakah mengganti bagian awal tari dengan lagu itu?</p>
<p><strong>Guru:</strong> Hmm, daripada itu, mendingan kita cari ide dengan alat peraga ya. Sesuatu yang dipegang di tangan. Dengan gambaran tarian kali ini, rasanya cocok kalau pakai sesuatu bernuansa Jepang. Misalnya kipas (扇子).</p>
<p><strong>Mahasiswi:</strong> Dengan kipas bisa berubah kesannya ya?</p>
<p><strong>Guru:</strong> Kalau dibuka lebar-lebar, gerakan terlihat lebih besar menurutku.</p>
<p><strong>Mahasiswi:</strong> Kalau begitu ayo kita coba itu.</p>

<h2>Pilihan Jawaban</h2>
<ul>
<li><strong>A.</strong> Memasukkan gerakan yang lebih sulit — 「もっと難しい動きを取り入れる」</li>
<li><strong>B.</strong> Mengubah sebagian lagu — 「曲を一部変える」</li>
<li><strong>C.</strong> Ganti kostum dengan yang lain — 「衣装を他のものに変える」</li>
<li><strong>D.</strong> Menambahkan benda yang dipegang di tangan — 「手に持つものを取り入れる」</li>
</ul>

<h2>Jawaban Benar</h2>
<p><strong>D</strong> — Menambahkan benda yang dipegang di tangan (扇子/kipas)</p>

<h2>Penjelasan</h2>
<p>Beberapa opsi dibahas: (1) gerakan sulit — ditolak karena waktu tidak cukup; (2) ganti sebagian lagu — tapi harus merevisi koreografi juga, terlalu merepotkan; (3) ganti kostum — kostum sudah jadi. Akhirnya diputuskan menggunakan alat peraga berupa <strong>扇子 (kipas lipat)</strong> yang dipegang di tangan. Dengan membuka kipas lebar-lebar, gerakan terlihat lebih besar dan memberi kesan bernuansa Jepang. Jawaban D.</p>
</div>`
  },

  // Problem 5 Q2 (1384) ans=B — 桜遊園地 group trip → November
  1384: {
    questionTranslation: "2 orang mahasiswa mendengarkan radio tentang 桜遊園地 (Taman Hiburan Sakura). Kapan orang pertama ingin pergi bersama klub?",
    optionTranslations: [
      "10月 (Oktober — diskon mahasiswa)",
      "11月 (November — kupon diskon ¥500)",
      "12月 (Desember — undian berhadiah)",
      "2月 (Februari)"
    ],
    html: `<div class="listening-structured">
<h2>Soal</h2>
<p>2 orang mahasiswa mendengarkan iklan radio tentang Taman Hiburan Sakura (桜遊園地). Mereka berencana pergi bersama anggota klub. Kapan mereka memutuskan untuk pergi?</p>

<h2>Transkrip</h2>
<p><strong>Radio (アナウンサー):</strong> Taman Hiburan Sakura, sebagai ungkapan terima kasih kepada pengunjung, menyiapkan layanan spesial setiap bulan dari Oktober hingga Desember. Oktober: tunjukkan kartu mahasiswa di pintu masuk, tiket masuk setengah harga. Ini kesempatan untuk mahasiswa! November: setiap orang mendapat 1 lembar kupon diskon ¥500 yang bisa digunakan di toko dan restoran. Desember: di pintu masuk dibagikan undian, setiap hari diadakan pengundian. Tersedia hadiah mewah seperti paspor tahunan dan merchandise asli Sakura Park. Selain itu, arena skating yang populer setiap tahun juga dibuka tahun ini selama 2 bulan, Desember dan Januari. Silakan datang dan buat kenangan indah di Taman Hiburan Sakura!</p>
<p><strong>Mahasiswa 1:</strong> Taman Hiburan Sakura enak ya. Kata teman-teman klub mau jalan-jalan ke suatu tempat.</p>
<p><strong>Mahasiswa 2:</strong> Setuju! Bulan yang ada diskon mahasiswa itu bagus, tapi...</p>
<p><strong>Mahasiswa 1:</strong> Saat itu aku sedang sibuk kerja paruh waktu.</p>
<p><strong>Mahasiswa 2:</strong> Nggak usah dipaksakan.</p>
<p><strong>Mahasiswa 1:</strong> Kalau setelah itu semua orang bisa dapat kupon ¥500, oke ya.</p>
<p><strong>Mahasiswa 2:</strong> Ya, ayo kita ajak semuanya.</p>

<h2>Pilihan Jawaban</h2>
<ul>
<li><strong>A.</strong> 10月 (Oktober) — diskon mahasiswa</li>
<li><strong>B.</strong> 11月 (November) — kupon ¥500 untuk semua</li>
<li><strong>C.</strong> 12月 (Desember) — undian berhadiah</li>
<li><strong>D.</strong> 2月 (Februari)</li>
</ul>

<h2>Jawaban Benar</h2>
<p><strong>B</strong> — 11月 (November)</p>

<h2>Penjelasan</h2>
<p>Oktober ada diskon mahasiswa, tapi mahasiswa 1 sibuk kerja paruh waktu. November semua orang mendapat kupon diskon ¥500 — mereka sepakat pergi bulan itu. Desember populer karena undian berhadiah tapi diperkirakan ramai. Jawaban B (11月/November).</p>
</div>`
  },

  // Problem 5 Q3 (1385) ans=D — 桜遊園地 skating → February
  1385: {
    questionTranslation: "Kedua mahasiswa yang sama mendengarkan iklan yang sama. Kapan mereka berencana pergi berdua ke arena skating?",
    optionTranslations: [
      "10月 (Oktober)",
      "11月 (November)",
      "12月 (Desember)",
      "2月 (Februari)"
    ],
    html: `<div class="listening-structured">
<h2>Soal</h2>
<p>Melanjutkan percakapan sebelumnya. Kedua mahasiswa juga berencana pergi berdua ke arena skating di Taman Hiburan Sakura. Kapan mereka berencana pergi?</p>

<h2>Transkrip</h2>
<p>(Lanjutan dari percakapan sebelumnya)</p>
<p><strong>Mahasiswa 1:</strong> Aku juga mau main skating.</p>
<p><strong>Mahasiswa 2:</strong> Ayo kita pergi berdua saat arena skating buka.</p>
<p><strong>Mahasiswa 1:</strong> Undian di taman hiburan itu katanya hadiahnya mewah, jadi populer.</p>
<p><strong>Mahasiswa 2:</strong> Kayaknya akan ramai, jadi jangan periode itu. Ayo bulan berikutnya saja.</p>
<p><strong>Mahasiswa 1:</strong> Oke.</p>

<h2>Pilihan Jawaban</h2>
<ul>
<li><strong>A.</strong> 10月 (Oktober)</li>
<li><strong>B.</strong> 11月 (November)</li>
<li><strong>C.</strong> 12月 (Desember)</li>
<li><strong>D.</strong> 2月 (Februari)</li>
</ul>

<h2>Jawaban Benar</h2>
<p><strong>D</strong> — 2月 (Februari)</p>

<h2>Penjelasan</h2>
<p>Arena skating buka Desember dan Januari. Undian berhadiah bulan Desember membuat taman hiburan ramai. Mereka memutuskan melewati "periode itu" (Desember–Januari) dan pergi "bulan berikutnya" yaitu Februari. Jawaban D (2月/Februari).</p>
</div>`
  }
};

let applied = 0, skipped = 0;

for (const [orderIndex, data] of Object.entries(overrides)) {
  const rows = await sql`
    SELECT id, order_index, question_number, correct_answer, options, explanation_id, explanation_status
    FROM nihonez_questions
    WHERE test_url = ${TEST_URL}
      AND order_index = ${parseInt(orderIndex)}
      AND section_name = 'Listening'
  `;

  if (rows.length === 0) {
    console.log(`  ⚠️ Q${orderIndex}: not found in DB`);
    skipped++;
    continue;
  }

  const row = rows[0];

  if (row.explanation_id && row.explanation_status === 'manual_transcript') {
    console.log(`  ⏭️ Q${orderIndex} already has explanation_id, skipping`);
    skipped++;
    continue;
  }

  if (APPLY) {
    await sql`
      UPDATE nihonez_questions
      SET explanation_id = ${data.html},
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
