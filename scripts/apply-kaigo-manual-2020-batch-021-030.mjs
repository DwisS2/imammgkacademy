import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2020-021': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Ruang tempat tinggal/kamar.</strong></p>
  <p>Soal ini menanyakan lokasi yang paling sering menjadi tempat terjadinya kecelakaan di dalam rumah pada lansia usia 65 tahun ke atas, berdasarkan <strong>Buku Putih Masyarakat Lansia 2018</strong>.</p>
  <p>Urutan terbanyaknya adalah: <strong>ruang tempat tinggal/kamar 45,0%</strong>, tangga 18,7%, dapur/ruang makan 17,0%, pintu masuk 5,2%, dan tempat cuci muka 2,9%.</p>
  <p>Jadi, lokasi yang paling banyak adalah <strong>居室</strong>, yaitu ruang tempat tinggal atau kamar.</p>
  <p><strong>Opsi 1 salah.</strong> Tangga memang termasuk tempat yang sering menyebabkan jatuh, tetapi bukan yang paling banyak dalam data ini.</p>
  <p><strong>Opsi 2 salah.</strong> Dapur dan ruang makan juga cukup sering, tetapi angkanya masih di bawah ruang tempat tinggal/kamar.</p>
  <p><strong>Opsi 3 salah.</strong> Kamar mandi berisiko menyebabkan kecelakaan, tetapi bukan lokasi dengan persentase tertinggi menurut data tersebut.</p>
  <p><strong>Opsi 4 salah.</strong> Toilet bukan lokasi kecelakaan terbanyak dalam data ini.</p>
  <p><strong>Opsi 5 benar.</strong> Ruang tempat tinggal/kamar adalah tempat yang paling sering menjadi lokasi kecelakaan di dalam rumah pada lansia.</p>
  <p><strong>Intinya:</strong> untuk lansia, kecelakaan rumah tangga tidak hanya terjadi di tangga atau kamar mandi. Tempat yang paling sering justru ruang tempat tinggal/kamar, karena lansia banyak menghabiskan waktu di sana.</p>
</section>`,

  '2020-022': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mendukung agar hubungan dengan orang dan toko yang sudah dikenal tetap berlanjut.</strong></p>
  <p>Soal ini membahas perawatan di <strong>認知症対応型共同生活介護</strong>, yaitu group home untuk lansia dengan demensia.</p>
  <p>Dalam group home, dukungan yang baik adalah membantu penghuni menjalani kehidupan sehari-hari senormal mungkin, termasuk menjaga hubungan dengan orang, tempat, dan kebiasaan yang sudah akrab bagi mereka.</p>
  <p>Karena itu, menjaga hubungan dengan orang dan toko yang sudah dikenal adalah bentuk dukungan yang menghargai kehidupan dan identitas orang tersebut.</p>
  <p><strong>Opsi 1 salah.</strong> Memaksa penghuni mengingat berita terbaru bukan dukungan yang tepat. Pada demensia, kemampuan mengingat informasi baru bisa menurun, sehingga pendekatan seperti ini dapat membuat orang merasa tertekan.</p>
  <p><strong>Opsi 2 salah.</strong> Rutinitas memang membantu, tetapi semua penghuni tidak harus melakukan hal yang sama pada waktu yang sama. Dukungan tetap perlu menyesuaikan kebiasaan dan kondisi masing-masing orang.</p>
  <p><strong>Opsi 3 salah.</strong> Masa lalu penting, tetapi bukan berarti aktivitas saat ini harus diabaikan. Perawatan demensia perlu menghargai masa lalu sekaligus mendukung kehidupan sekarang.</p>
  <p><strong>Opsi 4 benar.</strong> Melanjutkan hubungan dengan orang dan toko yang familiar dapat memberi rasa aman, mempertahankan peran sosial, dan mendukung kehidupan yang lebih bermakna.</p>
  <p><strong>Opsi 5 salah.</strong> Kursi roda tidak boleh langsung dianjurkan hanya karena seseorang belum terbiasa dengan lingkungan. Yang utama adalah menilai kemampuan berjalan dan menyesuaikan lingkungan agar aman.</p>
  <p><strong>Intinya:</strong> pada perawatan demensia, dukungan yang baik bukan hanya soal keamanan, tetapi juga menjaga hubungan, kebiasaan, dan kehidupan yang terasa akrab bagi orang tersebut.</p>
</section>`,

  '2020-023': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Membuat rencana pelayanan訪問介護 yang berisi tujuan dan isi layanan secara konkret.</strong></p>
  <p>Soal ini menanyakan tanggung jawab penyedia layanan dalam <strong>訪問介護</strong>, yaitu home help service.</p>
  <p>Dalam訪問介護,事業所 atau penyedia layanan harus membuat <strong>訪問介護計画書</strong>. Rencana ini berisi tujuan layanan, isi bantuan, frekuensi, dan cara pelaksanaan secara konkret.</p>
  <p>Rencana ini dibuat berdasarkan rencana layanan utama dari care manager, tetapi isinya lebih spesifik untuk layanan訪問介護.</p>
  <p><strong>Opsi 1 salah.</strong> Membuat <strong>居宅サービス計画</strong> atau care plan utama adalah tugas介護支援専門員, yaitu care manager, bukan tugas langsung penyedia訪問介護.</p>
  <p><strong>Opsi 2 benar.</strong> Penyedia訪問介護 bertanggung jawab membuat rencana訪問介護 yang menjelaskan tujuan dan isi layanan secara konkret.</p>
  <p><strong>Opsi 3 salah.</strong> Mengadakanサービス担当者会議 adalah peran care manager untuk mengoordinasikan berbagai layanan.</p>
  <p><strong>Opsi 4 salah.</strong> Koordinasi keseluruhan antara keluarga dan berbagai penyedia layanan adalah peran care manager.</p>
  <p><strong>Opsi 5 salah.</strong> Pengelolaan uang harian lebih terkait dengan日常生活自立支援事業, bukan tanggung jawab penyedia訪問介護.</p>
  <p><strong>Intinya:</strong> care manager membuat care plan utama, sedangkan penyedia訪問介護 membuat rencana layanan訪問介護 yang lebih konkret untuk pelaksanaan di lapangan.</p>
</section>`,

  '2020-024': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Berbagi informasi tentang arah perawatan dan menyelesaikan masalah.</strong></p>
  <p>Soal ini membahas <strong>kerja sama antarprofesi</strong> dalam perawatan dan kesejahteraan.</p>
  <p>Kerja sama antarprofesi berarti berbagai tenaga profesional, keluarga, dan sumber daya masyarakat saling berbagi informasi, memahami tujuan yang sama, lalu menyelesaikan masalah bersama.</p>
  <p>Dalam perawatan, tujuannya bukan hanya menjalankan tugas masing-masing, tetapi membantu pengguna layanan menjalani kehidupan yang diinginkan.</p>
  <p><strong>Opsi 1 salah.</strong> Kerja sama antarprofesi tidak berarti semua keputusan harus berpusat pada dokter. Dokter penting, tetapi perawatan dilakukan oleh tim.</p>
  <p><strong>Opsi 2 salah.</strong> 民生委員 dan relawan juga dapat menjadi bagian dari dukungan masyarakat. Mereka tidak selalu harus dikecualikan dari kerja sama.</p>
  <p><strong>Opsi 3 salah.</strong> Kolaborasi medis dan perawatan tidak hanya dilakukan saat sakit. Kolaborasi juga diperlukan untuk pencegahan, pemantauan, dan dukungan kehidupan sehari-hari.</p>
  <p><strong>Opsi 4 salah.</strong> Meningkatkan derajat要介護 bukan tujuan utama. Yang lebih penting adalah mendukung kehidupan sesuai keinginan dan kondisi orang tersebut.</p>
  <p><strong>Opsi 5 benar.</strong> Berbagi arah perawatan, informasi penting, dan masalah yang muncul adalah dasar kerja sama antarprofesi.</p>
  <p><strong>Intinya:</strong> kerja sama antarprofesi adalah kerja tim. Semua pihak perlu berbagi informasi dan menyelesaikan masalah bersama demi kehidupan pengguna layanan.</p>
</section>`,

  '2020-025': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menjelaskan cara menangani informasi pribadi dan mendapatkan persetujuan pengguna.</strong></p>
  <p>Soal ini menanyakan tindakan yang sesuai dengan <strong>etika profesi介護福祉職</strong>.</p>
  <p>介護福祉職 harus menjaga martabat, keselamatan, hak, dan privasi pengguna layanan. Salah satu hal penting adalah menangani informasi pribadi dengan benar dan meminta persetujuan sebelum membagikannya.</p>
  <p><strong>Opsi 1 salah.</strong> Walaupun pengguna meminta bantuan,介護福祉職 tidak boleh melakukan tindakan yang belum dikuasai atau di luar kemampuan. Keselamatan pengguna harus diutamakan.</p>
  <p><strong>Opsi 2 salah.</strong> Tindakan medis tidak boleh dilakukan hanya karena diminta pengguna. Ada batas kewenangan antara介護福祉職 dan tenaga medis.</p>
  <p><strong>Opsi 3 benar.</strong> Menjelaskan penanganan informasi pribadi dan mendapatkan persetujuan adalah tindakan etis yang menghormati hak pengguna.</p>
  <p><strong>Opsi 4 salah.</strong> Pembatasan fisik tidak boleh dilakukan sembarangan. Walaupun pengguna menunjukkan kekerasan, harus ada penilaian dan prosedur yang ketat.</p>
  <p><strong>Opsi 5 salah.</strong> Membicarakan informasi pengguna di lorong dapat membocorkan privasi. Informasi pribadi harus dibahas di tempat dan cara yang aman.</p>
  <p><strong>Intinya:</strong> etika介護福祉職 mencakup menjaga privasi, meminta persetujuan, bekerja sesuai kewenangan, dan menghormati martabat pengguna.</p>
</section>`,

  '2020-026': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Melaksanakan pencegahan infeksi kontak.</strong></p>
  <p>Soal ini membahas対応 ketika ada penghuni fasilitas lansia yang membawa <strong>MRSA</strong>.</p>
  <p>MRSA adalah bakteri Staphylococcus aureus yang resisten terhadap beberapa antibiotik. Pencegahannya dilakukan dengan prinsip <strong>standard precautions</strong> dan <strong>contact precautions</strong>, seperti kebersihan tangan dan penggunaan alat pelindung sesuai kebutuhan.</p>
  <p><strong>Opsi 1 salah.</strong> Tidak perlu melakukan pemeriksaan MRSA kepada semua penghuni hanya karena ada satu orang pembawa MRSA.</p>
  <p><strong>Opsi 2 benar.</strong> Pencegahan infeksi kontak perlu dilakukan agar penularan melalui tangan, benda, atau kontak langsung dapat dicegah.</p>
  <p><strong>Opsi 3 salah.</strong> Jika kondisi tubuh stabil, aktivitas rekreasi tidak harus langsung dibatasi. Pembatasan berlebihan dapat menurunkan kualitas hidup.</p>
  <p><strong>Opsi 4 salah.</strong> Untuk mandi, orang dengan MRSA sering diprioritaskan mandi terakhir agar pembersihan area dapat dilakukan setelahnya.</p>
  <p><strong>Opsi 5 salah.</strong> Disinfektan umum seperti alkohol tetap efektif digunakan untuk pencegahan MRSA pada situasi yang sesuai.</p>
  <p><strong>Intinya:</strong>対応 MRSA bukan mengucilkan pengguna, tetapi menerapkan kebersihan tangan, pencegahan kontak, dan pengelolaan lingkungan dengan tepat.</p>
</section>`,

  '2020-027': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menunjukkan ketidaksesuaian antara perasaan dan tindakan pengguna.</strong></p>
  <p>Soal ini menanyakan teknik komunikasi bernama <strong>直面化</strong>.</p>
  <p>直面化 berarti membantu seseorang menyadari adanya ketidaksesuaian atau kontradiksi antara ucapan, perasaan, dan perilakunya. Tujuannya bukan menyalahkan, tetapi membantu orang melihat dirinya dengan lebih jelas.</p>
  <p><strong>Opsi 1 benar.</strong> Menunjukkan bahwa emosi dan tindakan pengguna tidak selaras adalah contoh直面化.</p>
  <p><strong>Opsi 2 salah.</strong> Mendengarkan dengan anggukan adalah teknik mendengarkan aktif, bukan直面化.</p>
  <p><strong>Opsi 3 salah.</strong> Menyusun isi pembicaraan secara ringkas adalah teknik merangkum.</p>
  <p><strong>Opsi 4 salah.</strong> Mengulang kembali kata-kata pengguna adalah teknik parafrase atau pengulangan, bukan直面化.</p>
  <p><strong>Opsi 5 salah.</strong> Bertanya dengan jawaban ya/tidak adalah pertanyaan tertutup, bukan直面化.</p>
  <p><strong>Intinya:</strong>直面化 digunakan saat ingin membantu pengguna menyadari kontradiksi dalam dirinya, tetapi harus dilakukan dengan hati-hati dan penuh rasa hormat.</p>
</section>`,

  '2020-028': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memikirkan latar belakang mengapa motivasi pengguna menurun.</strong></p>
  <p>Soal ini membahas cara berkomunikasi dengan orang yang motivasinya sedang menurun.</p>
  <p>Ketika seseorang kehilangan motivasi,介護福祉職 tidak boleh langsung menilai, memaksa, atau menyemangati secara kosong. Yang penting adalah memahami penyebab di balik kondisi tersebut.</p>
  <p><strong>Opsi 1 salah.</strong> Mengatakan agar cara berpikirnya diubah dapat terdengar menyalahkan. Ini tidak membantu memahami perasaan pengguna.</p>
  <p><strong>Opsi 2 salah.</strong> Mengatakan "semangat" saja sering tidak cukup. Jika penyebabnya belum dipahami, ucapan seperti ini bisa terasa menekan.</p>
  <p><strong>Opsi 3 salah.</strong> Menunggu sampai motivasi kembali secara alami tanpa dukungan bukan対応 yang aktif dan tepat.</p>
  <p><strong>Opsi 4 benar.</strong> Memahami latar belakang penurunan motivasi adalah langkah awal untuk memberikan dukungan yang sesuai.</p>
  <p><strong>Opsi 5 salah.</strong> Walaupun motivasi menurun, pengguna tetap perlu didukung dalam pengambilan keputusan. Menghindari self-determination bukan solusi.</p>
  <p><strong>Intinya:</strong> saat motivasi menurun, jangan buru-buru memberi nasihat. Dengarkan, amati, dan cari penyebabnya agar dukungan benar-benar sesuai.</p>
</section>`,

  '2020-029': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Meminta orang tersebut mengulang bagian yang tidak dapat dipahami.</strong></p>
  <p>Soal ini membahas komunikasi dengan orang yang mengalami <strong>構音障害</strong>, yaitu gangguan artikulasi atau kesulitan mengucapkan bunyi dengan jelas.</p>
  <p>Pada構音障害, isi pikiran orang tersebut bisa tetap jelas, tetapi pengucapan sulit dipahami. Karena itu,介護福祉職 harus mendengarkan dengan sabar dan memastikan bagian yang tidak terdengar jelas.</p>
  <p><strong>Opsi 1 salah.</strong> Meminta pengguna berbicara dengan lafal yang jelas dapat membuatnya tertekan, karena masalah utamanya memang ada pada kemampuan artikulasi.</p>
  <p><strong>Opsi 2 benar.</strong> Jika ada bagian yang tidak dipahami, mintalah untuk mengulang bagian tersebut dengan sopan. Ini membantu komunikasi tetap akurat.</p>
  <p><strong>Opsi 3 salah.</strong> Mengurangi pertanyaan tertutup tidak selalu tepat. Dalam beberapa kondisi, pertanyaan ya/tidak justru dapat membantu komunikasi.</p>
  <p><strong>Opsi 4 salah.</strong> Berbicara dengan suara besar tidak menyelesaikan gangguan artikulasi. Masalahnya bukan pendengaran.</p>
  <p><strong>Opsi 5 salah.</strong> Menulis bisa menjadi alat bantu, tetapi tidak boleh langsung dijadikan satu-satunya cara tanpa melihat kemampuan dan keinginan pengguna.</p>
  <p><strong>Intinya:</strong> pada構音障害, jangan menganggap orang tidak mengerti. Yang perlu dibantu adalah cara menyampaikan pesan agar dapat dipahami.</p>
</section>`,

  '2020-030': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menggunakan pendengaran, sentuhan, dan penciuman.</strong></p>
  <p>Soal ini menanyakan komunikasi dengan orang yang memiliki gangguan penglihatan.</p>
  <p>Karena informasi visual terbatas, komunikasi perlu memanfaatkan indera lain seperti pendengaran, sentuhan, dan penciuman. Penjelasan juga harus konkret dan mudah dibayangkan.</p>
  <p><strong>Opsi 1 salah.</strong> Berbicara dari belakang membuat orang sulit mengetahui siapa yang berbicara dan dari mana arah suara datang. Sebaiknya berbicara dari depan atau samping dengan memperkenalkan diri.</p>
  <p><strong>Opsi 2 salah.</strong> Jumlah percakapan tidak perlu dikurangi. Yang penting adalah komunikasi dilakukan dengan jelas dan sesuai kebutuhan.</p>
  <p><strong>Opsi 3 benar.</strong> Menggunakan pendengaran, sentuhan, dan penciuman membantu orang dengan gangguan penglihatan memahami lingkungan.</p>
  <p><strong>Opsi 4 salah.</strong> Informasi seperti nada suara dan intonasi justru penting karena dapat membantu memahami suasana dan maksud pembicara.</p>
  <p><strong>Opsi 5 salah.</strong> Petunjuk seperti "di sana" tidak jelas. Gunakan arah konkret, misalnya "di depan tangan kanan Anda" atau "dua langkah ke kiri".</p>
  <p><strong>Intinya:</strong> komunikasi dengan orang yang mengalami gangguan penglihatan harus konkret, jelas, dan memanfaatkan indera selain penglihatan.</p>
</section>`,
};

let updated = 0;
for (const question of questions) {
  if (Object.hasOwn(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Expected ${Object.keys(explanations).length} updates, got ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2020 batch 021-030.`);
