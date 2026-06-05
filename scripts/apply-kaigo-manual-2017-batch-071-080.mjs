import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2017-071', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memori prosedural yang diingat oleh tubuh sulit dilupakan.</strong></p>
  <p>Memori prosedural adalah ingatan tentang cara melakukan sesuatu, misalnya cara memakai alat atau cara melakukan kebiasaan yang sudah lama dilakukan.</p>
  <p>Jenis ingatan ini sering disebut “tubuh yang mengingat”, sehingga relatif tidak mudah menurun karena penuaan.</p>
  <p>Pilihan 1 kurang tepat karena memori sensorik adalah penyimpanan informasi sesaat dari luar, dan tidak terlalu berkaitan langsung dengan penuaan.</p>
  <p>Pilihan 3 salah karena memori episodik, seperti kejadian kemarin atau makanan yang dimakan kemarin, cenderung menurun seiring bertambahnya usia.</p>
  <p>Pilihan 4 salah karena kecerdasan fluid, seperti kemampuan menghitung, menghafal, dan menyesuaikan diri dengan situasi baru, cenderung menurun setelah dewasa.</p>
  <p>Pilihan 5 salah karena kecerdasan kristal, yaitu pengetahuan dari pengalaman dan pembelajaran jangka panjang, relatif sulit menurun.</p>
</section>`],
  ['2017-072', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Kompensasi.</strong></p>
  <p>Kompensasi berarti menutupi rasa kurang atau rendah diri pada satu bidang dengan keunggulan di bidang lain.</p>
  <p>Dalam soal, lansia merasa fungsi tubuhnya menurun, lalu menjaga kestabilan psikologis dengan merasa unggul dalam aktivitas kognitif. Ini adalah <strong>補償</strong> atau kompensasi.</p>
  <p>Pilihan 1 menggambarkan proyeksi, yaitu menganggap perasaan atau masalah diri sendiri sebagai milik orang lain.</p>
  <p>Pilihan 2 menggambarkan regresi, yaitu kembali bersikap seperti anak-anak atau menjadi sangat pasif untuk mencari rasa aman.</p>
  <p>Pilihan 4 menggambarkan pelarian atau penghindaran, yaitu menghindari situasi yang menuntut fungsi tubuh.</p>
  <p>Pilihan 5 menggambarkan represi, yaitu menekan kecemasan atau kesedihan secara tidak sadar.</p>
</section>`],
  ['2017-073', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Edema atau bengkak.</strong></p>
  <p>Hipotiroidisme adalah kondisi ketika sekresi hormon tiroid menurun.</p>
  <p>Jika hormon tiroid menurun, aktivitas tubuh secara keseluruhan juga menurun.</p>
  <p>Gejalanya dapat berupa mengantuk, mudah lelah, penurunan daya ingat dan kemampuan menghitung, suhu tubuh rendah, jarang berkeringat meskipun musim panas, edema, rambut rontok, suara menjadi rendah dan serak, berat badan naik, sembelit, dan gangguan menstruasi.</p>
  <p>Diare, jantung berdebar, mudah marah, dan tangan gemetar lebih cocok dengan kondisi aktivitas tiroid yang meningkat, bukan menurun.</p>
  <p>Karena itu, pilihan yang sesuai adalah edema.</p>
</section>`],
  ['2017-074', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Pada benign paroxysmal positional vertigo, terasa seperti berputar.</strong></p>
  <p>良性発作性頭位めまい症 adalah vertigo yang muncul karena perubahan posisi kepala. Gejala khasnya adalah rasa berputar.</p>
  <p>Penyakit Meniere juga dapat menyebabkan vertigo berputar, disertai gangguan pendengaran, telinga berdenging, dan rasa penuh di telinga. Jadi bukan sekadar立ちくらみ.</p>
  <p>Pusing karena tekanan darah rendah dapat disertai sakit kepala, leher atau bahu kaku, berdebar, sesak, sulit bangun pagi, mual, lemas, sulit konsentrasi, dan tangan-kaki dingin.</p>
  <p>Pusing karena aritmia dapat disertai lelah seluruh tubuh, berdebar, sesak, mual, keringat dingin, gangguan kesadaran, dan rasa tidak nyaman atau nyeri dada.</p>
  <p>Stroke iskemik atau脳梗塞 juga dapat menyebabkan pusing, sempoyongan, sulit berdiri, dan sulit berjalan, jadi pilihan 5 salah.</p>
</section>`],
  ['2017-075', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Segera minta perawat mengukur gula darah.</strong></p>
  <p>Aさん belum makan siang karena pemeriksaannya di rumah sakit berlangsung lama.</p>
  <p>Ia mengeluh kepala terasa melayang dan tampak berkeringat dingin. Pada pengguna diabetes yang memakai obat penurun gula darah, kondisi ini mencurigakan sebagai hipoglikemia.</p>
  <p>Karena itu, langkah paling tepat adalah meminta perawat mengukur gula darah terlebih dahulu.</p>
  <p>Jika hasilnya menunjukkan gula darah rendah, barulah dilakukan penanganan sesuai prosedur, misalnya memberikan permen atau sumber gula yang disiapkan untuk kondisi hipoglikemia.</p>
  <p>Pilihan 1 berbahaya karena membiarkan pengguna tidak makan dapat memperburuk hipoglikemia.</p>
  <p>Pilihan 2 dan 4 berbahaya karena obat penurun gula darah atau insulin sebelum makan dapat membuat gula darah semakin turun.</p>
  <p>Pilihan 5 juga tidak tepat karena hanya menunggu dapat memperlambat penanganan kondisi yang berisiko.</p>
</section>`],
  ['2017-076', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Suasana seperti rumah membantu menstabilkan gejala.</strong></p>
  <p>Group home untuk orang dengan demensia adalah layanan agar lansia dengan demensia dapat hidup tenang dalam suasana yang mirip rumah.</p>
  <p>Lingkungan yang akrab dan tidak terlalu institusional membantu pengguna merasa aman, sehingga gejala dapat lebih stabil.</p>
  <p>Pilihan 1 salah karena group home justru mendorong interaksi dengan masyarakat sekitar.</p>
  <p>Pilihan 3 salah karena satu unit berisi 5 sampai 9 orang, bukan sampai 10 orang.</p>
  <p>Pilihan 4 salah karena latihan fungsi tetap dilakukan untuk menjaga kemampuan fisik.</p>
  <p>Pilihan 5 salah karena kehidupan di fasilitas tidak ditentukan secara seragam oleh fasilitas saja. Keinginan dan pilihan pengguna harus dihormati.</p>
</section>`],
  ['2017-077', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Tidak dapat melakukan gerakan sesuai tujuan.</strong></p>
  <p>失行 atau apraxia adalah salah satu gangguan fungsi otak tingkat tinggi.</p>
  <p>Pada apraxia, fungsi motorik dan sensorik tidak bermasalah besar, tetapi orang tetap tidak dapat melakukan tindakan yang bertujuan.</p>
  <p>Pilihan 1 salah karena kelumpuhan anggota gerak adalah麻痺, bukan失行.</p>
  <p>Pilihan 3 salah karena tidak dapat memahami kata-kata adalah失語 atau afasia.</p>
  <p>Pilihan 4 salah karena penurunan semangat dan inisiatif lebih dekat dengan gejala depresi.</p>
  <p>Pilihan 5 salah karena tidak dapat mengenali benda di depan mata adalah失認 atau agnosia.</p>
</section>`],
  ['2017-078', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Gejalanya sering berkembang cepat.</strong></p>
  <p>仮性認知症 atau pseudodementia adalah kondisi ketika seseorang tampak seperti mengalami demensia, tetapi penyebabnya bukan demensia primer.</p>
  <p>Kondisi ini dapat muncul karena depresi, stres berat yang berkepanjangan, trauma psikologis, atau gangguan psikiatri lain.</p>
  <p>Pada pseudodementia akibat depresi, gejala dapat muncul dan berkembang relatif cepat.</p>
  <p>Berbeda dari demensia degeneratif, gangguan ini dapat membaik jika depresi atau penyebab dasarnya ditangani, misalnya melalui konseling atau obat antidepresan.</p>
  <p>Karena itu, ciri yang paling sesuai adalah perkembangan gejala yang cepat.</p>
</section>`],
  ['2017-079', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Sulit mandiri dalam memasak.</strong></p>
  <p>Pada Alzheimer ringan, gejala yang sering muncul adalah gangguan ingatan, gangguan orientasi, dan penurunan kemampuan menilai.</p>
  <p>Memasak membutuhkan banyak proses berpikir: memilih bahan, menentukan urutan kerja, menakar bumbu, menyalakan dan mematikan api, serta memastikan makanan matang dengan aman.</p>
  <p>Ketika kemampuan menilai dan mengatur urutan menurun, memasak menjadi sulit dilakukan secara mandiri.</p>
  <p>Jalan kecil-kecil lebih khas pada Parkinson. Gangguan menelan, inkontinensia urine, dan kesulitan mandi biasanya lebih sering muncul pada tahap yang lebih lanjut atau pada kondisi lain.</p>
  <p>Karena yang ditanya adalah Alzheimer ringan, pilihan 4 paling mungkin.</p>
</section>`],
  ['2017-080', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Pada tahap awal dapat merasa pusing.</strong></p>
  <p>Demensia vaskular terjadi karena gangguan aliran darah di otak.</p>
  <p>Karena aliran darah terganggu, pada tahap awal dapat muncul gejala seperti pusing atau rasa melayang.</p>
  <p>Pilihan 1 salah karena demensia vaskular lebih banyak ditemukan pada laki-laki dibanding perempuan.</p>
  <p>Pilihan 2 salah karena demensia vaskular dapat muncul setelah stroke dan gejalanya bisa memburuk secara mendadak atau bertahap seperti anak tangga.</p>
  <p>Pilihan 3 kurang tepat karena dibanding Alzheimer, kepribadian pada demensia vaskular sering relatif lebih terjaga.</p>
  <p>Pilihan 5 salah karena demensia vaskular dapat terlihat sejak usia初老期, sekitar usia 50-an, bukan terutama setelah 85 tahun.</p>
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
console.log(`Updated ${updated} explanations for 2017 batch 071-080.`);
