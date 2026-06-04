import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2020-041': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menjelaskan tujuan transfer dan mendapatkan persetujuan.</strong></p>
  <p>Soal ini menanyakan langkah pertama saat membantu pengguna berpindah dari tempat tidur ke kursi roda.</p>
  <p>Urutan yang aman adalah: menjelaskan tujuan dan mendapat persetujuan, menjelaskan cara transfer, menyiapkan kursi roda, lalu menyesuaikan tinggi tempat tidur.</p>
  <p><strong>Opsi 1 benar.</strong> Sebelum melakukan bantuan fisik, pengguna harus tahu mengapa transfer dilakukan dan menyetujuinya.</p>
  <p><strong>Opsi 2 salah.</strong> Cara transfer dijelaskan setelah pengguna memahami tujuan dan setuju.</p>
  <p><strong>Opsi 3 salah.</strong> Dari soal tidak dapat disimpulkan bahwa pengguna perlu berganti pakaian sebelum transfer.</p>
  <p><strong>Opsi 4 salah.</strong> Menempatkan kursi roda dilakukan setelah penjelasan dan persetujuan.</p>
  <p><strong>Opsi 5 salah.</strong> Mengatur tinggi tempat tidur juga dilakukan setelah persiapan awal dan setting kursi roda.</p>
  <p><strong>Intinya:</strong> bantuan transfer harus dimulai dari penjelasan dan persetujuan, karena pengguna bukan objek yang langsung dipindahkan.</p>
</section>`,

  '2020-042': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Goyah ke arah kanan depan.</strong></p>
  <p>Soal ini menanyakan arah goyangan tubuh berdasarkan perpindahan garis pusat gravitasi dari titik X ke titik Y.</p>
  <p>Dari gambar soal, pusat gravitasi berpindah dari tengah tubuh ke arah <strong>kanan depan</strong>.</p>
  <p>Ketika pusat gravitasi bergerak ke arah tertentu, tubuh cenderung goyah ke arah tersebut.</p>
  <p><strong>Opsi 1 salah.</strong> Arah kiri depan tidak sesuai dengan perpindahan pusat gravitasi pada gambar.</p>
  <p><strong>Opsi 2 benar.</strong> Karena pusat gravitasi bergeser ke kanan depan, goyangan yang diperkirakan adalah kanan depan.</p>
  <p><strong>Opsi 3 salah.</strong> Arah kiri belakang tidak sesuai dengan arah perpindahan.</p>
  <p><strong>Opsi 4 salah.</strong> Pusat gravitasi tidak bergeser ke belakang.</p>
  <p><strong>Opsi 5 salah.</strong> Arah kanan belakang juga tidak sesuai, karena pergeserannya ke kanan depan.</p>
  <p><strong>Intinya:</strong> arah goyangan tubuh biasanya mengikuti arah perpindahan pusat gravitasi.</p>
</section>`,

  '2020-043': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Saat turun tangga, berdiri di kanan depan pengguna.</strong></p>
  <p>Soal ini membahas bantuan naik turun tangga pada pengguna dengan <strong>右片麻痺</strong>, yaitu kelumpuhan sisi kanan.</p>
  <p>Sisi sehat pengguna adalah kiri. Pegangan tangga sebaiknya digunakan dengan sisi sehat. Saat naik, kaki sehat naik dulu. Saat turun, kaki yang lumpuh turun dulu.</p>
  <p><strong>Opsi 1 salah.</strong> Pegangan sebaiknya berada di sisi sehat, yaitu kiri, bukan kanan.</p>
  <p><strong>Opsi 2 salah.</strong> Saat naik tangga,介護者 berdiri di sisi belakang kanan, yaitu sisi lumpuh, untuk menjaga jika terjadi goyah.</p>
  <p><strong>Opsi 3 salah.</strong> Saat naik tangga, pengguna dianjurkan melangkah dengan kaki sehat kiri lebih dulu.</p>
  <p><strong>Opsi 4 benar.</strong> Saat turun,介護者 berdiri di kanan depan pengguna agar dapat mendukung sisi lumpuh kanan.</p>
  <p><strong>Opsi 5 salah.</strong> Saat turun, pengguna memegang pegangan dengan tangan kiri yang sehat dan menurunkan kaki kanan yang lumpuh lebih dulu.</p>
  <p><strong>Intinya:</strong> prinsip tangga pada hemiplegia: naik dengan kaki sehat dulu, turun dengan kaki sakit dulu, dan介護者 menjaga sisi lumpuh.</p>
</section>`,

  '2020-044': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 主菜, yaitu lauk utama sumber protein.</strong></p>
  <p>Mさん mengalami penurunan berat badan 2 kg dalam setahun, merasa berjalan lebih lambat, dan mudah lelah.</p>
  <p>Ia sering makan hanya dengan ochazuke atau udon. Makanan seperti itu terutama memberi karbohidrat, tetapi kemungkinan kurang protein.</p>
  <p>Untuk menjaga otot dan kekuatan tubuh, perlu menganjurkan <strong>主菜</strong>, seperti daging, ikan, telur, atau kedelai.</p>
  <p><strong>Opsi 1 salah.</strong> 主食 seperti nasi atau mi sudah sering dikonsumsi melalui ochazuke dan udon.</p>
  <p><strong>Opsi 2 salah.</strong> 副菜 penting, tetapi pada kasus ini tanda utama mengarah pada kebutuhan protein untuk otot.</p>
  <p><strong>Opsi 3 benar.</strong> 主菜 menyediakan protein untuk membangun otot dan darah, sehingga paling tepat dianjurkan.</p>
  <p><strong>Opsi 4 salah.</strong> Dari informasi soal belum dapat disimpulkan kekurangan kalsium sebagai masalah utama.</p>
  <p><strong>Opsi 5 salah.</strong> Buah baik, tetapi prioritas dalam kasus ini adalah protein dari lauk utama.</p>
  <p><strong>Intinya:</strong> jika lansia turun berat badan, mudah lelah, dan makan hanya karbohidrat, pikirkan kekurangan protein dan anjurkan lauk utama.</p>
</section>`,

  '2020-045': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menyiapkan meja yang memungkinkan siku bertumpu dan lengan bergerak bebas.</strong></p>
  <p>Soal ini menanyakan posisi duduk yang aman dan mudah untuk makan di kursi.</p>
  <p>Postur makan yang baik adalah duduk dalam, kaki menapak lantai, tubuh sedikit condong ke depan, dagu agak ditarik, dan meja berada pada posisi yang memudahkan lengan bergerak.</p>
  <p><strong>Opsi 1 salah.</strong> Mengangkat dagu meningkatkan risiko tersedak. Lebih baik dagu sedikit ditarik.</p>
  <p><strong>Opsi 2 benar.</strong> Meja yang memungkinkan siku bertumpu dan lengan bebas bergerak membantu menjaga postur dan memudahkan makan.</p>
  <p><strong>Opsi 3 salah.</strong> Jarak 30 cm antara tubuh dan meja terlalu jauh. Biasanya cukup sekitar satu kepalan tangan.</p>
  <p><strong>Opsi 4 salah.</strong> Tubuh condong ke belakang membuat makan dan menelan lebih sulit. Lebih baik sedikit condong ke depan.</p>
  <p><strong>Opsi 5 salah.</strong> Duduk dangkal meningkatkan risiko jatuh. Pengguna sebaiknya duduk dalam dengan stabil.</p>
  <p><strong>Intinya:</strong> postur makan harus stabil, aman untuk menelan, dan memungkinkan tangan bergerak nyaman.</p>
</section>`,

  '2020-046': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menganjurkan asupan vitamin D untuk mencegah osteoporosis.</strong></p>
  <p>Soal ini membahas nasihat pola makan untuk lansia.</p>
  <p>Osteoporosis berhubungan dengan berkurangnya kekuatan tulang. Kalsium penting, dan vitamin D membantu penyerapan kalsium di usus.</p>
  <p><strong>Opsi 1 benar.</strong> Vitamin D membantu penyerapan kalsium, sehingga sesuai sebagai nasihat pencegahan osteoporosis.</p>
  <p><strong>Opsi 2 salah.</strong> Pencegahan hipertensi terutama dengan mengurangi garam, bukan menghindari buah.</p>
  <p><strong>Opsi 3 salah.</strong> Untuk mencegah sembelit, asupan cairan yang cukup justru diperlukan.</p>
  <p><strong>Opsi 4 salah.</strong> Untuk mencegah dry mouth, penting untuk mengunyah dengan baik dan merangsang air liur. Makanan terlalu lunak tidak selalu membantu.</p>
  <p><strong>Opsi 5 salah.</strong> Untuk mencegah reflux esophagitis, jangan langsung berbaring setelah makan. Sebaiknya tubuh bagian atas tetap tegak sekitar 2 jam.</p>
  <p><strong>Intinya:</strong> vitamin D membantu tubuh memanfaatkan kalsium, sehingga penting untuk pencegahan osteoporosis pada lansia.</p>
</section>`,

  '2020-047': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengamati cara makan dan mengubah posisi piring sesuai kebutuhan.</strong></p>
  <p>Soal ini membahas bantuan makan pada pengguna dengan <strong>左半側空間無視</strong>, yaitu mengabaikan ruang sisi kiri.</p>
  <p>Orang dengan kondisi ini sering tidak menyadari makanan atau benda di sisi kiri. Karena itu,介護福祉職 perlu mengamati dan menyesuaikan posisi alat makan agar makanan tetap dapat ditemukan.</p>
  <p><strong>Opsi 1 salah.</strong> Menaruh tray di sisi kiri membuat pengguna makin sulit menyadarinya. Tray sebaiknya ditempatkan agar mudah dilihat.</p>
  <p><strong>Opsi 2 salah.</strong> Jika memberi tanda untuk membantu perhatian, tanda biasanya diberikan di sisi kiri, bukan kanan.</p>
  <p><strong>Opsi 3 salah.</strong> Clock position lebih cocok untuk orang dengan gangguan penglihatan, bukan untuk左半側空間無視.</p>
  <p><strong>Opsi 4 benar.</strong> Mengamati proses makan lalu memindahkan posisi piring sesuai kebutuhan adalah bantuan yang tepat dan individual.</p>
  <p><strong>Opsi 5 salah.</strong> Menyalakan TV di sisi kanan tidak membantu perhatian ke sisi kiri. Jika digunakan sebagai stimulus, perhatian perlu diarahkan ke sisi kiri.</p>
  <p><strong>Intinya:</strong> pada左半側空間無視, perhatikan bagian kiri yang sering terabaikan dan atur lingkungan agar pengguna bisa menyadarinya.</p>
</section>`,

  '2020-048': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Membersihkan kedua tungkai dari bagian perifer ke arah pusat tubuh.</strong></p>
  <p>Soal ini membahas cara melakukan <strong>清拭</strong>, yaitu menyeka tubuh.</p>
  <p>Prinsip umum saat menyeka lengan atau tungkai adalah dari bagian perifer ke arah pusat tubuh, karena membantu aliran darah balik dan dilakukan dengan urutan yang aman.</p>
  <p><strong>Opsi 1 salah.</strong> Area mata dibersihkan dari sudut dalam mata ke sudut luar, bukan sebaliknya.</p>
  <p><strong>Opsi 2 salah.</strong> Saat menyeka punggung, sisi sakit tidak diletakkan di bawah agar tidak tertekan. Sisi sakit sebaiknya berada di atas.</p>
  <p><strong>Opsi 3 salah.</strong> Bagian perut biasanya diseka dengan gerakan seperti huruf "の", mengikuti arah usus.</p>
  <p><strong>Opsi 4 benar.</strong> Menyeka tungkai dari perifer ke pusat tubuh adalah cara dasar yang tepat.</p>
  <p><strong>Opsi 5 salah.</strong> Air di kulit harus sering dikeringkan. Jika dibiarkan sampai akhir, tubuh pengguna bisa menjadi dingin.</p>
  <p><strong>Intinya:</strong> saat清拭, perhatikan arah menyeka, kenyamanan, dan segera keringkan kulit agar pengguna tidak kedinginan.</p>
</section>`,

  '2020-049': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Orang dengan gangguan fungsi jantung sebaiknya mandi setengah badan.</strong></p>
  <p>Soal ini membahas bantuan mandi sesuai kondisi pengguna.</p>
  <p>Mandi dapat memengaruhi tekanan darah, kerja jantung, pernapasan, dan kondisi stoma. Karena itu cara mandi harus disesuaikan dengan penyakit atau alat yang digunakan.</p>
  <p><strong>Opsi 1 salah.</strong> Setelah hemodialisis, tekanan darah dapat rendah. Umumnya mandi pada hari dialisis atau segera setelah dialisis perlu dihindari sesuai kondisi dan instruksi medis.</p>
  <p><strong>Opsi 2 salah.</strong> Orang dengan gastrostomi tetap dapat mandi jika kondisi stabil dan area dirawat dengan benar.</p>
  <p><strong>Opsi 3 benar.</strong> Pada gangguan fungsi jantung, tekanan air dapat membebani jantung. Mandi setengah badan lebih aman daripada merendam seluruh tubuh.</p>
  <p><strong>Opsi 4 salah.</strong> Saat mandi, kebutuhan oksigen bisa meningkat. Pengguna terapi oksigen perlu tetap menggunakan nasal cannula sesuai instruksi.</p>
  <p><strong>Opsi 5 salah.</strong> Pada ileostomi, mandi lebih baik dilakukan saat pengeluaran feses sedikit, misalnya sekitar 2 jam setelah makan, bukan dalam 1 jam setelah makan.</p>
  <p><strong>Intinya:</strong> bantuan mandi harus mempertimbangkan risiko medis. Pada gangguan jantung, kurangi beban jantung dengan mandi setengah badan.</p>
</section>`,

  '2020-050': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Posisi B.</strong></p>
  <p>Soal ini menanyakan posisi portable toilet untuk pengguna dengan <strong>右片麻痺</strong>, yaitu kelumpuhan sisi kanan.</p>
  <p>Sisi sehat pengguna adalah kiri. Saat berpindah dari tempat tidur ke portable toilet, pengguna perlu dapat memegang pagar tempat tidur dengan sisi kiri yang sehat dan berpindah dengan aman.</p>
  <p><strong>Opsi 1 salah.</strong> Pada posisi A, pengguna harus melepas pegangan pagar tempat tidur saat berpindah. Selain itu, meletakkan portable toilet di sisi kepala tidak sesuai.</p>
  <p><strong>Opsi 2 benar.</strong> Posisi B memungkinkan pengguna menggunakan sisi kiri yang sehat untuk memegang pagar tempat tidur dan berpindah ke portable toilet dengan lebih aman.</p>
  <p><strong>Opsi 3 salah.</strong> Pada posisi C, tidak ada tempat pegangan yang cukup aman untuk transfer.</p>
  <p><strong>Opsi 4 salah.</strong> Pada posisi D, pagar berada di sisi kanan yang lumpuh, sehingga sulit digunakan untuk berpindah.</p>
  <p><strong>Opsi 5 salah.</strong> Pada posisi E, pagar juga berada di sisi kanan yang lumpuh, dan penempatan di sisi kepala tidak tepat.</p>
  <p><strong>Intinya:</strong> untuk右片麻痺, susun alat agar sisi sehat kiri dapat digunakan untuk pegangan dan transfer berlangsung aman.</p>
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
console.log(`Updated ${updated} explanations for 2020 batch 041-050.`);
