import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const explanations = {
  '2023-001': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Pemanfaatan alat bantu kesejahteraan dilakukan sambil berdiskusi dengan pengguna layanan.</strong></p>
  <p>QOL adalah singkatan dari <strong>Quality of Life</strong>, yaitu kualitas hidup.</p>
  <p>Maknanya adalah seseorang bisa menjalani hidup yang bermakna, puas, stabil, bahagia, dan terasa “sesuai dirinya”.</p>
  <p>QOL bukan hanya soal kemampuan fisik. Yang penting adalah bagaimana pengguna layanan sendiri menilai kehidupannya.</p>
  <p>Karena itu, saat menggunakan福祉用具 atau alat bantu,介護福祉職 perlu berdiskusi dengan pengguna layanan. Dengan begitu, pilihan alat bantu sesuai kebutuhan dan rasa puas pengguna.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena peningkatan ADL tidak selalu otomatis meningkatkan QOL. Ada orang yang QOL-nya naik karena merasa aman, nyaman, atau dihargai, walaupun ADL tidak banyak berubah.</p>
  <p>Pilihan 2 salah karena penilaian subjektif pengguna layanan harus berpusat pada perasaan pengguna, bukan keinginan介護福祉職.</p>
  <p>Pilihan 3 salah karena kebutuhan keluarga penting didengar, tetapi praktik介護 harus berpusat pada pengguna layanan.</p>
  <p>Pilihan 5 salah karena nilai dan prioritas tiap pengguna berbeda. Menggunakan standar nilai yang sama untuk semua orang berarti mengabaikan individualitas.</p>
  <p>Intinya, untuk meningkatkan QOL,介護福祉職 harus <strong>mendengarkan keinginan pengguna layanan dan menghormati pilihan hidupnya</strong>.</p>
</section>`.trim(),

  '2023-002': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Bersama-sama memeriksa rute transportasi dan kondisi di dalam venue.</strong></p>
  <p>Aさん memiliki retinitis pigmentosa, yaitu penyakit pada retina yang dapat menyebabkan penurunan penglihatan, gangguan penglihatan warna, dan pada kondisi lanjut bisa sampai kehilangan penglihatan.</p>
  <p>Orang dengan gangguan penglihatan biasanya lebih banyak memakai konsentrasi dan tenaga saat berada di tempat yang belum dikenal. Risiko tersandung atau jatuh juga meningkat.</p>
  <p>Aさん ingin ikut lomba paduan suara, tetapi khawatir karena tempatnya baru pertama kali dikunjungi.</p>
  <p>Respons yang tepat adalah membantu mengurangi hambatan itu, misalnya dengan memeriksa rute transportasi, pintu masuk, toilet, ruang tunggu, dan kondisi venue sebelum hari lomba.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena menyuruh Aさん menyerah tidak menghormati harapan dan QOL-nya.</p>
  <p>Pilihan 2 salah karena belum tentu teman satu paduan suara mampu memberi dukungan mobilitas. Hal itu juga bisa menjadi beban bagi teman dan Aさん.</p>
  <p>Pilihan 4 salah karena keputusan ikut lomba harus mengutamakan keinginan Aさん sendiri, bukan diserahkan kepada ibunya.</p>
  <p>Pilihan 5 salah karena日常生活自立支援事業 adalah layanan untuk membantu orang dengan kemampuan menilai yang kurang agar bisa hidup di地域. Ini tidak sesuai dengan masalah ikut lomba paduan suara.</p>
  <p>Jadi, dukungan yang baik adalah <strong>membantu Aさん tetap bisa ikut kegiatan yang ia inginkan dengan persiapan keamanan yang cukup</strong>.</p>
</section>`.trim(),

  '2023-003': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Bekerja langsung pada penyebab masalah dan mencoba menyelesaikannya.</strong></p>
  <p>Stress coping adalah cara seseorang menghadapi sumber stres atau stressor.</p>
  <p>Dalam teori Lazarus, coping dapat dibagi menjadi beberapa jenis, antara lain problem-focused coping, emotion-focused coping, dan stress-release coping.</p>
  <p><strong>Problem-focused coping</strong> berarti menghadapi penyebab stres secara langsung dan berusaha mengubah atau menyelesaikan masalahnya.</p>
  <p>Karena itu, tindakan “bekerja pada penyebab masalah dan mencoba menyelesaikannya” adalah contoh problem-focused coping.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena melakukan hobi untuk mengalihkan suasana hati adalah cara melepas stres setelah stres muncul, bukan menyelesaikan sumber masalah.</p>
  <p>Pilihan 3 salah karena olahraga untuk mengeluarkan stres termasuk stress-release coping.</p>
  <p>Pilihan 4 salah karena mendengar musik untuk relaksasi juga termasuk mengurangi stres setelah muncul.</p>
  <p>Pilihan 5 salah karena mengubah makna menjadi “ini pengalaman baik” adalah emotion-focused coping. Masalahnya tidak diubah, tetapi cara memandangnya yang diubah.</p>
  <p>Ringkasnya, problem-focused coping adalah <strong>mengatasi sumber masalahnya langsung</strong>.</p>
</section>`.trim(),

  '2023-004': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Secara aktif memperkenalkan diri terlebih dahulu.</strong></p>
  <p>Soal ini menanyakan respons yang tepat untuk membangun hubungan percaya dengan Bさん pada pertemuan pertama.</p>
  <p>Hubungan percaya antara pemberi bantuan dan penerima bantuan disebut <strong>rapport</strong>.</p>
  <p>Pada tahap awal, pengguna layanan biasanya merasa tegang dan waspada, apalagi saat baru masuk fasilitas.</p>
  <p>Dengan memperkenalkan diri terlebih dahulu,介護福祉職 membantu mengurangi rasa waspada, membuat suasana lebih aman, dan membuka percakapan.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena hanya menunggu tanpa berinisiatif dapat membuat komunikasi tidak mulai dan kepercayaan sulit terbentuk.</p>
  <p>Pilihan 2 kurang tepat karena duduk tepat berhadapan bisa membuat pengguna merasa diawasi dan makin tegang, terutama pada pertemuan pertama.</p>
  <p>Pilihan 4 salah karena memegang tangan sepanjang percakapan terlalu dekat untuk hubungan yang belum terbentuk dan bisa membuat tidak nyaman.</p>
  <p>Pilihan 5 salah karena berbicara seperti cucu terlalu akrab dan kurang profesional.</p>
  <p>Kesimpulannya, pada pertemuan pertama,介護福祉職 perlu <strong>sopan, terbuka, memperkenalkan diri, dan membuat pengguna merasa aman</strong>.</p>
</section>`.trim(),

  '2023-005': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menyediakan tempat parkir untuk tamu.</strong></p>
  <p>PDCA cycle adalah cara memperbaiki kualitas kerja secara berkelanjutan.</p>
  <p>PDCA terdiri dari <strong>Plan</strong> atau rencana, <strong>Do</strong> atau pelaksanaan, <strong>Check</strong> atau pemeriksaan, dan <strong>Action</strong> atau perbaikan.</p>
  <p>Dalam kasus ini, masalah yang muncul adalah keluhan warga sekitar karena parkir ilegal mengganggu.</p>
  <p>Action berarti membuat perbaikan nyata berdasarkan hasil evaluasi. Menyediakan tempat parkir untuk tamu adalah tindakan perbaikan langsung terhadap masalah parkir.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena meneliti dampak suara kepada lingkungan adalah Check, bukan Action. Selain itu, keluhannya bukan tentang suara.</p>
  <p>Pilihan 2 salah karena mendengar cerita warga yang mengeluh adalah kegiatan確認 atau Check.</p>
  <p>Pilihan 3 salah karena meminta kesan dari pengguna layanan juga termasuk Check.</p>
  <p>Pilihan 5 salah karena meneliti volume lalu lintas sekitar juga termasuk Check.</p>
  <p>Jadi, dalam PDCA, Action adalah <strong>langkah perbaikan konkret setelah masalah diketahui</strong>.</p>
</section>`.trim(),

  '2023-006': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Staf senior ikut mendampingi bantuan transfer dan memberi bimbingan.</strong></p>
  <p>OJT adalah singkatan dari <strong>On the Job Training</strong>.</p>
  <p>Artinya, pelatihan dilakukan langsung di tempat kerja sambil melakukan pekerjaan nyata.</p>
  <p>Dalam OJT, atasan atau senior mengajarkan pengetahuan dan keterampilan kepada junior melalui praktik langsung.</p>
  <p>Karena D介護福祉職 ingin meningkatkan teknik bantuan transfer, senior yang ikut dalam praktik transfer dan memberi arahan adalah contoh OJT yang tepat.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena membeli dan membaca buku dilakukan di luar praktik kerja langsung, sehingga termasuk Off-JT atau belajar di luar pekerjaan.</p>
  <p>Pilihan 2 salah karena pelatihan eksternal juga dilakukan di luar tempat kerja, sehingga termasuk Off-JT.</p>
  <p>Pilihan 4 salah karena berkonsultasi dengan ahli di luar tempat kerja bukan OJT.</p>
  <p>Pilihan 5 salah karena menghindari bantuan transfer yang sulit bukan pelatihan dan tidak meningkatkan kemampuan.</p>
  <p>Intinya, OJT berarti <strong>belajar langsung di tempat kerja melalui praktik nyata dengan bimbingan senior</strong>.</p>
</section>`.trim(),

  '2023-007': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 社会福祉協議会.</strong></p>
  <p>Soal ini menanyakan organisasi berdasarkan社会福祉法 yang bertujuan memajukan kesejahteraan komunitas di prefektur dan kota/desa.</p>
  <p>社会福祉協議会 adalah organisasi berbadan hukum sosial welfare yang didirikan di tingkat prefektur dan kota/desa untuk mendorong地域福祉.</p>
  <p>Organisasi ini bekerja bersama warga, relawan, lembaga sosial, dan pemerintah daerah untuk menyelesaikan masalah kesejahteraan di wilayah.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena NPO adalah organisasi nirlaba yang melakukan berbagai kegiatan sosial, tetapi bukan organisasi khusus berdasarkan社会福祉法 untuk memajukan地域福祉 di pemerintah daerah.</p>
  <p>Pilihan 2 salah karena隣保館 adalah pusat komunitas untuk konsultasi kehidupan, peningkatan kesejahteraan, dan edukasi HAM, bukan organisasi yang dimaksud dalam soal.</p>
  <p>Pilihan 3 salah karena地域包括支援センター berdasarkan介護保険法 dan berfokus pada dukungan komprehensif untuk lansia di wilayah.</p>
  <p>Pilihan 4 salah karena基幹相談支援センター adalah pusat konsultasi umum untuk penyandang disabilitas dan keluarganya.</p>
  <p>Jadi, kata kuncinya adalah <strong>社会福祉法 + 都道府県/市町村 + 地域福祉の推進</strong>, jawabannya社会福祉協議会.</p>
</section>`.trim(),

  '2023-008': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 地域共生社会.</strong></p>
  <p>Soal ini menanyakan istilah untuk masyarakat inklusif tempat orang saling terhubung, punya peran, punya makna hidup, dan saling membantu.</p>
  <p>地域共生社会 berarti masyarakat tempat warga, komunitas, lembaga, dan berbagai sumber daya terhubung melampaui batas usia, bidang, dan sistem.</p>
  <p>Tujuannya adalah membangun kehidupan dan komunitas bersama, sehingga setiap orang dapat hidup dengan peran dan makna.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena national minimum berarti jaminan tingkat kehidupan minimum bagi warga negara.</p>
  <p>Pilihan 2 salah karena barrier-free society berfokus pada penghilangan hambatan fisik, sosial, atau sistem yang menghalangi kehidupan.</p>
  <p>Pilihan 3 salah karena socialization of care berarti介護 yang dulu ditanggung keluarga dipahami sebagai tanggung jawab masyarakat dan didukung oleh pajak serta asuransi.</p>
  <p>Pilihan 4 salah karena生涯現役社会 berarti masyarakat tempat lansia yang masih ingin bekerja dapat tetap aktif memakai pengalaman mereka.</p>
  <p>Jadi, istilah yang cocok untuk <strong>semua orang terhubung, punya peran, dan saling mendukung di wilayah</strong> adalah地域共生社会.</p>
</section>`.trim(),

  '2023-009': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Sistem jaminan sosial terdiri dari asuransi sosial, bantuan publik, kesehatan masyarakat dan medis, serta kesejahteraan sosial.</strong></p>
  <p>Soal ini menanyakan isi rekomendasi tahun 1950 dari Social Security System Council tentang sistem jaminan sosial.</p>
  <p>Di Jepang, istilah社会保障 menjadi umum setelah muncul dalam Pasal 25 Konstitusi Jepang yang diumumkan tahun 1946.</p>
  <p>Definisi yang lebih konkret diberikan dalam rekomendasi tahun 1950 tentang sistem jaminan sosial.</p>
  <p>Rekomendasi ini menyatakan bahwa社会保障 terutama bertujuan menjamin生活 minimum dan terdiri dari empat bidang: <strong>社会保険, 公的扶助, 社会福祉, dan 公衆衛生</strong>.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena生活困窮者自立支援法 mulai berlaku tahun 2015, jauh setelah rekomendasi tahun 1950.</p>
  <p>Pilihan 3 salah karena介護保険法 disahkan tahun 1997 dan mulai berlaku tahun 2000.</p>
  <p>Pilihan 4 salah karena strategi zero waiting children untuk daycare diputuskan tahun 2001.</p>
  <p>Pilihan 5 salah karena pemanfaatan ICT dan big data di介護 adalah isu modern, bukan isi rekomendasi dasar tahun 1950.</p>
  <p>Jadi, untuk rekomendasi 1950, ingat empat pilar: <strong>asuransi sosial, bantuan publik, kesejahteraan sosial, dan kesehatan masyarakat</strong>.</p>
</section>`.trim(),

  '2023-010': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Penanggung asuransi介護保険.</strong></p>
  <p>Soal ini menanyakan tempat mengajukan perubahan kategori要介護.</p>
  <p>介護老人福祉施設 atau特別養護老人ホーム pada prinsipnya ditujukan untuk orang要介護3 ke atas yang membutuhkan介護 terus-menerus dan sulit dirawat di rumah.</p>
  <p>Walaupun masa berlaku認定 masih tersisa, jika kondisi fisik atau mental berubah, keluarga dapat mengajukan perubahan区分.</p>
  <p>Pengajuan dilakukan kepada保険者 dalam介護保険. Dalam介護保険,保険者 adalah市町村 dan 23 distrik khusus Tokyo.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena後期高齢者医療広域連合 mengelola sistem medis lansia tahap akhir, bukan pengajuan perubahan要介護.</p>
  <p>Pilihan 3 salah karena介護保険審査会 menangani keberatan atau banding terhadap keputusan行政, bukan tempat awal mengajukan perubahan区分.</p>
  <p>Pilihan 4 salah karena国民健康保険団体連合会 berhubungan dengan administrasi dan klaim asuransi kesehatan/介護, bukan penerima permohonan perubahan認定.</p>
  <p>Pilihan 5 salah karena運営適正化委員会 menangani keluhan layanan welfare secara netral di tingkat prefektur, bukan pengajuan介護認定.</p>
  <p>Jadi, untuk perubahan要介護認定, ajukan ke <strong>市町村 sebagai保険者介護保険</strong>.</p>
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
