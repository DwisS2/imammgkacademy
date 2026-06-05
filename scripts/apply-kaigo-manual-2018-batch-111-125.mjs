import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2018-111', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menjaga udara dalam ruangan tetap bersih.</strong></p>
  <p>Untuk pengguna yang membutuhkan aspirasi dahak, lingkungan udara yang bersih penting agar saluran napas tidak mudah teriritasi dan dahak tidak semakin bermasalah.</p>
  <p><strong>Pilihan 1 salah:</strong> Mulut tidak boleh dijaga tetap kering. Kekeringan mulut dapat melukai mukosa dan membuat ketidaknyamanan.</p>
  <p><strong>Pilihan 3 salah:</strong> Kelembapan 30 persen terlalu rendah. Untuk tenggorokan, kelembapan sekitar 60 persen sering dianggap lebih baik.</p>
  <p><strong>Pilihan 4 salah:</strong> Asupan cairan tetap diperlukan. Kekurangan cairan dapat membuat dahak lebih kental dan sulit keluar.</p>
  <p><strong>Pilihan 5 salah:</strong> Perubahan posisi tubuh, misalnya dari telentang ke miring, membantu dahak lebih mudah bergerak dan keluar.</p>
  <p><strong>Intinya:</strong> Dukungan hidup untuk pengguna dengan dahak berfokus pada udara bersih, kelembapan cukup, cairan cukup, dan perubahan posisi.</p>
</section>`],
  ['2018-112', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Pastikan napas pengguna sudah tenang.</strong></p>
  <p>Aspirasi dahak membuat pengguna lelah dan tidak nyaman. Jika dahak belum terambil dalam satu kali aspirasi, sebelum mengulang harus memastikan kondisi napas pengguna sudah stabil dan tenang.</p>
  <p><strong>Pilihan 2 salah:</strong> Waktu satu kali aspirasi biasanya sekitar 10 sampai 15 detik. Memperpanjang waktu secara paksa membebani tubuh.</p>
  <p><strong>Pilihan 3 salah:</strong> Tekanan aspirasi sudah ditentukan, misalnya 20 sampai 40 kPa, dan tidak boleh dinaikkan sembarangan.</p>
  <p><strong>Pilihan 4 salah:</strong> Mengganti ke selang aspirasi yang lebih besar tanpa instruksi adalah tindakan berbahaya.</p>
  <p><strong>Pilihan 5 salah:</strong> Menahan selang di satu tempat dalam waktu lama dapat melukai jaringan dan berbahaya.</p>
  <p><strong>Intinya:</strong> Aspirasi harus singkat, sesuai instruksi, dan selalu melihat kondisi napas pengguna sebelum mengulang.</p>
</section>`],
  ['2018-113', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Posisi tubuh saat pemberian nutrisi.</strong></p>
  <p>Pada pemberian nutrisi melalui gastrostomy, posisi yang tepat adalah duduk. Jika tidak bisa duduk, bagian atas tubuh dinaikkan sekitar 30 derajat. Dalam soal, Aさん berada pada posisi telentang dengan sudut hanya 10 derajat, sehingga nutrisi mudah refluks dan menyebabkan muntah.</p>
  <p><strong>Pilihan 1 salah:</strong> Mendorong BAK sebelum pemberian nutrisi adalah tindakan yang benar agar pengguna lebih nyaman.</p>
  <p><strong>Pilihan 2 salah:</strong> Nutrisi disiapkan mendekati suhu tubuh, dan ini benar.</p>
  <p><strong>Pilihan 4 salah:</strong> Jumlah nutrisi diberikan sesuai instruksi, sehingga bukan penyebab paling mungkin.</p>
  <p><strong>Pilihan 5 salah:</strong> Kecepatan pemberian juga sesuai instruksi, sehingga bukan penyebab paling mungkin.</p>
  <p><strong>Intinya:</strong> Saat memberi nutrisi melalui胃ろう, posisi tubuh harus cukup tegak untuk mencegah refluks dan muntah.</p>
</section>`],
  ['2018-114', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Left unilateral spatial neglect atau左半側空間無視.</strong></p>
  <p>左半側空間無視 adalah kondisi ketika sisi kiri sebenarnya terlihat, tetapi orang tidak merespons atau tidak memperhatikannya. Pada soal, Bさん lupa mengunci rem kiri kursi roda, menabrak benda di sisi kiri, dan menyisakan makanan di sisi kiri nampan.</p>
  <p><strong>Pilihan 1 salah:</strong> General attention disorder adalah sulit fokus pada satu hal dan sulit melakukan pekerjaan dalam waktu lama.</p>
  <p><strong>Pilihan 2 salah:</strong> Apraxia adalah tidak mampu melakukan tindakan yang diminta dengan benar meski kemampuan fisik dasarnya tidak bermasalah.</p>
  <p><strong>Pilihan 3 salah:</strong> Disorientation adalah tidak dapat mengenali waktu, tempat, atau hubungan diri dengan sekitar secara benar.</p>
  <p><strong>Pilihan 4 salah:</strong> Executive function disorder adalah sulit menyusun urutan dan menjalankan kegiatan secara terencana.</p>
  <p><strong>Intinya:</strong> Jika sisi kiri terus terabaikan dalam rem, benda, dan makanan, pikirkan left unilateral spatial neglect.</p>
</section>`],
  ['2018-115', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Rank B1.</strong></p>
  <p>Dalam tingkat kemandirian harian lansia dengan disabilitas, A1 dan A2 berarti sebagian besar aktivitas di dalam rumah masih mandiri. B1 dan B2 berarti membutuhkan bantuan tertentu di dalam rumah.</p>
  <p>Bさん banyak hidup di tempat tidur pada siang hari, tetapi sudah bisa berpindah sendiri dari tempat tidur ke kursi roda. Karena masih membutuhkan bantuan dalam kehidupan rumah tetapi transfer kursi roda masih bisa dilakukan sendiri, kondisi ini sesuai dengan Rank B1.</p>
  <p><strong>Pilihan 4 salah:</strong> Rank B2 lebih berat karena biasanya transfer ke kursi roda juga membutuhkan bantuan.</p>
  <p><strong>Intinya:</strong> B1 = membutuhkan bantuan di dalam rumah, tetapi masih bisa berpindah ke kursi roda sendiri. B2 = transfer juga perlu bantuan.</p>
</section>`],
  ['2018-116', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memeriksa kesadaran.</strong></p>
  <p>Jika pengguna ditemukan terjatuh di lantai, tindakan pertama adalah memastikan kesadaran. Setelah itu, petugas menilai apakah pengguna bisa bergerak, apakah ada cedera, dan sesuai kondisi menghubungi keluarga, ambulans, atau dokter.</p>
  <p><strong>Pilihan 1 salah:</strong> Jangan langsung mengangkat dari lantai. Jika ada cedera, menggerakkan tubuh dapat memperburuk kondisi.</p>
  <p><strong>Pilihan 2 salah:</strong> Keluarga dapat dihubungi setelah kondisi awal dipastikan.</p>
  <p><strong>Pilihan 3 salah:</strong> Ambulans mungkin perlu dipanggil, tetapi pertama-tama periksa kesadaran dan kondisi darurat.</p>
  <p><strong>Pilihan 5 salah:</strong> Dokter dapat dihubungi sesuai kondisi, tetapi pemeriksaan awal tetap dimulai dari kesadaran.</p>
  <p><strong>Intinya:</strong> Saat menemukan orang jatuh, urutan awal adalah keselamatan, kesadaran, napas/kondisi, lalu hubungi pihak yang diperlukan.</p>
</section>`],
  ['2018-117', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Delusi atau妄想.</strong></p>
  <p>Sebelum menggunakan day service, Cさん berkata "dompet saya hilang, seseorang mencurinya" dan tidak menerima penjelasan suaminya bahwa dompet tidak dicuri. Meyakini sesuatu yang sebenarnya tidak terjadi adalah delusi.</p>
  <p><strong>Pilihan 1 salah:</strong> Halusinasi adalah melihat atau mendengar sesuatu yang sebenarnya tidak ada.</p>
  <p><strong>Pilihan 2 salah:</strong> Depresi adalah suasana hati menurun dan kehilangan minat atau aktivitas.</p>
  <p><strong>Pilihan 3 salah:</strong> Disorientation adalah tidak dapat mengenali waktu, tempat, atau situasi dirinya secara benar.</p>
  <p><strong>Pilihan 4 salah:</strong> Agnosia adalah tidak dapat mengenali objek walaupun fungsi penglihatan atau pendengaran tidak bermasalah.</p>
  <p><strong>Intinya:</strong> "Barang dicuri" pada demensia sering merupakan delusi pencurian.</p>
</section>`],
  ['2018-118', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Elderly Welfare Act atau老人福祉法.</strong></p>
  <p>Dari kasus, Cさん mengalami kekerasan oleh suaminya. Dalam situasi虐待 yang tidak membaik dan ada alasan yang tidak dapat dihindari, fasilitas dapat digunakan melalui tindakan administratif oleh市町村.</p>
  <p>Dasarnya berkaitan dengan高齢者虐待防止法, dan di dalamnya diatur bahwa layanan介護 berdasarkan老人福祉法 dapat digunakan.</p>
  <p><strong>Pilihan 1 salah:</strong> 介護保険法 memang mengatur layanan介護 biasa, tetapi dalam kasus masuk fasilitas karena措置 akibat虐待, dasar yang ditanyakan adalah老人福祉法.</p>
  <p><strong>Pilihan 2 salah:</strong> 生活保護法 berkaitan dengan bantuan hidup bagi orang yang memenuhi syarat ekonomi.</p>
  <p><strong>Pilihan 4 salah:</strong> 社会福祉法 mengatur dasar umum kesejahteraan sosial, bukan dasar langsung kasus ini.</p>
  <p><strong>Pilihan 5 salah:</strong> Undang-undang kesehatan mental dan kesejahteraan orang dengan gangguan jiwa tidak sesuai kasus ini.</p>
  <p><strong>Intinya:</strong> Pada perlindungan lansia dari虐待 melalui措置市町村, ingat kaitannya dengan老人福祉法.</p>
</section>`],
  ['2018-119', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Membuat pintu masuk toilet terang.</strong></p>
  <p>Cさん pada siang hari bisa BAB/BAK di toilet dan tidak mengotori pakaian dalam. Masalah malam hari adalah ia tidak tahu letak toilet. Maka dukungan yang tepat adalah membuat pintu toilet mudah dikenali, misalnya dengan penerangan.</p>
  <p><strong>Pilihan 1 salah:</strong> Mengajak ke toilet pada jam tetap setiap malam dapat mengganggu tidur Cさん dan menambah beban staf, padahal ia masih bisa toilet mandiri saat tahu tempatnya.</p>
  <p><strong>Pilihan 3 salah:</strong> Membatasi cairan dapat menyebabkan dehidrasi.</p>
  <p><strong>Pilihan 4 salah:</strong> Menyarankan popok pada orang yang masih bisa menggunakan toilet dapat merusak martabat dan menurunkan kemandirian.</p>
  <p><strong>Pilihan 5 salah:</strong> Menaruh portable toilet di kamar dapat membuat kemampuan yang sebelumnya ada menjadi tidak digunakan.</p>
  <p><strong>Intinya:</strong> Jika kemampuan toileting masih ada, bantu orientasi lingkungan, bukan langsung mengganti dengan popok atau portable toilet.</p>
</section>`],
  ['2018-120', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menyarankan berada di ruangan ber-AC.</strong></p>
  <p>Pada cedera medula servikal, sistem saraf otonom dapat terganggu. Akibatnya, Dさん sulit berkeringat dan sulit mengatur suhu tubuh, terutama saat musim panas.</p>
  <p>Untuk mencegah kondisi memburuk saat panas, pengaturan suhu ruangan sangat penting. Berada di ruangan dengan pendingin udara adalah tindakan paling tepat.</p>
  <p><strong>Pilihan 2 salah:</strong> Ventilasi memang baik untuk udara bersih, tetapi masalah utama di sini adalah pengaturan suhu tubuh.</p>
  <p><strong>Pilihan 3 salah:</strong> Berbaring di tempat tidur saat suhu naik tidak cukup mengatasi risiko panas jika suhu ruangan tetap tinggi.</p>
  <p><strong>Pilihan 4 salah:</strong> Tidur siang bukan tindakan utama untuk mencegah gangguan suhu tubuh.</p>
  <p><strong>Pilihan 5 salah:</strong> Makan makanan yang mudah dimakan tidak langsung mencegah memburuknya kondisi akibat panas.</p>
  <p><strong>Intinya:</strong> Pada cedera servikal, risiko gangguan termoregulasi tinggi. Kontrol suhu ruangan adalah kunci.</p>
</section>`],
  ['2018-121', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. A.</strong></p>
  <p>Medula servikal berada di area leher dan terdiri dari segmen C1 sampai C8. Semakin tinggi letak cedera, semakin luas fungsi tubuh di bawah area tersebut yang terganggu.</p>
  <p>Dさん memiliki sisa fungsi sampai segmen servikal keenam. Pada cedera servikal, gangguan terjadi pada tangan, kaki, dan tubuh di bawah area cedera. Karena itu, bagian yang masih dapat merasakan suhu air adalah area yang sesuai dengan pilihan A.</p>
  <p><strong>Intinya:</strong> Pada cedera medula spinalis, sensasi dan gerak di bawah tingkat cedera dapat terganggu. Saat menuang air mandi, cek suhu di area yang masih memiliki sensasi.</p>
</section>`],
  ['2018-122', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Dapat digunakan berdasarkan keputusan N市.</strong></p>
  <p>Dさん menggunakan layanan berdasarkan障害者総合支援法. Setelah usia 65 tahun, layanan yang tumpang tindih dengan介護保険 biasanya diprioritaskan ke介護保険.</p>
  <p>Namun, jika ada layanan dalam障害福祉 yang tidak ada padanannya dalam介護保険, layanan tersebut masih mungkin terus digunakan. Keputusan akhirnya berada pada市町村, dalam kasus ini N市.</p>
  <p><strong>Pilihan 1 salah:</strong> Manajer事業所居宅介護 tidak menentukan sendiri apakah layanan移動支援 dapat terus digunakan.</p>
  <p><strong>Pilihan 2 salah:</strong> 相談支援専門員 memberi konsultasi dan rencana, tetapi bukan penentu akhir.</p>
  <p><strong>Pilihan 3 salah:</strong> Dokter tidak menentukan penggunaan layanan移動支援 dalam sistem ini.</p>
  <p><strong>Pilihan 5 salah:</strong> Care manager介護保険 juga bukan penentu akhir untuk layanan障害福祉 tersebut.</p>
  <p><strong>Intinya:</strong> Setelah 65 tahun, koordinasi障害福祉 dan介護保険 ditentukan oleh市町村 sesuai kebutuhan dan jenis layanan.</p>
</section>`],
  ['2018-123', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Disability Basic Pension atau障害基礎年金.</strong></p>
  <p>Fさん berusia 21 tahun, memiliki身体障害者手帳級1, mengalami amputasi kedua paha akibat kecelakaan saat berusia 18 tahun, dan tidak memiliki pengalaman kerja. Karena awal disabilitas terjadi sebelum usia 20 tahun, ia dapat memenuhi syarat障害基礎年金 jika berada dalam kondisi disabilitas saat mencapai usia 20 tahun.</p>
  <p><strong>Pilihan 1 salah:</strong> 傷病補償年金 adalah untuk kecelakaan kerja dengan derajat tertentu. Kasus Fさん adalah kecelakaan saat sekolah, bukan kecelakaan kerja.</p>
  <p><strong>Pilihan 3 salah:</strong> 障害厚生年金 berkaitan dengan厚生年金, biasanya jika ada pengalaman kerja dan pembayaran asuransi pekerja. Soal menyebut Fさん belum memiliki pengalaman kerja.</p>
  <p><strong>Pilihan 4 salah:</strong> 特別児童扶養手当 diberikan kepada pengasuh anak dengan disabilitas berat di bawah usia 20 tahun.</p>
  <p><strong>Pilihan 5 salah:</strong> 特別障害給付金 diberikan pada orang yang tidak bisa menerima障害基礎年金 karena tidak membayar premi国民年金 dalam kondisi tertentu.</p>
  <p><strong>Intinya:</strong> Disabilitas sebelum usia 20 tahun tanpa riwayat kerja mengarah ke障害基礎年金.</p>
</section>`],
  ['2018-124', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Diskon tarif jalan tol atau有料道路.</strong></p>
  <p>Untuk orang dengan disabilitas, jika mobil atas nama本人 dan memenuhi syarat, tarif jalan tol dapat mendapat diskon setengah harga. Sistem ini berlaku secara nasional.</p>
  <p><strong>Pilihan 1 salah:</strong> Biaya membeli dashcam bukan制度 nasional yang umum untuk mengurangi beban penggunaan mobil pribadi dalam konteks ini.</p>
  <p><strong>Pilihan 2 salah:</strong> Biaya bensin tidak termasuk制度 nasional seragam dalam pilihan ini.</p>
  <p><strong>Pilihan 3 salah:</strong> Biaya alat rem otomatis bukan jawaban yang dimaksud sebagai制度 nasional seragam.</p>
  <p><strong>Pilihan 5 salah:</strong> Biaya cuci mobil di SPBU tidak termasuk dukungan ekonomi nasional untuk pengguna mobil dengan disabilitas.</p>
  <p><strong>Intinya:</strong> Dukungan nasional yang terkenal untuk mobil pribadi penyandang disabilitas adalah diskon tarif jalan tol.</p>
</section>`],
  ['2018-125', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Pencegahan kontraktur sendi.</strong></p>
  <p>Kontraktur terjadi ketika tubuh atau sendi tidak digerakkan dalam waktu lama, sehingga sendi dan otot perlahan menjadi kaku. Jika Fさん terlalu lama duduk di kursi roda, ada sendi dan otot yang jarang digunakan, sehingga risiko kontraktur meningkat.</p>
  <p><strong>Pilihan 2 salah:</strong> Duduk lama di kursi roda tidak terutama dibahas sebagai pencegahan deformitas tulang pada kasus ini.</p>
  <p><strong>Pilihan 3 salah:</strong> Duduk lama bukan penyebab utama kelumpuhan saraf yang ingin dicegah dalam konteks ini.</p>
  <p><strong>Pilihan 4 salah:</strong> Ruptur tendon bukan alasan utama untuk tidak duduk terlalu lama.</p>
  <p><strong>Pilihan 5 salah:</strong> Nekrosis jaringan otot bukan jawaban paling tepat dibanding risiko sendi menjadi kaku.</p>
  <p><strong>Intinya:</strong> Jangan berada dalam posisi yang sama terlalu lama. Gerak dan perubahan posisi penting untuk mencegah kontraktur.</p>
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
console.log(`Updated ${updated} explanations for 2018 batch 111-125.`);
