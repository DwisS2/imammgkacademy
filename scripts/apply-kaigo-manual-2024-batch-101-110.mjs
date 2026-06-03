import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const explanations = {
  '2024-101': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Kondisi napas saat tidur.</strong></p>
  <p>Soal ini menanyakan informasi yang paling prioritas dikumpulkan tentang Lさん.</p>
  <p>Lさん sering mendengkur keras saat tidur, suara dengkurannya kadang terputus, sering terbangun malam hari, dan terlihat lemas saat bangun pagi.</p>
  <p>Gejala ini membuat kita perlu mencurigai <strong>sleep apnea syndrome</strong> atau sindrom henti napas saat tidur.</p>
  <p>Pada kondisi ini, napas berhenti berulang saat tidur. Karena itu, informasi yang paling penting adalah bagaimana kondisi pernapasan Lさん saat tidur.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1, tinggi bantal, bisa menjadi salah satu faktor perbaikan, tetapi bukan informasi paling prioritas dalam kondisi ini.</p>
  <p>Pilihan 2, kekerasan kasur, memang berhubungan dengan kenyamanan tidur, tetapi tidak langsung menjelaskan dengkuran keras yang terputus.</p>
  <p>Pilihan 3, berat selimut, juga terkait kenyamanan, tetapi prioritasnya lebih rendah dibanding kondisi napas.</p>
  <p>Pilihan 4, gerakan kaki saat tidur, lebih terkait dengan restless legs syndrome, bukan tanda utama sleep apnea.</p>
  <p>Jadi, jika ada <strong>dengkuran keras + suara dengkuran terputus + lemas saat bangun</strong>, prioritaskan observasi napas saat tidur.</p>
</section>`.trim(),

  '2024-102': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Keinginan本人 tentang makan melalui mulut.</strong></p>
  <p>Soal ini membahas prioritas確認 pada pengguna layanan yang sudah dekat dengan fase akhir kehidupan.</p>
  <p>Sampai akhir hidupnya, seseorang tetap memiliki hak untuk dihormati martabatnya dan hidup sesuai keinginannya.</p>
  <p>Dalam fase terminal, penting dilakukan <strong>advance care planning</strong>, yaitu membicarakan perawatan dan medis seperti apa yang diinginkan oleh本人.</p>
  <p>Peran介護福祉職 adalah membantu確認 dan menyampaikan keinginan本人, misalnya bagaimana ia ingin menjalani sisa waktunya dan perawatan seperti apa yang ia harapkan.</p>
  <p>Karena kasus ini berkaitan dengan pneumonia aspirasi dan makan melalui mulut, hal paling prioritas adalah keinginan Mさん sendiri tentang経口摂取.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 penting, tetapi perkiraan dokter bukan hal yang paling prioritas untuk介護福祉職 dalam konteks ini.</p>
  <p>Pilihan 2 tentang rumah sakit saat terjadi pneumonia aspirasi juga penting, tetapi bukan prioritas utama dibanding keinginan本人.</p>
  <p>Pilihan 4 tentang keinginan keluarga penting jika本人 sulit menyampaikan kehendak, tetapi prioritas pertama tetap kehendak本人.</p>
  <p>Pilihan 5 tentang harapan keluarga terhadap perawatan memperpanjang hidup juga bukan prioritas pertama.</p>
  <p>Intinya, pada fase terminal,介護福祉職 harus mengutamakan <strong>keinginan本人</strong>.</p>
</section>`.trim(),

  '2024-103': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Meninjau kembali kasus pengguna layanan yang sudah meninggal dan memanfaatkannya untuk perawatan berikutnya.</strong></p>
  <p>Soal ini menanyakan tujuan dari death conference atauデスカンファレンス.</p>
  <p>Death conference adalah rapat yang dilakukan setelah pengguna layanan meninggal.</p>
  <p>Dalam rapat ini, tim meninjau kembali catatan perawatan, proses看取り, kondisi pengguna, kondisi keluarga, dan tindakan yang sudah dilakukan.</p>
  <p>Tujuannya adalah meningkatkan kualitas perawatan berikutnya dan menjadi pembelajaran bagi staf.</p>
  <p>Selain itu, death conference juga membantu staf menata perasaan setelah mendampingi proses akhir kehidupan.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena mempelajari proses penerimaan kematian secara umum bukan tujuan utama death conference.</p>
  <p>Pilihan 2 salah karena membahas perawatan orang yang sedang menghadapi fase terminal lebih dekat dengan advance care planning atau konferensi perawatan saat pengguna masih hidup.</p>
  <p>Pilihan 3 salah karena menjelaskan perubahan fisik menjelang kematian kepada keluarga adalah dukungan keluarga, bukan tujuan death conference.</p>
  <p>Pilihan 5 salah karena pandangan tentang hidup dan mati tidak boleh diseragamkan. Setiap orang memiliki nilai dan pandangan yang berbeda.</p>
  <p>Jadi, death conference adalah kegiatan <strong>refleksi setelah kematian untuk meningkatkan kualitas care berikutnya</strong>.</p>
</section>`.trim(),

  '2024-104': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Jika menggunakan beberapa alat bantu, pikirkan kombinasi yang sesuai dengan kondisi.</strong></p>
  <p>Soal ini menanyakan prinsip dasar penggunaan福祉用具 atau alat bantu kesejahteraan.</p>
  <p>Alat bantu harus dipilih berdasarkan kondisi pengguna layanan, kondisi介護者, dan lingkungan tempat tinggal.</p>
  <p>Jika memakai beberapa alat bantu, tidak cukup hanya memilih satu per satu. Kombinasinya harus sesuai dengan aktivitas, ruang, kemampuan tubuh, dan tujuan kemandirian pengguna.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena meskipun alat bantu digunakan, renovasi rumah tetap perlu dipertimbangkan jika masih ada hambatan yang tidak bisa diselesaikan dengan alat bantu.</p>
  <p>Pilihan 3 salah karena jika bingung memilih alat bantu, lebih tepat berkonsultasi dengan profesi yang menilai ADL dan lingkungan, seperti occupational therapist atau physical therapist, bukan otomatis kepada social worker.</p>
  <p>Pilihan 4 salah karena pengurangan beban keluarga penting, tetapi yang paling utama adalah beban本人 dan dukungan kemandirian本人.</p>
  <p>Pilihan 5 salah karena penggunaan alat bantu tetap perlu dimonitor. Kondisi tubuh dan lingkungan bisa berubah, sehingga alat bantu juga perlu dievaluasi.</p>
  <p>Kesimpulannya,福祉用具 harus dipilih untuk <strong>mendukung kemandirian, cocok dengan lingkungan, dan terus dimonitor</strong>.</p>
</section>`.trim(),

  '2024-105': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Lofstrand crutch.</strong></p>
  <p>Soal ini menanyakan tongkat yang paling sesuai untuk pengguna layanan dengan kekuatan genggam menurun.</p>
  <p>Tongkat membantu memperluas kemampuan berjalan, tetapi bentuk tongkat harus sesuai dengan kondisi tubuh. Jika salah memilih, justru bisa menyebabkan jatuh.</p>
  <p>Pada orang dengan kekuatan genggam rendah, tongkat yang seluruh beban tubuhnya bertumpu pada genggaman tangan kurang sesuai.</p>
  <p>Lofstrand crutch memiliki cuff di bagian atas untuk menyangga lengan bawah. Dengan dukungan lengan bawah, pengguna tidak hanya mengandalkan genggaman tangan.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 adalah tongkat T. Tongkat ini sederhana dan cocok untuk orang yang masih cukup mampu berjalan mandiri, tetapi kurang cocok jika kekuatan genggam menurun.</p>
  <p>Pilihan 2 adalah tongkat L. Sama seperti tongkat T, alat ini masih membutuhkan genggaman cukup kuat.</p>
  <p>Pilihan 4 adalah tongkat multi-kaki. Stabilitasnya lebih baik, tetapi beban tetap banyak bertumpu pada tangan sehingga kurang cocok untuk genggaman lemah.</p>
  <p>Pilihan 5 adalah walker cane, alat antara tongkat dan walker. Pengguna perlu menggenggam dan mendorong ke depan, sehingga tidak cocok untuk kekuatan genggam rendah.</p>
  <p>Jadi, untuk genggaman lemah, pilih alat yang <strong>membantu menopang lewat lengan bawah, bukan hanya telapak tangan</strong>.</p>
</section>`.trim(),

  '2024-106': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mendengarkan sambil menyadari tujuan wawancara.</strong></p>
  <p>Soal ini menanyakan hal yang perlu diperhatikan saat介護福祉職 mengumpulkan informasi pada wawancara pertama.</p>
  <p>介護過程 bertujuan mendukung kemandirian dan realisasi diri pengguna layanan.</p>
  <p>Karena itu, pada wawancara,介護福祉職 perlu menggali keluhan, kebutuhan, masalah, dan bantuan yang diharapkan oleh pengguna layanan.</p>
  <p>Informasi memang perlu dikumpulkan dari berbagai sisi, tetapi harus dilakukan dengan tujuan yang jelas, bukan sekadar bertanya secara mekanis.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena menanyakan daftar pertanyaan satu per satu secara cepat bisa terasa kaku dan membuat pengguna sulit bercerita.</p>
  <p>Pilihan 3 salah karena wawancara harus menjaga privasi. Tidak tepat bertanya di hadapan pengguna layanan lain.</p>
  <p>Pilihan 4 salah karena kondisi ekonomi adalah hal pribadi. Pada awal wawancara, membangun kepercayaan lebih penting.</p>
  <p>Pilihan 5 salah karena pendapat keluarga memang penting, tetapi pusat wawancara adalah本人, yaitu pengguna layanan.</p>
  <p>Jadi, wawancara awal harus dilakukan dengan <strong>tujuan jelas, tanpa prasangka, menjaga privasi, dan berpusat pada本人</strong>.</p>
</section>`.trim(),

  '2024-107': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengevaluasi dengan mempertimbangkan kepuasan pengguna layanan.</strong></p>
  <p>Soal ini menanyakan evaluasi dalam介護過程.</p>
  <p>介護過程 berjalan melalui tahap assessment, perencanaan, pelaksanaan, dan evaluasi.</p>
  <p>Evaluasi berarti melihat seberapa jauh tujuan yang sudah ditetapkan tercapai dan apakah dukungan yang diberikan sesuai dengan kehidupan yang diinginkan pengguna.</p>
  <p>Dalam evaluasi, pendapat pengguna layanan, keluarga, dan tingkat kepuasan pengguna juga menjadi sudut pandang penting.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena jika kondisi kehidupan atau kondisi fisik berubah, evaluasi dapat dilakukan lebih cepat, tidak harus menunggu tanggal yang sudah ditetapkan.</p>
  <p>Pilihan 2 salah karena service担当者会議 adalah rapat untuk membahas arah care plan dan berbagi informasi, bukan tempat utama evaluasi介護過程.</p>
  <p>Pilihan 3 salah karena相談支援専門員 mengevaluasi rencana yang ia buat sendiri. Evaluasi介護過程 dilakukan oleh介護福祉職.</p>
  <p>Pilihan 5 salah karena kriteria evaluasi harus ditentukan saat tujuan dibuat, bukan baru saat pelaksanaan berjalan.</p>
  <p>Jadi, evaluasi介護過程 harus melihat <strong>pencapaian tujuan, perubahan kondisi, dan kepuasan pengguna layanan</strong>.</p>
</section>`.trim(),

  '2024-108': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memberikan informasi tentang perubahan kondisi kehidupan pengguna layanan.</strong></p>
  <p>Soal ini menanyakan peran介護福祉職 dalam team approach di fasilitas geriatri rehabilitatif.</p>
  <p>Team approach berarti berbagai profesi bekerja sama untuk memberi dukungan terbaik kepada pengguna layanan.</p>
  <p>Setiap profesi memiliki keahlian berbeda.介護福祉職 adalah profesi yang paling dekat dengan kehidupan sehari-hari pengguna layanan.</p>
  <p>Karena itu,介護福祉職 berperan penting dalam menyampaikan perubahan kehidupan harian, seperti makan, tidur, eliminasi, aktivitas, emosi, interaksi, dan kebiasaan.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena arah dukungan menyeluruh biasanya ditentukan melalui care management oleh介護支援専門員.</p>
  <p>Pilihan 3 salah karena service担当者会議 biasanya diselenggarakan oleh介護支援専門員 atau相談支援専門員.</p>
  <p>Pilihan 4 salah karena instruksi pemeriksaan adalah kewenangan dokter.</p>
  <p>Pilihan 5 salah karena menilai kontribusi profesi lain bukan peran介護福祉職 dalam team approach.</p>
  <p>Kesimpulannya, kekuatan介護福祉職 dalam tim adalah <strong>mengamati kehidupan sehari-hari dan membagikan perubahan yang terlihat</strong>.</p>
</section>`.trim(),

  '2024-109': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Ucapan “anak-anak itu sedang menunggu.”</strong></p>
  <p>Soal ini menanyakan informasi yang paling penting untuk memahami perilaku Aさん setelah klub taishogoto selesai.</p>
  <p>Aさん pernah mengajar taishogoto kepada anak-anak di wilayahnya sampai usia 70 tahun.</p>
  <p>Setelah masuk fasilitas, ia ikut klub taishogoto, bermain, dan mengajari pengguna lain dengan senyum. Aktivitas ini kemungkinan membangkitkan ingatan masa lalu saat ia mengajar anak-anak.</p>
  <p>Ucapan “anak-anak itu sedang menunggu” menunjukkan bahwa Aさん mungkin sedang mengingat atau mencampur masa lalu dengan situasi saat ini.</p>
  <p>Karena itu, untuk memahami perilakunya, informasi paling penting adalah isi ucapannya tersebut.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 kurang tepat karena waktu staf menyapa tidak sepenting isi ucapan Aさん.</p>
  <p>Pilihan 2 salah karena lamanya Aさん bermain tidak menjadi informasi utama untuk memahami perilaku ini.</p>
  <p>Pilihan 4 salah karena jumlah peserta klub tidak berkaitan langsung dengan ucapan dan perasaan Aさん.</p>
  <p>Pilihan 5 salah karena posisi kamar dan elevator bukan inti masalah.</p>
  <p>Jadi, dalam memahami perilaku orang dengan demensia, perhatikan <strong>makna ucapan, riwayat hidup, dan perasaan di balik perilaku</strong>.</p>
</section>`.trim(),

  '2024-110': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memiliki peran untuk mengajarkan taishogoto.</strong></p>
  <p>Soal ini menanyakan arah dukungan baru untuk Aさん.</p>
  <p>Aさん dulu mengajar taishogoto kepada anak-anak. Di fasilitas, ia juga senang ikut klub taishogoto dan mengajari pengguna lain.</p>
  <p>Ucapan “anak-anak itu sedang menunggu” menunjukkan kemungkinan Aさん mencampur ingatan masa lalu dengan keadaan sekarang.</p>
  <p>Karena itu, dukungan yang tepat bukan menghentikan aktivitasnya, tetapi memberi peran yang bermakna di klub taishogoto.</p>
  <p>Jika Aさん memiliki peran mengajarkan taishogoto, pengalaman masa lalunya bisa dihargai dan disambungkan dengan kehidupan sekarang.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena masalah utama bukan hubungan dengan介護職員.</p>
  <p>Pilihan 2 salah karena tidak ada masalah fungsi fisik dalam kasus ini.</p>
  <p>Pilihan 3 salah karena Aさん tidak kehilangan percaya diri bermain. Ia justru aktif dan tersenyum saat bermain dan mengajar.</p>
  <p>Pilihan 4 salah karena menyediakan tempat duduk di depan elevator tidak menyelesaikan kebutuhan psikologis dan peran Aさん.</p>
  <p>Kesimpulannya, dukungan yang baik adalah <strong>menggunakan riwayat hidup dan kemampuan pengguna untuk memberi peran yang berarti</strong>.</p>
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
