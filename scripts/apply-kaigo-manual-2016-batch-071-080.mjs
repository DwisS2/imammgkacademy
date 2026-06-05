import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2016-071', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Socioemotional selectivity theory.</strong></p>
  <p>Aさん mengurangi partisipasi di circle setelah muncul masalah dan lebih sering berhubungan dengan teman lama yang membuatnya merasa aman.</p>
  <p>Ia juga merasa puas dengan kehidupan seperti itu.</p>
  <p>社会情動的選択理論 menjelaskan bahwa lansia cenderung lebih mengutamakan kepuasan emosional dan hubungan dekat yang membuatnya merasa aman.</p>
  <p>Activity theory menekankan bahwa aktivitas sosial membantu penuaan yang baik.</p>
  <p>Disengagement theory menjelaskan bahwa menyusutnya aktivitas sosial pada usia lanjut dapat diterima sebagai proses adaptasi.</p>
  <p>Attachment theory berkaitan dengan ikatan emosional seperti hubungan ibu dan anak.</p>
  <p>Theory of mind adalah kemampuan memahami atau memperkirakan pikiran orang lain.</p>
  <p>Karena kasus menekankan pemilihan hubungan yang memberi ketenangan emosional, pilihan 3 paling tepat.</p>
</section>`],
  ['2016-072', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Ingatan tentang peristiwa dan pengalaman dalam kehidupan pribadi.</strong></p>
  <p>Ingatan tentang peristiwa yang dialami sendiri disebut episodic memory.</p>
  <p>Contohnya adalah lupa kejadian hari ini, lupa sudah makan, atau lupa sudah mandi.</p>
  <p>Jenis memori ini mudah dipengaruhi oleh penuaan.</p>
  <p>Pilihan 2 adalah ingatan pengetahuan yang diperoleh dari belajar dan pengalaman, cenderung lebih terjaga.</p>
  <p>Pilihan 3 adalah procedural memory, seperti keterampilan olahraga atau gerakan yang diingat tubuh, dan relatif sulit hilang.</p>
  <p>Pilihan 4 adalah remote memory tentang peristiwa sosial besar masa lalu, yang cenderung tetap ada.</p>
  <p>Pilihan 5 adalah ingatan visual seperti wajah atau pemandangan, yang juga relatif kurang dipengaruhi penuaan.</p>
</section>`],
  ['2016-073', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menyarankan merapikan kamar agar tidak cedera jika jatuh.</strong></p>
  <p>Lansia yang kadang pusing atau立ちくらみ memiliki risiko jatuh.</p>
  <p>Karena itu, tindakan介護福祉職 yang tepat adalah membantu mencegah cedera melalui penataan lingkungan, seperti merapikan barang yang bisa membuat tersandung.</p>
  <p>Pilihan 1 salah karena berdiri dengan cepat justru dapat memperburuk立ちくらみ.</p>
  <p>Pilihan 2 salah karena menggoyangkan leher kanan-kiri dapat memicu pusing.</p>
  <p>Pilihan 3 dan 4 salah karena介護福祉職 tidak boleh sembarangan menyarankan obat. Masalah obat harus dikonsultasikan dengan dokter.</p>
  <p>Jadi, pilihan yang paling aman dan sesuai peran介護福祉職 adalah penataan lingkungan.</p>
</section>`],
  ['2016-074', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Aspiration pneumonia atau誤嚥性肺炎.</strong></p>
  <p>Bさん memiliki riwayat stroke, hemiplegia kanan, sering tersedak saat makan, dan pernah dirawat karena pneumonia.</p>
  <p>Sekarang ia tampak tidak bertenaga, nafsu makan turun, napas 24 kali per menit, dan suhu 37,4 derajat.</p>
  <p>Gabungan gejala ini sangat mencurigakan誤嚥性肺炎, yaitu pneumonia karena makanan, minuman, atau saliva masuk ke saluran napas dan paru-paru.</p>
  <p>Stroke berulang biasanya disertai memburuknya kelumpuhan atau gangguan sensorik baru.</p>
  <p>Acute colitis biasanya menyebabkan diare dan nyeri perut.</p>
  <p>Common cold biasanya berpusat pada gejala saluran napas atas seperti batuk, pilek, dan demam.</p>
  <p>Gastric ulcer biasanya menimbulkan nyeri ulu hati, mual, muntah darah, atau feses hitam.</p>
</section>`],
  ['2016-075', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menggunakan tongkat.</strong></p>
  <p>Osteoarthritis lutut menyebabkan perubahan sendi lutut dan nyeri, sering dipengaruhi penuaan, berat badan, atau riwayat cedera.</p>
  <p>Menggunakan tongkat atau alat bantu yang sesuai dapat mengurangi beban pada lutut dan membantu berjalan lebih aman.</p>
  <p>Pilihan 1 salah karena pada osteoarthritis lutut, menghangatkan lutut dan memperbaiki sirkulasi sering lebih membantu daripada mendinginkan.</p>
  <p>Pilihan 2 salah karena duduk seiza memberi beban besar pada lutut.</p>
  <p>Pilihan 4 salah karena menaikkan berat badan justru menambah beban pada lutut.</p>
  <p>Pilihan 5 salah karena naik turun tangga memberi beban besar pada lutut dan dapat memperburuk nyeri.</p>
</section>`],
  ['2016-076', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Klinik pendukung perawatan di rumah harus memiliki sistem kunjungan dokter 24 jam.</strong></p>
  <p>在宅療養支援診療所 adalah klinik yang mendukung pasien menjalani療養 di rumah.</p>
  <p>Salah satu syaratnya adalah memiliki sistem yang memungkinkan kunjungan dokter 24 jam saat diperlukan.</p>
  <p>Pilihan 1 salah karena dokter utama perawatan rumah tidak harus dokter dari地域医療支援病院. Biasanya dokter keluarga atau klinik setempat menjadi pusat.</p>
  <p>Pilihan 2 salah karena保健所 juga dapat mendukung pasien yang menerima perawatan di rumah.</p>
  <p>Pilihan 3 salah karena injeksi intravena di rumah dapat dilakukan oleh perawat sesuai ketentuan, bukan hanya dokter.</p>
  <p>Pilihan 4 salah karena palliative care untuk pasien kanker di rumah termasuk cakupan asuransi medis.</p>
</section>`],
  ['2016-077', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Diharapkan membawa emosi yang kaya bagi orang dengan demensia.</strong></p>
  <p>回想法 menggunakan pemicu seperti foto lama atau benda familiar untuk mengingat masa lalu yang menyenangkan.</p>
  <p>Pada orang dengan demensia, ingatan lama sering masih relatif terjaga.</p>
  <p>Mengingat pengalaman yang menyenangkan dapat menstabilkan emosi dan mengaktifkan otak.</p>
  <p>Pilihan 1 kurang tepat karena efek lebih diharapkan pada demensia ringan daripada sedang.</p>
  <p>Pilihan 3 salah karena tidak perlu sengaja memicu kenangan menyakitkan atau sulit.</p>
  <p>Pilihan 4 salah karena orang dengan demensia mudah bingung jika lingkungan berubah. Lebih baik dilakukan di tempat yang familiar dan stabil.</p>
  <p>Pilihan 5 terlalu mengkhawatirkan. Keluarga tidak selalu menjadi lebih sakit hati; kegiatan dapat membantu berbagi kenangan positif.</p>
</section>`],
  ['2016-078', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Rumah atau居宅.</strong></p>
  <p>Dalam data Kementerian Kesehatan Jepang tahun 2012 tentang lansia dengan demensia, tempat tinggal terbanyak untuk日常生活自立度 II ke atas adalah rumah.</p>
  <p>Data sekitar 2010 menunjukkan dari kira-kira 2,8 juta orang, sekitar 1,4 juta tinggal di rumah.</p>
  <p>日常生活自立度 II berarti ada gejala atau kesulitan komunikasi yang mengganggu hidup sehari-hari, tetapi masih dapat hidup relatif mandiri jika ada pengawasan.</p>
  <p>Dengan tingkat seperti itu, banyak orang masih tinggal di rumah, sehingga jawaban dapat diperkirakan meskipun tidak hafal angka persis.</p>
</section>`],
  ['2016-079', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Moderate atau中等度.</strong></p>
  <p>Cさん memiliki Alzheimer dan sejak setahun lalu sulit memasak sesuai urutan, sulit mengelola uang, dan sulit berbelanja.</p>
  <p>Sekarang ia juga tidak dapat memilih pakaian sesuai musim, tetapi jika keluarga menyiapkan pakaian, ia masih bisa memakainya dengan benar.</p>
  <p>Dalam FAST, kondisi tidak bisa memilih pakaian sesuai cuaca atau musim sesuai dengan tahap sedang atau中等度.</p>
  <p>Tahap ringan biasanya gangguan hidup sehari-hari belum terlalu menonjol.</p>
  <p>Tahap agak berat mencakup gangguan orientasi orang, wandering, atau kesulitan memakai dan melepas pakaian.</p>
  <p>Karena Cさん masih bisa memakai pakaian jika disiapkan, klasifikasi paling tepat adalah中等度.</p>
</section>`],
  ['2016-080', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Normal pressure hydrocephalus atau正常圧水頭症.</strong></p>
  <p>Dさん mulai mengalami pelupa dan tampak bengong, berjalan tidak stabil, serta belakangan tidak dapat menahan urine.</p>
  <p>Tiga gejala utama正常圧水頭症 adalah gangguan kognitif, gangguan berjalan, dan inkontinensia urine.</p>
  <p>Karena ketiga gejala itu muncul bersama, kondisi yang paling mungkin adalah正常圧水頭症.</p>
  <p>Mild cognitive impairment biasanya hanya gangguan memori ringan dan kehidupan sehari-hari masih berjalan normal.</p>
  <p>Alzheimer awal biasanya dimulai dari gangguan memori, tidak khas menyebabkan gangguan berjalan dan inkontinensia secepat ini.</p>
  <p>Frontotemporal dementia lebih khas dengan perubahan kepribadian dan perilaku yang sulit dipahami.</p>
  <p>Vascular dementia biasanya berkaitan dengan riwayat stroke atau gangguan pembuluh darah otak, yang tidak disebutkan pada kasus.</p>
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
console.log(`Updated ${updated} explanations for 2016 batch 071-080.`);
