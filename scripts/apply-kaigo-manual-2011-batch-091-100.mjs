import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2011-091': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 指示されて行った事項は指示者に記載を依頼する。</strong></p>
  <p>Soal ini menanyakan pernyataan yang <strong>tidak tepat</strong> tentang catatan perawatan atau <strong>介護記録</strong>.</p>
  <p>Catatan perawatan harus ditulis oleh orang yang melakukan atau mengamati kejadian tersebut. Orang yang memberi instruksi tidak selalu melihat proses dan hasil pelaksanaannya secara langsung.</p>
  <p><strong>Pilihan 5 tidak tepat</strong> karena tindakan yang dilakukan berdasarkan instruksi tetap harus dicatat oleh petugas yang melaksanakannya, bukan meminta pemberi instruksi untuk menulis semuanya.</p>
  <p>Pilihan 1 tepat karena catatan harus akurat dan ringkas. Catatan yang panjang tetapi tidak jelas justru menyulitkan tim.</p>
  <p>Pilihan 2 tepat karena fakta dan interpretasi harus dibedakan. Misalnya, “makan 1/3 porsi” adalah fakta, sedangkan “sepertinya tidak nafsu makan” adalah interpretasi.</p>
  <p>Pilihan 3 tepat karena catatan harian tidak boleh diberi ruang kosong antarbaris. Ini untuk mencegah penambahan tulisan setelahnya.</p>
  <p>Pilihan 4 tepat karena catatan juga sebaiknya dapat dipahami oleh pengguna jika dibaca. Catatan tidak boleh memakai bahasa yang merendahkan atau membingungkan.</p>
  <p>Jadi, yang tidak tepat adalah meminta pemberi instruksi menulis catatan atas tindakan yang kita lakukan.</p>
</section>`,

  '2011-092': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 転倒の状況</strong></p>
  <p>Fさん baru mengatakan bahwa ia jatuh di kamar mandi. Ia juga berbaring di sofa dan tidak mau bergerak, rambut kotor, janggut memanjang, memakai baju yang sama seperti kunjungan sebelumnya, serta ada obat nyeri dan plester kompres di bawah sofa.</p>
  <p>Dalam asesmen saat ini, hal yang paling mendesak adalah memastikan apakah ada cedera akibat jatuh dan bagaimana kondisi jatuhnya.</p>
  <p><strong>Pilihan 3 benar</strong> karena jatuh dapat menyebabkan patah tulang, nyeri, memar, penurunan kemampuan bergerak, atau risiko jatuh ulang. Ini perlu diprioritaskan sebelum masalah lain.</p>
  <p>Pilihan 1, kondisi cucian, memang perlu diperhatikan karena ada perubahan kebersihan dan pakaian. Namun ini bukan prioritas pertama dibanding kemungkinan cedera.</p>
  <p>Pilihan 2, kondisi mandi, juga penting karena Fさん jatuh di kamar mandi dan kebersihannya menurun. Tetapi sebelum membahas bantuan mandi, situasi jatuh dan dampaknya harus dipastikan dulu.</p>
  <p>Pilihan 4, kondisi tidur, tidak menjadi informasi paling mendesak dalam kasus ini.</p>
  <p>Pilihan 5, kondisi anak perempuan, perlu dipahami sebagai bagian dari kehidupan keluarga, tetapi fokus prioritas saat ini adalah keselamatan dan cedera Fさん.</p>
  <p>Jadi, asesmen pertama harus berfokus pada kondisi jatuh.</p>
</section>`,

  '2011-093': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 事業所のサービス提供責任者に報告した。</strong></p>
  <p>Fさん menunjukkan perubahan kondisi: jatuh di kamar mandi, tidak mau bergerak, kebersihan diri menurun, memakai baju yang sama, dan ada bekas obat nyeri. Ini perlu segera dibagikan kepada pihak yang bertanggung jawab di事業所.</p>
  <p><strong>Pilihan 3 benar</strong> karena訪問介護員 harus melaporkan perubahan kondisi pengguna kepada <strong>サービス提供責任者</strong>. Setelah itu, barulah dilakukan koordinasi dengan care manager atau tim terkait.</p>
  <p>Pilihan 1 kurang tepat karena hanya menyuruh Fさん menunggu kunjungan介護支援専門員 tidak cukup. Petugas harus melapor melalui jalur kerja yang benar.</p>
  <p>Pilihan 2 salah karena訪問介護員 tidak boleh sendiri mengubah isi layanan dari “memasak” menjadi “mandi”. Perubahan layanan harus melalui rencana dan koordinasi yang sesuai.</p>
  <p>Pilihan 4 salah karena perubahan isi介護 bukan langsung diminta ke kantor kota oleh訪問介護員. Jalurnya melalui事業所 dan care manager.</p>
  <p>Pilihan 5 salah karena anak perempuan Fさん memiliki disabilitas intelektual dan situasi keluarga perlu dipahami, bukan langsung “diinstruksikan” untuk membantu pekerjaan rumah.</p>
  <p>Jadi, tindakan paling tepat adalah melaporkan kepadaサービス提供責任者.</p>
</section>`,

  '2011-094': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 石けんをケースに入れて床に置く。</strong></p>
  <p>Soal ini menanyakan nasihat yang <strong>tidak tepat</strong> agar Fさん dapat mandi di rumah dengan aman.</p>
  <p>Fさん pernah jatuh di kamar mandi dan memiliki gangguan berjalan. Karena itu, kamar mandi harus dibuat tidak licin, tidak banyak hambatan, dan mudah digunakan.</p>
  <p><strong>Pilihan 4 tidak tepat</strong> karena meletakkan sabun di lantai, meskipun dalam wadah, dapat menjadi penghalang dan meningkatkan risiko terpeleset atau tersandung.</p>
  <p>Pilihan 1 tepat karena menggunakan papan kayu atau <strong>すのこ</strong> dapat membantu mengurangi perbedaan tinggi atau段差 jika dipasang dengan aman.</p>
  <p>Pilihan 2 tepat karena kursi mandi atau <strong>シャワーチェアー</strong> membantu mandi sambil duduk sehingga lebih stabil.</p>
  <p>Pilihan 3 tepat karena keset kamar mandi yang tidak licin membantu mencegah jatuh.</p>
  <p>Pilihan 5 tepat karena mengurangi perbedaan suhu antara kamar mandi dan ruang ganti dapat mencegah beban tubuh mendadak, terutama pada lansia.</p>
  <p>Jadi, meletakkan sabun di lantai adalah saran yang tidak aman.</p>
</section>`,

  '2011-095': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 妻の悲嘆へのケアはGさんの死後から行う。</strong></p>
  <p>Soal ini menanyakan keterlibatan訪問介護員 kepada istri Gさん yang <strong>tidak tepat</strong>.</p>
  <p>Gさん berada pada fase akhir kehidupan di rumah. Istrinya mulai merasa cemas dan bertanya apakah selama ini ia sudah cukup melakukan yang terbaik.</p>
  <p><strong>Pilihan 3 tidak tepat</strong> karena dukungan terhadap duka atau <strong>悲嘆ケア</strong> tidak dimulai setelah kematian saja. Dukungan sudah perlu diberikan sebelum kematian, saat keluarga mulai merasakan kecemasan, sedih, takut, dan antisipasi kehilangan.</p>
  <p>Pilihan 1 tepat karena melakukan清拭 bersama istri dapat membantu istri merasa tetap terlibat dalam perawatan suaminya.</p>
  <p>Pilihan 2 tepat karena mendengarkan cerita istri tentang kehidupan bersama Gさん membantu menerima perasaan dan menjaga hubungan emosional.</p>
  <p>Pilihan 4 tepat karena istri sudah lanjut usia dan menjadi pendamping utama, sehingga kondisi fisiknya juga harus diperhatikan.</p>
  <p>Pilihan 5 tepat karena hubungan yang membuat istri bisa berkonsultasi kapan saja sangat penting dalam perawatan terminal di rumah.</p>
  <p>Jadi, dukungan duka harus dimulai sejak proses menjelang kematian, bukan menunggu setelah meninggal.</p>
</section>`,

  '2011-096': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 訪問看護師に頼んで今の状況や対応について説明してもらう。</strong></p>
  <p>Istri Gさん berkata bahwa ia tidak bisa tidur karena takut jika napas suaminya berhenti. Ini menunjukkan kecemasan kuat terhadap proses menjelang kematian.</p>
  <p>Dalam situasi terminal, keluarga perlu mendapatkan penjelasan yang benar tentang kondisi sekarang, tanda-tanda yang mungkin terjadi, dan apa yang harus dilakukan jika perubahan terjadi.</p>
  <p><strong>Pilihan 1 benar</strong> karena訪問看護師 memiliki keahlian medis untuk menjelaskan kondisi Gさん dan langkah respons yang sesuai.訪問介護員 perlu bekerja sama dengan訪問看護師.</p>
  <p>Pilihan 2 salah karena mengatakan “lebih berusaha agar tidak menyesal” dapat menambah beban dan rasa bersalah istri.</p>
  <p>Pilihan 3 kurang tepat karena langsung menyarankan rawat inap bertentangan dengan harapan Gさん dan istrinya untuk menjalani akhir hayat di rumah.</p>
  <p>Pilihan 4 salah karena “tidak perlu khawatir” menyangkal kecemasan istri dan tidak memberi informasi nyata.</p>
  <p>Pilihan 5 kurang tepat karena langsung menyarankan obat tidur tidak menyelesaikan sumber kecemasan. Penjelasan dan dukungan emosional lebih dulu diperlukan.</p>
  <p>Jadi, dukungan terbaik adalah menghubungkan istri dengan訪問看護師 agar mendapat penjelasan yang jelas.</p>
</section>`,

  '2011-097': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 口唇が乾燥していたため、ガーゼで湿らせた。</strong></p>
  <p>Gさん berada pada fase sangat akhir kehidupan. Kesadarannya menurun, tubuh makin kurus, napas berkurang, dan muncul apnea. Pada fase ini, perawatan berfokus pada kenyamanan.</p>
  <p><strong>Pilihan 4 benar</strong> karena bibir yang kering dapat membuat tidak nyaman. Melembapkan bibir dengan kasa yang dibasahi adalah perawatan sederhana dan tepat.</p>
  <p>Pilihan 1 kurang tepat karena mengubah posisi setiap satu jam dapat menjadi beban besar bagi orang yang mendekati akhir hayat. Perubahan posisi tetap perlu, tetapi harus disesuaikan dengan kenyamanan dan kondisi, bekerja sama dengan perawat.</p>
  <p>Pilihan 2 salah karena napas rahang bawah atau <strong>下顎呼吸</strong> adalah tanda penting menjelang kematian. Tidak cukup hanya “melihat keadaan”; perlu segera berkoordinasi dengan訪問看護師.</p>
  <p>Pilihan 3 salah karena meletakkan bantal donat kecil di bawah tumit dapat meningkatkan tekanan lokal dan berisiko menimbulkan luka tekan.</p>
  <p>Pilihan 5 salah karena justru istri perlu diberi kesempatan untuk berada di dekat Gさん jika ia menginginkannya. Menjauhkan keluarga bukan dukungan yang tepat.</p>
  <p>Jadi, perawatan yang sesuai pada fase ini adalah menjaga kenyamanan, termasuk melembapkan bibir yang kering.</p>
</section>`,

  '2011-098': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 「泣きたいほどつらいのですね」</strong></p>
  <p>Hさん baru pertama kali mengalami inkontinensia setelah masuk fasilitas. Ia merasa sangat terpukul dan menangis. Dalam situasi ini, respons yang dibutuhkan adalah empati.</p>
  <p><strong>Pilihan 2 benar</strong> karena kalimat ini menerima dan mencerminkan perasaan Hさん: “Sampai ingin menangis, berarti ini sangat berat bagi Anda.” Ini menunjukkan介護職 memahami rasa sedih dan malu yang dirasakan pengguna.</p>
  <p>Pilihan 1 salah karena meremehkan perasaan Hさん. Bagi Hさん, kejadian ini sangat berarti.</p>
  <p>Pilihan 3 salah karena langsung menyuruh bersemangat. Ini bisa terasa menekan dan tidak menerima kesedihan saat itu.</p>
  <p>Pilihan 4 kurang tepat karena fokusnya berpindah ke perasaan介護職, bukan perasaan Hさん.</p>
  <p>Pilihan 5 salah karena mengatakan “semua orang juga sama” dapat membuat Hさん merasa perasaannya tidak dianggap.</p>
  <p>Jadi, suara yang paling empatik adalah menerima kesedihannya terlebih dahulu.</p>
</section>`,

  '2011-099': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Hさんと一緒に今後の対応を考える。</strong></p>
  <p>Hさん selama ini mandiri dalam transfer dan eliminasi. Kejadian inkontinensia pertama membuatnya sangat terpukul.</p>
  <p>Dukungan paling penting bukan langsung mengambil alih, tetapi menjaga harga diri Hさん dan melibatkan Hさん dalam memikirkan langkah berikutnya.</p>
  <p><strong>Pilihan 5 benar</strong> karena介護職 perlu berdiskusi bersama Hさん tentang penyebab kemungkinan, waktu ke toilet, lingkungan, penggunaan obat tidur, dan dukungan yang membuatnya tetap aman serta tetap mandiri.</p>
  <p>Pilihan 1 kurang tepat karena langsung menyarankan popok dapat melukai harga diri Hさん dan terlalu cepat membatasi kemandiriannya.</p>
  <p>Pilihan 2 salah karena membatasi cairan dapat menyebabkan dehidrasi dan masalah kesehatan lain.</p>
  <p>Pilihan 3 mungkin dapat dipertimbangkan dalam situasi tertentu, tetapi tidak boleh langsung diputuskan tanpa berdiskusi dengan Hさん dan menilai penyebab.</p>
  <p>Pilihan 4 salah karena melarang Hさん pergi sendiri ke toilet dapat mengurangi kemandirian dan rasa percaya dirinya. Yang perlu dilakukan adalah menilai risiko dan mencari cara aman.</p>
  <p>Jadi, dukungan utama adalah memikirkan langkah ke depan bersama Hさん.</p>
</section>`,

  '2011-100': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 行事の司会進行を依頼する。</strong></p>
  <p>Soal ini menanyakan dukungan kehidupan untuk Hさん yang <strong>tidak tepat</strong>.</p>
  <p>Hさん baru kehilangan teman dekat, mulai minum obat tidur, mengalami penurunan penglihatan dan kekuatan kaki, lalu pertama kali mengalami inkontinensia. Kondisi psikologisnya sedang rapuh.</p>
  <p><strong>Pilihan 5 tidak tepat</strong> karena meminta Hさん menjadi pembawa acara kegiatan dapat menjadi beban besar, terutama saat ia sedang sedih dan kehilangan kepercayaan diri.</p>
  <p>Pilihan 1 tepat karena mengajak berjalan-jalan dapat membantu perubahan suasana, aktivitas ringan, dan menjaga fungsi tubuh, tentu sesuai kondisi fisiknya.</p>
  <p>Pilihan 2 tepat karena merendam kaki atau <strong>足浴</strong> dapat memberi rasa nyaman, relaksasi, dan membantu tidur.</p>
  <p>Pilihan 3 tepat karena mendengarkan Hさん dengan perlahan penting untuk menerima perasaan sedih dan malu.</p>
  <p>Pilihan 4 tepat karena Hさん suka bernyanyi dan sosial. Menikmati lagu yang disukai dapat mendukung suasana hati dan rasa dirinya.</p>
  <p>Jadi, yang tidak sesuai adalah memberi peran besar sebagai pembawa acara saat kondisi mentalnya belum siap.</p>
</section>`
};

let updated = 0;
for (const question of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations in ${file}`);
