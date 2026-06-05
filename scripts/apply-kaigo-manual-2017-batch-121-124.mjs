import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2017-121', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 重度訪問介護.</strong></p>
  <p>Lさん memiliki disabilitas fisik berat karena cedera medula servikal dan tetraplegia.</p>
  <p>Ia ingin pergi ke kelas komputer seminggu sekali dan membutuhkan bantuan mobilitas saat keluar dalam waktu lama.</p>
  <p>重度訪問介護 adalah layanan untuk orang dengan disabilitas fisik berat, yang mencakup bantuan di rumah dan bantuan saat bergerak di luar rumah secara menyeluruh.</p>
  <p>同行援護 adalah bantuan keluar rumah untuk orang dengan gangguan penglihatan.</p>
  <p>行動援護 adalah bantuan keluar rumah untuk orang dengan disabilitas intelektual atau mental yang membutuhkan dukungan untuk menghindari bahaya dan melakukan aktivitas seperti makan atau toileting.</p>
  <p>自立訓練事業 tidak paling sesuai jika melihat tingkat disabilitas dan kebutuhan utama Lさん.</p>
  <p>成年後見制度利用支援事業 tidak berkaitan langsung dengan bantuan pergi ke kelas komputer.</p>
</section>`],
  ['2017-122', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Down syndrome.</strong></p>
  <p>Dalam kasus disebutkan bahwa Mさん memiliki disabilitas intelektual karena penyakit akibat kelainan kromosom.</p>
  <p>Down syndrome adalah kondisi yang disebabkan oleh kelainan kromosom dan dapat menyebabkan disabilitas intelektual.</p>
  <p>Pilihan 1, 2, 3, dan 5 bukan penyakit akibat kelainan kromosom yang sesuai dengan keterangan kasus.</p>
  <p>Karena petunjuk utama soal adalah “染色体の異常”, jawaban yang tepat adalah Down syndrome.</p>
</section>`],
  ['2017-123', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 就労移行支援.</strong></p>
  <p>Mさん menggunakan layanan kegiatan siang yang memberi pelatihan dalam jangka waktu tertentu, standar sekitar 24 bulan.</p>
  <p>Ia menerima pelatihan kegiatan produksi dan kesempatan pengalaman kerja.</p>
  <p>Ciri ini sesuai dengan就労移行支援, yaitu layanan untuk orang dengan disabilitas yang ingin bekerja di perusahaan umum.</p>
  <p>Layanan ini melatih pengetahuan dan kemampuan yang dibutuhkan untuk bekerja serta membantu agar pengguna dapat bertahan di tempat kerja.</p>
  <p>自立訓練 lebih berfokus pada kemampuan hidup sehari-hari seperti makan, toileting, dan mandi.</p>
  <p>就労継続支援A型 dan B型 memberi kesempatan bekerja sambil mendapat pelatihan. A型 menggunakan kontrak kerja dan menerima gaji, sedangkan B型 tidak memakai kontrak kerja dan menerima upah kerja.</p>
  <p>地域移行支援 adalah bantuan bagi orang yang pindah dari fasilitas atau rumah sakit menuju kehidupan di masyarakat, misalnya mencari tempat tinggal.</p>
</section>`],
  ['2017-124', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mendiskusikan alasan mengapa ia merasa kegiatan siang membosankan.</strong></p>
  <p>Mさん biasanya bersemangat mengikuti pelatihan, tetapi hari itu ia mengatakan kegiatan siang membosankan dan tidak mau pergi.</p>
  <p>Respons pertama yang penting adalah mendengarkan alasannya dan memahami apa yang sedang terjadi.</p>
  <p>Petugas tidak boleh langsung memaksa atau menyimpulkan sebelum mengetahui penyebabnya.</p>
  <p>Pilihan 1 salah karena menghubungi orang tua agar membujuknya pergi dilakukan tanpa mendengar alasan Mさん terlebih dahulu.</p>
  <p>Pilihan 2 bisa menjadi pemaksaan nilai petugas, karena langsung membahas kesenangan kegiatan tanpa memahami keluhan Mさん.</p>
  <p>Pilihan 3 juga belum tepat karena membahas pentingnya kegiatan sebelum mengetahui penyebab penolakan.</p>
  <p>Pilihan 5 tidak tepat sebagai langkah pertama karena mengajak menonton film hanya mengalihkan masalah, bukan mencari penyebab.</p>
  <p>Karena itu, yang paling tepat adalah menanyakan dan membahas alasan Mさん merasa kegiatan itu membosankan.</p>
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
console.log(`Updated ${updated} explanations for 2017 batch 121-124.`);
