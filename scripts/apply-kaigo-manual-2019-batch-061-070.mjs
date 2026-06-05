import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2019-061', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mendukung kemandirian pengguna.</strong></p>
  <p><strong>介護過程</strong> adalah proses berpikir dan tindakan untuk mewujudkan kehidupan pengguna yang sesuai dengan dirinya. Proses ini mencakup pengumpulan informasi, asesmen, perencanaan, pelaksanaan, dan evaluasi.</p>
  <p><strong>Pilihan 1 benar.</strong> Tujuan介護過程 adalah mendukung pengguna agar bisa hidup mandiri sesuai kemampuan, harapan, dan kondisi mereka.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong>介護 tidak boleh seragam untuk semua orang. Setiap pengguna memiliki kebutuhan yang berbeda.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Martabat介護福祉職 penting, tetapi tujuan utama介護過程 adalah menjaga martabat dan kehidupan pengguna.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Keluarga juga didukung, tetapi pusat tujuan adalah pengguna, bukan realisasi diri keluarga caregiver.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong>介護 tidak cukup berdasarkan pengalaman pribadi. Harus berdasarkan kebutuhan pengguna yang dinilai secara objektif.</p>
  <p><strong>Intinya:</strong>介護過程 adalah cara kerja sistematis untuk mendukung自立 dan kehidupan yang pengguna inginkan.</p>
</section>`],
  ['2019-062', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Untuk fungsi kehidupan, gunakan juga informasi dari profesi lain.</strong></p>
  <p>Pengumpulan informasi dalam介護 adalah bagian dari asesmen. Informasi tidak boleh hanya berasal dari kesan pribadi介護職, tetapi harus dikumpulkan dari pengguna, keluarga, catatan, dan profesi lain.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Riwayat hidup tidak boleh dinilai berdasarkan subjektivitas介護職. Harus didengar dari pengguna dan sumber yang dapat dipercaya.</p>
  <p><strong>Pilihan 2 benar.</strong> Fungsi kehidupan mencakup banyak aspek, seperti gerak, makan, komunikasi, dan aktivitas harian. Informasi dari perawat, terapis, dokter, keluarga, dan職種 lain membantu asesmen lebih lengkap.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Isi ucapan pengguna harus dicatat dengan hati-hati. Menambahkan interpretasi介護職 bisa mengubah makna sebenarnya.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Kondisi ekonomi tidak boleh ditebak dari informasi tetangga. Ini menyangkut privasi dan bisa tidak akurat.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Fungsi tubuh dan mental tidak cukup dinilai dari wawancara pengguna saja. Perlu observasi dan informasi dari tenaga terkait.</p>
  <p><strong>Intinya:</strong> asesmen harus objektif, menyeluruh, dan menggunakan informasi dari banyak sumber yang tepat.</p>
</section>`],
  ['2019-063', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menentukan dari masalah yang tingkat urgensinya tinggi.</strong></p>
  <p>Dalam介護過程, kehidupan pengguna bisa memiliki beberapa課題 atau masalah. Tidak semuanya bisa ditangani bersamaan, sehingga perlu ditentukan prioritas.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Sering diminta oleh pengguna belum tentu paling mendesak. Tetap perlu melihat risiko dan kebutuhan keselamatan.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Prioritas tidak ditentukan berdasarkan mana yang mudah dievaluasi oleh介護職.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Beban keluarga penting, tetapi jika ada masalah yang mengancam keselamatan pengguna, itu harus didahulukan.</p>
  <p><strong>Pilihan 4 benar.</strong> Masalah yang berisiko tinggi atau harus segera ditangani menjadi prioritas pertama.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Waktu persiapan yang pendek bukan dasar utama. Urgensi dan dampak terhadap kehidupan pengguna lebih penting.</p>
  <p><strong>Intinya:</strong> prioritas課題 ditentukan dari urgensi, keselamatan, dan dampak terhadap kehidupan pengguna.</p>
</section>`],
  ['2019-064', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mengamati reaksi dan perubahan pengguna.</strong></p>
  <p>Saat介護計画 dilaksanakan,介護職 tidak hanya menjalankan rencana secara mekanis. Kondisi pengguna bisa berubah, sehingga respons dan perubahan harus terus diamati.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Tujuan bukan sekadar menyelesaikan rencana. Rencana adalah alat untuk mendukung kehidupan pengguna.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Isi pelaksanaan tidak boleh diserahkan bebas kepada masing-masing介護職 sampai berbeda-beda. Tim perlu konsisten.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Kelanjutan rencana tidak dinilai dari kepuasan介護職, tetapi dari manfaat dan respons pengguna.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Jika rencana berubah, pengguna dan keluarga perlu diberi penjelasan sesuai kebutuhan dan mendapat pemahaman.</p>
  <p><strong>Pilihan 5 benar.</strong> Mengamati ekspresi, gerak, warna wajah, ucapan, dan perubahan kecil penting agar rencana bisa dievaluasi dan disesuaikan.</p>
  <p><strong>Intinya:</strong> pelaksanaan介護計画 harus fleksibel berdasarkan respons nyata pengguna.</p>
</section>`],
  ['2019-065', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Faktor lingkungan.</strong></p>
  <p>Gさん memiliki tujuan membeli barang di toko yang familiar. Ia ingin memilih dan membayar sendiri. Masalah muncul saat orang di belakang kasir menekan dengan kata-kata kasar, lalu介護職 membayar menggantikannya.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Tidak ada masalah utama pada struktur tubuh yang menjadi fokus kasus ini.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Faktor pribadi seperti keinginan dan harga diri memang penting, tetapi penyebab kegiatan gagal terutama berasal dari lingkungan sekitar saat pembayaran.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Tidak disebutkan bahwa fungsi mental atau tubuh Gさん menjadi hambatan utama saat itu.</p>
  <p><strong>Pilihan 4 benar.</strong> Lingkungan kasir, antrean, tekanan dari orang lain, dan cara dukungan di tempat belanja memengaruhi keberhasilan Gさん. Dalam ICF, ini termasuk環境因子.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Membayar sendiri memang aktivitas, tetapi saat meninjau rencana, yang perlu diperhatikan adalah lingkungan yang membuat aktivitas itu gagal.</p>
  <p><strong>Intinya:</strong> dalam ICF, jangan hanya melihat kemampuan orangnya. Lingkungan bisa mendukung atau justru menghambat aktivitas.</p>
</section>`],
  ['2019-066', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Terlibat kembali dalam pekerjaan pertamanan atau造園業.</strong></p>
  <p>Jさん sangat mencintai pekerjaannya sebagai造園業. Setelah patah tulang, ia kehilangan motivasi karena merasa tidak akan bisa berjalan dan bekerja lagi. Tujuan jangka panjang harus berhubungan dengan kehidupan yang bermakna baginya.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Latihan fungsi di rumah sakit bukan arah tujuan jangka panjang yang sesuai dengan harapan hidup Jさん saat ini.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Membiasakan diri dengan fasilitas bisa membantu, tetapi bukan tujuan utama yang memberi motivasi besar bagi Jさん.</p>
  <p><strong>Pilihan 3 benar.</strong> Kembali terlibat dalam造園業 sesuai dengan riwayat hidup, identitas, dan sumber motivasi Jさん. Ini cocok sebagai arah tujuan jangka panjang.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Menemukan teman bicara bisa baik, tetapi tidak langsung menyentuh masalah utama yaitu kehilangan peran kerja.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Hobi baru bukan hal utama jika Jさん masih memiliki keinginan dan identitas kuat pada pekerjaan lamanya.</p>
  <p><strong>Intinya:</strong> tujuan jangka panjang harus dikaitkan dengan kehidupan yang berarti bagi pengguna, bukan hanya latihan fisik.</p>
</section>`],
  ['2019-067', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menghabiskan 20 sampai 30 menit di kursi roda.</strong></p>
  <p>Jさん sebagian besar menghabiskan hari di tempat tidur. Tujuan jangka pendeknya adalah bisa keluar dalam 1 minggu. Untuk menuju keluar, langkah awal realistis adalah meningkatkan waktu di luar tempat tidur.</p>
  <p><strong>Pilihan 1 benar.</strong> Duduk di kursi roda 20 sampai 30 menit adalah tahap awal yang konkret dan sesuai dengan tujuan keluar. Ini membantu membangun toleransi duduk dan memulai aktivitas di luar tempat tidur.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Penggunaan walker tidak langsung sesuai karena Jさん didiagnosis bisa berjalan dengan tongkat, dan saat ini hambatan utamanya adalah motivasi serta aktivitas rendah.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Mengabduksi tungkai sekali sehari terlalu sempit dan tidak langsung menuju target keluar.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Latihan transfer toilet penting untuk ADL, tetapi tujuan soal adalah keluar dari kamar atau fasilitas.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Pemulihan tulang sudah dinyatakan baik. Memastikan lokasi patah tulang bukan isi dukungan utama dari tujuan pendek ini.</p>
  <p><strong>Intinya:</strong> tujuan pendek harus konkret, realistis, dan menjadi langkah menuju tujuan berikutnya. Dari berbaring terus, mulai dengan duduk di kursi roda.</p>
</section>`],
  ['2019-068', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Kecemasan tentang keberlanjutan hidup di rumah.</strong></p>
  <p>Kさん tinggal sendiri tanpa keluarga dekat. Ia mengalami nyeri lutut berat sampai tidak bisa berdiri di玄関, lalu menangis saat membayangkan kehidupan di施設. Yang paling penting dibahas dalam konferensi adalah perasaan dan kecemasannya tentang masa depan di rumah.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Alasan nyeri lutut tidak hilang adalah informasi medis, tetapi bukan isi paling prioritas yang harus disampaikan介護職 dalam kasus ini.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Tidak memiliki keluarga adalah faktor penting, tetapi inti ucapannya adalah takut apakah masih bisa terus tinggal di rumah.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Membahas waktu masuk施設 terlalu cepat. Kさん belum menyatakan ingin masuk fasilitas; ia sedang cemas.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Alat bantu di玄関 bisa menjadi solusi nanti, tetapi konferensi perlu mulai dari masalah utama yang diungkapkan Kさん.</p>
  <p><strong>Pilihan 5 benar.</strong> Ucapan “sampai kapan bisa tinggal di rumah ini” dan tangisannya menunjukkan kecemasan tentang keberlanjutan hidup di rumah.</p>
  <p><strong>Intinya:</strong> dalam konferensi, sampaikan masalah yang paling mencerminkan kebutuhan dan perasaan pengguna, bukan langsung loncat ke solusi.</p>
</section>`],
  ['2019-069', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Sekitar usia 2 tahun mulai berbicara dengan kalimat dua kata.</strong></p>
  <p>Perkembangan bayi dan anak memiliki variasi individu, tetapi ada urutan umum yang sering digunakan sebagai patokan.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Usia 3 bulan biasanya masa leher mulai stabil. Kemampuan memegang balok dengan jari belum sesuai usia ini.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Usia 6 bulan biasanya mulai bisa duduk sebentar dengan bantuan tangan dan memindahkan mainan. Berdiri berpegangan biasanya lebih lambat.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Ocehan atau喃語 mulai muncul sebelum usia 1 tahun. Sekitar 1 tahun anak mulai mengucapkan kata sederhana.</p>
  <p><strong>Pilihan 4 benar.</strong> Sekitar usia 2 tahun, anak mulai menggunakan dua kata bermakna, misalnya “mau minum” atau “pergi jalan”.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Attachment mulai terbentuk jauh lebih awal, bukan baru mulai usia 3 tahun.</p>
  <p><strong>Intinya:</strong> patokan penting: 1 tahun kata sederhana, 2 tahun dua kata, 3 tahun kemampuan mandiri dan ego makin berkembang.</p>
</section>`],
  ['2019-070', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menjadi berkepribadian keras kepala.</strong></p>
  <p><strong>Ageism</strong> adalah prasangka atau diskriminasi berdasarkan usia. Contohnya adalah menganggap semua lansia pasti memiliki sifat tertentu hanya karena mereka tua.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Perbedaan fungsi fisik dan mental antarindividu memang makin besar pada lansia. Ini bukan prasangka, melainkan kecenderungan perkembangan yang dapat diamati.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Penurunan fungsi penglihatan adalah perubahan yang umum terjadi seiring usia, meskipun tingkatnya berbeda-beda.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Fluid intelligence atau kemampuan memproses hal baru dapat menurun pada usia lanjut. Ini konsep psikologi perkembangan, bukan ageism.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Fungsi kognitif bisa menurun pada sebagian lansia, meskipun tidak selalu sama pada setiap orang.</p>
  <p><strong>Pilihan 5 benar.</strong> Menganggap lansia pasti keras kepala adalah stereotip. Ini termasuk ageism karena menilai karakter seseorang hanya dari usia.</p>
  <p><strong>Intinya:</strong> perubahan fungsi tubuh berbeda dengan prasangka. Ageism muncul ketika kita berkata “karena tua, pasti begitu”.</p>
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
console.log(`Updated ${updated} explanations for 2019 batch 061-070.`);
