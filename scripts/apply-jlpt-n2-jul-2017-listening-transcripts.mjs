import fs from "node:fs";
import postgres from "postgres";

// ═══════════════════════════════════════════════════════
//  JLPT N2 Listening — Jul 2017 — listening-structured-v1
//  15 questions (3 problem types)
//  Source: YouTube transcript from Ánh sensei (V3vtIl5snTU)
// ═══════════════════════════════════════════════════════

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n2-mock-test-july-2017/";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const rows = await sql`
  SELECT id, question_number, order_index, correct_answer, options, explanation
  FROM nihonez_questions
  WHERE test_url = ${PACKAGE_URL}
    AND level = 'N2' AND section_name = 'Listening'
  ORDER BY order_index
`;
console.log("Found " + rows.length + " questions for Jul 2017 N2");

const overrides = {

  // ════════════════════════════════════════════════════════
  //  PROBLEM 1 — 課題理解 (orders 468–472)
  //  Standard listening comprehension, 5 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 468) answer A — Company intern tasks ──
  468: {
    questionTranslation: "Di kantor, seorang mahasiswi magang dan pria sedang berbicara. Apa yang harus dilakukan mahasiswi magang itu pertama kali setelah ini?",
    optionTranslations: [
      "Membagikan jadwal kerja magang selama 1 bulan",
      "Mengatur ulang password komputer",
      "Menulis laporan kerja harian",
      "Membuat denah tempat duduk baru",
    ],
    rationale: "Pria memberikan jadwal kerja 1 bulan dan meminta mahasiswi untuk membagikannya kepada semua orang sambil memperkenalkan diri. Setelah itu, ia diminta mengatur ulang password komputer. Laporan dan denah tempat duduk adalah tugas yang dilakukan nanti (besok/di kemudian hari). Jadi tugas pertama adalah membagikan jadwal.",
    points: ["まず (mazu) = pertama-tama, menentukan urutan.", "予定表 (yoteihyou) = jadwal.", "パスワード再設定 = reset password (tugas kedua)."],
  },

  // ── Q2 (order 469) answer B — Seminar registration ──
  469: {
    questionTranslation: "Di universitas, seorang mahasiswa pria dan wanita sedang berbicara. Bagaimana mahasiswa pria itu mendaftar seminar?",
    optionTranslations: [
      "Menyerahkan formulir pendaftaran di loket",
      "Mengirimkan formulir pendaftaran via pos",
      "Mendaftar dengan kartu pos",
      "Mengirimkan formulir pendaftaran via email",
    ],
    rationale: "Mahasiswi sudah mendaftar dan menjelaskan bahwa formulir harus dikirim via pos (郵送) karena pendaftar banyak. Pria awalnya berpikir cukup menyerahkan di loket, tapi ternyata tahun ini sudah berubah jadi pos saja. Pria meminjam amplop dan perangko dari mahasiswi untuk mengirim hari ini.",
    points: ["郵送 (yuusou) = pengiriman pos.", "窓口 (madoguchi) = loket/jendela layanan.", "締め切り (shimekiri) = batas waktu."],
  },

  // ── Q3 (order 470) answer B — TV station filming at cake shop ──
  470: {
    questionTranslation: "Melalui telepon, staf TV dan manajer toko kue sedang berbicara. Apa yang harus dilakukan manajer toko kue sebelum hari syuting?",
    optionTranslations: [
      "Mendapat izin syuting dari staf toko",
      "Menginformasikan kepada pelanggan tentang hari kedatangan syuting",
      "Mempersiapkan satu kalimat untuk memperkenalkan kue",
      "Menjual kue musim baru",
    ],
    rationale: "Staf TV menjelaskan bahwa untuk syuting, toko perlu memiliki cukup pelanggan. Manajer diminta menginformasikan kepada pelanggan tetap agar datang di hari syuting. Pihak TV juga meminta manajer memperkenalkan kue rekomendasi, tapi manajer sudah menyiapkannya. Jadi tugas yang perlu dilakukan sebelum hari H adalah menghubungi pelanggan.",
    points: ["撮影 (satsuei) = syuting/pengambilan gambar.", "お知らせ (oshirase) = pemberitahuan.", "おすすめ = rekomendasi."],
  },

  // ── Q4 (order 471) answer C — Department store event ──
  471: {
    questionTranslation: "Di department store, seorang pria dan wanita sedang berbicara. Apa yang akan dilakukan wanita setelah ini?",
    optionTranslations: [
      "Memesan tempat acara",
      "Memesan makanan",
      "Mempersiapkan isi program acara",
      "Menginformasikan tanggal acara pertukaran",
    ],
    rationale: "Pria mengatakan tempat sudah dipesan dan makanan sudah diurus. Yang masih perlu dipersiapkan adalah isi program acara (プログラムの内容). Wanita diminta mempersiapkan konten acara pertukaran dengan tamu asing.",
    points: ["交流会 (kouryuukai) = pertemuan pertukaran.", "プログラム (puroguramu) = program/acara.", "会場 (kaijou) = tempat acara (sudah diurus)."],
  },

  // ── Q5 (order 472) answer B — Survey timing ──
  472: {
    questionTranslation: "Di perusahaan, seorang pria dan wanita sedang berbicara. Apa yang akan mereka lakukan terhadap survei?",
    optionTranslations: [
      "Mengurangi jumlah pertanyaan survei",
      "Mengukur waktu respons survei",
      "Mengubah format respons survei",
      "Meningkatkan jumlah responden survei",
    ],
    rationale: "Pria dan wanita mendiskusikan survei pelanggan. Masalahnya adalah survei terlalu lama sehingga pelanggan malas mengisi. Solusi yang dipilih adalah mengukur berapa lama waktu yang dibutuhkan untuk mengisi survei, lalu menuliskannya di formulir agar pelanggan tahu survei singkat.",
    points: ["アンケート (ankeeto) = survei/kuesioner.", "回答時間 (kaitou jikan) = waktu respons.", "Solusi = informasikan durasi survei kepada pelanggan."],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 2 — ポイント理解 (orders 473–478)
  //  Point comprehension, 6 questions
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 473) answer C — Packing bento ──
  473: {
    questionTranslation: "Di kantor, seorang pria dan wanita sedang berbicara. Mengapa wanita itu mulai membawa bekal (bento)?",
    optionTranslations: [
      "Karena sambil membuat bekal anak",
      "Karena ingin makan makanan bergizi seimbang",
      "Karena ingin menggunakan waktu istirahat siang secara efisien",
      "Karena ingin menghemat biaya makan",
    ],
    rationale: "Wanita menjelaskan bahwa ia mulai membawa bekal karena waktu istirahat siang singkat. Dengan membawa bekal, ia bisa makan di kantor tanpa perlu keluar mencari makan, sehingga waktu istirahat bisa digunakan lebih efisien (有効に使う). Bukan soal biaya atau gizi, tapi tentang efisiensi waktu.",
    points: ["お弁当 (obentou) = bekal.", "有効に使う (yuukou ni tsukau) = menggunakan secara efisien.", "昼休み (hiruyasumi) = istirahat siang."],
  },

  // ── Q2 (order 474) answer C — Movie recommendation ──
  474: {
    questionTranslation: "Di kantor, seorang pria dan wanita sedang berbicara tentang film. Menurut wanita, apa daya tarik film itu?",
    optionTranslations: [
      "Karena aktor favorit bermain",
      "Karena alur cerita menarik",
      "Karena kota yang dijadikan panggung cerita menarik",
      "Karena lagu penutupnya bagus",
    ],
    rationale: "Wanita merekomendasikan film dan mengatakan bahwa kota yang menjadi latar cerita (舞台になっている町) sangat memukau. Meskipun pria menyebut aktor dan alur, wanita menekankan keindahan kota dalam film sebagai daya tarik utama.",
    points: ["舞台 (butai) = panggung/latar.", "魅力的 (miryokuteki) = memikat/menarik.", "Fokus wanita = keindahan kota latar cerita."],
  },

  // ── Q3 (order 475) answer C — Social issues ──
  475: {
    questionTranslation: "Di televisi, komentator sedang berbicara tentang masalah sosial. Masalah apa yang sedang dibahas?",
    optionTranslations: [
      "Masalah kurangnya tempat kerja",
      "Masalah kurangnya tenaga perawat lansia",
      "Masalah kurangnya dokter spesialis anak",
      "Masalah kurangnya tempat penitipan anak",
    ],
    rationale: "Komentator membahas masalah kurangnya dokter spesialis anak (小児科の医師不足). Di daerah pedesaan, semakin sedikit dokter anak yang praktik, sehingga orang tua harus membawa anak ke kota besar untuk berobat. Ini adalah masalah serius yang dihadapi masyarakat.",
    points: ["小児科 (shounika) = spesialis anak.", "医師不足 (ishi busoku) = kurangnya dokter.", "社会問題 (shakai mondai) = masalah sosial."],
  },

  // ── Q4 (order 476) answer A — Company presentation ──
  476: {
    questionTranslation: "Di perusahaan, seorang manajer (pria) dan karyawan wanita sedang berbicara. Mengapa manajer ingin menugaskan karyawan wanita untuk menjelaskan produk?",
    optionTranslations: [
      "Karena karyawan wanita yang mengusulkan produk tersebut",
      "Karena manajer tidak bisa hadir di rapat",
      "Karena ingin memberi pengalaman menjelaskan produk kepada karyawan wanita",
      "Karena karyawan wanita pandai presentasi",
    ],
    rationale: "Manajer menjelaskan bahwa produk baru (agenda) lahir dari ide karyawan wanita. Karena ia yang terlibat sejak awal dan yang memunculkan ide tersebut, manajer ingin ia yang menjelaskan. Meskipun ia belum punya pengalaman presentasi, manajer akan membantu dari samping.",
    points: ["企画 (kikaku) = perencanaan/proposal.", "発想 (hassou) = ide/gagasan.", "Alasan = dialah yang mengusulkan ide awal."],
  },

  // ── Q5 (order 477) answer B — Mountain climbing appeal ──
  477: {
    questionTranslation: "Seorang wanita dan pria sedang berbicara. Menurut pria, apa daya tarik utama mendaki gunung?",
    optionTranslations: [
      "Bebas dari kehidupan sehari-hari",
      "Merasakan pencapaian/kepuasan",
      "Bisa menikmati alam",
      "Melatih kaki dan pinggang",
    ],
    rationale: "Pria menjelaskan bahwa saat berjalan di alam, ia bisa melupakan masalah sehari-hari. Tapi yang paling berkesan adalah saat mencapai puncak (山頂): kepuasan telah sampai dengan kaki sendiri (自分の足でゴールに到達した). Wanita menyebut alam, tapi pria menekankan pencapaian.",
    points: ["山頂 (sanchou) = puncak gunung.", "達成感 (tasseikan) = rasa pencapaian.", "満足感 (manzokukan) = rasa kepuasan."],
  },

  // ── Q6 (order 478) answer C — Zoo attraction ──
  478: {
    questionTranslation: "Di televisi, reporter sedang berbicara tentang kebun binatang. Mengapa kebun binatang ini akhir-akhir ini pengunjungnya bertambah?",
    optionTranslations: [
      "Karena bisa bertemu hewan langka",
      "Karena bisa memberi makan hewan secara langsung",
      "Karena bisa melihat hewan berjalan dari dekat",
      "Karena bisa melihat aktivitas hewan di malam hari",
    ],
    rationale: "Kebun binatang ini awalnya terkenal karena hewan langka, tapi pengunjung berkurang karena kebun binatang baru menawarkan pengalaman memberi makan. Kebun binatang ini lalu mengadakan acara di mana gajah dan penguin berjalan di area kebun binatang dan bisa dilihat dari dekat. Ini yang menarik pengunjung. Rencana malam hari masih dalam pertimbangan.",
    points: ["エリカ (ibento) = acara/event.", "園内を歩く = berjalan di area kebun binatang.", "夜間営業 = buka malam hari (masih rencana)."],
  },

  // ════════════════════════════════════════════════════════
  //  PROBLEM 5 — 統合理解 (orders 479–482)
  //  Integrated comprehension, 4 questions (2 image-based + 2 text)
  // ════════════════════════════════════════════════════════

  // ── Q1 (order 479) answer A — Meeting room change ──
  479: {
    questionTranslation: "Di kantor, seorang wanita dan pria sedang berbicara di telepon tentang ruang rapat. Ruang rapat mana yang akan dipilih?",
    optionTranslations: ["Gambar 1", "Gambar 2", "Gambar 3", "Gambar 4"],
    rationale: "Wanita (bagian umum) menghubungi pria tentang ruang rapat yang sudah dipesan untuk 20 orang. Ternyata jumlah peserta berubah jadi 10 orang. Ruang rapat 20 orang tetap dipertahankan karena ada kelompok lain yang juga butuh 20 orang di waktu yang sama. Pria akan berdiskusi dengan manajer dan mungkin pindah ke ruang 10 orang.",
    points: ["会議室 (kaigishitsu) = ruang rapat.", "人数が変更 = jumlah peserta berubah.", "Pilihan mempertimbangkan kebutuhan semua pihak."],
  },

  // ── Q2 (order 480) answer A — Music event tickets ──
  480: {
    questionTranslation: "Di kantor, seorang pria dan wanita sedang berbicara tentang tiket konser. Pria membeli tiket yang mana?",
    optionTranslations: ["Gambar 1", "Gambar 2", "Gambar 3", "Gambar 4"],
    rationale: "Pria dan wanita mendiskusikan 4 jenis tiket konser musik. Pria awalnya tertarik tiket VIP dengan foto bareng artis, tapi karena pacarnya pemalu, ia memilih tiket dengan tanda tangan artis sebagai gantinya. Tiket dengan tanda tangan adalah pilihan yang sesuai.",
    points: ["サイン入りボール = bola bertanda tanda.", "記念 (kinen) = kenang-kenangan.", "Pria memilih berdasarkan kenyamanan pacar."],
  },

  // ── Q3 (order 481) answer B — Baseball tickets ──
  481: {
    questionTranslation: "Di kantor, seorang pria dan wanita sedang berbicara tentang tiket bisbol. Tiket mana yang akan dibeli pria untuk ayahnya?",
    optionTranslations: [
      "Tiket Kilau (きらきらチケット)",
      "Tiket Tersenyum (にこにこチケット)",
      "Tiket Berdebar (わくわくチケット)",
      "Tiket Mendebarkan (どきどきチケット)",
    ],
    rationale: "Pria mencari hadiah ulang tahun untuk ayahnya yang suka bisbol. Ada 4 jenis tiket: Kilau (foto pemain), Tersenyum (makan box lunch sambil nonton dari restoran), Berdebar (kursi dekat lapangan), Mendebarkan (kursi depan dengan tanda tangan). Pria awalnya tertarik Berdebar (dekat lapangan), tapi wanita mengingatkan bola bisa terbang ke penonton. Pria memilih Tersenyum karena bisa makan bersama keluarga sambil nonton.",
    points: ["にこにこチケット = Tiket Tersenyum (makan di restoran).", "窓際 = dekat jendela.", "Pilihan mempertimbangkan keselamatan dan kebersamaan keluarga."],
  },

  // ── Q4 (order 482) answer D — Baseball tickets for friend ──
  482: {
    questionTranslation: "Di kantor, seorang pria dan wanita sedang berbicara tentang tiket bisbol. Tiket mana yang akan dibeli wanita?",
    optionTranslations: [
      "Tiket Kilau (きらきらチケット)",
      "Tiket Tersenyum (にこにこチケット)",
      "Tiket Berdebar (わくわくチケット)",
      "Tiket Mendebarkan (どきどきチケット)",
    ],
    rationale: "Wanita ingin mengajak temannya yang suka bisbol. Ia memilih tiket Mendebarkan (どきどきチケット) karena temannya ingin melihat permainan pemain dari dekat. Meskipun ada risiko bola terbang, wanita mengatakan itu justru seru (だったらいいな).",
    points: ["どきどきチケット = Tiket Mendebarkan (kursi depan).", "間近で見たい = ingin melihat dari dekat.", "Wanita memilih berdasarkan keinginan temannya."],
  },
};

// ─── Apply to DB ───
let updated = 0;
let skipped = 0;

for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) {
    console.log("SKIP order " + row.order_index + " (no override)");
    skipped++;
    continue;
  }

  const html = buildStructuredHtml(row, ov);
  
  if (APPLY) {
    await sql`
      UPDATE nihonez_questions
      SET explanation_id = ${html},
          explanation_status = 'manual_transcript',
          explanation_translated_at = NOW(),
          explanation_translation_version = 'listening-structured-v1',
          explanation_translation_provider = 'manual-reviewed'
      WHERE id = ${row.id}
    `;
    console.log("APPLIED order " + row.order_index);
  } else {
    console.log("DRY-RUN order " + row.order_index + " — would apply " + html.length + " chars");
  }
  updated++;
}

console.log("");
console.log("Updated: " + updated + ", Skipped: " + skipped);
await sql.end();

function buildStructuredHtml(row, ov) {
  const optionLabels = ["A", "B", "C", "D"];
  const correctIdx = optionLabels.indexOf(row.correct_answer);
  
  let optionsHtml = "";
  if (row.options && Array.isArray(row.options)) {
    for (let i = 0; i < row.options.length; i++) {
      const label = optionLabels[i] || String(i + 1);
      const isCorrect = i === correctIdx;
      const optTrans = ov.optionTranslations[i] || "";
      optionsHtml += '<div class="option' + (isCorrect ? ' correct' : '') + '">';
      optionsHtml += '<span class="label">' + label + '</span> ';
      optionsHtml += '<span class="ja">' + escapeHtml(row.options[i]) + '</span>';
      if (optTrans) {
        optionsHtml += '<br><span class="id">' + escapeHtml(optTrans) + '</span>';
      }
      optionsHtml += '</div>\n';
    }
  }

  let pointsHtml = "";
  if (ov.points && ov.points.length > 0) {
    pointsHtml = '<ul class="points">\n';
    for (const p of ov.points) {
      pointsHtml += '  <li>' + escapeHtml(p) + '</li>\n';
    }
    pointsHtml += '</ul>\n';
  }

  return `<div class="listening-structured-v1">
<h2>🎯 Pembahasan</h2>

<h3>📝 Soal</h3>
<p class="question-translation">${escapeHtml(ov.questionTranslation)}</p>

<h3>📋 Pilihan Jawaban</h3>
${optionsHtml}
<h3>✅ Jawaban Benar: ${row.correct_answer}</h3>

<h3>📖 Transkrip &amp; Terjemahan</h3>
<p class="translation-note">Transkrip dari rekaman audio ujian JLPT.</p>

<h3>💡 Alasan Jawaban Benar</h3>
<p class="rationale">${escapeHtml(ov.rationale)}</p>

${pointsHtml}</div>`;
}

function escapeHtml(text) {
  if (!text) return "";
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function loadEnvFiles() {
  const envFiles = [".env.local", ".env"];
  for (const f of envFiles) {
    try {
      const content = fs.readFileSync(f, "utf8");
      for (const line of content.split("\n")) {
        const m = line.match(/^([^#=]+)=(.*)/);
        if (m) {
          const key = m[1].trim();
          let val = m[2].trim();
          if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
          }
          process.env[key] = val;
        }
      }
    } catch {}
  }
}
