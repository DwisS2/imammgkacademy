import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = new Map([
  ['2021-041', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Saat melewati perlintasan kereta, angkat roda depan dan lewati rel dengan roda penggerak.</strong></p>
  <p>Soal ini membahas bantuan mobilitas menggunakan車いす標準型.</p>
  <p><strong>Intinya:</strong> saat mendorong kursi roda, keselamatan pengguna adalah prioritas. Gerakan harus pelan, stabil, dan menyesuaikan permukaan jalan.</p>
  <p><strong>Pilihan 1 salah.</strong> Tanjakan curam tidak boleh dilewati dengan cepat. Harus pelan dan stabil agar pengguna tidak merasa takut dan介助者 tidak kehilangan kontrol.</p>
  <p><strong>Pilihan 2 salah.</strong> Turunan curam lebih aman dilalui dengan posisi mundur, agar pengguna tidak jatuh ke depan.</p>
  <p><strong>Pilihan 3 benar.</strong> Saat melewati rel, roda depan kecil mudah tersangkut. Karena itu roda depan diangkat, lalu rel dilewati dengan roda besar atau駆動輪.</p>
  <p><strong>Pilihan 4 salah.</strong> Saat naik段差, roda depan diangkat dan diturunkan setelah roda penggerak menyentuh段差. Jika diturunkan terlalu cepat, kursi roda bisa tersangkut.</p>
  <p><strong>Pilihan 5 salah.</strong> Di jalan berkerikil, yang lebih perlu diangkat adalah roda depan kecil, bukan roda penggerak.</p>
  <p><strong>Kesimpulan:</strong> roda depan kursi roda mudah tersangkut pada rel, kerikil, dan段差. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-042', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memakai back support sampai bagian pinggang.</strong></p>
  <p>Soal ini membahas jenis kursi roda yang sesuai untuk Hさん dengan cedera第6胸髄節（Th6）.</p>
  <p><strong>Intinya:</strong> pada cedera Th6, lengan masih dapat digunakan, tetapi tungkai dan bagian bawah batang tubuh dapat mengalami kelumpuhan atau kelemahan.</p>
  <p><strong>Pilihan 1 salah.</strong> Kepala Hさん masih dapat dikontrol, sehinggaヘッドサポート tidak menjadi kebutuhan utama.</p>
  <p><strong>Pilihan 2 salah.</strong> Karena tangan masih dapat digunakan, Hさん membutuhkanハンドリム untuk menggerakkan kursi roda sendiri.</p>
  <p><strong>Pilihan 3 salah.</strong> Rem dengan tuas panjang biasanya diperlukan jika kekuatan atau jangkauan tangan terbatas. Pada kasus ini lengan masih dapat digunakan.</p>
  <p><strong>Pilihan 4 salah.</strong> ハンドリム satu tangan cocok untuk orang yang hanya bisa memakai satu sisi tubuh. Hさん masih dapat memakai kedua tangan.</p>
  <p><strong>Pilihan 5 benar.</strong> Karena bagian bawah tubuh dan batang tubuh bawah lemah, back support sampai pinggang membantu menjaga posisi duduk dan stabilitas.</p>
  <p><strong>Kesimpulan:</strong> pada cedera Th6, fokus kursi roda adalah mendukung batang tubuh bawah sambil tetap memungkinkan penggunaan tangan. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-043', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menganjurkan latihan menelan sebelum makan.</strong></p>
  <p>Soal ini membahas bantuan makan untuk Jさん yang merasa sulit menelan karena penurunan fungsi akibat usia.</p>
  <p><strong>Intinya:</strong> jika嚥下機能 menurun, sebelum makan perlu mempersiapkan mulut, lidah, dan otot menelan agar risiko誤嚥 berkurang.</p>
  <p><strong>Pilihan 1 salah.</strong> Makan sambil kursi terlalu rebah dapat meningkatkan risiko makanan masuk ke saluran napas.</p>
  <p><strong>Pilihan 2 salah.</strong> Gizi penting, tetapi masalah utama Jさん adalah sulit menelan. Yang perlu dipikirkan lebih dulu adalah kemudahan menelan dan keamanan.</p>
  <p><strong>Pilihan 3 benar.</strong> 嚥下体操 sebelum makan membantu merangsang air liur dan mengaktifkan otot yang dipakai untuk mengunyah dan menelan.</p>
  <p><strong>Pilihan 4 salah.</strong> Memaksa makan semua sendiri dapat membuat Jさん lelah, terburu-buru, dan meningkatkan risiko誤嚥.</p>
  <p><strong>Pilihan 5 salah.</strong> Makanan yang hanya dicincang kecil tidak selalu mudah ditelan. Kadang perlu tekstur lembut atauとろみ sesuai kondisi.</p>
  <p><strong>Kesimpulan:</strong> untuk sulit menelan, persiapan sebelum makan seperti嚥下体操 adalah bantuan yang tepat. Jadi jawaban yang benar adalah pilihan 3.</p>
</section>`],
  ['2021-044', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mengurangi jumlah makan sekali makan dan menambah frekuensi makan.</strong></p>
  <p>Soal ini membahas makanan untuk pengguna dengan慢性閉塞性肺疾患 atau COPD.</p>
  <p><strong>Intinya:</strong> pada COPD, bernapas membutuhkan banyak energi. Namun makan terlalu banyak sekaligus dapat menekan diafragma dan membuat sesak.</p>
  <p><strong>Pilihan 1 salah.</strong> Makanan tinggi serat seperti beberapa jenis芋 dapat menghasilkan gas, membuat perut kembung, dan menekan diafragma.</p>
  <p><strong>Pilihan 2 salah.</strong> Minuman bersoda juga bisa membuat perut kembung dan memperberat rasa sesak.</p>
  <p><strong>Pilihan 3 salah.</strong> Protein penting untuk menjaga otot, termasuk otot pernapasan. Tidak tepat jika dibatasi tanpa alasan.</p>
  <p><strong>Pilihan 4 salah.</strong> Orang dengan COPD sering membutuhkan energi tinggi. Makanan tinggi kalori dapat diperlukan untuk mencegah penurunan berat badan.</p>
  <p><strong>Pilihan 5 benar.</strong> Porsi kecil tetapi lebih sering membantu memenuhi kebutuhan gizi tanpa membuat perut terlalu penuh dan sesak.</p>
  <p><strong>Kesimpulan:</strong> pada COPD, pikirkan “butuh energi, tetapi cepat sesak”. Jadi makan sedikit-sedikit tetapi sering adalah pilihan tepat.</p>
</section>`],
  ['2021-045', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Karena ada efek daya apung, anjurkan gerakan sendi saat berendam.</strong></p>
  <p>Soal ini menanyakan対応介護福祉職 berdasarkan efek入浴 pada tubuh.</p>
  <p><strong>Intinya:</strong> air memiliki浮力作用, 静水圧作用, dan温熱作用. Pilihan benar harus cocok antara efek dan tindakan.</p>
  <p><strong>Pilihan 1 salah.</strong> Menghindari mandi segera setelah makan berkaitan dengan温熱作用 yang mengubah aliran darah, bukan浮力作用.</p>
  <p><strong>Pilihan 2 benar.</strong> Karena浮力作用, tubuh terasa lebih ringan di air. Ini membuat gerakan sendi lebih mudah dilakukan.</p>
  <p><strong>Pilihan 3 salah.</strong> Minum setelah mandi penting karena berkeringat dan efek panas, tetapi alasannya bukan静水圧作用.</p>
  <p><strong>Pilihan 4 salah.</strong> Mengajak ke toilet sebelum mandi memang penting, tetapi bukan karena静水圧作用 sebagai alasan utama.</p>
  <p><strong>Pilihan 5 salah.</strong> 温熱作用 pada air hangat dapat memberi relaksasi jika waktunya sesuai. Tidak selalu berarti waktu berendam harus pendek.</p>
  <p><strong>Kesimpulan:</strong>浮力作用 membuat tubuh lebih ringan, sehingga gerakan sendi lebih mudah. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-046', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mencuci sambil menyangga pergelangan tangan.</strong></p>
  <p>Soal ini membahas手浴 untuk pengguna dengan四肢麻痺.</p>
  <p><strong>Intinya:</strong> pada kelumpuhan, tangan dan sendi perlu disangga agar tidak tertarik, nyeri, atau cedera.</p>
  <p><strong>Pilihan 1 salah.</strong> 手浴 tidak harus dilakukan dalam仰臥位. Posisi perlu disesuaikan agar tangan mudah dirawat dan pengguna nyaman.</p>
  <p><strong>Pilihan 2 salah.</strong> Merendam jari lebih dari 30 menit terlalu lama. Biasanya beberapa menit sudah cukup untuk membersihkan dan menghangatkan.</p>
  <p><strong>Pilihan 3 benar.</strong> Pergelangan tangan perlu disangga saat dicuci agar sendi stabil dan tidak terbebani.</p>
  <p><strong>Pilihan 4 salah.</strong> Sela jari harus dicuci lembut. Menggosok kuat dapat menimbulkan nyeri atau luka.</p>
  <p><strong>Pilihan 5 salah.</strong> Sela jari tidak dibiarkan kering sendiri. Air perlu dikeringkan lembut dengan handuk agar tidak terjadi kelembapan dan masalah kulit.</p>
  <p><strong>Kesimpulan:</strong>手浴 pada pengguna麻痺 harus lembut, stabil, dan menjaga sendi. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-047', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Jika menjalani hemodialisis, mencuci tubuh dengan handuk lembut.</strong></p>
  <p>Soal ini membahas清潔介護 sesuai kondisi pengguna.</p>
  <p><strong>Intinya:</strong> kondisi penyakit memengaruhi cara membersihkan tubuh. Kulit yang mudah kering atau luka harus diperlakukan lembut.</p>
  <p><strong>Pilihan 1 salah.</strong> Pada乾燥性皮膚疾患, sabun yang lebih lembut seperti弱酸性 lebih sesuai. 弱アルカリ性 bisa memperparah kekeringan.</p>
  <p><strong>Pilihan 2 benar.</strong> Orang yang menjalani人工透析 cenderung memiliki kulit kering dan sensitif. Karena itu tubuh dicuci dengan handuk lembut.</p>
  <p><strong>Pilihan 3 salah.</strong> Bagian褥瘡 tidak boleh digosok dengan jari bersabun. Harus dibersihkan dengan lembut sesuai petunjuk medis.</p>
  <p><strong>Pilihan 4 salah.</strong> Pada糖尿病性神経障害, kulit kaki mudah luka dan rasa nyeri bisa berkurang. ナイロンたわし berbahaya karena dapat melukai.</p>
  <p><strong>Pilihan 5 salah.</strong> Bagian yang浮腫 mudah rusak karena kulitnya tegang dan rapuh. Tidak boleh ditekan kuat.</p>
  <p><strong>Kesimpulan:</strong>清潔介護 harus disesuaikan dengan risiko kulit tiap pengguna. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-048', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Kondisi jalur menuju toilet.</strong></p>
  <p>Soal ini menanyakan informasi yang paling diprioritaskan agar Kさん bisa buang air di toilet rumah setelah pulang.</p>
  <p><strong>Intinya:</strong> Kさん sudah mandiri dalam gerakan toilet dan bisa pindah ke toilet dengan pegangan. Maka yang paling penting adalah apakah lingkungan rumah memungkinkan ia mencapai toilet dengan aman.</p>
  <p><strong>Pilihan 1 salah.</strong> Ada atau tidaknya rasa ingin BAK/BAB memang informasi排泄, tetapi bukan prioritas utama untuk mewujudkan penggunaan toilet rumah pada kasus ini.</p>
  <p><strong>Pilihan 2 salah.</strong> Kondisi makan dan minum berkaitan dengan排泄, tetapi tidak langsung menjawab masalah akses ke toilet rumah.</p>
  <p><strong>Pilihan 3 salah.</strong> Karenaトイレ動作 sudah mandiri, melepas dan memakai pakaian kemungkinan bukan masalah terbesar.</p>
  <p><strong>Pilihan 4 salah.</strong> Ada atau tidaknya keluarga penting, tetapi Kさん saat ini mampu melakukan gerakan toilet sendiri.</p>
  <p><strong>Pilihan 5 benar.</strong> Jalur menuju toilet menentukan apakah Kさん bisa sampai ke toilet tanpa jatuh. Lebar lorong, pegangan, hambatan, dan lantai harus dicek.</p>
  <p><strong>Kesimpulan:</strong> untuk pulang ke rumah, cek lingkungan nyata yang akan dipakai. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-049', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Jika posisi duduk tidak stabil, menopang tubuh pengguna.</strong></p>
  <p>Soal ini membahas対応介護福祉職 terhadap pengguna yang melakukan自己導尿.</p>
  <p><strong>Intinya:</strong>挿入カテーテル adalah tindakan yang tidak boleh dilakukan介護職. Namun介護職 dapat membantu lingkungan, posisi, privasi, dan observasi.</p>
  <p><strong>Pilihan 1 benar.</strong> Jika duduk tidak stabil,介護福祉職 boleh menopang tubuh agar pengguna bisa melakukan自己導尿 dengan aman.</p>
  <p><strong>Pilihan 2 salah.</strong> Mengawasi terlalu dekat dapat melanggar privasi. Gunakan tirai atau jarak yang menjaga privasi sambil tetap siap membantu.</p>
  <p><strong>Pilihan 3 salah.</strong>介護職 tidak boleh memegang kateter bersama pengguna dan memasukkannya. Itu termasuk tindakan medis.</p>
  <p><strong>Pilihan 4 salah.</strong> Kateter yang digunakan ulang tidak cukup dicuci air lalu dikeringkan. Perlu cara penyimpanan/disinfeksi sesuai aturan.</p>
  <p><strong>Pilihan 5 salah.</strong> Observasi urine juga perlu dilakukan介護職 dan dicatat, bukan diserahkan seluruhnya kepada pengguna.</p>
  <p><strong>Kesimpulan:</strong> dalam自己導尿,介護職 mendukung keamanan dan privasi tanpa melakukan tindakan medis. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-050', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Setelah pengguna pindah ke dudukan toilet, memastikan posisi duduknya stabil.</strong></p>
  <p>Soal ini membahas介護 saat pengguna kursi roda dengan otot tungkai lemah buang air di toilet.</p>
  <p><strong>Intinya:</strong> saat berpindah dari kursi roda ke toilet, risiko jatuh tinggi. Setelah pindah, stabilitas duduk harus dipastikan sebelum langkah berikutnya.</p>
  <p><strong>Pilihan 1 salah.</strong> Dudukan toilet yang lebih rendah dari lutut membuat berdiri lebih sulit dan membebani lutut serta pinggang.</p>
  <p><strong>Pilihan 2 salah.</strong> Bersandar ke back support sebelum pindah bukan posisi yang baik. Biasanya pengguna perlu duduk agak ke depan agar mudah berdiri.</p>
  <p><strong>Pilihan 3 salah.</strong> Saat移乗, menopang lengan atas bisa menyebabkan nyeri atau cedera. Bantuan lebih tepat pada pinggang atau pusat tubuh sesuai teknik.</p>
  <p><strong>Pilihan 4 benar.</strong> Setelah pindah ke便座,介護職 harus memastikan pengguna duduk stabil agar tidak jatuh saat melepas pakaian atau buang air.</p>
  <p><strong>Pilihan 5 salah.</strong> Menurunkan celana sampai betis sebelum berdiri dapat tersangkut di kaki dan meningkatkan risiko jatuh.</p>
  <p><strong>Kesimpulan:</strong> pada介助排泄, keselamatan saat移乗 dan kestabilan duduk adalah prioritas. Jadi jawaban yang tepat adalah pilihan 4.</p>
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
console.log(`Updated ${updated} explanations for 2021 batch 041-050.`);
