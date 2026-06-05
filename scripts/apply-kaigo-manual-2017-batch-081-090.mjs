import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2017-081', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Pada Alzheimer tipe usia muda, gejala saraf sering terlihat.</strong></p>
  <p>若年性認知症 adalah demensia yang muncul sebelum usia 65 tahun.</p>
  <p>Pada demensia usia muda, dapat terlihat gejala saraf seperti kelumpuhan tangan atau kaki, gangguan menelan, dan gangguan sensorik.</p>
  <p>Pilihan 1 salah karena 前期高齢者 adalah usia 65 sampai 74 tahun, sedangkan demensia usia muda muncul sebelum 65 tahun.</p>
  <p>Pilihan 2 salah karena demensia usia muda cenderung berkembang lebih cepat dibanding demensia pada lansia.</p>
  <p>Pilihan 3 salah karena beban keluarga sering besar, baik secara psikologis maupun ekonomi. Jika pencari nafkah terkena demensia, keluarga bisa mengalami kesulitan besar.</p>
  <p>Pilihan 4 salah karena dukungan sosial khusus untuk demensia usia muda masih belum selalu mencukupi.</p>
</section>`],
  ['2017-082', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Efek samping dapat berupa sindrom Parkinson.</strong></p>
  <p>Obat untuk Alzheimer dapat membantu memperlambat perkembangan gejala, tetapi tidak dapat menghentikan penyakit sepenuhnya.</p>
  <p>Sebagai efek samping, kadang muncul gejala seperti Parkinson, misalnya tubuh mudah goyah atau otot menjadi kaku.</p>
  <p>Pilihan 1 salah karena obat tidak bisa menghentikan progres penyakit secara sempurna.</p>
  <p>Pilihan 2 salah karena pada Alzheimer ringan, efek obat justru sering lebih diharapkan.</p>
  <p>Pilihan 3 salah karena beberapa obat juga dilaporkan dapat membantu gejala perilaku dan psikologis atau BPSD.</p>
  <p>Pilihan 4 salah karena dosis obat dapat berubah sesuai tahap penyakit dan kondisi pengguna.</p>
</section>`],
  ['2017-083', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mengusulkan untuk mencari buku tabungan bersama-sama.</strong></p>
  <p>Cさん yakin buku tabungannya dicuri. Jika petugas langsung menyangkal, Cさん bisa merasa tidak dipercaya.</p>
  <p>Mencari bersama adalah cara yang baik karena petugas tidak langsung membantah perasaan Cさん.</p>
  <p>Jika buku tabungan ditemukan, Cさん dapat menyadari kekeliruannya dengan lebih tenang.</p>
  <p>Pilihan 1 salah karena mengatakan “mungkin lupa tempatnya” terasa seperti menyalahkan atau mengoreksi langsung.</p>
  <p>Pilihan 2 salah karena mengganti topik membuat Cさん merasa pembicaraannya tidak ditanggapi serius.</p>
  <p>Pilihan 4 salah karena menjelaskan bahwa itu gejala demensia tidak membantu saat Cさん sedang cemas dan marah.</p>
  <p>Pilihan 5 bisa menjadi tindakan lanjutan setelah buku tabungan ditemukan, tetapi bukan respons pertama yang paling tepat.</p>
</section>`],
  ['2017-084', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 民生委員 mengumpulkan informasi warga dengan demensia di wilayahnya dan menghubungkan ke lembaga bantuan profesional.</strong></p>
  <p>民生委員 memiliki peran memperhatikan kondisi warga di wilayahnya, termasuk orang dengan demensia.</p>
  <p>Jika ada kebutuhan atau masalah, 民生委員 dapat menghubungkan orang tersebut dengan lembaga bantuan yang sesuai.</p>
  <p>Pilihan 2 salah karena pusat sistem medis demensia di daerah bukan dokter pribadi masing-masing, melainkan rumah sakit inti atau lembaga medis rujukan di wilayah tersebut.</p>
  <p>Pilihan 3 salah karena perawat tidak berwenang menentukan jenis dan stadium demensia untuk meresepkan obat. Resep obat adalah kewenangan dokter.</p>
  <p>Pilihan 4 salah karena pengajar kursus認知症サポーター tidak harus selalu dokter pendukung demensia.</p>
  <p>Pilihan 5 salah karena care manager membantu proses pengajuan, tetapi penetapan要介護認定 dilakukan oleh介護認定審査会.</p>
</section>`],
  ['2017-085', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mendengarkan kesedihan suami, tidak menyangkal salah pengenalan, dan menyarankan agar tetap bersikap seperti biasa.</strong></p>
  <p>Suami merasa sedih karena istrinya yang demensia mengira dirinya sebagai ayah sang istri yang sudah meninggal.</p>
  <p>Respons pertama yang penting adalah menerima dan mendengarkan rasa sakit hati suami.</p>
  <p>Dalam menghadapi salah pengenalan pada orang dengan demensia, lebih baik tidak memaksa mengoreksi setiap saat. Sikap yang tenang dan seperti biasa membantu mengurangi konflik.</p>
  <p>Pilihan 1 tidak tepat karena menyuruh suami menyerah tidak memberi dukungan emosional.</p>
  <p>Pilihan 2 dan 3 mungkin berisi informasi, tetapi belum menerima perasaan suami.</p>
  <p>Pilihan 5 terlalu jauh karena langsung mengarah pada kemungkinan depresi dan menyarankan psikiatri tanpa dasar yang cukup.</p>
</section>`],
  ['2017-086', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memiliki teman dekat.</strong></p>
  <p>Dalam ICF, faktor lingkungan adalah hal-hal di sekitar seseorang yang memengaruhi kehidupannya.</p>
  <p>Teman dekat termasuk lingkungan sosial, sehingga masuk ke <strong>環境因子</strong>.</p>
  <p>Pilihan 1 adalah gangguan fungsi gerak tungkai, sehingga masuk ke fungsi dan struktur tubuh.</p>
  <p>Pilihan 2, penggunaan kursi roda listrik, berkaitan dengan aktivitas dan partisipasi serta alat bantu.</p>
  <p>Pilihan 3, melakukan kegiatan sukarela, termasuk aktivitas atau partisipasi.</p>
  <p>Pilihan 5, hobi menonton film, lebih dekat dengan faktor pribadi.</p>
</section>`],
  ['2017-087', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Dimulai dari nada tinggi.</strong></p>
  <p>Presbycusis atau老人性難聴 adalah gangguan pendengaran karena penuaan.</p>
  <p>Ciri khasnya adalah pendengaran nada tinggi lebih dulu terganggu, lalu dapat berlanjut ke rentang suara percakapan dan nada rendah.</p>
  <p>Pilihan 1 salah karena老人性難聴 umumnya termasuk tuli sensorineural, bukan tuli konduktif.</p>
  <p>Tuli sensorineural terjadi karena gangguan pada saraf atau bagian yang menerima suara. Tuli konduktif terjadi karena gangguan penghantaran getaran suara di telinga luar atau tengah.</p>
  <p>Pilihan 3 salah karena kejelasan memahami ucapan justru menurun.</p>
  <p>Pilihan 4 salah karena penyebab utamanya adalah penuaan, bukan infeksi virus.</p>
  <p>Pilihan 5 salah karena gejalanya berkembang perlahan, bukan mendadak.</p>
</section>`],
  ['2017-088', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menerima keluhan pengguna dengan sikap suportif.</strong></p>
  <p>Pada pengguna dengan depresi dan aktivitas menurun, petugas perlu mendengarkan tanpa mengkritik dan menerima perasaannya.</p>
  <p>Sikap受容的 berarti menerima kondisi dan keluhan lawan bicara dengan tenang.</p>
  <p>Pilihan 1 salah karena tempat ramai dapat memperburuk kondisi. Lingkungan yang tenang lebih sesuai.</p>
  <p>Pilihan 2 salah karena jika pengguna menyampaikan keinginan bunuh diri, petugas harus menanggapi serius dan menghubungkan dengan bantuan yang tepat.</p>
  <p>Pilihan 4 salah karena percakapan harus mengikuti tempo pengguna, bukan petugas terus berbicara tanpa henti.</p>
  <p>Pilihan 5 salah karena menyemangati secara paksa pada orang depresi dapat menjadi tekanan tambahan.</p>
</section>`],
  ['2017-089', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memiliki keterikatan kuat pada hal tertentu.</strong></p>
  <p>広汎性発達障害 mencakup kondisi seperti autisme, Asperger, Rett disorder, childhood disintegrative disorder, dan gangguan perkembangan pervasif yang tidak spesifik.</p>
  <p>Ciri umumnya adalah kesulitan dalam hubungan sosial, hambatan komunikasi atau perkembangan bahasa, serta minat dan perilaku yang terbatas atau sangat terpaku.</p>
  <p>Karena itu, keterikatan yang kuat pada hal tertentu adalah ciri yang sesuai.</p>
  <p>Pilihan 2 salah karena justru sering sulit membaca maksud orang lain secara tepat.</p>
  <p>Pilihan 3 lebih mengarah pada halusinasi atau delusi, bukan ciri utama gangguan perkembangan pervasif.</p>
  <p>Pilihan 4 berkaitan dengan gangguan bicara karena kelumpuhan, bukan ciri utamanya.</p>
  <p>Pilihan 5 salah karena bekerja sama dalam kelompok sering menjadi area yang sulit.</p>
</section>`],
  ['2017-090', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Gangguan pernapasan.</strong></p>
  <p>ALS adalah penyakit sulit disembuhkan yang melemahkan otot secara bertahap.</p>
  <p>Otot yang terdampak dapat mencakup tangan, kaki, tenggorokan, lidah, dan otot yang berhubungan dengan pernapasan.</p>
  <p>Karena otot pernapasan ikut melemah, gangguan pernapasan menjadi masalah khas dan penting pada ALS.</p>
  <p>Walaupun penyakit berkembang, fungsi mata, pendengaran, dan sensasi tubuh biasanya relatif tetap terjaga.</p>
  <p>Gerakan bola mata serta fungsi kandung kemih dan rektum juga umumnya tidak banyak terganggu.</p>
  <p>Karena itu, pilihan 2 paling tepat.</p>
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
console.log(`Updated ${updated} explanations for 2017 batch 081-090.`);
