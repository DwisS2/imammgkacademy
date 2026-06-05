import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2019-041', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Saat pindah ke kursi roda, stabilkan pusat gravitasi lalu arahkan ujung kaki dan tubuh ke kursi roda.</strong></p>
  <p>Soal ini membahas teknik全介助 saat memindahkan pengguna dari tempat tidur ke kursi roda. Prinsipnya adalah menjaga keselamatan pengguna dan tubuh介護職, serta mengarahkan gerakan sesuai arah pindah.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Mengangkat tubuh dengan menarik pergelangan tangan berbahaya. Sendi pengguna bisa sakit atau cedera. Dukungan sebaiknya diberikan pada area yang lebih stabil, misalnya sekitar punggung atau tulang belikat.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Saat duduk di tepi tempat tidur, posisi pengguna tidak stabil.介護職 harus menopang tubuh dengan posisi aman, bukan merendah dengan tumit terangkat yang membuat dirinya sendiri tidak stabil.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Saat berdiri, tubuh tidak ditarik lurus ke atas dari lengan. Gerakan berdiri membutuhkan tubuh condong ke depan seperti membungkuk ringan.</p>
  <p><strong>Pilihan 4 benar.</strong> Mengarahkan ujung kaki dan tubuh ke kursi roda membantu perpindahan mengikuti arah tujuan. Pusat gravitasi yang stabil juga mengurangi risiko jatuh dan cedera.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Duduk lebih dalam juga membutuhkan gerakan tubuh ke depan dan perpindahan pusat gravitasi, bukan hanya gerakan naik turun.</p>
  <p><strong>Intinya:</strong> transfer yang aman mengikuti arah gerak alami tubuh. Jangan menarik lengan; stabilkan tubuh, arahkan kaki, dan pindahkan berat badan dengan benar.</p>
</section>`],
  ['2019-042', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Meletakkan bantal di atas overbed table lalu membuat tubuh bagian atas condong ke depan.</strong></p>
  <p>Bさん mengalami asma, batuk terus, dan merasa sulit bernapas. Pada serangan asma atau sesak napas, posisi yang memudahkan pernapasan adalah posisi tubuh bagian atas dinaikkan dan dada diberi ruang.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Posisi tengkurap dengan wajah ke samping tidak tepat untuk sesak asma. Posisi ini dapat membuat dada sulit bergerak.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Menumpuk bantal untuk menaikkan kepala saja belum cukup. Yang dibutuhkan adalah membantu dada dan diafragma bekerja lebih mudah.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Posisi miring kiri bukan pilihan utama untuk serangan asma. Prinsipnya adalah menaikkan tubuh bagian atas.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Fowler position memang membantu, tetapi pada kondisi ini posisi duduk condong ke depan lebih memudahkan napas.</p>
  <p><strong>Pilihan 5 benar.</strong> Duduk dan mencondongkan tubuh ke depan dengan penopang membuat otot bantu napas lebih mudah bekerja dan dada lebih terbuka. Ini sering lebih nyaman saat sesak.</p>
  <p><strong>Intinya:</strong> saat asma atau sesak, jangan membaringkan datar. Bantu pengguna duduk tegak atau condong ke depan dengan penopang yang aman.</p>
</section>`],
  ['2019-043', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Tongkat penopang lengan bawah atau platform crutch.</strong></p>
  <p>Pengguna dengan rheumatoid arthritis mengalami deformitas dan nyeri pada pergelangan tangan. Karena itu, alat bantu jalan harus mengurangi beban pada pergelangan tangan.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Lofstrand crutch membantu memakai kekuatan lengan, tetapi tetap membutuhkan pegangan tangan. Ini kurang cocok jika pergelangan tangan sakit.</p>
  <p><strong>Pilihan 2 benar.</strong> Platform crutch memiliki bagian untuk menopang lengan bawah. Beban tidak hanya bertumpu pada telapak atau pergelangan tangan, sehingga lebih cocok untuk orang dengan nyeri atau deformitas pada pergelangan tangan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Kruk ketiak lebih sering digunakan pada gangguan tungkai, patah tulang kaki, atau kondisi yang membutuhkan pengurangan beban pada kaki.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Tongkat multi-point lebih stabil dari tongkat biasa, tetapi tetap memerlukan genggaman tangan dan beban pada pergelangan.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Tongkat model walker cocok untuk kelemahan kaki atau keseimbangan yang menurun, tetapi soal menekankan masalah pergelangan tangan.</p>
  <p><strong>Intinya:</strong> jika pergelangan tangan nyeri atau berubah bentuk, pilih alat yang menopang lengan bawah, bukan yang membebani genggaman tangan.</p>
</section>`],
  ['2019-044', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Saat gerakan peristaltik usus menurun, masukkan makanan tinggi serat.</strong></p>
  <p>Soal ini menanyakan penyesuaian makanan sesuai perubahan fungsi tubuh. Setiap perubahan fisik membutuhkan respons yang tepat, bukan sekadar mengganti makanan secara sembarangan.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Jika kemampuan mengunyah menurun, makanan bisa dipotong kecil, dilembutkan, atau disesuaikan teksturnya. Tidak tepat jika langsung menjadikan mie sebagai pusat makanan.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Jika kemampuan mengecap menurun, jangan langsung menambah garam. Garam berlebihan berisiko bagi kesehatan. Bisa gunakan rasa asam ringan, aroma, atau makanan yang mendukung fungsi pengecap seperti sumber zinc.</p>
  <p><strong>Pilihan 3 benar.</strong> Serat makanan membantu merangsang usus dan mendorong gerakan peristaltik. Ini membantu mencegah konstipasi.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Saat rasa haus menurun, dukungan utama adalah menawarkan minum secara teratur. Rasa asam saja tidak cukup untuk mencegah dehidrasi.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Ice massage dapat membantu latihan menelan dan merangsang saliva, tetapi lebih efektif dilakukan sebelum makan, bukan setelah makan.</p>
  <p><strong>Intinya:</strong> fungsi usus yang menurun dibantu dengan serat, cairan, dan aktivitas sesuai kemampuan.</p>
</section>`],
  ['2019-045', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memastikan setiap suapan sudah ditelan.</strong></p>
  <p>Pengguna dengan右片麻痺 dapat mengalami gangguan gerak pada sisi kanan tubuh, termasuk kemungkinan gangguan di rongga mulut dan kemampuan menelan. Saat membantu makan, keselamatan menelan harus diprioritaskan.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Makanan sebaiknya dimasukkan ke sisi yang tidak lumpuh atau lebih kuat. Jika sisi kanan lumpuh, memasukkan makanan ke kanan dapat membuat makanan tersisa di pipi dan meningkatkan risiko tersedak.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Lengan kiri adalah sisi yang tidak lumpuh. Jika memungkinkan, pengguna perlu didorong untuk memakai kemampuan yang masih ada, misalnya memegang sendok.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Hemiplegia tidak otomatis berarti harus makanan cincang. Bentuk makanan harus ditentukan berdasarkan kemampuan mengunyah dan menelan.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Sendok lebih tepat diarahkan ke bibir bawah, karena mulut terbuka dengan gerakan rahang bawah.</p>
  <p><strong>Pilihan 5 benar.</strong> Memastikan setiap suapan tertelan mencegah penumpukan makanan dan mengurangi risiko aspirasi atau tersedak. Kecepatan makan harus mengikuti pengguna.</p>
  <p><strong>Intinya:</strong> pada hemiplegia, perhatikan sisi yang kuat, kemampuan menelan, dan jangan memaksa tempo makan.</p>
</section>`],
  ['2019-046', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Berat badan menurun 3% atau lebih dalam 1 bulan.</strong></p>
  <p>PEM atau <strong>Protein Energy Malnutrition</strong> adalah kondisi kekurangan protein dan energi. Salah satu tanda pentingnya adalah penurunan berat badan yang jelas dalam waktu relatif singkat.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Jika低栄養 terjadi, kekuatan tubuh cenderung menurun. Perbaikan tingkat介護 tidak menunjukkan PEM.</p>
  <p><strong>Pilihan 2 benar.</strong> Penurunan berat badan 3% atau lebih dalam 1 sampai 6 bulan termasuk indikator yang perlu dicurigai sebagai低栄養 atau PEM.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> BMI 25 atau lebih adalah indikator obesitas, bukan kekurangan gizi. Kurus biasanya dinilai dari BMI di bawah 18,5.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Tekanan darah rendah bisa muncul karena berbagai sebab, tetapi bukan indikator utama PEM.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Suara serak lebih mungkin berkaitan dengan tenggorokan atau kekurangan cairan, bukan tanda utama PEM.</p>
  <p><strong>Intinya:</strong> curigai低栄養 jika ada penurunan berat badan, BMI rendah, atau nilai albumin serum rendah.</p>
</section>`],
  ['2019-047', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mencuci sambil memegang pergelangan kaki pada sisi yang sedang dibersihkan.</strong></p>
  <p>Soal ini membahas prosedur足浴 di atas tempat tidur. Tujuannya adalah membersihkan kaki, memberi rasa nyaman, dan menjaga keselamatan pengguna.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Untuk足浴, kaki perlu dapat ditempatkan dengan stabil. Biasanya lutut ditopang dengan bantal agar telapak kaki dapat diarahkan dan tubuh tetap nyaman.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Suhu air harus dicek dulu oleh介護職 agar tidak terlalu panas, lalu dikonfirmasi kepada pengguna apakah terasa nyaman.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Paparan tubuh harus seminimal mungkin. Tidak perlu membuka seluruh tungkai jika hanya kaki yang dirawat.</p>
  <p><strong>Pilihan 4 benar.</strong> Saat mencuci, pegang pergelangan kaki agar kaki tidak goyah. Ini membuat perawatan lebih aman dan nyaman.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Mengangkat kedua kaki sekaligus bisa membuat pengguna takut atau tidak stabil. Lakukan satu sisi dengan hati-hati.</p>
  <p><strong>Intinya:</strong> foot bath di tempat tidur harus menjaga suhu, privasi, stabilitas kaki, dan rasa aman pengguna.</p>
</section>`],
  ['2019-048', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Sebelum membilas, bersihkan busa berlebih dengan handuk.</strong></p>
  <p>Soal ini membahas keramas di tempat tidur menggunakan Kelly pad. Pada pengguna yang lama berbaring, perawatan harus cepat, nyaman, dan mencegah air mengalir ke punggung atau tempat tidur.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Posisi telentang dengan lutut lurus bisa tidak nyaman. Lutut dapat sedikit ditekuk dan ditopang agar tubuh lebih rileks.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Air sebaiknya dibasahkan ke rambut lalu diratakan ke kulit kepala, bukan langsung dituangkan keras ke kulit kepala.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Saat mencuci bagian belakang kepala, kepala tidak ditekuk ke depan. Kepala cukup ditopang dan sedikit diangkat agar busa tidak mengalir ke punggung.</p>
  <p><strong>Pilihan 4 benar.</strong> Mengelap busa berlebih sebelum membilas mengurangi jumlah air yang dibutuhkan, mempercepat proses, dan mengurangi risiko tempat tidur basah.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Membilas dari posisi terlalu tinggi membuat air mudah terciprat. Tuangkan air dari dekat kepala dengan hati-hati.</p>
  <p><strong>Intinya:</strong> keramas di tempat tidur harus mengurangi air berlebih, mencegah percikan, dan menjaga kenyamanan posisi pengguna.</p>
</section>`],
  ['2019-049', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mencuci tanpa menggosok kulit.</strong></p>
  <p>Kulit lansia yang kering lebih mudah iritasi dan terluka. Saat mandi, tujuan perawatan adalah membersihkan tanpa merusak lapisan pelindung kulit.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Sabun alkali cenderung lebih mengiritasi kulit. Untuk kulit kering, sabun yang lembut atau弱酸性 lebih sesuai.</p>
  <p><strong>Pilihan 2 benar.</strong> Kulit yang kering tidak tahan gesekan. Mencuci harus lembut, tanpa menggosok kuat.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Bahan sulfur dapat memperburuk kekeringan kulit. Jika memakai入浴剤, pilih yang melembapkan dan perhatikan risiko lantai licin.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Air di atas 42 derajat terlalu panas dan dapat memperparah kulit kering. Suhu sekitar 38 sampai 40 derajat lebih aman.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Pelembap paling efektif dioleskan sebelum kulit benar-benar kering, agar kelembapan terkunci.</p>
  <p><strong>Intinya:</strong> kulit kering dirawat dengan air tidak terlalu panas, sabun lembut, tanpa gosokan kuat, dan pelembap segera setelah mandi.</p>
</section>`],
  ['2019-050', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menghangatkan pispot sebelum digunakan.</strong></p>
  <p>Soal ini membahas bantuan eliminasi di tempat tidur dengan差し込み便器 untuk lansia yang masih bisa mengangkat pinggul. Dukungan harus menjaga kenyamanan, privasi, dan posisi yang membantu排泄.</p>
  <p><strong>Pilihan 1 benar.</strong> Pispot yang dingin terasa tidak nyaman saat menyentuh kulit. Menghangatkannya sebelum digunakan membantu pengguna lebih rileks.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Agar pengguna bisa mengangkat pinggul, lutut perlu ditekuk dan telapak kaki menapak di tempat tidur. Kaki tidak diluruskan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Pada laki-laki, urinal biasanya lebih sesuai untuk buang air kecil. Menempelkan tisu di ujung penis bukan cara utama.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Untuk排便, posisi tubuh bagian atas yang sedikit dinaikkan membantu karena gravitasi ikut membantu proses buang air.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Menunggu di sisi tempat tidur dapat membuat pengguna tidak nyaman dan sulit排泄.介護職 harus menjaga privasi tetapi tetap siap dipanggil.</p>
  <p><strong>Intinya:</strong> bantuan排泄 di tempat tidur harus memperhatikan suhu alat, posisi tubuh, privasi, dan respons cepat saat pengguna memanggil.</p>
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
console.log(`Updated ${updated} explanations for 2019 batch 041-050.`);
