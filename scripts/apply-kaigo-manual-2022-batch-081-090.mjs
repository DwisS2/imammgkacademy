import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2022-081': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Risiko aspirasi meningkat.</strong></p>
  <p>Obat antipsikotik kadang digunakan untuk BPSD seperti halusinasi, delusi, atau agitasi. Namun pada lansia dengan demensia, efek samping perlu sangat diperhatikan.</p>
  <p>Salah satu efek samping yang penting adalah penurunan fungsi menelan dan sedasi. Akibatnya, risiko aspirasi dan pneumonia aspirasi meningkat.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 salah karena efek samping motorik justru dapat membuat langkah lebih kecil dan gerak menjadi kaku.</p>
  <p>Pilihan 3 salah karena obat ini cenderung menenangkan, bukan membuat aktivitas berlebihan.</p>
  <p>Pilihan 4 salah karena dapat terjadi kekakuan otot atau tremor, bukan otot menjadi rileks.</p>
  <p>Pilihan 5 salah karena efek yang sering diperhatikan adalah kantuk, lemas, penurunan aktivitas, dan risiko jatuh, bukan menjadi mudah marah.</p>
  <p>Jadi, saat antipsikotik digunakan pada demensia, amati kantuk, jatuh, kekakuan, konstipasi, mulut kering, dan terutama risiko aspirasi.</p>
</section>`,

  '2022-082': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Reality orientation.</strong></p>
  <p>Reality orientation adalah pendekatan untuk membantu orang dengan demensia ringan mengenali realitas saat ini.</p>
  <p>Caranya dengan menyampaikan informasi seperti tanggal, musim, cuaca, tempat, atau nama orang dalam percakapan sehari-hari secara alami.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 life review adalah mengingat dan meninjau kembali perjalanan hidup.</p>
  <p>Pilihan 3 validation adalah menerima dan berempati terhadap perasaan orang dengan demensia, bukan mengoreksi realitas secara langsung.</p>
  <p>Pilihan 4 activity care menggunakan kegiatan seperti musik, kerajinan, olahraga, atau aktivitas harian untuk meningkatkan motivasi dan kualitas hidup.</p>
  <p>Pilihan 5 touching adalah komunikasi nonverbal melalui sentuhan untuk memberi rasa aman.</p>
  <p>Jadi, kata kunci reality orientation adalah membantu orientasi terhadap waktu, tempat, orang, dan situasi saat ini.</p>
</section>`,

  '2022-083': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. “Mari cuci tangan.”</strong></p>
  <p>Bさん baru mulai menggunakan short stay dan keesokan paginya ditemukan duduk di tempat tidur dengan kedua tangan terkena feses.</p>
  <p>Pada demensia, perubahan lingkungan bisa menyebabkan kebingungan, BPSD, atau kesulitan memahami letak toilet dan tempat cuci tangan.</p>
  <p>Kalimat yang tepat harus menjaga harga diri dan langsung menunjukkan tindakan berikutnya. “Mari cuci tangan” jelas, lembut, dan tidak menyalahkan.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 menyebut “bau”, sehingga memberi kesan negatif dan mempermalukan.</p>
  <p>Pilihan 2 menyebut “feses kotor menempel”, terlalu langsung dan membuat malu.</p>
  <p>Pilihan 3 mengatakan “ini bukan toilet”, padahal tidak pasti ia buang air di tempat tidur.</p>
  <p>Pilihan 5 menyalahkan dengan mengatakan petugas kerepotan karena kotor.</p>
  <p>Jadi, pada demensia, gunakan kalimat konkret, tenang, dan menjaga martabat.</p>
</section>`,

  '2022-084': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. “Bagaimana kalau dicari bersama Cさん?”</strong></p>
  <p>Cさん mengalami delusi barang dicuri, yang sering muncul pada Alzheimer akibat gangguan memori dan penurunan penilaian.</p>
  <p>Jika langsung dibantah, seperti “tidak ada pencuri”, orang dengan demensia bisa makin gelisah karena perasaannya tidak diterima.</p>
  <p>Mencari bersama membuat Cさん merasa didampingi dan tidak disalahkan. Ini juga dapat menurunkan kecemasan.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 langsung membahas obat. Obat bisa dipertimbangkan bila perlu, tetapi langkah pertama adalah memperbaiki cara berinteraksi.</p>
  <p>Pilihan 2 langsung menyarankan masuk fasilitas. Masalah yang ditanyakan adalah cara menghadapi delusi, bukan perubahan tempat tinggal.</p>
  <p>Pilihan 4 benar-benar menelepon polisi sesuai delusi. Ini dapat memperkuat keyakinan yang salah.</p>
  <p>Pilihan 5 menjelaskan bahwa ia demensia. Penjelasan seperti ini tidak otomatis diterima dan bisa membuatnya tersinggung atau makin bingung.</p>
  <p>Jadi, prinsipnya adalah jangan marah, jangan membantah keras, jangan mengabaikan, dan bantu dengan sikap menerima.</p>
</section>`,

  '2022-085': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Selalu berinteraksi agar orang tersebut merasa aman.</strong></p>
  <p>Lingkungan hidup untuk orang dengan demensia harus memberi rasa aman, akrab, dan mudah dipahami.</p>
  <p>BPSD dapat membaik atau memburuk tergantung lingkungan dan cara orang sekitar berinteraksi. Karena itu, rasa aman adalah dasar penting.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 menyimpan barang pribadi di tempat yang tidak terlihat. Barang pribadi yang familiar justru membantu rasa aman dan orientasi.</p>
  <p>Pilihan 3 memberi pengalaman baru setiap hari. Perubahan terlalu banyak dapat membingungkan. Aktivitas baru boleh ada, tetapi tetap dalam ritme yang stabil.</p>
  <p>Pilihan 4 memakai tanda dengan warna mirip dinding. Tanda harus jelas, kontras, dan mudah terlihat.</p>
  <p>Pilihan 5 membiarkan sendiri pada siang hari. Isolasi dapat memperburuk fungsi kognitif dan psikologis.</p>
  <p>Jadi, lingkungan demensia perlu stabil, mudah dikenali, penuh rasa aman, dan tetap memberi kesempatan berinteraksi.</p>
</section>`,

  '2022-086': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Anggota tim mencakup dokter.</strong></p>
  <p>認知症初期集中支援チーム adalah tim multidisiplin yang mendukung orang yang dicurigai demensia atau orang dengan demensia beserta keluarganya pada tahap awal.</p>
  <p>Tim ini terdiri dari beberapa profesi, dan dokter termasuk di dalamnya.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 salah karena tim biasanya mengunjungi rumah agar dapat memahami kondisi nyata kehidupan sehari-hari.</p>
  <p>Pilihan 3 salah karena asesmen justru penting sejak kunjungan awal untuk menentukan masalah dan arah dukungan.</p>
  <p>Pilihan 4 salah karena介護福祉士 perlu memenuhi pengalaman dan pelatihan tertentu untuk menjadi anggota tim.</p>
  <p>Pilihan 5 salah karena tim tidak menunggu setelah kunjungan ke pusat medis saja. Tim mengumpulkan informasi, mengunjungi rumah, melakukan asesmen, lalu membahas arah dukungan.</p>
  <p>Jadi, tim ini bekerja cepat, intensif, dan multidisiplin pada tahap awal demensia.</p>
</section>`,

  '2022-087': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Dalam Undang-Undang Kesejahteraan Penyandang Disabilitas Fisik, penyandang disabilitas fisik adalah orang berusia 18 tahun ke atas yang menerima buku disabilitas fisik.</strong></p>
  <p>Definisi hukum berbeda tergantung undang-undangnya. Untuk 身体障害者福祉法, definisinya terkait usia 18 tahun ke atas dan penerbitan 身体障害者手帳.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 salah karena 知的障害者福祉法 tidak memberi definisi rinci tentang penyandang disabilitas intelektual.</p>
  <p>Pilihan 3 salah karena dalam 精神保健福祉法, disabilitas mental mencakup juga disabilitas intelektual dalam rumusan tertentu.</p>
  <p>Pilihan 4 salah karena 障害者基本法 memasukkan gangguan perkembangan ke dalam kategori gangguan mental.</p>
  <p>Pilihan 5 salah karena definisi anak dengan disabilitas diatur dalam 児童福祉法, bukan 障害者基本法.</p>
  <p>Jadi, untuk soal hukum, perhatikan undang-undang mana yang sedang ditanyakan karena definisinya bisa berbeda.</p>
</section>`,

  '2022-088': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Saat makan, ada sisa makanan pada satu sisi yang tidak dikenali.</strong></p>
  <p>半側空間無視 adalah kondisi ketika seseorang tidak memperhatikan atau tidak mengenali satu sisi ruang, sering terjadi setelah stroke.</p>
  <p>Misalnya, saat makan ia hanya makan sisi kanan piring dan meninggalkan sisi kiri karena sisi itu tidak disadari.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 salah karena hemianopsia dan hemispatial neglect berbeda. Hemianopsia adalah gangguan lapang pandang, sedangkan neglect adalah masalah perhatian dan pengenalan ruang.</p>
  <p>Pilihan 3 salah karena ini bukan apraxia. Apraxia adalah kesulitan melakukan gerakan bertujuan meski kekuatan dasar ada.</p>
  <p>Pilihan 4 salah karena penderita sering tidak menyadari neglect-nya sendiri.</p>
  <p>Pilihan 5 salah karena justru sisi yang tidak dikenali dapat membuat berjalan atau bergerak ke arah itu berbahaya.</p>
  <p>Jadi, dukung dengan menempatkan benda di area yang mudah dikenali dan perlahan melatih perhatian ke sisi yang terabaikan.</p>
</section>`,

  '2022-089': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Berdiskusi tentang kehidupan di group home.</strong></p>
  <p>Dさん tertarik pada kehidupan temannya di group home. Staf juga menilai bahwa dengan bantuan yang tepat, kehidupan di group home mungkin dilakukan.</p>
  <p>Dukungan pengambilan keputusan berarti membantu本人 memahami pilihan dan menyampaikan keinginannya sendiri, bukan menggantikan keputusan dengan pendapat keluarga atau petugas.</p>
  <p>Karena itu, langkah saat ini adalah membicarakan kehidupan di group home bersama Dさん.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 hanya menyampaikan keinginan ibu. Keinginan keluarga penting, tetapi tidak boleh menutup suara本人.</p>
  <p>Pilihan 3 menyampaikan pendapat介護福祉職. Ini dapat mengarahkan keputusan secara sepihak.</p>
  <p>Pilihan 4 menyediakan pilihan lalu menyuruh memilih. Jika pilihan disiapkan sempit oleh petugas, keputusan本人 bisa diarahkan.</p>
  <p>Pilihan 5 hanya menjelaskan risiko hidup di masyarakat. Ini terlalu negatif dan dapat membuat本人 takut sebelum memahami kemungkinan dukungan.</p>
  <p>Jadi, dukungan keputusan dimulai dari minat本人 dan dialog yang membantu ia memahami kehidupan yang mungkin dipilih.</p>
</section>`,

  '2022-090': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Gangguan sensasi.</strong></p>
  <p>ALS adalah penyakit yang terutama merusak saraf motorik, yaitu saraf yang mengatur gerakan otot.</p>
  <p>Karena saraf sensorik relatif tetap terjaga, gangguan sensasi seperti rasa kebas atau hilang rasa bukan gejala yang mudah muncul pada ALS.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 gangguan gerak anggota tubuh adalah gejala khas karena otot melemah.</p>
  <p>Pilihan 2 gangguan artikulasi dapat terjadi karena otot bicara melemah.</p>
  <p>Pilihan 3 gangguan menelan dapat terjadi karena otot menelan ikut melemah.</p>
  <p>Pilihan 5 gangguan pernapasan dapat terjadi karena otot pernapasan juga melemah.</p>
  <p>Jadi, pada ALS fungsi motorik memburuk, tetapi fungsi sensasi umumnya tetap terjaga.</p>
</section>`
};

let updated = 0;
for (const q of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, q.id)) {
    q.explanationHtml = explanations[q.id];
    updated++;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Expected ${Object.keys(explanations).length} updates, got ${updated}`);
}

fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
console.log(`Updated ${updated} explanations for 2022 batch 081-090.`);
