import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2015-091', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Saat menyampaikan sesuatu, gunakan bukan hanya kata-kata, tetapi juga gesture dan gambar.</strong></p>
  <p>Orang dengan disabilitas intelektual sering lebih mudah memahami informasi visual daripada hanya penjelasan lisan.</p>
  <p>Karena itu, saat memberi informasi,介護福祉職 sebaiknya memakai kata sederhana, gesture, gambar, kartu, atau contoh langsung.</p>
  <p>Pilihan 1 salah karena keputusan tentang本人 tidak boleh dibuat di tempat yang tidak melibatkan本人.</p>
  <p>Pilihan 2 salah karena orang dewasa dengan disabilitas intelektual tetap harus diperlakukan sebagai orang dewasa, bukan seperti anak kecil.</p>
  <p>Pilihan 3 salah karena pengalaman gagal tidak selalu harus dicegah total. Yang penting memberi dukungan agar dapat belajar dengan aman.</p>
  <p>Pilihan 5 salah karena teguran tentang social manner perlu dilakukan segera dan konkret, bukan setelah waktu lama ketika hubungan sebab-akibat sulit dipahami.</p>
</section>`],
  ['2015-092', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memasang raised toilet seat pada toilet.</strong></p>
  <p>Pada rheumatoid arthritis, prinsip joint protection adalah mengurangi beban dan tekanan berlebihan pada sendi.</p>
  <p>Raised toilet seat membuat posisi duduk toilet lebih tinggi, sehingga lutut dan pinggul tidak perlu menekuk terlalu dalam saat duduk atau berdiri.</p>
  <p>Ini mengurangi beban sendi.</p>
  <p>Pilihan 1 salah karena gelas lebih baik dipegang dengan dua tangan agar beban tersebar.</p>
  <p>Pilihan 2 salah karena membawa barang dengan ujung jari memberi tekanan besar pada sendi jari.</p>
  <p>Pilihan 3 salah karena handle pintu bulat perlu digenggam dan diputar, sehingga membebani jari dan pergelangan. Lever handle lebih baik.</p>
  <p>Pilihan 5 salah karena bantal tinggi dapat membebani leher dan bahu. Gunakan tinggi bantal yang sesuai.</p>
</section>`],
  ['2015-093', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mengganti dorongan yang belum bisa diwujudkan menjadi tindakan yang bernilai.</strong></p>
  <p>昇華 atau sublimation adalah mekanisme adaptasi ketika dorongan atau keinginan yang sulit diwujudkan langsung dialihkan ke tindakan yang lebih diterima dan bernilai.</p>
  <p>Contohnya rasa marah dialihkan menjadi olahraga, seni, belajar, atau aktivitas sosial.</p>
  <p>Pilihan 1 adalah抑圧, yaitu menekan keinginan atau perasaan yang tidak ingin diakui.</p>
  <p>Pilihan 2 adalah同一化, yaitu mendekatkan diri pada tokoh, status, atau kelompok tertentu untuk meningkatkan rasa nilai diri.</p>
  <p>Pilihan 3 adalah合理化, yaitu memberi alasan yang terdengar masuk akal untuk membenarkan tindakan atau kegagalan.</p>
  <p>Pilihan 4 adalah退行, yaitu kembali ke perilaku tahap perkembangan lebih awal untuk melindungi diri dari stres.</p>
</section>`],
  ['2015-094', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mencegah kenaikan berat badan.</strong></p>
  <p>Upper limb lymphedema terjadi ketika aliran limfa terganggu sehingga lengan membengkak.</p>
  <p>Kenaikan berat badan dapat memperburuk edema dan membuat aliran limfa semakin terganggu.</p>
  <p>Karena itu, menjaga berat badan adalah bagian dari perawatan sehari-hari.</p>
  <p>Pilihan 1 salah karena berkebun tanpa sarung tangan meningkatkan risiko luka dan infeksi pada sisi yang mengalami edema.</p>
  <p>Pilihan 3 salah karena tekanan darah sebaiknya tidak diukur pada sisi患側 yang mengalami lymphedema.</p>
  <p>Pilihan 4 salah karena sauna atau panas berlebihan dapat memperburuk pembengkakan.</p>
  <p>Pilihan 5 salah karena pakaian dalam yang ketat menekan aliran limfa dan dapat memperburuk edema.</p>
</section>`],
  ['2015-095', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menyarankan penggunaan指定一般相談支援事業者.</strong></p>
  <p>Dさん memiliki disabilitas intelektual, ADL mandiri, tetapi membutuhkan bantuan untuk pekerjaan rumah dan pengelolaan uang.</p>
  <p>Ia ingin keluar dari fasilitas dan mencoba hidup di masyarakat.</p>
  <p>指定一般相談支援事業者 menyediakan地域移行支援 dan地域定着支援 untuk membantu penyandang disabilitas pindah dari fasilitas ke kehidupan地域.</p>
  <p>Karena itu, layanan ini paling sesuai.</p>
  <p>Pilihan 2 salah karena発達障害者支援センター untuk developmental disabilities, sedangkan soal menyebut intellectual disability.</p>
  <p>Pilihan 3 salah karena行動援護 untuk orang yang membutuhkan dukungan karena risiko perilaku saat bergerak; Dさん ADL mandiri.</p>
  <p>Pilihan 4 salah karena Dさん mengatakan tidak bisa bekerja, sehingga就労移行支援 bukan langkah utama saat ini.</p>
  <p>Pilihan 5 salah karena地域包括支援センター terutama untuk lansia dalam介護保険, bukan kasus Dさん usia 38 tahun ini.</p>
</section>`],
  ['2015-096', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Public health nurse memberi konsultasi pengasuhan anak.</strong></p>
  <p>Eさん mengalami hemiplegia dan higher brain dysfunction setelah cerebral hemorrhage saat melahirkan, sambil merawat bayi.</p>
  <p>保健師 berperan memberi konsultasi kesehatan ibu-anak, parenting, perkembangan bayi, dan dukungan kesehatan masyarakat.</p>
  <p>Karena itu, konsultasi pengasuhan anak oleh保健師 paling tepat.</p>
  <p>Pilihan 1 salah karena社会福祉主事 tidak menyediakan home help service secara langsung.</p>
  <p>Pilihan 3 salah karena身体障害者福祉司 memberi konsultasi dan guidance untuk penyandang disabilitas fisik; therapeutic exercise adalah peran PT.</p>
  <p>Pilihan 4 salah karena知的障害者福祉司 bukan pihak yang mengajukan mental disability certificate, dan申請 pada dasarnya dilakukan本人 atau wali.</p>
  <p>Pilihan 5 salah karena care manager介護保険 tidak membuatサービス等利用計画 untuk kasus ini; usia Eさん juga bukan対象介護保険 umum.</p>
</section>`],
  ['2015-097', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memori memiliki tiga proses: encoding, retention, dan recall.</strong></p>
  <p>記銘 adalah memasukkan atau merekam informasi ke dalam otak.</p>
  <p>保持 adalah menyimpan informasi tersebut.</p>
  <p>想起 adalah mengingat kembali informasi yang sudah disimpan.</p>
  <p>Pilihan 1 salah karena short-term memory memiliki kapasitas terbatas, bukan dapat menyimpan informasi sangat banyak.</p>
  <p>Pilihan 3 salah karena procedural memory adalah memori keterampilan atau cara melakukan sesuatu, seperti bersepeda atau berenang.</p>
  <p>Pilihan 4 salah karena episodic memory adalah memori pengalaman pribadi, bukan pengetahuan umum.</p>
  <p>Pilihan 5 salah karena proses memori sangat berkaitan dengan hippocampus, bukan midbrain sebagai pusat utama.</p>
</section>`],
  ['2015-098', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Hip flexion - iliopsoas.</strong></p>
  <p>腸腰筋 atau iliopsoas adalah otot utama untuk menekuk hip joint, yaitu股関節屈曲.</p>
  <p>Pilihan 1 salah karena shoulder abduction terutama dilakukan oleh deltoid, bukan biceps brachii.</p>
  <p>Pilihan 2 salah karena wrist flexion terutama dilakukan oleh otot flexor di forearm, bukan triceps brachii.</p>
  <p>Pilihan 4 salah karena hip extension terutama dilakukan oleh gluteus maximus, bukan rectus abdominis.</p>
  <p>Pilihan 5 perlu hati-hati dengan istilah. Jika伸展 pada ankle yang dimaksud adalah dorsiflexion, otot utamanya adalah tibialis anterior, bukan triceps surae.</p>
  <p>Triceps surae lebih dikenal untuk plantar flexion, yaitu gerakan berjinjit.</p>
</section>`],
  ['2015-099', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Jari kaki atau足趾.</strong></p>
  <p>Pada diabetes mellitus, kaki perlu diamati dengan sangat hati-hati.</p>
  <p>Diabetes dapat menyebabkan neuropathy sehingga rasa nyeri atau luka di kaki tidak terasa.</p>
  <p>Sirkulasi darah juga dapat memburuk, sehingga luka kecil sulit sembuh dan dapat berkembang menjadi infeksi serius.</p>
  <p>Karena kaki sering tertutup kaus kaki atau sepatu, luka mudah terlambat ditemukan.</p>
  <p>Dalam bantuan berpakaian dan perawatan diri,介護福祉職 perlu melihat apakah ada luka, kemerahan, bengkak, perubahan warna, atau masalah pada kuku kaki.</p>
  <p>Rambut, telinga, hidung, dan jari tangan juga bisa diamati, tetapi pada diabetes bagian yang paling penting dalam pilihan ini adalah足趾.</p>
</section>`],
  ['2015-100', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Pressure ulcer atau褥瘡.</strong></p>
  <p>廃用症候群 disebut juga生活不活発病, yaitu penurunan fungsi tubuh dan mental akibat terlalu lama tidak bergerak atau tirah baring.</p>
  <p>Jika seseorang lama berbaring, tekanan terus-menerus pada kulit dan jaringan dapat menimbulkan pressure ulcer atau褥瘡.</p>
  <p>Pilihan 1 salah karena yang terjadi adalah muscle atrophy atau筋萎縮, bukan muscle hypertrophy.</p>
  <p>Pilihan 2 salah karena pada廃用症候群 dapat terjadi orthostatic hypotension, bukan hipertensi sebagai gejala khas.</p>
  <p>Pilihan 3 kurang tepat karena penurunan fungsi jantung akibat tidak aktif lebih berkaitan dengan mudah lelah dan perubahan toleransi aktivitas; pilihan yang jelas sebagai廃用症候群 adalah褥瘡.</p>
  <p>Pilihan 5 salah karena gangguan mental yang dapat terjadi lebih berupa depression atau delirium, bukan mania.</p>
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
console.log(`Updated ${updated} explanations for 2015 batch 091-100.`);
