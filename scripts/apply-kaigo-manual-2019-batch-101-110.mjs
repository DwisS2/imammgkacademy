import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2019-101', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Dapat dikombinasikan dengan makan lewat mulut.</strong></p>
  <p>胃ろう adalah pemberian nutrisi langsung ke lambung melalui lubang di perut. Jika kemampuan menelan masih memungkinkan, makan lewat mulut tetap bisa dilakukan bersama胃ろう.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Kemerahan atau erosi di sekitar lubang tidak boleh dibiarkan. Bisa ada kebocoran cairan lambung atau infeksi, sehingga perlu konsultasi ke perawat atau dokter.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Lubang胃ろう dapat mengecil dalam beberapa jam dan menutup dalam sekitar 24 jam. Jika kateter lepas, harus segera ditangani tenaga medis.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Kateter胃ろう perlu diganti berkala sesuai jenisnya.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Makanan blender tidak selalu dilarang. Penggunaannya perlu pengaturan tekstur, air, dan nutrisi sesuai arahan tenaga kesehatan.</p>
  <p><strong>Pilihan 5 benar.</strong> Karena saluran mulut dan tenggorokan tidak dipasangi selang seperti nasogastric tube, oral intake dapat dikombinasikan jika aman.</p>
  <p><strong>Intinya:</strong>胃ろう bukan berarti selalu berhenti makan lewat mulut. Keamanan menelan dan kondisi pengguna harus dinilai.</p>
</section>`],
  ['2019-102', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Hipoglikemia atau低血糖.</strong></p>
  <p>Dさん memakai insulin, tetapi sejak pilek makan hanya sekitar setengah dari biasanya. Jika insulin tetap sama sementara asupan makanan turun, gula darah bisa turun terlalu rendah.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Demam karena pilek mungkin ada, tetapi gejala utama pada soal lebih khas低血糖.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Dehidrasi juga mungkin karena makan dan minum berkurang, tetapi keringat dingin, wajah pucat, berdebar, dan melayang lebih mengarah ke低血糖.</p>
  <p><strong>Pilihan 3 benar.</strong> Gejala低血糖 antara lain keringat dingin, palpitasi, pusing atau melayang, wajah pucat, gemetar, dan bisa berlanjut ke gangguan kesadaran. Harus segera konsultasi tenaga medis.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Anemia bisa menyebabkan berdebar dan pusing, tetapi keringat pada kasus insulin dan makan menurun lebih menunjukkan低血糖.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Saat ini belum dijelaskan ada gangguan kesadaran, tetapi jika低血糖 berlanjut, itu bisa terjadi.</p>
  <p><strong>Intinya:</strong> pengguna insulin yang makan berkurang dan muncul keringat dingin/berdebar harus dicurigai低血糖.</p>
</section>`],
  ['2019-103', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Kuku pengguna dipotong pendek.</strong></p>
  <p>Kulit lansia mudah kering karena produksi keringat dan minyak kulit menurun. Kulit kering sering menimbulkan gatal, terutama di tungkai dan punggung.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Gatal karena kulit kering tidak jarang pada lansia. Justru cukup sering terjadi.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Mengurangi minum dapat memperburuk kekeringan. Cairan tetap perlu cukup sesuai kondisi medis.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Kulit kering pada lansia sering muncul di tungkai bawah dan punggung, bukan terutama wajah.</p>
  <p><strong>Pilihan 4 benar.</strong> Kuku pendek mengurangi luka garukan saat pengguna tidak sadar menggaruk, terutama saat tidur.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Menggaruk hanya meredakan sebentar, lalu kulit makin rusak dan gatal bisa makin kuat karena iritasi.</p>
  <p><strong>Intinya:</strong> kulit kering-gatal dirawat dengan pelembap, air cukup, menghindari garukan kuat, dan menjaga kuku pendek.</p>
</section>`],
  ['2019-104', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Berdiri dari bak mandi dilakukan perlahan.</strong></p>
  <p>Mandi dapat menyebabkan perubahan tekanan darah dan suhu tubuh. Pada lansia, risiko jatuh atau pingsan di kamar mandi cukup tinggi, sehingga gerakan harus perlahan.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Kecelakaan terkait mandi di rumah bukan hal langka. Kamar mandi adalah tempat berisiko tinggi.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Orang dengan penyakit jantung tidak otomatis dianjurkan berendam seluruh tubuh. Cara mandi perlu mengurangi beban jantung, misalnya shower sesuai kondisi.</p>
  <p><strong>Pilihan 3 benar.</strong> Setelah berendam, tekanan darah bisa turun. Berdiri cepat dapat menyebabkan pusing atau orthostatic hypotension.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Mandi segera setelah makan dapat mengganggu proses pencernaan dan membebani tubuh.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Setelah mandi, tubuh kehilangan cairan lewat keringat. Cairan perlu diberikan sesuai kondisi.</p>
  <p><strong>Intinya:</strong> mandi aman berarti suhu sesuai, hindari setelah makan, berdiri perlahan, dan cukup cairan setelah mandi.</p>
</section>`],
  ['2019-105', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Saat BAB, sfingter anus luar dikendurkan secara sadar.</strong></p>
  <p>排便 membutuhkan gerakan usus, tekanan perut, postur yang tepat, dan relaksasi otot sekitar anus.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Posisi telentang sulit untuk mengejan dan tidak memudahkan BAB. Posisi duduk lebih sesuai.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Saraf simpatis cenderung menghambat gerakan usus. Parasimpatis lebih berperan dalam meningkatkan peristaltik.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Makan justru dapat memicu refleks gastrocolic dan menimbulkan rasa ingin BAB.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> BAB dibantu oleh peningkatan tekanan perut, bukan menurunkannya.</p>
  <p><strong>Pilihan 5 benar.</strong> Sfingter anus luar dapat dikendalikan sadar. Saat BAB, otot ini perlu rileks agar feses keluar.</p>
  <p><strong>Intinya:</strong> BAB lancar butuh posisi duduk, tekanan perut yang sesuai, peristaltik, dan relaksasi anus.</p>
</section>`],
  ['2019-106', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Seiring bertambah usia, waktu tidur menjadi lebih pendek.</strong></p>
  <p>Pola tidur berubah dengan usia. Lansia sering mengalami tidur lebih pendek, mudah terbangun malam, dan bangun terlalu pagi.</p>
  <p><strong>Pilihan 1 benar.</strong> Secara umum, waktu tidur dan tidur nyenyak dapat berkurang seiring penuaan.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Gangguan tidur banyak dipengaruhi stres, kebiasaan hidup, penyakit, obat, dan ritme harian, bukan sebagian besar genetik.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Hypersomnia bukan sekadar tidur lama, tetapi rasa kantuk berlebihan di siang hari meski tidur malam cukup.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Suhu tubuh bagian dalam turun saat tidur. Penurunan ini membantu tubuh masuk ke tidur.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Siklus tidur sekitar 90 sampai 110 menit, bukan sekitar 60 menit.</p>
  <p><strong>Intinya:</strong> lansia sering tidur lebih pendek dan lebih mudah terbangun, dengan siklus tidur sekitar 90 menit.</p>
</section>`],
  ['2019-107', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Restless legs syndrome membaik jika tungkai digerakkan.</strong></p>
  <p>Restless legs syndrome atauむずむず脚症候群 menyebabkan sensasi tidak nyaman pada kaki, terutama sore sampai malam, dan membuat orang ingin menggerakkan kaki.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Lansia sering terbangun malam karena tidur lebih dangkal. Tidak selalu karena minum terlalu banyak.</p>
  <p><strong>Pilihan 2 benar.</strong> Pada restless legs syndrome, sensasi tidak nyaman di kaki berkurang saat kaki digerakkan, tetapi ini bisa mengganggu tidur.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Tidur telentang dapat memperburuk mendengkur. Posisi miring atau penyesuaian bantal lebih membantu.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> “Menabung tidur” tidak efektif. Tidur perlu ritme teratur.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Alkohol sebelum tidur bisa membuat cepat mengantuk, tetapi kualitas tidur menjadi dangkal dan mudah terbangun.</p>
  <p><strong>Intinya:</strong> restless legs = kaki terasa tidak nyaman saat istirahat, membaik saat digerakkan, dan dapat menyebabkan insomnia.</p>
</section>`],
  ['2019-108', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Tahap marah.</strong></p>
  <p>Menurut Kübler-Ross, proses psikologis menghadapi kematian sering dijelaskan sebagai denial, anger, bargaining, depression, acceptance. Eさん berkata dengan keras dan bertanya mengapa hanya dirinya yang terkena kanker.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Denial adalah tahap menyangkal atau belum dapat menerima kenyataan kematian.</p>
  <p><strong>Pilihan 2 benar.</strong> Eさん menunjukkan kemarahan terhadap kenyataan penyakitnya, seperti “mengapa saya harus kena kanker”. Ini sesuai tahap anger.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Bargaining adalah tahap seperti berharap ada pertukaran atau mukjizat agar kematian ditunda.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Depression adalah tahap putus asa atau sangat sedih setelah menyadari kenyataan tidak bisa dihindari.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Acceptance adalah tahap menerima kenyataan dengan lebih tenang.</p>
  <p><strong>Intinya:</strong> kalimat “kenapa saya?” dengan nada keras menunjukkan tahap marah.</p>
</section>`],
  ['2019-109', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Saliva atau唾液.</strong></p>
  <p>Standard precautions menganggap darah, cairan tubuh selain keringat, sekret, ekskret, mukosa, dan kulit yang luka sebagai bahan yang berisiko infeksi.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Keringat biasanya dikecualikan dari cairan tubuh yang dianggap berisiko dalam standard precautions, kecuali bercampur darah.</p>
  <p><strong>Pilihan 2 benar.</strong> Saliva termasuk sekret/cairan tubuh yang harus diperlakukan hati-hati karena berisiko membawa mikroorganisme.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Nutrisi enteral bukan target utama standard precautions sebagai bahan infeksi.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Kulit utuh tanpa luka bukan target berisiko. Kulit yang luka termasuk target.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Suction tube yang belum digunakan belum terkontaminasi.</p>
  <p><strong>Intinya:</strong> standard precautions: darah, cairan tubuh selain keringat, sekret, ekskret, mukosa, dan kulit luka dianggap berisiko.</p>
</section>`],
  ['2019-110', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Saat mandi, suction dilakukan sebelum dan sesudah mandi.</strong></p>
  <p>喀痰吸引 dilakukan sesuai kebutuhan pengguna, bukan berdasarkan jadwal kaku. Tujuannya membantu jalan napas tetap terbuka dan mencegah sumbatan dahak.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Suction tidak dilakukan otomatis setiap 1 jam. Dilakukan saat dibutuhkan, misalnya dahak banyak atau pengguna meminta.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Setelah makan, saliva dan dahak bisa meningkat. Jika diperlukan, suction setelah makan dapat dilakukan sesuai prosedur.</p>
  <p><strong>Pilihan 3 benar.</strong> Jika dahak banyak, suction sebelum mandi membantu mencegah kesulitan napas. Setelah mandi, uap dan kelembapan membuat dahak lebih mudah keluar, sehingga suction juga bisa tepat.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Saat tidur pun suction dilakukan jika dibutuhkan untuk mencegah sumbatan jalan napas.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Telentang lama dapat membuat dahak menumpuk ke belakang. Posisi tubuh perlu dibuat agar dahak mudah keluar.</p>
  <p><strong>Intinya:</strong> suction dilakukan sesuai kebutuhan, terutama saat dahak mengganggu, termasuk sebelum/sesudah mandi jika sesuai kondisi.</p>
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
console.log(`Updated ${updated} explanations for 2019 batch 101-110.`);
