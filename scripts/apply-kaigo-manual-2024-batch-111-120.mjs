import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const explanations = {
  '2024-111': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Situasi saat melakukan pekerjaan merakit produk.</strong></p>
  <p>Soal ini menanyakan sudut pandang untuk memahami mengapa Bさん berteriak setelah disapa oleh生活支援員.</p>
  <p>Bさん memiliki higher brain dysfunction setelah stroke. Salah satu gejalanya adalah sulit mengontrol emosi dan dorongan, sehingga mudah marah atau panik karena hal kecil.</p>
  <p>Bさん awalnya senang menerima pekerjaan baru dan berkata ingin berusaha sendiri. Namun saat pekerjaan berjalan, tangannya beberapa kali berhenti dan hasil rakitan tidak sempurna.</p>
  <p>Karena ia serius ingin berhasil, kegagalan dalam pekerjaan rakitan kemungkinan membuatnya shock dan panik. Itulah sebabnya situasi pekerjaan rakitan menjadi informasi paling penting.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena hubungan Bさん dengan pengguna lain baik, dan tidak tampak menjadi penyebab langsung ia berteriak.</p>
  <p>Pilihan 2 bisa menjadi latar belakang motivasi, tetapi bukan informasi paling langsung untuk memahami ledakan emosi saat itu.</p>
  <p>Pilihan 3 salah karena masalahnya bukan jumlah pekerjaan memasukkan produk ke kotak, tetapi kesulitan pada pekerjaan rakitan baru.</p>
  <p>Pilihan 5 salah karena meja kerja yang disesuaikan dengan hemiplegia kiri tidak menjadi inti penyebab dalam kejadian ini.</p>
  <p>Jadi, untuk memahami perilaku Bさん, lihat <strong>apa yang sedang terjadi tepat sebelum emosi meledak</strong>.</p>
</section>`.trim(),

  '2024-112': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menunjukkan langkah-langkah sampai selesai agar mudah dipahami.</strong></p>
  <p>Soal ini menanyakan isi dukungan yang perlu diperbaiki agar Bさん dapat mencapai tujuan jangka pendek.</p>
  <p>Tujuan jangka pendek Bさん adalah memakai tangan kanan dan dapat melakukan pekerjaan sendiri dalam 3 bulan.</p>
  <p>Namun pada pekerjaan rakitan, ia beberapa kali berhenti dan hasilnya tidak sempurna. Ini bisa berkaitan dengan gangguan perhatian atau gangguan fungsi eksekutif akibat higher brain dysfunction.</p>
  <p>Karena itu, dukungan yang tepat adalah membuat langkah kerja mudah dipahami, misalnya dengan urutan gambar, contoh, atau instruksi singkat per langkah.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena kesalahan berasal dari kondisi disabilitas, bukan kurangnya penyesalan. Yang dibutuhkan adalah dukungan yang sesuai, bukan menyalahkan.</p>
  <p>Pilihan 2 salah karena sisi kiri adalah sisi lumpuh. Meletakkan komponen di sisi kiri tidak mendukung kemandirian.</p>
  <p>Pilihan 4 salah karena pendamping terus-menerus memberi instruksi bukan tujuan “dapat melakukan sendiri” dan bisa mengganggu konsentrasi.</p>
  <p>Pilihan 5 salah karena melakukan dua pekerjaan sekaligus dapat memperberat gangguan perhatian dan membuat bingung.</p>
  <p>Kesimpulannya, pada higher brain dysfunction, dukungan harus membuat aktivitas <strong>terstruktur, mudah diikuti, dan tetap mendorong kemandirian</strong>.</p>
</section>`.trim(),

  '2024-113': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menjelaskan isi penelitian dan mendapatkan persetujuan dari subjek kasus.</strong></p>
  <p>Soal ini menanyakan pertimbangan etis saat melakukan studi kasus.</p>
  <p>Studi kasus menggunakan catatan dan pengalaman perawatan seseorang. Di dalamnya sering ada informasi pribadi seperti kondisi kesehatan, kehidupan, keluarga, dan layanan yang digunakan.</p>
  <p>Karena itu, sebelum melakukan penelitian, isi penelitian perlu dijelaskan kepada orang yang menjadi subjek kasus dan persetujuannya harus diperoleh.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena nama, tanggal lahir, alamat, dan informasi lain yang bisa mengidentifikasi individu harus disamarkan atau tidak ditulis.</p>
  <p>Pilihan 3 salah karena data penelitian yang mengandung informasi pribadi perlu disimpan dengan aman selama periode tertentu, misalnya di tempat terkunci, bukan langsung dibuang sembarangan.</p>
  <p>Pilihan 4 salah karena kutipan dari tulisan lain tetap harus mencantumkan sumber, walaupun hanya sebagian.</p>
  <p>Pilihan 5 salah karena memperbesar atau memelintir fakta demi hasil penelitian adalah tindakan tidak etis.</p>
  <p>Intinya, studi kasus harus menjaga <strong>persetujuan, privasi, keamanan data, kejujuran, dan sumber kutipan</strong>.</p>
</section>`.trim(),

  '2024-114': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Disinhibition atau脱抑制.</strong></p>
  <p>Soal ini menanyakan kondisi yang dapat menjelaskan perilaku Cさん membawa barang dari toko sayur tanpa membayar.</p>
  <p>Cさん didiagnosis frontotemporal dementia. Pada demensia tipe ini, perubahan kepribadian dan perilaku sosial sering muncul sejak fase awal.</p>
  <p>Salah satu gejala khasnya adalah脱抑制, yaitu kendali terhadap perilaku sosial melemah. Orang bisa melakukan tindakan yang melanggar aturan sosial, seperti mengambil barang tanpa membayar, tanpa merasa itu salah.</p>
  <p>Dalam kasus ini, Cさん tidak merasa melakukan hal buruk. Ini sesuai dengan脱抑制.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena jika ini murni gangguan memori, ia mungkin lupa pergi ke toko. Namun masalah utama di sini adalah tindakan sosial yang tidak terkendali.</p>
  <p>Pilihan 3 salah karena emotional incontinence adalah sulit mengontrol ekspresi emosi seperti tiba-tiba menangis atau marah, bukan mengambil barang tanpa membayar.</p>
  <p>Pilihan 4 salah karena disorientasi berarti bingung waktu, tempat, atau orang. Itu bukan inti perilaku di toko.</p>
  <p>Pilihan 5 salah karena gangguan fungsi eksekutif berkaitan dengan kesulitan merencanakan dan menjalankan urutan tindakan, bukan perilaku antisocial seperti ini.</p>
  <p>Jadi, kata kuncinya adalah <strong>frontotemporal dementia + perubahan kepribadian + tindakan melanggar aturan tanpa rasa bersalah</strong>.</p>
</section>`.trim(),

  '2024-115': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Persentase biaya yang ditanggung pengguna layanan介護保険 adalah 10%.</strong></p>
  <p>Soal ini menanyakan penggunaan sistem介護保険 oleh Cさん.</p>
  <p>Kunci jawabannya ada pada usia Cさん, yaitu 59 tahun.</p>
  <p>Orang usia 40 sampai di bawah 65 tahun yang ikut asuransi kesehatan termasuk <strong>第2号被保険者</strong>. Jika menggunakan layanan介護保険 karena penyakit tertentu yang memenuhi syarat, beban biaya pengguna adalah 10%.</p>
  <p>Karena Cさん berusia 59 tahun, ia termasuk 第2号被保険者, sehingga jawaban 1 tepat.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena special collection dari pensiun pada dasarnya berlaku untuk 第1号被保険者. Cさん yang berusia 59 tahun membayar melalui sistem asuransi kesehatan, bukan potongan pensiun sebagai lansia.</p>
  <p>Pilihan 3 salah karena efek介護保険 berlaku mundur sejak tanggal permohonan. Dalam kondisi tertentu, layanan bisa digunakan sebelum hasil認定 keluar.</p>
  <p>Pilihan 4 salah karena beban Cさん bukan 20%, melainkan 10% sebagai 第2号被保険者.</p>
  <p>Pilihan 5 salah karena biaya layanan介護保険 berubah tergantung jenis layanan dan jumlah pemakaian.</p>
  <p>Intinya, untuk soal介護保険, selalu cek dulu <strong>usia, kategori tertanggung, dan jenis penyakit</strong>.</p>
</section>`.trim(),

  '2024-116': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Untuk memengaruhi partisipasi, bekerja pada faktor lingkungan.</strong></p>
  <p>Soal ini menanyakan maksud dukungan訪問介護員 berdasarkan ICF.</p>
  <p>ICF melihat kehidupan seseorang dari kesehatan, fungsi tubuh, aktivitas, partisipasi, faktor lingkungan, dan faktor pribadi.</p>
  <p>Cさん sejak dulu sering pergi ke toko sayur. Bagi Cさん, pergi ke toko dan berinteraksi di sana bukan hanya “membeli barang”, tetapi juga bagian dari <strong>partisipasi sosial</strong>.</p>
  <p>Jika istri hanya membatasi keluar rumah, Cさん menjadi gelisah. Karena itu,訪問介護員 menyarankan agar toko diberi penjelasan dan uang dibayar di muka.</p>
  <p>Artinya, yang diubah adalah lingkungan toko sayur agar Cさん tetap bisa pergi ke sana dengan lebih aman.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena dukungan ini tidak bekerja pada kondisi kesehatan Cさん.</p>
  <p>Pilihan 2 salah karena tujuannya bukan mengubah fungsi tubuh atau kondisi medis.</p>
  <p>Pilihan 3 salah karena tidak ada masalah struktur tubuh dalam kasus ini.</p>
  <p>Pilihan 5 salah karena yang diubah bukan faktor pribadi Cさん, melainkan faktor lingkungan, yaitu toko sayur dan cara pembayaran.</p>
  <p>Kesimpulannya, dukungan ini adalah <strong>mengatur lingkungan agar Cさん tetap bisa berpartisipasi dalam kehidupan sosialnya</strong>.</p>
</section>`.trim(),

  '2024-117': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 介護老人保健施設.</strong></p>
  <p>Soal ini menanyakan fasilitas yang paling sesuai untuk Dさん setelah keluar dari rumah sakit.</p>
  <p>Petunjuk pentingnya ada dua: Dさん akan masuk fasilitas untuk jangka waktu tertentu, dan tujuannya adalah kembali ke rumah dengan bantuan rehabilitasi.</p>
  <p>介護老人保健施設 atau老健 adalah fasilitas yang berfokus pada rehabilitasi, perawatan, dan dukungan agar pengguna bisa kembali hidup di rumah.</p>
  <p>Karena itu, pilihan 4 paling tepat.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1,養護老人ホーム, untuk lansia yang pada dasarnya mandiri secara fisik dan memiliki alasan sosial atau ekonomi. Tidak cocok untuk Dさん yang要介護3.</p>
  <p>Pilihan 2,軽費老人ホーム atau care house, lebih untuk lansia yang relatif mandiri dan membutuhkan dukungan生活 dengan biaya ringan.</p>
  <p>Pilihan 3,介護老人福祉施設 atau特別養護老人ホーム, adalah tempat hidup jangka panjang untuk lansia yang membutuhkan介護. Fokusnya bukan rehabilitasi sementara untuk kembali ke rumah.</p>
  <p>Pilihan 5,介護医療院, lebih berfokus pada perawatan medis jangka panjang bagi orang yang membutuhkan medical care.</p>
  <p>Jadi, jika kata kuncinya <strong>rehabilitasi + tinggal sementara + kembali ke rumah</strong>, jawabannya adalah介護老人保健施設.</p>
</section>`.trim(),

  '2024-118': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 20万円.</strong></p>
  <p>Soal ini menanyakan batas standar bantuan biaya renovasi rumah dalam介護保険, yaitu居宅介護住宅改修費.</p>
  <p>Batas standar pembayaran untuk renovasi rumah adalah <strong>20万円</strong>.</p>
  <p>Jumlah ini sama baik untuk要支援 maupun要介護. Jadi tingkat介護度 tidak mengubah batas dasar tersebut.</p>
  <p>Renovasi rumah yang dimaksud misalnya pemasangan pegangan, penghilangan perbedaan tinggi lantai, perubahan pintu, dan penyesuaian lain agar hidup di rumah lebih aman.</p>
  <p>Karena itu, jawaban yang tepat adalah 20万円.</p>
</section>`.trim(),

  '2024-119': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Saat keluar rumah, periksa lokasi toilet multifungsi terlebih dahulu.</strong></p>
  <p>Soal ini menanyakan isi booklet yang tepat untuk Dさん setelah pulang ke rumah.</p>
  <p>Dさん mengalami cedera sumsum tulang belakang. Pada spinal cord injury, kemungkinan masalah yang muncul antara lain gangguan gerak, gangguan sensasi, dan gangguan kandung kemih serta usus.</p>
  <p>Dさん masih memiliki fungsi sampai segmen torakal 4. Karena fungsi lengan diperkirakan masih dapat digunakan, masalah utama yang perlu diperhatikan dalam kehidupan luar rumah adalah kandung kemih dan usus.</p>
  <p>Karena itu, sebelum keluar rumah, penting memeriksa lokasi toilet multifungsi agar eliminasi bisa dilakukan dengan aman dan tenang.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena mengikat sendok ke tangan lebih diperlukan pada gangguan fungsi tangan, sedangkan Dさん diperkirakan tidak mengalami gangguan gerak ekstremitas atas.</p>
  <p>Pilihan 2 salah karena kursi roda reclining biasanya untuk kondisi berat, kekakuan tubuh, atau pengguna yang sulit mempertahankan posisi. Tidak menjadi pilihan utama Dさん.</p>
  <p>Pilihan 3 salah karena air mattress tidak disebut sebagai kebutuhan utama pada situasi ini.</p>
  <p>Pilihan 4 salah karena button aid juga lebih terkait gangguan fungsi tangan, sementara Dさん masih memiliki fungsi sampai bagian dada.</p>
  <p>Jadi, isi booklet harus sesuai dengan risiko utama spinal cord injury, yaitu <strong>pengelolaan eliminasi saat beraktivitas di luar rumah</strong>.</p>
</section>`.trim(),

  '2024-120': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Cervical spondylotic myelopathy atau頚椎症性脊髄症.</strong></p>
  <p>Soal ini menanyakan disabilitas sekunder yang kemungkinan tinggi terjadi dari kondisi makan Eさん.</p>
  <p>Eさん memiliki cerebral palsy tipe athetosis dengan gerakan tidak sadar. Saat makan, gerakan lehernya kuat dan setelah makan ia sering mengatakan leher sakit dan kebas.</p>
  <p>Gerakan leher yang berulang dan kuat dapat memberi beban besar pada tulang leher.</p>
  <p>Cervical spondylotic myelopathy adalah kondisi ketika sumsum tulang belakang di area leher tertekan. Karena keluhan Eさん berpusat pada leher, pilihan ini paling sesuai.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena osteoartritis panggul berkaitan dengan nyeri dan keterbatasan gerak sendi panggul, bukan langsung dengan gerakan leher.</p>
  <p>Pilihan 2 salah karena disuse syndrome terjadi karena kurang bergerak dalam waktu lama. Eさん masih aktif dan menikmati kegiatan melukis.</p>
  <p>Pilihan 3 salah karena orthostatic hypotension terjadi saat tekanan darah turun ketika berdiri. Tidak ada petunjuk ke arah itu.</p>
  <p>Pilihan 4 salah karena scoliosis berkaitan dengan kelengkungan tulang belakang, biasanya bukan karena keluhan utama berupa nyeri dan kebas pada leher setelah gerakan leher kuat.</p>
  <p>Kesimpulannya, pada cerebral palsy tipe athetosis dengan gerakan leher tidak sadar, waspadai <strong>gangguan tulang leher dan tekanan pada sumsum tulang belakang</strong>.</p>
</section>`.trim(),
};

const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

let updated = 0;
for (const question of data) {
  if (Object.hasOwn(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
console.log(`Updated ${updated} explanations.`);
