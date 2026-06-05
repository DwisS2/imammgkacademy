import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2010-031': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. ケアマネジメントは、利用者の生活ニーズと適切な社会資源を結ぶことをいう。</strong></p>
  <p>Soal ini membahas teknik bantuan terkait dalam <strong>社会福祉援助技術</strong>.</p>
  <p><strong>Pilihan 2 benar</strong> karena <strong>ケアマネジメント</strong> adalah proses menghubungkan kebutuhan hidup pengguna dengan sumber daya sosial yang sesuai, seperti layanan介護, layanan medis, keluarga, komunitas, dan fasilitas.</p>
  <p>Pilihan 1 salah karenaネットワーク tidak mengecualikan bidang kesehatan dan medis. Justru jaringan sering melibatkan福祉, 保健, 医療, dan komunitas.</p>
  <p>Pilihan 3 salah karena menerima saran dari ahli bidang lain adalah <strong>コンサルテーション</strong>, bukanスーパービジョン.</p>
  <p>Pilihan 4 salah karenaカウンセリング sangat membutuhkan komunikasi nonverbal seperti ekspresi wajah, sikap tubuh, jeda, dan nada suara.</p>
  <p>Pilihan 5 salah karena arahan atau bantuan dari atasan dalam pekerjaan adalah <strong>スーパービジョン</strong>, bukanコンサルテーション.</p>
  <p>Jadi, care management berarti menghubungkan kebutuhan pengguna dengan sumber daya sosial yang tepat.</p>
</section>`,

  '2010-032': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 活動の目的は、作品を作り上げることだけではなく、どのようなプロセスで作っていくかにある。</strong></p>
  <p>Soal ini menanyakan hal yang perlu diperhatikan saat menyiapkan dan memulai kegiatan klub kerajinan.</p>
  <p>Dalam groupwork, tujuan kegiatan bukan hanya hasil akhir. Proses anggota bekerja sama, saling menghargai, merasa berperan, dan menikmati kegiatan juga sangat penting.</p>
  <p><strong>Pilihan 5 benar</strong> karena klub手芸 tidak boleh hanya mengejar karya untuk pameran. Cara kelompok membuat karya bersama juga menjadi bagian dari tujuan bantuan.</p>
  <p>Pilihan 1 kurang tepat karena rencana kelompok sebaiknya tidak dibuat sepihak oleh K介護福祉士. Anggota perlu dilibatkan.</p>
  <p>Pilihan 2 salah karena “波長あわせ” berarti pekerja bantuan menyesuaikan diri dengan kebutuhan, minat, dan kondisi anggota, bukan sekadar memberi tahu penanggung jawab fasilitas tentang aktivitas.</p>
  <p>Pilihan 3 salah karena membatasi hanya anggota biasa dapat menutup kesempatan bagi pengguna lain yang berminat.</p>
  <p>Pilihan 4 salah karena walaupun kegiatan pernah dilakukan tahun lalu, kegiatan tetap perlu persetujuan dan koordinasi fasilitas.</p>
  <p>Jadi, sejak awal perlu melihat proses kelompok, bukan hanya menyelesaikan karya.</p>
</section>`,

  '2010-033': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 各メンバーの感情を共感的に受け止める。</strong></p>
  <p>Dalam kasus klub手芸, muncul keluhan terhadap Lさん yang lambat dan kemudian terhadap Mさん yang memimpin secara memaksa. K介護福祉士 tidak boleh membiarkan konflik menumpuk.</p>
  <p><strong>Pilihan 1 benar</strong> karena langkah penting adalah menerima perasaan masing-masing anggota secara empatik. Dengan memahami rasa kesal, tertekan, atau khawatir anggota,介護福祉士 bisa membantu kelompok berbicara lebih sehat.</p>
  <p>Pilihan 2 salah karena memanggil Lさん dan menyampaikan keluhan orang lain secara langsung dapat menyudutkan Lさん dan memperburuk konflik.</p>
  <p>Pilihan 3 salah karena meskipun waktu pameran dekat, perilaku Mさん yang menekan anggota tidak boleh hanya dibiarkan.</p>
  <p>Pilihan 4 salah karena tidak adanya pemimpin selain Mさん bukan alasan langsung menghentikan klub. Perlu membantu pembagian peran dan komunikasi.</p>
  <p>Pilihan 5 salah karena justru saat kegiatan berjalan dan konflik muncul,介入 perlu dilakukan dengan tepat.</p>
  <p>Jadi,介入 pertama adalah menerima perasaan anggota dan memahami dinamika kelompok.</p>
</section>`,

  '2010-034': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 今後の活動について、メンバーが話し合える場を用意する。</strong></p>
  <p>Klub手芸 berhenti setelah karya selesai karena konflik dalam kelompok tidak diselesaikan. Saat kegiatan berhenti, yang perlu dilakukan adalah evaluasi dan memberi ruang bagi anggota untuk membicarakan kegiatan ke depan.</p>
  <p><strong>Pilihan 3 benar</strong> karena menyediakan tempat anggota berdiskusi membantu mereka menyampaikan pengalaman, harapan, dan masalah yang terjadi.</p>
  <p>Pilihan 1 salah karena justru saat kegiatan berhenti, evaluasi sangat diperlukan untuk memahami penyebab dan memperbaiki kegiatan berikutnya.</p>
  <p>Pilihan 2 kurang tepat karena hanya menghormati pendapat Mさん dapat mengulang masalah dominasi Mさん. Semua anggota perlu didengar.</p>
  <p>Pilihan 4 salah karena tidak boleh langsung membubarkan kelompok tanpa evaluasi dan tanpa mendengar anggota.</p>
  <p>Pilihan 5 kurang tepat karena K介護福祉士 sebagai pendamping kegiatan tetap bertanggung jawab mengevaluasi dan membantu proses, bukan langsung menyerahkan semuanya kepada生活相談員.</p>
  <p>Jadi, langkah tepat adalah menyiapkan forum diskusi anggota tentang kegiatan selanjutnya.</p>
</section>`,

  '2010-035': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. レクリエーション活動のニーズは、本人の生活歴や現在の生活状況から把握する。</strong></p>
  <p>Soal ini menanyakan bantuan rekreasi berdasarkan cara pikir <strong>ICF</strong>.</p>
  <p>ICF melihat orang secara menyeluruh: fungsi tubuh, aktivitas, partisipasi, lingkungan, dan latar belakang pribadi. Karena itu, kebutuhan rekreasi harus dipahami dari riwayat hidup dan kondisi hidup sekarang.</p>
  <p><strong>Pilihan 5 benar</strong> karena aktivitas rekreasi yang bermakna harus sesuai dengan kehidupan, pengalaman, minat, dan keadaan pengguna.</p>
  <p>Pilihan 1 salah karena tidak cukup hanya menekankan aktivitas yang sedang berjalan. Bisa saja aktivitas itu tidak cocok lagi dengan kebutuhan pengguna.</p>
  <p>Pilihan 2 kurang tepat karena “partisipasi” tidak otomatis tercapai hanya dengan mendorong ikut acara地域. Makna partisipasi harus dilihat dari orangnya.</p>
  <p>Pilihan 3 salah karena menata環境因子 memang penting, tetapi tidak cukup. Faktor pribadi, minat, fungsi, dan aktivitas juga harus dipertimbangkan.</p>
  <p>Pilihan 4 salah karena tujuan rekreasi bukan hanya meningkatkan kemampuan fisik. QOL, rasa senang, hubungan sosial, peran, dan makna hidup juga penting.</p>
  <p>Jadi, kebutuhan rekreasi harus digali dari riwayat hidup dan kehidupan pengguna saat ini.</p>
</section>`,

  '2010-036': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 計画策定では、援助者の方針を優先させる。</strong></p>
  <p>Soal ini menanyakan pernyataan yang <strong>tidak tepat</strong> tentang proses bantuan kegiatan rekreasi.</p>
  <p>Proses bantuan rekreasi biasanya meliputi asesmen awal, perencanaan, pelaksanaan, dan evaluasi.</p>
  <p><strong>Pilihan 4 tidak tepat</strong> karena dalam perencanaan, yang harus diutamakan adalah kebutuhan, keinginan, kemampuan, dan kondisi pengguna, bukan kebijakan援助者 secara sepihak.</p>
  <p>Pilihan 1 tepat karena proses bantuan terdiri dari事前評価, 計画策定, 実施, dan評価.</p>
  <p>Pilihan 2 tepat karena事前評価 menggali kebutuhan terhadap kehidupan sehari-hari secara luas.</p>
  <p>Pilihan 3 tepat karena asesmen mencakup生活 dasar, kehidupan sosial, dan waktu luang.</p>
  <p>Pilihan 5 tepat karena saat pelaksanaan,援助者 dapat terlibat langsung atau tidak langsung sesuai rencana.</p>
  <p>Jadi, yang salah adalah mengutamakan kebijakan pemberi bantuan daripada pengguna.</p>
</section>`,

  '2010-037': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 利用者のQOL</strong></p>
  <p>Soal ini menanyakan hal paling penting dalam evaluasi menyeluruh bantuan kegiatan rekreasi.</p>
  <p><strong>Pilihan 4 benar</strong> karena tujuan utama rekreasi dalam介護 adalah meningkatkan atau menjaga <strong>QOL</strong>, yaitu kualitas hidup pengguna. Apakah pengguna merasa bermakna, senang, terhubung, dan hidupnya lebih baik adalah poin utama.</p>
  <p>Pilihan 1 salah karena kepuasan援助者 bukan pusat evaluasi. Yang utama adalah pengguna.</p>
  <p>Pilihan 2 kurang tepat karena efisiensi waktu dan biaya penting, tetapi bukan nilai paling utama.</p>
  <p>Pilihan 3 bisa menjadi referensi, tetapi kepuasan keluarga bukan ukuran terpenting dibanding QOL pengguna.</p>
  <p>Pilihan 5, ADL, penting tetapi terlalu sempit. Rekreasi tidak hanya dinilai dari kemampuan aktivitas dasar, melainkan kualitas hidup secara luas.</p>
  <p>Jadi, evaluasi rekreasi paling menekankan QOL pengguna.</p>
</section>`,

  '2010-038': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 認知症</strong></p>
  <p>Nさん mengalami penurunan fungsi secara bertahap: menjadi sering melamun, tidak mampu mengurus api dan diri sendiri, makin tidak mengenali nama anaknya, ingin pulang, dan berjalan sambil bergumam pada malam hari.</p>
  <p><strong>Pilihan 2 benar</strong> karena gejala tersebut paling sesuai dengan <strong>認知症</strong>, yaitu penurunan fungsi kognitif yang memengaruhi kehidupan sehari-hari.</p>
  <p>Pilihan 1, infeksi, biasanya lebih akut dengan demam atau perubahan kondisi mendadak. Kasus ini menunjukkan perubahan bertahap.</p>
  <p>Pilihan 3, diabetes, tidak dijelaskan dengan gejala khas seperti haus berlebihan, sering BAK, atau gula darah.</p>
  <p>Pilihan 4, Parkinson, tidak sesuai karena tidak ada tremor, kaku, langkah kecil, atauすくみ足 sebagai gejala utama.</p>
  <p>Pilihan 5, tukak lambung, tidak menjelaskan penurunan ingatan dan perilaku malam.</p>
  <p>Jadi, kondisi yang paling mungkin dari informasi kasus adalah認知症.</p>
</section>`,

  '2010-039': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 庭に出て季節の野菜に触れるように勧める。</strong></p>
  <p>Dalam riwayat hidup Nさん, kesenangannya dulu adalah menanam sedikit sayur di balkon dan menyenandungkan lagu populer. Ia juga sekarang全盲, jadi aktivitas perlu memanfaatkan sentuhan, suara, aroma, dan pengalaman yang akrab.</p>
  <p><strong>Pilihan 1 benar</strong> karena menyentuh sayuran musiman di taman berhubungan langsung dengan pengalaman hidup dan minat Nさん. Aktivitas ini juga bisa dilakukan dengan indera peraba dan penciuman.</p>
  <p>Pilihan 2 kurang tepat karena puzzle jigsaw sangat mengandalkan penglihatan, sehingga sulit untuk Nさん yang全盲.</p>
  <p>Pilihan 3 kurang tepat karena perakitan komponen mengingatkan pekerjaan masa lalu, tetapi belum tentu aman atau menyenangkan, dan bisa sulit karena kebutaan serta認知症.</p>
  <p>Pilihan 4 kurang tepat karena Nさん dulu menyukai歌謡曲, bukan disebut menyukai musik klasik. Bantuan harus sesuai riwayat hidup.</p>
  <p>Pilihan 5 kurang tepat karena mengajak bertemu tunangan anak bisa menjadi beban emosional dan tidak langsung berkaitan dengan rekreasi yang aman dan bermakna.</p>
  <p>Jadi, aktivitas yang paling sesuai adalah menyentuh sayuran musiman di taman.</p>
</section>`,

  '2010-040': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 「車いすに乗ってみませんか」</strong></p>
  <p>Soal ini menanyakan ajakan yang <strong>tidak tepat</strong> untuk meningkatkan motivasi hidup Nさん.</p>
  <p>Nさん ingin pulang, memiliki riwayat senang menanam sayur dan menyanyi, serta masih berjalan berpegangan walaupun perlu pengawasan. Ajakan perlu mengarah pada minat, hubungan, dan aktivitas bermakna.</p>
  <p><strong>Pilihan 5 tidak tepat</strong> karena “mau naik kursi roda?” tidak langsung berhubungan dengan minat atau motivasi hidup Nさん. Ini juga bisa terasa seperti menurunkan kemampuan berjalan yang masih ada.</p>
  <p>Pilihan 1 tepat karena belanja dapat memberi pengalaman keluar, memilih barang, dan suasana kehidupan sehari-hari.</p>
  <p>Pilihan 2 tepat karena mengundang anak ke acara ulang tahun dapat menguatkan hubungan keluarga yang dirindukan Nさん.</p>
  <p>Pilihan 3 tepat karena Nさん dulu suka menyenandungkan歌謡曲, sehingga karaoke sesuai riwayat hidupnya.</p>
  <p>Pilihan 4 tepat karena jalan-jalan dapat memberi stimulasi, perubahan suasana, dan aktivitas fisik sesuai keamanan.</p>
  <p>Jadi, ajakan yang paling tidak sesuai untuk meningkatkan motivasi hidup adalah sekadar mengajak naik kursi roda.</p>
</section>`
};

let updated = 0;
for (const question of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations in ${file}`);
