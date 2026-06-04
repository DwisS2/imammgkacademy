import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2022-041': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Saat transfer dari tempat tidur ke kursi roda, posisi tempat tidur dibuat sedikit lebih tinggi dari dudukan kursi roda.</strong></p>
  <p>Sliding board digunakan agar pengguna layanan tidak perlu diangkat. Tubuh digeser di atas papan dengan memanfaatkan perbedaan tinggi dan gaya gravitasi.</p>
  <p>Jika pindah dari tempat tidur ke kursi roda, tempat tidur dibuat sedikit lebih tinggi daripada dudukan kursi roda. Dengan begitu, tubuh lebih mudah meluncur ke arah kursi roda.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 memakai kursi roda dengan arm support tetap. Sandaran tangan yang tidak bisa dilepas akan menghalangi pemasangan sliding board dan gerakan transfer.</p>
  <p>Pilihan 3 memberi jarak besar antara tempat tidur dan kursi roda. Ini berbahaya karena papan bisa tidak stabil dan pengguna layanan bisa jatuh.</p>
  <p>Pilihan 4 menggeser bokong dengan cepat. Transfer harus dilakukan perlahan sambil menopang tubuh agar aman.</p>
  <p>Pilihan 5 mencabut sliding board tanpa memiringkan tubuh. Papan dicabut setelah posisi duduk stabil, sambil menopang tubuh pengguna layanan agar tidak kehilangan keseimbangan.</p>
  <p>Jadi, pada transfer dengan sliding board, kuncinya adalah jarak dekat, papan stabil, tinggi permukaan tepat, dan gerakan perlahan.</p>
</section>`,

  '2022-042': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menekuk dan menegakkan lutut pengguna layanan.</strong></p>
  <p>Prinsip torsi digunakan untuk memutar tubuh dengan tenaga yang lebih kecil. Saat tubuh dibuat lebih kompak, tubuh lebih mudah diputar.</p>
  <p>Dengan menegakkan lutut pengguna layanan, tubuh menjadi lebih mudah digulingkan dari posisi telentang ke posisi miring.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 memperluas bidang kontak tubuh dengan tempat tidur. Ini justru menambah gesekan dan membuat tubuh lebih sulit diputar.</p>
  <p>Pilihan 2 menyilangkan tungkai bawah. Dalam perubahan posisi miring, yang umum dilakukan adalah menyilangkan lengan ke arah petugas agar tubuh lebih mudah diarahkan.</p>
  <p>Pilihan 4 meletakkan seprai licin di bawah tubuh. Mengurangi gesekan memang penting, tetapi inti prinsip torsi pada soal ini adalah membuat tubuh mudah berputar dengan menegakkan lutut.</p>
  <p>Pilihan 5 mendekat ke pengguna layanan. Ini prinsip body mechanics untuk petugas, tetapi bukan penerapan utama prinsip torsi pada pengguna layanan.</p>
  <p>Jadi, untuk memanfaatkan torsi saat mengubah posisi, tekuk lutut agar tubuh mudah berputar dengan tenaga kecil.</p>
</section>`,

  '2022-043': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Saat menggunakan toilet, berikan informasi tentang kondisi di dalam toilet.</strong></p>
  <p>Pada pengguna layanan dengan disabilitas penglihatan, informasi verbal sangat penting untuk menjaga keselamatan dan rasa aman.</p>
  <p>Di toilet, petugas perlu menjelaskan letak kloset, tisu, tombol air, wastafel, pegangan, dan arah pintu. Dengan informasi ini, pengguna layanan bisa bergerak lebih mandiri dan aman.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 menggenggam pergelangan tangan pengguna layanan saat naik tangga. Cara yang benar adalah pengguna layanan memegang lengan atau siku pendamping, bukan ditarik pergelangan tangannya.</p>
  <p>Pilihan 3 pendamping berdiri di belakang saat tempat sempit. Pada tempat sempit, pendamping berada di depan dan pengguna layanan mengikuti di belakang dalam satu baris.</p>
  <p>Pilihan 4 pendamping masuk taksi lebih dulu. Saat naik taksi, pengguna layanan biasanya diarahkan ke pintu, menyentuh bagian mobil, lalu masuk terlebih dahulu dengan aman.</p>
  <p>Pilihan 5 menyarankan eskalator daripada lift. Eskalator memiliki risiko tersandung dan bertabrakan, sehingga lift lebih aman.</p>
  <p>Jadi, pendampingan harus memberi informasi lingkungan dan menjaga pengguna layanan tetap dapat bergerak dengan aman.</p>
</section>`,

  '2022-044': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menganjurkan agar daging, sayur, ikan, dan bahan lain dimasak sampai lunak.</strong></p>
  <p>Aさん memiliki gangguan menelan setelah stroke. Pada kondisi ini, makanan perlu dibuat mudah dikunyah dan mudah ditelan.</p>
  <p>Memasak bahan makanan sampai lunak membantu membentuk makanan yang lebih aman untuk ditelan dan mengurangi risiko tersedak atau aspirasi.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 duduk dangkal di kursi. Saat makan, posisi harus stabil dengan duduk dalam, kaki menapak lantai, dan tubuh tegak agar menelan lebih aman.</p>
  <p>Pilihan 2 makan sambil berbicara. Berbicara saat makanan ada di mulut meningkatkan risiko aspirasi.</p>
  <p>Pilihan 3 melakukan latihan menelan setelah makan. Latihan menelan lebih tepat dilakukan sebelum makan untuk mempersiapkan otot mulut dan tenggorokan.</p>
  <p>Pilihan 5 mencincang lauk sangat kecil. Makanan yang terlalu kecil-kecil bisa sulit membentuk satu bolus dan mudah tersebar di mulut, sehingga justru meningkatkan risiko aspirasi.</p>
  <p>Jadi, untuk gangguan menelan, tekstur makanan harus disesuaikan: lunak, mudah dikumpulkan di mulut, dan aman ditelan.</p>
</section>`,

  '2022-045': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menggunakan lemon dan rempah, lalu mengurangi garam dalam bumbu.</strong></p>
  <p>Pada gagal ginjal kronis, kemampuan ginjal membuang kelebihan garam dan zat tertentu menurun. Jika garam berlebihan, tekanan darah dapat meningkat dan beban jantung bertambah.</p>
  <p>Karena itu, rasa makanan sebaiknya dibantu dengan lemon, rempah, atau bumbu aromatik agar tetap enak meskipun garam dikurangi.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 mengurangi minyak nabati tinggi energi. Pada gagal ginjal kronis, energi tetap perlu dipenuhi agar tubuh tidak memecah protein berlebihan. Minyak dapat menjadi sumber energi, meski jenis dan jumlahnya tetap perlu diatur.</p>
  <p>Pilihan 3 memperbanyak daging dan ikan. Daging dan ikan tinggi protein, sedangkan pembatasan protein sering diperlukan untuk mengurangi beban ginjal.</p>
  <p>Pilihan 4 mengurangi gula. Fokus utama pada gagal ginjal kronis bukan selalu gula, tetapi pengaturan garam, protein, kalium, fosfor, dan energi sesuai kondisi pasien.</p>
  <p>Pilihan 5 membuat sayur mentah sebagai salad. Sayur mentah dapat tinggi kalium. Untuk mengurangi kalium, sayur sering perlu direndam atau direbus dan air rebusannya dibuang.</p>
  <p>Jadi, pengolahan makanan untuk gagal ginjal kronis harus membantu mengurangi beban ginjal, terutama dengan membatasi garam dan mengatur zat gizi tertentu.</p>
</section>`,

  '2022-046': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Jika sulit mempertahankan posisi duduk, meminta fisioterapis melakukan latihan batang tubuh.</strong></p>
  <p>Masalah makan tidak hanya berkaitan dengan mulut. Posisi duduk juga sangat penting untuk makan dan menelan dengan aman.</p>
  <p>Jika pengguna layanan sulit mempertahankan posisi duduk, latihan batang tubuh diperlukan untuk menjaga postur. Profesi yang tepat untuk latihan fungsi dasar tubuh dan gerak adalah fisioterapis.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 meminta terapis wicara melatih penggunaan sendok atau sumpit. Latihan aktivitas makan dengan alat lebih sesuai untuk okupasi terapis.</p>
  <p>Pilihan 2 meminta okupasi terapis menyesuaikan gigi palsu. Penyesuaian gigi palsu dilakukan oleh dokter gigi.</p>
  <p>Pilihan 4 meminta ahli prostetik-ortotik melakukan latihan menelan. Latihan menelan dilakukan oleh terapis wicara.</p>
  <p>Pilihan 5 meminta pekerja sosial mengubah menu dan cara memasak. Pengaturan menu, gizi, dan cara pengolahan makanan adalah bidang ahli gizi atau dietisien.</p>
  <p>Jadi, kolaborasi harus sesuai dengan kompetensi masing-masing profesi.</p>
</section>`,

  '2022-047': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menghindari mandi saat perut kosong.</strong></p>
  <p>Mandi saat perut kosong berisiko menyebabkan pusing, lemas, atau hampir pingsan karena kadar gula darah sedang rendah.</p>
  <p>Karena mandi juga memberi beban pada sirkulasi darah, kondisi tubuh sebelum mandi perlu diperhatikan.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 petugas memilih pakaian ganti. Memilih pakaian adalah bagian dari ekspresi diri pengguna layanan, sehingga sebaiknya pengguna layanan dilibatkan.</p>
  <p>Pilihan 3 menghindari minum sebelum mandi. Justru sebelum dan sesudah mandi perlu cukup cairan untuk mencegah dehidrasi.</p>
  <p>Pilihan 4 mandi dalam waktu 1 jam setelah makan. Mandi segera setelah makan dapat mengganggu pencernaan. Sebaiknya beri jeda.</p>
  <p>Pilihan 5 menjaga air bak mandi pada 45 derajat. Ini terlalu panas, terutama bagi lansia yang sensasi panasnya menurun. Suhu sekitar 40 derajat lebih aman.</p>
  <p>Jadi, mandi harus memperhatikan kondisi tubuh, waktu makan, hidrasi, dan suhu air.</p>
</section>`,

  '2022-048': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Saat pengguna layanan mencuci area genital,介護福祉職 berdiri di belakang dan mengawasi.</strong></p>
  <p>Area genital adalah bagian yang sangat pribadi. Dalam bantuan mandi, rasa malu dan harga diri pengguna layanan harus dijaga.</p>
  <p>Jika pengguna layanan masih bisa mencuci sendiri, petugas cukup mengawasi dari belakang agar privasi tetap terjaga, tetapi keselamatan tetap dipantau.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 pengguna layanan mengecek suhu air lebih dulu. Untuk mencegah luka bakar, petugas harus mengecek suhu terlebih dahulu, baru meminta pengguna layanan memastikan.</p>
  <p>Pilihan 2 menyiram seluruh tubuh mulai dari lengan atas. Untuk mengurangi beban jantung, air biasanya diarahkan dari bagian bawah tubuh lebih dulu.</p>
  <p>Pilihan 3 memberi shower panas saat pengguna merasa dingin. Air terlalu panas berbahaya dan bisa menyebabkan luka bakar. Lebih aman menghangatkan dengan handuk hangat atau menyiram perlahan dengan suhu aman.</p>
  <p>Pilihan 5 mengeringkan tubuh setelah pindah ke ruang ganti. Tubuh dan telapak kaki yang masih basah meningkatkan risiko jatuh dan kedinginan, sehingga perlu dikeringkan segera.</p>
  <p>Jadi, bantuan shower harus menjaga privasi, mencegah luka bakar, mencegah jatuh, dan mencegah kedinginan.</p>
</section>`,

  '2022-049': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memegang pegangan dengan tangan kanan, membungkukkan tubuh ke depan, lalu mengangkat bokong.</strong></p>
  <p>Pengguna layanan memiliki hemiplegia kiri. Artinya sisi kanan adalah sisi yang lebih kuat dan dapat dimanfaatkan untuk berdiri.</p>
  <p>Saat bangkit dari dalam bak mandi, tubuh perlu dicondongkan ke depan agar pusat berat berpindah. Kemudian bokong diangkat sambil tangan kanan memegang pegangan.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 menggunakan lutut kiri dan tumit kiri. Sisi kiri adalah sisi lumpuh, sehingga tidak tepat dijadikan tumpuan utama.</p>
  <p>Pilihan 2 meletakkan kedua tangan di dasar bak. Dasar bak licin dan posisi ini tidak stabil.</p>
  <p>Pilihan 4 memasukkan tangan ke kedua ketiak untuk menopang. Cara ini bisa menimbulkan nyeri atau cedera pada bahu.</p>
  <p>Pilihan 5 meminta berdiri cepat. Gerakan cepat di kamar mandi sangat berbahaya karena lantai dan bak licin.</p>
  <p>Jadi, bangkit dari bak mandi harus memakai sisi yang kuat, pegangan, posisi condong ke depan, dan gerakan perlahan.</p>
</section>`,

  '2022-050': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Saat memindahkan kursi roda shower, perhatikan perbedaan tinggi atau ambang lantai.</strong></p>
  <p>Kursi roda shower digunakan di area basah, sehingga risiko tergelincir dan kehilangan keseimbangan lebih tinggi.</p>
  <p>Jika roda tersangkut pada ambang atau perbedaan tinggi lantai, pengguna layanan bisa merasa takut, terguncang, atau jatuh. Karena itu, petugas harus sangat memperhatikan permukaan lantai saat memindahkan kursi.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 membuat bangku transfer lebih tinggi dari bak mandi. Bangku transfer sebaiknya setinggi bak mandi agar perpindahan lebih aman dan tidak menimbulkan risiko jatuh.</p>
  <p>Pilihan 3 memakai lift bak mandi dalam posisi berbaring. Lift bak mandi tipe pemasangan bak umumnya digunakan dalam posisi duduk.</p>
  <p>Pilihan 4 memasang sabuk bantu mandi di dada. Sabuk bantu dipasang di area pinggang sesuai fungsinya untuk membantu perpindahan.</p>
  <p>Pilihan 5 melepas sabuk stretcher saat masuk ke bak mandi mekanik. Sabuk harus tetap dipakai untuk keselamatan.</p>
  <p>Jadi, alat bantu mandi harus dipakai sesuai fungsi dan selalu mengutamakan pencegahan jatuh.</p>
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
console.log(`Updated ${updated} explanations for 2022 batch 041-050.`);
