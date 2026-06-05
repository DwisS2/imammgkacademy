import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2019-051', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengantar Cさん ke toilet dan mengganti pakaian dalam.</strong></p>
  <p>Cさん memiliki腹圧性尿失禁, yaitu urine mudah keluar saat tekanan perut meningkat, misalnya ketika batuk atau tersedak. Ia juga cenderung sungkan meminta ganti pakaian dalam. Karena kejadian terjadi di ruang makan,介護職 harus menjaga martabat Cさん dan kenyamanan orang sekitar.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Memberitahu bahwa ada bau urine akan membuat Cさん malu, apalagi di ruang makan.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Menanyakan apakah pakaian dalamnya basah juga dapat mempermalukan. Dari bau urine,介護職 sudah perlu bertindak dengan halus.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Menanyakan apakah urine keluar saat tersedak terlalu langsung dan tidak menjaga rasa malu Cさん.</p>
  <p><strong>Pilihan 4 benar.</strong> Mengarahkan ke toilet dengan tenang dan membantu mengganti pakaian dalam adalah respons yang menjaga kebersihan, kenyamanan, dan harga diri Cさん.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Menunggu Cさん meminta sendiri dapat membuat ia terus merasa malu dan tidak nyaman, serta mengganggu suasana makan.</p>
  <p><strong>Intinya:</strong> pada inkontinensia, jangan mempermalukan pengguna. Bertindak cepat, tenang, dan jaga privasi.</p>
</section>`],
  ['2019-052', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Keadaan kesadaran.</strong></p>
  <p>Lansia di rumah mengalami diare berulang selama beberapa hari. Semua informasi seperti jumlah diare, asupan cairan, makanan, dan kondisi kulit memang penting. Namun soal menanyakan yang paling darurat.</p>
  <p><strong>Pilihan 1 benar.</strong> Perubahan kesadaran dapat menunjukkan dehidrasi berat, gangguan elektrolit, atau kondisi serius lain. Ini harus diperiksa paling cepat karena bisa mengancam keselamatan.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Isi makanan penting untuk mencari penyebab diare, tetapi bukan prioritas darurat dibanding kesadaran.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Frekuensi diare penting untuk menilai risiko dehidrasi, tetapi perubahan kesadaran lebih mendesak.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Asupan cairan juga penting, tetapi jika sudah ada gangguan kesadaran, itu tanda bahaya yang harus didahulukan.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Kulit sekitar anus bisa iritasi karena diare, tetapi ini bukan informasi dengan tingkat urgensi tertinggi.</p>
  <p><strong>Intinya:</strong> pada diare berulang, tanda bahaya utama adalah kondisi umum seperti kesadaran, dehidrasi, dan kelemahan berat.</p>
</section>`],
  ['2019-053', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Pisau dicuci dan didisinfeksi sampai bagian batas antara mata pisau dan gagang.</strong></p>
  <p>Untuk menjaga kebersihan lingkungan memasak, alat yang bersentuhan dengan makanan harus dibersihkan dengan benar. Bagian kecil dan celah pada alat dapur mudah menjadi tempat kotoran dan bakteri.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Kain lap tidak cukup hanya dibilas air mengalir. Setelah digunakan, sebaiknya dicuci dengan deterjen dan dikeringkan dengan baik.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Spons setelah mencuci piring harus diperas dan dikeringkan. Membiarkan busa atau air tersisa memudahkan bakteri berkembang.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Talenan bekas ikan atau daging sebaiknya dibilas dulu dengan air untuk menghilangkan kotoran kasar. Jika langsung disiram air panas, protein bisa menggumpal dan kotoran lebih sulit hilang.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Merendam sendok logam dalam pemutih klorin terlalu lama dapat menyebabkan korosi dan berisiko jika pemakaian bahan kimia tidak tepat.</p>
  <p><strong>Pilihan 5 benar.</strong> Pisau memiliki celah di batas mata pisau dan gagang. Bagian ini sering kotor dan harus dibersihkan serta didisinfeksi dengan baik.</p>
  <p><strong>Intinya:</strong> kebersihan dapur bukan hanya permukaan besar. Celah kecil pada pisau, talenan, lap, dan spons juga harus dirawat.</p>
</section>`],
  ['2019-054', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Jenis pyrethroid.</strong></p>
  <p>Dさん memiliki認知症 dan tidak tahu jenis obat anti serangga yang sebelumnya dipakai. Saat memilih防虫剤 untuk orang dengan認知症, keamanan harus diprioritaskan karena ada risiko salah pakai atau tertelan.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Kamper atauしょうのう memiliki toksisitas kuat dan berbahaya jika tertelan.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Naphthalene juga berisiko toksik dan tidak cocok jika ada risiko salah makan atau salah penggunaan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Paradichlorobenzene juga memiliki risiko toksisitas. Pada pengguna dengan認知症, pilihan yang lebih aman perlu dipilih.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Silica gel adalah bahan penyerap kelembapan, bukan obat anti serangga untuk pakaian.</p>
  <p><strong>Pilihan 5 benar.</strong> Pyrethroid relatif lebih rendah toksisitasnya dibanding beberapa bahan防虫剤 lain yang kuat. Karena itu lebih mudah dipilih untuk kondisi ini.</p>
  <p><strong>Intinya:</strong> pada pengguna dengan認知症, pilih bahan rumah tangga yang paling aman dan kurangi risiko tertelan atau salah pakai.</p>
</section>`],
  ['2019-055', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Dikeringkan mendatar di tempat teduh.</strong></p>
  <p>Soal ini menanyakan arti simbol perawatan pakaian. Simbol pengeringan modern menggunakan kotak. Garis di dalam kotak menunjukkan cara menjemur, dan garis miring menunjukkan tempat teduh.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Menjemur gantung di tempat terkena matahari tidak sesuai jika simbol menunjukkan tempat teduh dan pengeringan mendatar.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Tempat teduh benar, tetapi cara menggantung tidak sesuai jika simbol menunjukkan pengeringan mendatar.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Pengeringan mendatar benar, tetapi tempatnya harus teduh, bukan terkena matahari langsung.</p>
  <p><strong>Pilihan 4 benar.</strong> Simbol tersebut berarti pakaian harus dikeringkan mendatar dan di tempat teduh.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Pengering mesin suhu tinggi dapat merusak pakaian jika simbolnya meminta pengeringan alami.</p>
  <p><strong>Intinya:</strong> pada simbol laundry, garis miring berarti teduh, garis horizontal berarti平干し atau dikeringkan mendatar.</p>
</section>`],
  ['2019-056', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menyiapkan lampu kaki.</strong></p>
  <p>Pengguna lansia berjalan dengan tongkat. Di kamar tidur, risiko jatuh paling perlu diperhatikan, terutama saat bangun malam untuk ke toilet atau mengambil sesuatu.</p>
  <p><strong>Pilihan 1 benar.</strong> Lampu kaki membantu pengguna melihat lantai dan posisi kaki saat malam hari. Ini mengurangi risiko tersandung dan jatuh.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Tinggi tempat tidur harus disesuaikan dengan tinggi badan dan kemampuan pengguna. Angka 60 sampai 65 cm tidak bisa diterapkan untuk semua orang.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Kasur yang terlalu lembut membuat tubuh sulit stabil saat berguling atau duduk di tepi tempat tidur.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Futon di lantai belum tentu aman. Bangun dari lantai bisa berat bagi lansia dan berisiko jatuh, tergantung kondisi pengguna.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Mengganti ke tempat tidur khusus介護 bisa diperlukan pada kondisi tertentu, tetapi soal ini lebih menekankan pencegahan jatuh pada pengguna tongkat.</p>
  <p><strong>Intinya:</strong> untuk lansia yang berjalan dengan tongkat, pencahayaan malam dan jalur yang aman sangat penting.</p>
</section>`],
  ['2019-057', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menanyakan bagaimana kehidupan Eさん sebelum masuk fasilitas.</strong></p>
  <p>Eさん lama menjalani peran sebagai caregiver untuk ibu mertua, lalu setelah masuk fasilitas ia merasa tidak tahu harus melakukan apa. Ia sedang beradaptasi dengan perubahan besar dalam hidupnya.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Menyuruh hidup teratur terlalu umum dan tidak menyentuh penyebab kebingungannya.</p>
  <p><strong>Pilihan 2 benar.</strong> Dengan mendengarkan kehidupan sebelum masuk fasilitas,介護職 bisa memahami kebiasaan, peran, minat, dan nilai hidup Eさん. Dari situ dukungan bisa dibuat lebih sesuai.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Memberi tahu jadwal fasilitas bisa membantu nanti, tetapi langkah pertama adalah memahami Eさん terlebih dahulu.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Peran di fasilitas tidak sebaiknya langsung ditentukan sepihak oleh介護職. Harus disesuaikan dengan keinginan dan riwayat hidup Eさん.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Meminta anak datang bisa membantu, tetapi bukan respons pertama terhadap kebingungan Eさん sehari-hari.</p>
  <p><strong>Intinya:</strong> saat pengguna bingung menjalani hidup baru, mulai dari mendengarkan riwayat hidupnya. Dukungan yang baik berangkat dari orangnya, bukan dari jadwal fasilitas.</p>
</section>`],
  ['2019-058', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menjelaskan arah介護 pada fase akhir kehidupan dan memastikan kehendak pengguna.</strong></p>
  <p>Soal ini membahas dukungan bagi pengguna yang ingin tinggal di介護老人福祉施設 sampai akhir hayat. Dalam end-of-life care, kehendak pengguna harus dikonfirmasi dan dihormati.</p>
  <p><strong>Pilihan 1 benar.</strong>介護職 perlu menjelaskan pilihan dan arah perawatan akhir hayat, lalu memastikan apa yang diinginkan pengguna. Ini membantu membuat dukungan sesuai kehendaknya.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Kehendak orang bisa berubah seiring kondisi fisik, mental, dan lingkungan. Tidak tepat hanya mengutamakan keputusan saat masuk fasilitas.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Keluarga penting, tetapi kehendak pengguna sendiri adalah pusat dukungan. Tidak boleh otomatis mengutamakan keluarga.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Jika pengguna tidak bisa memastikan kehendak saat itu, jangan langsung menyerahkan semuanya kepada dokter. Riwayat kehendak terakhir, catatan, dan tim perlu dipertimbangkan.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Kesepakatan penting tentang kehendak akhir hayat harus dicatat secara tertulis dan dibagikan dalam tim, bukan hanya lisan.</p>
  <p><strong>Intinya:</strong> end-of-life care harus berbasis kehendak pengguna, dikonfirmasi berulang, dan dicatat dengan jelas.</p>
</section>`],
  ['2019-059', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Membuat kesempatan untuk mempertahankan posisi duduk.</strong></p>
  <p>Pengguna fase akhir kehidupan yang berbaring sepanjang hari mudah mengalami konstipasi karena aktivitas fisik rendah, posisi tubuh datar, dan gerakan usus menurun. Pencegahan perlu dilakukan dengan cara yang tidak membebani.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Mengurangi cairan dapat memperburuk konstipasi karena feses menjadi lebih keras.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Kompres dingin pada perut bukan tindakan utama untuk mencegah konstipasi.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Menggunakan pencahar atau merangsang rektum secara rutin bukan langkah pencegahan dasar. Itu perlu pertimbangan medis dan kondisi pengguna.</p>
  <p><strong>Pilihan 4 benar.</strong> Posisi duduk membantu kerja gravitasi dan dapat merangsang aktivitas usus. Jika kondisi memungkinkan, duduk sebentar bisa membantu mencegah konstipasi.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Jika melakukan pijat perut untuk konstipasi, arahnya mengikuti usus besar, bukan usus kecil.</p>
  <p><strong>Intinya:</strong> untuk pengguna yang terus berbaring, pencegahan konstipasi dilakukan dengan cairan yang sesuai, posisi duduk bila mampu, dan stimulasi alami yang aman.</p>
</section>`],
  ['2019-060', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menyampaikan kata-kata perhatian dan mendengarkan ceritanya.</strong></p>
  <p>Suami Fさん baru kehilangan istrinya. Ia merasa kesepian, kehilangan teman bicara, tidak ingin memasak, dan tidak bisa tidur. Ini menunjukkan reaksi berduka setelah kehilangan orang yang sangat dekat.</p>
  <p><strong>Pilihan 1 benar.</strong> Respons paling tepat adalah hadir, memberi perhatian, dan mendengarkan perasaannya. Pada masa berduka, orang membutuhkan ruang untuk menyampaikan rasa kehilangan.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Memberi saran agar bisa tidur mungkin berguna nanti, tetapi bukan respons pertama. Perasaannya perlu didengarkan dulu.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Menyarankan makan di luar terlalu cepat dan tidak menjawab rasa kehilangan yang sedang ia rasakan.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Menyuruh fokus pada hobi dapat terasa seperti mengalihkan atau menutup kesedihan.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Mengatakan “semangat” atau “元気を出して” sering kali membuat orang berduka merasa tidak dipahami.</p>
  <p><strong>Intinya:</strong> pada dukungan berduka, jangan terburu-buru menasihati. Dengarkan, akui rasa kehilangan, dan dampingi dengan tenang.</p>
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
console.log(`Updated ${updated} explanations for 2019 batch 051-060.`);
