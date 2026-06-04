import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2022-111': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Pertukaran gas terjadi antara udara di alveolus dan darah.</strong></p>
  <p>Pertukaran gas terjadi di alveolus paru-paru. Oksigen dari udara masuk ke darah, dan karbon dioksida dari darah keluar ke alveolus untuk dikeluarkan saat ekspirasi.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 terbalik. Ventilasi adalah proses menghirup dan menghembuskan udara, bukan mengambil karbon dioksida dan membuang oksigen.</p>
  <p>Pilihan 2 salah karena pernapasan saat istirahat terutama dilakukan oleh diafragma, bukan otot dada besar.</p>
  <p>Pilihan 3 salah karena kapasitas udara yang dapat dihirup cenderung menurun dengan penuaan.</p>
  <p>Pilihan 5 salah karena pada ALS masalah utama adalah melemahnya otot pernapasan atau ventilasi, bukan fungsi pertukaran gas alveolus itu sendiri.</p>
  <p>Jadi, ventilasi adalah keluar-masuk udara, sedangkan pertukaran gas terjadi di alveolus dan kapiler darah.</p>
</section>`,

  '2022-112': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Diharapkan dapat memperbaiki refluks ke esofagus.</strong></p>
  <p>Nutrisi enteral tipe semi-padat memiliki kekentalan lebih tinggi daripada cairan biasa.</p>
  <p>Karena lebih kental, nutrisi lebih lama berada di lambung dan tidak mudah naik kembali ke esofagus. Ini dapat membantu mengurangi refluks, muntah, dan risiko aspirasi.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 salah karena tipe semi-padat terutama digunakan melalui gastrostomi, bukan nasogastrik.</p>
  <p>Pilihan 2 salah karena kekentalannya berbeda dari tipe cair.</p>
  <p>Pilihan 4 salah karena pemberian nutrisi tidak dilakukan dalam posisi telentang; posisi kepala ditinggikan untuk mencegah refluks.</p>
  <p>Pilihan 5 salah karena tipe semi-padat umumnya dapat diberikan dalam waktu lebih singkat daripada tipe cair, sesuai instruksi.</p>
  <p>Jadi, ciri penting nutrisi semi-padat adalah lebih kental dan membantu mengurangi refluks.</p>
</section>`,

  '2022-113': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Membilas sisa nutrisi di dalam selang.</strong></p>
  <p>Setelah nutrisi enteral dimasukkan, sebagian nutrisi bisa tertinggal di dalam selang.</p>
  <p>Jika dibiarkan, sisa nutrisi dapat menyumbat selang atau menjadi tempat pertumbuhan kuman. Karena itu, air hangat atau白湯 dimasukkan untuk membilas selang.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 bukan untuk mendisinfeksi selang. Disinfeksi alat dilakukan dengan prosedur khusus, bukan sekadar memasukkan白湯 setelah pemberian nutrisi.</p>
  <p>Pilihan 3 air memang cairan, tetapi tujuan utama setelah nutrisi adalah membilas sisa nutrisi di selang.</p>
  <p>Pilihan 4 bukan untuk menghangatkan lambung.</p>
  <p>Pilihan 5 bukan untuk mengatur konsentrasi nutrisi.</p>
  <p>Jadi,白湯 setelah pemberian nutrisi berfungsi menjaga selang tetap bersih dan tidak tersumbat.</p>
</section>`,

  '2022-114': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Dapat membersihkan rumah bersama home helper.</strong></p>
  <p>Tujuan jangka panjang Cさん adalah “dapat hidup secara higienis di rumah”. Karena itu, tujuan jangka pendek harus menjadi langkah kecil menuju kebersihan rumah.</p>
  <p>Cさん memiliki Alzheimer dan tinggal sendiri. Target “membersihkan bersama home helper” realistis, mendukung kemampuan yang masih ada, dan sesuai dengan tujuan jangka panjang.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 membersihkan sendiri dengan vacuum cleaner terlalu berat untuk kondisi Cさん saat ini.</p>
  <p>Pilihan 2 membuat teh sendiri dengan electric pot tidak langsung terkait tujuan rumah yang higienis, dan ia memang sudah bingung dengan urutannya.</p>
  <p>Pilihan 3 “fokus pada kemampuan tersisa” adalah prinsip dukungan, bukan tujuan jangka pendek yang konkret.</p>
  <p>Pilihan 4 meminta anak datang dua kali seminggu adalah tindakan keluarga, bukan target kemampuan Cさん dalam rencana訪問介護.</p>
  <p>Jadi, tujuan pendek harus konkret, realistis, dan terhubung langsung dengan tujuan panjang.</p>
</section>`,

  '2022-115': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Gangguan fungsi eksekutif.</strong></p>
  <p>Cさん kadang tidak tahu cara memakai electric pot dan bingung urutan membuat teh.</p>
  <p>Gangguan fungsi eksekutif adalah kesulitan merencanakan, mengurutkan, dan menjalankan tindakan secara teratur. Ini sesuai dengan kesulitan Cさん.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 gangguan kognisi ruang adalah sulit memahami jarak atau posisi benda.</p>
  <p>Pilihan 2 gangguan kognisi visual adalah sulit mengenali informasi visual meski mata melihat.</p>
  <p>Pilihan 4 agnosia adalah tidak dapat mengenali benda atau makna rangsangan meski fungsi sensorik dasar ada.</p>
  <p>Pilihan 5 ideomotor apraxia adalah sulit melakukan gerakan sesuai perintah meski mengerti maksudnya.</p>
  <p>Jadi, masalah “tidak bisa menyusun urutan tindakan” adalah gangguan fungsi eksekutif.</p>
</section>`,

  '2022-116': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mengambil obat resep Cさん di apotek.</strong></p>
  <p>訪問介護 dalam asuransi perawatan dapat mencakup bantuan fisik dan bantuan kehidupan sehari-hari yang diperlukan untuk pengguna layanan.</p>
  <p>Mengambil obat resep pengguna layanan di apotek termasuk bantuan yang berkaitan langsung dengan kehidupan dan kesehatan Cさん.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 melakukan pekerjaan saat Cさん dan anaknya sedang pergi. Layanan訪問介護 diberikan untuk本人 dan pada prinsipnya tidak dilakukan saat本人 tidak ada.</p>
  <p>Pilihan 3 menemani ke festival daerah adalah aktivitas sosial/rekreasi, bukan layanan yang umumnya ditanggung sebagai訪問介護 dalam kasus ini.</p>
  <p>Pilihan 4 mengganti wallpaper kamar adalah pekerjaan renovasi atau perbaikan rumah, bukan layanan訪問介護.</p>
  <p>Pilihan 5 membuat teh untuk kerabat yang datang adalah pelayanan untuk tamu, bukan untuk本人.</p>
  <p>Jadi, layanan harus terkait langsung dengan kebutuhan sehari-hari Cさん sesuai care plan.</p>
</section>`,

  '2022-117': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Diperiksa oleh satu dokter spesialis kesehatan mental yang ditunjuk, tidak mendapat persetujuan Dさん, tetapi ada persetujuan satu anggota keluarga dan sejenisnya.</strong></p>
  <p>医療保護入院 adalah rawat inap psikiatri ketika pasien tidak menyetujui rawat inap, tetapi dokter spesialis yang ditunjuk menilai rawat inap diperlukan dan ada persetujuan keluarga atau pihak yang memenuhi syarat.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 adalah任意入院, yaitu rawat inap berdasarkan persetujuan pasien sendiri.</p>
  <p>Pilihan 2 menggambarkan措置入院, yaitu rawat inap karena risiko melukai diri atau orang lain berdasarkan pemeriksaan dua dokter yang ditunjuk.</p>
  <p>Pilihan 3 menggambarkan緊急措置入院, rawat inap terbatas 72 jam karena risiko segera.</p>
  <p>Pilihan 5 lebih dekat dengan応急入院, yaitu rawat inap sementara ketika persetujuan keluarga tidak tersedia.</p>
  <p>Jadi, ciri医療保護入院 adalah tanpa persetujuan pasien, ada kebutuhan medis, dan ada persetujuan keluarga.</p>
</section>`,

  '2022-118': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 養護老人ホーム.</strong></p>
  <p>Dさん berusia 70 tahun, menerima dukungan ekonomi, dan setelah pulang dari rumah sakit membutuhkan tempat tinggal yang memberi dukungan kehidupan.</p>
  <p>Ia bisa melakukan ADL dengan pengawasan, tetapi tidak punya rumah untuk kembali dan membutuhkan lingkungan hidup yang aman. Karena itu, 養護老人ホーム menjadi pilihan yang sesuai.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 老人福祉センター adalah tempat konsultasi, rekreasi, dan kegiatan lansia, bukan tempat tinggal.</p>
  <p>Pilihan 3 更生施設 adalah fasilitas di bawah sistem bantuan publik untuk orang yang membutuhkan perlindungan dan bimbingan hidup, tetapi tidak paling sesuai dengan kasus ini.</p>
  <p>Pilihan 4 地域生活定着支援センター mendukung orang yang keluar dari lembaga pemasyarakatan dan sejenisnya agar menetap di masyarakat.</p>
  <p>Pilihan 5 介護老人福祉施設 umumnya untuk orang dengan kebutuhan介護 lebih tinggi, biasanya要介護3以上 sebagai prinsip.</p>
  <p>Jadi, untuk Dさん yang lansia, miskin secara sosial-ekonomi, dan butuh tempat tinggal dengan dukungan, 養護老人ホーム paling sesuai.</p>
</section>`,

  '2022-119': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Pengulangan.</strong></p>
  <p>Dさん berkata bahwa ia senang akan masuk fasilitas dan ingin cepat bersiap. Setelah mendengarkan,介護福祉職 mengatakan, “Anda senang masuk fasilitas dan ingin cepat bersiap, ya.”</p>
  <p>Teknik ini disebut pengulangan, karena petugas mengulang isi penting dari ucapan pengguna layanan dengan kata-kata yang hampir sama.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 aizuchi adalah respons pendek seperti “ya”, “begitu ya”, atau anggukan saat mendengarkan.</p>
  <p>Pilihan 2 parafrase atau mengganti kata berarti menyampaikan ulang dengan ungkapan berbeda.</p>
  <p>Pilihan 3 ringkasan adalah merangkum beberapa isi pembicaraan menjadi poin utama.</p>
  <p>Pilihan 5 pertanyaan tertutup adalah pertanyaan yang dijawab ya/tidak atau pilihan terbatas.</p>
  <p>Jadi, mengulang isi ucapan lawan bicara untuk menunjukkan bahwa kita mendengar adalah teknik pengulangan.</p>
</section>`,

  '2022-120': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Bulbar palsy atau球麻痺.</strong></p>
  <p>Gejala awal Eさん adalah bicara tidak jelas, sulit menelan, dan berat badan menurun.</p>
  <p>Gejala ini berkaitan dengan gangguan otot untuk bicara dan menelan, yaitu球麻痺. Pada ALS, bulbar palsy dapat menjadi salah satu gejala awal.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 paraplegia adalah kelumpuhan kedua tungkai.</p>
  <p>Pilihan 2 monoplegia adalah kelumpuhan satu anggota gerak.</p>
  <p>Pilihan 4 tremor saat istirahat lebih khas pada Parkinson.</p>
  <p>Pilihan 5 klaudikasio intermiten adalah nyeri atau sulit berjalan yang muncul saat berjalan dan membaik saat istirahat, sering terkait gangguan pembuluh darah.</p>
  <p>Jadi, bicara pelo dan sulit menelan pada ALS menunjukkan球麻痺.</p>
</section>`,

  '2022-121': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Papan huruf transparan.</strong></p>
  <p>Eさん sulit bicara dan mulai sulit memegang pena, tetapi gerakan matanya masih baik.</p>
  <p>Papan huruf transparan memungkinkan komunikasi melalui arah pandangan. Pengguna layanan dan pendamping saling melihat lewat papan, lalu memilih huruf atau jawaban seperti “ya” dan “tidak”.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 whiteboard tetap membutuhkan kemampuan menulis, sedangkan Eさん mulai sulit memegang pena.</p>
  <p>Pilihan 2 gambar atau foto lebih cocok untuk komunikasi tertentu seperti afasia, tetapi tidak paling tepat untuk kondisi ALS dengan gerakan mata masih baik.</p>
  <p>Pilihan 4 pengeras suara tidak berguna jika masalahnya adalah sulit menghasilkan suara atau bicara.</p>
  <p>Pilihan 5 alat bantu dengar tidak sesuai karena masalah Eさん bukan pendengaran.</p>
  <p>Jadi, untuk ALS lanjut dengan mata masih bergerak, papan huruf transparan adalah alat komunikasi yang tepat.</p>
</section>`,

  '2022-122': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 重度訪問介護.</strong></p>
  <p>Eさん mengalami ALS yang makin berat dan kini障害支援区分6. Ia dan orang tuanya tetap ingin hidup di rumah sampai akhir.</p>
  <p>重度訪問介護 adalah layanan untuk orang dengan disabilitas berat yang membutuhkan bantuan luas dan terus-menerus dalam kehidupan di rumah.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 育成医療 ditujukan untuk anak di bawah 18 tahun.</p>
  <p>Pilihan 2 就労定着支援 adalah dukungan agar penyandang disabilitas bertahan di tempat kerja.</p>
  <p>Pilihan 3 group home tidak sesuai karena Eさん ingin tetap tinggal di rumah.</p>
  <p>Pilihan 4 行動援護 terutama untuk orang dengan kesulitan perilaku berat yang membutuhkan bantuan saat bergerak atau beraktivitas.</p>
  <p>Jadi, untuk ALS berat yang ingin tetap hidup di rumah, 重度訪問介護 paling sesuai.</p>
</section>`,

  '2022-123': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Muncul gerakan tidak sadar sehingga kontrol gerakan menjadi sulit.</strong></p>
  <p>Fさん memiliki cerebral palsy tipe athetosis. Ciri tipe ini adalah gerakan tidak sadar yang lambat dan tidak terkontrol.</p>
  <p>Karena gerakan muncul tanpa dikehendaki, kontrol postur dan gerakan menjadi sulit.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 kekakuan kuat pada anggota gerak lebih khas pada cerebral palsy tipe spastik.</p>
  <p>Pilihan 3 masalah membaca dan memahami bacaan bukan ciri utama athetosis.</p>
  <p>Pilihan 4 gerakan lambat dan ekspresi wajah kurang lebih khas pada Parkinson.</p>
  <p>Pilihan 5 apraxia berpakaian bukan ciri utama cerebral palsy tipe athetosis.</p>
  <p>Jadi, kata kunci athetosis adalah gerakan tidak sadar dan sulit mengontrol gerakan.</p>
</section>`,

  '2022-124': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mengikuti kegiatan keluar dan aktivitas kelompok yang diminati sebagai aktivitas siang hari.</strong></p>
  <p>Tujuan jangka panjang Fさん adalah “mendapat perawatan yang sesuai dan mengalami berbagai pengalaman hidup”.</p>
  <p>Tujuan jangka pendek harus menjadi langkah konkret menuju tujuan itu. Mengikuti aktivitas keluar atau kelompok yang diminati memberi pengalaman hidup baru dan memperluas hubungan sosial.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 mandi sendiri kurang realistis karena Fさん memiliki gangguan fungsi anggota gerak dan badan.</p>
  <p>Pilihan 2 latihan menulis setiap hari untuk komunikasi tertulis kurang sesuai karena ada gangguan motorik dan bicara.</p>
  <p>Pilihan 3 selalu bergerak dengan bantuan kursi roda di dalam fasilitas terlalu pasif dan tidak langsung menambah pengalaman hidup.</p>
  <p>Pilihan 4 nutrisi enteral tidak diperlukan dari informasi soal dan tidak sesuai dengan tujuan pengalaman hidup.</p>
  <p>Jadi, tujuan pendek yang baik harus realistis, sesuai minat, dan mengarah ke pengalaman hidup yang lebih luas.</p>
</section>`,

  '2022-125': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 日常生活自立支援事業.</strong></p>
  <p>Fさん ingin bisa memakai uang sakunya sendiri dan sedang mempertimbangkan pengelolaan uang melalui dewan kesejahteraan sosial.</p>
  <p>日常生活自立支援事業 membantu orang yang kesulitan mengelola urusan sehari-hari, termasuk prosedur layanan kesejahteraan dan pengelolaan uang harian.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 生活福祉資金 adalah pinjaman untuk mendukung kehidupan orang berpenghasilan rendah, lansia, atau penyandang disabilitas.</p>
  <p>Pilihan 3 自立訓練 adalah layanan latihan agar penyandang disabilitas dapat hidup lebih mandiri.</p>
  <p>Pilihan 4 生活困窮者家計改善支援事業 adalah dukungan perbaikan keuangan rumah tangga bagi orang dalam kesulitan ekonomi.</p>
  <p>Pilihan 5 自発的活動支援事業 adalah dukungan aktivitas sukarela atau kegiatan masyarakat, bukan pengelolaan uang harian.</p>
  <p>Jadi, untuk bantuan pengelolaan uang sehari-hari oleh社会福祉協議会, jawabannya adalah日常生活自立支援事業.</p>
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
console.log(`Updated ${updated} explanations for 2022 batch 111-125.`);
