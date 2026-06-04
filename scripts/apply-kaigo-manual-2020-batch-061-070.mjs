import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2020-061': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mewujudkan kehidupan yang lebih baik sesuai harapan pengguna.</strong></p>
  <p>Soal ini menanyakan tujuan dari <strong>介護過程</strong>, yaitu proses perawatan.</p>
  <p>Tujuan介護過程 adalah memahami kesulitan dalam kehidupan pengguna, menyusun bantuan, melaksanakan, mengevaluasi, dan mendukung agar pengguna dapat menjalani kehidupan yang lebih baik sesuai keinginannya.</p>
  <p><strong>Opsi 1 salah.</strong> Mengubah nilai hidup pengguna bertentangan dengan prinsip user-centered care.</p>
  <p><strong>Opsi 2 salah.</strong> Perawatan medis atau療養上の世話 adalah wilayah keperawatan dan medis, bukan tujuan utama介護過程.</p>
  <p><strong>Opsi 3 salah.</strong> Mengurangi beban ekonomi bukan tujuan utama介護過程.</p>
  <p><strong>Opsi 4 benar.</strong>介護過程 bertujuan mewujudkan kehidupan yang diinginkan pengguna dengan cara yang lebih baik dan realistis.</p>
  <p><strong>Opsi 5 salah.</strong> Memperbaiki kebiasaan hidup bisa menjadi bagian bantuan, tetapi bukan tujuan utama介護過程.</p>
  <p><strong>Intinya:</strong>介護過程 selalu berpusat pada pengguna dan kehidupan yang ingin ia capai.</p>
</section>`,

  '2020-062': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menetapkan tujuan berdasarkan kebutuhan yang telah diambil dari asesmen.</strong></p>
  <p>Soal ini membahas pembuatan <strong>介護計画</strong>, yaitu care plan.</p>
  <p>Care plan dibuat setelah memahami kebutuhan pengguna dan keluarga. Tujuan harus disusun berdasarkan kebutuhan tersebut agar bantuan benar-benar sesuai.</p>
  <p><strong>Opsi 1 benar.</strong> Tujuan ditetapkan berdasarkan kebutuhan yang ditemukan dari asesmen.</p>
  <p><strong>Opsi 2 salah.</strong> Walaupun isi rencana jelas, metode bantuan tetap harus ditulis. Tanpa metode, pelaksanaannya bisa berbeda-beda.</p>
  <p><strong>Opsi 3 salah.</strong> Penulisan "membuat pengguna melakukan..." bernada memaksa. Rencana sebaiknya menulis dukungan yang dilakukan, misalnya "membantu..." atau "mendukung...".</p>
  <p><strong>Opsi 4 salah.</strong> Care plan juga diberikan kepada pengguna dan keluarga, jadi hindari istilah teknis yang sulit.</p>
  <p><strong>Opsi 5 salah.</strong> Waktu evaluasi atau peninjauan ulang harus ditentukan agar tujuan dapat dinilai dan rencana diperbaiki.</p>
  <p><strong>Intinya:</strong> care plan harus jelas, mudah dipahami, berdasarkan kebutuhan, dan punya waktu evaluasi.</p>
</section>`,

  '2020-063': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Situasi pelaksanaan dicatat secara objektif.</strong></p>
  <p>Soal ini membahas pelaksanaan care plan.</p>
  <p>Ketika rencana dilaksanakan, hasil dan kondisi pengguna harus dicatat secara objektif agar tim dapat berbagi informasi dan mengevaluasi bantuan.</p>
  <p><strong>Opsi 1 salah.</strong> Bantuan tidak boleh dilaksanakan berdasarkan nilai pribadi介護福祉職. Rencana harus berpusat pada pengguna dan dipahami bersama oleh tim.</p>
  <p><strong>Opsi 2 benar.</strong> Kondisi dan hasil pelaksanaan harus dicatat dengan fakta objektif.</p>
  <p><strong>Opsi 3 salah.</strong> Isi rencana harus disampaikan kepada keluarga sebelumnya, bukan tepat sebelum pelaksanaan.</p>
  <p><strong>Opsi 4 salah.</strong> Laporan kepada profesi lain harus dilakukan sesuai kebutuhan selama proses berjalan, bukan menunggu tujuan tercapai.</p>
  <p><strong>Opsi 5 salah.</strong> Kepuasan pengguna penting karena介護 berpusat pada pengguna, bukan hanya mengejar target formal.</p>
  <p><strong>Intinya:</strong> pelaksanaan care plan harus konsisten, objektif, dan terus dibagikan kepada tim.</p>
</section>`,

  '2020-064': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Melakukan asesmen ulang kondisi sekarang dan mengambil masalah kehidupan.</strong></p>
  <p>Cさん awalnya masuk施設 untuk kembali ke rumah. Namun sekarang kondisinya berubah: lebih sering berbaring di kamar, tidak ikut latihan berjalan dan rekreasi, serta mulai mengalami inkontinensia urine.</p>
  <p>Karena kondisi sudah berubah dari awal masuk, langkah yang tepat adalah melakukan <strong>re-assessment</strong>.</p>
  <p><strong>Opsi 1 salah.</strong> Mengumpulkan informasi dari putri sulung sulit karena hubungan sedang terputus.</p>
  <p><strong>Opsi 2 benar.</strong> Kondisi sekarang perlu dinilai ulang untuk menemukan masalah kehidupan yang baru.</p>
  <p><strong>Opsi 3 salah.</strong> Sebelum membuat rencana setelah pulang, kondisi saat ini harus dinilai ulang dulu.</p>
  <p><strong>Opsi 4 salah.</strong> Inkontinensia memang perlu対応, tetapi kemungkinan berkaitan dengan kondisi mental dan penurunan aktivitas. Penyebabnya harus dipahami dulu.</p>
  <p><strong>Opsi 5 salah.</strong> Ini adalah care plan介護, sehingga evaluasi akhir bukan tugas理学療法士, melainkan介護福祉職 bersama tim.</p>
  <p><strong>Intinya:</strong> jika kondisi pengguna berubah, jangan langsung membuat rencana baru dari asumsi lama. Lakukan asesmen ulang terlebih dahulu.</p>
</section>`,

  '2020-065': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Keluar dari kamar dan ikut rekreasi.</strong></p>
  <p>Soal ini menanyakan tujuan jangka pendek yang tepat untuk Cさん.</p>
  <p>Cさん takut menjadi pengguna kursi roda dan mulai menarik diri dari latihan serta rekreasi. Ia lebih sering berbaring di kamar.</p>
  <p>Tujuan jangka pendek harus realistis dan membantu mencegah penurunan fungsi, misalnya mulai keluar kamar dan mengikuti rekreasi.</p>
  <p><strong>Opsi 1 salah.</strong> Cさん justru takut menjadi pengguna kursi roda, sehingga memahami cara memakai kursi roda bukan tujuan yang sesuai saat ini.</p>
  <p><strong>Opsi 2 salah.</strong> Menjadikan istirahat di tempat tidur sebagai tujuan dapat memperparah penurunan fungsi tubuh.</p>
  <p><strong>Opsi 3 salah.</strong> Tidak ada informasi bahwa Cさん ingin tinggal bersama putri kedua, dan ini juga bukan tujuan jangka pendek yang realistis.</p>
  <p><strong>Opsi 4 salah.</strong> "Lebih semangat dari sebelumnya dalam latihan berjalan" terlalu berat saat ia sedang menarik diri. Tujuan perlu dimulai dari langkah kecil.</p>
  <p><strong>Opsi 5 benar.</strong> Keluar kamar dan ikut rekreasi adalah tujuan jangka pendek yang realistis untuk mengurangi isolasi dan mencegah penurunan fungsi.</p>
  <p><strong>Intinya:</strong> tujuan jangka pendek harus kecil, realistis, dan mengarah pada pemulihan aktivitas secara bertahap.</p>
</section>`,

  '2020-066': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Karena ia sedang memikirkan baseball SMA.</strong></p>
  <p>Dさん dulu adalah guru olahraga SMA dan pelatih klub baseball. Saat melihat baseball SMA di TV, ia tampak murung dan berkata bahwa gagal membawa murid ke turnamen nasional adalah tanggung jawabnya.</p>
  <p>Ketika diminta memimpin senam, ia menolak sambil berkata "saya harus pergi sekarang." Ini paling mungkin berkaitan dengan ingatan dan emosi tentang baseball SMA.</p>
  <p><strong>Opsi 1 salah.</strong> Kemungkinan karena diminta介護福祉職 rendah. Penolakan lebih berkaitan dengan isi pikiran Dさん saat itu.</p>
  <p><strong>Opsi 2 salah.</strong> Soal tidak menyebutkan bahwa ia ingin pulang untuk bertemu istri.</p>
  <p><strong>Opsi 3 benar.</strong> Latar belakang sebagai pelatih baseball dan ucapan setelah melihat baseball SMA menunjukkan ia sedang memikirkan hal itu.</p>
  <p><strong>Opsi 4 salah.</strong> Soal menyatakan tidak ada masalah pada gerakan bangun dan duduk.</p>
  <p><strong>Opsi 5 salah.</strong> Yang memicu reaksinya adalah baseball SMA, bukan keinginan mengajar pelajaran olahraga.</p>
  <p><strong>Intinya:</strong> pada demensia, perilaku saat ini sering dipengaruhi oleh pengalaman masa lalu yang kuat secara emosional.</p>
</section>`,

  '2020-067': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memulihkan kepercayaan diri untuk memimpin senam.</strong></p>
  <p>Dさん kehilangan motivasi setelah peserta lain mengatakan urutan senamnya salah. Namun saat waktu senam tiba, ia masih melihat dari jauh.</p>
  <p>Ini menunjukkan bahwa ia masih tertarik pada senam, tetapi kepercayaan dirinya sebagai pemimpin terluka.</p>
  <p><strong>Opsi 1 salah.</strong> Ia masih melihat kegiatan senam dari jauh, jadi minatnya belum hilang sepenuhnya.</p>
  <p><strong>Opsi 2 salah.</strong> Mengubah isi senam dapat memengaruhi peserta lain dan tidak langsung menyelesaikan masalah utama.</p>
  <p><strong>Opsi 3 benar.</strong> Masalah utama adalah hilangnya rasa percaya diri karena dikoreksi. Maka prioritasnya adalah memulihkan kepercayaan diri.</p>
  <p><strong>Opsi 4 salah.</strong> Menyuruh belajar ulang urutan yang benar dapat melukai harga diri Dさん, apalagi ia dulu guru olahraga.</p>
  <p><strong>Opsi 5 salah.</strong> Meminta ia meminta maaf kepada peserta yang mengoreksi bukan prioritas dan dapat semakin merendahkan harga dirinya.</p>
  <p><strong>Intinya:</strong> mempertahankan peran pengguna berarti juga menjaga harga diri dan rasa percaya dirinya.</p>
</section>`,

  '2020-068': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Ingin tetap terlibat dalam pertanian.</strong></p>
  <p>Eさん sebelumnya bekerja di pertanian bersama suami dan anak laki-lakinya. Setelah stroke, ia berada di施設 dan menjalani rehabilitasi.</p>
  <p>Ia mengatakan panen sayur musim panas menyenangkan, dan orang sekitar senang ketika diberi sayur segar. Setelah itu ia menunduk saat mengatakan suaminya menyuruh fokus pada pekerjaan rumah.</p>
  <p>Dari ucapan dan sikapnya, tampak bahwa ia masih memiliki keinginan kuat untuk terlibat dalam pertanian.</p>
  <p><strong>Opsi 1 benar.</strong> Ucapan tentang panen dan ekspresi saat membicarakan pekerjaan rumah menunjukkan keinginannya kembali berhubungan dengan pertanian.</p>
  <p><strong>Opsi 2 salah.</strong> Sikap menunduk menunjukkan bahwa fokus pada pekerjaan rumah bukan keinginan utamanya.</p>
  <p><strong>Opsi 3 salah.</strong> Soal tidak menyebutkan keinginan membina penerus.</p>
  <p><strong>Opsi 4 salah.</strong> Tidak ada informasi bahwa ia ingin bersantai di rumah.</p>
  <p><strong>Opsi 5 salah.</strong> Ia mengatakan tidak pandai memasak, tetapi tidak berarti ia ingin membangun kepercayaan diri dalam memasak.</p>
  <p><strong>Intinya:</strong> untuk memahami keinginan pengguna, lihat bukan hanya kata-kata, tetapi juga ekspresi dan konteks hidupnya.</p>
</section>`,

  '2020-069': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 社会的参照, yaitu social referencing.</strong></p>
  <p>Aちゃん yang berusia 1 tahun 3 bulan melihat wajah ayahnya dan wajah teman ayahnya secara bergantian saat bertemu orang baru.</p>
  <p>Ia tampak mencari petunjuk dari ekspresi ayahnya untuk menilai apakah situasi itu aman. Setelah melihat ayahnya berbicara dengan ramah, ketegangannya berkurang.</p>
  <p><strong>Opsi 1 salah.</strong> Senyum usia 3 bulan muncul pada bayi sekitar 3-4 bulan, bukan pada usia 1 tahun 3 bulan seperti kasus ini.</p>
  <p><strong>Opsi 2 benar.</strong> 社会的参照 adalah ketika anak melihat ekspresi orang dewasa untuk menyesuaikan perilakunya dalam situasi baru atau tidak pasti.</p>
  <p><strong>Opsi 3 salah.</strong> Cooing adalah suara seperti "aa" atau "uu" yang dikeluarkan bayi saat nyaman.</p>
  <p><strong>Opsi 4 salah.</strong> Egocentrism adalah kecenderungan anak kecil melihat sesuatu dari sudut pandangnya sendiri.</p>
  <p><strong>Opsi 5 salah.</strong> Hubungan dua pihak berarti hubungan antara bayi dan ibu, atau bayi dan mainan. Kasus ini melibatkan situasi sosial dan ekspresi ayah.</p>
  <p><strong>Intinya:</strong> social referencing adalah anak memakai ekspresi orang dewasa sebagai petunjuk untuk memahami situasi.</p>
</section>`,

  '2020-070': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Dalam 高齢者虐待防止法, lansia adalah orang berusia 65 tahun ke atas.</strong></p>
  <p>Soal ini menanyakan batas usia lansia menurut beberapa undang-undang Jepang.</p>
  <p>Setiap undang-undang dapat memakai batas usia yang berbeda, jadi angka harus dibaca sesuai konteks hukumnya.</p>
  <p><strong>Opsi 1 salah.</strong> Dalam hukum stabilisasi kerja lansia, 高年齢者 adalah 55 tahun ke atas, bukan 75 tahun ke atas.</p>
  <p><strong>Opsi 2 benar.</strong> Dalam 高齢者虐待防止法, 高齢者 didefinisikan sebagai orang berusia 65 tahun ke atas.</p>
  <p><strong>Opsi 3 salah.</strong> Dalam hukum jaminan medis lansia, 後期高齢者 adalah 75 tahun ke atas, bukan 65 tahun ke atas.</p>
  <p><strong>Opsi 4 salah.</strong> Dalam Road Traffic Act, pelatihan lansia saat pembaruan SIM mulai dari usia 70 tahun, bukan 60 tahun.</p>
  <p><strong>Opsi 5 salah.</strong> Dalam 老人福祉法, lansia adalah 65 tahun ke atas, bukan 55 tahun ke atas.</p>
  <p><strong>Intinya:</strong> untuk soal hukum, hafalkan batas usia sesuai nama undang-undangnya, karena tiap aturan bisa berbeda.</p>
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
console.log(`Updated ${updated} explanations for 2020 batch 061-070.`);
