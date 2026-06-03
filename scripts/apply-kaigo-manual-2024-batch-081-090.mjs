import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const explanations = {
  '2024-081': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menyarankan pegangan datar yang bisa digunakan tanpa harus digenggam kuat.</strong></p>
  <p>Soal ini menanyakan saran lingkungan rumah untuk orang dengan rheumatoid arthritis atau rematik sendi.</p>
  <p>Pada rheumatoid arthritis, sendi dapat terasa nyeri, bengkak, kaku, dan rentang geraknya menjadi terbatas. Pada kondisi lanjut, sendi tangan dan jari juga bisa berubah bentuk.</p>
  <p>Karena itu, pegangan yang harus digenggam kuat bisa sulit digunakan. Pegangan datar lebih sesuai karena tubuh bisa ditopang dengan telapak tangan atau lengan, bukan hanya dengan kekuatan jari.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena kursi yang terlalu rendah membuat pengguna sulit berdiri. Kursi yang agak tinggi membantu berdiri dengan tenaga lebih kecil.</p>
  <p>Pilihan 3 salah karena tidur di futon di lantai membuat proses bangun menjadi sulit. Bed yang tingginya bisa disesuaikan lebih aman dan lebih mudah digunakan.</p>
  <p>Pilihan 4 salah karena pintu ayun membutuhkan ruang gerak lebih besar dan bisa membuat pengguna kehilangan keseimbangan. Pintu geser lebih aman dan lebih mudah saat pertolongan diperlukan.</p>
  <p>Pilihan 5 salah karena tinggal di lantai 2 memaksa pengguna naik turun tangga. Pada nyeri sendi dan keterbatasan gerak, kamar di lantai 1 lebih tepat.</p>
  <p>Intinya, untuk rheumatoid arthritis, saran rumah harus membantu <strong>melindungi sendi dan mengurangi beban gerakan</strong>.</p>
</section>`.trim(),

  '2024-082': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Lantai kamar untuk pengguna kursi roda diganti dari tatami menjadi lantai kayu atau flooring.</strong></p>
  <p>Soal ini menanyakan perbaikan lingkungan rumah untuk lansia yang fungsi fisik dan mentalnya menurun.</p>
  <p>Pada lansia, bisa terjadi penurunan kekuatan otot, nyeri sendi, keterbatasan rentang gerak, penurunan penglihatan, serta penurunan persepsi warna dan jarak.</p>
  <p>Jika menggunakan kursi roda, lantai tatami kurang cocok karena roda dapat tenggelam atau tersangkut sehingga kursi roda sulit bergerak.</p>
  <p>Lantai kayu atau flooring lebih rata dan keras, sehingga kursi roda lebih mudah dan stabil digunakan.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena jalan kerikil membuat langkah tidak stabil dan kaki mudah tersangkut.</p>
  <p>Pilihan 2 salah karena gagang pintu bulat sulit digunakan oleh lansia dengan nyeri sendi atau kekuatan genggam yang menurun. Lever handle lebih mudah ditekan.</p>
  <p>Pilihan 3 salah karena ujung anak tangga yang warnanya mirip dengan pijakan akan membuat batas tangga sulit terlihat. Warna kontras lebih aman.</p>
  <p>Pilihan 5 salah karena bathtub gaya Barat biasanya panjang dan dangkal, sehingga tubuh sulit stabil saat berendam.</p>
  <p>Jadi, perbaikan rumah harus membuat gerak lebih aman, lebih mudah, dan mengurangi risiko jatuh.</p>
</section>`.trim(),

  '2024-083': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menyesuaikan bokong dengan bagian tengah bed yang akan menekuk.</strong></p>
  <p>Soal ini menanyakan tindakan sebelum menaikkan sandaran bed gatch dari posisi telentang ke posisi setengah duduk atau Fowler.</p>
  <p>Sebelum menaikkan sandaran,介護福祉職 harus memastikan posisi tubuh pengguna layanan berada pada posisi yang tepat di bed.</p>
  <p>Bokong perlu disejajarkan dengan bagian bed yang menekuk. Dengan begitu, saat sandaran dinaikkan, tubuh tidak mudah melorot dan postur tetap stabil.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena mengurangi tekanan pada punggung memang penting, tetapi lebih tepat dilakukan setelah sandaran dinaikkan, termasuk merapikan kerutan pakaian.</p>
  <p>Pilihan 3 salah karena menurunkan bed ke posisi paling rendah biasanya dilakukan setelah bantuan selesai atau saat ada risiko jatuh ketika ditinggal, bukan tindakan utama sebelum menaikkan sandaran.</p>
  <p>Pilihan 4 salah karena menggeser sampai kaki menyentuh footboard membuat posisi tubuh tidak sesuai dengan titik tekuk bed.</p>
  <p>Pilihan 5 salah karena tubuh yang miring terhadap bed akan membuat posisi setengah duduk tidak stabil.</p>
  <p>Kata kuncinya adalah <strong>sebelum背上げ</strong>. Sebelum sandaran dinaikkan, posisi bokong harus tepat di titik tekuk bed.</p>
</section>`.trim(),

  '2024-084': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menahan tempurung lutut kiri pengguna layanan untuk mencegah lutut tertekuk tiba-tiba.</strong></p>
  <p>Soal ini membahas bantuan berdiri dari duduk di tepi bed pada pengguna layanan dengan hemiplegia kiri dalam masa pemulihan.</p>
  <p>Pada hemiplegia kiri, sisi kiri adalah sisi yang lemah atau lumpuh. Saat berdiri, pengguna mudah kehilangan keseimbangan ke sisi lumpuh dan lutut sisi lumpuh bisa tiba-tiba menekuk.</p>
  <p>Karena itu,介護福祉職 perlu menahan lutut kiri agar tidak terjadi膝折れ, yaitu lutut tertekuk mendadak yang bisa menyebabkan jatuh.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena介護福祉職 sebaiknya berdiri di sisi lumpuh, yaitu sisi kiri, bukan sisi kanan.</p>
  <p>Pilihan 2 salah karena duduk terlalu dalam membuat perpindahan pusat gravitasi ke depan dan ke atas menjadi sulit. Lebih mudah berdiri dari posisi duduk agak maju.</p>
  <p>Pilihan 3 salah karena berdiri lurus ke atas membutuhkan tenaga kaki besar dan mudah membuat pengguna kehilangan keseimbangan. Lebih tepat mendorong gerakan condong ke depan seperti membungkuk.</p>
  <p>Pilihan 4 salah karena memberi beban ke sisi kiri yang lumpuh dapat membuat pengguna jatuh.</p>
  <p>Jadi, bantuan berdiri pada hemiplegia harus memperhatikan <strong>sisi lumpuh, pusat gravitasi, dan pencegahan lutut tertekuk</strong>.</p>
</section>`.trim(),

  '2024-085': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Saat masuk elevator, maju lurus dari arah depan.</strong></p>
  <p>Soal ini menanyakan cara mendorong kursi roda standar dalam berbagai situasi.</p>
  <p>Saat masuk atau keluar elevator, roda kecil di depan kursi roda bisa tersangkut pada celah lantai elevator.</p>
  <p>Karena itu, kursi roda sebaiknya diarahkan lurus dari depan agar roda melewati celah dengan lebih stabil.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena di tanjakan curam tidak boleh mendorong dengan cepat. Kursi roda terasa lebih cepat bagi pengguna karena posisi duduk rendah, sehingga gerakan cepat bisa menimbulkan rasa takut.</p>
  <p>Pilihan 2 salah karena saat turunan curam, kursi roda biasanya digerakkan mundur. Dengan begitu,介護福祉職 dapat menahan laju seperti rem.</p>
  <p>Pilihan 3 salah karena saat melewati rel kereta atau celah, yang perlu diperhatikan adalah roda depan kecil agar tidak masuk celah. Bukan roda penggerak yang diangkat terus.</p>
  <p>Pilihan 5 salah karena saat turun dari perbedaan tinggi, kursi roda diturunkan mundur, bukan dari roda depan.</p>
  <p>Kesimpulannya, operasi kursi roda harus selalu mempertimbangkan <strong>arah gerak, celah lantai, kemiringan, dan rasa aman pengguna</strong>.</p>
</section>`.trim(),

  '2024-086': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Setelah memotong kuku, haluskan dengan kikir kuku.</strong></p>
  <p>Soal ini menanyakan perawatan kuku pada lansia yang tidak membutuhkan pengelolaan medis khusus.</p>
  <p>Pada lansia, kuku cenderung lebih kering, keras, dan tebal. Jika tidak dirawat, kuku bisa menyebabkan kuku tumbuh ke dalam, jamur kuku, atau melukai kulit.</p>
  <p>Setelah kuku dipotong, bagian ujungnya bisa tajam. Karena itu, kuku perlu dihaluskan dengan kikir agar tidak menggores kulit.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena kuku lansia lebih mudah pecah. Lebih baik memotong kuku setelah mandi ketika kuku lebih lunak.</p>
  <p>Pilihan 2 salah karena bagian putih kuku tidak boleh dipotong habis. Sebaiknya sedikit disisakan lalu dirapikan dengan kikir.</p>
  <p>Pilihan 3 salah karena kuku tidak boleh dipotong sekaligus secara lurus dan kasar. Potong sedikit demi sedikit agar kulit sekitar tidak terluka.</p>
  <p>Pilihan 4 salah karena ujung kiri dan kanan kuku tetap perlu dirapikan, tetapi jangan dipotong terlalu dalam. Setelah itu tetap dihaluskan dengan kikir.</p>
  <p>Jadi, perawatan kuku lansia harus dilakukan <strong>pelan, tidak terlalu pendek, dan diakhiri dengan menghaluskan ujung kuku</strong>.</p>
</section>`.trim(),

  '2024-087': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menyarankan pengguna meletakkan kaki kiri di atas paha kanan, lalu memasukkan kaki ke celana.</strong></p>
  <p>Soal ini membahas bantuan memakai dan melepas celana pada pengguna layanan dengan hemiplegia kiri saat duduk di tepi bed.</p>
  <p>Prinsip berpakaian pada hemiplegia adalah <strong>melepas dari sisi sehat terlebih dahulu, memakai dari sisi lumpuh terlebih dahulu</strong>.</p>
  <p>Karena sisi kiri lumpuh, saat memakai celana, kaki kiri dimasukkan lebih dulu. Meletakkan kaki kiri di atas paha kanan membantu posisi lebih stabil dan memudahkan memasukkan celana.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena saat melepas celana, lebih stabil jika melepas dari sisi sehat, yaitu kanan, terlebih dahulu.</p>
  <p>Pilihan 2 salah karena mengangkat lutut kanan tinggi membuat berat badan bertumpu pada sisi kiri yang lumpuh, sehingga tubuh menjadi tidak stabil.</p>
  <p>Pilihan 4 salah karena jika celana baru dinaikkan sampai bawah lutut sebelum berdiri, pengguna harus membungkuk terlalu jauh saat menarik celana, sehingga berbahaya. Celana sebaiknya dinaikkan sampai atas lutut dulu.</p>
  <p>Pilihan 5 salah karena介護福祉職 sebaiknya berdiri di sisi lumpuh, yaitu sisi kiri, untuk mengantisipasi goyangan atau jatuh.</p>
  <p>Kesimpulannya, pada hemiplegia kiri, bantuan berpakaian harus menjaga <strong>keseimbangan, keamanan, dan prinsip memakai dari sisi lumpuh</strong>.</p>
</section>`.trim(),

  '2024-088': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Puding.</strong></p>
  <p>Soal ini menanyakan camilan yang tepat untuk pengguna layanan dengan penurunan fungsi menelan.</p>
  <p>Jika fungsi menelan menurun, pengguna layanan mudah tersedak, batuk saat makan, aspirasi, bahkan mengalami sumbatan jalan napas.</p>
  <p>Makanan yang aman adalah makanan yang mudah dikunyah, mudah membentuk satu gumpalan makanan di mulut, dan meluncur perlahan di tenggorokan.</p>
  <p>Puding memiliki tekstur lembut, menyatu, dan mudah ditelan, sehingga paling sesuai.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena cookie mudah hancur menjadi remah di mulut dan sulit membentuk gumpalan makanan, sehingga bisa teraspirasi.</p>
  <p>Pilihan 2 salah karena castella atau kue spons menyerap air liur dan bisa sulit melewati tenggorokan.</p>
  <p>Pilihan 3 salah karena monaka mudah menempel di tenggorokan dan berisiko menyebabkan tersedak.</p>
  <p>Pilihan 4 salah karena mochi sangat lengket dan mudah menyumbat tenggorokan.</p>
  <p>Jadi, untuk penurunan fungsi menelan, pilih makanan yang <strong>lembut, menyatu, tidak mudah hancur menjadi remah, dan mudah ditelan</strong>.</p>
</section>`.trim(),

  '2024-089': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Sisa makanan pengguna layanan terlihat banyak.</strong></p>
  <p>Soal ini menanyakan kondisi pengguna layanan yang perlu dikonsultasikan dengan ahli gizi terdaftar atau管理栄養士.</p>
  <p>管理栄養士 adalah tenaga profesional yang berhubungan dengan gizi, pola makan, dan pengaturan makanan.</p>
  <p>Jika sisa makanan pengguna layanan banyak, ada risiko asupan gizi tidak cukup. Karena itu,介護福祉職 perlu bekerja sama dengan管理栄養士 untuk menilai menu, jumlah, tekstur, selera, dan kebutuhan gizi.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena muntah pada pengguna dengan nutrisi lewat selang perlu segera dilaporkan kepada tenaga medis.</p>
  <p>Pilihan 3 salah karena postur saat makan lebih tepat dikonsultasikan dengan fisioterapis atau terapis okupasi.</p>
  <p>Pilihan 4 salah karena gigi palsu yang longgar perlu dikonsultasikan dengan dokter gigi.</p>
  <p>Pilihan 5 salah karena latihan fungsi makan dan menelan lebih tepat dikonsultasikan dengan terapis wicara atau言語聴覚士.</p>
  <p>Intinya, jika masalahnya adalah <strong>asupan makanan dan gizi</strong>, kolaborasi yang paling sesuai adalah dengan管理栄養士.</p>
</section>`.trim(),

  '2024-090': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menyarankan sayuran yang sudah direbus dan air rebusannya dibuang.</strong></p>
  <p>Soal ini menanyakan bantuan makan untuk pengguna layanan yang menjalani hemodialisis.</p>
  <p>Pada orang yang menjalani hemodialisis, fungsi ginjal menurun. Akibatnya, tubuh sulit membuang zat tertentu seperti kalium, fosfor, garam, dan kelebihan air.</p>
  <p>Sayuran mentah biasanya mengandung banyak kalium. Dengan cara direbus lalu air rebusannya dibuang, kadar kalium dalam sayuran dapat dikurangi.</p>
  <p>Karena itu, pilihan 2 paling tepat.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena makanan tinggi garam perlu dibatasi. Garam dapat menahan air di tubuh, menaikkan tekanan darah, menyebabkan bengkak, dan membebani jantung serta pembuluh darah.</p>
  <p>Pilihan 3 salah karena produk susu banyak mengandung fosfor. Jika fosfor menumpuk, keseimbangan kalsium terganggu dan dapat berdampak pada tulang serta pembuluh darah.</p>
  <p>Pilihan 4 salah karena cairan biasanya perlu dibatasi pada pasien dialisis. Kelebihan cairan dapat menyebabkan tekanan darah naik dan edema.</p>
  <p>Pilihan 5 salah karena konsumsi protein dari ikan dan daging perlu diatur sesuai instruksi medis. Terlalu banyak protein dapat menambah beban ginjal dan meningkatkan limbah metabolik.</p>
  <p>Kesimpulannya, pada hemodialisis perlu memperhatikan pembatasan <strong>kalium, garam, fosfor, cairan, dan protein</strong> sesuai arahan tenaga medis.</p>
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
