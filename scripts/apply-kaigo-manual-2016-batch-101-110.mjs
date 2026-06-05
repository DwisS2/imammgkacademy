import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2016-101', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Deep vein thrombosis - bangun dari tempat tidur.</strong></p>
  <p>廃用症候群 atau disuse syndrome adalah kumpulan gangguan yang terjadi karena tubuh terlalu lama tidak digunakan, misalnya terlalu lama tirah baring atau tidak banyak bergerak.</p>
  <p>Salah satu masalah yang dapat muncul adalah deep vein thrombosis, yaitu terbentuknya bekuan darah di pembuluh vena dalam, terutama di kaki.</p>
  <p>Risikonya meningkat ketika kaki lama tidak digerakkan dan aliran darah menjadi lambat.</p>
  <p>Pencegahannya adalah 離床, yaitu mulai bangun dari tempat tidur, duduk, berdiri, berjalan sesuai kemampuan, dan menggerakkan tungkai.</p>
  <p>Pilihan 1 salah karena muscle atrophy dicegah dengan latihan gerak dan penggunaan otot, bukan terutama dengan berjemur.</p>
  <p>Pilihan 2 salah karena joint contracture justru dicegah dengan latihan rentang gerak, bukan membatasi gerakan.</p>
  <p>Pilihan 4 salah karena pressure ulcer dicegah dengan perubahan posisi dan mengurangi tekanan, bukan hanya istirahat diam.</p>
  <p>Pilihan 5 salah karena delirium tidak dicegah dengan rawat inap sebagai prinsip utama. Yang penting adalah orientasi, aktivitas, tidur, hidrasi, dan lingkungan yang stabil.</p>
</section>`],
  ['2016-102', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Lemak.</strong></p>
  <p>Zat gizi yang menghasilkan energi utama adalah protein, karbohidrat atau 糖質, dan lemak atau 脂質.</p>
  <p>Protein menghasilkan sekitar 4 kcal per 1 gram.</p>
  <p>Karbohidrat juga menghasilkan sekitar 4 kcal per 1 gram.</p>
  <p>Lemak menghasilkan sekitar 9 kcal per 1 gram, sehingga paling tinggi di antara pilihan yang ada.</p>
  <p>Vitamin tidak menjadi sumber energi.</p>
  <p>Mineral juga tidak menghasilkan energi, tetapi berfungsi membantu kerja tubuh seperti pembentukan tulang, cairan tubuh, dan fungsi saraf.</p>
</section>`],
  ['2016-103', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Aktivitas menurun.</strong></p>
  <p>Dehidrasi terjadi ketika cairan tubuh berkurang, misalnya karena kurang minum, banyak berkeringat, demam, diare, atau asupan makan dan minum menurun.</p>
  <p>Saat tubuh kekurangan cairan, orang mudah lemas, cepat lelah, konsentrasi menurun, dan aktivitasnya ikut menurun.</p>
  <p>Gejala lain yang sering muncul adalah mulut kering, kulit kering, jumlah urine berkurang, warna urine lebih pekat, dan suhu tubuh dapat naik.</p>
  <p>Pilihan 1 salah karena edema berarti bengkak akibat penumpukan cairan, bukan kekurangan cairan.</p>
  <p>Pilihan 3 salah karena dehidrasi lebih mudah disertai kenaikan suhu tubuh, bukan hipotermia sebagai gejala khas.</p>
  <p>Pilihan 4 salah karena dehidrasi biasanya membuat urine berkurang, bukan banyak urine.</p>
  <p>Pilihan 5 salah karena kulit cenderung kering, bukan lembap.</p>
</section>`],
  ['2016-104', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Fungsi pencernaan meningkat.</strong></p>
  <p>Mandi dengan suhu 38 sampai 41 derajat termasuk suhu hangat yang relatif nyaman.</p>
  <p>Suhu seperti ini membuat saraf parasimpatis lebih dominan.</p>
  <p>Saraf parasimpatis bekerja saat tubuh rileks, mirip kondisi setelah makan atau saat istirahat.</p>
  <p>Jika saraf parasimpatis dominan, pencernaan menjadi lebih aktif, sehingga fungsi pencernaan meningkat.</p>
  <p>Pilihan 1, 2, dan 5 lebih menggambarkan pengaruh saraf simpatis, yaitu tubuh menjadi tegang, denyut jantung meningkat, tekanan darah naik, dan otot lebih tegang.</p>
  <p>Pilihan 3 tidak tepat karena relaksasi kandung kemih bukan efek utama yang ditanyakan dalam konteks mandi air hangat ini.</p>
</section>`],
  ['2016-105', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Jejunum atau 空腸.</strong></p>
  <p>Usus halus atau 小腸 terdiri dari tiga bagian.</p>
  <p>Bagian pertama adalah duodenum atau 十二指腸.</p>
  <p>Bagian kedua adalah jejunum atau 空腸.</p>
  <p>Bagian ketiga adalah ileum atau 回腸.</p>
  <p>Karena 空腸 termasuk bagian usus halus, pilihan 2 benar.</p>
  <p>Pilihan 1, 3, 4, dan 5 adalah bagian dari usus besar: cecum, sigmoid colon, ascending colon, dan rectum.</p>
</section>`],
  ['2016-106', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Urge incontinence atau 切迫性尿失禁.</strong></p>
  <p>切迫性尿失禁 adalah kondisi ketika seseorang tiba-tiba merasa ingin buang air kecil dengan sangat kuat, lalu tidak sempat menahan sampai toilet.</p>
  <p>Kata kuncinya adalah "merasa ingin kencing, tetapi tidak bisa menahan".</p>
  <p>腹圧性尿失禁 terjadi saat urine keluar karena tekanan perut meningkat, misalnya saat batuk, tertawa, bersin, atau mengangkat barang.</p>
  <p>溢流性尿失禁 terjadi ketika urine sulit keluar, kandung kemih terlalu penuh, lalu urine menetes sedikit demi sedikit.</p>
  <p>反射性尿失禁 terjadi karena gangguan saraf, misalnya cedera sumsum tulang belakang, sehingga urine keluar tanpa kontrol sadar.</p>
  <p>完全尿失禁 adalah kondisi urine terus-menerus keluar karena kandung kemih tidak mampu menahan urine.</p>
</section>`],
  ['2016-107', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Melatonin.</strong></p>
  <p>Melatonin dikenal sebagai hormon yang membantu tidur.</p>
  <p>Hormon ini berhubungan dengan jam biologis tubuh, yaitu pengaturan kapan tubuh merasa mengantuk dan kapan tubuh terjaga.</p>
  <p>Produksi melatonin biasanya meningkat saat gelap, sehingga tubuh lebih mudah masuk ke kondisi tidur.</p>
  <p>Vasopressin berperan menahan pengeluaran urine dan membantu mengatur tekanan darah.</p>
  <p>Estrogen adalah hormon seks perempuan yang berperan dalam fungsi reproduksi dan karakteristik tubuh perempuan.</p>
  <p>Insulin adalah hormon dari pankreas yang menurunkan kadar gula darah.</p>
  <p>Cortisol adalah hormon dari korteks adrenal yang berhubungan dengan stres, metabolisme, dan menjaga keseimbangan tubuh.</p>
</section>`],
  ['2016-108', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Dokter keluarga atau かかりつけ医.</strong></p>
  <p>Hさん berada pada tahap akhir kehidupan, sangat lemah, asupan makan hampir tidak ada, dan juga mengalami pneumonia.</p>
  <p>Dokter sudah menjelaskan kepada keluarga bahwa perkiraan prognosis kurang dari satu minggu.</p>
  <p>Keluarga juga sudah sepakat untuk merawat dan mendampingi Hさん sampai akhir hayat di rumah.</p>
  <p>Dalam kondisi seperti ini, jika terjadi perubahan mendadak, kontak pertama yang paling tepat adalah かかりつけ医.</p>
  <p>Dokter tersebut sudah memahami kondisi Hさん, rencana perawatan, dan keputusan keluarga tentang perawatan akhir hayat di rumah.</p>
  <p>Polisi dan pemadam kebakaran bukan kontak utama dalam situasi yang sudah direncanakan sebagai end-of-life care.</p>
  <p>Care manager dan service provider supervisor penting untuk koordinasi layanan, tetapi bukan pihak pertama untuk memberi instruksi medis saat kondisi akut berubah.</p>
</section>`],
  ['2016-109', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 生活介護.</strong></p>
  <p>Jさん tinggal di fasilitas dukungan penyandang disabilitas dan menggunakan kursi roda karena sisa gejala stroke, yaitu hemiplegia kiri dan higher brain dysfunction.</p>
  <p>Ia tidak mencari latihan kerja dan tidak bertujuan mendapat penghasilan.</p>
  <p>Keinginannya adalah melakukan aktivitas kerja ringan atau aktivitas kreatif dengan santai dan menyenangkan.</p>
  <p>生活介護 adalah layanan siang hari untuk penyandang disabilitas yang membutuhkan dukungan dalam kehidupan sehari-hari.</p>
  <p>Di dalamnya dapat ada bantuan mandi, toileting, makan, konsultasi, rehabilitasi, serta kegiatan kreatif atau produktif sesuai kondisi orang tersebut.</p>
  <p>重度訪問介護 adalah layanan kunjungan untuk orang dengan disabilitas berat yang membutuhkan dukungan luas di rumah atau saat keluar.</p>
  <p>就労移行支援 adalah layanan untuk orang yang ingin menuju pekerjaan di perusahaan umum.</p>
  <p>居宅介護 adalah home help untuk kehidupan di rumah, bukan layanan siang di fasilitas dengan program aktivitas.</p>
  <p>就労継続支援A型 adalah layanan kerja dengan hubungan kerja dan penghasilan, sehingga tidak sesuai dengan keinginan Jさん yang bukan bertujuan mendapat pendapatan.</p>
</section>`],
  ['2016-110', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 遂行機能障害.</strong></p>
  <p>遂行機能 berarti kemampuan untuk menetapkan tujuan, menyusun urutan, memilih langkah, dan menjalankan pekerjaan secara terencana.</p>
  <p>Dalam kasus ini, Jさん bingung ketika prosedur kerja menjadi rumit.</p>
  <p>Ia tidak tahu harus mulai dari mana dan tidak dapat melanjutkan pekerjaan secara terencana.</p>
  <p>Keadaan itu sesuai dengan 遂行機能障害 atau gangguan fungsi eksekutif.</p>
  <p>半側空間無視 adalah kondisi seseorang mengabaikan rangsangan dari satu sisi ruang, misalnya tidak menyadari benda di sisi kiri.</p>
  <p>構音障害 adalah gangguan artikulasi, yaitu sulit mengucapkan kata dengan jelas.</p>
  <p>知的障害 adalah gangguan perkembangan intelektual yang muncul sejak masa perkembangan, bukan akibat langsung dari stroke pada usia dewasa.</p>
  <p>記憶障害 adalah gangguan mengingat pengalaman atau informasi, tetapi soal ini lebih menekankan kesulitan menyusun dan menjalankan langkah kerja.</p>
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
console.log(`Updated ${updated} explanations for 2016 batch 101-110.`);
