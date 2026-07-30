import postgres from 'postgres';
import fs from 'node:fs';

function loadEnvFiles() {
  for (const file of ['.env.local', '.env']) {
    try {
      const content = fs.readFileSync(file, 'utf8');
      for (const line of content.split('\n')) {
        const match = line.match(/^\s*([\w]+)\s*=\s*(.+?)\s*$/);
        if (match) process.env[match[1]] = match[2].replace(/^["']|["']$/g, '');
      }
    } catch {}
  }
}

loadEnvFiles();
const sql = postgres(process.env.DATABASE_URL);

const TEST_URL = 'https://nihonez.com/jlpt-test/jlpt-practice-workbook-vol-2-published-2018-n3/';
const APPLY = process.argv.includes('--apply');

// ── Problem 1 (Q1428-Q1433) ──
const problem1 = [
  {
    id: 1428,
    question_ja: '電話で妻と夫が話しています。夫はこれから何をしますか。',
    question_id: 'Telepon antara istri dan suami. Suami akan melakukan apa selanjutnya.',
    options: ['アウ', 'アエ', 'イウ', 'イエ'],
    optionTranslations: ['Pilihan A di lembar jawaban', 'Pilihan B di lembar jawaban', 'Pilihan C di lembar jawaban', 'Pilihan D di lembar jawaban'],
    answer: 'B',
    answerText: 'アエ',
    explanation_id: 'Suami berada di stasiun, tapi kereta berhenti beroperasi. Istri meminta suami untuk menyiram taman (庭に水をやといて). Suami juga akan membeli makanan cepat saji untuk makan malam. Jawaban yang benar adalah B (アエ) yang sesuai dengan pilihan "menyiram taman" di lembar jawaban.'
  },
  {
    id: 1429,
    question_ja: 'クリーニング屋で女の人と店員が話しています。女の人はワンピースをいつ取りにいきますか。',
    question_id: 'Di binatu, seorang wanita dan pegawai sedang berbicara. Kapan wanita itu mengambil gaunnya?',
    options: ['水曜日', '木曜日', '金曜日', '土曜日'],
    optionTranslations: ['Rabu', 'Kamis', 'Jumat', 'Sabtu'],
    answer: 'C',
    answerText: '金曜日 (Jumat)',
    explanation_id: 'Hari ini Rabu (水曜日). Gaun bisa diambil Sabtu (土曜日). Tapi wanita itu ada pernikahan Jumat dan ingin mengambil sebelumnya. Ada layanan ekspres +500 yen (selesai keesokan hari). Namun besok Kamis (木曜日) toko tutup, jadi diambil Jumat (金曜日).'
  },
  {
    id: 1430,
    question_ja: '会社で男の人と女の人が歓迎会について話しています。女の人はこの後まず何をしますか。',
    question_id: 'Di kantor, seorang pria dan wanita membicarakan pesta penyambutan. Apa yang akan dilakukan wanita itu pertama?',
    options: ['さんかしゃを かくにんする', '店に電話する', 'メールをかくにんする', 'ないようを決める'],
    optionTranslations: ['Mengonfirmasi peserta', 'Menelepon restoran', 'Mengonfirmasi email', 'Menentukan isi acara'],
    answer: 'A',
    answerText: 'さんかしゃをかくにんする (Mengonfirmasi peserta)',
    explanation_id: 'Pria meminta wanita untuk bertanya kepada semua karyawan apakah bisa hadir di pesta penyambutan (mengonfirmasi peserta). Setelah itu baru menelepon restoran untuk memberitahu jumlah orang. Pria akan menangani isi acara sendiri. Jadi tugas pertama wanita adalah mengonfirmasi peserta.'
  },
  {
    id: 1431,
    question_ja: '大学の英語セミナーの説明会で係の人が話しています。参加したい学生はまず何をしなければなりませんか。',
    question_id: 'Di penjelasan seminar bahasa Inggris universitas, panitia berbicara. Apa yang harus dilakukan mahasiswa yang ingin ikut?',
    options: ['セミナーにもうしこむ', 'テストをうける', 'けいじばんを見る', 'さんかひをふりこむ'],
    optionTranslations: ['Mendaftar seminar', 'Mengikuti tes', 'Melihat papan pengumuman', 'Mentransfer biaya partisipasi'],
    answer: 'B',
    answerText: 'テストをうける (Mengikuti tes)',
    explanation_id: 'Mahasiswa yang ingin ikut seminar bahasa Inggris musim panas harus terlebih dahulu mengikuti tes online. Hasil tes menentukan apakah bisa ikut atau tidak. Hasil diumumkan di papan pengumuman depan kantor mahasiswa minggu depan. Pendaftaran dan pembayaran dilakukan setelah hasil keluar.'
  },
  {
    id: 1432,
    question_ja: '会社で男の人と女の人が話しています。女の人はこの後まず何をしますか。',
    question_id: 'Di kantor, seorang pria dan wanita sedang berbicara. Apa yang akan dilakukan wanita itu pertama?',
    options: ['ちょうさけっかを入力する', 'サンプルを送る', 'かいぎのじゅんびをする', '大野さんに仕事をたのむ'],
    optionTranslations: ['Memasukkan hasil survei', 'Mengirim sampel', 'Mempersiapkan rapat', 'Meminta pekerjaan ke Ono-san'],
    answer: 'A',
    answerText: 'ちょうさけっかを入力する (Memasukkan hasil survei)',
    explanation_id: 'Wanita sedang menyiapkan pengiriman sampel produk baru, tapi pria mengatakan itu bisa nanti. Yang mendesak adalah memasukkan data hasil survei (入力). Persiapan rapat (cetak doktek, siapkan ruangan, pesan bento) akan ditugaskan ke Ono-san. Jadi wanita akan memasukkan hasil survei terlebih dahulu.'
  },
  {
    id: 1433,
    question_ja: '会社で男の人と女の人が話しています。男の人はこの後まず何をしますか。',
    question_id: 'Di kantor, seorang pria dan wanita sedang berbicara. Apa yang akan dilakukan pria itu pertama?',
    options: ['たいそう教室にもうしこむ', 'DVDを買う', 'びょういんに行く', 'スポーツクラブに行く'],
    optionTranslations: ['Mendaftar kelas senam', 'Membeli DVD', 'Ke rumah sakit', 'Ke klub olahraga'],
    answer: 'B',
    answerText: 'DVDを買う (Membeli DVD)',
    explanation_id: 'Pria mengeluh sakit bahu karena terlalu lama menggunakan komputer. Wanita menyarankan kelas senam, tapi pria terlalu sibuk. Wanita memberitahu ada DVD latihan senam dari guru yang juga mengajar di rumah sakit. DVD bisa dibeli online. Pria akan membeli DVD itu hari ini. Tiket klub olahraga gratis untuk nanti saja.'
  }
];

// ── Problem 2 (Q1434-Q1439) ──
const problem2 = [
  {
    id: 1434,
    question_ja: '家で夫と妻が話しています。妻はどうして昨日新しい掃除機を買いませんでしたか。',
    question_id: 'Di rumah, suami dan istri berbicara. Mengapa istri tidak membeli vakum baru kemarin?',
    options: ['気に入ったのがなかったから', '今すぐ買う必要がなくなったから', 'ねだんが高かったから', '夫と一緒にえらびたかったから'],
    optionTranslations: ['Tidak ada yang cocok', 'Tidak perlu beli sekarang', 'Harganya mahal', 'Ingin memilih bersama suami'],
    answer: 'B',
    answerText: '今すぐ買う必要がなくなったから (Karena tidak perlu beli sekarang)',
    explanation_id: 'Istri mengira vakum lama sudah rusak dan hendak membeli baru. Dia sudah melihat iklan, menemukan yang cocok, dan harganya tidak terlalu mahal. Tapi ternyata vakum lama bisa berfungsi lagi, jadi tidak jadi membeli. Suami menawarkan untuk pergi membeli bersama kalau vakumnya rusak lagi.'
  },
  {
    id: 1435,
    question_ja: '会社で男の人と女の人が話しています。男の人は何のために貯金を始めましたか。',
    question_id: 'Di kantor, pria dan wanita berbicara. Untuk apa pria mulai menabung?',
    options: ['年をとってからの生活のため', '家を買うため', '海外旅行をするため', 'りゅうがくするため'],
    optionTranslations: ['Untuk kehidupan setelah tua', 'Untuk membeli rumah', 'Untuk bepergian ke luar negeri', 'Untuk belajar ke luar negeri'],
    answer: 'D',
    answerText: 'りゅうがくするため (Untuk belajar ke luar negeri)',
    explanation_id: 'Survei koran menunjukkan 70% orang Jepang menabung, terutama untuk masa tua dan pembelian mahal. Pria mulai menabung tahun ini. Wanita mengira untuk perjalanan ke luar negeri, tapi pria bilang ingin masuk program pascasarjana dan belajar di luar negeri (大学院に入って海外で学びたい).'
  },
  {
    id: 1436,
    question_ja: '留守番電話のメッセージを聞いています。女の学生はどうして食事に行けないと言っていますか。',
    question_id: 'Mendengarkan pesan di mesin penjawab telepon. Mengapa mahasiswi mengatakan tidak bisa pergi makan?',
    options: ['ペットを病院に連れて行くから', '母がけがをしたから', 'アルバイトに行くから', 'クラブの話があるから'],
    optionTranslations: ['Karena membawa hewan peliharaan ke rumah sakit', 'Karena ibu terluka', 'Karena pergi kerja paruh waktu', 'Karena ada pembicaraan klub'],
    answer: 'A',
    answerText: 'ペットを病院に連れて行くから (Karena membawa hewan peliharaan ke rumah sakit)',
    explanation_id: 'Mahasiswi Tanaka meninggalkan pesan tentang janji makan siang. Semalam kucingnya sakit (けが), ibu berencana membawa ke rumah sakit hari ini, tapi ibu mendadak ada urusan sehingga mahasiswi harus menggantikan. Dia juga bilang jadwal kerja paruh waktu berubah jadi bisa hadir rapat klub.'
  },
  {
    id: 1437,
    question_ja: '会社で男の人と外国人の女の人が話しています。男の人はこれからどうやって女の人の国の言葉を勉強することにしましたか。',
    question_id: 'Di kantor, pria dan wanita asing berbicara. Bagaimana pria akan belajar bahasa negara wanita itu?',
    options: ['サラさんの友人に教わる', 'テレビを見て自分で勉強する', 'インターネットでレッスンを受ける', '外国語の学校に通う'],
    optionTranslations: ['Diajari oleh teman Sara-san', 'Belajar sendiri menonton TV', 'Mengikuti les online', 'Sekolah bahasa asing'],
    answer: 'A',
    answerText: 'サラさんの友人に教わる (Diajari oleh teman Sara-san)',
    explanation_id: 'Pria akan dinas 2 bulan di negara Sara-san dan ingin belajar bahasanya. Sara-san sibuk tapi bisa memperkenalkan temannya. Pria sudah mencoba: program TV bahasa asing (tidak paham), les online percakapan (penjelasan kurang, grup jadi tidak bisa tanya), sekolah (tidak ada yang bisa dijangkau). Teman Sara-san pernah mengajar orang asing dan akan mengajar tanpa bahasa Jepang.'
  },
  {
    id: 1438,
    question_ja: 'レストランで店長と女の店員が話しています。女の店員は店について何が問題だと言っていますか。',
    question_id: 'Di restoran, manajer dan pelayan wanita berbicara. Masalah apa yang disebutkan pelayan tentang restoran?',
    options: ['朝食のメニューが売れていない', '近所の人があまり来てくれない', '混んでいても席を空けない客がいる', 'ことばづかいがよくない店員がいる'],
    optionTranslations: ['Menu sarapan tidak laku', 'Orang sekitar jarang datang', 'Ada pelanggan yang tidak mau meninggalkan kursi meski ramai', 'Ada pelayan dengan kata-kata yang kurang sopan'],
    answer: 'C',
    answerText: '混んでいても席を空けない客がいる (Ada pelanggan yang tidak mau meninggalkan kursi meski ramai)',
    explanation_id: 'Restoran baru buka 1 bulan. Waktu sarapan pukul 6 pagi awalnya diragukan, tapi ternyata orang sekitar sering datang. Masalahnya: ada pelanggan yang sudah selesai makan tapi tidak mau pulang, sehingga pelanggan lain tidak kebagian tempat duduk. Perlu meminta dengan sopan agar mereka meninggalkan kursi, tapi staf muda kesulitan menyampaikan hal ini.'
  },
  {
    id: 1439,
    question_ja: '女の学生と男の学生が授業の発表で使う資料について話しています。2人はこの後まず何をしますか。',
    question_id: 'Mahasiswi dan mahasiswa membicarakan materi presentasi kelas. Apa yang akan mereka lakukan pertama?',
    options: ['せんぱいに資料を見せる', '調査をしなおす', '資料にグラフを加える', '発表の流れを変える'],
    optionTranslations: ['Menunjukkan materi ke senior', 'Mengulang survei', 'Menambahkan grafik ke materi', 'Mengubah alur presentasi'],
    answer: 'D',
    answerText: '発表の流れを変える (Mengubah alur presentasi)',
    explanation_id: 'Senior meninjau materi presentasi mereka dan menemukan 2 masalah: (1) hanya angka-angka, sulit dipahami → tambahkan grafik, (2) kesimpulan hanya di akhir, audiens tidak tahu intinya sampai selesai → ubah alur presentasi. Mereka memutuskan mengubah alur terlebih dahulu karena akan mempengaruhi cara menampilkan grafik nanti.'
  }
];

// ── Problem 4 (Q1440-Q1443) — picture/verbal response ──
const problem4 = [
  {
    id: 1440,
    question_ja: '約束の時間に少し遅れました。友達に何と言いますか。',
    question_id: 'Anda terlambat sedikit dari waktu janji. Apa yang Anda katakan ke teman?',
    options: ['1', '2', '3'],
    optionTranslations: [
      'お待たせてすみません (Maaf sudah membuat menunggu)',
      '急がせちゃってすみません (Maaf sudah memaksa buru-buru)',
      'お先にどうぞ (Silakan duluan)'
    ],
    answer: 'A',
    answerText: 'お待たせてすみません (Maaf sudah membuat menunggu)',
    explanation_id: 'Saat terlambat dari janji dengan teman, ucapan yang tepat adalah "お待たせてすみません" (Maaf sudah membuat Anda menunggu). Pilihan 1. Pilihan 2 digunakan saat Anda membuat orang lain terburu-buru. Pilihan 3 digunakan saat mempersilakan orang lain duluan.'
  },
  {
    id: 1441,
    question_ja: '観光の案内をしています。建物を見てもらいたいです。何と言いますか。',
    question_id: 'Sedang memberikan panduan wisata. Ingin menunjukkan bangunan. Apa yang Anda katakan?',
    options: ['1', '2', '3'],
    optionTranslations: [
      'こちらでお目にかかります (Bertemu di sini)',
      'こちらをご覧ください (Silakan lihat ini)',
      'お見せ下さいますか (Bisakah Anda menunjukkan?)'
    ],
    answer: 'B',
    answerText: 'こちらをご覧ください (Silakan lihat ini)',
    explanation_id: 'Saat menjadi pemandu wisata dan ingin menunjukkan bangunan kepada wisatawan, katakan "こちらをご覧ください" (Silakan lihat ini). Pilihan 1 adalah ungkapan rendah hati "bertemu". Pilihan 3 meminta orang lain menunjukkan sesuatu kepada Anda.'
  },
  {
    id: 1442,
    question_ja: '荷物を受け取ります。サインするところがわかりません。何と言いますか。',
    question_id: 'Menerima paket. Tidak tahu di mana harus menandatangani. Apa yang Anda katakan?',
    options: ['1', '2', '3'],
    optionTranslations: [
      'どこにサインが書いてありますか (Di mana tertulis tanda tangan?)',
      'どこでサインを渡しましょうか (Di mana saya menyerahkan tanda tangan?)',
      'どこにサインをすればいいですか (Di mana saya harus menandatangani?)'
    ],
    answer: 'C',
    answerText: 'どこにサインをすればいいですか (Di mana saya harus menandatangani?)',
    explanation_id: 'Saat menerima paket dan tidak tahu di mana harus menandatangani, tanyakan "どこにサインをすればいいですか" (Di mana saya harus menandatangani?). Pilihan 1 menanyakan di mana tanda tangan tertulis (bukan di mana harus menandatangani). Pilihan 2 tidak tepat secara konteks.'
  },
  {
    id: 1443,
    question_ja: '今日はあまりお腹が空いていません。ごはんをふつうより少なくしてほしいです。何と言いますか。',
    question_id: 'Hari ini Anda tidak terlalu lapar. Ingin porsi nasi lebih sedikit dari biasanya. Apa yang Anda katakan?',
    options: ['1', '2', '3'],
    optionTranslations: [
      'ごはん少なすぎるんですけど (Nasinya terlalu sedikit)',
      'ごはんあと少し欲しいです (Ingin nasi sedikit lagi)',
      '少な目でお願いします (Tolong porsinya sedikit saja)'
    ],
    answer: 'C',
    answerText: '少な目でお願いします (Tolong porsinya sedikit saja)',
    explanation_id: 'Saat ingin porsi nasi lebih sedikit, katakan "少な目でお願いします" (Tolong porsinya sedikit saja). Pilihan 1 mengeluh nasinya terlalu sedikit (kebalikan). Pilihan 2 meminta nasi tambahan (juga kebalikan). 少な目 berarti "agak sedikit/lebih sedikit".'
  }
];

const allOverrides = [...problem1, ...problem2, ...problem4];

console.log(`Total overrides: ${allOverrides.length}`);
console.log(`Mode: ${APPLY ? 'APPLY' : 'DRY RUN'}\n`);

let applied = 0, skipped = 0;

for (const o of allOverrides) {
  const explanationHTML = `<div class="listening-structured">
<h2>Soal</h2>
<p>${o.question_id}</p>
<h2>Pilihan Jawaban</h2>
<ul>
${o.options.map((opt, i) => {
  const letter = String.fromCharCode(65 + i);
  const trans = o.optionTranslations[i];
  return `<li><strong>${letter}.</strong> ${opt} — ${trans}</li>`;
}).join('\n')}
</ul>
<h2>Jawaban Benar</h2>
<p><strong>${o.answer}</strong> — ${o.answerText}</p>
<h2>Penjelasan</h2>
<p>${o.explanation_id}</p>
</div>`.trim();

  if (!APPLY) {
    console.log(`Q${o.id}: ans=${o.answer} (${o.answerText})`);
    skipped++;
    continue;
  }

  const result = await sql`
    UPDATE nihonez_questions
    SET explanation_id = ${explanationHTML},
        explanation = ${o.explanation_id},
        explanation_status = 'manual_transcript',
        explanation_translated_at = NOW(),
        explanation_translation_version = 'listening-structured-v1',
        explanation_translation_provider = 'manual-reviewed'
    WHERE test_url = ${TEST_URL}
      AND order_index = ${o.id}
      AND section_name = 'Listening'
    RETURNING id
  `;

  if (result.length > 0) {
    console.log(`✅ Q${o.id} updated (id=${result[0].id})`);
    applied++;
  } else {
    console.log(`❌ Q${o.id} NOT FOUND`);
  }
}

if (APPLY) {
  console.log(`\nDone: ${applied} applied, ${skipped} skipped`);
} else {
  console.log(`\nDry run: ${allOverrides.length} questions ready. Run with --apply to commit.`);
}

await sql.end();
