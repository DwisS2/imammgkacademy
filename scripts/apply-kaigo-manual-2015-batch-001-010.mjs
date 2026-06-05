import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2015-001', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Hak untuk hidup atau 生存権.</strong></p>
  <p>Kasus ini adalah 朝日訴訟, yaitu gugatan terkenal yang berkaitan dengan standar bantuan hidup dalam sistem kesejahteraan Jepang.</p>
  <p>朝日茂氏 menerima 生活扶助 dan 医療扶助 karena tidak punya penghasilan dan sedang dirawat karena tuberkulosis paru.</p>
  <p>Ketika kakaknya mengirim uang 1.500 yen per bulan, bantuan hidup 600 yen dihentikan dan 900 yen diminta sebagai biaya medis.</p>
  <p>Masalah utamanya adalah apakah keputusan itu masih menjamin "kehidupan minimum yang sehat dan berbudaya".</p>
  <p>Konstitusi Jepang Pasal 25 menyatakan bahwa semua warga negara berhak menjalani kehidupan minimum yang sehat dan berbudaya.</p>
  <p>Hak ini disebut 生存権, yaitu hak untuk hidup dengan standar minimum yang layak.</p>
  <p>参政権 adalah hak politik, 自由権 adalah hak kebebasan, 請求権 adalah hak menuntut atau meminta tindakan negara, dan 平等権 adalah hak diperlakukan setara.</p>
  <p>Karena kasus ini membahas standar minimum kehidupan, jawaban yang tepat adalah 生存権.</p>
</section>`],
  ['2015-002', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Lembaga administrasi wajib secara hukum memberikan reasonable accommodation.</strong></p>
  <p>障害者差別解消法 adalah undang-undang untuk menghilangkan diskriminasi terhadap penyandang disabilitas.</p>
  <p>Salah satu poin pentingnya adalah 合理的配慮 atau reasonable accommodation.</p>
  <p>Untuk lembaga administrasi, pemberian reasonable accommodation kepada penyandang disabilitas ditetapkan sebagai kewajiban hukum.</p>
  <p>Pilihan 1 salah karena dasar besarnya bukan 障害者総合支援法, melainkan prinsip dari 障害者基本法.</p>
  <p>Pilihan 2 salah karena cakupan disabilitas tidak hanya fisik, intelektual, dan mental secara sempit; gangguan fungsi tubuh dan mental lain juga termasuk.</p>
  <p>Pilihan 4 kurang tepat karena undang-undang ini tidak merinci definisi konkret semua bentuk diskriminasi secara detail dalam pilihan tersebut.</p>
  <p>Pilihan 5 salah karena sebelum undang-undang nasional ini, sudah ada pemerintah daerah yang membuat条例 tentang larangan diskriminasi karena disabilitas, misalnya di Chiba.</p>
</section>`],
  ['2015-003', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memiliki perhatian terhadap perasaan pengguna layanan.</strong></p>
  <p>ラポール形成 berarti membangun hubungan saling percaya antara pemberi bantuan dan pengguna layanan.</p>
  <p>Pada tahap awal, yang paling penting adalah menunjukkan bahwa kita peduli pada perasaan orang tersebut.</p>
  <p>Dengan memperhatikan emosi, pengguna layanan lebih mudah merasa aman dan mulai percaya.</p>
  <p>Pilihan 2 kurang tepat untuk tahap awal karena bertanya terlalu detail tentang keluarga bisa terasa terlalu masuk ke ranah pribadi.</p>
  <p>Pilihan 3 kurang tepat karena self-introduction dari介護福祉職 memang perlu, tetapi jangan terlalu panjang atau mendominasi percakapan.</p>
  <p>Pilihan 4 kurang tepat karena diam total tidak selalu membantu. Perlu ada aizuchi seperti "begitu ya" atau "pasti berat ya" agar orang merasa didengar.</p>
  <p>Pilihan 5 salah karena pertanyaan "mengapa" yang diulang-ulang bisa terasa seperti interogasi dan mengganggu pembentukan kepercayaan.</p>
</section>`],
  ['2015-004', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Aさん berbicara, sedangkan介護福祉職 memakai tulisan sambil tetap berbicara.</strong></p>
  <p>Aさん mengalami presbycusis berat atau 加齢性難聴, tetapi tidak mengalami demensia.</p>
  <p>Ia juga masih punya motivasi tinggi untuk berkomunikasi dan tidak memiliki gangguan bicara.</p>
  <p>Karena itu, Aさん tetap dapat berbicara seperti biasa.</p>
  <p>介護福祉職 sebaiknya membantu pemahaman Aさん dengan 筆談 atau komunikasi tertulis, sambil tetap mengucapkan kata-kata.</p>
  <p>Pilihan 1 kurang tepat karena communication notebook dengan banyak ilustrasi lebih cocok untuk gangguan bahasa atau kesulitan bicara tertentu.</p>
  <p>Pilihan 2 kurang tepat karena orang dengan gangguan pendengaran berat yang belum terbiasa memakai alat bantu dengar tidak harus langsung memakai in-ear hearing aid sepanjang hari.</p>
  <p>Pilihan 3 salah karena papan huruf 五十音表 lebih cocok untuk orang yang sulit berbicara, misalnya setelah tracheostomy atau ALS.</p>
  <p>Pilihan 5 salah karena portable communication aid digunakan untuk orang yang sulit berbicara atau sulit menulis, bukan kasus utama Aさん.</p>
</section>`],
  ['2015-005', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Diangkat oleh Menteri Kesehatan, Tenaga Kerja, dan Kesejahteraan berdasarkan rekomendasi gubernur prefektur.</strong></p>
  <p>民生委員 adalah relawan resmi di daerah yang membantu konsultasi dan dukungan kesejahteraan masyarakat.</p>
  <p>Menurut 民生委員法, 民生委員 dipilih dari orang yang punya kepribadian baik, memahami kondisi masyarakat, dan bersemangat meningkatkan kesejahteraan sosial.</p>
  <p>Prosesnya melalui rekomendasi dari tingkat kota/desa dan gubernur prefektur, kemudian diangkat oleh 厚生労働大臣.</p>
  <p>Karena itu, pilihan 1 benar.</p>
  <p>Pilihan 2 salah karena bukan gubernur prefektur yang langsung mengangkat.</p>
  <p>Pilihan 3 salah karena bukan wali kota atau kepala desa yang mengangkat dari pengurus自治会 atau町内会.</p>
  <p>Pilihan 4 salah karena bukan ketua dewan kesejahteraan sosial prefektur yang mengangkat.</p>
  <p>Pilihan 5 salah karena 民生委員 justru merangkap sebagai 児童委員 berdasarkan 児童福祉法.</p>
</section>`],
  ['2015-006', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Izin pendirian社会福祉法人 dilakukan oleh wali kota, gubernur prefektur, atau Menteri Kesehatan, Tenaga Kerja, dan Kesejahteraan.</strong></p>
  <p>社会福祉法人 adalah badan hukum khusus untuk menjalankan usaha kesejahteraan sosial.</p>
  <p>Pendirian badan hukum ini memerlukan 認可 atau persetujuan dari otoritas yang berwenang.</p>
  <p>Otoritas tersebut bisa wali kota, gubernur prefektur, atau 厚生労働大臣, tergantung cakupan kegiatan法人.</p>
  <p>Pilihan 2 salah karena社会福祉法人 tidak selalu dilarang melakukan usaha selain social welfare business. Usaha terkait dapat dilakukan selama sesuai aturan dan tidak mengganggu tujuan utama.</p>
  <p>Pilihan 3 salah karena 監事 tidak boleh merangkap sebagai理事 atau職員 dalam法人 yang sama.</p>
  <p>Pilihan 4 salah karena解散 dan合併 tidak dilarang, tetapi harus mengikuti prosedur hukum.</p>
  <p>Pilihan 5 salah karena NPO法人 tidak boleh memakai nama社会福祉法人. Keduanya adalah jenis badan hukum yang berbeda.</p>
</section>`],
  ['2015-007', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. National minimum.</strong></p>
  <p>National minimum adalah standar minimum kehidupan yang harus dijamin negara kepada warga negaranya.</p>
  <p>Istilah ini dekat dengan gagasan bahwa negara harus menjamin tingkat hidup minimum agar orang dapat hidup layak.</p>
  <p>Rehabilitation adalah proses membantu seseorang kembali ke kondisi fisik, mental, dan sosial yang lebih baik.</p>
  <p>Empowerment approach adalah pendekatan yang memanfaatkan kekuatan dan kemampuan orang itu sendiri agar ia lebih mampu menentukan hidupnya.</p>
  <p>Social inclusion adalah gagasan agar orang yang rentan, seperti lansia atau penyandang disabilitas, tetap diterima sebagai bagian dari masyarakat.</p>
  <p>Well-being berarti kondisi baik secara fisik, mental, sosial, dan hak-haknya terpenuhi.</p>
  <p>Karena soal menanyakan standar minimum kehidupan yang dijamin negara, jawabannya adalah national minimum.</p>
</section>`],
  ['2015-008', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Tahun Internasional Penyandang Disabilitas 1981 menjadi momentum menyebarkan gagasan normalization.</strong></p>
  <p>Soal ini menanyakan perkembangan sejarah social welfare di Jepang.</p>
  <p>International Year of Disabled Persons pada 1981 membantu menyebarkan gagasan normalization ke masyarakat.</p>
  <p>Normalization berarti penyandang disabilitas dapat hidup dalam masyarakat dengan pola kehidupan yang sedekat mungkin dengan kehidupan biasa.</p>
  <p>Pilihan 1 salah karena sistem 福祉六法 tidak terbentuk pada awal 1980-an. Dasarnya berasal dari tiga undang-undang setelah perang dan tiga undang-undang tambahan pada 1960-an.</p>
  <p>Pilihan 3 salah karena 社会福祉事業法 diubah menjadi 社会福祉法 pada tahun 2000, bukan 1990.</p>
  <p>Pilihan 4 salah karena 障害者総合支援法 mulai berlaku pada 2013, bukan 2003.</p>
  <p>Pilihan 5 salah karena 高齢者虐待防止法 mulai berlaku pada 2006, bukan 2008.</p>
</section>`],
  ['2015-009', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Revisi Undang-Undang Asuransi Perawatan tahun 2005 menekankan介護予防.</strong></p>
  <p>介護保険制度 mengalami beberapa perubahan besar setelah diberlakukan.</p>
  <p>Revisi tahun 2005 penting karena menguatkan arah sistem menuju介護予防, yaitu mencegah kondisi memburuk menjadi kebutuhan perawatan yang lebih berat.</p>
  <p>Pada revisi ini juga muncul peran penting seperti地域包括支援センター.</p>
  <p>Pilihan 1 salah karena revisi福祉八法 terjadi pada 1990, sedangkan介護保険法 dibuat pada 1997. Jadi revisi 1990 bukan dibuat bersamaan dengan介護保険法.</p>
  <p>Pilihan 2 salah karena Gold Plan dibuat pada 1989, sebelum介護保険法 tahun 1997.</p>
  <p>Pilihan 4 salah karena jumlah orang yang mendapat認定介護 pada periode itu meningkat, bukan menurun besar.</p>
  <p>Pilihan 5 salah karena地域包括支援センター dibuat melalui revisi 2005, bukan revisi 2011.</p>
</section>`],
  ['2015-010', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Orang usia 40 sampai di bawah 65 tahun yang ikut asuransi kesehatan menjadi insured person di市町村 tempat tinggalnya.</strong></p>
  <p>Dalam介護保険, orang usia 65 tahun ke atas adalah第1号被保険者.</p>
  <p>Orang usia 40 sampai di bawah 65 tahun yang ikut medical insurance adalah第2号被保険者.</p>
  <p>Mereka menjadi被保険者 di市町村 tempat alamatnya berada.</p>
  <p>Pilihan 2 salah karena ada aturan住所地特例. Jika seseorang pindah alamat ke fasilitas介護保険 di kota lain karena masuk fasilitas, ia tetap menjadi被保険者 dari kota asal sebelum pindah.</p>
  <p>Pilihan 3 salah karena ketika pindah ke市町村 lain, status insured tidak terus mengikuti kota lama sampai akhir tahun fiskal.</p>
  <p>Pilihan 4 kurang tepat karena tidak semua perolehan atau kehilangan資格 harus dilaporkan sendiri oleh orang tersebut; misalnya saat mencapai usia 65 tanpa perubahan alamat.</p>
  <p>Pilihan 5 salah karena laporan perubahan alamat terkait介護保険 dilakukan ke市町村, bukan ke prefektur lama.</p>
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
console.log(`Updated ${updated} explanations for 2015 batch 001-010.`);
