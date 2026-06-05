import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2016-051', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Pintu masuk kamar mandi dibuat sliding door.</strong></p>
  <p>Untuk orang dengan penurunan kekuatan otot tungkai, kamar mandi harus mudah dimasuki dan memberi ruang bagi caregiver untuk membantu.</p>
  <p>Sliding door dapat membuat bukaan lebih lebar dan menghemat ruang, sehingga bantuan介護 lebih mudah dilakukan.</p>
  <p>Pilihan 2 salah karena bathtub gaya Barat yang panjang dan dangkal membuat tubuh mudah mengapung, licin, dan sulit berdiri. Untuk lansia dengan kelemahan tungkai, tipe campuran Jepang-Barat lebih sesuai.</p>
  <p>Pilihan 3 salah karena tepi bathtub setebal 20 cm terlalu sulit dilewati. Umumnya lebih baik sekitar 10 cm atau kurang.</p>
  <p>Pilihan 4 salah karena tinggi 20 cm dari lantai ke tepi bathtub membuat pengguna harus membungkuk besar dan mudah kehilangan keseimbangan. Sekitar 40 cm lebih sesuai.</p>
  <p>Pilihan 5 salah karena perbedaan tinggi antara kamar mandi dan ruang ganti sebaiknya tidak ada, atau dibuat sangat kecil.</p>
</section>`],
  ['2016-052', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Dapat mandi dengan melepas alat stoma.</strong></p>
  <p>Orang dengan stoma saluran cerna dapat mandi baik dengan alat tetap terpasang maupun dilepas.</p>
  <p>Di rumah, alat dapat dilepas agar area stoma dibersihkan dengan baik dan kebersihan terjaga.</p>
  <p>Pilihan 1 salah karena boleh mandi setiap hari, tidak hanya pada hari ada BAB.</p>
  <p>Pilihan 2 salah karena setelah makan sebaiknya menunggu sekitar 2 jam sebelum mandi, terutama pada ileostomy.</p>
  <p>Pilihan 4 salah karena area stoma boleh dibersihkan dengan sabun lembut, tetapi tidak boleh digosok kuat.</p>
  <p>Pilihan 5 salah karena pemandian umum dapat digunakan dengan memperhatikan pengguna lain, misalnya alat tetap terpasang dan bagian dalam stoma sudah bersih.</p>
</section>`],
  ['2016-053', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mengecilkan perbedaan suhu antara kamar mandi, ruang ganti, dan kamar.</strong></p>
  <p>Heat shock terjadi karena perubahan suhu yang mendadak menyebabkan tekanan darah berubah drastis.</p>
  <p>Karena itu, pencegahan utamanya adalah mengurangi perbedaan suhu antara ruang tinggal, ruang ganti, dan kamar mandi.</p>
  <p>Pilihan 1 salah karena orang dengan hipertensi justru lebih berisiko mengalami perubahan tekanan darah besar.</p>
  <p>Pilihan 2 salah karena heat shock lebih sering terjadi pada musim dingin, bukan musim panas.</p>
  <p>Pilihan 4 salah karena air terlalu panas dapat menaikkan tekanan darah, lalu saat pindah ke tempat dingin tekanan darah dapat turun cepat.</p>
  <p>Pilihan 5 kurang tepat karena risiko besar terjadi saat tubuh yang sudah hangat terkena lingkungan dingin setelah mandi.</p>
</section>`],
  ['2016-054', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Saat melakukan self-catheterization, dukung agar dapat dilakukan dalam posisi duduk.</strong></p>
  <p>自己導尿 perlu dilakukan sendiri oleh pengguna sejauh memungkinkan.</p>
  <p>Karena itu, dukungan yang tepat adalah membantu pengguna berlatih agar dapat melakukannya dalam posisi duduk yang stabil.</p>
  <p>Pilihan 1 salah karena saat memakai urinal di tempat tidur, pada orang tirah baring bagian kepala tempat tidur yang dinaikkan, bukan kaki.</p>
  <p>Pilihan 2 salah karena pada bedpan, lubang tengah harus sejajar dengan anus agar feses tidak tumpah.</p>
  <p>Pilihan 3 salah karena memakai banyak urine pad di dalam diaper justru membuat pemasangan tidak pas dan bisa menyebabkan bocor.</p>
  <p>Pilihan 5 salah karena pegangan horizontal L-shape toilet disesuaikan dengan tinggi armrest, bukan tinggi dudukan kursi roda.</p>
</section>`],
  ['2016-055', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Setelah selesai排泄, sebelum berdiri naikkan celana dalam dan celana sampai paha.</strong></p>
  <p>Bさん memiliki hemiplegia kiri dan kekuatan otot menurun, sehingga proses berdiri dan merapikan pakaian perlu dibuat seaman mungkin.</p>
  <p>Jika celana dalam dan celana sudah dinaikkan sampai paha sebelum berdiri, setelah berdiri ia lebih mudah menaikkannya sampai selesai.</p>
  <p>Pilihan 1 salah karena toilet portabel sebaiknya diletakkan di sisi kanan, yaitu sisi tidak lumpuh. Menaruh di sisi kiri meningkatkan kesulitan transfer.</p>
  <p>Pilihan 2 salah karena koran di bawah kaki dapat licin dan berbahaya.</p>
  <p>Pilihan 3 salah karena bersandar ke belakang mengurangi tekanan perut dan menyulitkan buang air. Posisi dasar untuk排泄 adalah condong sedikit ke depan.</p>
  <p>Pilihan 5 salah karena feses atau urine dalam toilet portabel harus segera dibersihkan demi bau dan kebersihan.</p>
</section>`],
  ['2016-056', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Pada送りつけ商法, tolak barang yang tidak pernah dipesan dan jangan menerimanya.</strong></p>
  <p>送りつけ商法 adalah penipuan dengan mengirim barang yang tidak dipesan lalu meminta pembayaran.</p>
  <p>Respons yang tepat adalah menolak dan tidak menerima barang yang tidak pernah dipesan.</p>
  <p>Pilihan 1 salah karena pada催眠商法, pergi ke tempat penjualan tetap berbahaya meskipun bersama teman.</p>
  <p>Pilihan 3 salah karena pada利殖商法, kata-kata seperti “jaminan modal” atau “terdaftar di Badan Jasa Keuangan” tidak boleh langsung dipercaya.</p>
  <p>Pilihan 4 salah karena pada振り込め詐欺, orang harus diajak berkonsultasi dengan keluarga atau pihak tepercaya, bukan menangani sendiri.</p>
  <p>Pilihan 5 salah karena pada点検商法, jangan memasukkan pelaku ke rumah. Tolak dengan tegas tanpa membuka pintu.</p>
</section>`],
  ['2016-057', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Jemur gantung di tempat teduh.</strong></p>
  <p>Simbol pada soal adalah simbol cara mengeringkan pakaian.</p>
  <p>Dalam tanda laundry lama, gambar pakaian dengan garis di kanan bawah menunjukkan pengeringan di tempat teduh dengan cara digantung.</p>
  <p>Dalam simbol baru, tanda persegi dengan garis vertikal dan garis miring di kiri atas juga menunjukkan日陰のつり干し.</p>
  <p>Jadi pakaian harus dijemur gantung di tempat teduh.</p>
  <p>Pilihan lain seperti tidak diperas, dicuci terpisah, dicuci tangan, atau dijemur datar tidak sesuai dengan simbol yang ditanyakan.</p>
</section>`],
  ['2016-058', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menyarankan olahraga di kolam air hangat pada sore hari.</strong></p>
  <p>Pada rheumatoid arthritis, olahraga di air cocok karena mengurangi beban pada sendi.</p>
  <p>Waktu sore juga tepat karena nyeri dan kekakuan pagi biasanya sudah lebih ringan, dan aktivitas siang membantu tidur malam.</p>
  <p>Pilihan 1 salah karena rheumatoid arthritis sering menyebabkan morning stiffness, sehingga olahraga pagi dapat terasa berat dan nyeri.</p>
  <p>Pilihan 2 salah karena sarapan penting untuk nutrisi dan membantu ritme hidup teratur.</p>
  <p>Pilihan 4 salah karena matras terlalu lembut membuat berguling dan bangun lebih sulit serta dapat menambah nyeri sendi.</p>
  <p>Pilihan 5 salah karena bantal keras dan tinggi memberi beban besar pada leher. Bantal perlu tinggi dan kerasnya sesuai.</p>
</section>`],
  ['2016-059', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengutamakan makanan yang disukai.</strong></p>
  <p>Pada tahap terminal, dukungan makan lebih menekankan kenyamanan dan keinginan pengguna.</p>
  <p>Jika nafsu makan menurun, memaksa jumlah, frekuensi, atau kalori tinggi dapat menjadi beban.</p>
  <p>Karena itu, yang paling tepat adalah menghormati selera dan makanan yang disukai pengguna.</p>
  <p>Pilihan 1, 2, dan 3 berisiko menambah beban bagi pengguna.</p>
  <p>Pilihan 5 tidak tepat karena pengguna masih dapat makan lewat mulut, sehingga tidak perlu langsung menyarankan tube feeding.</p>
</section>`],
  ['2016-060', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menyiapkan lingkungan agar keluarga mudah mendampingi.</strong></p>
  <p>Pada akhir hayat, banyak keluarga ingin berada sedekat mungkin dengan orang yang dicintai.</p>
  <p>Fasilitas perlu menyiapkan lingkungan agar keluarga mudah mendampingi, misalnya ruang yang tenang, waktu kunjungan yang fleksibel, dan suasana privat.</p>
  <p>Pilihan 2 salah karena dukungan keluarga tetap penting baik di rumah maupun fasilitas.</p>
  <p>Pilihan 3 salah karena keluarga perlu mendapat laporan sesuai kebutuhan, bukan hanya saat kondisi berubah.</p>
  <p>Pilihan 4 salah karena perawatan setelah meninggal dapat dilakukan bersama keluarga jika mereka menginginkan. Ini dapat membantu proses menerima perpisahan.</p>
  <p>Pilihan 5 salah karena membicarakan kenangan tentang almarhum dapat menjadi bagian dari grief care dan penghormatan.</p>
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
console.log(`Updated ${updated} explanations for 2016 batch 051-060.`);
