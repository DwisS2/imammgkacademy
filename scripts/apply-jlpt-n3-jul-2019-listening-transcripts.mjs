import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N3 Listening — Jul 2019 — listening-structured-v1
//  16 questions (Problems 1, 2, 5)
//  Source: YouTube transcript (aLCq_9teLd4)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n3-mock-test-july-2019/";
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
console.log("Found " + rows.length + " questions for Jul 2019 N3");

const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 1 — 課題理解 (orders 497–502)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 497) answer B — Welcome party → prepare presents ──
  497: {
    questionTranslation: "Di universitas, mahasiswa pria dan mahasiswi sedang berbicara. Apa yang akan dilakukan mahasiswi sebelum hari penyambutan?",
    optionTranslations: [
      "Memesan tempat acara",
      "Menyiapkan hadiah",
      "Membagi peserta ke dalam kelompok",
      "Membuat name tag peserta",
    ],
    rationale: "Pria mengatakan kelompok akan dibagikan dalam 5 orang dan pemenang dapat hadiah. \"プレゼントをあげんだけど、それ準備してくれない? 2000円ぐらいで\" (Hadiahnya tolong disiapkan, sekitar 2000 yen). Name tag sudah dibuat oleh pria. Jawaban B (menyiapkan hadiah).",
  },

  // ── Q2 (order 498) answer A — Bus tour → wear raincoat first ──
  498: {
    questionTranslation: "Di dalam bus, pemandu wisata berbicara kepada tamu. Apa yang harus dilakukan tamu terlebih dahulu?",
    optionTranslations: [
      "Memakai jas hujan",
      "Pindah ke tempat naik kapal",
      "Mendengar perhatian di kapal",
      "Memasukkan barang ke loker",
    ],
    rationale: "Pemandu: \"レインコートを今からお配りしますので、必ず来てください。来ましたら船の乗り場に移動してください\" (Jas hujan akan dibagikan sekarang, pastikan pakai. Setelah itu pindah ke dermaga). Urutan: pakai jas hujan → pindah ke dermaga → dengar perhatian → barang di loker. Jawaban A (memakai jas hujan).",
  },

  // ── Q3 (order 499) answer C — Company → email about food preferences ──
  499: {
    questionTranslation: "Di kantor, wanita dan pria sedang berbicara. Apa yang akan dilakukan pria terlebih dahulu?",
    optionTranslations: [
      "Membuat rencana kunjungan pabrik",
      "Memesan taksi",
      "Menghubungi lewat email",
      "Menentukan tempat makan",
    ],
    rationale: "Wanita meminta pria (Sato) menjadi penerjemah tamu asing. Sekretaris akan mengurus rencana pabrik dan taksi. Wanita: \"メールでどんな食べ物が好きか聞いてもらえますか?\" (Bisa tolong tanya lewat email makanan apa yang disukai?). Jawaban C (menghubungi lewat email).",
  },

  // ── Q4 (order 500) answer B — Convenience store → go to bank ──
  500: {
    questionTranslation: "Di minimarket, manajer wanita dan pria sedang berbicara. Apa yang akan dilakukan pria terlebih dahulu?",
    optionTranslations: [
      "Menelepon part-timer lain",
      "Pergi ke bank untuk menukar uang",
      "Mengerjakan kasir",
      "Membersihkan kaca jendela",
    ],
    rationale: "Manajer: part-timer Kato izin karena angin, uang koin hampir habis. \"銀行で両替してこないといけないんだけど1人だからお店出られなくて困っていたの。レジもやって欲しいんだけど先に銀行に行ってきてくれる?\" (Harus ke bank tukar uang tapi sendirian tidak bisa tinggalkan toko. Kasir juga perlu tapi tolong ke bank dulu). Jawaban B (pergi ke bank).",
  },

  // ── Q5 (order 501) answer B — Company → add birthdate, gender, phone ──
  501: {
    questionTranslation: "Di kantor, wanita dan pria sedang berbicara. Apa yang akan ditambahkan pria ke dalam daftar?",
    optionTranslations: [
      "Tanggal lahir dan jenis kelamin",
      "Tanggal lahir, jenis kelamin, dan nomor telepon",
      "Tanggal lahir, jenis kelamin, nomor telepon, dan alamat",
      "Nomor telepon dan alamat",
    ],
    rationale: "Pria (Yamashita) diminta melanjutkan daftar peserta perjalanan kantor. Pria sudah punya nama, jenis kelamin, tanggal lahir. Wanita meminta ditambahkan nomor telepon. Jawaban B (tanggal lahir, jenis kelamin, nomor telepon).",
  },

  // ── Q6 (order 502) answer B — Company → find available room ──
  502: {
    questionTranslation: "Di kantor, pria dan wanita sedang berbicara. Apa yang akan dilakukan wanita terlebih dahulu?",
    optionTranslations: [
      "Menyiapkan teh",
      "Mencari ruangan yang bisa dipakai",
      "Menyiapkan komputer",
      "Menghubungi resepsionis",
    ],
    rationale: "Atasan: AC ruang rapat lantai 1 rusak. \"他の部屋が使えるかどうか確認して予約しといて欲しいんだ\" (Tolong cek ruangan lain yang bisa dipakai dan pesan). Pria yang siapkan komputer. Jawaban B (mencari ruangan yang bisa dipakai).",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 2 — 要点理解 (orders 503–508)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 503) answer B — Landlord scolded → played guitar ──
  503: {
    questionTranslation: "Pria dan wanita sedang berbicara. Mengapa pria kemarin ditegur oleh pemilik kos?",
    optionTranslations: [
      "Karena salah hari membuang sampah",
      "Karena bermain gitar di kamar",
      "Karena suara TV keras",
      "Karena memarkir mobil di depan apartemen",
    ],
    rationale: "Pria sebelumnya pernah ditegur soal sampah tapi sudah diperbaiki. \"最近ギター買ってね、部屋で練習してたんだけど、このアパートは楽器禁止だからって\" (Baru beli gitar, latihan di kamar, tapi apartemen ini larang alat musik). Jawaban B (bermain gitar di kamar).",
  },

  // ── Q2 (order 504) answer C — Aquarium → detailed explanations ──
  504: {
    questionTranslation: "Pria dan wanita sedang berbicara. Bagian apa yang menurut pria bagus saat ke akuarium?",
    optionTranslations: [
      "Tempat dengan banyak jenis makhluk hidup",
      "Tempat dengan cara penyajian yang baru",
      "Tempat dengan penjelasan makhluk hidup yang detail",
      "Tempat yang mengadakan pengamatan",
    ],
    rationale: "Pria ke akuarium baru dekat Stasiun Midori. Jenis ikan biasa saja, cara penyajian kreatif tapi bukan baru. \"説明が面白いんだ。かなり細かくてね、色々勉強になったよ\" (Penjelasannya menarik, cukup detail, banyak belajar). Jawaban C (penjelasan makhluk hidup yang detail).",
  },

  // ── Q3 (order 505) answer A — T-shirt → confirm design ──
  505: {
    questionTranslation: "Di telepon, pegawai toko dan wanita sedang berbicara. Apa yang dikonfirmasi wanita melalui telepon?",
    optionTranslations: [
      "Desain T-shirt",
      "Ukuran T-shirt",
      "Jumlah T-shirt",
      "Tanggal pengiriman T-shirt",
    ],
    rationale: "Wanita pesan cetak T-shirt online dan ingin konfirmasi desain. \"メールで送られてきた完成イメージの写真を見たんですが、思ったより馬が暗く見えて\" (Lihat foto desain yang dikirim email, kuda terlihat lebih gelap dari perkiraan). Toko menjelaskan warna lebih terang di T-shirt asli. Jawaban A (desain T-shirt).",
  },

  // ── Q4 (order 506) answer C — Farm → wanted to use homegrown vegetables ──
  506: {
    questionTranslation: "Di radio, pria sedang berbicara. Mengapa pria berhenti dari perusahaan dan memulai pekerjaan pertanian?",
    optionTranslations: [
      "Karena pertanian adalah keahliannya",
      "Karena ingin membantu orang tua",
      "Karena ingin membuat produk dari sayuran rumah sendiri",
      "Karena ingin menghasilkan banyak uang",
    ],
    rationale: "Orang tua bertani, pria kerja di perusahaan bumbu. Saat akhir pekan bantu orang tua di sawah. \"うちで作った野菜を使った商品を思いつき色々作ってみたくなりました\" (Terpikir ingin membuat produk dari sayuran yang ditanam sendiri). Jawaban C.",
  },

  // ── Q5 (order 507) answer A — Restaurant → menu changes daily ──
  507: {
    questionTranslation: "Pria sedang berbicara tentang restoran. Keistimewaan restoran yang dipilih pria?",
    optionTranslations: [
      "Masakan berubah setiap hari",
      "Restoran yang tenang",
      "Pelayan yang ramah",
      "Satu gelas wine gratis",
    ],
    rationale: "Pria merekomendasikan restoran yang dia suka. Disebutkan semua pilihan (menu berubah, tenang, ramah, wine gratis) tapi yang jadi alasan utama pria memilihnya adalah menu yang berubah setiap hari. Jawaban A (masakan berubah setiap hari).",
  },

  // ── Q6 (order 508) answer C — Marathon → townspeople cheering ──
  508: {
    questionTranslation: "Pria sedang berbicara tentang maraton. Mengapa pria senang berlari maraton?",
    optionTranslations: [
      "Karena bisa berlari melewati tempat wisata",
      "Karena bisa melihat alam yang indah",
      "Karena senang dengan dukungan penduduk kota",
      "Karena bisa berlari bersama teman",
    ],
    rationale: "Pria membicarakan pengalaman maraton. \"町の人の応援がうれしいから\" (Karena dukungan penduduk kota membuat senang). Semua pilihan disebutkan tapi yang paling ditekankan adalah dukungan penduduk. Jawaban C.",
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 発話表現 (orders 509–512)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 509) answer B — Trip confirmation ──
  509: {
    questionTranslation: "Seseorang bertanya kepada Nakata apakah dia ikut perjalanan. Jawaban yang tepat?",
    optionTranslations: [
      "1",
      "2",
      "3",
    ],
    rationale: "\"中田さん、今度の旅行中田さんも行くでしょ?\" (Nakata, kamu ikut perjalanan kan?) → Opsi 2 \"もちろん行くよ\" (Tentu saja ikut) adalah jawaban konfirmasi yang tepat. Opsi 1 aneh, opsi 3 menunjukkan kaget soal pembatalan. Jawaban B (opsi 2).",
  },

  // ── Q2 (order 510) answer A — Practice response ──
  510: {
    questionTranslation: "Guru meminta siswa D untuk berlatih setiap hari. Jawaban yang tepat?",
    optionTranslations: [
      "1",
      "2",
      "3",
    ],
    rationale: "\"Dさんは毎日練習するようにしてくださいね\" (D-san, tolong latihan setiap hari ya) → Opsi 1 adalah respons yang sesuai. Jawaban A (opsi 1).",
  },

  // ── Q3 (order 511) answer A — Speech contest ──
  511: {
    questionTranslation: "Seseorang mengatakan akan ikut lomba pidato. Jawaban yang tepat?",
    optionTranslations: [
      "1",
      "2",
      "3",
    ],
    rationale: "\"私今度スピーチ大会に出ることになったんだ\" (Aku akan ikut lomba pidato) → Opsi 1 \"次は参加できるといいね\" (Semoga lain kali bisa ikut) adalah respons yang tepat. Jawaban A (opsi 1).",
  },

  // ── Q4 (order 512) answer C — Document sorting progress ──
  512: {
    questionTranslation: "Atasan bertanya kepada Kato tentang sisa pekerjaan pengurusan dokumen. Jawaban yang tepat?",
    optionTranslations: [
      "1",
      "2",
      "3",
    ],
    rationale: "\"加藤さん、昨日頼んだ資料整理あとどのぐらい残ってる?\" (Kato, pengurusan dokumen yang kemarin diminta, sisa berapa?) → Opsi 3 \"まだそんなに残っているんですか?\" (Masih banyak sisa ya?) adalah respons yang tepat. Jawaban C (opsi 3).",
  },
};

// ── Apply logic ──
let updated = 0;
let skipped = 0;

for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) {
    skipped++;
    continue;
  }

  const structuredHtml = buildStructuredHtml(row, ov);

  if (APPLY) {
    await sql`
      UPDATE nihonez_questions
      SET explanation_id = ${structuredHtml},
          explanation_status = 'manual_transcript',
          explanation_translated_at = NOW(),
          explanation_translation_version = 'listening-structured-v1',
          explanation_translation_provider = 'manual-reviewed'
      WHERE id = ${row.id}
    `;
    console.log("✅ Updated order " + row.order_index + " (Q" + row.question_number + ")");
  } else {
    console.log("[DRY] Would update order " + row.order_index + " (Q" + row.question_number + ")");
  }
  updated++;
}

console.log("\n" + (APPLY ? "✅ Applied" : "[DRY RUN]") + " — " + updated + " updated, " + skipped + " skipped");
await sql.end();

// ── Helper: build structured HTML ──
function buildStructuredHtml(row, ov) {
  const opts = typeof row.options === 'string' ? JSON.parse(row.options) : row.options;
  let html = '<div class="listening-structured">\n';
  html += '<h2>Soal</h2>\n';
  html += '<p>' + ov.questionTranslation + '</p>\n';
  html += '<h2>Pilihan Jawaban</h2>\n<ul>\n';
  const labels = ['A', 'B', 'C', 'D'];
  for (let i = 0; i < opts.length; i++) {
    html += '<li><strong>' + labels[i] + '.</strong> ' + opts[i];
    if (ov.optionTranslations[i]) html += ' — ' + ov.optionTranslations[i];
    html += '</li>\n';
  }
  html += '</ul>\n';
  html += '<h2>Jawaban Benar</h2>\n';
  html += '<p><strong>' + row.correct_answer + '</strong></p>\n';
  html += '<h2>Penjelasan</h2>\n';
  html += '<p>' + ov.rationale + '</p>\n';
  html += '</div>';
  return html;
}

// ── Env loader ──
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
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        if (!process.env[key]) process.env[key] = val;
      }
    } catch {}
  }
}
