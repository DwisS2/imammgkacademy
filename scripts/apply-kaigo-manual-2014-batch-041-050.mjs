import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2014-041', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 熱中症は屋内でも発生する</strong></p>
  <p>熱中症 tidak hanya terjadi di luar ruangan. Di dalam rumah atau fasilitas juga bisa terjadi, terutama jika suhu dan kelembapan tinggi, ventilasi buruk, atau pengguna kurang minum.</p>
  <p>Pencegahan dilakukan dengan mengatur suhu ruangan memakai AC atau kipas, memantau kondisi tubuh, dan memastikan hidrasi.</p>
  <p>Pilihan 1 salah karenaシックハウス症候群 adalah gejala akibat zat kimia pencemar udara dalam ruangan, bukan penurunan fungsi tubuh karena kurang aktivitas.</p>
  <p>Pilihan 3 salah karenaヒートショック bukan luka bakar.ヒートショック adalah pengaruh perubahan suhu mendadak pada tubuh, misalnya tekanan darah naik turun drastis saat pindah dari ruang dingin ke kamar mandi panas.</p>
  <p>Pilihan 4 salah karena bangkai tungau juga dapat menjadi penyebab alergi.</p>
  <p>Pilihan 5 salah karenaカビ di kamar mandi dapat memengaruhi kesehatan, misalnya memicu alergi atau gangguan pernapasan.</p>
  <p>Jadi, pernyataan yang benar adalah熱中症 bisa terjadi juga di dalam ruangan.</p>
</section>`],

  ['2014-042', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. トイレの中に手すりをつける</strong></p>
  <p>Jさん memiliki右片麻痺, berjalan dengan四脚杖, dan ingin mempertahankan kehidupan sekarang sambil mengurangi beban istrinya. Karena排泄 membutuhkan sebagian bantuan, perbaikan lingkungan toilet menjadi prioritas.</p>
  <p>Memasang手すり di toilet membantu gerakan duduk dan berdiri dari便座. Ini dapat meningkatkan kemandirian Jさん dan mengurangi bantuan istri.</p>
  <p>Pilihan 1 kurang tepat karena Jさん saat ini masih berjalan dengan四脚杖, bukan memakai kursi roda. Memperlebar toilet untuk kursi roda belum menjadi prioritas.</p>
  <p>Pilihan 2 tidak tepat karena Jさん masih dapat menggunakan toilet dengan sebagian bantuan. Mengganti keポータブルトイレ justru menurunkan kehidupan yang ingin dipertahankan.</p>
  <p>Pilihan 3 kurang prioritas karena Jさん sudah mendapat kesempatan mandi melaluiデイサービス dan訪問介護. Tidak ada informasi bahwa masalah utama adalah keluar masuk浴槽.</p>
  <p>Pilihan 4 juga kurang prioritas karena ia tidak menggunakan kursi roda.スロープ tidak langsung menyelesaikan masalah utama排泄 dan beban istri.</p>
  <p>Jadi, saran paling tepat adalah memasang <strong>手すり di toilet</strong>.</p>
</section>`],

  ['2014-043', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 経管栄養が終わってすぐの口腔ケアは避ける</strong></p>
  <p>Pada pengguna経鼻経管栄養,口腔ケア tetap penting. Namun,口腔ケア segera setelah pemberian nutrisi harus dihindari karena ada risiko逆流 dan誤嚥.</p>
  <p>Setelah経管栄養, pengguna biasanya diposisikan kepala lebih tinggi dan dipantau dulu.口腔ケア dilakukan setelah kondisi lebih aman.</p>
  <p>Pilihan 1 salah karena meskipun tidak makan melalui mulut, rongga mulut tetap bisa menjadi tempat bakteri. Jika tidak dibersihkan, risiko pneumonia meningkat.</p>
  <p>Pilihan 2 salah karenaスポンジブラシ tidak boleh terlalu basah sampai menetes. Air berlebih dapat meningkatkan risiko誤嚥.</p>
  <p>Pilihan 4 salah karena memperbaiki固定テープ経管栄養 termasuk tindakan medis. Jika tape lepas,介護職 harus memberi tahu perawat.</p>
  <p>Pilihan 5 salah karena posisi仰臥位 meningkatkan risiko誤嚥.口腔ケア sebaiknya dilakukan dengan posisi kepala dinaikkan atau側臥位 sesuai kondisi.</p>
  <p>Jadi,口腔ケア tepat dilakukan dengan memperhatikan waktu dan posisi yang aman.</p>
</section>`],

  ['2014-044', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 散歩中に顔色や表情を確認する</strong></p>
  <p>Kさん senang berjalan-jalan memakai kursi roda bersama介護職. Saat mendorong kursi roda,介護職 sering berada di belakang sehingga wajah pengguna tidak terlihat terus-menerus.</p>
  <p>Karena itu, selama散歩 perlu sesekali memeriksa warna wajah, ekspresi, napas, dan kondisi umum. Perubahan mendadak harus cepat disadari.</p>
  <p>Pilihan 1 salah karena lokasi散歩 sebaiknya mempertimbangkan keinginan Kさん, bukan ditentukan sepihak oleh介護職.</p>
  <p>Pilihan 3 salah karena meskipun tidak berjalan, sepatu tetap perlu dipakai untuk melindungi kaki dan menjaga kebiasaan keluar rumah.</p>
  <p>Pilihan 4 salah karena saat menuruni turunan curam dengan kursi roda, biasanya dilakukan mundur agar pengguna tidak jatuh ke depan.</p>
  <p>Pilihan 5 salah karena散歩 adalah kesenangan Kさん. Mengganti denganレクリエーション tanpa alasan tidak menghormati keinginannya.</p>
  <p>Jadi,介護 yang tepat adalah mendukung散歩 sambil memantau kondisi tubuh Kさん.</p>
</section>`],

  ['2014-045', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 利用者の身体とベッドの接する面積を狭くする</strong></p>
  <p>Dalamボディメカニクス, salah satu prinsip penting saat memindahkan pengguna di tempat tidur adalah mengurangi gesekan. Gesekan berkurang jika area tubuh yang menempel pada tempat tidur dibuat lebih kecil.</p>
  <p>Contohnya, pengguna dapat diminta menekuk lutut atau menyilangkan tangan di depan dada jika mampu. Dengan begitu, gerakan menjadi lebih mudah dan beban介護職 berkurang.</p>
  <p>Pilihan 1 salah karena saat membantu dari posisi berbaring ke duduk, pinggang pengguna tidak dijadikan titik tumpu utama. Gerakan harus memanfaatkan prinsip tuas dan dukungan tubuh yang aman.</p>
  <p>Pilihan 2 salah karena pusat berat介護職 dan pengguna sebaiknya dekat. Jika jauh, beban pinggang介護職 meningkat.</p>
  <p>Pilihan 4 salah karena menempelkan kedua siku di tepi tempat tidur saat perpindahan horizontal bukan prinsip dasar yang tepat.</p>
  <p>Pilihan 5 salah karena untuk mencegah腰痛,介護職 tidak boleh hanya mengandalkan kekuatan lengan. Gunakan kaki, pindahkan berat badan, dan jaga postur.</p>
  <p>Jadi, jawaban yang benar adalah mengurangi area kontak tubuh pengguna dengan tempat tidur.</p>
</section>`],

  ['2014-046', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 歩行器は杖に比べて安定性がある</strong></p>
  <p>歩行器 memiliki bidang tumpuan lebih luas daripada杖, sehingga lebih stabil. Karena itu,歩行器 dapat membantu orang yang membutuhkan dukungan keseimbangan lebih besar.</p>
  <p>Pilihan 2 salah karena歩行器型杖 atauウォーカーケイン digunakan ketika diperlukan stabilitas lebih dari杖 biasa, misalnya pada片麻痺 atau ketika歩行器 biasa kurang cocok. Bukan terutama untuk orang yang sudah relatif stabil.</p>
  <p>Pilihan 3 salah karenaシルバーカー cocok untuk orang yang masih bisa berjalan mandiri dengan cukup baik, bukan untuk orang yang tidak bisa berjalan mandiri.</p>
  <p>Pilihan 4 kurang tepat karenaロフストランドクラッチ lebih cocok untuk orang yang perlu menopang dengan lengan bawah, misalnya karena kelumpuhan, amputasi tungkai, atau penurunan kekuatan. Pada関節リウマチ, tekanan pada tangan dan pergelangan bisa menjadi masalah.</p>
  <p>Pilihan 5 salah karena固定式歩行器 digunakan dengan mengangkat seluruh frame bersamaan, bukan mengangkat frame kiri dan kanan bergantian.</p>
  <p>Jadi, pernyataan yang paling tepat adalah歩行器 lebih stabil dibanding杖.</p>
</section>`],

  ['2014-047', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 腸の蠕動運動の低下には根菜類を積極的に取り入れる</strong></p>
  <p>Pada lansia, gerakan usus atau腸の蠕動運動 cenderung menurun. Akibatnya, sembelit lebih mudah terjadi.</p>
  <p>根菜類 seperti wortel, lobak, dan sayuran akar lain banyak mengandung serat. Serat membantu memperbaiki pergerakan usus dan mencegah sembelit.</p>
  <p>Pilihan 1 salah karena penurunan indra rasa tidak boleh diatasi dengan terlalu banyak bumbu. Terlalu banyak garam atau bumbu dapat berdampak buruk bagi kesehatan.</p>
  <p>Pilihan 2 salah karena saat saliva menurun, roti justru bisa kering dan sulit ditelan. Perlu makanan yang mudah dikunyah dan ditelan.</p>
  <p>Pilihan 4 salah karena penurunan daya kunyah tidak berarti harus menghindari semua daging. Daging bisa dibuat lunak, dicincang, atau dimasak sesuai kemampuan.</p>
  <p>Pilihan 5 salah karena penurunan rasa haus perlu ditangani dengan pengaturan asupan cairan, bukan hanya rasa asam.</p>
  <p>Jadi, untuk penurunan gerak usus, memasukkan根菜類 secara aktif adalah pilihan yang tepat.</p>
</section>`],

  ['2014-048', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 初めにお茶や汁物で口の中を湿らせてもらう</strong></p>
  <p>Sebelum makan, melembapkan mulut dengan sedikit teh atau sup dapat merangsang air liur. Air liur membantu proses mengunyah dan menelan.</p>
  <p>Mulut yang lembap membuat makanan lebih mudah ditelan dan dapat membantu mengurangi risiko誤嚥.</p>
  <p>Pilihan 1 salah karena介護職 sebaiknya duduk atau menyesuaikan tinggi mata dengan pengguna. Berdiri saat membantu makan dapat terasa menekan.</p>
  <p>Pilihan 2 salah karena makanan harus disusun menghadap pengguna, bukan menghadap介護職. Pengguna perlu melihat dan menikmati makanannya.</p>
  <p>Pilihan 4 salah karena makanan sebaiknya dimakan secara seimbang antara主食,主菜, dan副菜, bukan menunggu satu jenis habis dulu.</p>
  <p>Pilihan 5 salah karena pada全介助,確認 menelan perlu dilakukan setiap suapan, bukan setiap 2-3 suapan. Ini penting untuk mencegah tersedak.</p>
  <p>Jadi, dasar食事介護 yang tepat adalah memulai dengan melembapkan rongga mulut.</p>
</section>`],

  ['2014-049', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 肉や魚を控える</strong></p>
  <p>Pada慢性腎不全, zat yang perlu diperhatikan antara lain protein, garam, cairan, dan kalium. Daging dan ikan banyak mengandung protein, sehingga asupannya perlu dibatasi sesuai arahan medis dan gizi.</p>
  <p>Pilihan 1, membatasi gula, lebih berkaitan dengan diabetes. Memang sebagian pasien腎不全 memiliki diabetes, tetapi soal ini menanyakan diet慢性腎不全.</p>
  <p>Pilihan 3 salah karenaみそ汁 mengandung garam dan cairan. Pada腎不全, keduanya sering perlu dibatasi.</p>
  <p>Pilihan 4 salah karena produk susu juga mengandung protein dan mineral tertentu, sehingga tidak tepat dikonsumsi setiap makan tanpa pengaturan.</p>
  <p>Pilihan 5 salah karena sayuran mentah dapat mengandung kalium tinggi. Untuk mengurangi kalium, sayuran sering dianjurkan direbus dan air rebusannya dibuang.</p>
  <p>Jadi, pada慢性腎不全, pengaturan protein penting, sehingga pilihan yang tepat adalah membatasi daging dan ikan.</p>
</section>`],

  ['2014-050', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 浴槽から出るときは浴槽の縁やバスボードにいったん座る</strong></p>
  <p>Pengguna memiliki右片麻痺 dan masih bisa berjalan dengan sebagian bantuan. Saat keluar dari浴槽, duduk terlebih dahulu di tepi浴槽 atauバスボード membuat tubuh lebih stabil dan mengurangi risiko jatuh.</p>
  <p>Pilihan 1 salah karena pada右片麻痺,介護職 biasanya berada di sisi kanan atau sisi麻痺 untuk mendukung bagian yang lemah.</p>
  <p>Pilihan 2 salah karena saat naik turun undakan, prinsipnya berbeda antara naik dan turun. Biasanya naik dimulai dari kaki sehat, dan turun dimulai dari kaki yang lemah dengan bantuan.</p>
  <p>Pilihan 3 salah karena saat masuk浴槽, kaki sehat yaitu kiri biasanya dimasukkan lebih dulu agar gerakan lebih stabil.</p>
  <p>Pilihan 5 salah karena介護職 tidak perlu mencuci seluruh tubuh jika pengguna masih bisa melakukan sebagian. Bantuan berlebihan dapat menurunkan ADL.</p>
  <p>Jadi, cara paling aman adalah menggunakan tepi浴槽 atauバスボード sebagai tempat duduk sementara saat keluar dari浴槽.</p>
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
console.log(`Updated ${updated} explanations for 2014 batch 041-050.`);
