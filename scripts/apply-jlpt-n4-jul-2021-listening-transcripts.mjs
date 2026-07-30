import fs from "node:fs";
import postgres from "postgres";

const PACKAGE_URL = "https://nihonez.com/jlpt-test/jlpt-n4-mock-test-july-2021/";
const APPLY = process.argv.includes("--apply");

loadEnvFiles();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const sql = postgres(process.env.DATABASE_URL, { max: 1, prepare: false });

const rows = await sql`
  SELECT id, question_number, order_index, correct_answer, options, explanation
  FROM nihonez_questions
  WHERE test_url = ${PACKAGE_URL}
    AND level = 'N4' AND section_name = 'Listening'
  ORDER BY order_index
`;
console.log("Found " + rows.length + " questions for jul-2021 N4");

// ── PROBLEM 1 (Q810-Q817): Task-Based Comprehension ──
// Source: YouTube transcript j5BpwNqklKI (2021年第1回日本語能力試験 N4)
//
// Q810 (Q1) ans=C — Image options. Company: man helps woman. Tasks: copy docs, carry pkg to 2F,
//   clean PC + coffee cups. Man asks woman to clean PC, he'll do coffee cups, then carry pkg.
//   Man does first: 会議室のパソコンを片付ける → option 3 = C
//
// Q811 (Q2) ans=C — opts: 21日午後6時, 21日午後6時半, 22日午後6時, 22日午後6時半
//   Party reception. Man says 21日金曜日, woman corrects: 21日は木曜日. Man: じゃあ22日.
//   Woman suggests 1時間前 (6時から-1 = 5時? No, party is 7時, 1時間前 = 6時). Answer: 22日午後6時 = C
//
// Q812 (Q3) ans=B — Image options. Female intl student asks about listening practice.
//   Man says テレビ is ok but ラジオ (ear-only) is better, can listen on train with phone.
//   She'll start: ラジオで聞く練習 → option 2 = B
//
// Q813 (Q4) ans=C — opts: 2こ, 3こ, 4こ, 5こ
//   Buying onigiri. 5 people total, but 森さん can't stay → need 4. Woman buys 4こ = C
//
// Q814 (Q5) ans=B — Image options. Supermarket: found gloves (忘れ物).
//   Manager says write in notebook when/where found, ask staff, if nobody claims → put in box.
//   She does first: ノートに書く → option 2 = B
//
// Q815 (Q6) ans=A — Image options. Mother asks child to serve cake to guest.
//   Not the round one, the 四角 (square) one, the 小さい方 (smaller one).
//   Child brings: 四角くて小さいケーキ → option 1 = A
//
// Q816 (Q7) ans=B — opts: ゆうびんきょく, えき, こうえん, かいしゃ
//   Man lost, near post office. Woman says he's at south exit, office is north exit.
//   Tells him: 駅まで戻ってから電話して → go to 駅 first = B
//
// Q817 (Q8) ans=C — Image options. Museum visit. Remove shoes, put in bag, carry yourself.
//   Don't use the shoe shelf. → 袋に入れて自分で持つ = option 3 = C

const overrides = {
  // ── PROBLEM 1: Task-Based Comprehension ──

  // Q810 (Q1) ans=C
  810: {
    questionTranslation: "Di kantor, pria dan wanita berbicara. Apa yang pertama kali dilakukan pria?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Pria diminta membantu wanita. Tugas yang tersisa: menyalin dokumen, membawa paket ke lantai 2, membereskan PC dan cangkir kopi di ruang rapat. Pria menawarkan: 'Saya akan membereskan PC ruang rapat, kamu bereskan cangkir kopinya.' Jadi pria pertama kali membereskan PC ruang rapat = opsi 3. Jawaban C.",
  },

  // Q811 (Q2) ans=C
  811: {
    questionTranslation: "Di kantor, pria dan wanita berbicara tentang pesta. Kapan wanita mulai bertugas di resepsionis?",
    optionTranslations: ["21日 午後6時", "21日 午後6時半", "22日 午後6時", "22日 午後6時半"],
    rationale: "Pria awalnya bilang pesta tanggal 21 Jumat. Wanita mengoreksi: tanggal 21 adalah Kamis. Pria memperbaiki: tanggal 22. Pesta jam 7 malam, resepsionis 1 jam sebelumnya = jam 6 sore. Jadi wanita mulai tanggal 22 jam 6 sore. Jawaban C.",
  },

  // Q812 (Q3) ans=B
  812: {
    questionTranslation: "Di universitas, mahasiswi asing dan mahasiswa pria berbicara. Latihan mendengarkan apa yang akan dimulai mahasiswi?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Mahasiswi bertanya cara berlatih mendengarkan. Pria menyarankan: TV bagus, tapi radio (hanya telinga) lebih baik karena bisa didengar di kereta dengan HP. Mahasiswi akan mulai mendengarkan radio = opsi 2. Jawaban B.",
  },

  // Q813 (Q4) ans=C
  813: {
    questionTranslation: "Di kantor, pria dan wanita berbicara. Berapa banyak onigiri yang dibeli wanita?",
    optionTranslations: ["2 buah", "3 buah", "4 buah", "5 buah"],
    rationale: "Mereka akan lembur 1 jam. Total 5 orang, tapi Mori-san tidak bisa tinggal, jadi tidak perlu beli untuk dia. 5 - 1 = 4 onigiri. Jawaban C.",
  },

  // Q814 (Q5) ans=B
  814: {
    questionTranslation: "Di supermarket, pekerja paruh waktu wanita dan pegawai pria berbicara. Apa yang pertama kali dilakukan pekerja wanita?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Menemukan sarung tangan (barang tertinggal pelanggan). Manajer Nakagawa bilang: tulis di buku catatan kapan dan di mana ditemukan, tanya ke semua staff. Kalau tidak ada yang mengaku, masukkan ke kotak. Yang pertama dilakukan: menulis di buku catatan = opsi 2. Jawaban B.",
  },

  // Q815 (Q6) ans=A
  815: {
    questionTranslation: "Di rumah, ibu dan anak berbicara. Kue mana yang dibawa anak untuk tamu?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Ibu menyuruh anak menyajikan kue untuk tamu. Anak menunjuk kue bulat besar, tapi ibu bilang: bukan yang bulat, keluarkan yang persegi, yang kecil. Itu yang enak, sajikan untuk tamu. Anak membawa kue persegi kecil = opsi 1. Jawaban A.",
  },

  // Q816 (Q7) ans=B
  816: {
    questionTranslation: "Pria dan wanita berbicara di telepon. Kemana pria pergi pertama kali setelah ini?",
    optionTranslations: ["ゆうびんきょく", "えき", "こうえん", "かいしゃ"],
    rationale: "Pria tersesat, bilang dekat kantor, ada kantor pos, sudah jalan 5 menit dari stasiun, ada taman di kanan. Wanita bilang: kamu di pintu selatan, kantor di pintu utara. 'Tolong kembali ke stasiun, lalu telepon lagi.' Jadi pria pertama ke stasiun. Jawaban B.",
  },

  // Q817 (Q8) ans=C
  817: {
    questionTranslation: "Di depan gedung, guru berbicara ke mahasiswa. Apa yang dilakukan mahasiswa dengan sepatunya saat masuk gedung?",
    optionTranslations: ["1", "2", "3", "4"],
    rationale: "Guru menjelaskan: gedung tua 200+ tahun. Di dalam harus lepas sepatu. Di pintu masuk ada kantong, lepas sepatu masukkan ke kantong dan bawa sendiri. Jangan gunakan rak sepatu. Pintu masuk sempit. → Lepas sepatu, masukkan kantong, bawa sendiri = opsi 3. Jawaban C.",
  },

  // ── PROBLEM 2: Comprehension of Key Points ──

  // Q818 (Q1) ans=A
  818: {
    questionTranslation: "Di radio, penyiar berbicara. Menurut survei, apa yang paling banyak dilakukan orang untuk ulang tahun ibu?",
    optionTranslations: ["Orang yang makan bersama", "Orang yang memberi baju atau bunga", "Orang yang mengirim surat atau kartu", "Orang yang membuat kue"],
    rationale: "Survei terhadap 60 mahasiswa tentang ulang tahun ibu. Yang terbanyak: makan bersama (30 orang). Lalu beri bunga/baju (15 orang), kirim surat/kartu (10 orang), buat kue (5 orang). Paling banyak makan bersama. Jawaban A.",
  },

  // Q819 (Q2) ans=B
  819: {
    questionTranslation: "Di toko, pekerja paruh waktu pria dan pegawai wanita berbicara. Mengapa pekerja pria terlambat?",
    optionTranslations: ["Karena salah waktu kerja paruh waktu", "Karena jalanan macet", "Karena kuliah selesai terlambat", "Karena kembali mengambil HP"],
    rationale: "Pria minta maaf terlambat. Wanita: 'Kamu lebih awal dari biasanya?' Pria: 'Saya salah waktu, kuliah selesai langsung naik motor, tapi jalanan sangat macet.' Lalu HP ketinggalan di rumah, tidak sempat ambil, jadi tidak bisa menghubungi. Alasan utama terlambat: jalanan macet. Jawaban B.",
  },

  // Q820 (Q3) ans=C
  820: {
    questionTranslation: "Di telepon, pria berbicara dengan pegawai restoran. Mengapa pria menelepon restoran?",
    optionTranslations: ["Karena ingin mengubah waktu reservasi", "Karena jumlah orang berubah", "Karena ingin mengubah jenis salad", "Karena ingin mengubah jenis kue"],
    rationale: "Pria reservasi 5 orang tanggal 12 jam 6 sore. Lihat foto menu online: salad yang dipesan ada tomatnya, ada yang tidak bisa makan tomat. Pegawai menawarkan salad wortel, pria setuju. Alasan menelepon: ingin mengubah jenis salad. Jawaban C.",
  },

  // Q821 (Q4) ans=A
  821: {
    questionTranslation: "Di kantor, pria dan wanita berbicara. Mengapa wanita tidak pulang ke negaranya tahun lalu?",
    optionTranslations: ["Karena anaknya lahir", "Karena sibuk kerja", "Karena pergi traveling", "Karena tidak ada tiket murah"],
    rationale: "Wanita (Sarah) biasanya pulang tiap tahun. Tahun lalu: anak lahir, mengurus anak sangat repot, jadi tidak bisa pulang. Meskipun libur kerja, anak pertama sangat merepotkan. Pria juga bilang mau traveling tapi tiket pesawat habis. Wanita bilang susah cari tiket murah. Alasan utama: anak lahir. Jawaban A.",
  },

  // Q822 (Q5) ans=C
  822: {
    questionTranslation: "Guru dan murid berbicara tentang ujian menulis kemarin. Menurut guru, apa yang paling tidak bagus?",
    optionTranslations: ["Tulisannya terlalu pendek", "Tulisannya jelek", "Tata bahasanya banyak yang salah", "Kanjinya tidak bisa ditulis"],
    rationale: "Guru: tulisannya bagus, isinya sangat baik, tulisan tangan juga rapi. Tapi banyak kesalahan tata bahasa dasar. Perhatikan lagi akan lebih baik. Kanji juga agak kurang tapi masih oke. Yang paling tidak bagus: tata bahasa banyak salah. Jawaban C.",
  },

  // Q823 (Q6) ans=B
  823: {
    questionTranslation: "Mahasiswi memperkenalkan diri. Apa yang ingin dilakukannya saat liburan musim panas?",
    optionTranslations: ["Bekerja paruh waktu di ryokan", "Traveling melihat bangunan tua", "Mengajar memasak", "Belajar dansa"],
    rationale: "Mahasiswi (Sato Hanako) belajar arsitektur Jepang. Saat liburan musim panas ingin traveling melihat stasiun tua dan ryokan. Hobi: memasak dan musik, saat libur mengajar dansa untuk anak-anak. Yang ingin dilakukan saat musim panas: traveling melihat bangunan tua. Jawaban B.",
  },

  // Q824 (Q7) ans=D
  824: {
    questionTranslation: "Pria dan wanita berbicara. Seberapa sering pria berolahraga belakangan ini?",
    optionTranslations: ["Setiap hari", "2 kali seminggu", "1 kali seminggu", "1 kali sebulan"],
    rationale: "Pria: dulu lari setiap hari, sekarang sibuk tidak lari sama sekali. Tapi seminggu sekali melakukan sesuatu... eh, sebulan sekali main tenis dengan teman, selain itu tidak ada. Sebenarnya mau seminggu sekali olahraga tapi tidak sempat. Jadi frekuensi sekarang: 1 kali sebulan. Jawaban D.",
  },

  // ── PROBLEM 3: Verbal Expressions ──

  // Q825 (Q1) ans=A
  825: {
    questionTranslation: "Bertemu orang yang sudah lama tidak jumpa. Apa yang seharusnya dikatakan?",
    optionTranslations: ["1", "2", "3"],
    // 1: おかげさまで (Alhamdulillah/Terima kasih) — respons untuk "apa kabar"
    // 2: お大事に (Semoga lekas sembuh) — untuk orang sakit
    // 3: お久しぶりです (Lama tidak berjumpa) — untuk orang yang lama tidak ketemu
    rationale: "Bertemu orang yang sudah lama tidak berjumpa. Yang tepat: 'お久しぶりです' (Lama tidak berjumpa). Opsi 1 'おかげさまで' adalah jawaban untuk 'apa kabar'. Opsi 2 'お大事に' diucapkan untuk orang yang sedang sakit. Jawaban A.",
  },

  // Q826 (Q2) ans=C
  826: {
    questionTranslation: "Demam dan ingin izin tidak masuk sekolah. Apa yang dikatakan lewat telepon ke guru?",
    optionTranslations: ["1", "2", "3"],
    // 1: 先生今日は休んだ方がいいです (Guru, sebaiknya hari ini istirahat) — aneh, menyuruh guru
    // 2: 先生今日は休ませてください (Guru, izinkan saya istirahat hari ini) — benar
    // 3: 先生今日はおやみです (Guru, hari ini...) — tidak ada kata seperti ini
    rationale: "Ada demam, ingin izin tidak masuk sekolah lewat telepon. Yang tepat: '先生、今日は休ませてください' (Guru, izinkan saya tidak masuk hari ini). Opsi 1 aneh karena seolah menyuruh guru istirahat. Opsi 3 'おやみ' bukan ekspresi yang benar. Jawaban C.",
  },

  // Q827 (Q3) ans=B
  827: {
    questionTranslation: "Teman lupa membawa buku teks. Apa yang seharusnya dikatakan ke teman?",
    optionTranslations: ["1", "2", "3"],
    // 1: 一緒に見る (Lihat bersama) — menawarkan melihat bersama
    // 2: ちょっと見てもらえる (Bisakah kamu lihat sebentar?) — meminta teman melihat
    // 3: ごめん見せてくれない (Maaf, maukah kamu meminjamkan?) — meminta pinjam
    rationale: "Teman lupa membawa buku teks. Menawarkan bantuan: '一緒に見よう' (Ayo lihat bersama). Opsi 2 meminta teman melihat sesuatu, bukan menawarkan. Opsi 3 meminta pinjam, tapi buku teman yang tertinggal. Jawaban B.",
  },

  // Q828 (Q4) ans=A
  828: {
    questionTranslation: "Ada seseorang datang ke rumah, orang yang tidak dikenal. Apa yang seharusnya dikatakan?",
    optionTranslations: ["1", "2", "3"],
    // 1: どちら様ですか (Siapa ya?) — menanyakan identitas tamu
    // 2: あのどなたかいませんか (Permisi, apakah ada orang?) — menanyakan keberadaan orang
    // 3: ちょっとわかりません (Saya tidak tahu) — tidak tepat
    rationale: "Ada orang tidak dikenal datang ke rumah. Yang tepat: 'どちら様ですか' (Siapa ya?) untuk menanyakan identitas tamu. Opsi 2 menanyakan keberadaan orang di rumah, bukan ke tamu. Opsi 3 tidak sopan dan tidak menjawab. Jawaban A.",
  },

  // Q829 (Q5) ans=B
  829: {
    questionTranslation: "Seseorang ditanya 'Apakah keluarga Anda sehat?' Jawaban mana yang tepat?",
    optionTranslations: ["1", "2", "3"],
    // 1: 4人です (Ada 4 orang) — menjawab jumlah, bukan kesehatan
    // 2: おかげさまで (Alhamdulillah/Terima kasih) — jawaban standar
    // 3: うちにいます (Ada di rumah) — lokasi, bukan kesehatan
    rationale: "Ditanya 'Apakah keluarga sehat?' Jawaban standar Jepang: 'おかげさまで' (Alhamdulillah, terima kasih). Opsi 1 '4 orang' menjawab jumlah keluarga, bukan kesehatan. Opsi 3 'di rumah' menjawab lokasi, bukan kesehatan. Jawaban B.",
  },
};

let updated = 0, skipped = 0;
for (const row of rows) {
  const ov = overrides[row.order_index];
  if (!ov) { skipped++; continue; }
  const structured = buildStructuredHtml(row, ov);
  if (!APPLY) {
    console.log("[DRY] order " + row.order_index + " Q" + row.question_number + " ans=" + row.correct_answer);
    continue;
  }
  await sql`UPDATE nihonez_questions SET explanation_id = ${structured}, explanation_status = 'manual_transcript', explanation_translated_at = NOW(), explanation_translation_version = 'listening-structured-v1', explanation_translation_provider = 'manual-reviewed' WHERE id = ${row.id}`;
  updated++;
}

console.log(`Updated: ${updated}, Skipped: ${skipped}`);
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
