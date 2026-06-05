import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = {
  '2009-081': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mandi dengan air hangat suam-suam kuku sebelum tidur.</strong></p>
  <p>Untuk tidur malam yang nyaman, tubuh dan pikiran perlu dibuat rileks tanpa memberi rangsangan berlebihan.</p>
  <p><strong>Pilihan 3 benar.</strong> Mandi dengan air hangat yang tidak terlalu panas sebelum tidur membantu relaksasi dan membuat saraf parasimpatis lebih dominan, sehingga tidur lebih mudah.</p>
  <p>Pilihan 1 salah. Teh Jepang pekat mengandung kafein yang dapat mengganggu tidur.</p>
  <p>Pilihan 2 salah. Makan sebelum tidur membuat lambung bekerja aktif dan dapat mengganggu tidur, bahkan meningkatkan risiko refluks.</p>
  <p>Pilihan 4 salah. Lampu yang terlalu terang tidak baik, tetapi terlalu gelap juga berisiko, terutama jika lansia perlu ke toilet malam hari.</p>
  <p>Pilihan 5 salah. Kasur yang terlalu lembut dapat membebani pinggang dan mengganggu tidur. Kasur yang agak stabil lebih baik.</p>
</section>`,
  '2009-082': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Lengan sisi sakit → lengan sisi sehat → kepala.</strong></p>
  <p>Prinsip berpakaian pada pengguna dengan hemiplegia adalah <strong>脱健着患</strong>, yaitu saat melepas mulai dari sisi sehat, saat memakai mulai dari sisi sakit.</p>
  <p><strong>Pilihan 3 benar.</strong> Saat memakai baju kaus/atasan yang dimasukkan dari kepala, lengan sisi麻痺 dimasukkan dulu karena sisi itu sulit digerakkan. Setelah itu lengan sehat, lalu kepala.</p>
  <p>Jika kepala dimasukkan lebih dulu, pengguna harus memaksa lengan bergerak dalam posisi sempit. Ini dapat menimbulkan nyeri atau kesulitan.</p>
  <p>Jadi, untuk memakai: mulai dari sisi sakit. Untuk melepas: mulai dari sisi sehat.</p>
</section>`,
  '2009-083': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Hindari mandi saat perut kosong.</strong></p>
  <p>Mandi memberi beban pada tubuh, terutama sirkulasi, pencernaan, dan jantung. Waktu mandi perlu dipilih dengan aman.</p>
  <p><strong>Pilihan 4 benar.</strong> Mandi saat perut kosong dapat menyebabkan rasa tidak nyaman karena asam lambung, sedangkan mandi saat terlalu kenyang dapat mengganggu pencernaan. Karena itu mandi sekitar 1 jam sebelum/sesudah makan sebaiknya dihindari.</p>
  <p>Pilihan 1 salah. Suhu air pertama-tama dicek oleh介護者, lalu pengguna dapat mengecek dengan tangan. Jangan langsung menyiram bahu.</p>
  <p>Pilihan 2 salah. Pada pengguna hipertensi, berendam lama meski air hangat suam-suam kuku tetap dapat membebani jantung.</p>
  <p>Pilihan 3 salah. Pada pengguna hemiplegia, masuk bak mandi pada prinsipnya dari sisi sehat.</p>
  <p>Pilihan 5 salah. Setelah mandi, air tubuh harus segera dikeringkan agar pengguna tidak kedinginan.</p>
</section>`,
  '2009-084': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. A salah, B benar, C benar, D salah.</strong></p>
  <p>Soal ini membahas penggunaan botol air panas karet untuk menjaga kehangatan.</p>
  <p><strong>A salah.</strong> Suhu air sekitar 80 derajat terlalu panas. Suhu yang sesuai sekitar 70 derajat, dan tetap harus memakai penutup.</p>
  <p><strong>B benar.</strong> Botol air panas tidak boleh ditempelkan langsung ke tubuh karena dapat menyebabkan luka bakar suhu rendah. Gunakan cover atau bungkus handuk.</p>
  <p><strong>C benar.</strong> Udara di dalam wadah perlu dikeluarkan agar tidak mengembang dan membuat tutup mudah lepas.</p>
  <p><strong>D salah.</strong> Jangan gunakan pada bagian tubuh yang mengalami gangguan sensasi. Pengguna mungkin tidak merasakan panas dan dapat mengalami luka bakar tanpa sadar.</p>
  <p>Jadi, urutannya A salah, B benar, C benar, D salah.</p>
</section>`,
  '2009-085': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Saat mengubah posisi ke miring, kedua lutut ditumpuk.</strong></p>
  <p>Soal ini menanyakan tindakan yang tidak tepat untuk pencegahan dekubitus.</p>
  <p><strong>Pilihan 4 tidak tepat.</strong> Jika kedua lutut ditumpuk, tulang lutut saling menekan. Karena area lutut sedikit jaringan lemak, tekanan lama dapat mengganggu aliran darah dan menimbulkan luka tekan.</p>
  <p>Pilihan 1 tepat. Walaupun memakai kasur udara elektrik, perubahan posisi tetap diperlukan sesuai kondisi.</p>
  <p>Pilihan 2 tepat. Pada pengguna popok, popok basah harus segera diganti agar kulit tetap bersih dan tidak lembap.</p>
  <p>Pilihan 3 tepat. Posisi tubuh yang sama terlalu lama meningkatkan tekanan pada area tertentu.</p>
  <p>Pilihan 5 tepat. Saat duduk di kursi roda, mencegah tubuh melorot membantu mengurangi gesekan dan tekanan.</p>
</section>`,
  '2009-086': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Ujung botol tetes mata jangan menyentuh bulu mata.</strong></p>
  <p>Saat membantu pengguna meneteskan obat mata, kebersihan dan dosis harus diperhatikan.</p>
  <p><strong>Pilihan 4 benar.</strong> Jika ujung botol menyentuh bulu mata atau mata, bakteri dapat masuk ke botol atau mata, sehingga risiko infeksi meningkat.</p>
  <p>Pilihan 1 salah. Tetes lebih banyak tidak berarti efek lebih kuat. Biasanya 1-2 tetes cukup sesuai instruksi.</p>
  <p>Pilihan 2 salah. Kotoran mata mengandung banyak bakteri, sehingga perlu dibersihkan dengan cara yang aman.</p>
  <p>Pilihan 3 salah. Obat tidak diteteskan langsung ke bola mata. Biasanya diteteskan ke kantong kelopak bawah.</p>
  <p>Pilihan 5 salah. Jika ada beberapa obat mata, beri jarak sekitar 5 menit atau sesuai instruksi agar obat sebelumnya tidak tercuci.</p>
</section>`,
  '2009-087': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menganjurkan agar mengikuti instruksi介護支援専門員.</strong></p>
  <p>Soal ini menanyakan dukungan yang tidak tepat saat lansia memilih alat bantu kesejahteraan.</p>
  <p><strong>Pilihan 5 tidak tepat.</strong> ケアマネジャー tidak “memerintah” pengguna untuk memilih alat. Pemilihan alat harus dilakukan melalui konsultasi dengan pengguna, keluarga, ahli, dan mempertimbangkan tujuan serta lingkungan.</p>
  <p>Pilihan 1 tepat. Alat harus cocok dengan tujuan penggunaan, kemampuan pengguna, dan fungsi alat.</p>
  <p>Pilihan 2 tepat. Alat yang terlalu rumit dan sulit dirawat/dioperasikan sebaiknya dihindari.</p>
  <p>Pilihan 3 tepat. Sistem pinjam/sewa alat juga perlu dipertimbangkan agar pengguna bisa mencoba dan menyesuaikan kebutuhan.</p>
  <p>Pilihan 4 tepat. Lingkungan penggunaan seperti rumah, lebar pintu, lantai, dan ruang gerak harus diperhatikan.</p>
</section>`,
  '2009-088': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Tidak dapat menyampaikan keinginan buang air kecil dengan baik sehingga urine keluar.</strong></p>
  <p>Inkontinensia fungsional terjadi ketika fungsi kandung kemih sebenarnya tidak bermasalah, tetapi pengguna gagal ke toilet karena hambatan gerak, kognitif, komunikasi, atau lingkungan.</p>
  <p><strong>Pilihan 3 benar.</strong> Jika pengguna tidak dapat menyampaikan rasa ingin buang air kecil, urine bisa keluar sebelum bantuan datang. Ini termasuk inkontinensia fungsional.</p>
  <p>Pilihan 1 dan 4 lebih dekat dengan urge incontinence, yaitu rasa ingin kencing kuat dan tidak tertahan.</p>
  <p>Pilihan 2 tidak menjelaskan fungsi eliminasi atau hambatan komunikasi; situasinya tidak cukup tepat sebagai definisi inkontinensia fungsional.</p>
  <p>Pilihan 5 lebih mengarah ke inkontinensia tanpa sensasi atau gangguan fungsi kandung kemih/saraf.</p>
</section>`,
  '2009-089': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. A dan D.</strong></p>
  <p>Kasus ini tentang dugaan infeksi norovirus di fasilitas. Norovirus menimbulkan muntah dan diare, serta dapat menular lewat makanan, feses, muntahan, dan kontak lingkungan.</p>
  <p><strong>A benar.</strong> Kondisi buang air besar perlu dicek karena diare adalah gejala utama dan juga sumber penularan.</p>
  <p><strong>D benar.</strong> Isi makanan perlu dicek karena norovirus dapat menular melalui makanan, misalnya makanan laut tertentu atau makanan yang terkontaminasi.</p>
  <p>B kurang prioritas sebagai item konfirmasi utama karena mandi bukan gejala utama norovirus.</p>
  <p>C kurang prioritas sebagai item utama dibanding diare dan makanan. Tidur dapat berubah karena sakit, tetapi bukan fokus awal penyelidikan norovirus.</p>
  <p>Jadi, konfirmasi awal yang tepat adalah排便状況 dan食事内容.</p>
</section>`,
  '2009-090': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. B dan C.</strong></p>
  <p>Untuk mencegah penyebaran norovirus, fokus utama adalah kebersihan tangan, isolasi, dan pembersihan muntahan/feses dengan disinfektan yang tepat.</p>
  <p><strong>B benar.</strong> Cuci tangan adalah dasar pencegahan infeksi. Setelah menangani muntahan atau feses, tangan harus dicuci dengan sabun meskipun memakai sarung tangan.</p>
  <p><strong>C benar.</strong> Gさん perlu dipisahkan di ruang istirahat/isolasi untuk mencegah penularan sekunder selama periode risiko.</p>
  <p>A salah. Mandi setiap hari tidak tepat saat norovirus. Jika perlu mandi, gunakan shower atau jadwalkan terakhir agar tidak menular ke pengguna lain.</p>
  <p>D salah. Sabun terbalik/逆性石けん tidak efektif untuk norovirus. Natrium hipoklorit lebih efektif untuk muntahan dan permukaan terkontaminasi.</p>
  <p>Jadi, kombinasi yang tepat adalah B dan C.</p>
</section>`,
  '2009-091': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memberikan vaksin kepada penghuni.</strong></p>
  <p>Soal ini menanyakan penjelasan yang salah dalam rapat keluarga saat norovirus menyebar di fasilitas.</p>
  <p><strong>Pilihan 5 salah, sehingga menjadi jawaban benar.</strong> Vaksin norovirus belum tersedia sebagai tindakan pencegahan umum pada kondisi ini. Karena itu tidak tepat menjelaskan bahwa penghuni akan divaksin.</p>
  <p>Pilihan 1 tepat. Keluarga perlu diberi penjelasan tentang kemungkinan penyebab dan kondisi fasilitas saat ini.</p>
  <p>Pilihan 2 tepat. Norovirus bisa menyebar ke unit lain, terutama jika ada kontak bersama atau kegiatan gabungan.</p>
  <p>Pilihan 3 tepat. Pada lansia, dehidrasi dan perburukan kondisi dapat membuat infeksi menjadi berat.</p>
  <p>Pilihan 4 tepat. Saat kunjungan, masker dan tindakan kebersihan diperlukan untuk mencegah penularan.</p>
</section>`,
  '2009-092': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. A dan B.</strong></p>
  <p>Kさん ingin sebisa mungkin melakukan hal sendiri dan masih memiliki kemampuan mandiri, tetapi takut jatuh saat mandi. Dukungan harus menjaga kemandirian sambil mengurangi risiko.</p>
  <p><strong>A benar.</strong> Shower chair membantu Kさん mandi dengan lebih aman di rumah karena dapat duduk saat mandi dan mengurangi risiko jatuh.</p>
  <p><strong>B benar.</strong> Menganjurkan mandi di day care/day rehab juga tepat karena ada lingkungan dan staf yang lebih aman, sambil tetap memenuhi kebutuhan kebersihan.</p>
  <p>C kurang prioritas.清拭 oleh訪問介護員 lebih cocok jika pengguna tidak bisa mandi. Kさん belum sampai tahap itu.</p>
  <p>D kurang prioritas.介護予防訪問入浴介護 untuk orang yang sulit mandi di bak rumah. Kさん masih bisa didukung dengan alat dan layanan yang lebih ringan.</p>
  <p>Jadi, bantuan yang paling sesuai keinginan dan kemampuan Kさん adalah A dan B.</p>
</section>`,
  '2009-093': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. A salah, B benar, C benar, D benar.</strong></p>
  <p>Kさん kadang tidak sempat ke toilet, tetapi masih memiliki rasa ingin buang air. Dukungan harus mencari penyebab dan menjaga kemandirian.</p>
  <p><strong>A salah.</strong> Karena Kさん masih memiliki尿意/便意, tidak tepat langsung menyarankan popok. Ini bisa menurunkan harga diri dan kemandirian.</p>
  <p><strong>B benar.</strong> Mengamati pola buang air kecil membantu membuat jadwal ke toilet sebelum terlambat.</p>
  <p><strong>C benar.</strong> Jika penyebabnya penyakit atau gangguan medis, konsultasi dengan tenaga medis dapat membantu menemukan terapi.</p>
  <p><strong>D benar.</strong> Jika penyebabnya takut jatuh atau sulit bergerak, pemasangan pegangan di koridor dan toilet perlu dibicarakan.</p>
  <p>Jadi, urutannya A salah, B benar, C benar, D benar.</p>
</section>`,
  '2009-094': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. A benar, B salah, C benar, D salah.</strong></p>
  <p>Tujuan dukungan Kさん adalah mempertahankan dan memperluas kehidupan sosialnya tanpa mengabaikan keselamatan.</p>
  <p><strong>A benar.</strong> Masalah utama yang membatasi aktivitasnya adalah kaki mulai tidak stabil. Latihan kekuatan tungkai dapat membantu mobilitas.</p>
  <p><strong>B salah.</strong> Pusat perbelanjaan perlu naik bus dan Kさん sedang cemas terhadap berjalan. Menganjurkan pergi sendiri tidak aman.</p>
  <p><strong>C benar.</strong> Kさん punya teman dekat. Mendorong kesempatan berinteraksi, misalnya mengundang teman ke rumah atau bertemu aman, dapat menjaga motivasi sosial.</p>
  <p><strong>D salah.</strong> Anak perempuan tinggal di prefektur lain dan bekerja. Meminta menambah kunjungan dapat menjadi beban keluarga, sehingga bukan solusi utama.</p>
  <p>Jadi, kombinasi yang benar adalah A benar, B salah, C benar, D salah.</p>
</section>`,
  '2009-095': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. A benar, B salah, C benar, D salah.</strong></p>
  <p>Mさん hidup di rumah setelah stroke dan memiliki beberapa risiko yang perlu dinilai.</p>
  <p><strong>A benar.</strong> Tubuh sering melorot ke kanan saat duduk di kursi roda, sehingga ada risiko jatuh atau posisi tidak stabil.</p>
  <p><strong>B salah.</strong> Ia kadang pergi berjalan-jalan dengan istri menggunakan kursi roda, sehingga belum dapat dinilai sebagai keadaan hikikomori/terkurung di rumah sepenuhnya.</p>
  <p><strong>C benar.</strong> Ia mulai sering tersedak dan pernah flu sebulan lalu. Ini menunjukkan risiko pneumonia aspirasi.</p>
  <p><strong>D salah.</strong> Ia masih membaca koran dan memiliki keinginan jelas untuk ke toilet. Tidak ada informasi cukup untuk menilai penurunan kognitif.</p>
  <p>Jadi, urutannya A benar, B salah, C benar, D salah.</p>
</section>`,
  '2009-096': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Postur saat makan buruk.</strong></p>
  <p>Mさん sering tersedak saat makan dan tubuhnya sering melorot ke kanan di kursi roda. Postur makan sangat memengaruhi kemampuan menelan.</p>
  <p><strong>Pilihan 5 benar.</strong> Jika posisi duduk tidak stabil, dagu terangkat, atau tubuh miring, makanan/minuman lebih mudah masuk ke jalan napas dan menyebabkan tersedak.</p>
  <p>Pilihan 1 tidak didukung kasus. Tidak ada informasi bahwa makanan yang tidak disukai menjadi penyebab tersedak.</p>
  <p>Pilihan 2 tidak langsung menyebabkan tersedak. Asupan kalori rendah bisa menjadi masalah gizi, tetapi bukan faktor utama yang tertulis.</p>
  <p>Pilihan 3 salah. Satu suapan yang terlalu sedikit bukan penyebab umum tersedak. Justru satu suapan terlalu banyak dapat meningkatkan risiko.</p>
  <p>Pilihan 4 kurang tepat. Ia pernah flu sebulan lalu, tetapi saat ini kondisi stabil. Petunjuk paling kuat adalah posisi makan yang buruk.</p>
</section>`,
  '2009-097': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Karena memikirkan keseimbangan gizi.</strong></p>
  <p>Soal ini menanyakan alasan yang tidak tepat untuk perilaku Mさん mengurangi makan dan minum.</p>
  <p><strong>Pilihan 2 tidak tepat.</strong> Mengurangi jumlah makan dan minum tidak berhubungan dengan memperbaiki keseimbangan gizi. Justru dapat menyebabkan kekurangan gizi dan dehidrasi.</p>
  <p>Pilihan 1 bisa menjadi alasan yang mungkin, karena Mさん mungkin ingin menurunkan berat badan agar istri lebih mudah membantu.</p>
  <p>Pilihan 3 bisa menjadi alasan yang mungkin. Ia mengatakan merasa bersalah kepada istri, sehingga mungkin mencoba mengurangi beban istri.</p>
  <p>Pilihan 4 bisa menjadi alasan yang mungkin. Mengurangi minum dapat dianggapnya sebagai cara mengurangi frekuensi toilet, meski ini tidak tepat secara kesehatan.</p>
  <p>Pilihan 5 bisa menjadi alasan yang mungkin. Jika frekuensi toilet berkurang, ia mungkin berharap istri dan dirinya bisa tidur lebih lama.</p>
</section>`,
  '2009-098': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Motif bunuh diri paling banyak adalah masalah kesehatan.</strong></p>
  <p>Soal ini berdasarkan hasil survei tentang bunuh diri.</p>
  <p><strong>Pilihan 4 benar.</strong> Dalam data yang dimaksud, motif paling banyak berkaitan dengan masalah kesehatan, termasuk penyakit fisik dan mental.</p>
  <p>Pilihan 1 salah. Jumlah kematian bunuh diri saat itu sekitar 30.000 per tahun, bukan lebih dari 100.000.</p>
  <p>Pilihan 2 salah. Kematian akibat pneumonia lebih dari 100.000 per tahun, sehingga lebih banyak daripada bunuh diri.</p>
  <p>Pilihan 3 salah. Angka bunuh diri berbeda antar prefektur; ada variasi regional.</p>
  <p>Pilihan 5 salah. Angka bunuh diri laki-laki jauh lebih tinggi daripada perempuan.</p>
</section>`,
  '2009-099': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Berdasarkan hubungan pelaku, kekerasan oleh anak laki-laki paling banyak.</strong></p>
  <p>Soal ini membahas data tentang kekerasan terhadap lansia.</p>
  <p><strong>Pilihan 1 benar.</strong> Dalam data survei yang dimaksud, pelaku paling banyak adalah anak laki-laki.</p>
  <p>Pilihan 2 salah. Jenis kekerasan yang paling banyak adalah kekerasan fisik, bukan psikologis.</p>
  <p>Pilihan 3 salah. Korban lebih banyak perempuan daripada laki-laki.</p>
  <p>Pilihan 4 salah. Berdasarkan jenis rumah tangga, yang tinggi bukan pasangan lansia saja, tetapi banyak kasus terjadi pada lansia yang tinggal bersama anak belum menikah.</p>
  <p>Pilihan 5 salah. Pelapor/konsultan paling banyak bukan民生委員, melainkan介護支援専門員, keluarga/kerabat, atau polisi dalam data yang dijelaskan.</p>
</section>`,
  '2009-100': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Hipotensi ortostatik → tirah baring/istirahat di tempat tidur.</strong></p>
  <p>Soal ini menanyakan pasangan kondisi yang mudah terjadi pada lansia tirah baring dan pencegahannya yang tidak tepat.</p>
  <p><strong>Pilihan 1 tidak tepat.</strong> Hipotensi ortostatik justru dapat terjadi karena terlalu lama berbaring. Pencegahannya adalah membiasakan tubuh secara bertahap, misalnya menaikkan kepala tempat tidur 30, 60, lalu 90 derajat, latihan duduk, dan mengurangi waktu tirah baring sesuai kondisi.</p>
  <p>Pilihan 2 tepat.尖足 atau foot drop dicegah dengan latihan rentang gerak sendi dan posisi kaki yang baik.</p>
  <p>Pilihan 3 tepat. Pneumonia aspirasi dapat dicegah dengan口腔ケア karena kebersihan mulut mengurangi bakteri yang masuk ke saluran napas.</p>
  <p>Pilihan 4 tepat. Infeksi saluran kemih dapat dicegah dengan asupan cairan yang cukup, selama tidak ada pembatasan medis.</p>
  <p>Pilihan 5 tepat. Konstipasi dapat dibantu dengan pijat perut, gerak, cairan, dan serat sesuai kondisi.</p>
</section>`,
};

let updated = 0;
for (const question of data) {
  if (explanations[question.id]) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations in ${filePath}`);
