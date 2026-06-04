import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2020-111': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengamati bagian dalam rongga hidung dan mulut.</strong></p>
  <p>Kさん menjalani suction melalui hidung. Setelah suction, ada sedikit darah bercampur dalam cairan yang tersedot, tetapi Kさん mengatakan dahaknya sudah terambil dan napasnya tenang.</p>
  <p>Mukosa hidung mudah terluka dan berdarah. Jika tidak perlu suction lagi, jangan mengulang suction secara berlebihan.</p>
  <p><strong>Opsi 1 salah.</strong> Menahan tube suction di area yang tampak berdarah dapat memperparah luka.</p>
  <p><strong>Opsi 2 salah.</strong> Walaupun tekanan dibuat lebih lemah, suction ulang tidak perlu jika dahak sudah terambil dan napas stabil.</p>
  <p><strong>Opsi 3 salah.</strong> Mengulang suction sampai darah hilang justru dapat memperparah iritasi dan perdarahan.</p>
  <p><strong>Opsi 4 benar.</strong> Jika terlihat darah, langkah tepat adalah mengamati lokasi dan jumlah perdarahan di rongga hidung dan mulut.</p>
  <p><strong>Opsi 5 salah.</strong>介護福祉士 tidak melakukan disinfeksi dalam rongga hidung seperti itu.</p>
  <p><strong>Intinya:</strong> jika ada sedikit darah setelah suction dan kondisi napas stabil, jangan terus menyedot. Amati dan laporkan sesuai kebutuhan.</p>
</section>`,

  '2020-112': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Buang isi botol suction sebelum mencapai 70-80%.</strong></p>
  <p>Soal ini membahas pengelolaan alat untuk suction rongga mulut dan hidung.</p>
  <p>Alat suction harus dikelola bersih karena cairan suction mengandung dahak, air liur, dan kuman.</p>
  <p><strong>Opsi 1 salah.</strong> Metode kering tidak berarti bakteri mati lebih cepat daripada metode perendaman. Menjaga tube tetap kering juga sulit jika suction sering dilakukan.</p>
  <p><strong>Opsi 2 salah.</strong> Cairan disinfektan untuk metode rendam biasanya diganti sekitar 24 jam, bukan 72 jam.</p>
  <p><strong>Opsi 3 salah.</strong> Bagian luar tube dapat dilap alkohol, tetapi bagian dalam tube dibersihkan dengan menyedot air bersih.</p>
  <p><strong>Opsi 4 salah.</strong> Air pencuci tube diganti sekitar 8 jam, bukan 24 jam.</p>
  <p><strong>Opsi 5 benar.</strong> Cairan di botol suction harus dibuang sebelum mencapai 70-80% agar tidak meluap dan tetap aman.</p>
  <p><strong>Intinya:</strong> pengelolaan suction harus mencegah kontaminasi, menjaga kebersihan tube, dan membuang cairan sebelum terlalu penuh.</p>
</section>`,

  '2020-113': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Diare.</strong></p>
  <p>Soal ini membahas kejadian yang mungkin terjadi jika nutrisi enteral dari kulkas langsung dimasukkan tanpa disesuaikan ke suhu instruksi.</p>
  <p>Nutrisi enteral biasanya digunakan pada suhu mendekati suhu tubuh. Jika terlalu dingin, usus dapat terstimulasi dan menyebabkan diare.</p>
  <p><strong>Opsi 1 salah.</strong> Kesulitan napas tidak berhubungan langsung dengan nutrisi dingin dari kulkas.</p>
  <p><strong>Opsi 2 salah.</strong> Erosi sekitar gastrostomi lebih berkaitan dengan perawatan area gastrostomi, bukan suhu nutrisi dingin.</p>
  <p><strong>Opsi 3 benar.</strong> Nutrisi yang terlalu dingin dapat merangsang saluran cerna dan memicu diare.</p>
  <p><strong>Opsi 4 salah.</strong> Luka tekan tidak disebabkan langsung oleh nutrisi enteral dingin.</p>
  <p><strong>Opsi 5 salah.</strong> Hipoglikemia bukan akibat khas dari memasukkan nutrisi enteral yang masih dingin.</p>
  <p><strong>Intinya:</strong> nutrisi enteral harus diberikan sesuai suhu yang diinstruksikan, karena terlalu dingin dapat menyebabkan diare.</p>
</section>`,

  '2020-114': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Lacunar infarction atau ラクナ梗塞.</strong></p>
  <p>Dalam kasus Lさん disebutkan bahwa pembuluh darah kecil di otak tersumbat dan ia dirawat di rumah sakit.</p>
  <p>Lacunar infarction adalah salah satu jenis stroke iskemik yang terjadi karena sumbatan pada pembuluh darah kecil di otak.</p>
  <p><strong>Opsi 1 benar.</strong> ラクナ梗塞 sesuai dengan keterangan "pembuluh darah kecil di otak tersumbat".</p>
  <p><strong>Opsi 2 salah.</strong> Subarachnoid hemorrhage adalah perdarahan antara arachnoid dan pia mater, bukan sumbatan pembuluh kecil.</p>
  <p><strong>Opsi 3 salah.</strong> Chronic subdural hematoma adalah penumpukan darah perlahan antara dura dan otak setelah trauma kepala.</p>
  <p><strong>Opsi 4 salah.</strong> Normal pressure hydrocephalus terjadi karena cairan serebrospinal menumpuk dan menekan otak.</p>
  <p><strong>Opsi 5 salah.</strong> Higher brain dysfunction adalah gangguan fungsi kognitif/emosi akibat kerusakan otak, bukan nama penyakit sumbatan pembuluh.</p>
  <p><strong>Intinya:</strong> pembuluh darah kecil otak tersumbat = lacunar infarction.</p>
</section>`,

  '2020-115': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Berdiskusi tentang cara memakannya.</strong></p>
  <p>Lさん memiliki nilai hidup "sayang kalau dibuang" dan berusaha tidak menyisakan makanan. Home helper menemukan kaleng yang tanggal best-before-nya lewat 2 hari.</p>
  <p>訪問介護員 tidak boleh langsung membuang atau memutuskan sendiri. Perlu menyampaikan kondisi dan berdiskusi dengan Lさん.</p>
  <p><strong>Opsi 1 salah.</strong> Kaleng itu milik Lさん, jadi tidak boleh diam-diam dibuang tanpa persetujuan.</p>
  <p><strong>Opsi 2 salah.</strong> Mengatakan "tidak boleh dimakan" secara sepihak mengabaikan keputusan Lさん.</p>
  <p><strong>Opsi 3 salah.</strong> Membuka kaleng sebelum memastikan Lさん ingin memakannya tidak tepat.</p>
  <p><strong>Opsi 4 benar.</strong> Menyampaikan bahwa tanggalnya sudah lewat lalu mendiskusikan bagaimana menanganinya menghormati nilai dan keputusan Lさん.</p>
  <p><strong>Opsi 5 salah.</strong> Menyarankan menyimpan makanan yang sudah lewat tanggal best-before tidak tepat.</p>
  <p><strong>Intinya:</strong> dukungan home help harus menghormati barang, nilai hidup, dan self-determination pengguna.</p>
</section>`,

  '2020-116': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3.主任介護支援専門員 di地域包括支援センター.</strong></p>
  <p>Lさん awalnya要介護1, tetapi setelah update menjadi要支援1. Untuk要支援1 dan要支援2, rencana介護予防サービス・支援計画書 dibuat oleh地域包括支援センター.</p>
  <p><strong>Opsi 1 salah.</strong> Home helper dari訪問介護事業所 tidak membuat rencana介護予防サービス・支援計画書.</p>
  <p><strong>Opsi 2 salah.</strong>生活支援コーディネーター menghubungkan kebutuhan lansia dengan sumber daya seperti relawan, tetapi bukan pembuat care plan ini.</p>
  <p><strong>Opsi 3 benar.</strong> Untuk要支援1-2,地域包括支援センター bertanggung jawab membuat rencana介護予防サービス・支援計画書.</p>
  <p><strong>Opsi 4 salah.</strong>サービス提供責任者 di訪問介護 membuat rencana layanan訪問介護, bukan rencana介護予防 layanan keseluruhan.</p>
  <p><strong>Opsi 5 salah.</strong>生活介護 adalah layanan障害福祉, bukan layanan介護保険 untuk kasus Lさん.</p>
  <p><strong>Intinya:</strong>要介護 = biasanya居宅介護支援事業所/care manager; 要支援 =地域包括支援センター.</p>
</section>`,

  '2020-117': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Face sheet atau フェイスシート.</strong></p>
  <p>A介護福祉職 mengecek catatan dasar seperti riwayat hidup dan susunan keluarga Mさん sebelum berinteraksi pada hari masuk fasilitas.</p>
  <p>Dokumen yang berisi informasi dasar seperti tanggal lahir, usia, keluarga, riwayat hidup, dan riwayat penyakit disebut face sheet.</p>
  <p><strong>Opsi 1 salah.</strong>施設サービス計画書 berisi tujuan layanan, masalah, dan isi bantuan, bukan ringkasan data dasar saja.</p>
  <p><strong>Opsi 2 salah.</strong> Incident report digunakan untuk mencatat kejadian nyaris celaka atau risiko kecelakaan.</p>
  <p><strong>Opsi 3 salah.</strong> Ecomap adalah diagram hubungan pengguna dengan keluarga, teman, dan sumber daya sekitar.</p>
  <p><strong>Opsi 4 salah.</strong> Process record mencatat proses interaksi antara pengguna dan staf untuk dianalisis.</p>
  <p><strong>Opsi 5 benar.</strong> Face sheet merangkum informasi dasar pengguna seperti keluarga, riwayat hidup, dan riwayat medis.</p>
  <p><strong>Intinya:</strong> data dasar pengguna pertama kali biasanya dilihat dari face sheet.</p>
</section>`,

  '2020-118': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Apraxia atau 失行.</strong></p>
  <p>Mさん diberi sikat gigi dan pasta gigi, tetapi hanya memegangnya dengan wajah cemas dan tidak mulai menyikat gigi.</p>
  <p>Jika fungsi gerak tangan tidak menjadi masalah, tetapi orang tidak dapat melakukan tindakan yang sebenarnya sudah dipelajari, kondisi ini disebut 失行.</p>
  <p><strong>Opsi 1 salah.</strong> Halusinasi visual berarti melihat sesuatu yang sebenarnya tidak ada.</p>
  <p><strong>Opsi 2 benar.</strong> Mさん tampak tidak dapat melakukan urutan menyikat gigi meskipun memegang alatnya, sehingga sesuai dengan失行.</p>
  <p><strong>Opsi 3 salah.</strong> Tremor adalah gemetar tidak sadar pada bagian tubuh.</p>
  <p><strong>Opsi 4 salah.</strong> Disinhibition adalah perilaku impulsif atau tidak terkendali secara sosial.</p>
  <p><strong>Opsi 5 salah.</strong> Stereotyped behavior adalah mengulang perilaku atau ucapan yang sama.</p>
  <p><strong>Intinya:</strong> 失行 berarti tahu alatnya dan geraknya bisa, tetapi tidak bisa melakukan tindakan yang sudah familiar.</p>
</section>`,

  '2020-119': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 公益事業.</strong></p>
  <p>U社会福祉法人 memutuskan menyediakan tempat gratis secara berkelanjutan untuk keluarga caregiver di wilayahnya, berisi informasi介護 dan kesempatan交流.</p>
  <p>Kegiatan ini ditujukan untuk manfaat masyarakat luas, terutama peningkatan kesejahteraan lansia dan perkembangan komunitas.</p>
  <p><strong>Opsi 1 benar.</strong> 公益事業 adalah kegiatan untuk meningkatkan kepentingan banyak orang dan sesuai dengan kegiatan dalam kasus ini.</p>
  <p><strong>Opsi 2 salah.</strong>日常生活自立支援事業 membantu orang dengan kemampuan menilai tidak cukup dalam menggunakan layanan福祉 dan hidup mandiri.</p>
  <p><strong>Opsi 3 salah.</strong>相談支援事業 adalah layanan dalam障害者総合支援法 untuk penyandang disabilitas.</p>
  <p><strong>Opsi 4 salah.</strong>自立相談支援事業 adalah dukungan untuk orang yang mengalami kesulitan ekonomi berdasarkan生活困窮者自立支援法.</p>
  <p><strong>Opsi 5 salah.</strong>地域生活支援事業 adalah layanan fleksibel untuk kehidupan masyarakat penyandang disabilitas.</p>
  <p><strong>Intinya:</strong> kegiatan sosial berkelanjutan yang bermanfaat bagi masyarakat luas oleh法人 dapat termasuk公益事業.</p>
</section>`,

  '2020-120': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 医療保護入院.</strong></p>
  <p>Bさん didiagnosis perlu rawat inap oleh精神保健指定医, tetapi Bさん sendiri tidak setuju. Ayahnya memberikan persetujuan.</p>
  <p>Jika pasien tidak setuju, tetapi dokter指定医 menilai perlu rawat inap dan keluarga menyetujui, bentuk入院 adalah医療保護入院.</p>
  <p><strong>Opsi 1 salah.</strong>任意入院 membutuhkan persetujuan pasien sendiri, sedangkan Bさん tidak setuju.</p>
  <p><strong>Opsi 2 benar.</strong> Kondisi soal sesuai dengan医療保護入院: perlu rawat inap menurut指定医 dan ada persetujuan keluarga.</p>
  <p><strong>Opsi 3 salah.</strong>応急入院 adalah rawat inap darurat sampai 72 jam tanpa persetujuan pasien atau keluarga jika指定医 menilai perlu.</p>
  <p><strong>Opsi 4 salah.</strong>措置入院 dilakukan jika ada risiko melukai diri/orang lain dan berdasarkan keputusan gubernur/prefektur setelah penilaian指定医.</p>
  <p><strong>Opsi 5 salah.</strong>緊急措置入院 adalah措置入院 darurat sampai 72 jam ketika prosedur normal tidak sempat dilakukan.</p>
  <p><strong>Intinya:</strong> tidak setuju sendiri + keluarga setuju +指定医 menyatakan perlu = 医療保護入院.</p>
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
console.log(`Updated ${updated} explanations for 2020 batch 111-120.`);
