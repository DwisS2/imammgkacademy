import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2012-091', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Untuk membantu pemahaman lewat pendengaran, bicaralah pelan dengan kata yang jelas.</strong></p>
  <p>失語症 adalah gangguan bahasa akibat kerusakan otak. Masalahnya bisa pada memahami, berbicara, membaca, atau menulis, bukan karena telinga tidak mendengar.</p>
  <p>Pilihan 5 benar karena komunikasi dengan orang失語症 perlu memakai kata yang jelas, kalimat pendek, tempo lambat, dan bantuan tulisan atau gambar jika perlu.</p>
  <p>Pilihan 1 salah karena kata yang sudah定型化 seperti salam sering relatif lebih mudah keluar dibanding percakapan bebas.</p>
  <p>Pilihan 2 salah karena構音障害 adalah kesulitan menggerakkan alat bicara sehingga pelafalan tidak jelas. Itu berbeda dari失語症.</p>
  <p>Pilihan 3 salah karena biasanya単語 lebih mudah dipahami daripada文 atau文章 yang panjang.</p>
  <p>Pilihan 4 salah karena ketidakjelasan bahasa akibat聴覚障害 bukan失語症.</p>
  <p>Intinya:失語症 adalah gangguan bahasa karena otak; bantu dengan jelas, pelan, sederhana, dan beri waktu.</p>
</section>`],
  ['2012-092', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memahami konflik antara pengalaman sakit dan kenyataan lalu mendukungnya.</strong></p>
  <p>Pada回復期統合失調症, orang mulai lebih stabil, tetapi masih bisa bingung antara pengalaman sakit seperti幻覚・妄想 dan kenyataan. Dukungan harus bertahap dan tidak memaksa.</p>
  <p>Pilihan 3 benar karena介護職 perlu memahami konflik batin itu, menerima perasaan orangnya, dan membantu kembali ke kehidupan secara perlahan.</p>
  <p>Pilihan 1 salah karena memberi terlalu banyak pengalaman baru justru bisa menjadi stres.</p>
  <p>Pilihan 2 salah karena memaksa segera kembali ke ritme sebelum sakit dapat memperburuk kondisi. Perlu bertahap.</p>
  <p>Pilihan 4 salah karena pengurangan obat harus diputuskan dokter, bukan keluarga dan介護職.</p>
  <p>Pilihan 5 salah karena target harus realistis sesuai kondisi saat ini, bukan langsung disamakan dengan orang seusia.</p>
  <p>Jadi,回復期 perlu dukungan stabil, bertahap, dan menghormati pengalaman subjektif pasien.</p>
</section>`],
  ['2012-093', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Karena遂行機能障害, sulit merencanakan dan menjalankan kegiatan harian atau pekerjaan.</strong></p>
  <p>高次脳機能障害 dapat menyebabkan gangguan perhatian, memori, perilaku sosial, pelaksanaan tindakan, dan kemampuan merencanakan.</p>
  <p>Pilihan 1 benar karena遂行機能障害 adalah kesulitan membuat rencana, mengatur urutan, memulai, dan menyelesaikan tugas.</p>
  <p>Pilihan 2 salah karena半側空間無視 berarti tidak menyadari sisi ruang tertentu, misalnya sisi kiri. Tidak tahu cara memakai sikat gigi lebih dekat ke失行.</p>
  <p>Pilihan 3 salah karena社会的行動障害 berkaitan dengan perilaku, emosi, impuls, atau hubungan sosial, bukan kemampuan baca tulis.</p>
  <p>Pilihan 4 salah karena失行 berarti sulit melakukan gerakan atau tindakan yang sudah dipelajari walaupun kekuatan cukup. Tidak bisa memperhatikan dua hal sekaligus lebih dekat ke注意障害.</p>
  <p>Pilihan 5 salah karena mudah tiba-tiba marah atau bersemangat lebih dekat ke社会的行動障害, bukan注意障害.</p>
  <p>Tips: 遂行機能障害 = sulit merencanakan dan mengeksekusi urutan kegiatan.</p>
</section>`],
  ['2012-094', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Ditandai oleh gangguan fungsi intelektual dan hambatan kehidupan sehari-hari.</strong></p>
  <p>知的障害 adalah kondisi perkembangan dengan fungsi intelektual dan kemampuan adaptif yang terbatas, sehingga ada kesulitan dalam kehidupan sehari-hari.</p>
  <p>Pilihan 2 benar karena知的障害 tidak hanya dilihat dariIQ, tetapi juga dari支障 dalam日常生活 dan kemampuan adaptasi.</p>
  <p>Pilihan 1 salah karena fungsi intelektual yang pernah normal lalu menurun karena kerusakan otak lebih mengarah ke認知症 atau高次脳機能障害, bukan知的障害.</p>
  <p>Pilihan 3 salah karena知的障害 muncul pada masa perkembangan, umumnya sebelum18歳, bukan sekitar10歳 saja.</p>
  <p>Pilihan 4 salah karena重症心身障害 adalah gabungan重度の知的障害 dan重度の肢体不自由, bukan内部障害.</p>
  <p>Pilihan 5 salah karena jumlah orang知的障害 yang tinggal di rumah/地域 lebih banyak daripada入所施設.</p>
  <p>Intinya:知的障害 = fungsi intelektual dan kemampuan adaptif terganggu sejak masa perkembangan.</p>
</section>`],
  ['2012-095', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Gangguan komunikasi.</strong></p>
  <p>広汎性発達障害, yang sekarang banyak dibahas dalam spektrum自閉症, ditandai oleh kesulitan komunikasi, hubungan sosial, serta minat atau perilaku yang terbatas dan berulang.</p>
  <p>Pilihan 4 benar karenaコミュニケーションの障害 adalah salah satu ciri utama.</p>
  <p>Pilihan 1 salah karena ini bukan akibat cara orang tua membesarkan anak.</p>
  <p>Pilihan 2 salah karena ini bukan akibat kurang usaha dari本人.</p>
  <p>Pilihan 3 salah karena gejalanya muncul pada masa perkembangan anak, bukan biasanya setelah dewasa.</p>
  <p>Pilihan 5 salah karena廃用症候群 adalah penurunan fungsi akibat tidak digunakan, misalnya karena tirah baring lama, bukan広汎性発達障害.</p>
  <p>Jadi, jangan menyalahkan keluarga atau本人. Dukungan harus memahami karakteristik perkembangan dan komunikasi.</p>
</section>`],
  ['2012-096', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Meminta地域自立支援協議会 membahas個別支援計画.</strong></p>
  <p>Fさん memiliki知的障害, ADL mandiri, tetapi perlu bantuan家事 dan金銭管理. Ia ingin keluar dari入所施設 dan mencoba地域生活. Dukungan harus dirancang bersama lintas layanan.</p>
  <p>Pilihan 5 benar karena地域自立支援協議会 adalah forum koordinasi daerah untuk membahas dukungan障害者, termasuk perpindahan dari施設 ke地域生活.</p>
  <p>Pilihan 1 salah karena Fさん mengatakan “仕事はできない”. 就労移行支援 bukan kebutuhan utama saat ini.</p>
  <p>Pilihan 2 salah karena行動援護 ditujukan untuk orang dengan kesulitan perilaku berat saat bergerak atau keluar rumah. Soal tidak menunjukkan itu.</p>
  <p>Pilihan 3 salah karena masalah utama bukan手引き歩行 atau latihan berjalan, melainkan dukungan hidup mandiri, uang, rumah tangga, dan jaringan sosial.</p>
  <p>Pilihan 4 salah karena発達障害者支援センター bukan pilihan paling sesuai untuk kasus知的障害 dewasa yang ingin地域移行 dari施設.</p>
  <p>Intinya: keluar dari施設 ke地域生活 perlu rencana individual dan kerja sama banyak pihak, bukan satu latihan saja.</p>
</section>`],
  ['2012-097', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 安全欲求 termasuk欠乏欲求.</strong></p>
  <p>マズローの欲求階層説 membagi kebutuhan manusia berlapis. Urutan dasarnya:生理的欲求,安全欲求,所属・愛情欲求,承認欲求,自己実現欲求.</p>
  <p>Pilihan 5 benar karena安全欲求 termasuk kebutuhan dasar yang muncul karena kekurangan atau ancaman, sehingga disebut欠乏欲求.</p>
  <p>Pilihan 1 salah karena承認欲求 bukan生理的欲求. 生理的欲求 adalah makan, minum, tidur, dan kebutuhan tubuh dasar.</p>
  <p>Pilihan 2 salah karena最下層 adalah生理的欲求, bukan自己実現.</p>
  <p>Pilihan 3 salah karena teori ini umumnya dikenal dengan5段階.</p>
  <p>Pilihan 4 salah karena所属・愛情欲求 berada di tengah, bukan paling atas.</p>
  <p>Tips hafalan: tubuh dulu, aman, hubungan, dihargai, lalu aktualisasi diri.</p>
</section>`],
  ['2012-098', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 退行.</strong></p>
  <p>Gさん sebelumnya tampil rapi, mendapat perhatian, dan berusaha berjalan. Setelah perhatian penghuni berpindah keHさん, Gさん berhenti berjalan dan bahkan失禁. Ini menunjukkan kembali ke perilaku yang lebih tidak mandiri.</p>
  <p>Pilihan 3 benar karena退行 adalah mekanisme pertahanan ketika seseorang kembali ke tahap perilaku yang lebih kekanak-kanakan atau lebih tergantung saat menghadapi stres.</p>
  <p>Pilihan 1逃避 berarti menghindar dari situasi tidak menyenangkan, tetapi gejala utama di soal adalah kemunduran perilaku.</p>
  <p>Pilihan 2同一化 berarti meniru atau menyamakan diri dengan orang lain yang dianggap kuat atau dikagumi.</p>
  <p>Pilihan 4昇華 berarti menyalurkan dorongan atau emosi ke aktivitas yang diterima sosial, misalnya seni atau kerja.</p>
  <p>Pilihan 5抑圧 berarti menekan pengalaman atau perasaan tidak menyenangkan ke alam tidak sadar.</p>
  <p>Intinya: perhatian hilang lalu kemampuan yang sudah dicapai menurun dan menjadi lebih tergantung =退行.</p>
</section>`],
  ['2012-099', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 赤血球.</strong></p>
  <p>Dalam darah, oksigen terutama diangkut oleh赤血球. Di dalam赤血球 terdapatヘモグロビン yang mengikat oksigen.</p>
  <p>Pilihan 3 benar karena赤血球 membawa酸素 dari paru-paru ke seluruh tubuh.</p>
  <p>Pilihan 1血しょう adalah bagian cair darah yang membawa zat gizi, hormon, dan sisa metabolisme, tetapi bukan pembawa utama oksigen.</p>
  <p>Pilihan 2血小板 berperan dalam pembekuan darah.</p>
  <p>Pilihan 4白血球 berperan dalam pertahanan tubuh melawan infeksi.</p>
  <p>Pilihan 5リンパ球 adalah salah satu jenis白血球 yang berperan dalam sistem imun.</p>
  <p>Jadi, oksigen =赤血球 danヘモグロビン.</p>
</section>`],
  ['2012-100', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Gerakan舌 menurun.</strong></p>
  <p>老化 memengaruhi口腔 dan嚥下. Perubahan ini membuat makan lebih lambat, mengunyah lebih sulit, dan risiko誤嚥 meningkat.</p>
  <p>Pilihan 5 benar karena gerakan舌 menurun seiring usia. Lidah penting untuk mengatur makanan di mulut dan mendorongnya ke belakang saat menelan.</p>
  <p>Pilihan 1 salah karena唾液分泌量 biasanya menurun, sehingga mulut kering.</p>
  <p>Pilihan 2 salah karena jumlah atau fungsi味蕾 dapat menurun, sehingga味覚 melemah.</p>
  <p>Pilihan 3 salah karena嚥下反射 cenderung melambat atau menurun, bukan亢進.</p>
  <p>Pilihan 4 salah karena咀嚼力 cenderung menurun akibat gigi, otot, air liur, dan kekuatan rahang berubah.</p>
  <p>Intinya: pada lansia, mulut kering, rasa melemah, lidah dan menelan melemah, sehingga bantuan makan harus lebih hati-hati.</p>
</section>`],
]);

let updated = 0;
for (const question of data) {
  const explanation = explanations.get(question.id);
  if (!explanation) continue;
  question.explanationHtml = explanation;
  updated += 1;
}

if (updated !== explanations.size) {
  throw new Error(`Expected ${explanations.size} updates, got ${updated}`);
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2012 batch 091-100.`);
