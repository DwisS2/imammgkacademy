import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2022-061': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Dapat memberikan perawatan melalui pendekatan tim.</strong></p>
  <p>介護過程 adalah proses berpikir dan bekerja untuk memahami masalah hidup pengguna layanan, menentukan tujuan, melakukan perawatan, lalu mengevaluasi hasilnya.</p>
  <p>Dengan proses ini, arah dukungan dapat dibagikan oleh semua anggota tim. Jadi, semua petugas bergerak menuju tujuan yang sama.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 berdasarkan intuisi. Perawatan tidak boleh hanya berdasarkan perasaan atau tebakan, tetapi harus berdasarkan informasi dan analisis.</p>
  <p>Pilihan 3 memisahkan perawatan dari kehidupan sebelumnya. Perawatan justru harus menghormati riwayat hidup, kebiasaan, dan cara hidup pengguna layanan.</p>
  <p>Pilihan 4 membuat petugas mengatur kehidupan pengguna layanan. Ini bertentangan dengan prinsip hak asasi dan kemandirian.</p>
  <p>Pilihan 5 memberi perawatan yang ingin dilakukan petugas. Perawatan harus berdasarkan kebutuhan dan harapan pengguna layanan, bukan keinginan petugas.</p>
  <p>Jadi, arti penting 介護過程 adalah membuat perawatan menjadi terarah, objektif, dan dapat dilakukan bersama oleh tim.</p>
</section>`,

  '2022-062': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengumpulkan informasi sambil menghargai perasaan pengguna layanan terhadap kehidupannya.</strong></p>
  <p>Dalam 介護過程, pengumpulan informasi bukan hanya mencari hal yang tidak bisa dilakukan. Petugas juga perlu memahami harapan, kebiasaan, kekuatan, dan cara hidup pengguna layanan.</p>
  <p>Perasaan pengguna layanan tentang hidupnya adalah informasi subjektif yang sangat penting, karena tujuan perawatan adalah membantu mewujudkan kehidupan yang ia inginkan.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 hanya fokus pada kesulitan. Informasi tentang kemampuan, minat, dan hal yang masih bisa dilakukan juga penting untuk dukungan kemandirian.</p>
  <p>Pilihan 2 menulis percakapan berdasarkan interpretasi. Ucapan pengguna layanan sebaiknya ditulis sedekat mungkin dengan kata-kata aslinya agar tidak berubah makna.</p>
  <p>Pilihan 3 menganggap catatan profesi lain sebagai informasi langsung. Catatan profesi lain adalah informasi objektif dari pihak ketiga, bukan pernyataan langsung dari pengguna layanan.</p>
  <p>Pilihan 5 mengumpulkan informasi setelah monitoring. Pengumpulan informasi dilakukan sebelum menyusun atau memperbaiki rencana, sedangkan monitoring dilakukan setelah layanan berjalan.</p>
  <p>Jadi, pengumpulan informasi harus luas, objektif, dan tetap menghargai suara pengguna layanan.</p>
</section>`,

  '2022-063': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Hal yang perlu diselesaikan untuk mewujudkan kehidupan yang diinginkan pengguna layanan.</strong></p>
  <p>生活課題 dalam 介護過程 adalah masalah atau hambatan yang perlu diatasi agar pengguna layanan bisa mendekati kehidupan yang ia harapkan.</p>
  <p>Fokusnya bukan kenyamanan petugas, bukan keinginan keluarga semata, dan bukan ide spontan.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 berfokus pada efisiensi dukungan. Efisiensi penting, tetapi bukan inti dari生活課題.</p>
  <p>Pilihan 2 berfokus pada kehidupan yang diinginkan keluarga. Keluarga penting, tetapi tokoh utama perawatan adalah pengguna layanan.</p>
  <p>Pilihan 3 menyebut masalah yang sulit dilakukan oleh介護福祉職. Yang dianalisis adalah kesulitan pengguna layanan, bukan kesulitan petugas.</p>
  <p>Pilihan 4 berdasarkan hal yang terpikir untuk memperbaiki hidup. 生活課題 harus diambil dari informasi dan analisis, bukan sekadar ide spontan.</p>
  <p>Jadi,生活課題 selalu dikaitkan dengan “kehidupan seperti apa yang ingin dijalani pengguna layanan”.</p>
</section>`,

  '2022-064': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Tujuan jangka pendek ditetapkan agar mengarah pada pencapaian tujuan jangka panjang.</strong></p>
  <p>Dalam介護過程, tujuan jangka panjang menggambarkan kondisi akhir yang ingin dicapai terkait masalah hidup pengguna layanan.</p>
  <p>Tujuan jangka pendek adalah langkah-langkah kecil yang lebih dekat dan konkret agar tujuan jangka panjang bisa dicapai bertahap.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 mengatakan tujuan jangka panjang sekitar 1 bulan. Umumnya tujuan jangka panjang ditetapkan lebih lama sesuai masalah, bukan otomatis 1 bulan.</p>
  <p>Pilihan 2 mengatakan tujuan jangka panjang ditetapkan untuk setiap tujuan jangka pendek. Urutannya terbalik. Tujuan pendek dibuat untuk mencapai tujuan panjang.</p>
  <p>Pilihan 3 mengatakan tujuan pendek menggambarkan semua masalah hidup selesai. Itu lebih cocok untuk tujuan jangka panjang.</p>
  <p>Pilihan 4 mengatakan tujuan pendek dibuat abstrak. Tujuan pendek harus konkret, realistis, dan mudah dievaluasi.</p>
  <p>Jadi, tujuan pendek adalah anak tangga menuju tujuan panjang.</p>
</section>`,

  '2022-065': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menuliskan juga hal-hal yang perlu diperhatikan saat memberikan perawatan.</strong></p>
  <p>介護計画 bukan hanya daftar tindakan. Rencana perawatan harus menjelaskan cara melakukan dukungan dengan aman dan konsisten.</p>
  <p>Karena itu, hal yang perlu diperhatikan seperti risiko, makanan yang harus dihindari, cara komunikasi, atau kondisi khusus pengguna layanan juga perlu dicatat.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 mengutamakan efisiensi daripada kemampuan pengguna layanan. Ini bertentangan dengan prinsip dukungan kemandirian.</p>
  <p>Pilihan 2 tidak mencantumkan waktu karena menyesuaikan pekerjaan. Rencana harus jelas: kapan, di mana, siapa, apa, dan bagaimana dilakukan.</p>
  <p>Pilihan 4 mengutamakan pendapat介護福祉職 daripada keinginan pengguna layanan. Rencana harus berpusat pada pengguna layanan.</p>
  <p>Pilihan 5 memakai ungkapan yang hanya dimengerti介護福祉職. Rencana harus mudah dipahami oleh pengguna layanan, keluarga, dan anggota tim.</p>
  <p>Jadi,介護計画 harus jelas, aman, mudah dipahami, dan berpusat pada pengguna layanan.</p>
</section>`,

  '2022-066': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memastikan gerakan yang berkaitan dengan eliminasi atau toileting.</strong></p>
  <p>Cさん ingin kembali hidup di rumah. Anak laki-lakinya berharap ia pulang setelah bisa menggunakan toilet sendiri.</p>
  <p>Karena itu, asesmen awal yang paling prioritas adalah kemampuan terkait toileting: berpindah ke toilet, berdiri, melepas dan memakai celana, membersihkan diri, serta menjaga keseimbangan.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 memeriksa apakah bisa berjalan sendiri. Cさん sudah bisa bergerak dengan kursi roda menggunakan sisi yang sehat, sehingga berjalan bukan syarat utama yang disebut keluarga.</p>
  <p>Pilihan 3 menanyakan frekuensi bertemu cucu. Harapan bertemu cucu penting, tetapi prioritas asesmen untuk pulang adalah kemampuan toilet.</p>
  <p>Pilihan 4 menanyakan penggunaan kursi roda reclining. Cさん sudah bisa mengoperasikan kursi roda, jadi kebutuhan ini tidak utama.</p>
  <p>Pilihan 5 memeriksa dana renovasi rumah. Renovasi mungkin dibahas nanti, tetapi asesmen awal harus fokus pada kemampuan yang menjadi syarat pulang.</p>
  <p>Jadi, prioritas asesmen mengikuti tujuan pengguna layanan dan syarat penting untuk kembali ke rumah.</p>
</section>`,

  '2022-067': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menganalisis alasan Dさん datang lebih awal dan hanya memperhatikan keadaan.</strong></p>
  <p>Dさん awalnya ikut persiapan makan dengan baik, tetapi kemudian berhenti. Ia mengatakan pelan, “tampilan penyajian...” dan terlihat memperhatikan cara Eさん menata makanan.</p>
  <p>Ia tidak sepenuhnya menolak kegiatan makan, karena masih datang lebih awal, melihat situasi, berbicara saat makan, dan menghabiskan makanan.</p>
  <p>Karena itu, re-asesmen perlu mencari makna di balik perilaku “datang lebih awal dan mengamati”. Mungkin ada keinginan, ketidakpuasan, atau peran yang ingin ia lakukan.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 menganalisis kemampuan membagikan teh. Ia sudah bisa membagikan teh, jadi ini bukan masalah utama.</p>
  <p>Pilihan 2 menafsirkan desahan sebagai rasa makanan tidak enak. Catatan menunjukkan ia melihat tampilan makanan dan tetap menghabiskan makanannya, jadi tidak bisa langsung disimpulkan soal rasa.</p>
  <p>Pilihan 4 menganalisis apakah ia bisa makan dengan tenang. Ia tampak bercakap-cakap dan makan habis, jadi bagian ini tidak menjadi masalah utama.</p>
  <p>Pilihan 5 langsung menafsirkan ia ingin belajar plating dari Eさん. Ini mungkin, tetapi masih terlalu cepat disimpulkan tanpa analisis lebih lanjut.</p>
  <p>Jadi, re-asesmen harus menggali alasan perilaku yang berubah, bukan langsung menyimpulkan.</p>
</section>`,

  '2022-068': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Meninjau kembali peran Dさん dalam persiapan makan.</strong></p>
  <p>Dさん memiliki tujuan jangka pendek “ikut dalam persiapan makan”. Ia berhenti ikut karena tampaknya ada sesuatu yang mengganggu terkait tampilan penyajian.</p>
  <p>Namun ia masih datang lebih awal dan memperhatikan kegiatan makan. Ini menunjukkan minatnya terhadap persiapan makan belum hilang.</p>
  <p>Karena itu, yang paling prioritas adalah meninjau kembali perannya dalam persiapan makan, misalnya memberi peran yang lebih sesuai dengan minatnya terhadap penyajian.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 meneliti kepuasan terhadap alat makan. Tidak ada informasi bahwa ia tidak puas dengan piring atau alat makan.</p>
  <p>Pilihan 2 melanjutkan rencana hanya saat makan siang. Masalahnya bukan waktu, tetapi isi peran dalam persiapan makan.</p>
  <p>Pilihan 3 mengubah makan di kamar. Ini dapat membuatnya terisolasi, padahal ia menikmati percakapan saat makan.</p>
  <p>Pilihan 5 mengganti tujuan jangka pendek selain makan. Tujuan awal dibuat dengan persetujuan Dさん dan masih mungkin dicapai jika perannya disesuaikan.</p>
  <p>Jadi, jangan langsung mengganti tujuan. Sesuaikan peran agar tetap sesuai dengan keinginan dan kemampuan Dさん.</p>
</section>`,

  '2022-069': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Anak tampak cemas saat pengasuh tidak ada, lalu merasa aman saat bertemu kembali dan mulai bermain lagi.</strong></p>
  <p>Strange Situation adalah metode untuk melihat pola attachment antara anak dan pengasuh. Salah satu pola yang sehat adalah attachment stabil.</p>
  <p>Pada attachment stabil, pengasuh berfungsi sebagai “tempat aman”. Anak boleh merasa cemas saat berpisah, tetapi ketika pengasuh kembali, anak menjadi tenang dan bisa bermain lagi.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 mendekat tetapi menunjukkan marah saat bertemu kembali. Ini lebih dekat dengan pola ambivalent atau resistant.</p>
  <p>Pilihan 3 cemas saat berpisah tetapi tidak menunjukkan minat saat bertemu kembali. Ini tidak menggambarkan pola stabil.</p>
  <p>Pilihan 4 tidak cemas saat pengasuh pergi dan tidak peduli saat kembali. Ini lebih dekat dengan pola avoidant.</p>
  <p>Pilihan 5 tidak cemas saat pengasuh pergi tetapi senang dan terus bermain saat kembali. Pada pola stabil, biasanya ada reaksi terhadap perpisahan dan ketenangan setelah reuni.</p>
  <p>Jadi, ciri stabil adalah cemas saat berpisah, mencari pengasuh saat reuni, lalu kembali tenang.</p>
</section>`,

  '2022-070': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Sekitar usia 1 tahun 6 bulan terjadi ledakan kosakata.</strong></p>
  <p>Perkembangan bahasa bayi dan balita terjadi bertahap. Pada usia sekitar 1 tahun 6 bulan, anak mulai cepat menambah kata baru. Ini disebut ledakan kosakata.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 mengatakan usia 6 bulan mulai mengucapkan kata pertama. Sekitar 6 bulan lebih tepat untuk babbling atau 喃語, seperti “ma-ma-ma” tanpa makna jelas.</p>
  <p>Pilihan 2 mengatakan usia 1 tahun mulai babbling. Sekitar 1 tahun biasanya mulai muncul kata pertama yang bermakna.</p>
  <p>Pilihan 4 mengatakan usia 2 tahun 6 bulan mulai satu kata. Satu kata bermakna biasanya mulai sekitar usia 1 tahun.</p>
  <p>Pilihan 5 mengatakan usia 3 tahun mulai dua kata. Dua kata seperti “mobil datang” biasanya muncul sekitar usia 1 tahun 6 bulan sampai 2 tahun.</p>
  <p>Sebelum babbling, bayi juga melewati tahap cooing, yaitu suara seperti “aa” atau “uu” pada usia awal bayi.</p>
  <p>Jadi, urutannya secara umum adalah cooing, babbling, kata pertama, dua kata, lalu kosakata berkembang pesat.</p>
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
console.log(`Updated ${updated} explanations for 2022 batch 061-070.`);
