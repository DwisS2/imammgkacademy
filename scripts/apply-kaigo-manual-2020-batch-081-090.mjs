import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2020-081': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mengikuti kegiatan interaksi dalam kelompok.</strong></p>
  <p>Soal ini menanyakan perilaku yang dapat menurunkan risiko munculnya demensia.</p>
  <p>Berinteraksi dengan banyak orang, memiliki peran dalam kelompok, dan tetap aktif secara sosial dapat memberi makna hidup dan menstimulasi otak.</p>
  <p><strong>Opsi 1 salah.</strong> Obat anti-demensia bukan obat pencegah. Obat ini digunakan setelah diagnosis untuk memperlambat perkembangan atau mengurangi gejala.</p>
  <p><strong>Opsi 2 salah.</strong> Mengurangi waktu tidur meningkatkan risiko masalah kesehatan dan dapat berdampak buruk pada fungsi otak.</p>
  <p><strong>Opsi 3 benar.</strong> Kegiatan sosial dalam kelompok membantu aktivitas otak, peran sosial, dan semangat hidup.</p>
  <p><strong>Opsi 4 salah.</strong> Mengurangi kesempatan olahraga dapat meningkatkan risiko penyakit gaya hidup, yang juga berkaitan dengan risiko demensia.</p>
  <p><strong>Opsi 5 salah.</strong> Makanan tinggi lemak jenuh berkaitan dengan risiko penyakit gaya hidup, sehingga tidak dianjurkan.</p>
  <p><strong>Intinya:</strong> pencegahan demensia terkait gaya hidup sehat: tidur cukup, olahraga, makanan seimbang, dan hubungan sosial.</p>
</section>`,

  '2020-082': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Perkembangan gejala tidak dapat dihentikan sepenuhnya.</strong></p>
  <p>Soal ini membahas obat anti-demensia.</p>
  <p>Di Jepang ada beberapa obat anti-demensia yang digunakan untuk Alzheimer, dan sebagian juga untuk demensia Lewy body. Namun obat ini tidak menyembuhkan total.</p>
  <p><strong>Opsi 1 salah.</strong> Alzheimer onset muda tetap termasuk indikasi obat anti-demensia.</p>
  <p><strong>Opsi 2 salah.</strong> Pada Alzheimer berat, jenis dan dosis obat tertentu masih dapat digunakan sesuai kondisi.</p>
  <p><strong>Opsi 3 salah.</strong> Ada obat yang memiliki indikasi untuk demensia Lewy body.</p>
  <p><strong>Opsi 4 benar.</strong> Obat saat ini tidak dapat menghentikan perkembangan demensia sepenuhnya. Efek yang diharapkan adalah memperlambat progres atau membantu gejala.</p>
  <p><strong>Opsi 5 salah.</strong> Kombinasi beberapa obat dapat digunakan pada kasus tertentu karena mekanisme kerjanya berbeda.</p>
  <p><strong>Intinya:</strong> obat anti-demensia bukan penyembuh total, tetapi dapat membantu memperlambat perkembangan atau mengurangi gejala tertentu.</p>
</section>`,

  '2020-083': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Jika ada perilaku berulang, membangun kebiasaan hidup yang dapat diterima oleh本人 dan orang sekitar.</strong></p>
  <p>Frontotemporal dementia sering ditandai dengan perilaku berulang, perubahan kepribadian, disinhibition, dan keterikatan pada makanan tertentu seperti makanan manis.</p>
  <p>Perilaku ini terjadi karena perubahan otak, bukan karena orang tersebut sengaja berbuat buruk.</p>
  <p><strong>Opsi 1 salah.</strong> 周回 adalah berjalan di rute yang sama berulang, berbeda dari wandering tanpa arah. Jika rutenya tetap, belum tentu perlu GPS.</p>
  <p><strong>Opsi 2 salah.</strong> Membatasi makanan manis secara paksa dapat meningkatkan stres. Lebih baik mengatur jumlah, waktu, dan pilihan makanan yang lebih aman.</p>
  <p><strong>Opsi 3 benar.</strong> Perilaku berulang dapat dimanfaatkan menjadi rutinitas yang aman dan dapat diterima oleh本人 serta lingkungan.</p>
  <p><strong>Opsi 4 salah.</strong> Frontotemporal dementia bukan indikasi utama obat anti-demensia seperti Alzheimer.</p>
  <p><strong>Opsi 5 salah.</strong> Jika terjadi kekerasan,介護福祉職 perlu mencari penyebab dan mengatur lingkungan, bukan langsung menghubungi polisi sebagai対応 utama.</p>
  <p><strong>Intinya:</strong> pada frontotemporal dementia, jangan hanya melarang. Buat rutinitas yang aman, mengurangi stres, dan menjaga kehidupan sehari-hari.</p>
</section>`,

  '2020-084': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Membantu cara menggunakan komputer.</strong></p>
  <p>Cさん sudah lama menulis diary dengan komputer. Akhir-akhir ini ia bingung mengoperasikan komputer, lalu menjadi kesal dan mudah marah.</p>
  <p>Karena diary dengan komputer adalah kebiasaannya, bantuan pertama sebaiknya menjaga kebiasaan itu tetap berlanjut dengan dukungan yang sesuai.</p>
  <p><strong>Opsi 1 salah.</strong> Membuang komputer berarti mengambil kebiasaan yang penting bagi Cさん.</p>
  <p><strong>Opsi 2 benar.</strong> Membantu penggunaan komputer adalah dukungan yang mempertahankan aktivitas yang sudah familiar.</p>
  <p><strong>Opsi 3 salah.</strong> Membeli buku diary tidak langsung menyelesaikan masalah, karena masalahnya adalah kesulitan memakai komputer yang sudah menjadi kebiasaannya.</p>
  <p><strong>Opsi 4 salah.</strong> Konsultasi obat ke dokter bukan saran pertama dalam kasus ini, karena penyebab frustrasi terlihat terkait kesulitan aktivitas.</p>
  <p><strong>Opsi 5 salah.</strong> Membahas masuk施設 terlalu jauh sebagai langkah pertama.</p>
  <p><strong>Intinya:</strong> pada demensia, dukungan awal sebaiknya mempertahankan kebiasaan yang bermakna, bukan langsung mengganti atau menghentikannya.</p>
</section>`,

  '2020-085': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memberitahu perawat tentang kondisi kehidupan sehari-hari Dさん.</strong></p>
  <p>Dさん tinggal di group home dan harus masuk rumah sakit karena patah tulang leher femur.</p>
  <p>Saat pengguna demensia masuk rumah sakit, informasi tentang kebiasaan sehari-hari, cara berkomunikasi, hal yang membuat tenang, dan pola perilaku sangat membantu perawatan di rumah sakit.</p>
  <p><strong>Opsi 1 salah.</strong>理学療法士 adalah ahli rehabilitasi.介護福祉職 tidak seharusnya mengatakan bahwa instruksi rehabilitasi tidak akan dipahami. Instruksi rehabilitasi juga ditentukan oleh dokter.</p>
  <p><strong>Opsi 2 salah.</strong>地域ケア会議 tidak diperlukan untuk kasus入院治療 biasa seperti ini.</p>
  <p><strong>Opsi 3 salah.</strong> Resep obat tidur adalah keputusan dokter.介護福祉職 tidak seharusnya meminta resep hanya karena kemungkinan ribut malam hari.</p>
  <p><strong>Opsi 4 benar.</strong> Memberi informasi kehidupan sehari-hari kepada perawat membantu rumah sakit memberikan perawatan yang lebih sesuai.</p>
  <p><strong>Opsi 5 salah.</strong>保佐人 dapat mendukung keputusan hukum, tetapi介護福祉職 tidak menentukan agar保佐人 memutuskan metode pengobatan.</p>
  <p><strong>Intinya:</strong> peran介護福祉職 saat pengguna masuk rumah sakit adalah menyampaikan informasi kehidupan sehari-hari yang tidak terlihat dari data medis saja.</p>
</section>`,

  '2020-086': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Sebaiknya diperiksa oleh dokter keluarga.</strong></p>
  <p>Eさん menjadi kurang motivasi setelah berhenti menyetir, lebih sering di rumah, mudah marah, dan makin sering lupa kejadian yang baru terjadi.</p>
  <p>Kondisi ini bisa mengarah pada demensia atau masalah lain, tetapi diagnosis hanya dapat dilakukan oleh dokter.</p>
  <p><strong>Opsi 1 salah.</strong>介護福祉職 tidak boleh langsung mengatakan "itu demensia" karena diagnosis adalah kewenangan dokter.</p>
  <p><strong>Opsi 2 salah.</strong> Menyetir mungkin dihentikan karena alasan keselamatan. Tidak tepat menyarankan mulai menyetir lagi tanpa menilai risikonya.</p>
  <p><strong>Opsi 3 salah.</strong> Ia sudah ikut kelas pencegahan介護. Menambah klub lansia tidak menjawab kekhawatiran utama tentang mudah marah dan lupa.</p>
  <p><strong>Opsi 4 salah.</strong> Musik mungkin membantu suasana hati, tetapi gejalanya bukan sekadar mood sementara.</p>
  <p><strong>Opsi 5 benar.</strong> Karena ada perubahan perilaku dan memori, saran yang tepat adalah memeriksakan diri ke dokter keluarga.</p>
  <p><strong>Intinya:</strong> jika ada perubahan memori dan perilaku,介護福祉職 menganjurkan pemeriksaan medis, bukan membuat diagnosis sendiri.</p>
</section>`,

  '2020-087': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Gangguan ADL atau aktivitas kehidupan sehari-hari.</strong></p>
  <p>ICIDH membagi dampak disabilitas menjadi tiga tingkat: <strong>機能障害</strong>, <strong>能力障害</strong>, dan <strong>社会的不利</strong>.</p>
  <p>機能障害 adalah gangguan fungsi tubuh, seperti kelumpuhan atau afasia. 能力障害 adalah kesulitan melakukan aktivitas karena gangguan fungsi. 社会的不利 adalah kerugian sosial seperti sulit bekerja atau kerugian ekonomi.</p>
  <p><strong>Opsi 1 benar.</strong> Gangguan ADL, seperti sulit makan, mandi, berjalan, atau berpakaian, termasuk kemampuan aktivitas, sehingga termasuk能力障害.</p>
  <p><strong>Opsi 2 salah.</strong> Kelumpuhan motorik adalah gangguan fungsi tubuh, jadi termasuk機能障害.</p>
  <p><strong>Opsi 3 salah.</strong> Afasia adalah gangguan fungsi bahasa, sehingga termasuk機能障害.</p>
  <p><strong>Opsi 4 salah.</strong> Sulit kembali bekerja adalah kerugian sosial, yaitu社会的不利.</p>
  <p><strong>Opsi 5 salah.</strong> Kerugian ekonomi juga termasuk社会的不利.</p>
  <p><strong>Intinya:</strong> ICIDH: tubuh rusak = 機能障害, aktivitas sulit = 能力障害, peran sosial terganggu = 社会的不利.</p>
</section>`,

  '2020-088': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Bertujuan mewujudkan masyarakat inklusif atau共生社会.</strong></p>
  <p>障害者差別解消法 adalah undang-undang untuk menghapus diskriminasi terhadap penyandang disabilitas dan mewujudkan masyarakat yang hidup bersama.</p>
  <p>Undang-undang ini dibuat pada 2013 dan mulai berlaku pada 2016.</p>
  <p><strong>Opsi 1 salah.</strong>対象 bukan hanya orang yang memiliki buku penyandang disabilitas. Semua orang dengan disabilitas termasuk対象.</p>
  <p><strong>Opsi 2 salah.</strong> Reasonable accommodation bukan memberi perlakuan yang sama persis kepada semua orang, tetapi menyesuaikan dukungan dengan kondisi, usia, jenis kelamin, dan kebutuhan masing-masing.</p>
  <p><strong>Opsi 3 benar.</strong> Tujuan hukum ini adalah mewujudkan共生社会, yaitu masyarakat tempat semua orang dapat hidup bersama tanpa diskriminasi.</p>
  <p><strong>Opsi 4 salah.</strong> Yang menyediakan reasonable accommodation adalah lembaga pemerintah dan penyedia layanan/事業者, bukan penyandang disabilitas.</p>
  <p><strong>Opsi 5 salah.</strong> 障害者差別解消支援地域協議会 dibentuk terutama oleh negara dan pemerintah daerah, bukan hanya oleh perusahaan swasta.</p>
  <p><strong>Intinya:</strong> reasonable accommodation berarti dukungan yang disesuaikan agar hambatan bagi penyandang disabilitas dapat dikurangi.</p>
</section>`,

  '2020-089': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Cerebral palsy atau 脳性麻痺.</strong></p>
  <p>Soal ini menanyakan penyakit yang memiliki klasifikasi seperti tipe spastik dan tipe athetosis atau gerakan tidak terkendali.</p>
  <p>Klasifikasi seperti <strong>痙直型</strong>, <strong>アテトーゼ型</strong>, <strong>失調型</strong>, <strong>低緊張型</strong>, dan <strong>混合型</strong> adalah klasifikasi pada cerebral palsy.</p>
  <p><strong>Opsi 1 salah.</strong> Muscular dystrophy adalah penyakit otot progresif, bukan klasifikasi tipe spastik/athetosis seperti ini.</p>
  <p><strong>Opsi 2 salah.</strong> Spinocerebellar degeneration terutama berkaitan dengan gangguan koordinasi akibat degenerasi serebelum dan saraf.</p>
  <p><strong>Opsi 3 salah.</strong> Penyakit serebrovaskular dapat menyebabkan kelumpuhan, tetapi bukan penyakit yang diklasifikasikan dengan tipe spastik dan athetosis seperti soal.</p>
  <p><strong>Opsi 4 benar.</strong> Cerebral palsy diklasifikasikan menjadi tipe spastik, athetosis, ataksia, hipotonia, dan campuran.</p>
  <p><strong>Opsi 5 salah.</strong> Cedera tulang belakang diklasifikasikan berdasarkan tingkat dan kelengkapan cedera, bukan tipe-tipe ini.</p>
  <p><strong>Intinya:</strong> jika muncul istilah spastik dan athetosis dalam klasifikasi gangguan gerak, pikirkan cerebral palsy.</p>
</section>`,

  '2020-090': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Skizofrenia.</strong></p>
  <p>Gangguan mental dapat diklasifikasikan menurut penyebab menjadi内因性, 外因性, dan 心因性.</p>
  <p>内因性 adalah gangguan yang dianggap berkaitan dengan faktor dalam diri atau perubahan fungsi otak. 外因性 berasal dari penyakit tubuh, zat, atau kerusakan fisik. 心因性 berkaitan dengan beban psikologis.</p>
  <p><strong>Opsi 1 salah.</strong> Tumor otak adalah penyakit fisik. Gangguan mental akibat tumor otak termasuk外因性.</p>
  <p><strong>Opsi 2 salah.</strong> Alkohol dependence disebabkan oleh zat dari luar tubuh, sehingga termasuk外因性.</p>
  <p><strong>Opsi 3 salah.</strong> Panic disorder sering dikaitkan dengan faktor psikologis dan biologis, tetapi bukan contoh utama内因性 dalam klasifikasi ini.</p>
  <p><strong>Opsi 4 salah.</strong> Demensia terjadi karena gangguan pada otak akibat penyakit atau kerusakan, sehingga termasuk外因性.</p>
  <p><strong>Opsi 5 benar.</strong> Skizofrenia diklasifikasikan sebagai gangguan mental内因性.</p>
  <p><strong>Intinya:</strong> contoh klasik内因性精神障害 adalah skizofrenia.</p>
</section>`,
};

let updated = 0;
for (const question of questions) {
  if (Object.hasOwn(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Expected ${Object.keys(explanations).length} updates, got ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2020 batch 081-090.`);
