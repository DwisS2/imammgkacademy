import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2016-081', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Pada Creutzfeldt-Jakob disease, progresnya cepat dan banyak kasus meninggal dalam 1 tahun.</strong></p>
  <p>Creutzfeldt-Jakob disease terjadi karena protein prion abnormal masuk dan merusak otak.</p>
  <p>Penyakit ini berkembang sangat cepat dan banyak pasien meninggal dalam sekitar 1 sampai 2 tahun.</p>
  <p>Pilihan 1 salah karena pada Alzheimer, inkontinensia urine biasanya muncul setelah penyakit makin lanjut, bukan sejak awal.</p>
  <p>Pilihan 2 salah karena gejala fokal dapat muncul akibat perubahan organik otak dan dapat berkaitan dengan gejala Alzheimer.</p>
  <p>Pilihan 3 salah karena pada Lewy body dementia, kepribadian sering relatif terjaga.</p>
  <p>Pilihan 4 salah karena Lewy body dementia dapat disertai gejala Parkinson, sehingga gangguan motorik dapat terlihat.</p>
</section>`],
  ['2016-082', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Chronic subdural hematoma.</strong></p>
  <p>Chronic subdural hematoma dapat terjadi setelah benturan kepala atau jatuh.</p>
  <p>Awalnya mungkin tidak tampak kelainan, tetapi setelah beberapa minggu dapat muncul sakit kepala, mual, gangguan kesadaran, atau gejala seperti demensia.</p>
  <p>Kondisi ini dapat didiagnosis dengan CT dan dapat ditangani melalui operasi, sehingga prognosisnya sering relatif baik.</p>
  <p>Vascular dementia ditangani dengan mengontrol penyakit dasar seperti hipertensi atau diabetes dan mencegah stroke berulang.</p>
  <p>Creutzfeldt-Jakob disease hampir tidak memiliki terapi kuratif.</p>
  <p>Frontotemporal dementia dan Lewy body dementia juga tidak disembuhkan dengan operasi; penanganannya berfokus pada obat dan dukungan gejala.</p>
</section>`],
  ['2016-083', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Agitasi dapat muncul karena cara care yang diberikan.</strong></p>
  <p>BPSD dipengaruhi oleh kondisi tubuh, lingkungan, komunikasi, dan cara petugas memberi care.</p>
  <p>Jika pendekatan petugas tidak sesuai, pengguna dapat menjadi gelisah, marah, atau berteriak.</p>
  <p>Karena itu, penting mengubah cara bicara, memberi jarak sebentar, mengganti petugas, atau menyesuaikan lingkungan.</p>
  <p>Pilihan 1 salah karena wandering tidak selalu terjadi pada semua orang dengan demensia.</p>
  <p>Pilihan 2 salah karena delusi barang dicuri sering berkaitan dengan gangguan memori.</p>
  <p>Pilihan 3 salah karena pada visual hallucination, keluhan pengguna sering jelas, misalnya mengatakan ada sesuatu di sudut kamar.</p>
  <p>Pilihan 5 salah karena kebingungan juga dapat terlihat pada demensia berat.</p>
</section>`],
  ['2016-084', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Gejala emotional incontinence atau感情失禁.</strong></p>
  <p>Kata kunci kasus adalah Eさん tiba-tiba menangis tanpa alasan jelas setelah memberi salam sebelum makan.</p>
  <p>感情失禁 berarti emosi tidak dapat dikontrol, sehingga seseorang tiba-tiba menangis, tertawa, atau marah.</p>
  <p>Istilah “失禁” di sini bukan berarti inkontinensia排泄, tetapi hilangnya kontrol emosi.</p>
  <p>Karena Eさん kemudian bisa tersenyum dan berbicara ramah saat petugas bersikap menerima, ini paling sesuai dengan emotional incontinence.</p>
  <p>Tidak ada informasi yang cukup untuk menyimpulkan kurang tidur, progres demensia mendadak, memburuknya gejala inti karena panas, atau kemarahan terhadap staf.</p>
</section>`],
  ['2016-085', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Petugas専門員 dari日常生活自立支援事業.</strong></p>
  <p>Orang dengan demensia awal mulai sering lupa membayar sewa dan mendapat tagihan dari pemilik rumah.</p>
  <p>Masalah utamanya adalah dukungan pengelolaan uang dan prosedur kehidupan sehari-hari.</p>
  <p>日常生活自立支援事業 membantu orang dengan demensia, disabilitas intelektual, atau disabilitas mental dalam kontrak layanan福祉, pengelolaan uang, dan penyimpanan buku tabungan atau dokumen penting.</p>
  <p>民生委員 dapat menjadi tempat konsultasi dan penghubung, tetapi bukan pendukung utama untuk pengelolaan uang.</p>
  <p>Home helper membantu kehidupan sehari-hari, tetapi tidak menjadi pengelola pembayaran sewa.</p>
  <p>Visiting nurse berperan dalam dukungan medis dan keperawatan di rumah.</p>
  <p>介護福祉職 di day service tidak paling sesuai untuk masalah pembayaran sewa.</p>
</section>`],
  ['2016-086', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mendukung agar dapat menggunakan kombinasi employment insurance dan layanan障害福祉.</strong></p>
  <p>若年性認知症 sering muncul pada usia produktif, misalnya 40 sampai 50-an.</p>
  <p>Karena orang tersebut mungkin masih bekerja dan memiliki tanggung jawab keluarga, dukungan perlu mencakup pekerjaan, ekonomi, dan kehidupan sehari-hari.</p>
  <p>Karena itu, employment insurance, layanan障害福祉, dan sistem lain perlu dikombinasikan sesuai kebutuhan.</p>
  <p>Pilihan 1 salah karena beban utama sering berada pada pasangan, bukan terutama anak.</p>
  <p>Pilihan 2 salah karena demensia usia muda memiliki progres dan masalah sosial yang berbeda dari demensia lansia.</p>
  <p>Pilihan 4 kurang tepat karena介護保険 dapat diajukan pada usia 40 ke atas jika termasuk penyakit tertentu, tetapi tidak perlu langsung disarankan pada wawancara pertama tanpa melihat keinginan orang dan keluarga.</p>
  <p>Pilihan 5 salah karena banyak orang ingin tetap bekerja. Dukungan harus mengikuti keinginan orang tersebut, bukan langsung mendorong pensiun.</p>
</section>`],
  ['2016-087', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Reasonable accommodation atau合理的配慮.</strong></p>
  <p>Dalam Convention on the Rights of Persons with Disabilities, konsep合理的配慮 dibahas sebagai konsep penting.</p>
  <p>合理的配慮 berarti penyesuaian atau dukungan yang wajar agar penyandang disabilitas dapat menikmati hak dan kesempatan secara setara.</p>
  <p>“Full participation and equality” sudah digunakan pada International Year of Disabled Persons tahun 1981.</p>
  <p>Normalization adalah gagasan yang diajukan Bank-Mikkelsen sekitar tahun 1950-an.</p>
  <p>Prevention of disability dan共生社会 bukan konsep yang pertama kali diangkat dalam perjanjian internasional tersebut seperti合理的配慮.</p>
  <p>Karena itu, jawaban yang benar adalah pilihan 5.</p>
</section>`],
  ['2016-088', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Peroneal nerve paralysis atau腓骨神経麻痺.</strong></p>
  <p>Alat pada gambar adalah short leg brace atau短下肢装具.</p>
  <p>Peroneal nerve mengontrol otot yang mengangkat bagian depan kaki.</p>
  <p>Jika saraf ini lumpuh, kaki sulit dorsiflexion dan muncul foot drop atau下垂足.</p>
  <p>Foot drop membuat berjalan sulit dan meningkatkan risiko tersandung, keseleo, atau patah tulang.</p>
  <p>短下肢装具 membantu mengangkat dan menstabilkan pergelangan kaki agar berjalan lebih aman.</p>
  <p>Kondisi seperti arteriosclerosis obliterans, osteoarthritis lutut, Parkinson, atau amputasi tungkai bawah bukan penggunaan paling tepat untuk alat ini.</p>
</section>`],
  ['2016-089', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Tidak dapat memperhatikan dua hal atau lebih secara bersamaan.</strong></p>
  <p>Higher brain dysfunction dapat terjadi setelah cedera otak, kecelakaan lalu lintas, atau stroke.</p>
  <p>Salah satu jenisnya adalah attention disorder atau注意障害.</p>
  <p>Pada注意障害, seseorang sulit membagi perhatian, misalnya tidak bisa melakukan atau memperhatikan dua hal sekaligus.</p>
  <p>Pilihan 2 adalah social behavior disorder, yaitu perubahan emosi seperti mudah marah atau tiba-tiba gelisah.</p>
  <p>Pilihan 3 adalah executive function disorder, yaitu sulit membuat rencana dan melaksanakannya.</p>
  <p>Pilihan 4 adalah memory disorder, yaitu lupa tempat meletakkan barang.</p>
  <p>Pilihan 5 lebih mengarah pada perseveration atau keterpakuan, bukan contoh paling tepat dari attention disorder.</p>
</section>`],
  ['2016-090', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Hearing impairment atau難聴.</strong></p>
  <p>Down syndrome terjadi karena kromosom nomor 21 berjumlah tiga.</p>
  <p>Ciri yang sering terlihat adalah disabilitas intelektual, bentuk mata khas, dan ekspresi wajah khas.</p>
  <p>Kelainan jantung juga cukup sering ditemukan.</p>
  <p>Selain itu, masalah THT dan gangguan pendengaran sering menyertai Down syndrome, bahkan dapat memengaruhi pendengaran bahasa dan perkembangan bicara.</p>
  <p>Peningkatan tonus otot bukan ciri utama; justru tonus otot sering rendah.</p>
  <p>Higher brain dysfunction, hemiplegia, dan gangguan ginjal bukan gejala yang paling sering dibanding難聴 pada pilihan ini.</p>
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
console.log(`Updated ${updated} explanations for 2016 batch 081-090.`);
