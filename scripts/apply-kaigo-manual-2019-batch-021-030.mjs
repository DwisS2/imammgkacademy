import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2019-021', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Keadaan pengguna dapat berubah sewaktu-waktu, sehingga ia dapat menggunakan layanan kunjungan sewaktu-waktu.</strong></p>
  <p>Soal ini menanyakan pemahaman tentang <strong>定期巡回・随時対応型訪問介護看護</strong>, yaitu layanan kunjungan perawatan dan keperawatan yang mendukung kehidupan di rumah selama 24 jam.</p>
  <p>Layanan ini tidak hanya datang pada jadwal tetap. Jika kondisi pengguna berubah atau ada kebutuhan mendadak, layanan juga dapat merespons melalui <strong>随時訪問サービス</strong>, yaitu kunjungan sewaktu-waktu.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Orang yang menerima panggilan dan mengatur respons disebut operator, tetapi bukan berarti ia sama dengan <strong>サービス提供責任者</strong>. Keduanya memiliki peran yang berbeda.</p>
  <p><strong>Pilihan 2 benar.</strong> Ciri utama layanan ini adalah gabungan antara kunjungan terjadwal dan respons sewaktu-waktu. Jadi, ketika kondisi pengguna berubah, layanan dapat digunakan sesuai kebutuhan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Besaran biaya tidak selalu sama, karena ada tipe layanan yang hanya介護, dan ada juga tipe yang menggabungkan介護 dengan看護. Isi layanan memengaruhi perhitungan biaya.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Kebutuhan darurat dalam kehidupan sehari-hari justru termasuk hal yang harus direspons oleh sistem layanan ini. Jadi tidak tepat jika dikatakan tidak menangani kondisi darurat.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Layanan ini ditujukan untuk orang yang sudah mendapat認定 sebagai <strong>要介護</strong>. Orang dengan要支援 tidak termasuk sasaran layanan ini.</p>
  <p><strong>Intinya:</strong> layanan ini adalah dukungan rumah 24 jam dengan kunjungan rutin dan kunjungan mendadak. Kata kunci soal ini adalah <strong>perubahan kondisi pengguna</strong> dan <strong>随時訪問</strong>.</p>
</section>`],
  ['2019-022', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Tempat evakuasi.</strong></p>
  <p>Soal ini menanyakan arti piktogram atau tanda gambar yang digunakan saat bencana. Piktogram dipakai agar informasi penting dapat dipahami dengan cepat oleh banyak orang, termasuk orang yang sulit membaca tulisan.</p>
  <p><strong>Pilihan 2 benar.</strong> Gambar orang yang bergerak menuju tanda lingkaran menunjukkan <strong>避難場所</strong>, yaitu tempat evakuasi atau area aman untuk menyelamatkan diri.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> <strong>避難所</strong> berarti tempat pengungsian, biasanya digambarkan dengan bangunan atau fasilitas untuk tinggal sementara. Itu berbeda dengan tanda tempat evakuasi.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> <strong>土石流</strong> berarti aliran lumpur dan batu akibat bencana tanah atau hujan deras. Tanda ini biasanya menunjukkan bahaya longsoran material, bukan tempat aman.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> <strong>崖崩れ</strong> berarti longsor tebing. Ini adalah tanda jenis bahaya, bukan tanda lokasi evakuasi.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> <strong>津波</strong> berarti tsunami. Tanda tsunami menunjukkan risiko gelombang besar, bukan tempat evakuasi itu sendiri.</p>
  <p><strong>Intinya:</strong> bedakan piktogram untuk <strong>lokasi aman</strong> dan piktogram untuk <strong>jenis bahaya</strong>. Dalam soal ini, gambar tersebut menunjukkan tempat evakuasi.</p>
</section>`],
  ['2019-023', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Tidak membicarakan kondisi pengguna lain yang sedang dirawat di rumah sakit.</strong></p>
  <p>Soal ini menanyakan etika kerja介護福祉職. Dalam pekerjaan介護, menjaga martabat, privasi, dan rahasia pengguna adalah hal yang sangat penting.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Saat mengganti popok di kamar pribadi, pintu tidak boleh dibiarkan terbuka. Ini melanggar privasi dan rasa malu pengguna.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Berbicara lewat telepon sambil melakukan介護 menunjukkan sikap tidak fokus dan tidak menghargai pengguna. Keselamatan juga bisa terganggu.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Setelah pengguna jatuh, staf tidak boleh hanya membiarkan pengguna di tempat tidur karena pengguna berkata tidak apa-apa. Kondisi tubuh harus diamati dan dilaporkan sesuai prosedur.</p>
  <p><strong>Pilihan 4 benar.</strong> Kondisi pengguna lain adalah informasi pribadi. Tidak membicarakannya kepada orang lain berarti menjaga kerahasiaan dan mematuhi etika profesional.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Menggunakan sabuk pinggang agar pengguna tidak berdiri termasuk tindakan pembatasan fisik. Ini tidak boleh dilakukan hanya demi kemudahan atau pencegahan tanpa pertimbangan yang tepat.</p>
  <p><strong>Intinya:</strong> jawaban yang sesuai etika adalah yang menjaga <strong>privasi, rahasia, martabat, dan keselamatan</strong> pengguna.</p>
</section>`],
  ['2019-024', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Melakukan pelatihan keselamatan secara berkala untuk staf.</strong></p>
  <p>Soal ini membahas keselamatan di施設介護. Pencegahan kecelakaan tidak cukup dilakukan setelah terjadi masalah. Fasilitas perlu membangun sistem agar staf memahami risiko dan cara mencegahnya.</p>
  <p><strong>Pilihan 1 benar.</strong> Pelatihan berkala membantu staf mengenali risiko, memahami prosedur, dan memberikan介護 yang lebih aman. Ini adalah bagian penting dari manajemen keselamatan.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Menyerahkan keselamatan hanya kepada petugas administrasi tidak cukup. Keselamatan adalah tanggung jawab seluruh tim, terutama staf yang langsung memberi介護.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Membatasi kegiatan sosial hanya karena khawatir kecelakaan dapat mengurangi kualitas hidup pengguna. Yang penting adalah menyiapkan dukungan agar kegiatan tetap aman.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Memberikan layanan yang seragam kepada semua orang tidak sesuai dengan prinsip介護. Setiap pengguna memiliki kondisi, kemampuan, dan risiko yang berbeda.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Tindakan keselamatan tidak boleh hanya dilakukan setelah kecelakaan terjadi. Pencegahan sebelum kejadian adalah inti dari risk management.</p>
  <p><strong>Intinya:</strong> keselamatan di fasilitas membutuhkan pelatihan, pencegahan, kerja sama tim, dan penyesuaian dengan kondisi masing-masing pengguna.</p>
</section>`],
  ['2019-025', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Saat mengganti popok, prinsip dasarnya adalah menggunakan sarung tangan sekali pakai.</strong></p>
  <p>Soal ini menanyakan pencegahan infeksi di介護老人福祉施設. Dalam介護, cairan tubuh, urine, feses, dan darah harus selalu dianggap berpotensi membawa risiko infeksi.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Fasilitas perlu memiliki sistem pencegahan infeksi, termasuk komite atau mekanisme pengendalian infeksi. Jadi tidak tepat jika dikatakan komite tidak perlu dibentuk.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Tangan tidak dicuci dengan cara direndam terlebih dahulu di air hangat. Pencegahan infeksi dilakukan dengan cuci tangan yang benar menggunakan sabun dan air mengalir atau hand sanitizer sesuai kondisi.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Handuk bersama dapat menjadi sumber penularan. Sebaiknya gunakan handuk pribadi atau tisu sekali pakai.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Jika ada perubahan kondisi kesehatan pengguna, laporan pertama harus mengikuti jalur yang tepat, terutama kepada tenaga kesehatan atau penanggung jawab medis di fasilitas.</p>
  <p><strong>Pilihan 5 benar.</strong> Saat mengganti popok, staf berisiko kontak dengan urine atau feses. Karena itu, menggunakan sarung tangan sekali pakai adalah dasar pencegahan infeksi.</p>
  <p><strong>Intinya:</strong> pencegahan infeksi dimulai dari tindakan dasar seperti cuci tangan, alat pelindung diri, tidak berbagi barang pribadi, dan laporan kondisi kesehatan secara tepat.</p>
</section>`],
  ['2019-026', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menjadi apatis, mudah lelah, dan perasaan emosional menjadi tumpul.</strong></p>
  <p>Soal ini membahas <strong>バーンアウト</strong> atau burnout. Burnout adalah kondisi kelelahan mental dan emosional yang muncul ketika seseorang terus berusaha keras, tetapi hasilnya tidak terasa, atau setelah mencapai tujuan besar lalu kehilangan arah berikutnya.</p>
  <p><strong>Pilihan 3 benar.</strong> Ciri burnout antara lain kehilangan semangat, merasa lelah secara emosional, bersikap apatis, dan respons perasaan menjadi tumpul.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Gejala seperti penglihatan kabur atau kekakuan otot lebih mengarah pada masalah fisik tertentu, bukan ciri utama burnout.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Gejala seperti tremor atau gangguan gerak lebih berkaitan dengan sistem saraf atau penyakit fisik, bukan burnout.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Gejala seperti demam tinggi atau nyeri akut bukan ciri khas burnout.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Gangguan tidur bisa muncul karena stres, tetapi pilihan ini tidak menggambarkan inti burnout sejelas pilihan 3.</p>
  <p><strong>Intinya:</strong> burnout bukan sekadar capek biasa. Tanda pentingnya adalah <strong>kehilangan motivasi, kelelahan emosional, dan sikap apatis</strong>.</p>
</section>`],
  ['2019-027', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Secara tidak sadar, sering terlibat dengan pengguna yang mirip dengan neneknya yang sudah meninggal.</strong></p>
  <p>Soal ini menanyakan <strong>countertransference</strong> atau逆転移. Dalam hubungan bantuan, perasaan pribadi pemberi bantuan dapat terbawa ke hubungan dengan pengguna.</p>
  <p><strong>Pilihan 2 benar.</strong> Ketika介護職 secara tidak sadar memperlakukan atau lebih sering terlibat dengan pengguna karena pengguna itu mirip dengan neneknya yang sudah meninggal, perasaan pribadi masa lalu memengaruhi hubungan profesional. Ini adalah contoh逆転移.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Menempelkan perasaan sendiri kepada orang lain lebih dekat dengan mekanisme <strong>projection</strong>, bukan countertransference.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Mengganti rasa tidak puas dengan tindakan lain lebih dekat dengan bentuk kompensasi atau pengalihan, bukan逆転移.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Meniru atau menyamakan diri dengan orang lain lebih dekat dengan <strong>identification</strong>.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Menunjukkan sikap yang berlawanan dengan perasaan sebenarnya lebih dekat dengan <strong>reaction formation</strong>.</p>
  <p><strong>Intinya:</strong> countertransference terjadi ketika perasaan pribadi介護職 terhadap orang penting di masa lalu memengaruhi cara ia berhubungan dengan pengguna.</p>
</section>`],
  ['2019-028', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memahami atau memperkirakan perasaan pengguna.</strong></p>
  <p>Soal ini membahas <strong>傾聴</strong>, yaitu mendengarkan secara aktif. Dalam介護, mendengar bukan hanya menangkap kata-kata, tetapi juga memahami perasaan dan makna di balik ucapan pengguna.</p>
  <p><strong>Pilihan 1 benar.</strong> Saat mendengarkan pengguna,介護職 perlu memperhatikan ekspresi, nada suara, isi cerita, dan situasi, lalu memahami perasaan yang mungkin dirasakan pengguna.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Menilai cerita berdasarkan nilai atau standar介護職 sendiri dapat membuat pengguna merasa tidak dipahami.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Mengarahkan percakapan sesuai minat介護職 bukan sikap mendengarkan. Fokus harus tetap pada pengguna.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Fakta objektif memang penting, tetapi傾聴 tidak berhenti pada fakta. Perasaan pengguna juga harus diperhatikan.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Keheningan tidak selalu buruk. Kadang diam memberi waktu bagi pengguna untuk berpikir dan menyampaikan perasaannya.</p>
  <p><strong>Intinya:</strong>傾聴 berarti mendengar dengan penuh perhatian sambil memahami <strong>perasaan, kebutuhan, dan makna</strong> di balik ucapan pengguna.</p>
</section>`],
  ['2019-029', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. “Rehabilitasinya tidak berjalan baik, jadi Anda merasa cemas ya.”</strong></p>
  <p>Soal ini menanyakan respons komunikasi yang empatik. Ketika pengguna mengungkapkan kecemasan,介護職 perlu menerima perasaan itu terlebih dahulu, bukan menolak atau menekan perasaannya.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Mengatakan “jangan kalah dengan kecemasan” terdengar seperti menyuruh pengguna menahan perasaannya. Ini tidak menerima kecemasan pengguna.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Memberi kepastian tanpa dasar seperti “pasti akan baik-baik saja” dapat membuat pengguna merasa perasaannya diremehkan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Mengatakan bahwa pengguna tidak perlu cemas berarti menyangkal perasaan yang sedang ia alami.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Kasihan saja tidak cukup. Respons介護職 perlu menunjukkan pemahaman terhadap isi perasaan pengguna.</p>
  <p><strong>Pilihan 5 benar.</strong> Kalimat ini menangkap inti perasaan pengguna, yaitu cemas karena rehabilitasi tidak berjalan sesuai harapan. Ini adalah respons empatik.</p>
  <p><strong>Intinya:</strong> saat pengguna cemas, respons pertama yang tepat adalah <strong>mengakui dan memantulkan perasaannya</strong>, bukan langsung menasihati.</p>
</section>`],
  ['2019-030', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. “Tolong hargai kebanggaan ibu Anda sebagai guru.”</strong></p>
  <p>Soal ini membahas komunikasi dengan orang yang memiliki認知症. Jika pengguna memiliki keyakinan atau pemahaman yang berbeda dari kenyataan, respons yang tepat bukan langsung membantah, tetapi memahami perasaan dan identitas yang penting bagi orang tersebut.</p>
  <p>Dalam kasus ini, pengguna merasa dirinya masih mengajar bahasa Jepang. Bagi beliau, peran sebagai guru mungkin merupakan bagian penting dari harga diri dan riwayat hidupnya.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Mengoreksi dengan mengatakan “ini bukan sekolah” dapat membuat pengguna bingung, malu, atau marah.</p>
  <p><strong>Pilihan 2 benar.</strong> Menghargai kebanggaan sebagai guru berarti menghormati riwayat hidup dan identitas pengguna. Ini sesuai dengan pendekatan介護 untuk認知症.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Meminta keluarga mengubah pemahaman pengguna bukan langkah utama. Fokusnya adalah menerima perasaan dan menjaga ketenangan pengguna.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Mengatakan “tidak bisa dibantu karena認知症 sudah berkembang” adalah sikap yang menyerah dan tidak mendukung.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Mengatakan bahwa staf juga merasa terganggu hanya akan memperburuk perasaan keluarga dan tidak membantu pengguna.</p>
  <p><strong>Intinya:</strong> pada認知症, jangan langsung membantah kenyataan pengguna. Dengarkan makna di balik ucapannya dan hargai <strong>harga diri serta riwayat hidupnya</strong>.</p>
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
console.log(`Updated ${updated} explanations for 2019 batch 021-030.`);
