import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const explanations = {
  '2023-061': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Penjelasan kepada pengguna dilakukan setiap kali suction.</strong></p>
  <p>Suction dahak adalah tindakan medis, yaitu memasukkan selang suction melalui mulut atau hidung untuk mengeluarkan dahak.</p>
  <p>Karena tindakan ini dapat menimbulkan rasa tidak nyaman, takut, atau sakit, pengguna harus diberi penjelasan dan diminta persetujuan setiap kali tindakan dilakukan.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena instruksi dokter, instruksi perawat, dan hal yang harus diperhatikan perlu dikonfirmasi setiap sebelum suction, bukan hanya sekali di awal.</p>
  <p>Pilihan 3 salah karena posisi tengkurap bukan posisi umum untuk suction. Posisi disesuaikan dengan kondisi dan kenyamanan pengguna.</p>
  <p>Pilihan 4 salah karena suction dapat menimbulkan muntah atau rasa tidak nyaman, sehingga privasi harus dijaga dengan tirai atau partisi.</p>
  <p>Pilihan 5 salah karena yang wajib melakukan hand hygiene ketat sebelum suction adalah care worker yang melakukan tindakan.</p>
  <p>Intinya, sebelum suction selalu pastikan <strong>instruksi, penjelasan, persetujuan, posisi nyaman, privasi, dan pencegahan infeksi</strong>.</p>
</section>`.trim(),

  '2023-062': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Walaupun tidak makan lewat mulut, oral care tetap diperlukan.</strong></p>
  <p>Nutrisi lewat gastrostomy atau PEG adalah tindakan medis. Care worker yang terlibat perlu memahami perhatian dalam kehidupan sehari-hari.</p>
  <p>Orang yang tidak makan lewat mulut cenderung mengalami penurunan produksi air liur. Jika air liur berkurang, bakteri lebih mudah berkembang di mulut dan risiko infeksi meningkat.</p>
  <p>Karena itu, oral care tetap diperlukan walaupun nutrisi masuk melalui gastrostomy.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena orang dengan gastrostomy tetap dapat menjalani aktivitas harian dan bergerak sesuai kondisi.</p>
  <p>Pilihan 2 salah karena setelah pemberian nutrisi, tubuh bagian atas perlu ditinggikan sekitar 30 menit sampai 1 jam untuk mencegah refluks. Namun saat tidur, jika tidak ada mual atau masalah lain, tidak selalu harus tidur dengan tubuh atas ditinggikan.</p>
  <p>Pilihan 3 salah karena orang dengan tube feeding justru cenderung mudah konstipasi, misalnya karena kurang cairan, kurang serat, kurang gerak, atau penurunan gerak usus.</p>
  <p>Pilihan 5 salah karena orang dengan gastrostomy tetap bisa mandi, termasuk shower atau berendam, asalkan area sekitar stoma dibersihkan dan dijaga dari masalah kulit.</p>
  <p>Jadi, PEG tidak berarti semua aktivitas berhenti. Yang penting adalah menjaga kebersihan mulut dan area gastrostomy.</p>
</section>`.trim(),

  '2023-063': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memiringkan wajah untuk mencegah aspirasi.</strong></p>
  <p>Soal ini menanyakan tindakan yang paling diprioritaskan saat terjadi muntah selama nutrisi enteral.</p>
  <p>Fさん muntah, masih sadar, tetapi terlihat kesulitan. Care worker sudah menghentikan nutrisi enteral dan memanggil perawat.</p>
  <p>Sambil menunggu perawat, prioritas utama adalah mencegah muntahan masuk ke saluran napas. Karena itu, wajah harus dimiringkan ke samping.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena ventilasi ruangan bukan prioritas pertama. Yang paling penting adalah keselamatan dan nyawa pengguna.</p>
  <p>Pilihan 2 salah karena membersihkan muntahan di tempat tidur memang diperlukan, tetapi bukan yang paling prioritas saat risiko aspirasi masih ada.</p>
  <p>Pilihan 3 salah karena pemberian oksigen dilakukan pada kondisi tertentu, misalnya saturasi oksigen turun. Soal tidak menyebutkan hal itu. Masalah utama adalah mencegah jalan napas tersumbat muntahan.</p>
  <p>Pilihan 4 salah karena pijat jantung dilakukan jika orang tidak bernapas normal atau mengalami henti jantung. Fさん masih sadar.</p>
  <p>Setelah posisi aman, lanjutkan observasi kondisi umum dan cari kemungkinan penyebab muntah, seperti kecepatan pemberian, posisi tubuh, atau kondisi fisik.</p>
</section>`.trim(),

  '2023-064': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Saat memasak rebusan, memastikan potongan yang disukai pengguna.</strong></p>
  <p>User-centered care berarti dukungan dilakukan berdasarkan hak, pilihan, dan keputusan pengguna, bukan berdasarkan kenyamanan care worker.</p>
  <p>Walaupun pengguna tidak dapat melakukan semua proses memasak sendiri, care worker tetap perlu menanyakan keinginan pengguna, seperti ukuran potongan bahan, rasa, dan cara penyajian.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena toileting adalah situasi yang sangat membutuhkan privasi. Membiarkan jendela terbuka hanya karena care worker menilai perlu ventilasi dapat melukai rasa malu pengguna.</p>
  <p>Pilihan 2 salah karena tidak tepat langsung mengambil alih semua masak hanya karena pengguna memiliki demensia. Keterampilan memasak termasuk procedural memory dan bisa bertahan cukup lama.</p>
  <p>Pilihan 4 salah karena keputusan membeli atau tidak membeli kue untuk orang dengan diabetes tidak boleh diputuskan sepihak oleh home helper. Jika rencana care memang membatasi, perlu dijelaskan alasannya dengan baik.</p>
  <p>Pilihan 5 salah karena barang rumah tangga harus diletakkan di tempat yang diinginkan dan mudah digunakan pengguna, bukan di tempat yang nyaman bagi helper.</p>
  <p>User-centered care bukan berarti menuruti semua permintaan, tetapi <strong>memberi informasi, mendengar pilihan pengguna, dan bekerja sesuai rencana tim</strong>.</p>
</section>`.trim(),

  '2023-065': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memegang peran inti di antara profesi care.</strong></p>
  <p>"Gambaran care worker bersertifikat yang dibutuhkan" merangkum peran yang diharapkan dari介護福祉士 dalam 10 poin.</p>
  <p>Dokumen ini awalnya disusun pada 2007 dan ditinjau kembali pada 2017 sesuai perubahan sosial dan sistem.</p>
  <p>Salah satu poinnya adalah care worker bersertifikat diharapkan memegang peran inti di antara pekerja care.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena介護福祉士 harus dapat merespons kebutuhan wilayah dan masyarakat, bukan mengabaikannya.</p>
  <p>Pilihan 2 salah karena bukan berarti dukungan psikologis dan sosial lebih penting daripada dukungan fisik. Yang benar adalah mampu memberikan dukungan fisik, psikologis, dan sosial.</p>
  <p>Pilihan 3 salah karena yang didukung adalah kehidupan yang diinginkan本人 atau pengguna, bukan semata-mata yang diinginkan keluarga.</p>
  <p>Pilihan 4 salah karena sebagai profesi,介護福祉士 harus mengembangkan proses care secara mandiri atau otonom, bukan heteronom hanya menunggu perintah.</p>
  <p>Peran lain yang diharapkan antara lain menjaga martabat dan kemandirian, menangani kebutuhan yang kompleks, mendukung QOL, bekerja dalam tim multidisiplin, dan melakukan komunikasi serta pencatatan yang tepat.</p>
</section>`.trim(),

  '2023-066': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Berusaha meningkatkan pengetahuan dan keterampilan tentang care.</strong></p>
  <p>Undang-undang pekerja sosial dan介護福祉士 mengatur kewajiban yang harus dijalankan介護福祉士 untuk menjaga martabat pengguna dan mendukung kemandirian.</p>
  <p>Salah satu tanggung jawab yang diatur adalah kewajiban meningkatkan kualitas diri, yaitu terus meningkatkan pengetahuan dan keterampilan tentang care.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena regional life support project adalah program dukungan kehidupan komunitas untuk penyandang disabilitas yang dilakukan oleh municipality atau prefektur berdasarkan sistem dukungan disabilitas.</p>
  <p>Pilihan 3 salah karena latihan untuk memulihkan kemampuan gerak dasar adalah peran fisioterapis, sedangkan terapi okupasi berfokus pada kemampuan aktivitas dan adaptasi sosial.</p>
  <p>Pilihan 4 salah karena pengaturan beban biaya asuransi care secara adil adalah urusan administrasi negara, bukan kewajiban khusus介護福祉士.</p>
  <p>Pilihan 5 salah karena itu merupakan bagian dari Undang-undang Kesejahteraan Lansia, bukan kewajiban介護福祉士 dalam undang-undang ini.</p>
  <p>Kewajiban lain meliputi kewajiban jujur, larangan merusak kepercayaan profesi, menjaga rahasia, dan bekerja sama dengan pihak terkait layanan kesejahteraan.</p>
</section>`.trim(),

  '2023-067': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengonfirmasi alasan Aさん ingin mengubah layanan.</strong></p>
  <p>Self-determination berarti pengguna menentukan arah hidupnya berdasarkan kehendaknya sendiri.</p>
  <p>Namun dalam dukungan keputusan, care worker perlu melihat dua hal: menghormati perasaan pengguna dan memahami keadaan secara objektif.</p>
  <p>Aさん tampak cemas, memiliki penurunan pemahaman karena demensia, dan mengatakan ingin mengganti layanan serta tidak ingin berbicara dengan suaminya. Maka langkah pertama adalah mendengarkan dan mengonfirmasi alasan serta latar belakang keinginannya.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena Aさん mengatakan hubungannya dengan suami tidak baik dan tampak cemas. Menghadirkan suami sejak awal bisa membuat Aさん tidak nyaman menyampaikan isi hati.</p>
  <p>Pilihan 2 salah karena belum jelas layanan apa yang ingin diganti dan mengapa. Dengan penurunan pemahaman, keputusan tidak boleh dipaksa cepat.</p>
  <p>Pilihan 3 salah karena sebelum bicara dengan suami, prioritasnya adalah memahami maksud sebenarnya dari ucapan Aさん.</p>
  <p>Pilihan 5 salah karena perubahan layanan tidak diputuskan sepihak oleh home helper. Informasi harus dilaporkan kepada service provider manager dan care manager, lalu dibahas dalam tim.</p>
  <p>Dukungan keputusan bukan sekadar menuruti ucapan pertama, tetapi membantu pengguna membuat keputusan yang aman dan sesuai kebutuhan sebenarnya.</p>
</section>`.trim(),

  '2023-068': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Universal design.</strong></p>
  <p>Universal design adalah desain yang adil dan mudah digunakan semua orang, tanpa memandang perbedaan budaya, bahasa, usia, jenis kelamin, atau kemampuan.</p>
  <p>Frasa dalam soal, yaitu "di mana saja, siapa saja, bebas, dan mudah digunakan", menggambarkan konsep universal design.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena informed consent berarti persetujuan berdasarkan penjelasan. Orang menerima penjelasan yang cukup dan mudah dipahami, lalu menyetujui tindakan medis setelah memahami isinya.</p>
  <p>Pilihan 3 salah karena advance care planning adalah proses memikirkan, mendiskusikan, dan membagikan keinginan tentang perawatan dan medis di tahap akhir kehidupan bersama keluarga dan tenaga profesional.</p>
  <p>Pilihan 4 salah karena living will adalah pernyataan kehendak saat masih hidup, misalnya dokumen tentang tindakan memperpanjang hidup jika suatu saat tidak bisa berkomunikasi.</p>
  <p>Pilihan 5 salah karena empowerment berarti orang yang hak atau kekuatannya tertindas memperoleh kembali kemampuan, hak, dan potensi dirinya.</p>
  <p>Istilah lain yang juga penting: normalisasi, strength perspective, frailty, respite care, dan grief care.</p>
</section>`.trim(),

  '2023-069': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. "Ibu sedang memikirkan rumah, ya."</strong></p>
  <p>Pada demensia, ada gejala perilaku dan psikologis atau BPSD. Salah satunya adalah keinginan pulang yang sering muncul pada sore hari, sering disebut sunset syndrome.</p>
  <p>Bさん memiliki sejarah hidup yang kuat dengan rumahnya: ia membesarkan anak sendiri, bekerja dari rumah, dan setiap hari merawat rumah tempat ia hidup bersama suami dan anaknya.</p>
  <p>Karena itu, ucapan "saya harus pulang" kemungkinan berkaitan dengan rasa tanggung jawab dan keterikatan pada rumah tersebut.</p>
  <p>Ucapan yang paling tepat adalah menerima perasaannya: "Ibu sedang memikirkan rumah, ya."</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena mengatakan "tidak ada pekerjaan" tidak menyentuh perasaan ingin pulang dan tidak sesuai dengan keluhannya.</p>
  <p>Pilihan 2 salah karena bagi Bさん, "rumah" kemungkinan berarti rumah tempat ia tinggal bersama suami dan anak, bukan group home saat ini.</p>
  <p>Pilihan 3 salah karena mengajak jalan-jalan bisa menjadi tindakan setelah perasaan diterima, tetapi bukan respons pertama yang paling tepat.</p>
  <p>Pilihan 5 salah karena mengatakan anak meminta ia tetap di sini dapat menambah kebingungan, terutama jika ia merasa harus pulang untuk keluarga atau pekerjaan rumah.</p>
  <p>Untuk BPSD, hindari menyangkal secara keras. Terima dulu dunia subjektif pengguna dan perasaannya.</p>
</section>`.trim(),

  '2023-070': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Berbicara dengan bahasa isyarat atau tulisan.</strong></p>
  <p>Markah pada soal adalah tanda pengemudi dengan gangguan pendengaran. Tanda ini dipasang pada mobil pengemudi yang memiliki disabilitas pendengaran.</p>
  <p>Karena pengemudi tampak membutuhkan bantuan, respons paling tepat adalah berkomunikasi dengan cara yang mudah dipahami oleh orang dengan gangguan pendengaran, misalnya bahasa isyarat atau tulisan.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena menyediakan tongkat lebih berkaitan dengan gangguan berjalan atau penglihatan, bukan tanda gangguan pendengaran.</p>
  <p>Pilihan 3 salah karena alat pembesar bacaan digunakan untuk orang dengan gangguan penglihatan.</p>
  <p>Pilihan 4 salah karena lift transfer digunakan untuk membantu pindah posisi orang yang sulit bergerak. Dari soal, orang tersebut adalah pengemudi, sehingga tidak langsung menunjukkan kebutuhan itu.</p>
  <p>Pilihan 5 salah karena alat tulis braille digunakan untuk orang dengan gangguan penglihatan, bukan gangguan pendengaran.</p>
  <p>Jadi, pertama kenali maknanya: <strong>tanda pengemudi dengan gangguan pendengaran -> gunakan komunikasi visual</strong>.</p>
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
