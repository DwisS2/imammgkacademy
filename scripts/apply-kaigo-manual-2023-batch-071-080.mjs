import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const explanations = {
  '2023-071': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Care manager membuat facility service plan.</strong></p>
  <p>Dalam fasilitas asuransi care, layanan diberikan melalui kerja sama banyak profesi. Karena itu, peran tiap profesi harus dipahami.</p>
  <p>Facility service plan atau rencana layanan fasilitas dibuat oleh care manager atau介護支援専門員.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena nutrition care management dilakukan oleh registered dietitian, bukan apoteker. Apoteker berperan dalam pengelolaan dan bimbingan obat, termasuk kunjungan pada layanan tertentu.</p>
  <p>Pilihan 2 salah karena diagnosis dan pengobatan demensia adalah peran dokter. Occupational therapist membantu rehabilitasi untuk aktivitas hidup dan adaptasi sosial.</p>
  <p>Pilihan 3 salah karena perawatan medis sehari-hari dan bantuan tindakan medis adalah peran perawat. Social worker menangani konsultasi kesejahteraan, koordinasi layanan, dan dukungan sosial.</p>
  <p>Pilihan 4 salah karena latihan fungsi fisik untuk aktivitas sehari-hari adalah peran fisioterapis. Dental hygienist memberi bimbingan kebersihan mulut.</p>
  <p>Jadi, kata kunci: <strong>rencana layanan fasilitas -> care manager</strong>.</p>
</section>`.trim(),

  '2023-072': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memperjelas pembagian peran anggota tim.</strong></p>
  <p>Team approach berarti berbagai profesi dengan keahlian berbeda bekerja sama untuk mendukung pengguna secara menyeluruh.</p>
  <p>Agar tim berjalan baik, setiap anggota perlu memahami perannya, berbagi informasi yang diperlukan, dan menggunakan keahlian masing-masing.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena team approach membutuhkan berbagi informasi tentang pengguna di dalam tim. Kewajiban menjaga rahasia tidak berarti informasi yang diperlukan tidak boleh dibagikan kepada anggota tim.</p>
  <p>Pilihan 3 salah karena pengguna juga anggota tim. Dalam prinsip dukungan kemandirian, pengguna adalah pusat dari tim.</p>
  <p>Pilihan 4 salah karena arah tim ditentukan berdasarkan kehidupan seperti apa yang ingin dijalani pengguna, lalu dibahas bersama oleh tim. Bukan dokter sendiri yang menentukan.</p>
  <p>Pilihan 5 salah karena keluarga tidak menunjuk semua anggota tim. Harapan keluarga dapat dipertimbangkan, tetapi komposisi tim tidak ditentukan sepihak oleh keluarga.</p>
  <p>Team approach yang baik membutuhkan <strong>peran jelas, informasi dibagi, dan pengguna tetap menjadi pusat</strong>.</p>
</section>`.trim(),

  '2023-073': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memperbaiki postur pengguna saat posisi makan mulai miring.</strong></p>
  <p>Care worker harus menjaga keselamatan dan nyawa pengguna. Karena itu, harus peka terhadap risiko jatuh, tersedak, aspirasi, dan cedera.</p>
  <p>Jika pengguna yang sedang dibantu makan mulai miring, makan dalam posisi itu dapat meningkatkan risiko aspirasi dan pneumonia aspirasi. Maka posturnya perlu segera diperbaiki.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena pengguna kursi roda yang membungkuk jauh ke depan untuk mengambil sendok berisiko jatuh ke depan. Tidak cukup hanya melihat; care worker harus mendekat dan membantu mengambilkan.</p>
  <p>Pilihan 2 salah karena pengguna yang berjalan sempoyongan berisiko jatuh. Care worker harus menyapa dan membantu, bukan diam lewat begitu saja.</p>
  <p>Pilihan 4 salah karena sandal rumah biasa mudah lepas dan licin. Untuk orang dengan kekuatan tungkai menurun, lebih aman memakai sepatu yang stabil.</p>
  <p>Pilihan 5 salah karena melangkahi foot support kursi roda sangat berbahaya. Saat berdiri dari kursi roda, foot support harus dinaikkan dulu.</p>
  <p>Kuncinya adalah berpikir "mungkin jatuh", "mungkin tersedak", atau "mungkin cedera" sebelum kejadian terjadi.</p>
</section>`.trim(),

  '2023-074': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. "Apakah Anda suka buku ini?"</strong></p>
  <p>Closed question adalah pertanyaan yang jawabannya terbatas, misalnya "ya", "tidak", atau jawaban singkat tertentu.</p>
  <p>Pertanyaan "Apakah Anda suka buku ini?" bisa dijawab dengan "ya" atau "tidak", sehingga termasuk closed question.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena "Siang nanti akan menghabiskan waktu bagaimana?" membuat orang menjawab bebas.</p>
  <p>Pilihan 3 salah karena "Apa yang membuat Anda kesulitan?" juga meminta jawaban bebas.</p>
  <p>Pilihan 4 salah karena "Lagu seperti apa yang Anda suka?" meminta orang menjelaskan jenis lagu yang disukai.</p>
  <p>Pilihan 5 salah karena "Mengapa Anda berpikir begitu?" meminta alasan, sehingga jawabannya tidak terbatas.</p>
  <p>Closed question berguna untuk orang yang sulit berbicara, misalnya pada disartria atau afasia, dan saat kita ingin mempersempit fokus pembicaraan.</p>
  <p>Open question berguna untuk menggali lebih banyak informasi dan memperdalam hubungan.</p>
</section>`.trim(),

  '2023-075': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mengadakan kesempatan berdiskusi dengan teliti dan hati-hati.</strong></p>
  <p>Rapport adalah hubungan saling percaya, sehingga orang merasa aman untuk membuka diri.</p>
  <p>Untuk membangun kepercayaan dengan keluarga pengguna, care worker perlu mendengar kecemasan dan masalah keluarga, menerima perasaannya, dan merespons dengan empati.</p>
  <p>Karena itu, kesempatan berdiskusi perlu dibuat dengan baik dan tidak terburu-buru.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena care harus berdasarkan keinginan pengguna. Harapan keluarga juga penting, tetapi tidak boleh selalu diprioritaskan di atas pengguna.</p>
  <p>Pilihan 3 salah karena hubungan percaya dapat berubah karena cara bicara atau respons kecil. Kepercayaan harus terus dijaga dengan sikap jujur dan konsisten.</p>
  <p>Pilihan 4 salah karena keluarga tidak sebaiknya hanya diberi instruksi. Lebih baik menawarkan pilihan, misalnya "bagaimana kalau mencoba cara ini?" dan mencari solusi bersama.</p>
  <p>Pilihan 5 salah karena keluarga juga bagian dari team care. Ada hal yang hanya bisa dilakukan keluarga, jadi care tidak semuanya diserahkan kepada介護福祉職.</p>
  <p>Hubungan baik dengan keluarga dibangun dengan memahami sejarah keluarga, keinginan dalam care, dan cara hidup keluarga tersebut.</p>
</section>`.trim(),

  '2023-076': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Berbicara dengan berhadapan dari depan.</strong></p>
  <p>Presbycusis atau gangguan pendengaran karena usia memiliki ciri: suara nada tinggi sulit didengar, suara kecil sulit terdengar, suara besar bisa terasa mengganggu, suara terdengar pecah atau tidak jelas, dan bicara cepat sulit dipahami.</p>
  <p>Cさん masih dapat memahami pembicaraan jika memakai hearing aid di kedua telinga dan berada di tempat tenang.</p>
  <p>Karena itu, cara terbaik adalah berhadapan dari depan, melihat wajahnya, dan berbicara perlahan.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena lansia dengan presbycusis justru sulit mendengar suara bernada tinggi.</p>
  <p>Pilihan 3 salah karena suara yang terlalu besar dapat terasa sangat bising atau tidak nyaman pada presbycusis.</p>
  <p>Pilihan 4 salah karena soal tidak menyebutkan Cさん bisa menggunakan bahasa isyarat.</p>
  <p>Pilihan 5 salah karena menarik perhatian sebelum berbicara memang penting, tetapi tidak harus menyentuh tubuh. Sentuhan bisa membuat sebagian orang tidak nyaman.</p>
  <p>Prinsipnya: <strong>tempat tenang, hadap dari depan, bicara perlahan, ekspresi wajah terlihat</strong>.</p>
</section>`.trim(),

  '2023-077': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memeriksa ekspresi dan gerakan, lalu berusaha memahami perasaannya.</strong></p>
  <p>Pada Alzheimer berat, komunikasi dengan kata-kata dapat semakin sulit. Ucapan spontan berkurang dan kontak mata juga bisa menurun.</p>
  <p>Walaupun begitu, bukan berarti orang tersebut tidak memiliki perasaan atau tidak ingin berkomunikasi.</p>
  <p>Care worker perlu memperhatikan ekspresi wajah, gerakan, sikap tubuh, dan perubahan kecil lainnya untuk memahami emosi Dさん.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena komunikasi verbal tetap boleh digunakan, tetapi jika ucapan spontan menurun, perlu juga memakai cara nonverbal.</p>
  <p>Pilihan 2 salah karena soal tidak menyebutkan Dさん sedang tegang. Tidak ada dasar untuk menyimpulkan harus menghindari sentuhan sepenuhnya.</p>
  <p>Pilihan 4 salah karena tidak ada kontak mata bukan alasan menghentikan percakapan. Care worker perlu mencari cara agar perhatian Dさん terarah.</p>
  <p>Pilihan 5 salah karena mengurangi kesempatan komunikasi dapat membuat orang merasa terasing, kesepian, dan terisolasi.</p>
  <p>Jika demensia makin berat, gunakan kombinasi kata sederhana, ekspresi, benda nyata, foto, gambar, dan observasi nonverbal.</p>
</section>`.trim(),

  '2023-078': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menjaga kesinambungan care kepada pengguna.</strong></p>
  <p>Handover saat pergantian shift adalah penyampaian pekerjaan yang telah dilakukan, informasi penting, dan hal yang perlu diperhatikan dari petugas sebelumnya kepada petugas berikutnya.</p>
  <p>Tujuan utamanya adalah agar care kepada pengguna tetap berlanjut dengan aman dan konsisten, meskipun petugas berganti.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena membuat jadwal kerja bulan berikutnya adalah tugas manajemen unit atau bagian, bukan tujuan handover shift.</p>
  <p>Pilihan 2 salah karena merencanakan aktivitas rekreasi memang penting, tetapi bukan tujuan utama handover pergantian shift.</p>
  <p>Pilihan 3 salah karena case study untuk pemecahan masalah biasanya dilakukan dalam pembahasan care plan atau meeting khusus, bukan handover shift.</p>
  <p>Pilihan 5 salah karena berbagi arah care dengan pengguna penting, tetapi handover adalah komunikasi antar petugas saat pergantian kerja.</p>
  <p>Handover yang baik berisi fakta penting, perubahan kondisi, tindakan yang sudah dilakukan, risiko, dan hal yang perlu dilanjutkan.</p>
</section>`.trim(),

  '2023-079': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. "Eさん berkata dompetnya dicuri dan berjalan mondar-mandir di sekitar tempat tidur."</strong></p>
  <p>Dalam care conference, laporan harus berisi fakta yang terlihat dan terdengar, bukan kesimpulan atau dugaan yang belum dipastikan.</p>
  <p>Dalam kasus ini, fakta yang terjadi adalah Eさん berkata "dompet saya dicuri" dan berjalan mondar-mandir di sekitar tempat tidur. Setelah dicari bersama, dompet ditemukan di bagian dalam laci.</p>
  <p>Pelaporan seperti pilihan 5 menyampaikan kondisi secara objektif.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena dari satu kejadian mencari dompet saja tidak bisa langsung disimpulkan fungsi kognitif menurun. Tidak ada data pembanding sebelumnya.</p>
  <p>Pilihan 2 salah karena soal hanya menyebutkan Eさん tampak kesal, bukan marah kepada seseorang tertentu.</p>
  <p>Pilihan 3 salah karena memang bisa dicurigai delusi barang dicuri, tetapi untuk conference perlu melaporkan situasi aktual dulu, bukan langsung memberi label.</p>
  <p>Pilihan 4 salah karena soal tidak menyebutkan Eさん merasa lega setelah dompet ditemukan. Itu adalah dugaan.</p>
  <p>Aturan praktis laporan: <strong>pisahkan fakta observasi dari interpretasi</strong>.</p>
</section>`.trim(),

  '2023-080': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menjadikan membuat camilan sebagai kesempatan agar Gさん menikmati kehidupan fasilitas.</strong></p>
  <p>Rekreasi bertujuan menjaga dan meningkatkan aktivitas fisik maupun mental, sekaligus membuat kehidupan sehari-hari lebih nyaman dan menyenangkan.</p>
  <p>Gさん mulai banyak menghabiskan waktu menonton TV di kamar, lalu mengatakan ingin meminjam dapur dan membuat camilan sendiri untuk mengganti suasana.</p>
  <p>Karena itu, rencana rekreasi sebaiknya memanfaatkan keinginannya membuat camilan agar ia menemukan kesenangan dalam kehidupan di fasilitas.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena justru Gさん terlalu lama berada di kamar. Kegiatan sebaiknya dirancang agar bisa dilakukan di luar kamar jika aman.</p>
  <p>Pilihan 2 salah karena menu camilan sebaiknya dibicarakan dengan Gさん, bukan dipilih sepihak oleh care worker.</p>
  <p>Pilihan 3 salah karena rekreasi tidak dimulai dari barang yang tersedia di fasilitas, tetapi dari harapan dan kebutuhan pengguna. Peralatan disiapkan agar harapan pengguna bisa terwujud sejauh mungkin.</p>
  <p>Pilihan 4 salah karena Gさん berkata ingin membuat sendiri. Kegiatan individual boleh diprioritaskan jika sesuai tujuannya. Kegiatan kelompok bisa dipilih jika memang Gさん ingin bersama orang lain atau tujuannya interaksi sosial.</p>
  <p>Saat membuat rencana rekreasi, perhatikan apakah kegiatan bisa dilakukan, sesuai ADL, menyenangkan, dan aman dari risiko jatuh atau cedera.</p>
</section>`.trim(),
};

const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
let updated = 0;

for (const question of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations.`);
