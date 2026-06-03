import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const explanations = {
  '2024-091': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Di dalam bak mandi, stabilkan posisi dengan mendorong dinding bak menggunakan kaki.</strong></p>
  <p>Soal ini menanyakan nasihat aman saat mandi untuk pengguna layanan dengan hemiplegia kanan.</p>
  <p>Di kamar mandi, risiko jatuh tinggi karena lantai licin. Selain itu, saat tubuh berada di dalam air, gaya apung membuat tubuh lebih mudah melayang dan kehilangan keseimbangan.</p>
  <p>Pada hemiplegia, prinsipnya adalah masuk ke bak dari sisi sehat. Jika sisi kanan lumpuh, sisi sehatnya adalah kiri.</p>
  <p>Di dalam bak, mendorong dinding bak dengan kaki membantu tubuh tetap stabil dan tidak mudah meluncur.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena pada hemiplegia kanan, masuk bak sebaiknya dari kaki kiri yang sehat, bukan kaki kanan yang lumpuh.</p>
  <p>Pilihan 2 salah karena saat masuk ke air, lebih aman menggunakan pegangan daripada bertumpu pada lutut kiri.</p>
  <p>Pilihan 4 salah karena bersandar ke dinding belakang sambil meluruskan kaki bisa membuat tubuh tergelincir dan tenggelam.</p>
  <p>Pilihan 5 salah karena berdiri lurus ke atas dari bak mandi membutuhkan tenaga besar dan tidak stabil. Lebih tepat berdiri sambil berpegangan dan memindahkan pusat berat ke depan.</p>
  <p>Jadi, saat mandi di bak, perhatikan <strong>sisi sehat, pegangan, gaya apung, dan kestabilan posisi tubuh</strong>.</p>
</section>`.trim(),

  '2024-092': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memastikan telapak kaki menyentuh dasar wadah foot bath.</strong></p>
  <p>Soal ini menanyakan cara melakukan足浴 atau rendam kaki pada posisi duduk di kursi.</p>
  <p>Foot bath membantu menjaga kebersihan, menghangatkan tubuh, dan memberi efek relaksasi. Namun, posisi tubuh tetap harus aman dan stabil.</p>
  <p>Jika telapak kaki menyentuh dasar wadah, posisi duduk menjadi lebih stabil dan pengguna layanan merasa lebih aman.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena foot bath hanya merendam bagian bawah lutut. Untuk menjaga rasa malu dan kenyamanan, celana cukup digulung, tidak perlu dilepas seluruhnya.</p>
  <p>Pilihan 2 salah karena suhu air harus dicek terlebih dahulu oleh介護福祉職. Setelah aman, baru bisa dikonfirmasi kepada pengguna layanan.</p>
  <p>Pilihan 4 salah karena busa sabun harus dibilas bersih. Sisa sabun dapat menyebabkan iritasi kulit.</p>
  <p>Pilihan 5 salah karena kaki tidak boleh dibiarkan kering sendiri. Air harus dikeringkan dengan handuk, termasuk sela-sela jari, agar tubuh tidak kehilangan panas dan kulit tidak lembap terlalu lama.</p>
  <p>Kesimpulannya, foot bath harus memperhatikan <strong>privasi, suhu air, posisi stabil, pembilasan, dan pengeringan</strong>.</p>
</section>`.trim(),

  '2024-093': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Saat mencuci punggung, posisikan pengguna layanan miring ke samping.</strong></p>
  <p>Soal ini membahas mandi dengan bak khusus tipe stretcher untuk lansia dengan penurunan fungsi tubuh.</p>
  <p>Stretcher bath digunakan untuk orang yang sulit mempertahankan posisi duduk. Karena itu, risiko tubuh melorot, postur berubah, atau jatuh tetap harus diperhatikan.</p>
  <p>Saat pengguna telentang, punggung menempel pada stretcher sehingga sulit dibersihkan. Untuk mencuci punggung, pengguna diposisikan miring ke samping.</p>
  <p>Agar aman, pengguna dimiringkan ke arah tempat介護福祉職 berada sehingga petugas dapat mencegah jatuh.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena mencuci rambut dan tubuh secara bersamaan bukan prinsip utama. Tubuh sebaiknya dicuci dengan urutan yang tidak membebani jantung.</p>
  <p>Pilihan 3 salah karena memasang sabuk di atas kedua lengan akan membatasi gerak lengan, membuat pengguna sulit berpegangan, dan bisa menyebabkan memar.</p>
  <p>Pilihan 4 salah karena berendam sampai leher dapat membuat tubuh tidak stabil karena gaya apung dan berisiko tenggelam.</p>
  <p>Pilihan 5 salah karena berendam 20 menit terlalu lama dan membebani jantung. Waktu berendam biasanya sekitar 5 menit sebagai patokan.</p>
  <p>Jadi, pada stretcher bath, yang penting adalah <strong>mencegah jatuh, menjaga posisi, dan mengurangi beban tubuh</strong>.</p>
</section>`.trim(),

  '2024-094': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Tidak menggunakan popok dan mengarahkan Jさん ke toilet.</strong></p>
  <p>Soal ini menanyakan cara mencegah infeksi saluran kemih pada Jさん.</p>
  <p>Jさん memiliki demensia, tetapi masih bisa merasakan ingin buang air kecil. Sebelumnya ia memakai popok sepanjang hari untuk mengurangi beban suami.</p>
  <p>Penggunaan popok terus-menerus dapat membuat area genital lembap dan kurang bersih. Kondisi ini meningkatkan risiko infeksi saluran kemih.</p>
  <p>Karena Jさん masih memiliki rasa ingin berkemih, dukungan yang tepat adalah mengarahkan ke toilet saat ia merasa ingin buang air kecil.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah sebagai jawaban utama karena mengamati warna atau kondisi urine penting, tetapi itu lebih untuk menemukan tanda infeksi, bukan mencegahnya.</p>
  <p>Pilihan 2 salah karena mengamati suhu tubuh juga penting, tetapi demam muncul ketika infeksi sudah dicurigai. Itu bukan pencegahan utama.</p>
  <p>Pilihan 3 kurang tepat karena menambah frekuensi洗浄 masih berpusat pada penggunaan popok, padahal Jさん masih bisa merasakan尿意.</p>
  <p>Pilihan 5 salah karena kateter menetap tidak tepat untuk orang yang masih bisa merasakan dan melakukan buang air kecil. Kateter juga dapat meningkatkan risiko infeksi.</p>
  <p>Intinya, popok adalah pilihan terakhir. Jika masih ada kemampuan buang air di toilet,介護福祉職 harus mendukung <strong>kemandirian eliminasi</strong>.</p>
</section>`.trim(),

  '2024-095': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Pada malam hari, sarankan penggunaan portable toilet.</strong></p>
  <p>Soal ini membahas lansia yang tidak sempat sampai ke toilet rumah pada malam hari.</p>
  <p>Dari kalimat “tidak sempat sampai ke toilet pada malam hari”, masalah utamanya kemungkinan bukan tidak merasakan ingin buang air, tetapi <strong>jarak dan mobilitas</strong>.</p>
  <p>Ini sesuai dengan functional urinary incontinence, yaitu inkontinensia karena tidak bisa sampai ke toilet tepat waktu akibat penurunan fungsi gerak atau masalah lingkungan.</p>
  <p>Portable toilet di dekat tempat tidur dapat memperpendek jarak, sehingga pengguna lebih mungkin berhasil buang air tepat waktu.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena mengurangi cairan sembarangan dapat menyebabkan dehidrasi pada lansia.</p>
  <p>Pilihan 2 salah karena masalah hanya terjadi malam hari. Memakai rehabilitation pants sepanjang hari bisa menurunkan kemandirian.</p>
  <p>Pilihan 3 salah karena obat tidur tidak menyelesaikan masalah, bahkan dapat membuat langkah tidak stabil dan meningkatkan risiko jatuh.</p>
  <p>Pilihan 4 kurang tepat karena hanya dari informasi “tidak sempat ke toilet malam hari”, tindakan pertama bukan langsung menyarankan ke urologi.</p>
  <p>Jadi, untuk masalah tidak sempat ke toilet karena jarak atau gerak, bantuan yang tepat adalah <strong>mengatur lingkungan agar toilet lebih mudah dicapai</strong>.</p>
</section>`.trim(),

  '2024-096': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Cairan enema dihangatkan sampai 39-40 derajat Celsius.</strong></p>
  <p>Soal ini menanyakan bantuan buang air besar menggunakan alat enema gliserin sekali pakai yang dijual umum.</p>
  <p>介護職 dapat melakukan bantuan ini dalam batas tertentu, tetapi tetap harus hati-hati karena salah penggunaan bisa berbahaya.</p>
  <p>Suhu rektum umumnya sekitar 37,5-38 derajat Celsius. Cairan enema yang sedikit lebih hangat, yaitu 39-40 derajat Celsius, dapat merangsang mukosa usus dan membantu gerakan peristaltik.</p>
  <p>Jika terlalu panas, dapat menyebabkan iritasi atau peradangan. Jika terlalu dingin, dapat menyebabkan pembuluh darah usus menyempit dan memengaruhi tekanan darah.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena posisi berdiri membuat anus tegang dan berisiko melukai rektum. Posisi yang lebih sesuai adalah berbaring miring kiri.</p>
  <p>Pilihan 3 salah karena cairan tidak boleh dimasukkan terlalu cepat. Jika terlalu cepat, refleks buang air muncul dan cairannya saja bisa keluar.</p>
  <p>Pilihan 4 salah karena setelah cairan masuk, tidak langsung buang air. Biasanya ditahan sekitar 3-10 menit agar cairan bekerja pada feses.</p>
  <p>Pilihan 5 salah karena jika tidak ada buang air, tidak boleh langsung mengulang dengan cairan baru. Perlu melapor atau berkonsultasi dengan dokter atau tenaga medis.</p>
  <p>Kesimpulannya, enema harus dilakukan dengan <strong>suhu tepat, posisi tepat, perlahan, dan tanpa pengulangan sembarangan</strong>.</p>
</section>`.trim(),

  '2024-097': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memberi arahan agar pengguna layanan bisa memilah sampah.</strong></p>
  <p>Soal ini menanyakan contoh見守り的援助, yaitu bantuan dengan cara mengawasi dan mendukung agar pengguna tetap bisa melakukan aktivitas sendiri.</p>
  <p>Tujuan kunjungan介護 adalah mendukung kehidupan pengguna layanan, bukan mengambil alih semua aktivitasnya.</p>
  <p>見守り的援助 dilakukan sambil menjaga keselamatan dan siap membantu bila diperlukan, tetapi pengguna tetap didorong melakukan aktivitas sehari-hari sendiri.</p>
  <p>Memberi arahan agar pengguna bisa memilah sampah adalah bentuk dukungan kemandirian. Pengguna tetap melakukan aktivitasnya,介護職 membantu dengan声かけ atau pendampingan.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena介護職 menjemur pakaian saat pengguna menonton TV berarti mengambil alih pekerjaan, bukan mendukung pengguna melakukannya.</p>
  <p>Pilihan 3 salah karena membuat ulang pakaian yang tidak bisa dipakai bukan bentuk bantuan kemandirian sehari-hari.</p>
  <p>Pilihan 4 salah karena hanya menata dan menyediakan makanan tidak menunjukkan pengguna ikut melakukan aktivitas.</p>
  <p>Pilihan 5 salah karena merapikan kulkas dan membuang makanan sendiri seharusnya dilakukan bersama pengguna, dengan bantuan dan konfirmasi.</p>
  <p>Intinya,見守り的援助 berarti <strong>mendampingi, mengamati, memberi arahan, dan menjaga agar pengguna tetap melakukan hal yang masih bisa ia lakukan</strong>.</p>
</section>`.trim(),

  '2024-098': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menyarankan sepatu yang bagian ujungnya memiliki ruang 0,5-1 cm.</strong></p>
  <p>Soal ini menanyakan cara memilih kaus kaki dan sepatu yang tepat untuk lansia.</p>
  <p>Kaus kaki dan sepatu yang tidak sesuai dapat menyebabkan jatuh, tersandung, nyeri kaki, atau masalah seperti hallux valgus.</p>
  <p>Sepatu yang baik tidak boleh terlalu sempit. Bagian ujung sepatu perlu memiliki ruang sekitar 0,5-1 cm agar jari kaki tidak tertekan dan berjalan lebih nyaman.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena kaus kaki berjari yang ketat dapat mengganggu sirkulasi dan memperburuk bengkak.</p>
  <p>Pilihan 2 sering terlihat benar, tetapi tidak selalu paling tepat. Pada lansia yang berjalan menyeret kaki, anti-slip di telapak kaus kaki bisa tersangkut di lantai dan menyebabkan tersandung.</p>
  <p>Pilihan 3 salah karena jika tinggi ujung sepatu dari lantai terlalu kecil, ujung sepatu mudah tersangkut dan menyebabkan tersandung. Ujung sepatu yang sedikit terangkat lebih aman.</p>
  <p>Pilihan 4 salah karena sepatu tanpa tumit mudah lepas dan membuat langkah tidak stabil.</p>
  <p>Jadi, pilihan umum yang paling aman adalah sepatu yang <strong>pas, tidak sempit, memiliki ruang di ujung, dan stabil di tumit</strong>.</p>
</section>`.trim(),

  '2024-099': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. “Mari kita periksa isi kontraknya bersama.”</strong></p>
  <p>Soal ini membahas masalah pembelian produk kesehatan lewat TV shopping yang terus datang setiap bulan dan menimbulkan biaya tinggi.</p>
  <p>Poin pentingnya adalah <strong>TV shopping termasuk penjualan jarak jauh atau通信販売</strong>.</p>
  <p>Pada penjualan jarak jauh seperti TV shopping, cooling-off biasanya tidak berlaku. Pengembalian atau pembatalan mengikuti aturan yang ditetapkan oleh penjual.</p>
  <p>Karena itu, langkah pertama yang tepat adalah memeriksa isi kontrak, aturan pengembalian, aturan pembatalan, dan cara menghentikan pengiriman.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena langsung menyarankan membuang produk tidak menghormati alasan Kさん membeli barang tersebut dan tidak menyelesaikan kontraknya.</p>
  <p>Pilihan 2 salah karena cooling-off tidak berlaku untuk TV shopping sebagai komunikasi jarak jauh. Harus cek aturan kontrak penjual.</p>
  <p>Pilihan 3 salah karena langsung menyerahkan semua belanja kepada suami tidak mendukung kemandirian Kさん.</p>
  <p>Pilihan 5 salah karena melarang TV shopping begitu saja tidak menghormati martabat dan pilihan pribadi pengguna layanan.</p>
  <p>Jadi, respons terbaik adalah <strong>tidak langsung melarang atau memutuskan, tetapi membantu確認 kontrak bersama</strong>.</p>
</section>`.trim(),

  '2024-100': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Sebelum tidur, jika ada feses terkumpul di pouch, buang isinya.</strong></p>
  <p>Soal ini menanyakan bantuan tidur untuk pengguna layanan yang memiliki stoma saluran pencernaan.</p>
  <p>Dukungan yang dapat dilakukan介護職 antara lain membuang isi pouch dan mengganti alat stoma jika tidak membutuhkan pengelolaan profesional khusus.</p>
  <p>Jika feses terlalu banyak terkumpul di pouch, beratnya akan menarik alat stoma dan dapat menyebabkan kebocoran.</p>
  <p>Umumnya, isi pouch dibuang ketika sudah terisi sekitar sepertiga sampai setengah. Sebelum tidur, membuang isi pouch dapat mencegah kebocoran dan mengurangi gangguan tidur di malam hari.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena jika ada perdarahan dari stoma, harus dilaporkan kepada dokter atau perawat, bukan langsung diberi salep oleh介護職.</p>
  <p>Pilihan 3 salah karena alat stoma tidak perlu diganti baru setiap sebelum tidur jika tidak ada masalah.</p>
  <p>Pilihan 4 salah karena membalut kuat dengan popok di atas pouch dapat menekan alat stoma, meningkatkan tekanan perut, dan justru memicu kebocoran.</p>
  <p>Pilihan 5 salah karena pouch tetap perlu diamati untuk memastikan tidak ada kebocoran atau masalah lain.</p>
  <p>Kesimpulannya, sebelum tidur perlu <strong>mengosongkan pouch bila sudah terisi dan tetap melakukan observasi tanpa mengganggu istirahat berlebihan</strong>.</p>
</section>`.trim(),
};

const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

let updated = 0;
for (const question of data) {
  if (Object.hasOwn(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
console.log(`Updated ${updated} explanations.`);
