import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2020-071': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Kurangnya pengangkatan laring saat menelan.</strong></p>
  <p>Soal ini membahas penyebab penurunan fungsi menelan akibat penuaan.</p>
  <p>Saat menelan, laring atau jakun bergerak naik sementara. Gerakan ini membantu makanan masuk ke jalur yang benar dan mencegah aspirasi.</p>
  <p><strong>Opsi 1 salah.</strong> Seiring bertambahnya usia, posisi tulang hioid cenderung turun, bukan naik, dan ini dapat mengganggu menelan.</p>
  <p><strong>Opsi 2 salah.</strong> Posisi faring juga dapat turun karena penuaan. Naiknya posisi faring bukan penyebab yang tepat.</p>
  <p><strong>Opsi 3 salah.</strong> Otot suprahyoid tidak membesar karena penuaan. Kekuatan otot justru menurun dan dapat menyebabkan gangguan menelan.</p>
  <p><strong>Opsi 4 benar.</strong> Jika pengangkatan laring tidak cukup, proses menelan menjadi tidak lancar dan risiko tersedak meningkat.</p>
  <p><strong>Opsi 5 salah.</strong> Refleks batuk biasanya melemah karena penuaan, bukan menguat.</p>
  <p><strong>Intinya:</strong> pada lansia, penurunan kekuatan otot dan kurangnya pengangkatan laring dapat menurunkan fungsi menelan.</p>
</section>`,

  '2020-072': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Kemampuan melakukan beberapa hal sekaligus menurun karena penuaan.</strong></p>
  <p>Soal ini membahas memori dan fungsi perhatian pada masa lansia.</p>
  <p>Dengan bertambahnya usia, kemampuan membagi perhatian dan melakukan beberapa tugas sekaligus cenderung menurun.</p>
  <p><strong>Opsi 1 salah.</strong> Kenangan masa muda yang sering diingat biasanya bukan usia 40-an, tetapi masa anak-anak atau masa muda yang lebih awal.</p>
  <p><strong>Opsi 2 salah.</strong> Tugas mengulang angka secara terbalik dipengaruhi oleh penuaan karena membutuhkan memori kerja dan perhatian.</p>
  <p><strong>Opsi 3 benar.</strong> Kemampuan multitasking atau melakukan beberapa hal bersamaan menurun seiring penuaan.</p>
  <p><strong>Opsi 4 salah.</strong> Di tempat yang ramai, efisiensi kerja lansia biasanya lebih rendah daripada orang muda karena perhatian mudah terganggu.</p>
  <p><strong>Opsi 5 salah.</strong> Memori episodik, yaitu ingatan tentang peristiwa, waktu, tempat, dan perasaan, juga dipengaruhi penuaan.</p>
  <p><strong>Intinya:</strong> pada lansia, perhatian terbagi dan memori episodik lebih mudah menurun, sehingga lingkungan yang tenang sangat membantu.</p>
</section>`,

  '2020-073': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Terjadi sianosis.</strong></p>
  <p>Soal ini membahas gejala saat gagal jantung pada lansia semakin berat.</p>
  <p>Gagal jantung membuat jantung tidak mampu memompa darah dengan cukup. Akibatnya oksigen tidak tersalurkan dengan baik ke seluruh tubuh.</p>
  <p><strong>Opsi 1 salah.</strong> Pada gagal jantung berat, sesak napas tidak selalu cepat membaik hanya dengan istirahat, terutama jika ada kongesti paru.</p>
  <p><strong>Opsi 2 salah.</strong> Olahraga tidak mengurangi sesak pada gagal jantung yang memburuk. Justru dapat memperberat sesak.</p>
  <p><strong>Opsi 3 benar.</strong> Sianosis dapat muncul karena kekurangan oksigen, misalnya bibir atau ujung jari tampak kebiruan.</p>
  <p><strong>Opsi 4 salah.</strong> Sesak pada gagal jantung sering lebih ringan dalam posisi duduk daripada telentang. Ini disebut orthopnea atau起坐呼吸.</p>
  <p><strong>Opsi 5 salah.</strong> Edema tidak hanya terbatas pada tungkai. Pada gagal jantung, bengkak juga dapat muncul di area lain seperti wajah.</p>
  <p><strong>Intinya:</strong> gagal jantung berat dapat menyebabkan kurang oksigen, sesak, bengkak, dan posisi duduk biasanya lebih nyaman daripada telentang.</p>
</section>`,

  '2020-074': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Terjadi karena tekanan membuat aliran darah memburuk.</strong></p>
  <p>Bさん banyak berbaring di tempat tidur, memakai popok, bergerak lebih sedikit, nafsu makan menurun, lalu kulit di sakrum merah dan sebagian muncul lepuh.</p>
  <p>Kondisi ini mengarah pada risiko <strong>褥瘡</strong> atau pressure ulcer. Bagian sakrum sering tertekan lama pada orang yang banyak berbaring.</p>
  <p><strong>Opsi 1 benar.</strong> Tekanan lama pada tulang yang menonjol seperti sakrum membuat aliran darah buruk, sehingga kulit merah, melepuh, dan dapat berkembang menjadi luka tekan.</p>
  <p><strong>Opsi 2 salah.</strong> Pada orang yang banyak berbaring, sakrum adalah lokasi yang sering mengalami luka tekan.</p>
  <p><strong>Opsi 3 salah.</strong> Penurunan asupan makan berkaitan erat dengan luka tekan. Kurang nutrisi membuat kulit mudah rusak dan sulit sembuh.</p>
  <p><strong>Opsi 4 salah.</strong> Perubahan posisi justru perlu dilakukan secara teratur agar tekanan tidak terus berada di satu titik.</p>
  <p><strong>Opsi 5 salah.</strong> Popok perlu diganti dengan tepat. Urine dan feses yang lama menyentuh kulit membuat kulit lembap, rapuh, dan luka tekan memburuk.</p>
  <p><strong>Intinya:</strong> pencegahan luka tekan membutuhkan perubahan posisi, nutrisi cukup, dan menjaga kulit tetap bersih serta kering.</p>
</section>`,

  '2020-075': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mengikuti pemeriksaan kesehatan gigi.</strong></p>
  <p>Soal ini menanyakan tindakan untuk menjaga status gizi lansia tetap baik.</p>
  <p>Kesehatan mulut sangat berpengaruh pada kemampuan makan. Gigi palsu yang tidak pas, sakit gigi, atau masalah mulut dapat membuat lansia sulit makan.</p>
  <p><strong>Opsi 1 benar.</strong> Pemeriksaan gigi membantu menjaga kemampuan mengunyah dan makan, sehingga mendukung status gizi.</p>
  <p><strong>Opsi 2 salah.</strong> Menggunakan banyak obat tidak berarti menjaga gizi. Obat harus sesuai instruksi dokter dan hanya yang diperlukan.</p>
  <p><strong>Opsi 3 salah.</strong> Mengurangi keluar rumah dapat menurunkan aktivitas, suasana hati, dan nafsu makan.</p>
  <p><strong>Opsi 4 salah.</strong> Makan sendirian tidak selalu baik untuk gizi. Makan bersama dapat meningkatkan selera dan kesenangan makan.</p>
  <p><strong>Opsi 5 salah.</strong> Protein penting untuk menjaga otot dan status gizi. Pembatasan protein hanya dilakukan jika ada alasan medis.</p>
  <p><strong>Intinya:</strong> status gizi lansia tidak hanya soal makanan, tetapi juga kesehatan mulut, aktivitas, suasana makan, dan asupan protein.</p>
</section>`,

  '2020-076': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Care manager mengusulkan penggunaan rehabilitasi kunjungan rumah.</strong></p>
  <p>Soal ini menanyakan peran profesi setelah lansia dengan diabetes jatuh, patah tulang, dirawat di rumah sakit, lalu ingin kembali menjalani perawatan di rumah.</p>
  <p>Setelah patah tulang, fungsi tubuh bisa menurun. Care manager perlu memilih layanan介護保険 yang sesuai, termasuk訪問リハビリテーション.</p>
  <p><strong>Opsi 1 salah.</strong> Perawat tidak menerbitkan resep obat diabetes. Resep adalah kewenangan dokter.</p>
  <p><strong>Opsi 2 salah.</strong>理学療法士 menangani rehabilitasi gerak, bukan menyusun menu diet diabetes.</p>
  <p><strong>Opsi 3 salah.</strong>管理栄養士 memberi bimbingan gizi, tetapi tidak melakukan latihan kerja agar bisa memasak di rumah.</p>
  <p><strong>Opsi 4 salah.</strong>訪問介護員 memberi bantuan fisik dan生活援助, tetapi居宅サービス計画 dibuat oleh care manager.</p>
  <p><strong>Opsi 5 benar.</strong> Care manager menilai kebutuhan pengguna dan mengusulkan layanan seperti訪問リハビリ jika fungsi tubuh perlu dipulihkan.</p>
  <p><strong>Intinya:</strong> care manager menghubungkan pengguna dengan layanan yang sesuai agar kehidupan di rumah dapat berlanjut.</p>
</section>`,

  '2020-077': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 462万人 dan sekitar 700万人.</strong></p>
  <p>Soal ini menanyakan estimasi jumlah lansia dengan demensia menurut Buku Putih Masyarakat Lansia 2017.</p>
  <p>Pada tahun 2012, jumlah lansia dengan demensia diperkirakan sekitar <strong>462万人</strong>, yaitu kira-kira 1 dari 7 lansia.</p>
  <p>Pada tahun 2025, jumlahnya diperkirakan sekitar <strong>700万人</strong>, yaitu kira-kira 1 dari 5 lansia.</p>
  <p><strong>Opsi 1 salah.</strong> Angka 162万人 dan sekitar 400万人 terlalu kecil.</p>
  <p><strong>Opsi 2 salah.</strong> 262万人 dan sekitar 500万人 bukan kombinasi yang sesuai.</p>
  <p><strong>Opsi 3 salah.</strong> 362万人 dan sekitar 600万人 juga bukan estimasi yang benar.</p>
  <p><strong>Opsi 4 benar.</strong> Kombinasi 462万人 pada 2012 dan sekitar 700万人 pada 2025 sesuai dengan data estimasi.</p>
  <p><strong>Opsi 5 salah.</strong> 562万人 dan sekitar 800万人 terlalu besar untuk kombinasi data ini.</p>
  <p><strong>Intinya:</strong> angka penting yang sering keluar: 2012 sekitar 462万人, 2025 sekitar 700万人.</p>
</section>`,

  '2020-078': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Terjadi kebalikan siang dan malam.</strong></p>
  <p>Gejala demensia dibagi menjadi <strong>中核症状</strong> dan <strong>BPSD</strong>.</p>
  <p>中核症状 adalah gejala utama akibat penurunan fungsi otak, seperti gangguan memori, orientasi, pemahaman, penilaian, dan bahasa.</p>
  <p>BPSD adalah gejala perilaku dan psikologis yang muncul akibat pengaruh gejala utama, misalnya wandering, delusi, agresi, penolakan perawatan, dan gangguan tidur.</p>
  <p><strong>Opsi 1 salah.</strong> Tidak bisa menyiram toilet berkaitan dengan gangguan memahami, mengingat, atau melakukan urutan tindakan. Ini termasuk gejala inti.</p>
  <p><strong>Opsi 2 salah.</strong> Tidak bisa membuat rencana berkaitan dengan kemampuan memahami dan menilai, sehingga termasuk gejala inti.</p>
  <p><strong>Opsi 3 salah.</strong> Tidak dapat mengucapkan kata berkaitan dengan gangguan bahasa atau afasia, yaitu gejala inti.</p>
  <p><strong>Opsi 4 salah.</strong> Tidak mengenali orang dekat adalah gangguan orientasi, termasuk gejala inti.</p>
  <p><strong>Opsi 5 benar.</strong> Kebalikan siang dan malam adalah gangguan tidur yang muncul sebagai gejala perilaku/psikologis.</p>
  <p><strong>Intinya:</strong> gejala inti adalah penurunan fungsi kognitif langsung, sedangkan BPSD adalah perilaku atau emosi yang muncul akibatnya.</p>
</section>`,

  '2020-079': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Dapat terjadi karena obat.</strong></p>
  <p>Delirium atau <strong>せん妄</strong> adalah gangguan kesadaran dan kondisi mental yang muncul mendadak. Ini berbeda dari demensia.</p>
  <p>Pada lansia, delirium dapat dipicu oleh penyakit, perubahan lingkungan, dehidrasi, infeksi, atau obat-obatan.</p>
  <p><strong>Opsi 1 benar.</strong> Obat penenang, psikotropika, obat jantung tertentu, kombinasi banyak obat, atau penghentian obat dapat memicu delirium.</p>
  <p><strong>Opsi 2 salah.</strong> Gejala delirium sering berubah-ubah dalam satu hari.</p>
  <p><strong>Opsi 3 salah.</strong> Delirium disertai perubahan tingkat kesadaran. Jadi kesadaran tidak selalu jernih.</p>
  <p><strong>Opsi 4 salah.</strong> Delirium biasanya muncul mendadak, bukan perlahan-lahan memburuk seperti demensia.</p>
  <p><strong>Opsi 5 salah.</strong> Delirium dapat disertai halusinasi, delusi, gelisah, dan kebingungan.</p>
  <p><strong>Intinya:</strong> delirium muncul mendadak, naik turun, kesadaran berubah, dan sering ada penyebab fisik atau obat.</p>
</section>`,

  '2020-080': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Pada normal pressure hydrocephalus, terlihat gangguan berjalan.</strong></p>
  <p>Soal ini membahas gejala awal berbagai jenis demensia atau penyakit yang mirip demensia.</p>
  <p>Normal pressure hydrocephalus terjadi ketika cairan serebrospinal menumpuk di kepala. Gejala khasnya adalah gangguan berjalan, penurunan motivasi/kognisi, dan gangguan berkemih.</p>
  <p><strong>Opsi 1 salah.</strong> Halusinasi visual lebih khas pada demensia Lewy body, bukan vaskular.</p>
  <p><strong>Opsi 2 benar.</strong> Gangguan berjalan adalah salah satu gejala utama normal pressure hydrocephalus.</p>
  <p><strong>Opsi 3 salah.</strong> Gangguan memori episodik lebih khas pada Alzheimer, bukan gejala awal utama frontotemporal dementia.</p>
  <p><strong>Opsi 4 salah.</strong> Inkontinensia lebih khas pada normal pressure hydrocephalus, bukan gejala awal utama Alzheimer.</p>
  <p><strong>Opsi 5 salah.</strong> Delusi barang dicuri sering terlihat pada Alzheimer, bukan khas Lewy body. Lewy body lebih khas dengan halusinasi visual dan gejala parkinsonisme.</p>
  <p><strong>Intinya:</strong> hafalkan ciri pembeda: Lewy body = halusinasi visual, Alzheimer = gangguan memori, frontotemporal = perubahan kepribadian/perilaku, normal pressure hydrocephalus = gangguan berjalan.</p>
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
console.log(`Updated ${updated} explanations for 2020 batch 071-080.`);
