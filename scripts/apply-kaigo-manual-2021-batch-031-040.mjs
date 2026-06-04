import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = new Map([
  ['2021-031', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mendengarkan pendapat pengguna dan keluarga masing-masing.</strong></p>
  <p>Soal ini membahas cara介護福祉職 menyesuaikan keinginan pengguna dan keluarga ketika keduanya bertentangan.</p>
  <p><strong>Intinya:</strong>介護福祉職 tidak boleh langsung memihak salah satu pihak. Pertama-tama, dengarkan keinginan dan alasan dari kedua sisi.</p>
  <p><strong>Pilihan 1 salah.</strong> Diam sampai mereka mulai bicara sendiri tidak cukup. Jika pengguna sulit menyampaikan pendapat,介護福祉職 perlu membantu agar pendapatnya bisa keluar.</p>
  <p><strong>Pilihan 2 salah.</strong> Membujuk keluarga agar mengikuti pengguna terdengar memihak dan memaksa. Yang dibutuhkan adalah調整, bukan説得 sepihak.</p>
  <p><strong>Pilihan 3 benar.</strong> Mendengarkan pendapat pengguna dan keluarga masing-masing adalah dasar untuk memahami masalah dan mencari titik tengah.</p>
  <p><strong>Pilihan 4 salah.</strong> Mengurangi beban keluarga memang penting, tetapi jika hanya itu tujuannya, keinginan pengguna bisa terabaikan.</p>
  <p><strong>Pilihan 5 salah.</strong> Masalah seperti ini sering perlu相談 dengan職種 lain. Menyelesaikan sendiri tanpa koordinasi tidak tepat.</p>
  <p><strong>Kesimpulan:</strong> saat keinginan pengguna dan keluarga berbeda, langkah awal adalah mendengar keduanya secara adil. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-032', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menggunakan gambar atau foto untuk menarik respons.</strong></p>
  <p>Soal ini menanyakan cara komunikasi dengan orang yang memiliki運動性失語症 atau motor aphasia.</p>
  <p><strong>Intinya:</strong> pada運動性失語症, orang relatif bisa memahami arti kata, tetapi sulit mengeluarkan kata-kata. Maka bantuan visual seperti gambar dan foto sangat berguna.</p>
  <p><strong>Pilihan 1 benar.</strong> Gambar dan foto mudah dipahami dan dapat membantu orang menunjukkan respons tanpa harus banyak berbicara.</p>
  <p><strong>Pilihan 2 salah.</strong> Masalahnya bukan pendengaran, jadi tidak perlu berbicara keras dan memecah kata satu bunyi demi satu bunyi.</p>
  <p><strong>Pilihan 3 salah.</strong> Bahasa isyarat biasanya digunakan untuk gangguan pendengaran. Tidak otomatis cocok untuk運動性失語症.</p>
  <p><strong>Pilihan 4 salah.</strong> 五十音表 lebih berguna pada kondisi tertentu seperti構音障害, tetapi tidak paling tepat untuk運動性失語症.</p>
  <p><strong>Pilihan 5 salah.</strong> Pertanyaan tertutup tidak harus dihindari. Karena berbicara panjang sulit, pertanyaan “ya/tidak” justru kadang membantu.</p>
  <p><strong>Kesimpulan:</strong> untuk運動性失語症, gunakan alat bantu visual agar orang bisa merespons lebih mudah. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-033', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Informasi yang diperoleh dari pihak lain juga ditulis sumber informasinya.</strong></p>
  <p>Soal ini membahas hal yang perlu diperhatikan saat menulis介護記録.</p>
  <p><strong>Intinya:</strong> catatan介護 harus akurat, jelas, dan bisa ditelusuri. Jika informasi berasal dari orang lain, tulis siapa sumbernya.</p>
  <p><strong>Pilihan 1 salah.</strong> 介護記録 sebaiknya ditulis pada hari yang sama, saat ingatan masih jelas.</p>
  <p><strong>Pilihan 2 salah.</strong> Fakta objektif dan informasi subjektif harus dibedakan. Misalnya “makan setengah porsi” berbeda dengan “tampak tidak semangat”.</p>
  <p><strong>Pilihan 3 benar.</strong> Jika informasi berasal dari keluarga, perawat, dokter, atau staf lain, sumbernya perlu ditulis agar catatan dapat dipercaya.</p>
  <p><strong>Pilihan 4 salah.</strong> Menulis hanya berdasarkan dugaan perasaan pengguna bisa menyebabkan salah paham. Catatan harus berdasarkan fakta dan ucapan yang jelas.</p>
  <p><strong>Pilihan 5 salah.</strong> Catatan tidak boleh berpusat pada pendapat介護福祉職 saja. Informasi dari職種 lain juga penting.</p>
  <p><strong>Kesimpulan:</strong>介護記録 harus faktual, cepat ditulis, dan sumber informasinya jelas. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-034', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mendengarkan sambil memastikan poin yang tidak jelas.</strong></p>
  <p>Soal ini menanyakan sikap聞き手 agar tidak terjadi perbedaan pemahaman antara pelapor dan pendengar.</p>
  <p><strong>Intinya:</strong> mendengar laporan tidak cukup hanya diam. Jika ada bagian yang belum jelas, harus dikonfirmasi.</p>
  <p><strong>Pilihan 1 salah.</strong> Sikap terlalu pasif membuat kesalahpahaman mudah terjadi. Pendengar perlu aktif memastikan isi laporan.</p>
  <p><strong>Pilihan 2 salah.</strong> Mendengar sambil menyilangkan tangan dapat memberi kesan menolak, menutup diri, atau tidak menerima.</p>
  <p><strong>Pilihan 3 salah.</strong> Mengangguk setuju saja tidak menghilangkan perbedaan pemahaman. Yang penting adalah memastikan isi.</p>
  <p><strong>Pilihan 4 benar.</strong> Dengan mengonfirmasi hal yang tidak jelas, pendengar dapat menyamakan pemahaman dengan pelapor.</p>
  <p><strong>Pilihan 5 salah.</strong> Mendengar sambil mengerjakan pekerjaan lain membuat fokus berkurang dan meningkatkan risiko salah dengar.</p>
  <p><strong>Kesimpulan:</strong> untuk laporan kerja, dengarkan aktif dan konfirmasi hal yang tidak jelas. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-035', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Meletakkan panel heater kecil tipe lantai di toilet.</strong></p>
  <p>Soal ini membahas pencegahanヒートショック pada lansia yang tinggal di rumah lama.</p>
  <p><strong>Intinya:</strong>ヒートショック terjadi karena perubahan suhu yang besar, misalnya dari ruang hangat ke toilet atau kamar mandi yang dingin. Jadi perbedaan suhu antar-ruang perlu dikurangi.</p>
  <p><strong>Pilihan 1 salah.</strong> Menurunkan suhu ruang tinggal tidak menyelesaikan masalah. Yang perlu dicegah adalah perbedaan suhu ekstrem.</p>
  <p><strong>Pilihan 2 salah.</strong> Mencerahkan lampu ruang ganti membantu penglihatan, tetapi bukan tindakan utama untuk mencegahヒートショック.</p>
  <p><strong>Pilihan 3 benar.</strong> Toilet di rumah lama sering dingin. Panel heater kecil dapat menghangatkan toilet dan mengurangi selisih suhu dengan ruang lain.</p>
  <p><strong>Pilihan 4 salah.</strong> Air 60℃ terlalu panas dan berbahaya. Risiko luka bakar tinggi.</p>
  <p><strong>Pilihan 5 salah.</strong> Sistem ventilasi 24 jam bukan langkah utama untuk mencegahヒートショック.</p>
  <p><strong>Kesimpulan:</strong> pencegahanヒートショック berfokus pada mengurangi perbedaan suhu. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-036', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Pegangan pintu geser dibuat berbentuk batang.</strong></p>
  <p>Soal ini menanyakan bentuk pintu yang aman dan mudah digunakan lansia.</p>
  <p><strong>Intinya:</strong> untuk lansia, pintu harus mudah dibuka, tidak menghalangi gerak, dan pegangannya mudah digenggam.</p>
  <p><strong>Pilihan 1 salah.</strong> Pintu toilet yang membuka ke dalam berbahaya jika pengguna jatuh di dalam, karena pintu bisa terhalang tubuh.</p>
  <p><strong>Pilihan 2 salah.</strong> 開き戸 atau pintu ayun menyulitkan pengguna tongkat karena perlu ruang gerak lebih luas saat membuka dan menutup.</p>
  <p><strong>Pilihan 3 salah.</strong> Pintu geser biasanya bergerak lebih lambat dan stabil, bukan lebih cepat.</p>
  <p><strong>Pilihan 4 salah.</strong> アコーディオンドア memiliki banyak celah, sehingga kedap udaranya rendah.</p>
  <p><strong>Pilihan 5 benar.</strong> Pegangan berbentuk batang pada pintu geser mudah digenggam oleh lansia, sehingga lebih aman dan praktis.</p>
  <p><strong>Kesimpulan:</strong> pintu yang baik untuk lansia adalah yang mudah digeser dan pegangannya mudah diraih. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-037', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Sepatu yang menutup punggung kaki dengan baik.</strong></p>
  <p>Soal ini menanyakan sepatu yang cocok untuk lansia dengan kekuatan otot tungkai menurun dan mudah tersandung.</p>
  <p><strong>Intinya:</strong> sepatu untuk lansia harus ringan, stabil, tidak mudah lepas, dan membantu mengangkat kaki saat berjalan.</p>
  <p><strong>Pilihan 1 salah.</strong> Alur sol yang dangkal membuat daya cengkeram lemah dan lebih mudah terpeleset.</p>
  <p><strong>Pilihan 2 salah.</strong> Sol yang tipis dan keras kurang menyerap benturan dan bisa membuat langkah tidak stabil.</p>
  <p><strong>Pilihan 3 salah.</strong> Jari kaki yang terlalu dikunci membuat kaki sempit dan sulit menapak dengan baik. Perlu ruang yang cukup.</p>
  <p><strong>Pilihan 4 benar.</strong> Sepatu yang menutup punggung kaki dengan baik tidak mudah lepas dan membantu kaki bergerak stabil. Ini membantu mencegah jatuh.</p>
  <p><strong>Pilihan 5 salah.</strong> Sepatu berat membuat kaki sulit diangkat dan cepat lelah, sehingga risiko tersandung meningkat.</p>
  <p><strong>Kesimpulan:</strong> untuk lansia yang mudah tersandung, pilih sepatu yang stabil, ringan, dan menutup kaki dengan baik. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-038', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Jika bisa berkumur, lakukan berkumur sebelum menyikat gigi.</strong></p>
  <p>Soal ini membahas口腔ケア untuk pengguna yang membutuhkan介護.</p>
  <p><strong>Intinya:</strong>口腔ケア harus dilakukan dengan posisi aman, alat yang sesuai, dan arah pembersihan yang mencegah tersedak atau melukai mulut.</p>
  <p><strong>Pilihan 1 benar.</strong> Jika pengguna bisa berkumur, berkumur sebelumブラッシング membantu mengangkat sisa makanan dan melembapkan mulut.</p>
  <p><strong>Pilihan 2 salah.</strong> Menyikat gigi dengan kepala mendongak ke belakang meningkatkan risiko tersedak. Kepala sebaiknya sedikit menunduk.</p>
  <p><strong>Pilihan 3 salah.</strong> Bagianクラスプ pada gigi palsu sebagian perlu dibersihkan dengan sikat khusus, tidak cukup dibilas ringan dengan air.</p>
  <p><strong>Pilihan 4 salah.</strong> Orang yang tidak punya gigi tetap perlu membersihkan mukosa mulut dengan sikat lembut atau alat yang tidak melukai.</p>
  <p><strong>Pilihan 5 salah.</strong> Membersihkan lidah dilakukan dari belakang ke depan, bukan dari depan ke belakang, agar kotoran keluar dan tidak terdorong ke dalam.</p>
  <p><strong>Kesimpulan:</strong> sebelum menyikat, berkumur jika mampu adalah langkah yang aman dan tepat. Jadi jawaban yang benar adalah pilihan 1.</p>
</section>`],
  ['2021-039', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menganjurkan melakukan pijat kelenjar ludah.</strong></p>
  <p>Soal ini membahas saran untuk orang yang mulutnya kering atauドライマウス.</p>
  <p><strong>Intinya:</strong> mulut kering membuat makan, menelan, dan berbicara menjadi sulit. Risiko誤嚥 juga bisa meningkat, sehingga produksi air liur perlu dibantu.</p>
  <p><strong>Pilihan 1 salah.</strong> Untuk merangsang air liur, rasa asam lebih efektif daripada rasa pahit yang kuat.</p>
  <p><strong>Pilihan 2 salah.</strong> Saat berbaring, bantal tetap diperlukan untuk posisi aman, misalnya dagu sedikit ditarik. Tanpa bantal bisa meningkatkan risiko誤嚥.</p>
  <p><strong>Pilihan 3 salah.</strong> Membatasi cairan justru memperburuk kekeringan. Asupan cairan perlu dijaga sesuai kondisi medis.</p>
  <p><strong>Pilihan 4 benar.</strong> 唾液腺マッサージ dapat merangsang keluarnya air liur dan membantu mengurangi kekeringan mulut.</p>
  <p><strong>Pilihan 5 salah.</strong> Pelembap gel tidak ditumpuk begitu saja di atas sisa sebelumnya. Sisa lama sebaiknya dibersihkan dulu, lalu oleskan yang baru.</p>
  <p><strong>Kesimpulan:</strong> untuk mulut kering, dukung produksi air liur dan jaga kelembapan mulut. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-040', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. A dan C.</strong></p>
  <p>Soal ini menanyakan力点 saat mengubah posisi pengguna dari仰臥位 ke側臥位.</p>
  <p><strong>Intinya:</strong>力点 adalah bagian tubuh tempat介助者 memberi tenaga agar tubuh pengguna dapat bergerak dengan efektif dan aman.</p>
  <p><strong>Pilihan 1 benar.</strong> Titik A yaitu area bahu/肩峰 dan titik C yaitu area lutut dapat menjadi titik tenaga yang efektif untuk memutar tubuh ke posisi miring.</p>
  <p><strong>Pilihan 2 salah.</strong> Titik D pada betis kurang efektif sebagai titik tenaga karena gaya tidak mudah tersampaikan untuk memutar seluruh tubuh.</p>
  <p><strong>Pilihan 3 salah.</strong> Titik B pada perut tidak tepat sebagai titik tenaga karena tidak aman dan gaya tidak tersalur dengan baik.</p>
  <p><strong>Pilihan 4 salah.</strong> Kombinasi B dan D sama-sama kurang tepat sebagai力点.</p>
  <p><strong>Pilihan 5 salah.</strong> Kombinasi B dan E juga tidak efektif untuk mengubah posisi tubuh ke側臥位.</p>
  <p><strong>Kesimpulan:</strong> saat体位変換 ke posisi miring, titik tenaga yang efektif adalah bahu dan lutut. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
]);

let updated = 0;
for (const question of questions) {
  const html = explanations.get(question.id);
  if (html) {
    question.explanationHtml = html;
    updated += 1;
  }
}

if (updated !== explanations.size) {
  throw new Error(`Expected ${explanations.size} updates, got ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2021 batch 031-040.`);
