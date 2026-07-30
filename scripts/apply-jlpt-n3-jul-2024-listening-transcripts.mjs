import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n3-mock-test-july-2024/";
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
console.log("Found " + rows.length + " questions for Jul 2024 N3");

const overrides = {
  // ── PROBLEM 1 (orders 1340–1345) ──

  // Q1 (1340) B — Spread pizza sauce first
  1340: {
    questionTranslation: "Di dapur, mahasiswa asing laki-laki dan ibu angkat berbicara. Apa yang akan dilakukan mahasiswa terlebih dahulu?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Ibu: adonan sudah ada (beku). Oleskan saus pizza terlebih dahulu, lalu tambahkan topping. Jawaban B.",
  },

  // Q2 (1341) A — Delete graph explanations, keep only title
  1341: {
    questionTranslation: "Di kantor, wanita dan kepala bagian berbicara. Bagaimana wanita akan memperbaiki dokumennya?",
    optionTranslations: ["Hapus penjelasan grafik", "Perjelas penjelasan grafik", "Tambah grafik", "Kurangi grafik"],
    rationale: "Kepala bagian: grafik bagus tapi penjelasannya terlalu panjang. Saran: hapus penjelasan, cukup judul saja (説明文は取ってタイトルだけにしたら). Jawaban A.",
  },

  // Q3 (1342) D — Record presentation on video
  1342: {
    questionTranslation: "Di kelas bahasa Jepang, mahasiswa asing dan guru wanita berbicara. Apa yang harus dilakukan mahasiswa?",
    optionTranslations: ["Presentasi saat jam pelajaran", "Presentasi di ruang guru", "Tulis laporan dan kumpulkan", "Rekam presentasi dalam video dan kumpulkan"],
    rationale: "Mahasiswa harus pulang lebih awal. Guru: presentasi lisan tidak bisa diganti laporan. \"発表をビデオに撮って出してください\" (Rekam presentasi dalam video). Jawaban D.",
  },

  // Q4 (1343) D — Carry chairs to meeting room
  1343: {
    questionTranslation: "Di kantor, wanita dan pria berbicara. Apa yang harus dilakukan pria terlebih dahulu?",
    optionTranslations: ["Kumpulkan laporan perjalanan dinas", "Cari dokumen", "Hubungi Nishida-san", "Bawa kursi ke ruang rapat"],
    rationale: "Nishida-san libur, pria diminta bawa kursi dari ruang lain ke ruang rapat (かいぎしつにいすを運ぶ). Dokumen Nishida yang akan dicari. Jawaban D.",
  },

  // Q5 (1344) A — Detergent and garbage bags
  1344: {
    questionTranslation: "Di kantor, dua orang berbicara tentang belanja. Apa yang perlu dibeli?",
    optionTranslations: ["Detergen dan kantong sampah", "Detergen dan tisu", "Tisu dan kantong sampah", "Tisu dan tisu basah"],
    rationale: "Detergen hampir habis, kantong sampah juga. Tisu masih ada. Jawaban A.",
  },

  // Q6 (1345) C — Practice speaking in work situations
  1345: {
    questionTranslation: "Di kantor, senior dan junior berbicara tentang latihan. Apa yang perlu dilatih junior?",
    optionTranslations: ["Kunjungi pabrik", "Pelajari cara membuat produk", "Latih cara bicara di situasi kerja", "Pergi ke presentasi produk"],
    rationale: "Junior perlu latih cara bicara dalam situasi kerja (仕事での話し方をれんしゅうする). Jawaban C.",
  },

  // ── PROBLEM 2 (orders 1346–1351) ──

  // Q1 (1346) D — Had an admirable teacher
  1346: {
    questionTranslation: "Di TV, wanita guru SD berbicara. Mengapa dia memilih profesi guru?",
    optionTranslations: ["Karena suka anak-anak", "Karena pekerjaan orang tua menarik", "Karena suka mengajar", "Karena punya guru yang dikagumi"],
    rationale: "Wanita punya guru SD yang sangat dikagumi (あこがれる先生がいたから). Jawaban D.",
  },

  // Q2 (1347) C — Saw beautiful lake in the forest
  1347: {
    questionTranslation: "Di TV, pria berbicara tentang liburan. Apa yang paling berkesan?",
    optionTranslations: ["Makan di restoran enak", "Kenal supir yang baik hati", "Lihat danau indah di hutan", "Bermain dengan anak-anak di alam"],
    rationale: "Di hutan, ada danau yang sangat indah (森できれいなみずうみを見たこと). Paling berkesan. Jawaban C.",
  },

  // Q3 (1348) D — Want to show Yamada the cats at the cafe
  1348: {
    questionTranslation: "Di kampus, dua mahasiswi berbicara. Mengapa wanita mengajak Yamada-san ke kafe?",
    optionTranslations: ["Karena Yamada suka kucing", "Karena kafe baru dan populer", "Karena Yamada cari kerja paruh waktu", "Karena ingin tunjukkan kucing di kafe"],
    rationale: "Wanita: \"カフェにいるねこを見てほしいから\" (Ingin menunjukkan kucing yang ada di kafe). Jawaban D.",
  },

  // Q4 (1349) B — Yukata fitting service
  1349: {
    questionTranslation: "Di pesawat, pemandu wisata berbicara tentang layanan bandara. Layanan apa yang disebutkan?",
    optionTranslations: ["Bus gratis dari bandara", "Layanan fitting yukata", "Kelas origami", "Pengenalan manga dan anime"],
    rationale: "Layanan: bisa coba pakai yukata (ゆかたが着られるサービス). Jawaban B.",
  },

  // Q5 (1350) A — Watched many skilled dancers
  1350: {
    questionTranslation: "Di klub tari, senior dan junior berbicara. Menurut senior, apa yang paling membantunya jago menari?",
    optionTranslations: ["Melihat banyak gerakan orang jago", "Fokus latihan gerakan kaki", "Sering mendengar musik", "Lihat gerakan sendiri di cermin"],
    rationale: "Senior: menonton banyak orang jago menari paling membantu (うまい人の動きを多く見たこと). Cermin juga tapi saja tidak cukup. Jawaban A.",
  },

  // Q6 (1351) B — September 5
  1351: {
    questionTranslation: "Di kampus, dosen berbicara tentang perpustakaan. Mulai kapan buku tidak bisa dipinjam?",
    optionTranslations: ["4 September", "5 September", "26 September", "27 September"],
    rationale: "Peminjaman sampai 4 September. Keesokan harinya (5 September) perpustakaan tutup 3 minggu. Jawaban B.",
  },

  // ── PROBLEM 3 (orders 1352–1354) ──

  // Q1 (1352) D — Mei's words moved him (image-based)
  1352: {
    questionTranslation: "Apa yang ingin disampaikan pria?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Pria terharu saat keponakan Mei (4 tahun) bilang \"ありがとう\" sambil tersenyum. \"名の言葉に感動した\" (Tersentuh kata-kata Mei). Jawaban D.",
  },

  // Q2 (1353) C — Both advantages and disadvantages of remote work (image-based)
  1353: {
    questionTranslation: "Apa isi pembicaraan di TV?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Pembicaraan tentang kerja dari rumah: ada sisi positif (waktu lebih banyak) dan negatif (sulit komunikasi, stres). Membahas kelebihan dan kekurangan. Jawaban C.",
  },

  // Q3 (1354) A — How to use the library during summer break (image-based)
  1354: {
    questionTranslation: "Apa isi pengumuman perpustakaan?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Pengumuman tentang penggunaan perpustakaan selama liburan musim panas: penutupan, jadwal, aturan peminjaman. Jawaban A.",
  },

  // ── PROBLEM 5 (orders 1355–1358) ──

  // Q1 (1355) A — Wallet about to fall
  1355: {
    questionTranslation: "\"Yamada-kun, dompetmu mau jatuh dari saku.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"あ、本当だ。ありがとう\" (Oh, benar. Terima kasih) — merespons peringatan dengan sadar dan berterima kasih. Jawaban A.",
  },

  // Q2 (1356) C — Will definitely submit today
  1356: {
    questionTranslation: "\"Laporan belum dikumpulkan ya. Bawa hari ini.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"今日必ず出します\" (Hari ini pasti saya kumpulkan) — komitmen menyelesaikan tugas. Jawaban C.",
  },

  // Q3 (1357) B — Hope it clears up
  1357: {
    questionTranslation: "\"Wisuda besok. Semoga cuaca bagus ya.\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"晴れて欲しいよね\" (Semoga cerah ya) — setuju dengan harapan. Jawaban B.",
  },

  // Q4 (1358) A — Yes, please join us
  1358: {
    questionTranslation: "\"Hadiah pernikahan Mori-san dibeli bareng senior kan? Saya ikut boleh?\" Jawaban yang tepat?",
    optionTranslations: ["1", "2", "3"],
    rationale: "\"ああ、是非一緒に\" (Oh, silakan ikut) — menerima ajakan dengan hangat. Jawaban A.",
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
