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

const TEST_URL = 'https://nihonez.com/jlpt-test/jlpt-practice-workbook-vol-2-published-2018-n2/';
const APPLY = process.argv.includes('--apply');

// ── Problem 1 (idx 1699-1703) ──
const problem1 = [
  {
    id: 1699,
    question_ja: '会社で課長と男の人が話しています。男の人はこの後まず何をしますか。',
    question_id: 'Di kantor, kepala seksi dan pria berbicara. Apa yang akan dilakukan pria pertama-tama setelah ini?',
    options: ['先週の会議の記録を作成する', '調査結果を入力する', '林さんに電話する', 'プレゼンのしりょうを作成する'],
    optionTranslations: ['Membuat catatan rapat minggu lalu', 'Menginput hasil survei', 'Menelepon Ibu Hayashi', 'Membuat bahan presentasi'],
    answer: 'A',
    answerText: '先週の会議の記録を作成する (Membuat catatan rapat minggu lalu)',
    explanation_id: 'Kepala seksi memberitahu bahwa Ibu Hayashi menelepon, anaknya demam jadi hari ini tidak masuk kerja. Kepala seksi meminta pria untuk membuat catatan rapat minggu lalu untuk rapat besok, tenggat siang ini. Pria sedang menginput hasil survei yang harus selesai hari ini. Kepala seksi bilang minta orang lain saja yang menginput. Pria menanyakan apakah perlu menelepon Ibu Hayashi untuk detail, tapi kepala seksi bilang cek folder bersama saja karena ada file setengah jadi. Pria pernah membuat bahan presentasi sebelumnya saat orang lain tidak masuk. Jawaban: A.'
  },
  {
    id: 1700,
    question_ja: '駅の改札口で女の人と駅員が話しています。女の人は今ここでいくら払いますか。',
    question_id: 'Di pintu tiket stasiun, wanita dan petugas stasiun berbicara. Berapa yang dibayar wanita di sini?',
    options: ['2000円', '1000円', '900円', '100円'],
    optionTranslations: ['2000 yen', '1000 yen', '900 yen', '100 yen'],
    answer: 'B',
    answerText: '1000円 (1000 yen)',
    explanation_id: 'Wanita kehilangan tiket bulanan dan naik dari stasiun Yamakawa. Petugas bilang harus membeli tiket lagi. Dari area Yamakawa harganya 1000 yen. Wanita bilang sudah bayar 2000 yen untuk tiket yang hilang. Petugas menjelaskan itu aturannya, harus beli tiket yang sama dua kali. Tapi kalau tiket yang hilang ditemukan, bisa ke stasiun Chiba dengan sertifikat untuk pengembalian 900 yen (dikurangi biaya administrasi 100 yen). Jadi yang dibayar sekarang adalah 1000 yen. Jawaban: B.'
  },
  {
    id: 1701,
    question_ja: '大学で男の学生と女の学生が話しています。男の学生はこの後まず何をしますか。',
    question_id: 'Di universitas, mahasiswa pria dan wanita berbicara. Apa yang akan dilakukan mahasiswa pria pertama-tama?',
    options: ['駐輪場で張り紙を見る', '大学で申請書の準備をする', '市役所に申請書を取りに行く', '市役所で学生証をコピーする'],
    optionTranslations: ['Melihat pengumuman di tempat parkir sepeda', 'Menyiapkan formulir aplikasi di universitas', 'Mengambil formulir aplikasi di kantor pemerintah', 'Menyalin kartu mahasiswa di kantor pemerintah'],
    answer: 'B',
    answerText: '大学で申請書の準備をする (Menyiapkan formulir aplikasi di universitas)',
    explanation_id: 'Mahasiswa pria ingin menyewa tempat parkir sepeda di depan stasiun. Tenggat hari ini jam 4:30 sore. Dia ada kelas sampai jam 4:30. Mahasiswa wanita bilang formulir aplikasi bisa diunduh dari website kantor pemerintah kota. Dia sarankan untuk mencetak dan mengisi formulir sekarang karena kantor pemerintah buka sampai jam 5. Jadi mahasiswa pria akan menyiapkan formulir di universitas terlebih dahulu. Jawaban: B.'
  },
  {
    id: 1702,
    question_ja: '女の人と男の人が話しています。女の人はこの後まず何をしますか。',
    question_id: 'Wanita dan pria berbicara. Apa yang akan dilakukan wanita pertama-tama?',
    options: ['インターネットで店を探す', '木村さんに道具を借りる', 'アウトドア用品の店で道具を買う', '初心者向けの講座に参加する'],
    optionTranslations: ['Mencari toko di internet', 'Meminjam peralatan dari Pak Kimura', 'Membeli peralatan di toko outdoor', 'Mengikuti kursus untuk pemula'],
    answer: 'D',
    answerText: '初心者向けの講座に參加する (Mengikuti kursus untuk pemula)',
    explanation_id: 'Wanita ingin pergi berkemah dengan keluarga saat liburan musim panas. Karena pemula, dia minta saran Pak Kimura yang sering berkemah. Dia sudah cek internet tapi informasinya terlalu banyak. Pak Kimura menawarkan meminjamkan peralatannya, tapi itu untuk satu orang. Lalu dia menyarankan kursus yang diadakan toko outdoor, khusus untuk pemula, diajarkan oleh veteran berkemah. Wanita takut dipaksa beli, tapi Pak Kimura bilang tidak dipaksa. Wanita memutuskan ikut kursus itu. Jawaban: D.'
  },
  {
    id: 1703,
    question_ja: '会社で男の人と女の人が話しています。女の人はこれから何をしなければなりませんか。',
    question_id: 'Di kantor, pria dan wanita berbicara. Apa yang harus dilakukan wanita setelah ini?',
    options: ['工場の管理状況を調べる', '契約の農家に状況を聞く', '運送会社に状況を聞く', '倉庫の保存状況を調べる'],
    optionTranslations: ['Menyelidiki kondisi pengelolaan pabrik', 'Menanyakan situasi ke petani kontrak', 'Menanyakan situasi ke perusahaan pengiriman', 'Menyelidiki kondisi penyimpanan gudang'],
    answer: 'C',
    answerText: '運送会社に状況を聞く (Menanyakan situasi ke perusahaan pengiriman)',
    explanation_id: 'Kepala seksi meminta wanita menyelidiki masalah kualitas daun teh. Sebagian produk memiliki kondisi lebih buruk dari biasanya dan aromanya berbeda. Departemen kualitas sedang menyelidiki kemungkinan penyebab. Pria bertanya apakah mulai dari pabrik, tapi wanita bilang kondisi pabrik (suhu, kelembaban) sudah dicek dan normal. Yang perlu diperiksa selanjutnya adalah kondisi pengiriman dan penyimpanan. Karena yang disebutkan adalah 遛送 (pengiriman), jawabannya adalah bertanya ke perusahaan pengiriman. Jawaban: C.'
  }
];

// ── Problem 2 (idx 1704-1709) ──
const problem2 = [
  {
    id: 1704,
    question_ja: '男の学生と女の学生が話しています。男の学生のうちに警察官が来た目的は何ですか。',
    question_id: 'Mahasiswa pria dan wanita berbicara. Apa tujuan polisi datang ke rumah mahasiswa pria?',
    options: ['近所で起きた事件について調べるため', '災害時の避難場所を知らせるため', 'どこにだれが住んでいるのか知るため', '担当地域の住民にあいさつするため'],
    optionTranslations: ['Untuk menyelidiki kejadian di lingkungan', 'Untuk memberitahu tempat evakuasi saat bencana', 'Untuk mengetahui siapa tinggal di mana', 'Untuk menyapa penduduk wilayah tanggung jawab'],
    answer: 'C',
    answerText: 'どこにだれが住んでいるのか知るため (Untuk mengetahui siapa tinggal di mana)',
    explanation_id: 'Mahasiswa pria menceritakan polisi tiba-tiba datang ke rumahnya. Polisi menanyakan apakah tinggal sendiri dan apakah ada keluarga yang tinggal bersama. Mahasiswa pria merasa dicurigai, tapi ternyata polisi menjelaskan bahwa mereka secara rutin mengecek siapa yang tinggal di mana untuk memastikan keselamatan penduduk saat bencana. Polisi juga menyebutkan bahwa kadang petugas keamanan wilayah datang menyapa saat ada pergantian. Jawaban: C.'
  },
  {
    id: 1705,
    question_ja: '研究会で学生と先生が話しています。先生はこの学生の研究発表について何が問題だったと言っていますか。',
    question_id: 'Di seminar penelitian, mahasiswa dan dosen berbicara. Masalah apa yang disebutkan dosen tentang presentasi penelitian mahasiswa ini?',
    options: ['緊張して落ち着がなかったこと', '話の進め方が適当でなかったこと', '声が小さくて聞き取りにくかったこと', '質問への対応がよくなかったこと'],
    optionTranslations: ['Gugup dan tidak tenang', 'Cara menyampaikan tidak tepat', 'Suara kecil dan sulit didengar', 'Tanggapan terhadap pertanyaan buruk'],
    answer: 'B',
    answerText: '話の進め方が適当でなかったこと (Cara menyampaikan cerita tidak tepat)',
    explanation_id: 'Dosen mengatakan mahasiswa pertama kali sudah luar biasa, suara keras dan tanggapan pertanyaan baik. Tapi masalahnya adalah cara penyampaian: seharusnya dimulai dari gambaran umum dulu, lalu metode penelitian, hasil, dan detail. Mahasiswa langsung menyampaikan detail kecil, sehingga pendengar yang pertama kali mendengar topik tersebut kesulitan mengikuti. Dosen menyarankan mulai dari gambaran besar, baru masuk ke detail. Jawaban: B.'
  },
  {
    id: 1706,
    question_ja: '男の人と女の人が話しています。女の人はどうしてカフェの開店を延期することにしましたか。',
    question_id: 'Pria dan wanita berbicara. Mengapa wanita menunda pembukaan kafe?',
    options: ['スタッフの数がそろっていないから', '店の工事間に合わないから', 'メニューが決まっていないから', '注文した食器が届いていないから'],
    optionTranslations: ['Karena jumlah staf belum lengkap', 'Karena renovasi toko belum selesai', 'Karena menu belum ditentukan', 'Karena pesanan peralatan makan belum tiba'],
    answer: 'A',
    answerText: 'スタッフの数がそろっていないから (Karena jumlah staf belum lengkap)',
    explanation_id: 'Wanita (Maeda) akan membuka kafe minggu depan, tapi kekurangan staf. Dia butuh orang yang bisa kerja sore sampai malam. Meskipun renovasi toko sudah selesai dan menu sudah siap (bahkan peralatan makan dari luar negeri), tanpa staf yang cukup tidak bisa buka. Dia memutuskan menunda 1 bulan. Lebih baik menunda dan mempersiapkan dengan baik daripada buru-buru dan mendapat reputasi layanan buruk. Jawaban: A.'
  },
  {
    id: 1707,
    question_ja: '大学で休み時間に男の学生と女の学生が話しています。女の学生はどうしてぼんやりしていましたか。',
    question_id: 'Di universitas saat istirahat, mahasiswa pria dan wanita berbicara. Mengapa mahasiswa wanita melamun?',
    options: ['考えごとをするため', '頭の中を整理するため', '脳を休めるため', '体をリラックスさせるため'],
    optionTranslations: ['Untuk memikirkan sesuatu', 'Untuk mengatur pikiran', 'Untuk mengistirahatkan otak', 'Untuk merilekskan tubuh'],
    answer: 'B',
    answerText: '頭の中を整理するため (Untuk mengatur isi pikiran)',
    explanation_id: 'Mahasiswa wanita melamun karena kemarin melihat di TV bahwa melamun selama 5 menit dengan mata tertutup dan tidak memikirkan apa pun bisa membantu mengatur informasi di kepala dan mempermudah mengingat. Eksperimen menunjukkan otak tetap aktif bekerja saat melamun, bukan istirahat. Dia sudah mencoba karena pengetahuan dari kuliah sebelumnya berantakan. Jawaban: B.'
  },
  {
    id: 1708,
    question_ja: 'テレビでアナウンサーと大学の教授が話しています。教授が大学の研究で心配しているのはどんなことですか。',
    question_id: 'Di TV, pembawa acara dan profesor universitas berbicara. Apa yang dikhawatirkan profesor tentang penelitian universitas?',
    options: ['すぐに社会に役立つ研究が少ないこと', '産業界の協力が得られなくなること', '実用化までに時間がかかりすぎること', '基礎研究が軽視されなくなること'],
    optionTranslations: ['Sedikit penelitian yang langsung berguna bagi masyarakat', 'Kerjasama dengan industri hilang', 'Terlalu lama sampai praktis', 'Penelitian dasar diabaikan'],
    answer: 'D',
    answerText: '基礎研究が軽視されなくなること (Penelitian dasar akan diabaikan)',
    explanation_id: 'Profesor Aoki sudah 40 tahun di universitas. Dia khawatir tekanan dari masyarakat dan industri yang menginginkan penelitian langsung berguna dan cepat dipraktikkan akan membuat penelitian dasar terabaikan. Menurutnya, misi universitas adalah penelitian dasar — seperti akar pohon. Tanpa akar yang kuat, tidak ada perkembangan ilmu terapan. Jika akar mati, tidak bisa dikembalikan. Jawaban: D.'
  },
  {
    id: 1709,
    question_ja: '照明器具の店で店員が新しい商品について話しています。この商品にはどんな機能がありますか。',
    question_id: 'Di toko alat penerangan, pegawai berbicara tentang produk baru. Fitur apa yang dimiliki produk ini?',
    options: ['電気をつけておく時間の設定できる', '動くものに反応して電気がつく', '電気の明るさを細かく調整できる', '外の明るさに応じて電気の明るさが変わる'],
    optionTranslations: ['Bisa mengatur waktu lampu menyala', 'Lampu menyala saat ada gerakan', 'Bisa mengatur kecerahan lampu secara detail', 'Kecerahan lampu berubah sesuai cahaya luar'],
    answer: 'A',
    answerText: '電気をつけておく時間の設定できる (Bisa mengatur waktu lampu menyala)',
    explanation_id: 'Produk ini adalah lampu keamanan dalam ruangan. Fitur utamanya: bisa mengatur timer sehingga lampu dalam ruangan menyala dan mati pada waktu yang sama seperti biasa. Jadi saat bepergian, dari luar rumah terlihat seperti ada orang di rumah. Lampu keamanan sebelumnya hanya untuk luar ruangan (sensor gerak), tapi ini untuk dalam ruangan. Fitur lain (pengatur kecerahan, menyesuaikan cahaya luar) sudah ada di produk lain, yang istimewa dari produk ini adalah fitur timer keamanan. Jawaban: A.'
  }
];

// ── Problem 3 / General Comprehension (idx 1710-1711, picture-based) ──
const problem3 = [
  {
    id: 1710,
    question_ja: '環境問題を学ぶ学生3人が授業でのグループ発表について話しています。発表の時間を短くするためにどう変更することにしましたか。',
    question_id: 'Tiga mahasiswa yang mempelajari masalah lingkungan berbicara tentang presentasi kelompok. Perubahan apa yang diputuskan untuk mempersingkat waktu presentasi?',
    options: ['1', '2', '3', '4'],
    optionTranslations: [
      'Mempersingkat penjelasan bagian pertama (前半の説明を短くする)',
      'Berbicara lebih cepat di bagian pertama (前半を早めに話す)',
      'Menghentikan kuis (クイズを止める)',
      'Mengurangi foto di bagian kedua (後半の写真を減らす)'
    ],
    answer: 'C',
    answerText: '3 — Menghentikan kuis (クイズを止める)',
    explanation_id: 'Tiga mahasiswa mempresentasikan kegiatan perlindungan pohon sakura. Waktu 10 menit tidak cukup. Mereka membahas cara mempersingkat: mengurangi foto di bagian kedua, mempersingkat penjelasan di bagian pertama (ada pengulangan), berbicara lebih cepat, atau menghapus kuis. Kuis awalnya dianggap bagus untuk menarik perhatian pendengar. Akhirnya diputuskan untuk menghapus kuis untuk menghemat waktu. Jawaban: C (pilihan 3).'
  },
  {
    id: 1711,
    question_ja: '町の市民講座で交通安全について夫婦が話しています。女の人はどこを見に行きますか。',
    question_id: 'Di kuliah warga tentang keselamatan lalu lintas, suami istri berbicara. Ke mana wanita akan pergi melihat?',
    options: ['1', '2', '3', '4'],
    optionTranslations: [
      '上田通 — Jalan dekat sekolah dasar, trotoar sempit, keselamatan anak (上田通)',
      '大川通 — Jalan dekat taman olahraga, mobil parkir di jalan (大川通)',
      '北中通 — Jalan depan stasiun, sepeda parkir di trotoar (北中通)',
      '山下通 — Jalan perbelanjaan, lalu lintas sepeda tinggi (山下通)'
    ],
    answer: 'A',
    answerText: '1 — 上田通 (Jalan Ueda, dekat sekolah dasar)',
    explanation_id: 'Di kuliah warga tentang keselamatan lalu lintas, 4 jalan bermasalah: ①北中通 (sepeda parkir di trotoar depan stasiun), ②大川通 (mobil parkir di jalan dekat taman), ③上田通 (trotoar sempit dekat sekolah dasar, keselamatan anak), ④山下通 (lalu lintas sepeda tinggi di area perbelanjaan). Wanita memilih 上田通 karena sebagai orang tua, keselamatan anak yang setiap hari lewat jalan itu lebih penting. Jawaban: A (pilihan 1 = 上田通).'
  }
];

// ── Problem 4 / Longer Passage (idx 1712-1713) ──
const problem4 = [
  {
    id: 1712,
    question_ja: '町の市民講座で交通安全について夫婦が話しています。女の人はどこを見に行きますか。',
    question_id: 'Di kuliah warga tentang keselamatan lalu lintas, suami istri berbicara. Ke mana wanita akan pergi melihat?',
    options: ['北中通', '大川通', '上田通', '山下通'],
    optionTranslations: [
      'Kitanakadori — Sepeda parkir di trotoar depan stasiun',
      'Okawadori — Mobil parkir di jalan dekat taman olahraga',
      'Uedadori — Trotoar sempit dekat sekolah dasar',
      'Yamashitadori — Lalu lintas sepeda tinggi di area perbelanjaan'
    ],
    answer: 'C',
    answerText: '上田通 (Jalan Ueda)',
    explanation_id: 'Di kuliah warga, 4 jalan bermasalah dibahas: ①北中通 — sepeda banyak diparkir di trotoar depan stasiun, ②大川通 — mobil parkir di jalan dekat taman olahraga saat weekend, ③上田通 — trotoar sempit dekat sekolah dasar, keselamatan anak dipertanyakan, ④山下通 — lalu lintas sepeda tinggi di area perbelanjaan. Wanita memilih 上田通 karena sebagai orang tua, keselamatan anak yang setiap hari lewat jalan itu lebih penting. Jawaban: C.'
  },
  {
    id: 1713,
    question_ja: '同じ会話で、男の人はどこを見に行きますか。',
    question_id: 'Di percakapan yang sama, ke mana pria akan pergi melihat?',
    options: ['北中通', '大川通', '上田通', '山下通'],
    optionTranslations: [
      'Kitanakadori — Sepeda parkir di trotoar depan stasiun',
      'Okawadori — Mobil parkir di jalan dekat taman olahraga',
      'Uedadori — Trotoar sempit dekat sekolah dasar',
      'Yamashitadori — Lalu lintas sepeda tinggi di area perbelanjaan'
    ],
    answer: 'A',
    answerText: '北中通 (Jalan Kitanakadori)',
    explanation_id: 'Melanjutkan percakapan yang sama. Pria memilih 北中通 karena dia juga memperhatikan masalah sepeda. Saat terburu-buru ke kantor, sepeda yang diparkir di trotoar mengganggu. Di pagi hari saat ramai, sepeda di trotoar menghalangi jalan kaki. Pria pergi ke 北中通 sementara wanita ke 上田通, mereka berpisah. Jawaban: A.'
  }
];

// ── Combine all ──
const allQuestions = [...problem1, ...problem2, ...problem3, ...problem4];

// ── Generate HTML ──
function generateExplanation(q) {
  const letters = ['A', 'B', 'C', 'D'];
  let html = '<div class="listening-structured">\n';
  html += '<h2>Soal</h2>\n';
  html += `<p>${q.question_id}</p>\n`;
  html += '<h2>Pilihan Jawaban</h2>\n';
  html += '<ul>\n';
  for (let i = 0; i < q.options.length; i++) {
    html += `<li><strong>${letters[i]}.</strong> ${q.options[i]} — ${q.optionTranslations[i]}</li>\n`;
  }
  html += '</ul>\n';
  html += '<h2>Jawaban Benar</h2>\n';
  html += `<p><strong>${q.answer}</strong> — ${q.answerText}</p>\n`;
  html += '<h2>Penjelasan</h2>\n';
  html += `<p>${q.explanation_id}</p>\n`;
  html += '</div>';
  return html;
}

// ── Apply ──
console.log(`Mode: ${APPLY ? 'APPLY' : 'DRY RUN'}`);
console.log(`Total questions: ${allQuestions.length}\n`);

let success = 0;
let failed = 0;

for (const q of allQuestions) {
  const explanationHtml = generateExplanation(q);
  
  if (APPLY) {
    try {
      const result = await sql`
        UPDATE nihonez_questions
        SET 
          explanation_id = ${explanationHtml},
          explanation_status = 'manual_transcript',
          explanation_translated_at = NOW(),
          explanation_translation_version = 'listening-structured-v1',
          explanation_translation_provider = 'manual-reviewed'
        WHERE test_url = ${TEST_URL}
          AND order_index = ${q.id}
      `;
      console.log(`✅ Q${q.id}: ${q.answerText}`);
      success++;
    } catch (e) {
      console.log(`❌ Q${q.id}: ${e.message}`);
      failed++;
    }
  } else {
    console.log(`Q${q.id}: ans=${q.answer} — ${q.answerText}`);
    success++;
  }
}

console.log(`\n${APPLY ? 'Applied' : 'Would apply'}: ${success}/${allQuestions.length} ${failed ? `(${failed} failed)` : ''}`);
await sql.end();
