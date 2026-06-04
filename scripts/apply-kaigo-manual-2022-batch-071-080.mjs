import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2022-071': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Sisa harapan hidup rata-rata perempuan usia 90 tahun adalah 5 tahun atau lebih.</strong></p>
  <p>平均余命 berarti perkiraan rata-rata berapa tahun lagi seseorang pada usia tertentu masih akan hidup.</p>
  <p>Pada data Jepang sekitar tahun tersebut, perempuan usia 90 tahun memiliki rata-rata harapan hidup sisa lebih dari 5 tahun, sehingga pilihan 5 benar.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 salah karena usia harapan hidup sehat lebih pendek daripada usia harapan hidup rata-rata. Ada masa hidup yang mungkin disertai penyakit atau keterbatasan.</p>
  <p>Pilihan 2 salah karena penyebab kematian tertinggi secara keseluruhan adalah kanker atau neoplasma ganas, bukan老衰.</p>
  <p>Pilihan 3 salah karena penyebab kematian paling banyak bukan gangguan serebrovaskular.</p>
  <p>Pilihan 4 salah karena usia harapan hidup rata-rata laki-laki dan perempuan Jepang sudah di atas 75 tahun.</p>
  <p>Jadi, bedakan平均寿命, 健康寿命, dan平均余命 agar tidak tertukar.</p>
</section>`,

  '2022-072': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Regresi.</strong></p>
  <p>Aさん awalnya masih bisa melakukan beberapa hal sendiri. Namun karena sering diberi pesan “berbahaya, duduk saja di kursi roda”, ia makin bergantung pada staf dan meminta bantuan bahkan untuk berganti pakaian.</p>
  <p>Regresi adalah mekanisme pertahanan ketika seseorang kembali menunjukkan perilaku yang lebih kekanak-kanakan atau bergantung saat menghadapi stres atau situasi sulit.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 proyeksi adalah menempatkan perasaan atau keinginan diri sendiri kepada orang lain.</p>
  <p>Pilihan 3 agresi adalah menunjukkan rasa frustrasi melalui tindakan menyerang atau melawan.</p>
  <p>Pilihan 4 represi adalah menekan perasaan atau keinginan yang sulit diterima ke alam bawah sadar.</p>
  <p>Pilihan 5 sublimasi adalah mengubah dorongan yang tidak dapat diterima menjadi aktivitas yang diterima secara sosial.</p>
  <p>Jadi, perilaku Aさん yang makin bergantung dan meminta bantuan untuk hal yang sebenarnya bisa dilakukan menunjukkan regresi.</p>
</section>`,

  '2022-073': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memori semantik adalah memori tentang arti kata dan pengetahuan.</strong></p>
  <p>Memori semantik adalah ingatan tentang makna, konsep, dan pengetahuan umum. Contohnya, “介護福祉士 adalah kualifikasi nasional” atau “apel adalah buah”.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 salah karena memori episodik termasuk memori jangka panjang, bukan memori jangka pendek.</p>
  <p>Pilihan 3 salah karena memori prosedural adalah ingatan keterampilan, seperti cara mengendarai sepeda atau memakai alat.</p>
  <p>Pilihan 4 salah karena memori episodik, yaitu ingatan tentang pengalaman pribadi, cenderung dipengaruhi oleh penuaan.</p>
  <p>Pilihan 5 salah karena memori semantik relatif lebih tahan terhadap pengaruh penuaan dibanding memori episodik.</p>
  <p>Jadi, kata kunci memori semantik adalah “makna” dan “pengetahuan umum”.</p>
</section>`,

  '2022-074': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Walaupun diajak bicara dengan suara besar, kadang justru lebih sulit terdengar.</strong></p>
  <p>Pada lansia, pendengaran dapat berubah. Suara yang terlalu keras bisa terdengar pecah, menyakitkan, atau tidak jelas.</p>
  <p>Karena itu, komunikasi dengan lansia bukan sekadar memperbesar volume. Lebih baik bicara pelan, jelas, tidak terlalu tinggi, dan menghadap ke orangnya.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 salah karena berbicara sambil mengemudi membagi perhatian. Pada lansia, kemampuan memproses beberapa hal sekaligus cenderung menurun.</p>
  <p>Pilihan 3 salah karena warna yang mirip seperti putih dan kuning lebih sulit dibedakan daripada putih dan merah.</p>
  <p>Pilihan 4 salah karena suara tinggi lebih sulit didengar pada gangguan pendengaran akibat penuaan.</p>
  <p>Pilihan 5 salah karena ruangan redup membuat pekerjaan detail lebih sulit, terutama karena adaptasi terang-gelap menurun.</p>
  <p>Jadi, perubahan sensorik lansia perlu direspons dengan lingkungan yang jelas, terang, kontras, dan komunikasi yang tenang.</p>
</section>`,

  '2022-075': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Salah satu penyebab insomnia adalah penurunan melatonin.</strong></p>
  <p>Melatonin adalah hormon yang membantu mengatur ritme tidur. Pada lansia, produksi melatonin dapat menurun sehingga tidur menjadi lebih sulit atau mudah terbangun.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 salah karena lansia cenderung bangun lebih pagi, bukan tidur sampai siang.</p>
  <p>Pilihan 2 salah karena tidur lansia cenderung lebih dangkal dan mudah terbangun.</p>
  <p>Pilihan 3 salah karena cukup banyak lansia menyadari dan mengeluhkan gangguan tidur.</p>
  <p>Pilihan 5 salah karena sleep apnea lebih sering terjadi pada lansia dan orang dengan faktor risiko tertentu, bukan lebih rendah daripada usia muda.</p>
  <p>Jadi, tidur lansia dipengaruhi oleh perubahan ritme tubuh, hormon, penyakit, aktivitas harian, dan kondisi psikologis.</p>
</section>`,

  '2022-076': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Lansia mudah mengalami pneumonia karena aspirasi.</strong></p>
  <p>Pada lansia, fungsi menelan dan batuk bisa menurun. Akibatnya, makanan, minuman, atau air liur mudah masuk ke saluran napas.</p>
  <p>Jika benda tersebut membawa bakteri ke paru-paru, dapat terjadi pneumonia aspirasi. Ini sering menjadi risiko penting pada lansia.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 salah karena pneumonia pada lansia bisa disertai penurunan kesadaran, terutama jika kondisi memburuk.</p>
  <p>Pilihan 2 salah karena lansia tidak selalu demam tinggi. Meski suhu di bawah 37,5 derajat, pneumonia tetap mungkin terjadi.</p>
  <p>Pilihan 3 salah karena napas cepat dapat terjadi pada pneumonia.</p>
  <p>Pilihan 5 salah karena batuk dan dahak dapat muncul, meskipun pada lansia gejalanya kadang tidak khas.</p>
  <p>Jadi, pada lansia jangan hanya menunggu demam tinggi. Perhatikan perubahan nafsu makan, kesadaran, napas, batuk, dan kondisi umum.</p>
</section>`,

  '2022-077': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Ini adalah alat untuk memahami orang dengan demensia melalui analisis faktor latar belakang dari ucapan dan perilakunya.</strong></p>
  <p>ひもときシート digunakan dalam perawatan demensia untuk “mengurai” makna di balik perilaku. Fokusnya adalah memahami perasaan dan kebutuhan orang tersebut.</p>
  <p>Dengan alat ini, petugas tidak langsung menilai perilaku sebagai masalah, tetapi mencari penyebab dan kebutuhan yang tersembunyi di baliknya.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 salah karena prosesnya tidak dimulai dari pemahaman analitis. Ada tahapan seperti pemahaman evaluatif, analitis, lalu empatik.</p>
  <p>Pilihan 2 salah karena tujuannya bukan melihat dari sisi petugas, tetapi bergerak menuju pemahaman dari sisi orang dengan demensia.</p>
  <p>Pilihan 4 salah karena pemahaman evaluatif lebih berkaitan dengan petugas menyadari perasaan dan penilaiannya sendiri.</p>
  <p>Pilihan 5 salah karena analisis faktor dilakukan pada tahap pemahaman analitis, bukan pemahaman empatik.</p>
  <p>Jadi, ひもときシート membantu petugas memahami alasan perilaku dan menemukan dukungan yang lebih tepat.</p>
</section>`,

  '2022-078': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Jika ruangan yang redup dibuat terang, halusinasi visual kadang dapat hilang.</strong></p>
  <p>Pada demensia dengan badan Lewy, halusinasi visual sering muncul dengan gambaran yang cukup jelas, seperti orang, hewan, atau serangga.</p>
  <p>Lingkungan redup dan benda yang mudah disalahartikan dapat memicu halusinasi visual. Karena itu, membuat ruangan lebih terang dan merapikan benda yang membingungkan dapat membantu mengurangi halusinasi.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 salah karena halusinasi visual pada Lewy body dementia sering jelas dan konkret, bukan samar.</p>
  <p>Pilihan 2 kurang tepat karena saat tidur lebih sering terjadi gangguan perilaku tidur REM, bukan halusinasi visual dalam keadaan sadar.</p>
  <p>Pilihan 3 salah karena sebagian orang dapat tenang jika dijelaskan atau dibantu memastikan keadaan, meskipun jangan dibantah keras.</p>
  <p>Pilihan 5 salah karena antipsikotik pada Lewy body dementia dapat menimbulkan sensitivitas berat dan memperburuk gejala, sehingga harus sangat hati-hati.</p>
  <p>Jadi, respons utama adalah membuat lingkungan aman, terang, dan menenangkan tanpa mempermalukan orang tersebut.</p>
</section>`,

  '2022-079': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Sering ada keluhan penurunan daya ingat dari本人 atau keluarga.</strong></p>
  <p>Mild Cognitive Impairment atau MCI adalah kondisi antara penuaan normal dan demensia. Biasanya ada keluhan lupa atau penurunan daya ingat, tetapi aktivitas sehari-hari masih relatif mandiri.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 salah karena bukan sekitar setengah orang menjadi demensia dalam 1 tahun. Angka yang sering disebut sekitar 10-15 persen per tahun.</p>
  <p>Pilihan 3 salah karena CDR 2 menunjukkan demensia sedang. MCI sering dikaitkan dengan CDR 0,5.</p>
  <p>Pilihan 4 salah karena kemampuan hidup sehari-hari pada MCI masih relatif terjaga.</p>
  <p>Pilihan 5 salah karena terapi utama bukan obat anti-demensia. Penanganan lebih banyak pada perbaikan gaya hidup, latihan kognitif, aktivitas fisik, dan pemantauan.</p>
  <p>Jadi, MCI ditandai oleh keluhan kognitif, tetapi belum sampai mengganggu kemandirian secara jelas seperti demensia.</p>
</section>`,

  '2022-080': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Sering disertai kecemasan dan depresi.</strong></p>
  <p>若年性認知症 adalah demensia yang muncul sebelum usia 65 tahun. Karena terjadi pada usia produktif, dampaknya besar terhadap pekerjaan, keluarga, ekonomi, dan peran sosial.</p>
  <p>Orang yang mengalaminya sering menyadari perubahan kemampuan ingatan atau penilaian. Hal ini dapat menimbulkan kecemasan, konflik batin, dan depresi.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 salah karena batasnya bukan di bawah 75 tahun, tetapi di bawah 65 tahun.</p>
  <p>Pilihan 2 salah karena progresnya sering lebih cepat dibanding demensia pada lansia.</p>
  <p>Pilihan 3 salah karena sering sulit terdeteksi dini. Gejalanya bisa disalahartikan sebagai stres, depresi, atau gangguan menopause.</p>
  <p>Pilihan 4 salah karena penyebab paling banyak adalah Alzheimer onset dini, bukan demensia dengan badan Lewy.</p>
  <p>Jadi,若年性認知症 perlu dipahami bukan hanya sebagai masalah kognitif, tetapi juga masalah psikologis, keluarga, dan pekerjaan.</p>
</section>`
};

let updated = 0;
for (const q of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, q.id)) {
    q.explanationHtml = explanations[q.id];
    updated++;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Expected ${Object.keys(explanations).length} updates, got ${updated}`);
}

fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
console.log(`Updated ${updated} explanations for 2022 batch 071-080.`);
