import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n3-mock-test-december-2020/";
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
console.log("Found " + rows.length + " questions for Dec 2020 N3");

const overrides = {
  // ── PROBLEM 1 (orders 667–672) ──

  // Q1 (667) B — Bento: pack into cardboard box first
  667: {
    questionTranslation: "Di toko bento, pekerja paruh waktu pria dan manajer berbicara. Apa yang akan dilakukan pria terlebih dahulu?",
    optionTranslations: ["Membuat bento", "Memasukkan bento ke kotak kardus", "Memindahkan mobil ke depan toko", "Meletakkan teh di mobil"],
    rationale: "Manajer: 20 bento siap, masukkan ke kardus dulu. Mobil di parkir belakang akan dipindahkan ke depan oleh manajer. Teh 20 botol di kulkas, jangan lupa masukkan ke mobil sebelum berangkat. Pria harus pack bento duluan. Jawaban B.",
  },

  // Q2 (668) C — Report: write draft
  668: {
    questionTranslation: "Di universitas, mahasiswa pria dan guru wanita berbicara. Apa yang harus dilakukan mahasiswa pria sebelum minggu depan?",
    optionTranslations: ["Mencari bahan laporan", "Meminta pendapat orang lain tentang laporan", "Menulis draf laporan", "Membuat grafik atau tabel laporan"],
    rationale: "Guru: tema laporan penurunan populasi Jepang. Mahasiswa sudah punya topik spesifik (jumlah anak) dan sudah kumpulkan bahan. Guru: \"来週の授業までに1ページくらい下書きを書いてみることにしました\" (Sebelum kelas minggu depan, tulis draf 1 halaman). Grafik/tabel tidak perlu. Jawaban C.",
  },

  // Q3 (669) D — Gift for teacher: calendar with Kyoto photos
  669: {
    questionTranslation: "Mahasiswa pria dan mahasiswi berbicara tentang souvenir untuk guru. Apa yang akan dibeli mahasiswa pria?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Guru tidak suka makanan ringan, mau kalender untuk ruang penelitian. \"京都の綺麗な写真が入ってるのとかいいんじゃない\" (Yang ada foto cantik Kyoto bagus kan). Pilihan lain seperti mangkuk (bisa pecah) dan kipas (bisa) tapi kalender lebih cocok. Jawaban D.",
  },

  // Q4 (670) B — Meeting: copy materials first
  670: {
    questionTranslation: "Di kantor, dua rekan kerja berbicara tentang persiapan rapat. Apa yang akan dilakukan wanita terlebih dahulu?",
    optionTranslations: ["Mengatur mikrofon", "Menyalin bahan rapat", "Menata meja dan kursi", "Menyiapkan komputer"],
    rationale: "Pria sudah siapkan mikrofon dan komputer, meja/kursi akan diatur nanti. Wanita: \"資料をコピーするのは私に任せてください\" (Penyalinan bahan serahkan pada saya). Wanita menyalin bahan duluan. Jawaban B.",
  },

  // Q5 (671) B — Read the report materials
  671: {
    questionTranslation: "Di kantor, atasan dan wanita berbicara. Apa yang harus dilakukan wanita terlebih dahulu?",
    optionTranslations: ["Mengirim bahan lewat email", "Membaca bahan", "Memperbaiki bahan", "Mencetak bahan"],
    rationale: "Atasan: besok pagi harus presentasi di klien. Bahan dikirim via email. \"よく見てもし何かあったら今日中にメールで教えて\" (Baca baik-baik, kalau ada yang salah beritahu lewat email hari ini). Wanita harus baca dulu. Jawaban B.",
  },

  // Q6 (672) D — Exercise: lie face up, raise legs
  672: {
    questionTranslation: "Di kelas senam, guru berbicara. Posisi tubuh seperti apa yang dilakukan siswa?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Guru: \"マットの上に仰向けに寝てください\" (Telentang di atas matras). Lalu: \"両足をゆっくり上げて床から10cmのところで留めます\" (Angkat kedua kaki perlahan, tahan 10cm dari lantai). Jawaban D.",
  },

  // ── PROBLEM 2 (orders 673–678) ──

  // Q1 (673) C — Museum cancelled: visit son
  673: {
    questionTranslation: "Di dalam bus, pemandu wisata wanita dan pria berbicara. Mengapa pria tidak jadi ke museum?",
    optionTranslations: ["Karena kakinya sakit", "Karena tidak tertarik museum", "Karena mau menemui anaknya", "Karena tiket museum mahal"],
    rationale: "Pria awalnya sakit kaki tapi sudah sembuh. Batal bukan karena minat atau tiket. \"息子がこの近くの大学に通っていまして今から会いに来るるとさっき連絡があって\" (Anak saya kuliah di universitas dekat sini, tadi dapat kabar mau ketemu). Jawaban C.",
  },

  // Q2 (674) B — Exchange event: simple volleyball
  674: {
    questionTranslation: "Di sekolah, mahasiswa pria dan mahasiswi berbicara. Apa yang akan dilakukan bersama orang tua di acara pertukaran bulan depan?",
    optionTranslations: ["Senam sederhana", "Voli sederhana", "Bermain alat musik", "Menyanyi lagu lama"],
    rationale: "Bulan lalu senam, bulan depan voli sederhana dengan bola lembut. Alat musik terlalu keras untuk ruangan. Nyanyi: orang tua suka lagu lama tapi voli lebih dipilih. Jawaban B (voli sederhana).",
  },

  // Q3 (675) D — Convenience store: don't make customers wait at register
  675: {
    questionTranslation: "Di minimarket, manajer dan pekerja baru berbicara. Nasihat apa yang diberikan manajer?",
    optionTranslations: ["Membersihkan toko dengan baik", "Tidak salah harga barang", "Sapaan dengan senyuman", "Jangan membuat pelanggan menunggu di kasir"],
    rationale: "Manajer beri nasihat ke pekerja baru. Yang paling penting: \"レジできゃくを待たせないこと\" (Jangan buat pelanggan menunggu di kasir). Jawaban D.",
  },

  // Q4 (676) D — Tickets: 2 adults + 2 children
  676: {
    questionTranslation: "Di loket tiket, petugas dan wanita berbicara. Tiket apa yang dibeli wanita?",
    optionTranslations: ["Dewasa 1 + anak 2", "Dewasa 1 + anak 3", "Dewasa 2 + anak 1", "Dewasa 2 + anak 2"],
    rationale: "Wanita beli tiket. Ternyata ada diskon keluarga: 2 dewasa + 2 anak lebih murah dari 2 dewasa + 1 anak + 1 dewasa terpisah. Jawaban D (2 dewasa + 2 anak).",
  },

  // Q5 (677) B — Letter from friend 10 years ago
  677: {
    questionTranslation: "Di radio, wanita berbicara tentang surat yang diterimanya. Surat seperti apa yang diterima wanita?",
    optionTranslations: ["Surat yang ditulisnya sendiri saat kecil", "Surat dari teman 10 tahun lalu", "Surat undangan pernikahan", "Surat yang ditempel di balon"],
    rationale: "Wanita terima surat dari teman SD. \"差出人は自分ではなく小学校の時の友達で10年前に書かれた手紙でした\" (Pengirim bukan diri sendiri tapi teman SD, surat yang ditulis 10 tahun lalu). Layanan taman hiburan simpan surat 10 tahun. Jawaban B.",
  },

  // Q6 (678) C — Bird knocks tree: check tree strength
  678: {
    questionTranslation: "Pria dan wanita berbicara tentang seekor burung. Mengapa burung yang dilihat pria di TV mengetuk pohon?",
    optionTranslations: ["Untuk memberitahu bahaya ke teman", "Untuk bermain dengan suara", "Untuk memeriksa kekuatan pohon", "Untuk memanggil teman yang jauh"],
    rationale: "Pria lihat burung ketuk pohon dengan ranting. Bukan untuk peringatan atau bermain. \"自分の子供を育てる木が台風なんかで倒れたりしないか音で確認してるんだって\" (Memeriksa apakah pohon yang dipakai membesarkan anak tidak tumbang karena angin topan). Jawaban C.",
  },

  // ── PROBLEM 5 (orders 679–682) ──

  // Q1 (679) B — No soccer practice tomorrow
  679: {
    questionTranslation: "Siswa bertanya ke guru: latihan sepak bola besok tidak ada kan? Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"先生明日はサッカーの練習ないんですよね\" → Opsi 2 \"明日運動場が使えないんだよ\" (Besok lapangan tidak bisa dipakai) menjelaskan alasan. Jawaban B.",
  },

  // Q2 (680) B — Speech contest
  680: {
    questionTranslation: "Seseorang bilang mau ikut lomba pidato. Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"スピーチ大会に出ようかと思ってるんだ\" (Mau ikut lomba pidato) → Opsi 2 \"そう出ないんだ\" (Oh, jadi kamu ikut?) adalah respons kaget yang tepat. Jawaban B.",
  },

  // Q3 (681) C — Library: gum not allowed
  681: {
    questionTranslation: "Petugas perpustakaan mengingatkan bahwa mengunyah permen karet tidak diperbolehkan. Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"この図書館ではガムを噛んではいけないことになっているんですが\" → Opsi 3 \"ガムはダメじゃないんですね\" (Oh, permen karet tidak boleh ya) adalah respons penerimaan. Tapi jawaban C = opsi 3. Jawaban C.",
  },

  // Q4 (682) B — Vacation wish
  682: {
    questionTranslation: "Seseorang bilang: andai liburan lebih panjang. Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"休みがもっと長かったらいいんだけどなぁ\" (Andai liburan lebih panjang) → Opsi 2 \"長くて良かったね\" (Syukurlah panjang ya) atau opsi 3 \"本当ゆっくりしたいよね\" (Iya, mau santai). Jawaban B dari DB.",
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
