import fs from "node:fs";
import postgres from "postgres";

const TEST_URL = "https://nihonez.com/jlpt-test/jlpt-n3-mock-test-july-2025/";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const rows = await sql`
  SELECT id, order_index, question_number, correct_answer, options, options_html
  FROM nihonez_questions
  WHERE test_url = ${TEST_URL}
    AND level = 'N3' AND section_name = 'Listening'
  ORDER BY order_index
`;
console.log(`Found ${rows.length} questions for N3 Jul 2025 Listening`);

const overrides = {

  // ── PROBLEM 1 (Q166-Q170) — text-based dialogue, 4 options ──

  // Q1 (166) ans=A — put box in bedroom shelf
  166: {
    questionTranslation: "Di rumah, pria dan wanita berbicara. Apa yang dilakukan wanita terhadap paket yang datang?",
    optionTranslations: ["Masukkan ke rak di kamar tidur", "Berikan ke Hanako", "Buka kotaknya", "Taruh di depan pintu masuk"],
    rationale: "Wanita pergi keluar. Pria diminta menyimpan paket di rak kamar tidur saat tiba. Pria: 'Aku tidak akan membuka kotaknya, aku langsung masukkan.' Wanita: 'Jangan taruh di depan pintu ya.' Jawaban A.",
  },

  // Q2 (167) ans=B — check materials again before printing
  167: {
    questionTranslation: "Di universitas, mahasiswa dan dosen berbicara. Apa yang dilakukan mahasiswa terlebih dahulu setelah ini?",
    optionTranslations: ["Cetak materi/presentasi", "Periksa materi lagi sekali", "Siapkan komputer", "Tes mikrofon"],
    rationale: "Dosen: 'Tadi ada kesalahan kanji nama pembicara, sudah diperbaiki. Periksa sekali lagi kalau ada kesalahan lain, lalu cetak.' Mahasiswa langsung cetak. Jawaban B (periksa materi dulu).",
  },

  // Q3 (168) ans=D — move box to warehouse
  168: {
    questionTranslation: "Di kantor, wanita dan pria berbicara. Apa yang dilakukan pria terlebih dahulu setelah ini?",
    optionTranslations: ["Hadir rapat", "Minta perbaikan AC", "Pergi ke bank", "Pindahkan kotak ke gudang"],
    rationale: "AC ruang rapat rusak, teknisi datang 1 jam lagi. Wanita minta pria mengarahkan teknisi, tapi pria harus ke bank. Wanita juga minta kotak kardus di bawah AC dipindah ke gudang karena teknisi sulit bekerja. Pria akan pindahkan kotak dulu, lalu ke bank. Jawaban D.",
  },

  // Q4 (169) ans=C — add connecting words between sentences
  169: {
    questionTranslation: "Di sekolah bahasa Jepang, guru dan mahasiswa asing pria berbicara. Bagaimana mahasiswa pria memperbaiki karangannya?",
    optionTranslations: ["Memperbaiki kesalahan kata", "Menggunakan tata bahasa yang dipelajari di kelas", "Menambah kata penghubung antar kalimat", "Menambah isi konten"],
    rationale: "Guru: 'Karanganmu tidak ada kesalahan kata, tapi saat menulis bahasa Jepang, gunakan kata penghubung seperti 次に, つまり agar mudah dibaca.' Jawaban C (menambah kata penghubung antar kalimat).",
  },

  // Q5 (170) ans=C — bring to exchange center
  170: {
    questionTranslation: "Mahasiswa asing pria dan wanita berbicara. Apa yang dilakukan mahasiswa pria terhadap kipas angin yang tidak dipakai?",
    optionTranslations: ["Buang sebagai sampah", "Berikan ke teman", "Bawa ke pusat pertukaran universitas", "Jual di internet"],
    rationale: "Wanita menyarankan berbagai opsi. Pria sudah coba beri ke teman tapi tidak ada yang mau. Wanita sarankan bawa ke pusat pertukaran (交流センター) universitas yang mengumpulkan barang bekas untuk mahasiswa lain. Pria setuju. Jawaban C.",
  },

  // ── PROBLEM 2 (Q171-Q176) — text-based dialogue, 4 options ──

  // Q1 (171) ans=A — go to sea (beach trip with hotels and fish food)
  171: {
    questionTranslation: "Di rumah, pria dan wanita berbicara. Apa yang mereka putuskan untuk dilakukan saat liburan musim panas?",
    optionTranslations: ["Pergi bermain ke laut", "Mendaki gunung", "Pergi melihat festival", "Pergi melihat kuil"],
    rationale: "Pria ajak ke laut, wanita mau. Pria: 'Kalau laut, makanan ikannya enak, juga ada hotel bagus.' Mereka setuju ke laut karena tahun lalu sudah ke gunung. Jawaban A.",
  },

  // Q2 (172) ans=C — Friday group lesson
  172: {
    questionTranslation: "Di tempat les gitar, wanita dan guru berbicara. Pelajaran apa yang diterima wanita mulai minggu depan?",
    optionTranslations: ["Rabu, grup", "Rabu, privat", "Jumat, grup", "Jumat, privat"],
    rationale: "Wanita tidak bisa ikut Rabu grup lagi. Guru sarankan privat, tapi wanita lebih suka grup. Guru: 'Ganti hari lain?' Wanita: 'Jumat bisa.' Guru: 'Jumat grup tidak beda jauh.' Wanita setuju ke Jumat grup. Jawaban C.",
  },

  // Q3 (173) ans=D — write about how your thinking changed
  173: {
    questionTranslation: "Di SMA, murid pria dan wanita berbicara tentang tugas menulis ulasan buku. Apa yang wanita sarankan untuk ditulis?",
    optionTranslations: ["Yang ingin disampaikan penulis", "Alasan memilih buku", "Kesamaan antara karakter buku dan diri sendiri", "Perubahan cara berpikir sendiri"],
    rationale: "Wanita awalnya menulis alasan memilih buku dan kesamaan dengan karakter. Tapi dapat nasihat senior: 'Tulis bagaimana pikiranmu berubah setelah membaca.' Lebih mudah menulis tentang diri sendiri daripada karakter. Jawaban D.",
  },

  // Q4 (174) ans=A — worried about using keigo correctly
  174: {
    questionTranslation: "Di universitas, mahasiswa pria dan wanita berbicara tentang pekerjaan paruh waktu. Apa yang dikhawatirkan mahasiswa pria?",
    optionTranslations: ["Bisa menggunakan bahasa hormat dengan benar atau tidak", "Bisa mengingat produk atau tidak", "Bisa mendapat waktu kegiatan klub atau tidak", "Bisa menjalin hubungan baik dengan pegawai toko atau tidak"],
    rationale: "Pria mulai kerja di toko alat olahraga. Khawatir: 'Pertama kali kerja, apakah bisa menggunakan keigo dengan benar?' Soal produk, pengalaman olahraganya banyak, jadi tidak masalah. Jawaban A.",
  },

  // Q5 (175) ans=B — move to town where parents live
  175: {
    questionTranslation: "Di kantor, pria dan wanita berbicara. Mengapa wanita keluar dari perusahaan saat ini?",
    optionTranslations: ["Karena diajak perusahaan bagus", "Karena pindah ke kota tempat orang tua tinggal", "Karena lembur bertambah", "Karena banyak perjalanan dinas dan berat"],
    rationale: "Pria: 'Dengar kamu keluar, diajak perusahaan bagus?' Wanita: 'Tidak, aku pindah ke kota tempat orang tua. Ayah dan ibu sudah tua, lebih tenang kalau dekat.' Jawaban B.",
  },

  // Q6 (176) ans=D — keep impression from changing
  176: {
    questionTranslation: "Di radio, wanita berbicara. Saat memperbaiki boneka binatang yang sudah tua, apa yang paling diperhatikan wanita?",
    optionTranslations: ["Membersihkan kotoran dengan bersih", "Menjahit bagian yang robek agar tidak kelihatan", "Mengembalikan ke kondisi saat dibeli", "Menjaga agar kesan/impressi tidak berubah"],
    rationale: "Wanita: 'Kotoran bisa dibersihkan, robekan bisa dijahit. Tapi yang paling dijaga adalah agar kesan boneka tidak berubah. Bukan mengembalikan ke bentuk saat dibeli, tapi memastikan kesan tidak berubah.' Jawaban D.",
  },

  // ── PROBLEM 3 (Q177-Q179) — picture-based, 4 options ──

  // Q1 (177) ans=B — what they write in notebook (content, not color)
  177: {
    questionTranslation: "Di kantor, pria dan wanita berbicara. Apa yang mereka bicarakan?",
    optionTranslations: ["Gambar 1: Warna buku catatan yang populer", "Gambar 2: Isi yang ditulis di buku catatan", "Gambar 3: Alasan mulai menggunakan buku catatan", "Gambar 4: Cara memilih buku catatan"],
    rationale: "Wanita: 'Warna catatanmu bagus.' Pria: 'Jadwal kerja dan catatan dari koran/rapat.' Wanita: 'Aku pakai buku catatan, tapi tulis diary sederhana.' Mereka bicara tentang isi buku catatan. Jawaban B.",
  },

  // Q2 (178) ans=B — quiet & small size (good)
  178: {
    questionTranslation: "Wanita dan pria berbicara. Bagaimana mesin cuci baru dibanding yang lama menurut wanita?",
    optionTranslations: ["Gambar 1: Suara tenang, ukuran besar — bagus", "Gambar 2: Suara tenang, ukuran kecil — bagus", "Gambar 3: Hemat, ukuran besar — bagus", "Gambar 4: Hemat, ukuran kecil — bagus"],
    rationale: "Wanita: 'Mesin cuci baru hampir tidak ada suaranya, ukuran lebih kecil dari sebelumnya.' Tapi tidak bisa cuci futon. Pria: 'Hemat air dan listrik?' Wanita: 'Itu kurang tahu.' Yang jelas: suara tenang + ukuran kecil. Jawaban B.",
  },

  // Q3 (179) ans=C — how to concentrate on studying
  179: {
    questionTranslation: "Di radio, pria berbicara. Apa yang dibicarakan pria?",
    optionTranslations: ["Gambar 1: Game dan manga yang berguna untuk belajar", "Gambar 2: Cara membereskan meja dengan baik", "Gambar 3: Cara berkonsentrasi saat belajar", "Gambar 4: Postur yang benar saat membaca buku"],
    rationale: "Pria: 'Saat tidak bisa konsentrasi belajar karena game/manga, singkirkan barang yang tidak diperlu belajar. Postur juga penting untuk konsentrasi lama.' Topiknya cara berkonsentrasi belajar. Jawaban C.",
  },

  // ── PROBLEM 4 (Q180-Q183) — picture-based, 3 options ──

  // Q1 (180) ans=B — "降ります" (I'm getting off) when train is crowded
  180: {
    questionTranslation: "Anda sudah sampai di stasiun tujuan. Kereta penuh. Apa yang Anda katakan?",
    optionTranslations: ["Gambar 1: 'Silakan antre (並んでください)'", "Gambar 2: 'Saya mau turun (降ります)'", "Gambar 3: 'Permisi (お邪魔します)'"],
    rationale: "Kereta penuh dan Anda mau turun. 'Silakan antre' tidak tepat (itu untuk naik). 'Saya mau turun (降ります)' tepat. 'Permisi' (お邪魔します) digunakan saat masuk rumah orang. Jawaban B.",
  },

  // Q2 (181) ans=A — "この本読んでみない?" (want to recommend a book)
  181: {
    questionTranslation: "Anda ingin teman membaca buku favorit Anda. Apa yang Anda katakan?",
    optionTranslations: ["Gambar 1: 'Mau baca buku ini? (読んでみない?)'", "Gambar 2: 'Aku mau baca buku ini (読んでたんだ)'", "Gambar 3: 'Buku ini bagaimana? (どうだった?)'"],
    rationale: "Ingin teman membaca buku favorit Anda. 'Mau coba baca buku ini?' (読んでみない?) tepat sebagai ajakan. Jawaban A.",
  },

  // Q3 (182) ans=C — "コピー手伝おうか" (want to help junior with copying)
  182: {
    questionTranslation: "Di kantor, junior sedang menggandakan dokumen. Anda ingin membantu. Apa yang Anda katakan?",
    optionTranslations: ["Gambar 1: 'Hei, mau bantu aku? (手伝ってくれる?)'", "Gambar 2: 'Coba bantu itu (手伝ってあげたら)'", "Gambar 3: 'Kubantu fotokopinya? (手伝おうか)'"],
    rationale: "Junior sedang menggandakan, Anda ingin membantu. 'Kubantu fotokopinya?' (コピー手伝おうか) tepat. '手伝ってくれる?' berarti minta bantuan ke diri sendiri. Jawaban C.",
  },

  // Q4 (183) ans=C — "吉田課長はいらっしゃいますか?" (polite way to ask for someone)
  183: {
    questionTranslation: "Anda datang untuk kunjungan bisnis. Anda ingin bertemu Kepala Bagian Yoshida. Apa yang Anda katakan?",
    optionTranslations: ["Gambar 1: '吉田課長はご覧になりますか?' (apakah Kepala Yoshida melihat?)", "Gambar 2: '吉田課長にお会いしましょうか?' (mau bertemu Kepala Yoshida?)", "Gambar 3: '吉田課長はいらっしゃいますか?' (apakah Kepala Yoshida ada?)"],
    rationale: "Saat datang ke kantor orang dan ingin bertemu seseorang, gunakan '〜はいらっしゃいますか?' (apakah ... ada?) — ini bentuk hormat yang tepat. Jawaban C.",
  },

  // ── PROBLEM 5 (Q184-Q192) — audio-only, 3 options ──

  // Q1 (184) ans=A — "伝えておきます" (I'll let them know)
  184: {
    questionTranslation: "Perintah: 'Tolong sampaikan ke Shimada-san agar datang ke ruang penelitian saya.' Jawaban yang tepat:",
    optionTranslations: ["'Akan saya sampaikan (伝えておきます)'", "'Oh, saya juga ikut pergi? (私も一緒に行くんですか?)'", "'Saya tidak tahu apakah sudah ke ruang penelitian (行ったかどうか分かりません)'"],
    rationale: "Diminta menyampaikan pesan. 'Akan saya sampaikan' (伝えておきます) tepat. Jawaban A.",
  },

  // Q2 (185) ans=C — "え、負けちゃったの?" (lost the tennis match?)
  185: {
    questionTranslation: "Pernyataan: 'Pertandingan tennis kemarin. Sudah banyak latihan, kupikir bisa menang, tapi...' Jawaban yang tepat:",
    optionTranslations: ["'Kupikir tidak bisa menang ya (勝てないと思ってたんだね)'", "'Selamat, bagus ya (おめでとう、良かったね)'", "'Eh, kalah? (負けちゃったの?)'"],
    rationale: "Banyak latihan, pikir bisa menang, TAPI... — artinya kalah. 'Selamat' tidak tepat karena kalah. 'Kupikir tidak bisa menang' juga tidak cocok karena dia pikir bisa menang. 'Eh, kalah?' (負けちゃったの?) tepat sebagai respons kaget. Jawaban C.",
  },

  // Q3 (186) ans=B — "今日は私だよ" (it's my turn to clean today)
  186: {
    questionTranslation: "Pertanyaan: 'Membersihkan dapur hari ini?' Jawaban yang tepat:",
    optionTranslations: ["'Oke, kubersihkan ya (分かった、おくね)'", "'Hari ini giliranku (今日は私だよ)'", "'Sudah dibersihkan ya (掃除してくれたんだね)'"],
    rationale: "'Membersihkan dapur hari ini?' — 'Hari ini giliranku' (今日は私だよ) tepat karena menunjukkan giliran. Jawaban B.",
  },

  // Q4 (187) ans=B — "はい、何かあったら伺います" (yes, I'll ask if something comes up)
  187: {
    questionTranslation: "Perintah: 'Kalau ada yang tidak dipahami dalam pekerjaan, kapan saja tanya saya.' Jawaban yang tepat:",
    optionTranslations: ["'Kapan saya bisa bertanya? (いつ教えてもらえるんですか?)'", "'Baik, kalau ada yang terjadi saya akan bertanya (何かあったら伺います)'", "'Sekarang lebih baik ya (今の方がいいんですね)'"],
    rationale: "Atasan bilang 'Kapan saja tanyakan.' Respons yang tepat: 'Baik, kalau ada saya akan bertanya' (伺います — bentuk hormat). Jawaban B.",
  },

  // Q5 (188) ans=A — "結構時間かかったね" (took quite a while)
  188: {
    questionTranslation: "Pernyataan: 'Akhirnya konstruksi jembatan di sungai selesai ya.' Jawaban yang tepat:",
    optionTranslations: ["'Butuh waktu lama ya (結構時間かかったね)'", "'Senang cepat selesai (早く終わってよかったね)'", "'Ternyata butuh waktu lebih lama (もう少しかかるんだね)'"],
    rationale: "Konstruksi 'akhirnya' (ようやく) selesai — artinya memang butuh waktu lama. 'Butuh waktu lama ya' (結構時間かかったね) tepat karena setuju. Jawaban A.",
  },

  // Q6 (189) ans=C — "はい、どんな仕事ですか?" (yes, what kind of job?)
  189: {
    questionTranslation: "Perintah: 'Yamada-san, kalau bisa, ada pekerjaan yang ingin saya minta tolong.' Jawaban yang tepat:",
    optionTranslations: ["'Baik, saya akan minta sekarang (今から頼んでみます)'", "'Belum selesai (まだできてません)'", "'Baik, pekerjaan apa? (どんな仕事ですか?)'"],
    rationale: "Seseorang ingin meminta tolong pekerjaan. 'Baik, pekerjaan apa?' (どんな仕事ですか?) tepat sebagai respons. Jawaban C.",
  },

  // Q7 (190) ans=A — "きっと大丈夫だよ" (I'm sure it'll be fine)
  190: {
    questionTranslation: "Pernyataan: 'Chen-kun bilang mau interview kerja di Jepang. Semoga berhasil ya.' Jawaban yang tepat:",
    optionTranslations: ["'Pasti tidak masalah (きっと大丈夫だよ)'", "'Senang sudah diputuskan, ayo rayakan (決まってよかった、お祝いしよう)'", "'Wawancara tidak berjalan baik ya (面接うまくいかなかったんだね)'"],
    rationale: "Chen-kun 'akan' interview (受けるって言ってた), belum tahu hasilnya. Jadi 'Pasti tidak masalah' (きっと大丈夫だよ) sebagai dukungan tepat. Jawaban A.",
  },

  // Q8 (191) ans=B — "うん、私も難しいと思う" (yeah, I think it's difficult too)
  191: {
    questionTranslation: "Pernyataan: 'Meskipun ada berbagai kelas, tidak ada yang sesulit kelas Profesor Ueda ya.' Jawaban yang tepat:",
    optionTranslations: ["'Memang tidak sulit (確かに難しくないね)'", "'Ya, aku juga pikir sulit (私も難しいと思う)'", "'Eh, hari ini tidak ada kelas? (今日は授業ないの?)'"],
    rationale: "Berbicara tentang kelas Profesor Ueda yang sangat sulit. 'Ya, aku juga pikir sulit' (私も難しいと思う) tepat karena setuju. 'Tidak sulit' berarti kebalikan. Jawaban B.",
  },

  // Q9 (192) ans=C — "来週は急に出張が入ってすみません" (sorry, next week I have sudden business trip)
  192: {
    questionTranslation: "Permintaan: 'Saito-san, bisakah Anda hadir rapat minggu depan? Saya ingin mendengar pendapat Anda.' Jawaban yang tepat:",
    optionTranslations: ["'Pasti tidak masalah (きっと大丈夫だよ)'", "'Minggu depan tidak bisa hadir? (来週出席してくれないんですか?)'", "'Maaf, minggu depan tiba-tiba ada perjalanan dinas (来週は急に出張が入ってすみません)'"],
    rationale: "Diminta hadir rapat minggu depan. 'Maaf, minggu depan tiba-tiba ada perjalanan dinas' (来週は急に出張が入ってすみません) tepat sebagai penolakan sopan. Jawaban C.",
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
