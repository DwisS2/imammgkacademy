import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2018-051', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Sarankan membuang isi pouch ketika kotoran sudah terkumpul sekitar 1/3 sampai 1/2 pouch.</strong></p>
  <p>Pada orang dengan stoma saluran cerna, pouch tidak boleh dibiarkan terlalu penuh. Jika sudah sekitar sepertiga sampai setengah penuh, isinya perlu dibuang untuk mencegah kebocoran, bau, iritasi kulit, dan risiko infeksi.</p>
  <p><strong>Pilihan 2 salah:</strong> Pakaian sebaiknya tidak menekan area stoma. Pilih pakaian dengan bagian pinggang yang longgar. Jika memakai sabuk, ikat dengan cukup longgar.</p>
  <p><strong>Pilihan 3 salah:</strong> Olahraga ringan seperti radio taiso tidak perlu dilarang. Aktivitas yang sesuai justru dapat membantu pengeluaran.</p>
  <p><strong>Pilihan 4 salah:</strong> Orang dengan ileostomi tidak perlu membatasi cairan tanpa alasan. Pembatasan cairan dapat meningkatkan risiko dehidrasi.</p>
  <p><strong>Pilihan 5 salah:</strong> Renkon dan gobo termasuk bahan makanan yang sulit dicerna. Makanan yang sulit dicerna sebaiknya dihindari atau dibatasi.</p>
  <p><strong>Intinya:</strong> Perawatan stoma berfokus pada mencegah kebocoran, menjaga kulit, cukup cairan, dan memilih makanan yang mudah dicerna.</p>
</section>`],
  ['2018-052', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Doyo no ushi no hi - unagi kabayaki.</strong></p>
  <p>Kombinasi musim atau acara dengan makanan yang paling tepat adalah土用の丑の日 dengan unagi kabayaki. Di Jepang, pada hari ini orang sering makan belut panggang untuk menjaga stamina saat musim panas.</p>
  <p><strong>Pilihan 1 salah:</strong> Setsubun biasanya berkaitan dengan kacang atau ehomaki. Osechi adalah makanan Tahun Baru.</p>
  <p><strong>Pilihan 2 salah:</strong> Hina matsuri biasanya berkaitan dengan sakura mochi atau chirashi sushi. Kashiwa mochi adalah makanan untuk Tango no Sekku atau Hari Anak laki-laki tradisional.</p>
  <p><strong>Pilihan 3 salah:</strong> Tanabata lebih sering dikaitkan dengan somen. Nanakusa-gayu dimakan pada 7 Januari.</p>
  <p><strong>Pilihan 5 salah:</strong> Pada titik balik musim dingin atau冬至, makanan yang umum adalah labu. Chimaki sering dimakan pada Tango no Sekku.</p>
  <p><strong>Intinya:</strong> Soal ini menguji budaya makanan Jepang. Pasangan yang benar adalah Doyo no ushi no hi dengan unagi.</p>
</section>`],
  ['2018-053', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Untuk pengguna dengan osteoporosis, sarankan kacang-kacangan.</strong></p>
  <p>Kacang-kacangan mengandung isoflavon. Isoflavon diharapkan membantu mencegah keluarnya kalsium dari tulang dan mendukung kesehatan tulang.</p>
  <p><strong>Pilihan 1 salah:</strong> Pengguna yang menjalani dialisis perlu memperhatikan asupan kalium dan garam. Sayur mentah banyak mengandung kalium, sehingga harus hati-hati.</p>
  <p><strong>Pilihan 2 salah:</strong> Untuk hipertensi, asupan garam yang dianjurkan umumnya sekitar 6 gram per hari, bukan 10 gram.</p>
  <p><strong>Pilihan 4 salah:</strong> Pada diabetes, energi tidak dibagi secara berat sebelah seperti setengah kebutuhan harian di pagi hari. Pembagian makan perlu seimbang.</p>
  <p><strong>Pilihan 5 salah:</strong> Pada penyakit hati, makanan perlu memiliki energi yang tepat dan keseimbangan gizi. Tidak otomatis rendah kalori dan rendah protein.</p>
  <p><strong>Intinya:</strong> Diet penyakit harus sesuai penyakitnya. Jangan memberikan anjuran umum tanpa melihat pembatasan gizi yang diperlukan.</p>
</section>`],
  ['2018-054', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Membahas isi pengeluaran makanan bersama pengguna.</strong></p>
  <p>Koefisien Engel adalah persentase biaya makanan dalam total pengeluaran rumah tangga. Jika seseorang berkonsultasi tentang koefisien Engel, hal pertama yang perlu dilihat adalah isi dan jumlah biaya makanan.</p>
  <p><strong>Pilihan 1 salah:</strong> Biaya tempat tinggal bukan fokus koefisien Engel.</p>
  <p><strong>Pilihan 3 salah:</strong> Biaya listrik, gas, dan air bukan bagian dari koefisien Engel.</p>
  <p><strong>Pilihan 4 salah:</strong> Biaya pergaulan atau sosial bukan fokus koefisien Engel.</p>
  <p><strong>Pilihan 5 salah:</strong> Biaya pendidikan, budaya, atau hiburan juga bukan fokus koefisien Engel.</p>
  <p><strong>Intinya:</strong> Koefisien Engel selalu berkaitan dengan biaya makanan dalam rumah tangga.</p>
</section>`],
  ['2018-055', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Pakaian yang jahitannya lepas atau robek diperbaiki dulu sebelum dicuci.</strong></p>
  <p>Jika pakaian yang robek langsung dicuci, kerusakannya bisa semakin melebar. Karena itu, bagian yang lepas atau robek sebaiknya diperbaiki sebelum dicuci.</p>
  <p><strong>Pilihan 2 salah:</strong> Untuk mencegah luntur, pakaian dipisahkan berdasarkan mudah luntur atau tidak, bukan hanya berdasarkan jenis bahan.</p>
  <p><strong>Pilihan 3 salah:</strong> Cashmere tidak boleh direndam dengan pemutih klorin. Bahan ini mudah rusak.</p>
  <p><strong>Pilihan 4 salah:</strong> Resleting sebaiknya ditutup sebelum dicuci agar pakaian tidak mudah rusak.</p>
  <p><strong>Pilihan 5 salah:</strong> Velcro atau perekat kain sebaiknya ditutup saat dicuci. Jika dibiarkan terbuka, daya rekatnya bisa menurun atau menempel ke kain lain.</p>
  <p><strong>Intinya:</strong> Mencuci pakaian bukan hanya soal bersih, tetapi juga menjaga agar pakaian tidak rusak.</p>
</section>`],
  ['2018-056', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menganjurkan berjalan-jalan pada sore hari.</strong></p>
  <p>Untuk pengguna yang siang dan malamnya terbalik, aktivitas pada siang atau sore hari perlu ditingkatkan. Aktivitas yang sesuai membantu tubuh lebih mudah tidur pada malam hari.</p>
  <p><strong>Pilihan 1 salah:</strong> Makan kapan saja sesuai keinginan akan membuat ritme hidup semakin tidak teratur.</p>
  <p><strong>Pilihan 2 salah:</strong> Tidur siang lebih dari 1 jam dapat membuat pengguna semakin sulit tidur pada malam hari.</p>
  <p><strong>Pilihan 4 salah:</strong> Mandi air panas tepat sebelum tidur tidak tepat. Idealnya mandi selesai sekitar 30 sampai 60 menit sebelum tidur, dengan suhu sekitar 38 sampai 40 derajat.</p>
  <p><strong>Pilihan 5 salah:</strong> Menonton TV sampai mengantuk dapat mengganggu ritme hidup. Cahaya kuat dari layar juga bisa merangsang otak dan membuat sulit tidur.</p>
  <p><strong>Intinya:</strong> Atasi siang-malam terbalik dengan ritme hidup teratur, aktivitas siang/sore, dan lingkungan malam yang tenang.</p>
</section>`],
  ['2018-057', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memasang pegangan atau handrail pada tempat tidur.</strong></p>
  <p>Pada Parkinson stadium Hoehn-Yahr 3, keseimbangan mulai buruk dan gangguan berjalan terlihat. Pegangan di tempat tidur membantu pengguna menjaga keseimbangan saat bergerak dan mencegah jatuh.</p>
  <p><strong>Pilihan 1 salah:</strong> Tinggi tempat tidur harus disesuaikan dengan pengguna, bukan dengan pengasuh.</p>
  <p><strong>Pilihan 3 salah:</strong> Kasur yang membuat tubuh tenggelam menyulitkan gerakan. Untuk Parkinson, kasur dengan kekerasan yang cukup lebih sesuai.</p>
  <p><strong>Pilihan 4 salah:</strong> Matras empuk di lantai sisi tempat tidur dapat membuat berdiri dan berjalan tidak stabil, sehingga meningkatkan risiko jatuh.</p>
  <p><strong>Pilihan 5 salah:</strong> Bantal tidak boleh membuat leher terlalu menekuk ke depan. Posisi leher sebaiknya netral agar napas tidak terganggu dan kontraktur bisa dicegah.</p>
  <p><strong>Intinya:</strong> Lingkungan tidur pada Parkinson harus mendukung gerak yang aman dan mencegah jatuh.</p>
</section>`],
  ['2018-058', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Saat tidur, posisikan semi-Fowler.</strong></p>
  <p>Semi-Fowler adalah posisi telentang dengan tubuh bagian atas dinaikkan sekitar 20 sampai 30 derajat dan lutut serta pinggul sedikit ditekuk. Posisi ini membantu diafragma turun, paru-paru lebih mudah mengembang, dan napas menjadi lebih ringan.</p>
  <p><strong>Pilihan 1 salah:</strong> Berendam sampai bahu sebelum tidur memberi beban besar pada jantung, sehingga tidak tepat untuk pengguna dengan gagal jantung.</p>
  <p><strong>Pilihan 2 salah:</strong> Makan 30 menit sebelum tidur memberi beban pada sistem pencernaan.</p>
  <p><strong>Pilihan 3 salah:</strong> Karena gejala gagal jantung sedang memburuk, tidak tepat meminta Dさん kembali berjalan 1 jam setiap hari seperti dulu.</p>
  <p><strong>Pilihan 5 salah:</strong> Membuka tirai saat bangun membantu terjaga, tetapi bukan dukungan langsung untuk tidur nyenyak. Pada kondisi ini, masalah utamanya adalah sesak saat berbaring.</p>
  <p><strong>Intinya:</strong> Pada gagal jantung dengan sesak saat berbaring, posisi tidur yang memudahkan napas lebih penting daripada memaksa aktivitas.</p>
</section>`],
  ['2018-059', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mengusulkan hal yang bisa dilakukan keluarga untuk pengguna.</strong></p>
  <p>Pada perawatan akhir hayat, bentuk dukungan yang membuat pengguna dan keluarga merasa dapat menerima keadaan sangat penting. Memberi tahu keluarga hal yang masih bisa mereka lakukan untuk pengguna juga membantu perawatan psikologis keluarga yang akan melepas kepergian orang tersebut.</p>
  <p><strong>Pilihan 1 salah:</strong> Meminta keluarga datang setiap hari bersifat memaksa dan tidak tepat.</p>
  <p><strong>Pilihan 3 salah:</strong> Pada fase akhir hayat, informasi yang teliti dan berkelanjutan justru diperlukan karena kondisi dapat berubah kapan saja.</p>
  <p><strong>Pilihan 4 salah:</strong> Tidak tepat menyarankan keluarga agar tidak mengekspresikan emosi. Setiap keluarga memiliki perasaan masing-masing.</p>
  <p><strong>Pilihan 5 salah:</strong> Public space adalah ruang bersama. Menggunakannya untuk situasi ini kurang mempertimbangkan pengguna lain.</p>
  <p><strong>Intinya:</strong> Dukungan kepada keluarga bukan dengan memaksa, tetapi dengan memberi pilihan bermakna agar mereka bisa terlibat sesuai kemampuan.</p>
</section>`],
  ['2018-060', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Jika memakai kimono, ikat tali obi dengan simpul vertikal.</strong></p>
  <p>Dalam perawatan setelah meninggal, jika jenazah mengenakan kimono, tali obi diikat dengan simpul vertikal. Simpul ini berbeda dari simpul sehari-hari dan memiliki makna agar kesedihan atau kemalangan tidak berlanjut.</p>
  <p><strong>Pilihan 1 salah:</strong> Gigi palsu tidak dilepas begitu saja. Gigi palsu dapat membantu menjaga bentuk wajah agar tetap rapi.</p>
  <p><strong>Pilihan 2 salah:</strong> Pakaian sebaiknya menggunakan pakaian yang diinginkan almarhum semasa hidup atau yang disiapkan keluarga, bukan ditentukan fasilitas.</p>
  <p><strong>Pilihan 3 salah:</strong> Untuk kimono jenazah, susunannya bukan右前, tetapi左前.</p>
  <p><strong>Pilihan 5 salah:</strong> Perawatan setelah meninggal dilakukan setelah keluarga memiliki waktu untuk berpamitan, bukan otomatis menunggu 3 jam.</p>
  <p><strong>Intinya:</strong> Perawatan jenazah harus menjaga martabat orang yang meninggal dan menghormati keluarga serta adat yang berlaku.</p>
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
console.log(`Updated ${updated} explanations for 2018 batch 051-060.`);
