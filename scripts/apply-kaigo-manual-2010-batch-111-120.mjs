import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = {
  '2010-111': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memberi tanda pada bagian yang memiliki perbedaan tinggi/lantai bertingkat kecil.</strong></p>
  <p>Soal ini menanyakan cara yang tepat untuk mencegah jatuh di rumah. Pada lansia, bagian lantai yang sedikit lebih tinggi atau lebih rendah sering tidak terlihat jelas, sehingga mudah tersandung.</p>
  <p><strong>Pilihan 3 benar.</strong> Memberi tanda pada bagian yang ada <em>dansa</em> (段差), misalnya dengan warna kontras atau penanda yang mudah terlihat, membantu pengguna menyadari adanya perubahan tinggi lantai. Ini dapat mengurangi risiko tersandung dan jatuh.</p>
  <p>Pilihan 1 salah. Sandal rumah atau <em>slipper</em> mudah lepas, terseret, atau tersangkut di lantai. Ini justru dapat meningkatkan risiko jatuh.</p>
  <p>Pilihan 2 salah. Keset di pintu masuk bisa bergeser atau terlipat. Jika kaki tersangkut pada keset, pengguna dapat tersandung.</p>
  <p>Pilihan 4 salah. Karpet dengan tekstur kasar atau celah besar dapat membuat kaki tersangkut. Karpet yang tidak rata juga berisiko menyebabkan jatuh.</p>
  <p>Pilihan 5 kurang tepat. Pencahayaan malam memang diperlukan, terutama saat ke toilet. Namun, lampu yang terlalu terang secara tiba-tiba dapat menyilaukan mata. Yang dibutuhkan adalah pencahayaan yang cukup, stabil, dan tidak menyilaukan.</p>
  <p>Intinya, pencegahan jatuh dilakukan dengan membuat bahaya di rumah mudah terlihat dan mengurangi benda yang bisa membuat kaki tersangkut.</p>
</section>`,
  '2010-112': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Feses lunak sampai berbentuk padat.</strong></p>
  <p>Hさん memiliki stoma di kolon desendens, yaitu bagian usus besar sebelah kiri. Pada bagian ini, air dari isi usus sudah cukup banyak diserap, sehingga bentuk feses biasanya lebih padat dibanding stoma yang berada di usus halus atau kolon bagian kanan.</p>
  <p><strong>Pilihan 4 benar.</strong> Pada stoma kolon desendens, feses yang keluar umumnya berupa feses lunak sampai berbentuk padat. Ini sesuai dengan fungsi kolon yang menyerap air secara bertahap.</p>
  <p>Pilihan 1 dan 2 salah. Feses cair atau cair sampai bubur lebih sering ditemukan pada stoma usus halus atau bagian usus yang masih awal, karena penyerapan air belum cukup.</p>
  <p>Pilihan 3 kurang tepat. Feses bubur sampai lunak dapat terjadi pada bagian kolon yang lebih awal, tetapi untuk kolon desendens biasanya sudah lebih berbentuk.</p>
  <p>Pilihan 5 salah. Feses yang terlalu keras bukan bentuk normal yang diharapkan dari stoma kolon desendens dan dapat menunjukkan masalah seperti kurang cairan atau gangguan eliminasi.</p>
  <p>Jadi, semakin dekat stoma ke bagian akhir usus besar, biasanya feses semakin berbentuk.</p>
</section>`,
  '2010-113': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mengganti sendiri bahan pelindung kulit di sekitar stoma.</strong></p>
  <p>Soal ini menanyakan tindakan yang tidak tepat. Hさん mengalami kemerahan dan lecet di sekitar stoma, perut terasa kembung, dan tampak belum yakin dengan perawatan dirinya. Dalam kondisi seperti ini, bantuan harus dilakukan sesuai batas peran介護職 dan perlu bekerja sama dengan tenaga medis.</p>
  <p><strong>Pilihan 3 tidak tepat, sehingga menjadi jawaban benar.</strong> Mengganti bahan pelindung kulit atau melakukan perawatan teknis di sekitar stoma tidak boleh dilakukan sembarangan oleh介護職 berdasarkan keputusan sendiri. Jika ada iritasi atau luka, perlu dikonsultasikan kepada perawat, dokter, atau tenaga yang berwenang dalam perawatan stoma.</p>
  <p>Pilihan 1 tepat. Yogurt dapat dianjurkan sebagai salah satu makanan yang membantu mengatur kondisi usus dan dapat membantu mengurangi bau pada sebagian orang.</p>
  <p>Pilihan 2 tepat. Nafsu makan berkurang dan kondisi setelah operasi dapat meningkatkan risiko kekurangan gizi, sehingga asupan makanan perlu diperhatikan.</p>
  <p>Pilihan 4 tepat. Karena ada keluhan perut kembung, lecet di sekitar stoma, dan kesulitan perawatan, menghubungi dokter keluarga adalah tindakan yang sesuai.</p>
  <p>Pilihan 5 tepat. Mandi tetap dapat dilakukan dengan cara yang aman. Menjaga kebersihan tubuh penting untuk kenyamanan dan kesehatan, termasuk pada pengguna stoma.</p>
  <p>Intinya, masalah kulit atau stoma tidak ditangani dengan keputusan sendiri.介護職 perlu mengamati, melaporkan, dan bekerja sama dengan tenaga medis.</p>
</section>`,
  '2010-114': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mengurangi makan sehari sebelum pergi keluar.</strong></p>
  <p>Soal ini menanyakan isi rencana perawatan yang tidak tepat. Hさん ingin pergi keluar, tetapi khawatir bau atau masalah stoma membuat orang lain merasa tidak nyaman. Dukungan yang baik adalah membantu Hさん tetap bisa beraktivitas dengan persiapan yang aman, bukan membatasi kebutuhan dasarnya.</p>
  <p><strong>Pilihan 2 tidak tepat, sehingga menjadi jawaban benar.</strong> Mengurangi makan sehari sebelum pergi keluar dapat menyebabkan kekurangan energi, kelelahan, sembelit, atau kondisi tubuh memburuk. Ini juga dapat membuat Hさん semakin takut beraktivitas. Dukungan harus menjaga kesehatan sekaligus meningkatkan rasa percaya diri.</p>
  <p>Pilihan 1 tepat. Mengecek lokasi toilet di tempat tujuan membantu Hさん merasa lebih aman ketika perlu mengganti atau memeriksa pouch.</p>
  <p>Pilihan 3 tepat. Membawa alat stoma cadangan penting untuk menghadapi kebocoran atau masalah mendadak saat di luar rumah.</p>
  <p>Pilihan 4 tepat. Membawa penghilang bau dapat mengurangi kecemasan Hさん tentang bau.</p>
  <p>Pilihan 5 tepat. Membawa celana dalam cadangan juga membantu jika terjadi kebocoran atau kotor, sehingga Hさん lebih tenang saat keluar.</p>
  <p>Intinya, rencana keluar rumah harus berbasis persiapan, keamanan, dan kemandirian. Mengurangi makan bukan solusi yang tepat.</p>
</section>`,
  '2010-115': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Membalik halaman buku dengan tangan kiri.</strong></p>
  <p>Jさん mengalami kerusakan otak kanan, hemiplegia berat, dan gangguan fungsi otak tingkat tinggi. Pada umumnya, kerusakan otak kanan menyebabkan gangguan pada sisi kiri tubuh, termasuk kelumpuhan kiri dan <em>left neglect</em> atau pengabaian sisi kiri.</p>
  <p><strong>Pilihan 4 adalah tindakan yang tidak akan muncul atau sangat tidak mungkin muncul.</strong> Karena hemiplegia berat kemungkinan mengenai sisi kiri, Jさん sulit menggunakan tangan kiri untuk aktivitas seperti membalik halaman buku.</p>
  <p>Pilihan 1 dapat muncul. Lupa mengunci rem kursi roda dapat terjadi karena gangguan perhatian atau fungsi eksekutif akibat gangguan otak tingkat tinggi.</p>
  <p>Pilihan 2 dapat muncul. Menabrak benda di sisi kiri dengan kursi roda sesuai dengan gejala pengabaian sisi kiri.</p>
  <p>Pilihan 3 dapat muncul. Tersesat di dalam fasilitas dapat berkaitan dengan gangguan orientasi, perhatian, atau pemahaman ruang.</p>
  <p>Pilihan 5 dapat muncul. Memakai pakaian terbalik atau salah arah dapat terjadi karena gangguan persepsi, perhatian, atau apraxia.</p>
  <p>Intinya, pada kerusakan otak kanan, perhatikan gangguan sisi kiri dan gangguan perhatian/persepsi ruang.</p>
</section>`,
  '2010-116': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memasang sensor離床 pada kursi roda.</strong></p>
  <p>Jさん jatuh karena berdiri dari kursi roda saat melihat bunga. Dukungan pencegahan jatuh harus menjaga keselamatan tanpa membatasi kehidupan Jさん secara berlebihan.</p>
  <p><strong>Pilihan 3 benar.</strong> Sensor離床 pada kursi roda dapat memberi tahu staf ketika Jさん mulai berdiri atau meninggalkan kursi roda. Dengan begitu, staf bisa segera membantu sebelum terjadi jatuh.</p>
  <p>Pilihan 1 salah. Membatasi dukungan berdiri hanya pada waktu latihan terlalu membatasi aktivitas sehari-hari dan tidak menjawab risiko berdiri mendadak di luar waktu latihan.</p>
  <p>Pilihan 2 salah. Memasang sabuk Y pada kursi roda cenderung menjadi pembatasan fisik. Pencegahan jatuh tidak boleh langsung dilakukan dengan restraint jika masih ada cara yang lebih menghormati kebebasan pengguna.</p>
  <p>Pilihan 4 salah. Pendampingan jalan tidak boleh hanya diserahkan kepada keluarga. Fasilitas tetap bertanggung jawab mengatur keselamatan pengguna dalam kehidupan sehari-hari.</p>
  <p>Pilihan 5 salah. Membatasi waktu penggunaan kursi roda dapat mengurangi aktivitas dan kemandirian Jさん, tetapi tidak langsung menyelesaikan penyebab jatuh.</p>
  <p>Intinya, pilih cara yang membuat staf cepat mengetahui risiko jatuh, sambil tetap menjaga kebebasan dan aktivitas Jさん.</p>
</section>`,
  '2010-117': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mendorong Jさん menghadiri upacara sampai selesai.</strong></p>
  <p>Soal ini menanyakan dukungan keluarga yang tidak tepat. Jさん ingin menghadiri upacara kelulusan anaknya, dan keluarga juga berharap demikian. Namun, karena ada risiko jatuh, kelelahan, dan kebutuhan bantuan, dukungan harus fleksibel dan aman.</p>
  <p><strong>Pilihan 1 tidak tepat, sehingga menjadi jawaban benar.</strong> Mendorong Jさん untuk hadir sampai acara selesai dapat memaksakan kondisi tubuhnya. Yang penting adalah membuat rencana yang memungkinkan Jさん ikut hadir sesuai kondisi, termasuk kemungkinan pulang lebih awal atau istirahat.</p>
  <p>Pilihan 2 tepat. Membahas apa yang harus dilakukan jika terjadi masalah atau kecelakaan adalah bagian dari persiapan keselamatan.</p>
  <p>Pilihan 3 tepat. Menggunakan mobil yang dapat menampung kursi roda membantu mobilitas dan mengurangi beban keluarga.</p>
  <p>Pilihan 4 tepat. Berlatih perpindahan dengan kursi roda dan bantuan toilet sebelum hari acara membuat keluarga lebih siap.</p>
  <p>Pilihan 5 tepat. Mengecek lingkungan tempat acara, seperti akses kursi roda, toilet, jalan masuk, dan tempat duduk, sangat penting sebelum pergi.</p>
  <p>Intinya, dukungan keluarga harus membantu Jさん hadir dengan aman, bukan memaksakan untuk mengikuti semua acara tanpa mempertimbangkan kondisi.</p>
</section>`,
  '2010-118': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Banyak mengonsumsi makanan rendah kalori.</strong></p>
  <p>Soal ini menanyakan nasihat makanan yang tidak tepat untuk Kさん yang memiliki COPD dan memakai oksigen di rumah. Pada COPD, bernapas membutuhkan banyak energi, sehingga kebutuhan kalori dan protein sering meningkat. Nafsu makan juga bisa menurun karena sesak atau mudah lelah.</p>
  <p><strong>Pilihan 3 tidak tepat, sehingga menjadi jawaban benar.</strong> Banyak makan makanan rendah kalori dapat membuat energi tidak cukup. Pada COPD, yang dibutuhkan adalah makanan bergizi dengan energi cukup, bukan sekadar banyak volume tetapi rendah kalori.</p>
  <p>Pilihan 1 tepat. Makan perlahan membantu mengurangi sesak saat makan dan membuat proses makan lebih aman.</p>
  <p>Pilihan 2 tepat. Asupan air yang cukup dapat membantu dahak lebih mudah dikeluarkan, selama tidak ada pembatasan cairan dari dokter.</p>
  <p>Pilihan 4 tepat. Menambah frekuensi makan, misalnya porsi kecil tetapi sering, cocok untuk orang yang mudah lelah atau sesak saat makan.</p>
  <p>Pilihan 5 tepat. Jika tidak nafsu makan atau makan sedikit, camilan bergizi dapat membantu memenuhi kebutuhan energi.</p>
  <p>Intinya, pada COPD, porsi kecil, sering, mudah dimakan, dan cukup kalori lebih baik daripada makanan rendah kalori dalam jumlah banyak.</p>
</section>`,
  '2010-119': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menaiki tangga sebagai latihan fungsi paru.</strong></p>
  <p>Soal ini menanyakan bantuan saat kunjungan rawat jalan yang tidak tepat. Kさん memiliki COPD dan memakai oksigen. Saat keluar rumah, risiko sesak napas perlu dikelola dengan hati-hati.</p>
  <p><strong>Pilihan 4 tidak tepat, sehingga menjadi jawaban benar.</strong> Menaiki tangga saat kunjungan ke rumah sakit bukan cara yang tepat untuk latihan fungsi paru. Ini dapat memicu sesak, kelelahan, atau kondisi memburuk. Latihan harus dilakukan berdasarkan arahan tenaga medis dan di waktu yang sesuai.</p>
  <p>Pilihan 1 tepat. Jadwal harus dibuat longgar karena Kさん mungkin perlu istirahat di perjalanan.</p>
  <p>Pilihan 2 tepat. Mengecek sisa oksigen portabel sangat penting agar oksigen tidak habis saat di luar rumah.</p>
  <p>Pilihan 3 tepat. Jika sesak napas muncul, Kさん perlu berhenti dan beristirahat.</p>
  <p>Pilihan 5 tepat. Setelah kembali dari rumah sakit, cuci tangan dan berkumur membantu mencegah infeksi saluran napas.</p>
  <p>Intinya, pendampingan rawat jalan pada pengguna oksigen harus mengutamakan pencegahan sesak, persiapan oksigen, waktu yang cukup, dan pencegahan infeksi.</p>
</section>`,
  '2010-120': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Jika bibir berwarna ungu, jangan mandi.</strong></p>
  <p>Kさん memiliki COPD dan menggunakan oksigen di rumah. Saat mandi, beban pada pernapasan dan jantung dapat meningkat karena suhu, kelembapan, dan aktivitas fisik. Karena itu, tanda kekurangan oksigen harus diperhatikan.</p>
  <p><strong>Pilihan 2 benar.</strong> Bibir yang berwarna ungu menunjukkan kemungkinan sianosis, yaitu tanda kekurangan oksigen. Jika tanda ini muncul, mandi tidak boleh dilakukan dan kondisi perlu diamati serta dikonsultasikan kepada tenaga medis bila perlu.</p>
  <p>Pilihan 1 salah. Mandi terlalu lama dapat membuat Kさん lelah dan sesak. Mandi sebaiknya dilakukan singkat, aman, dan tidak memaksakan tenaga.</p>
  <p>Pilihan 3 salah. Jika masih mampu, Kさん perlu tetap melakukan bagian yang bisa dilakukan sendiri. Membantu seluruh proses tanpa perlu dapat menurunkan kemandirian.</p>
  <p>Pilihan 4 salah. Berendam sampai leher meningkatkan tekanan pada dada dan beban pernapasan. Pada COPD, posisi mandi harus mengurangi beban napas.</p>
  <p>Pilihan 5 salah. Setelah mandi, ruangan yang terlalu dingin karena AC dapat memicu perubahan suhu mendadak dan membebani tubuh. Setelah mandi perlu menjaga suhu tubuh tetap stabil.</p>
  <p>Intinya, bantuan mandi pada COPD harus singkat, aman, tidak terlalu panas atau dingin, dan segera dihentikan bila muncul tanda kekurangan oksigen.</p>
</section>`,
};

let updated = 0;

for (const question of data) {
  const html = explanations[question.id];
  if (html) {
    question.explanationHtml = html;
    updated += 1;
  }
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);

console.log(`Updated ${updated} explanations in ${filePath}`);
