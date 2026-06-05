import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2017-101', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 1.200 kcal.</strong></p>
  <p>Kebutuhan energi per hari dihitung dari metabolisme basal dikalikan faktor aktivitas dan faktor stres.</p>
  <p>Pada kasus ini, metabolisme basal adalah 980 kcal.</p>
  <p>Karena pengguna tirah baring, faktor aktivitasnya 1,2.</p>
  <p>Karena tidak ada侵襲 atau stres tubuh seperti operasi, luka berat, atau infeksi berat, faktor stresnya 1,0.</p>
  <p>Perhitungannya adalah 980 × 1,2 × 1,0 = 1.176 kcal.</p>
  <p>Angka pilihan yang paling dekat adalah 1.200 kcal.</p>
</section>`],
  ['2017-102', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Fase faring atau咽頭期.</strong></p>
  <p>Kalimat soal menjelaskan makanan bergerak dari area tenggorokan menuju esofagus.</p>
  <p>Pada fase ini, langit-langit lunak naik untuk menutup jalur ke rongga hidung, lalu laring naik dan epiglotis menutup agar makanan tidak masuk ke saluran napas.</p>
  <p>Ini adalah ciri <strong>咽頭期</strong>, yaitu fase faring.</p>
  <p>先行期 adalah fase mengenali makanan, seperti melihat makanan dan memperkirakan tekstur atau rasa.</p>
  <p>準備期 adalah fase memasukkan makanan ke mulut dan mengunyah.</p>
  <p>口腔期 adalah fase membentuk makanan menjadi bolus yang siap ditelan dan mendorongnya ke belakang mulut.</p>
  <p>食道期 adalah fase makanan dibawa melalui esofagus menuju lambung dengan gerakan peristaltik.</p>
</section>`],
  ['2017-103', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Dari kulit terjadi insensible perspiration sekitar 500 sampai 600 ml per hari.</strong></p>
  <p>不感蒸泄 adalah kehilangan air dari tubuh yang tidak terasa sebagai keringat, misalnya melalui kulit dan pernapasan.</p>
  <p>Pada orang dewasa sehat, totalnya sekitar 900 ml per hari. Sekitar 600 ml berasal dari kulit dan sekitar 300 ml dari napas.</p>
  <p>Pilihan 1 salah karena permukaan kulit normalnya bersifat lemah asam, bukan lemah basa.</p>
  <p>Pilihan 3 salah karena kelenjar keringat paling banyak bukan di dahi.</p>
  <p>Pilihan 4 salah karena kelenjar keringat aktif saat suhu tubuh naik, bukan saat suhu tubuh turun.</p>
  <p>Pilihan 5 salah karena pada lansia, sekresi kulit seperti sebum cenderung menurun, bukan meningkat.</p>
</section>`],
  ['2017-104', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menjaga kelembapan.</strong></p>
  <p>Penyembuhan luka kulit yang tidak terinfeksi akan lebih baik jika area luka dijaga dalam lingkungan lembap yang sesuai.</p>
  <p>Ini disebut moist wound healing, yaitu menjaga luka tidak terlalu kering agar proses perbaikan jaringan berjalan lebih baik.</p>
  <p>Pilihan 1 salah karena dulu luka sering dikeringkan, tetapi sekarang pendekatan yang tepat adalah menjaga kelembapan yang sesuai.</p>
  <p>Pilihan 2 salah karena jika tidak ada infeksi, disinfeksi tidak diperlukan dan bisa mengganggu jaringan baru.</p>
  <p>Pilihan 3 salah karena memijat area luka adalah tindakan yang tidak boleh dilakukan.</p>
  <p>Pilihan 5 salah karena memberi tekanan pada luka dapat membebani area luka dan menghambat penyembuhan.</p>
</section>`],
  ['2017-105', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Penurunan fungsi kelompok otot dasar panggul.</strong></p>
  <p>Gさん mengalami urine bocor saat bersin atau batuk.</p>
  <p>Kondisi ini khas untuk stress urinary incontinence, yaitu inkontinensia yang terjadi saat tekanan perut meningkat.</p>
  <p>Penyebab yang paling sesuai adalah melemahnya otot dasar panggul yang seharusnya membantu menahan keluarnya urine.</p>
  <p>Pilihan 1 tidak tepat karena tidak ada informasi tentang penyakit saraf.</p>
  <p>Pilihan 3 tidak tepat karena terlalu banyak minum dapat menambah jumlah urine dan frekuensi buang air kecil, tetapi bukan penyebab utama bocor saat batuk atau bersin.</p>
  <p>Pilihan 4 lebih berkaitan dengan kandung kemih overaktif yang menyebabkan sering buang air kecil atau dorongan mendadak.</p>
  <p>Pilihan 5 tidak didukung oleh informasi dalam kasus.</p>
</section>`],
  ['2017-106', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Sering terbangun di tengah tidur.</strong></p>
  <p>Pada lansia, tidur cenderung menjadi lebih dangkal.</p>
  <p>Karena tidur lebih dangkal, lansia lebih mudah terbangun di tengah malam.</p>
  <p>Pilihan 1 salah karena waktu tidur malam cenderung menjadi lebih pendek.</p>
  <p>Pilihan 2 salah karena tidur bukan semakin dalam, tetapi semakin dangkal.</p>
  <p>Pilihan 3 salah karena早朝覚醒 atau bangun terlalu pagi justru lebih sering terjadi.</p>
  <p>Pilihan 5 salah karena waktu tidur REM cenderung menurun pada lansia.</p>
</section>`],
  ['2017-107', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Advance directive adalah dokumen yang menuliskan perawatan medis yang diinginkan saat komunikasi menjadi sulit.</strong></p>
  <p>事前指示書 berisi keinginan seseorang tentang perawatan medis jika suatu saat ia tidak mampu menyampaikan keputusan sendiri.</p>
  <p>Isinya dapat mencakup terapi yang ingin diterima, terapi yang tidak ingin diterima, penunjukan wakil pengambil keputusan, dan pilihan tentang perpanjangan hidup atau kematian bermartabat.</p>
  <p>Pilihan 1 salah karena尊厳死 berarti membiarkan kematian terjadi secara alami tanpa terapi perpanjangan hidup yang tidak diinginkan ketika pemulihan tidak lagi diharapkan.</p>
  <p>Pilihan 2 salah karena積極的安楽死 berarti mempercepat kematian secara aktif untuk menghilangkan penderitaan pasien.</p>
  <p>Pilihan 3 salah karena脳死 adalah hilangnya seluruh fungsi otak termasuk batang otak, bukan sekadar koma tanpa kesadaran.</p>
  <p>Pilihan 4 salah karena grief care adalah dukungan bagi orang yang berduka karena kehilangan orang dekat, bukan penunjukan wakil pengambil keputusan.</p>
</section>`],
  ['2017-108', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Undang-Undang Pekerja Sosial dan介護福祉士.</strong></p>
  <p>喀痰吸引等 yang dilakukan介護福祉士 berdasarkan instruksi dokter diatur dalam <strong>社会福祉士及び介護福祉士法</strong>.</p>
  <p>Ketentuan ini dimasukkan melalui revisi hukum tahun 2012.</p>
  <p>Intinya,介護福祉士 dapat melakukan tindakan tertentu seperti suction dahak dalam lingkup yang diizinkan, setelah memenuhi syarat dan berada di bawah instruksi dokter.</p>
  <p>Karena dasar hukumnya adalah社会福祉士及び介護福祉士法, pilihan 1 benar.</p>
</section>`],
  ['2017-109', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Posisi tubuh bagian atas dinaikkan 10 sampai 30 derajat.</strong></p>
  <p>Saat dahak menumpuk di rongga mulut, posisi tubuh bagian atas dinaikkan agar dahak tidak mudah jatuh ke tenggorokan.</p>
  <p>Posisi semi-upright 10 sampai 30 derajat membantu menjaga keamanan saat suction.</p>
  <p>Pilihan 1 salah karena kepala lebih rendah dari paru-paru membuat pengguna tidak nyaman dan berisiko.</p>
  <p>Pilihan 2 dan 3 juga tidak tepat karena posisi tersebut menyulitkan dan bisa membuat pengguna merasa berat.</p>
  <p>Pilihan 4 kurang tepat karena duduk di tepi tempat tidur dapat menyulitkan memasukkan suction tube dan menjaga kestabilan posisi.</p>
</section>`],
  ['2017-110', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. A.</strong></p>
  <p>Ketika介護福祉士 melakukan suction dari rongga hidung, batas area yang boleh dicapai adalah sebelum faring.</p>
  <p>介護福祉士 tidak boleh memasukkan suction tube sampai jauh ke dalam area faring.</p>
  <p>Pada gambar soal, posisi yang berada sebelum faring adalah A.</p>
  <p>Pilihan B sampai E berada di area faring atau lebih dalam, sehingga tidak sesuai dengan batas tindakan yang diperbolehkan untuk介護福祉士.</p>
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
console.log(`Updated ${updated} explanations for 2017 batch 101-110.`);
