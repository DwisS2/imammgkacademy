import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2020-051': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memastikan kateter tidak terlipat.</strong></p>
  <p>Soal ini membahas対応介護福祉職 kepada pengguna yang memakai kateter menetap di kandung kemih.</p>
  <p>Jika kateter terlipat, urine tidak dapat mengalir dengan baik ke kantong urine. Hal ini juga dapat meningkatkan risiko infeksi naik ke saluran kemih.</p>
  <p><strong>Opsi 1 salah.</strong> Membatasi minum dapat menyebabkan dehidrasi. Asupan cairan tidak boleh dikurangi sembarangan.</p>
  <p><strong>Opsi 2 benar.</strong> Memastikan kateter tidak tertekuk atau terlipat adalah tindakan penting yang dapat dilakukan介護福祉職.</p>
  <p><strong>Opsi 3 salah.</strong> Kantong urine harus berada lebih rendah dari kandung kemih, tetapi tidak diletakkan di lantai. Jika sejajar dengan kandung kemih, aliran urine tidak lancar.</p>
  <p><strong>Opsi 4 salah.</strong> Mencabut kateter adalah tindakan medis dan tidak boleh dilakukan oleh介護福祉職.</p>
  <p><strong>Opsi 5 salah.</strong> Memeriksa jumlah urine adalah bagian dari pengamatan kondisi pengguna dan dapat dilakukan介護福祉職.</p>
  <p><strong>Intinya:</strong> pada pengguna kateter,介護福祉職 perlu menjaga aliran urine lancar, posisi kantong benar, dan segera melapor jika ada kelainan.</p>
</section>`,

  '2020-052': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Setelah dimasukkan, memastikan suppositoria tidak keluar lagi.</strong></p>
  <p>Soal ini membahas cara memasukkan obat suppositoria untuk menurunkan demam.</p>
  <p>Suppositoria bekerja setelah larut di anus dan diserap melalui rektum. Karena itu, setelah dimasukkan perlu dipastikan obat tidak keluar kembali.</p>
  <p><strong>Opsi 1 salah.</strong> Untuk orang yang sulit bangun, suppositoria biasanya dimasukkan dalam posisi miring dengan lutut ditekuk, bukan telentang dengan lutut lurus.</p>
  <p><strong>Opsi 2 salah.</strong> Mendorong pernapasan perut dapat membuat perut menegang sehingga obat lebih sulit dimasukkan.</p>
  <p><strong>Opsi 3 salah.</strong> Suppositoria dimasukkan dari bagian yang runcing terlebih dahulu.</p>
  <p><strong>Opsi 4 benar.</strong> Setelah dimasukkan, perlu dipastikan suppositoria tetap di dalam dan tidak keluar.</p>
  <p><strong>Opsi 5 salah.</strong> Sarung tangan sebaiknya dilepas terlebih dahulu sebelum merapikan pakaian agar kotoran tidak menyebar ke pakaian.</p>
  <p><strong>Intinya:</strong> saat menggunakan suppositoria, perhatikan posisi, arah masuk, kebersihan, dan pastikan obat tidak keluar kembali.</p>
</section>`,

  '2020-053': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Clostridium perfringens atau ウエルシュ菌.</strong></p>
  <p>Soal ini menanyakan bakteri penyebab keracunan makanan yang perlu diwaspadai pada kari berisi daging yang disimpan pada suhu ruang lalu dipanaskan lagi keesokan hari.</p>
  <p>ウエルシュ菌 sering terdapat pada daging sapi, ayam, dan ikan. Bakteri ini menyukai lingkungan sedikit oksigen dan tahan panas.</p>
  <p>Kari atau stew yang kental mudah menjadi tempat berkembang bakteri ini jika disimpan pada suhu ruang.</p>
  <p><strong>Opsi 1 benar.</strong> ウエルシュ菌 paling perlu diwaspadai pada masakan rebus kental seperti kari yang disimpan suhu ruang.</p>
  <p><strong>Opsi 2 salah.</strong> Campylobacter sering berasal dari daging ayam dan dapat dicegah dengan pemanasan yang cukup, tetapi bukan ciri utama kasus kari suhu ruang ini.</p>
  <p><strong>Opsi 3 salah.</strong> Salmonella sering terkait daging dan telur, tetapi bukan jawaban paling tepat untuk pola kari disimpan suhu ruang.</p>
  <p><strong>Opsi 4 salah.</strong> Vibrio parahaemolyticus biasanya terkait seafood mentah atau tercemar, terutama kerang.</p>
  <p><strong>Opsi 5 salah.</strong> Staphylococcus aureus sering terkait makanan yang disentuh tangan langsung seperti onigiri atau sandwich.</p>
  <p><strong>Intinya:</strong> kari, stew, dan masakan kental berdaging tidak boleh dibiarkan suhu ruang lama karena risiko ウエルシュ菌.</p>
</section>`,

  '2020-054': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Setelah muntahan dibuang, rendam dalam larutan natrium hipoklorit.</strong></p>
  <p>Soal ini membahas penanganan pakaian yang terkena muntahan orang dengan norovirus.</p>
  <p>Norovirus sangat mudah menyebar walaupun jumlah virus sedikit. Alkohol tidak cukup efektif, sehingga disinfeksi yang tepat adalah dengan larutan natrium hipoklorit atau pemutih klorin.</p>
  <p><strong>Opsi 1 salah.</strong> Tisu atau paper towel bekas muntahan tidak boleh langsung dibuang ke tempat sampah. Masukkan ke kantong plastik tertutup agar tidak menyebarkan infeksi.</p>
  <p><strong>Opsi 2 salah.</strong> Norovirus relatif tahan terhadap alkohol, sehingga penyemprotan alkohol tidak cukup.</p>
  <p><strong>Opsi 3 salah.</strong> Mengucek kuat bagian yang tercemar dapat menyebarkan virus. Muntahan harus diangkat dulu, lalu didisinfeksi.</p>
  <p><strong>Opsi 4 benar.</strong> Setelah muntahan dihilangkan, pakaian direndam dalam larutan natrium hipoklorit atau pemutih klorin.</p>
  <p><strong>Opsi 5 salah.</strong> Mencuci dengan air 40 derajat tidak cukup efektif untuk norovirus.</p>
  <p><strong>Intinya:</strong> untuk norovirus, kuncinya adalah cegah penyebaran, buang kotoran dengan aman, dan gunakan disinfektan klorin.</p>
</section>`,

  '2020-055': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Pusat Konsumen atau 消費生活センター.</strong></p>
  <p>Aさん memiliki demensia dan kemampuan menilai yang tidak cukup. Ia tinggal sendiri dan ditemukan memiliki kontrak pembelian barang dari penjualan door-to-door, tetapi tidak mengingat kontraknya.</p>
  <p>Jika perlu相談 cepat tentang <strong>cooling-off</strong>, tempat yang paling tepat adalah 消費生活センター.</p>
  <p><strong>Opsi 1 salah.</strong> 行政書士 lebih berkaitan dengan dokumen hukum seperti kontrak wali sukarela atau prosedur tertentu, bukan pusat konsultasi utama cooling-off.</p>
  <p><strong>Opsi 2 benar.</strong> 消費生活センター adalah tempat konsultasi untuk masalah konsumen, termasuk kontrak penjualan dan cooling-off.</p>
  <p><strong>Opsi 3 salah.</strong> 家庭裁判所 berhubungan dengan sistem perwalian hukum, bukan konsultasi cepat cooling-off.</p>
  <p><strong>Opsi 4 salah.</strong> 保健所 menangani konsultasi kesehatan dan medis, bukan masalah kontrak jual beli.</p>
  <p><strong>Opsi 5 salah.</strong> 相談支援事業所 menangani konsultasi bidang kesehatan, kesejahteraan, dan perawatan, tetapi bukan lembaga utama untuk cooling-off.</p>
  <p><strong>Intinya:</strong> untuk masalah kontrak konsumen seperti訪問販売 dan cooling-off, hubungi 消費生活センター.</p>
</section>`,

  '2020-056': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menganjurkan terkena sinar matahari saat bangun pagi.</strong></p>
  <p>Soal ini menanyakan nasihat介護福祉職 kepada lansia yang mengeluh tidak bisa tidur.</p>
  <p>Sinar matahari pagi membantu mengatur jam biologis tubuh. Ritme yang baik pada pagi dan siang hari akan membantu tidur pada malam hari.</p>
  <p><strong>Opsi 1 benar.</strong> Terkena cahaya matahari saat bangun membantu mengatur ritme tubuh dan mendukung tidur malam.</p>
  <p><strong>Opsi 2 salah.</strong> Tidur siang yang panjang mengacaukan ritme harian dan menurunkan kualitas tidur malam.</p>
  <p><strong>Opsi 3 salah.</strong> Tidur segera setelah makan malam membuat proses pencernaan berlangsung saat tidur, sehingga tidur bisa menjadi dangkal.</p>
  <p><strong>Opsi 4 salah.</strong> Teh hijau mengandung kafein. Minum sebelum tidur dapat membuat sulit tidur.</p>
  <p><strong>Opsi 5 salah.</strong> Memaksa selalu tidur pada jam tertentu bisa menjadi pembatasan yang tidak sesuai. Yang penting adalah membangun ritme hidup sehat, bukan memaksa tidur.</p>
  <p><strong>Intinya:</strong> untuk sulit tidur pada lansia, mulai dari memperbaiki ritme harian, terutama cahaya pagi, aktivitas siang, dan kebiasaan sebelum tidur.</p>
</section>`,

  '2020-057': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mencegah suara percakapan antar介護福祉職 bergema.</strong></p>
  <p>Soal ini membahas lingkungan fasilitas yang mendukung tidur nyenyak.</p>
  <p>Suara manusia, terutama percakapan staf pada malam hari, mudah mengganggu tidur. Karena itu lingkungan malam harus tenang.</p>
  <p><strong>Opsi 1 salah.</strong> Kelembapan 20% terlalu rendah. Kelembapan yang nyaman umumnya sekitar 50-60%.</p>
  <p><strong>Opsi 2 salah.</strong> Pakaian tidur sebaiknya longgar dan tidak menekan tubuh.</p>
  <p><strong>Opsi 3 salah.</strong> Angin AC atau pemanas tidak boleh langsung mengenai tubuh karena dapat menimbulkan rasa tidak nyaman atau gangguan kesehatan.</p>
  <p><strong>Opsi 4 salah.</strong> Lampu malam terlalu terang dapat mengaktifkan otak dan mengganggu jam biologis.</p>
  <p><strong>Opsi 5 benar.</strong> Percakapan staf yang terdengar jelas dapat mengganggu tidur, sehingga harus dijaga agar tidak bergema.</p>
  <p><strong>Intinya:</strong> lingkungan tidur yang baik adalah tenang, tidak terlalu terang, suhu dan kelembapan nyaman, serta pakaian tidak menekan tubuh.</p>
</section>`,

  '2020-058': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Karena terlihat goyah pada siang hari, hal itu disampaikan kepada dokter.</strong></p>
  <p>Soal ini membahas対応介護福祉職 kepada lansia yang menggunakan obat tidur.</p>
  <p>Obat tidur dapat menyebabkan efek samping seperti mengantuk, lemas, dan goyah. Pada lansia, hal ini meningkatkan risiko jatuh.</p>
  <p><strong>Opsi 1 salah.</strong> Obat tidur tidak boleh diminum bersama alkohol karena efeknya dapat saling menguatkan dan berbahaya.</p>
  <p><strong>Opsi 2 salah.</strong> Obat tidur biasanya diminum sebelum tidur, lalu pengguna tidur. Tidak tepat menyuruh tetap bangun 1 jam setelah minum.</p>
  <p><strong>Opsi 3 benar.</strong> Jika muncul goyah pada siang hari, laporkan kepada dokter karena mungkin ada efek samping atau dosis/obat tidak sesuai.</p>
  <p><strong>Opsi 4 salah.</strong> Menambah dosis adalah keputusan dokter.介護福祉職 tidak boleh menyuruh pengguna menambah obat.</p>
  <p><strong>Opsi 5 salah.</strong> Mengubah waktu minum obat juga bukan keputusan介護福祉職. Obat tidur digunakan sesuai instruksi dokter.</p>
  <p><strong>Intinya:</strong>介護福祉職 tidak mengatur dosis obat, tetapi mengamati efek samping dan melaporkannya kepada tenaga medis.</p>
</section>`,

  '2020-059': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. "Ini proses alami, mari kita atur posisi tubuh dan mengawasi bersama."</strong></p>
  <p>Bさん berada pada fase akhir kehidupan dan ingin menghabiskan akhir hidupnya di fasilitas. Keluarga juga menginginkan hal yang sama.</p>
  <p>死前喘鳴 adalah suara napas menjelang kematian. Keluarga dapat merasa cemas karena terdengar seperti sulit bernapas, sehingga介護福祉職 perlu menjelaskan dengan tenang dan mendampingi.</p>
  <p><strong>Opsi 1 benar.</strong> Menjelaskan bahwa ini proses alami, mengatur posisi tubuh, dan menemani keluarga adalah対応 yang menghormati keinginan pengguna dan keluarga.</p>
  <p><strong>Opsi 2 salah.</strong> Mengatakan "tidak perlu khawatir karena tidak sadar" tidak menghargai perasaan keluarga.</p>
  <p><strong>Opsi 3 salah.</strong>吸引 dahak tidak boleh dilakukan tanpa instruksi yang jelas. Soal tidak menunjukkan ada instruksi medis.</p>
  <p><strong>Opsi 4 salah.</strong> Meminta keluarga memberi semangat tidak menjawab kecemasan keluarga tentang napas yang terdengar sulit.</p>
  <p><strong>Opsi 5 salah.</strong> Langsung memanggil ambulans tidak sesuai dengan penjelasan dokter dan keinginan pengguna serta keluarga untuk akhir hidup di fasilitas.</p>
  <p><strong>Intinya:</strong> pada akhir kehidupan, dukungan utama adalah menjelaskan dengan tenang, mengurangi kecemasan, dan menghormati pilihan pengguna serta keluarga.</p>
</section>`,

  '2020-060': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menanyakan kepada keluarga apakah ingin ikut melakukan perawatan setelah kematian.</strong></p>
  <p>Soal ini membahas perawatan setelah kematian di fasilitas lansia.</p>
  <p>Bagi sebagian keluarga, ikut menyeka tubuh atau membantu mengganti pakaian dapat menjadi bagian dari proses menerima kehilangan. Karena itu,介護福祉職 perlu確認 keinginan keluarga.</p>
  <p><strong>Opsi 1 salah.</strong> Melepas pacemaker adalah tindakan dokter, bukan介護福祉職.</p>
  <p><strong>Opsi 2 salah.</strong> Jika mulut tidak tertutup, gunakan bantal lebih tinggi atau handuk di bawah dagu. Tidak tepat mengikat dagu dengan tali.</p>
  <p><strong>Opsi 3 salah.</strong> Pakaian bukan hanya dipilih karena mudah dipakai. Biasanya disesuaikan dengan tradisi, keinginan keluarga, atau pakaian yang bermakna.</p>
  <p><strong>Opsi 4 salah.</strong> Perawatan kebersihan setelah kematian tidak cukup hanya dengan air; dapat digunakan alkohol atau larutan disinfektan sesuai prosedur.</p>
  <p><strong>Opsi 5 benar.</strong> Menanyakan apakah keluarga ingin ikut serta menghormati perasaan dan pilihan keluarga.</p>
  <p><strong>Intinya:</strong> perawatan setelah kematian bukan hanya prosedur kebersihan, tetapi juga dukungan emosional bagi keluarga yang ditinggalkan.</p>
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
console.log(`Updated ${updated} explanations for 2020 batch 051-060.`);
