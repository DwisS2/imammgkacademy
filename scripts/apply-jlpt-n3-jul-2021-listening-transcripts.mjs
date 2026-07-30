import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n3-mock-test-july-2021/";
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
console.log("Found " + rows.length + " questions for Jul 2021 N3");

const overrides = {
  // ── PROBLEM 1 (orders 837–842) ──

  // Q1 (837) D — Office door: insert card
  837: {
    questionTranslation: "Di kantor, pria dan wanita berbicara. Bagaimana wanita membuka pintu?",
    optionTranslations: ["Meminta karyawan membukakan", "Menekan nomor PIN", "Menyentuh mesin dengan jari telunjuk", "Memasukkan kartu ke mesin"],
    rationale: "Wanita adalah pekerja paruh waktu (bukan karyawan tetap). Karyawan tetap pakai PIN atau sidik jari. \"佐藤さんはアルバイトですのでこちらのカードをお使いください。このカードを機械に入れるとピッと音が鳴ってドアが開きます\" (Untuk part-time, gunakan kartu ini. Masukkan ke mesin). Jawaban D.",
  },

  // Q2 (838) D — Buy notebook + eggs
  838: {
    questionTranslation: "Anak perempuan dan ayah di dapur. Apa yang akan dibeli anak perempuan?",
    optionTranslations: ["Kol dan daging babi", "Kol dan telur", "Buku catat dan sawi putih", "Buku catat dan telur"],
    rationale: "Anak perlu beli kol untuk yakisoba. Ayah: \"ここに白菜があるからキャベツは買わなくてもいいよ\" (Ada sawi putih, jadi kol tidak perlu dibeli). Lalu minta beli telur juga. Anak juga mau beli notebook. Jawaban D (notebook + telur).",
  },

  // Q3 (839) A — Carry bookshelf to car
  839: {
    questionTranslation: "Mahasiswi dan mahasiswa berbicara. Apa yang akan dibantu mahasiswa?",
    optionTranslations: ["Mengangkut rak buku ke mobil", "Memilih rak buku", "Merakit rak buku", "Mengecat rak buku"],
    rationale: "Sudah dipilih model rak, tinggal dibeli. \"本棚を車に乗せてうちまで送ってもらえない?\" (Tolong bantu angkut rak buku ke mobil dan antar ke rumah). Perakitan dan cat sendiri. Jawaban A.",
  },

  // Q4 (840) B — Health check: remove socks first, then measure height/weight
  840: {
    questionTranslation: "Di pemeriksaan kesehatan sekolah, perawat berbicara. Setelah ini orang pertama kali melakukan apa?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Perawat: \"身長と体重を測ります。その前に靴下は脱いでおいてください\" (Tinggi dan berat badan dulu. Sebelum itu, lepas kaus kaki). Jawaban B.",
  },

  // Q5 (841) A — Remake the document materials
  841: {
    questionTranslation: "Di kantor, direktur wanita dan pria berbicara. Apa yang akan dilakukan pria terlebih dahulu?",
    optionTranslations: ["Membuat ulang bahan rapat", "Pergi ke tempat klien", "Membuat laporan perjalanan dinas", "Menghubungi manajer departemen"],
    rationale: "Direktur minta ubah tabel halaman 3 jadi grafik. Pria: data di komputer kantor sudah lama, perlu update data untuk grafik yang benar. \"資料を作り直すしかないかな\" (Sepertinya harus buat ulang bahan). Jawaban A.",
  },

  // Q6 (842) B — Envelope with address first
  842: {
    questionTranslation: "Di kantor pos, petugas dan wanita berbicara. Apa yang sudah disiapkan wanita?",
    optionTranslations: ["Perangko 200 yen", "Amplop dengan alamat sendiri", "Formulir pendaftaran", "Fotokopi SIM"],
    rationale: "Petugas: \"もうしこみの用紙と返信用の封筒と切手3通は必要ですよ\" (Formulir, amplop balasan, dan perangko 3 lembar diperlukan). Wanita: \"もうしこみの用紙と封筒は持っていますが切手は持っていないんです\" (Formulir dan amplop sudah ada, tapi perangko tidak ada). Jawaban B.",
  },

  // ── PROBLEM 2 (orders 843–848) ──

  // Q1 (843) C — Go to zoo
  843: {
    questionTranslation: "Di telepon, pria dan wanita berbicara. Apa yang akan dilakukan wanita besok?",
    optionTranslations: ["Makan bersama", "Pergi beli buku", "Pergi ke kebun binatang", "Nonton sepak bola"],
    rationale: "Pria ajak makan. Wanita sudah janji beli buku dengan teman besok. \"どうぶつえんに行きます\" (Pergi ke kebun binatang). Jawaban C.",
  },

  // Q4 (844) B — Wrong train
  844: {
    questionTranslation: "Pria dan teman wanitanya berbicara. Mengapa wanita terlambat?",
    optionTranslations: ["Karena bangun terlambat", "Karena naik kereta yang salah", "Karena sebenarnya tidak mau nonton film", "Karena lupa janji"],
    rationale: "Wanita terlambat 30 menit. \"電車を間違えちゃって\" (Salah naik kereta). Jawaban B.",
  },

  // Q2 (845) B — Meet favorite singer
  845: {
    questionTranslation: "Pria dan wanita berbicara. Mengapa wanita belajar piano?",
    optionTranslations: ["Karena ingin tahu tentang kota", "Karena ingin bertemu penyanyi favorit", "Karena ingin memperbaiki postur", "Karena ingin merasakan musim"],
    rationale: "Wanita: dulu tinggal di kota kecil, tidak tahu apa yang mau dilakukan. \"好きな歌手に会いたかったからピアノを習い始めました\" (Karena ingin bertemu penyanyi favorit, mulai belajar piano). Jawaban B.",
  },

  // Q3 (846) D — Town becoming lively is good
  846: {
    questionTranslation: "Pria dan wanita berbicara tentang perubahan kota. Pendapat wanita?",
    optionTranslations: ["Toko fashionable bertambah, nyaman", "Anak muda banyak datang, tidak suka", "Toko lama hilang, sedih", "Kota jadi hidup, bagus"],
    rationale: "Wanita: \"まちに元気が出てきてよい\" (Kota jadi hidup, bagus). Walaupun toko lama hilang sedih, tapi lebih banyak hal positif. Jawaban D.",
  },

  // Q5 (847) A — Easy to care for
  847: {
    questionTranslation: "Pria dan wanita berbicara tentang hewan peliharaan. Mengapa wanita memelihara ikan?",
    optionTranslations: ["Karena perawatannya mudah", "Karena warnanya indah", "Karena muat di tangan", "Karena bersuara lucu"],
    rationale: "Wanita memelihara ikan. \"世話が楽だから\" (Karena perawatannya mudah). Jawaban A.",
  },

  // Q6 (848) C — Opportunity for citizens to interact
  848: {
    questionTranslation: "Wali kota berbicara tentang kompetisi. Apa yang paling ingin disampaikan wali kota?",
    optionTranslations: ["Anak-anak juga bisa ikut serta dan menikmati", "Peserta asing semakin bertambah", "Menjadi kesempatan warga untuk berinteraksi", "Memberi pengaruh baik pada pariwisata"],
    rationale: "Wali kota: \"この大会は言葉や文化の壁を超え市民の皆さんが交流する機会にもなっている\" (Kompetisi ini menjadi kesempatan warga berinteraksi melampaui bahasa dan budaya). Jawaban C.",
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
