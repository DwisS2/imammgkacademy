import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = new Map([
  ['2021-091', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 頸髄（C7）.</strong></p>
  <p>Soal ini menanyakan level tertinggi cedera medula spinalis lengkap yang memungkinkanプッシュアップ.</p>
  <p><strong>Intinya:</strong>プッシュアップ membutuhkan kekuatan lengan, terutama ekstensi siku/trisep. Fungsi ini mulai memungkinkan pada sekitarC7.</p>
  <p><strong>Pilihan 1 salah.</strong> C1-C3 sangat tinggi, biasanya membutuhkan bantuan total dan dukungan pernapasan.</p>
  <p><strong>Pilihan 2 benar.</strong> PadaC7, fungsi lengan cukup untuk melakukan push-up dan banyak aktivitas sehari-hari dengan sebagian bantuan sampai hampir mandiri.</p>
  <p><strong>Pilihan 3 salah.</strong> 胸髄 berada lebih rendah, tentu fungsi lengan lebih baik, tetapi soal menanyakan “最上位”, yaitu level paling tinggi yang masih memungkinkan.</p>
  <p><strong>Pilihan 4 salah.</strong> 腰髄 juga lebih rendah dari C7, bukan level tertinggi.</p>
  <p><strong>Pilihan 5 salah.</strong> 仙髄 lebih rendah lagi, bukan jawaban untuk “最上位”.</p>
  <p><strong>Kesimpulan:</strong> push-up pada cedera spinal lengkap mulai menjadi mungkin sekitarC7. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-092', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Terjadi degenerasi pada serabut otot.</strong></p>
  <p>Soal ini membahas病態筋ジストロフィー.</p>
  <p><strong>Intinya:</strong>筋ジストロフィー adalah penyakit otot herediter yang menyebabkan kerusakan dan degenerasi serabut otot secara progresif.</p>
  <p><strong>Pilihan 1 salah.</strong> Degenerasi retina bukan病態 utama筋ジストロフィー.</p>
  <p><strong>Pilihan 2 salah.</strong> Degenerasi saraf motorik lebih terkait penyakit neuron motorik, bukan筋ジストロフィー.</p>
  <p><strong>Pilihan 3 salah.</strong> Penyebabnya bukan utama karena autoimun.</p>
  <p><strong>Pilihan 4 salah.</strong> Lesi pada substantia nigra otak tengah berkaitan denganパーキンソン病.</p>
  <p><strong>Pilihan 5 benar.</strong> Pada筋ジストロフィー, serabut otot mengalami degenerasi dan nekrosis berulang.</p>
  <p><strong>Kesimpulan:</strong> kata kunci筋ジストロフィー adalah kerusakan筋線維. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-093', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Melakukan kata-kata kasar berat atau respons penolakan yang sangat kuat.</strong></p>
  <p>Soal ini menanyakan心理的虐待 dalam障害者虐待防止法.</p>
  <p><strong>Intinya:</strong>虐待 dibagi menjadi beberapa jenis:身体的,性的,心理的,ネグレクト, dan経済的. Pilihan harus cocok dengan jenisnya.</p>
  <p><strong>Pilihan 1 salah.</strong> Kekerasan yang berisiko menimbulkan luka fisik adalah身体的虐待.</p>
  <p><strong>Pilihan 2 salah.</strong> Perbuatan cabul adalah性的虐待.</p>
  <p><strong>Pilihan 3 benar.</strong> 暴言 yang berat dan sikap penolakan yang sangat kuat menyakiti mental, sehingga termasuk心理的虐待.</p>
  <p><strong>Pilihan 4 salah.</strong> Pengurangan makan ekstrem atau membiarkan lama termasuk介護・世話の放棄, yaituネグレクト.</p>
  <p><strong>Pilihan 5 salah.</strong> Menggunakan atau membuang harta secara tidak adil termasuk経済的虐待.</p>
  <p><strong>Kesimpulan:</strong> psikologis berarti serangan pada perasaan dan martabat, seperti暴言 dan penolakan ekstrem. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-094', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Sering terlihat gejala seperti sesak napas dan napas pendek.</strong></p>
  <p>Soal ini membahas orang dengan心臓機能障害.</p>
  <p><strong>Intinya:</strong> jika fungsi jantung terganggu, saat aktivitas jantung mudah terbebani dan dapat muncul息切れ atau呼吸困難.</p>
  <p><strong>Pilihan 1 salah.</strong> Pembatasan garam sering diperlukan untuk mengurangi beban jantung dan mencegah retensi cairan.</p>
  <p><strong>Pilihan 2 benar.</strong> 呼吸困難 dan息切れ sering muncul karena jantung tidak mampu memenuhi kebutuhan tubuh saat aktivitas.</p>
  <p><strong>Pilihan 3 salah.</strong> Tidak harus menghindari semua外出. Aktivitas dan keluar rumah dapat dilakukan dalam batas aman sesuai kondisi.</p>
  <p><strong>Pilihan 4 salah.</strong> Penggunaペースメーカー dapat menjadi対象交付身体障害者手帳 sesuai tingkat gangguan.</p>
  <p><strong>Pilihan 5 salah.</strong> Stres mental dapat memengaruhi saraf otonom dan memperburuk gejala jantung.</p>
  <p><strong>Kesimpulan:</strong> pada心臓機能障害, perhatikan sesak, lelah, aktivitas, garam, dan stres. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-095', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mengenalkanペアレント・メンター yang berada pada posisi serupa.</strong></p>
  <p>Soal ini membahas dukungan untuk ibu dari anak dengan発達障害 yang merasa sendirian dan kehilangan percaya diri.</p>
  <p><strong>Intinya:</strong> ibu sudah berusaha memahami anaknya, tetapi butuh orang yang bisa memahami pengalaman serupa dan menjadi tempat相談.</p>
  <p><strong>Pilihan 1 salah.</strong> Membujuk agar menerima keadaan terdengar memaksa. Ibu justru sudah berusaha menerima dan memahami.</p>
  <p><strong>Pilihan 2 salah.</strong> レスパイトケア bisa berguna untuk istirahat, tetapi dalam kasus ini kebutuhan utama adalah dukungan相談 dari orang yang memahami pengalaman yang sama.</p>
  <p><strong>Pilihan 3 benar.</strong> ペアレントメンター adalah orang tua dari anak dengan発達障害 yang mendapat pelatihan untuk mendukung orang tua lain. Ini cocok untuk ibu yang merasa sendirian.</p>
  <p><strong>Pilihan 4 salah.</strong> Memperkuat支援 untuk Eさん penting, tetapi tidak langsung menjawab kesulitan psikologis ibu.</p>
  <p><strong>Pilihan 5 salah.</strong> 介護支援専門員 membuatケアプラン untuk orang yang membutuhkan介護, tidak sesuai untuk kasus anak ini.</p>
  <p><strong>Kesimpulan:</strong> saat orang tua merasa sendirian, dukungan peer sepertiペアレントメンター sangat tepat. Jadi jawaban yang benar adalah pilihan 3.</p>
</section>`],
  ['2021-096', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Televisi.</strong></p>
  <p>Soal ini menanyakan sarana informasi harian dengan persentase tertinggi pada pemegang身体障害者手帳 dalam survei 2016.</p>
  <p><strong>Intinya:</strong> dalam data tersebut, televisi menjadi sumber informasi harian paling banyak digunakan.</p>
  <p><strong>Pilihan 1 salah.</strong> Keluarga, teman, dan介助者 adalah sumber penting, tetapi persentasenya di bawah televisi.</p>
  <p><strong>Pilihan 2 salah.</strong> パソコン digunakan sebagian orang, tetapi bukan yang paling tinggi.</p>
  <p><strong>Pilihan 3 salah.</strong> 携帯電話 juga digunakan, tetapi bukan urutan pertama dalam data ini.</p>
  <p><strong>Pilihan 4 benar.</strong> Televisi memiliki persentase tertinggi sebagai sarana informasi harian.</p>
  <p><strong>Pilihan 5 salah.</strong> Radio juga menjadi sumber informasi, tetapi tidak setinggi televisi.</p>
  <p><strong>Kesimpulan:</strong> untuk survei ini, kata kuncinya adalah “日常的な情報入手手段 paling tinggi = テレビ”. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-097', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Pengalaman penyebab trauma teringat kembali berulang-ulang.</strong></p>
  <p>Soal ini membahasPTSD atau心的外傷後ストレス障害.</p>
  <p><strong>Intinya:</strong> PTSD terjadi setelah pengalaman traumatis besar. Gejalanya termasuk flashback, menghindari hal yang mengingatkan trauma, dan perubahan suasana hati.</p>
  <p><strong>Pilihan 1 benar.</strong> Pengalaman traumatis yang muncul kembali berulang adalah gejala khas PTSD.</p>
  <p><strong>Pilihan 2 salah.</strong> Untuk diagnosis PTSD, gejala berlangsung lebih dari 1 bulan. Jika dalam 1 bulan, pertimbangannya bisa berbeda.</p>
  <p><strong>Pilihan 3 salah.</strong> Penyebab PTSD biasanya peristiwa traumatis berat, bukan kejadian kecil biasa.</p>
  <p><strong>Pilihan 4 salah.</strong> 被害妄想 bukan ciri utama PTSD.</p>
  <p><strong>Pilihan 5 salah.</strong> Mood meninggi bukan ciri utama. PTSD lebih sering berkaitan dengan ketakutan, tegang, menghindar, atau mood menurun.</p>
  <p><strong>Kesimpulan:</strong> PTSD = trauma besar yang terus muncul kembali dalam ingatan. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-098', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Pusat pengaturan suhu tubuh berada di hipotalamus.</strong></p>
  <p>Soal ini membahas体温 pada orang sehat.</p>
  <p><strong>Intinya:</strong> suhu tubuh dipengaruhi usia, waktu, bagian tubuh yang diukur, lingkungan, dan pusat pengaturan di視床下部.</p>
  <p><strong>Pilihan 1 salah.</strong> Suhu tubuh lansia umumnya lebih rendah dibanding anak-anak.</p>
  <p><strong>Pilihan 2 salah.</strong> Suhu tubuh paling rendah biasanya dini hari atau pagi awal, bukan paling tinggi.</p>
  <p><strong>Pilihan 3 salah.</strong> Suhu aksila atau腋窩温 biasanya lebih rendah daripada口腔温.</p>
  <p><strong>Pilihan 4 benar.</strong> 体温調節中枢 berada di視床下部, yaitu bagian hipotalamus.</p>
  <p><strong>Pilihan 5 salah.</strong> Suhu tubuh dipengaruhi lingkungan, aktivitas, pakaian, dan suhu udara.</p>
  <p><strong>Kesimpulan:</strong> pusat kontrol suhu tubuh adalah視床下部. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-099', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Ucapan menjadi lebih jelas.</strong></p>
  <p>Soal ini menanyakan pengaruh penggunaan義歯.</p>
  <p><strong>Intinya:</strong> gigi palsu bukan hanya untuk makan.義歯 juga membantu bentuk mulut dan posisi lidah saat berbicara, sehingga ucapan bisa lebih jelas.</p>
  <p><strong>Pilihan 1 salah.</strong> Penggunaan義歯 tidak otomatis meningkatkan jumlah produksi air liur.</p>
  <p><strong>Pilihan 2 benar.</strong> Dengan gigi palsu yang sesuai, artikulasi dan pengucapan dapat menjadi lebih jelas.</p>
  <p><strong>Pilihan 3 salah.</strong> 義歯 yang cocok tidak bertujuan memperburuk gerakan lidah.</p>
  <p><strong>Pilihan 4 salah.</strong> Gigi palsu yang sesuai justru membantu menopang area sekitar mulut, bukan menambah keriput sebagai efek utama.</p>
  <p><strong>Pilihan 5 salah.</strong> Penurunan味覚 bukan efek tepat yang ditanyakan sebagai manfaat義歯.</p>
  <p><strong>Kesimpulan:</strong> manfaat義歯 termasuk membantu makan dan memperjelas bicara. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-100', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Sekitar 15%.</strong></p>
  <p>Soal ini menanyakan penurunan筋力 setelah安静臥床 selama 1 minggu.</p>
  <p><strong>Intinya:</strong> tirah baring terus-menerus cepat menurunkan kekuatan otot. Ini menjadi dasar pentingnya離床 dan aktivitas sesuai kemampuan.</p>
  <p><strong>Pilihan 1 salah.</strong> 1% terlalu kecil untuk penurunan kekuatan otot setelah satu minggu bed rest.</p>
  <p><strong>Pilihan 2 salah.</strong> 5% masih lebih rendah dari angka yang umum digunakan.</p>
  <p><strong>Pilihan 3 benar.</strong> Dalam 1 minggu安静臥床,筋力 dapat turun sekitar 10-15%, sehingga pilihan 15% paling tepat.</p>
  <p><strong>Pilihan 4 salah.</strong> 30% terlalu tinggi untuk patokan 1 minggu dalam soal ini.</p>
  <p><strong>Pilihan 5 salah.</strong> 50% lebih dekat dengan penurunan setelah beberapa minggu, bukan 1 minggu.</p>
  <p><strong>Kesimpulan:</strong> bed rest 1 minggu dapat menurunkan otot sekitar 10-15%. Jadi jawaban yang tepat adalah pilihan 3.</p>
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
console.log(`Updated ${updated} explanations for 2021 batch 091-100.`);
