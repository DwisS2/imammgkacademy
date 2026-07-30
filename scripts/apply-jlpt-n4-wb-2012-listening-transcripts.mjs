import fs from "node:fs";
import postgres from "postgres";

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

const APPLY = process.argv.includes("--apply");

// Correct overrides based on ACTUAL parsed raw explanations from DB
// Problem 2 (Q315-321): Text options with 4 choices
// Problem 3 (Q322-326): "What do you say in this situation?" with 3 numbered options
// Problem 4 (Q327-334): Quick response dialogue with 3 numbered options
const overrides = {
  // === Problem 2 (Q315-321) ===
  315: {
    soal: "Seorang mahasiswa pria dan mahasiswi sedang berbicara. Mahasiswi tinggal dengan siapa?",
    options: [
      { label: "A", text: "Orang tua (りょうしん)" },
      { label: "B", text: "Kakak perempuan (あね)" },
      { label: "C", text: "Adik perempuan (いもうと)" },
      { label: "D", text: "Adik laki-laki (おとうと)" },
    ],
    answer: "D",
    explanation:
      "Pria bertanya tentang kehidupan baru mahasiswi (Yamada). Mahasiswi bilang setiap hari menyenangkan. Pria bertanya apakah tidak kesepian tidak tinggal bersama orang tua. Mahasiswi menjawab sedikit, tapi tinggal bersama adik laki-lakinya, jadi baik-baik saja. Pria bertanya apakah hanya punya adik laki-laki seorang. Mahasiswi bilang juga punya kakak perempuan, tapi kakak perempuannya tinggal bersama orang tua. Jadi mahasiswi tinggal dengan adik laki-lakinya. Jawaban D.",
  },
  316: {
    soal: "Di kampus, mahasiswi dan mahasiswa sedang berbicara. Kapan mahasiswi akan berkonsultasi dengan mahasiswa?",
    options: [
      { label: "A", text: "Sekarang (今いますぐ)" },
      { label: "B", text: "Hari ini jam 4 sore (今日の4時)" },
      { label: "C", text: "Hari ini jam 6 sore (今日の6時)" },
      { label: "D", text: "Besok siang (あしたのひる)" },
    ],
    answer: "B",
    explanation:
      "Mahasiswi ingin berkonsultasi dengan senpai-nya. Senpai bilang sekarang ada kelas. Mahasiswi bertanya bagaimana dengan sore ini. Senpai bilang jam 6 ada janji, tapi jam 4 bisa karena kelas selesai jam 3. Mahasiswi setuju jam 4 sore. Jawaban B.",
  },
  317: {
    soal: "Di sekolah, guru pria dan mahasiswi asing sedang berbicara. Mengapa mahasiswi asing ingin bekerja paruh waktu?",
    options: [
      { label: "A", text: "Karena ingin pergi berlibur (りょこうに 行きたいから)" },
      { label: "B", text: "Karena ingin belanja di department store (デパートで かいものが したいから)" },
      { label: "C", text: "Karena ingin tahu cara kerja orang Jepang (日本人の はたらきかたが しりたいから)" },
      { label: "D", text: "Karena ingin belajar bahasa Jepang (日本語の べんきょうが したいから)" },
    ],
    answer: "C",
    explanation:
      "Guru bertanya apakah mahasiswi akan berlibur saat libur musim dingin. Mahasiswi menjawab tidak, akan bekerja paruh waktu di department store. Guru bertanya alasannya. Mahasiswi menjawab karena ingin tahu cara kerja orang Jepang. Guru setuju itu pengalaman yang bagus. Jawaban C.",
  },
  318: {
    soal: "Anda mendengar ramalan cuaca Tokyo selama seminggu dari Senin. Hari apa hujan sepanjang hari?",
    options: [
      { label: "A", text: "Selasa (かようび)" },
      { label: "B", text: "Rabu (すいようび)" },
      { label: "C", text: "Kamis (もくようび)" },
      { label: "D", text: "Jumat (きんようび)" },
    ],
    answer: "C",
    explanation:
      "Ramalan cuaca Tokyo dari Senin selama seminggu. Senin dan Selasa cerah. Rabu pagi cerah tapi dari siang berawan, malam hujan. Kamis hujan sepanjang hari. Jumat pagi berawan tapi dari siang cerah. Sabtu dan Minggu cerah. Jawaban C (Kamis).",
  },
  319: {
    soal: "Seorang wanita dan pria (Yamada) sedang berbicara. Baru-baru ini, seberapa banyak Yamada membaca buku?",
    options: [
      { label: "A", text: "Sama sekali tidak membaca (ぜんぜん 読まない)" },
      { label: "B", text: "1 buku per bulan (月に 1さつ)" },
      { label: "C", text: "3 buku per bulan (月に 3さつ)" },
      { label: "D", text: "10 buku atau lebih per bulan (月に 10さつ以上)" },
    ],
    answer: "A",
    explanation:
      "Wanita bertanya apakah Yamada sering membaca buku. Yamada menjawab waktu kecil dulu membaca 10 buku atau lebih per bulan, tapi baru-baru ini sama sekali tidak membaca karena sibuk kerja. Wanita menyarankan satu buku saja per bulan. Yamada setuju. Jawaban A.",
  },
  320: {
    soal: "Mahasiswa pria dan wanita (Tanaka) sedang berbicara. Apa yang ingin menjadi Tanaka waktu kecil?",
    options: [
      { label: "A", text: "Guru SD (小学校の先生)" },
      { label: "B", text: "Pianis (ピアニスト)" },
      { label: "C", text: "Polisi (けいさつかん)" },
      { label: "D", text: "Perawat (かんごし)" },
    ],
    answer: "B",
    explanation:
      "Pria bertanya cita-cita Tanaka ke depan. Tanaka bilang ingin jadi guru SD. Pria bertanya apakah dari kecil memang ingin jadi guru. Tanaka bilang waktu kecil ingin jadi pianis, tapi sekarang ingin jadi guru SD. Jawaban B (pianis = cita-cita waktu kecil).",
  },
  321: {
    soal: "Seorang pria menelepon wanita. Mereka seharusnya bertemu jam 10, tapi keduanya terlambat. Jam berapa mereka akhirnya bertemu?",
    options: [
      { label: "A", text: "Jam 10:00 (10時)" },
      { label: "B", text: "Jam 10:10 (10時10分)" },
      { label: "C", text: "Jam 10:20 (10時20分)" },
      { label: "D", text: "Jam 10:30 (10時30分)" },
    ],
    answer: "C",
    explanation:
      "Pria menelepon wanita dari kereta. Pria bilang dia terlambat sekitar 10 menit (akan tiba jam 10:10). Wanita bilang dia juga terlambat 10 menit lagi (akan tiba jam 10:20). Jadi mereka bertemu jam 10:20. Jawaban C.",
  },
  // === Problem 3 (Q322-326): "What do you say?" situation questions ===
  322: {
    soal: "Anda membeli oleh-oleh dan akan memberikannya kepada senior. Apa yang Anda katakan?",
    options: [
      { label: "A", text: "1 — Ini oleh-olehnya. Tolong terima." },
      { label: "B", text: "2 — Terima kasih atas oleh-olehnya." },
      { label: "C", text: "3 — Saya akan membeli oleh-oleh terlebih dahulu." },
    ],
    answer: "A",
    explanation:
      "Situasi: Anda membeli oleh-oleh untuk senior. Yang tepat adalah memberikan oleh-oleh dengan berkata \"Ini oleh-olehnya, tolong terima\" (選択肢1). Opsi 2 adalah kalimat saat MENERIMA oleh-oleh, opsi 3 tidak lazim. Jawaban A.",
  },
  323: {
    soal: "Anda ingin pergi nonton film bersama teman besok. Apa yang Anda katakan?",
    options: [
      { label: "A", text: "1 — Ayo kita ajak (seseorang) nonton film besok." },
      { label: "B", text: "2 — Maukah kamu pergi nonton film besok?" },
      { label: "C", text: "3 — Katanya kamu mau pergi nonton film besok." },
    ],
    answer: "B",
    explanation:
      "Situasi: Anda ingin pergi nonton film BERSAMA teman. Yang tepat adalah mengajak dengan \"Maukah kamu pergi nonton film besok?\" (選択肢2). Opsi 1 mengajak orang lain, opsi 3 melaporkan keinginan orang lain. Jawaban B.",
  },
  324: {
    soal: "Tulisan di papan tulis terlalu kecil dan tidak terbaca. Apa yang Anda katakan kepada guru?",
    options: [
      { label: "A", text: "1 — Permisi, saya tidak bisa melihat dengan jelas." },
      { label: "B", text: "2 — Permisi, bolehkah saya membacanya?" },
      { label: "C", text: "3 — Permisi, apakah saya yang menulis?" },
    ],
    answer: "A",
    explanation:
      "Situasi: Tulisan papan tulis terlalu kecil. Yang tepat adalah \"Permisi, saya tidak bisa melihat dengan jelas\" (選択肢1), yang berarti minta tulisan diperbesar. Opsi 2 dan 3 tidak sesuai masalahnya. Jawaban A.",
  },
  325: {
    soal: "Anda ingin berbicara dengan guru sekarang. Apa yang Anda katakan?",
    options: [
      { label: "A", text: "1 — Permisi, kapan ya?" },
      { label: "B", text: "2 — Permisi, bolehkah saya sebentar?" },
      { label: "C", text: "3 — Bisakah Anda berkonsultasi dengan saya?" },
    ],
    answer: "B",
    explanation:
      "Situasi: Anda ingin berbicara dengan guru SEKARANG. Yang tepat adalah \"Permisi, bolehkah saya sebentar?\" (選択肢2). Opsi 1 menanyakan waktu, opsi 3 arahnya terbalik (seharusnya Anda yang berkonsultasi). Jawaban B.",
  },
  326: {
    soal: "Anda ingin meminjam pulpen teman. Apa yang Anda katakan?",
    options: [
      { label: "A", text: "1 — Bolehkah saya pinjam pulpenmu?" },
      { label: "B", text: "2 — Saya akan mengambilkan pulpenmu." },
      { label: "C", text: "3 — Apakah kamu akan memakai pulpen saya?" },
    ],
    answer: "A",
    explanation:
      "Situasi: Anda ingin MEMINJAM pulpen teman. Yang tepat adalah \"Bolehkah saya pinjam pulpenmu?\" (選択肢1). Opsi 2 berarti mengambilkan untuk orang lain, opsi 3 menawarkan pulpen Anda. Jawaban A.",
  },
  // === Problem 4 (Q327-334): Quick response dialogue ===
  327: {
    soal: "Anda mendengar percakapan singkat. Jawaban yang tepat adalah?",
    options: [
      { label: "A", text: "1 — Selamat jalan." },
      { label: "B", text: "2 — Saya cuma keluar sebentar untuk makan." },
      { label: "C", text: "3 — Hati-hati ya." },
    ],
    answer: "B",
    explanation:
      "Pertanyaan: \"Mau ke mana?\" (F). Jawaban yang tepat adalah 2: \"Saya cuma keluar sebentar untuk makan.\" Opsi 1 (\"Selamat jalan\") dan 3 (\"Hati-hati\") bukan jawaban atas pertanyaan tujuan. Jawaban B.",
  },
  328: {
    soal: "Anda mendengar percakapan singkat. Jawaban yang tepat adalah?",
    options: [
      { label: "A", text: "1 — Tidak pergi." },
      { label: "B", text: "2 — Ya, pernah pergi." },
      { label: "C", text: "3 — Ya, sekali." },
    ],
    answer: "C",
    explanation:
      "Pertanyaan: \"Hei, apakah kamu pernah ke Kyoto?\" (F). Jawaban yang tepat adalah 3: \"Ya, sekali.\" Opsi 1 (\"Tidak pergi\") bentuknya kurang tepat, opsi 2 (\"Ya, pernah pergi\") kurang alami. Jawaban C.",
  },
  329: {
    soal: "Anda mendengar percakapan singkat. Jawaban yang tepat adalah?",
    options: [
      { label: "A", text: "1 — Mungkin saya akan absen." },
      { label: "B", text: "2 — Saya terkena flu." },
      { label: "C", text: "3 — Silakan istirahat dengan tenang." },
    ],
    answer: "B",
    explanation:
      "Pertanyaan: \"Kenapa kamu tidak masuk kelas kemarin?\" (M). Jawaban yang tepat adalah 2: \"Saya terkena flu.\" Opsi 1 (\"Mungkin absen\") bukan alasan, opsi 3 (\"Istirahat\") adalah respons untuk orang sakit, bukan jawaban alasan. Jawaban B.",
  },
  330: {
    soal: "Anda mendengar percakapan singkat. Jawaban yang tepat adalah?",
    options: [
      { label: "A", text: "1 — Saya berencana bertemu teman-teman." },
      { label: "B", text: "2 — Saya bertemu ibu saya." },
      { label: "C", text: "3 — Saya akan melakukannya bulan depan." },
    ],
    answer: "A",
    explanation:
      "Pertanyaan: \"Kalau pulang ke negaramu saat libur musim panas, kamu akan melakukan apa?\" (M). Jawaban yang tepat adalah 1: \"Saya berencana bertemu teman-teman.\" Opsi 2 bentuk lampau, opsi 3 tidak menjawab. Jawaban A.",
  },
  331: {
    soal: "Anda mendengar percakapan singkat. Jawaban yang tepat adalah?",
    options: [
      { label: "A", text: "1 — Kapan Anda akan absen?" },
      { label: "B", text: "2 — Ya, saya akan menghubungi." },
      { label: "C", text: "3 — Saya akan menunggu telepon Anda." },
    ],
    answer: "B",
    explanation:
      "Pertanyaan: \"Tolong telepon kalau kamu tidak masuk sekolah.\" (M). Jawaban yang tepat adalah 2: \"Ya, saya akan menghubungi.\" Opsi 1 tidak sesuai, opsi 3 arahnya terbalik. Jawaban B.",
  },
  332: {
    soal: "Anda mendengar percakapan singkat. Jawaban yang tepat adalah?",
    options: [
      { label: "A", text: "1 — Terima kasih." },
      { label: "B", text: "2 — Saya sudah terima." },
      { label: "C", text: "3 — Hah, yang mana?" },
    ],
    answer: "C",
    explanation:
      "Pertanyaan: \"Permisi, bisakah kamu ambilkan buku itu?\" (M). Jawaban yang tepat adalah 3: \"Hah, yang mana?\" (minta klarifikasi). Opsi 1 untuk menerima, opsi 2 sudah selesai menerima. Jawaban C.",
  },
  333: {
    soal: "Anda mendengar percakapan singkat. Jawaban yang tepat adalah?",
    options: [
      { label: "A", text: "1 — Silakan belajar." },
      { label: "B", text: "2 — Baik, saya mengerti." },
      { label: "C", text: "3 — Sedikit bisa." },
    ],
    answer: "C",
    explanation:
      "Pertanyaan: \"John, apakah kamu bisa bahasa Jepang?\" (F). Jawaban yang tepat adalah 3: \"Sedikit bisa.\" Opsi 1 bukan jawaban, opsi 2 tidak menjawab pertanyaan kemampuan. Jawaban C.",
  },
  334: {
    soal: "Anda mendengar percakapan singkat. Jawaban yang tepat adalah?",
    options: [
      { label: "A", text: "1 — Ya, saya akan segera melakukannya." },
      { label: "B", text: "2 — Sudah bersih ya." },
      { label: "C", text: "3 — Mari taruh di sini." },
    ],
    answer: "A",
    explanation:
      "Pertanyaan: \"Tanaka, bisakah kamu hapuskan papan tulis?\" (M). Jawaban yang tepat adalah 1: \"Ya, saya akan segera melakukannya.\" Opsi 2 bukan respons, opsi 3 tidak relevan. Jawaban A.",
  },
};

async function main() {
  loadEnvFiles();
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
  const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

  const wbUrl = "https://nihonez.com/jlpt-test/jlpt-official-practice-workbook-published-2012-n4/";

  const rows = await sql`
    SELECT order_index, question_text, options, correct_answer, explanation_id
    FROM nihonez_questions
    WHERE test_url = ${wbUrl}
      AND level = 'N4' AND section_name = 'Listening'
    ORDER BY order_index
  `;

  console.log(`Found ${rows.length} questions for WB 2012 N4\n`);

  let updated = 0;
  let skipped = 0;

  for (const row of rows) {
    const o = overrides[row.order_index];
    if (!o) {
      // Q307-314 already have explanation_id (copied from Jul 2017)
      if (!row.explanation_id) {
        console.log(`  [SKIP] Q${row.order_index} — no override and no existing structured`);
        skipped++;
      }
      continue;
    }

    if (row.explanation_id) {
      console.log(`  [SKIP] Q${row.order_index} — already has structured transcript`);
      skipped++;
      continue;
    }

    const optionsHtml = o.options
      .map((opt) => `<li><strong>${opt.label}.</strong> ${opt.text}</li>`)
      .join("\n");

    const html = `<div class="listening-structured">
<h2>Soal</h2>
<p>${o.soal}</p>
<h2>Pilihan Jawaban</h2>
<ul>
${optionsHtml}
</ul>
<h2>Jawaban Benar</h2>
<p><strong>${o.answer}</strong></p>
<h2>Penjelasan</h2>
<p>${o.explanation}</p>
</div>`;

    if (APPLY) {
      await sql`
        UPDATE nihonez_questions
        SET explanation_id = ${html},
            explanation_status = 'manual_transcript',
            explanation_translated_at = NOW(),
            explanation_translation_version = 'listening-structured-v1',
            explanation_translation_provider = 'manual-reviewed'
        WHERE test_url = ${wbUrl}
          AND level = 'N4' AND section_name = 'Listening'
          AND order_index = ${row.order_index}
      `;
      console.log(`  [OK] Updated Q${row.order_index} — ${html.length} chars`);
    } else {
      console.log(`  [DRY] Would update Q${row.order_index} — ${html.length} chars`);
    }
    updated++;
  }

  if (APPLY) {
    console.log(`\nUpdated: ${updated}, Skipped: ${skipped}`);
  } else {
    console.log(`\n[DRY RUN] Would update: ${updated}, Would skip: ${skipped}`);
    console.log("Use --apply to actually update the database");
  }

  await sql.end();
}

main().catch(console.error);
