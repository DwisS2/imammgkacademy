import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = {
  '2009-101': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. “Iya, tidak apa-apa. Anda boleh tetap di sini.”</strong></p>
  <p>Pengguna dengan demensia berkali-kali bertanya “Apakah saya boleh berada di sini?” Ini menunjukkan rasa tidak aman atau cemas.</p>
  <p><strong>Pilihan 3 benar.</strong> Jawaban ini menerima kecemasan pengguna dan memberi rasa aman tanpa memaksa. Kalimat “tidak apa-apa” dan “boleh di sini” membantu menenangkan.</p>
  <p>Pilihan 1 salah. Menunda untuk mendengar nanti dapat membuat kecemasannya tetap tinggi.</p>
  <p>Pilihan 2 kurang tepat karena “diam di sini” terasa seperti perintah.</p>
  <p>Pilihan 4 tidak sesuai karena pengguna tidak mengatakan ingin pergi ke suatu tempat; inti masalahnya adalah rasa tidak aman.</p>
  <p>Pilihan 5 salah. Melarang bertanya berulang dapat membuat pengguna merasa disalahkan dan makin cemas.</p>
</section>`,
  '2009-102': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Saat melewati jalan sempit,介助者 mengarahkan dari depan dengan membawa lengannya ke belakang.</strong></p>
  <p>Dalam pendampingan jalan untuk orang dengan hambatan penglihatan,介助者 berjalan setengah langkah di depan dan pengguna memegang bagian atas siku/lengan介助者.</p>
  <p><strong>Pilihan 5 benar.</strong> Saat jalan sempit,介助者 memindahkan lengannya ke belakang agar pengguna dapat berjalan tepat di belakangnya dan melewati ruang sempit dengan aman.</p>
  <p>Pilihan 1 salah. Saat melewati selokan atau celah,介助者 tetap lebih dulu untuk memberi petunjuk.</p>
  <p>Pilihan 2 salah. Saat melewati pintu,介助者 tidak membiarkan pengguna lewat lebih dulu tanpa panduan.</p>
  <p>Pilihan 3 salah. Saat mengarahkan ke kursi, pengguna sebaiknya menyentuh sandaran kursi, bukan kaki kursi.</p>
  <p>Pilihan 4 salah. Saat naik tangga,介助者 berjalan di depan, bukan di belakang pengguna.</p>
</section>`,
  '2009-103': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Semakin sering berbicara di tempat berkumpul.</strong></p>
  <p>Soal ini menanyakan tanda yang tidak tepat sebagai gejala gangguan pendengaran lansia.</p>
  <p><strong>Pilihan 4 tidak tepat.</strong> Lansia dengan gangguan pendengaran biasanya justru lebih sedikit berbicara dalam kelompok karena sulit mengikuti percakapan dan takut salah tangkap.</p>
  <p>Pilihan 1 tepat sebagai tanda. Volume TV yang makin keras sering terjadi karena pendengaran menurun.</p>
  <p>Pilihan 2 tepat. Suara dari belakang lebih sulit ditangkap, sehingga pengguna tidak menoleh.</p>
  <p>Pilihan 3 tepat. Karena salah dengar, jawaban atau ucapan bisa tidak nyambung.</p>
  <p>Pilihan 5 tepat. Tinnitus atau telinga berdenging sering menyertai gangguan pendengaran.</p>
</section>`,
  '2009-104': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. A salah, B salah, C benar, D salah.</strong></p>
  <p>Soal ini membahas dukungan bagi orang dengan gangguan mental.</p>
  <p><strong>A salah.</strong> Mendengar pengalaman perawatan atau療養 masa lalu penting untuk memahami pengguna, termasuk pengalaman yang membuatnya takut atau tidak nyaman.</p>
  <p><strong>B salah.</strong> Saat pengguna merasa berat atau sakit secara mental, jangan hanya menyuruh kuat dan tidak mengeluh. Yang penting adalah membangun hubungan agar ia bisa mengungkapkan keluhannya.</p>
  <p><strong>C benar.</strong> Jika pengguna menyampaikan kecemasan, ketakutan, atau waham persekusi, terima dulu sebagai realitas yang dialami oleh orang tersebut. Tidak berarti kita membenarkan isi waham, tetapi kita menerima perasaannya.</p>
  <p><strong>D salah.</strong> Jika pengguna tidak ingin minum obat, jangan mengatakan boleh tidak minum. Penghentian obat dapat memperburuk gejala. Dorong pengguna menyampaikan alasan kepada dokter dan berkonsultasi.</p>
  <p>Jadi, urutannya A salah, B salah, C benar, D salah.</p>
</section>`,
  '2009-105': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. A salah, B salah, C benar, D benar.</strong></p>
  <p>Soal ini membahas dukungan kepada keluarga yang merawat pengguna layanan rumah.</p>
  <p><strong>A salah.</strong> Walaupun keluarga mengatakan “介護 bukan beban”, belum tentu tidak ada masalah. Banyak keluarga sulit mengungkapkan beban sebenarnya. Perlu observasi dan memahami kondisi keluarga.</p>
  <p><strong>B salah.</strong> Korset sebagai alat bantu dalam介護保険 disediakan untuk orang yang dirawat jika memenuhi syarat, bukan untuk keluarga介護者.</p>
  <p><strong>C benar.</strong> Jika keluarga melakukan介護 dengan cara sendiri dan tetap aman, cara itu dapat dihargai. Tidak semua harus diganti dengan cara staf.</p>
  <p><strong>D benar.</strong> Saat memilih alat bantu, kemudahan penggunaan bagi keluarga介護者 juga penting karena mereka yang membantu setiap hari.</p>
  <p>Jadi, kombinasi yang benar adalah A salah, B salah, C benar, D benar.</p>
</section>`,
  '2009-106': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. A benar, B benar, C benar, D salah.</strong></p>
  <p>Soal ini membahas alat komunikasi untuk gangguan pendengaran dan bahasa.</p>
  <p><strong>A benar.</strong> Pada orang dengan gangguan pendengaran sejak lahir, bahasa isyarat umumnya efektif, meskipun tidak semua orang menggunakannya.</p>
  <p><strong>B benar.</strong> Pada orang yang kehilangan pendengaran setelah bisa berbahasa, komunikasi tertulis sering efektif karena kemampuan membaca-menulis sudah terbentuk.</p>
  <p><strong>C benar.</strong> Pada disartria paralitik, alat bantu komunikasi seperti papan huruf, tulisan, atau talking aid dapat efektif sesuai tingkat gangguan.</p>
  <p><strong>D salah.</strong> Pada afasia sensorik/Wernicke, pemahaman bahasa terganggu. Kartu gambar tidak selalu lebih efektif daripada pada afasia motorik. Perlu kombinasi gestur, konteks, dan bicara sederhana.</p>
  <p>Jadi, urutannya A benar, B benar, C benar, D salah.</p>
</section>`,
  '2009-107': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Pada perbedaan tinggi/lantai bertingkat, angkat caster lalu naikkan roda depan.</strong></p>
  <p>Soal ini membahas bantuan pengguna kursi roda.</p>
  <p><strong>Pilihan 3 benar.</strong> Saat naik melewati段差, caster atau roda kecil depan perlu diangkat agar tidak tersangkut, lalu kursi roda didorong melewati段差 dengan aman.</p>
  <p>Pilihan 1 salah. Pada turunan curam, kursi roda sebaiknya turun mundur agar pengguna tidak jatuh ke depan.</p>
  <p>Pilihan 2 salah. Saat berbelok di tempat datar, kecepatan harus dikurangi.</p>
  <p>Pilihan 4 salah. Saat kursi roda diangkat menaiki tangga, rem harus dikunci agar kursi tidak bergerak dan terbalik.</p>
  <p>Pilihan 5 salah. Di permukaan tidak rata, caster dapat tersangkut. Mengangkat caster dapat mengurangi getaran dan risiko tersandung.</p>
</section>`,
  '2009-108': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Saat sulit bernapas, anjurkan pursed-lip breathing.</strong></p>
  <p>Pengguna yang menjalani terapi oksigen di rumah tetap perlu menjaga kualitas hidup, tetapi harus mengikuti aturan oksigen dengan aman.</p>
  <p><strong>Pilihan 5 benar.</strong> 口すぼめ呼吸 dilakukan dengan menarik napas lewat hidung lalu menghembuskan perlahan melalui bibir yang dikerucutkan. Cara ini membantu mengeluarkan udara dari paru dan mengurangi sesak.</p>
  <p>Pilihan 1 salah. Udara terlalu kering tidak baik untuk saluran napas. Kelembapan perlu dijaga.</p>
  <p>Pilihan 2 salah. Tidak perlu menahan diri dari semua aktivitas keluar rumah. Dengan oksigen portabel dan rencana aman, pengguna tetap bisa keluar.</p>
  <p>Pilihan 3 salah. Aliran oksigen tidak boleh dinaikkan sendiri saat sesak. Perubahan flow harus sesuai instruksi dokter.</p>
  <p>Pilihan 4 salah. Melepas nasal cannula saat masuk bak mandi dapat memicu sesak dan berbahaya.</p>
</section>`,
  '2009-109': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Gait gunting/はさみ足歩行.</strong></p>
  <p>Soal ini menanyakan gejala postur dan berjalan yang tidak sesuai dengan kondisi Rさん dengan Parkinson.</p>
  <p><strong>Pilihan 4 tidak sesuai.</strong> はさみ足歩行 adalah cara berjalan seperti gunting, kaki menyilang karena tungkai cenderung masuk ke dalam. Ini bukan gejala khas Parkinson dalam kasus ini.</p>
  <p>Pilihan 1 sesuai. Tangan bergetar saat duduk diam adalah tremor saat istirahat atau安静時振戦.</p>
  <p>Pilihan 2 sesuai. Berjalan langkah kecil adalah小刻み歩行.</p>
  <p>Pilihan 3 sesuai. Langkah menjadi makin cepat saat berjalan adalah加速歩行.</p>
  <p>Pilihan 5 sesuai. Sulit memulai langkah pertama adalahすくみ足 atau freezing.</p>
</section>`,
  '2009-110': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. C dan D.</strong></p>
  <p>Rさん mengalami gejala Parkinson yang makin berat, termasuk freezing, fluktuasi obat, dan kemungkinan gangguan komunikasi.</p>
  <p><strong>C benar.</strong> Mencoba papan huruf dapat membantu komunikasi jika bicara atau gerakan mulut menjadi sulit, selama disesuaikan dengan kemampuan Rさん.</p>
  <p><strong>D benar.</strong> Untukすくみ足, menaruh tanda/garis di lantai agar dilangkahi dapat membantu memulai langkah.</p>
  <p>A salah. Gejala Rさん memburuk sekitar pukul 3 sore dan tiba-tiba sulit bergerak. Dukungan keluar rumah pada sore hari tidak tepat.</p>
  <p>B salah. Tremor yang disebut adalah tremor istirahat. Saat makan, tremor biasanya tidak sekuat saat diam. Mengikat lengan dengan band penekan tidak tepat.</p>
  <p>Jadi, kombinasi yang benar adalah C dan D.</p>
</section>`,
  '2009-111': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Karena kondisi terbaru berbeda jelas dari sebelumnya, sebaiknya konsultasi dengan dokter utama.</strong></p>
  <p>Rさん mengalami perubahan baru: lidah bergerak terus, sekitar pukul 3 sore tiba-tiba gerak berhenti, tidak bisa bangun/berdiri, serta muncul halusinasi atau suara. Ini perlu dikonsultasikan dengan dokter.</p>
  <p><strong>Pilihan 4 benar.</strong> Pada Parkinson, perubahan gejala dapat berkaitan dengan perkembangan penyakit atau efek obat. Kondisi baru harus dilaporkan kepada dokter utama agar obat dan perawatan dievaluasi.</p>
  <p>Pilihan 1 salah. Gerak yang tiba-tiba berhenti dapat merupakan on-off phenomenon akibat obat Parkinson jangka panjang, bukan sekadar lelah.</p>
  <p>Pilihan 2 salah. “Ada orang mengintip” dapat berupa halusinasi/waham pada Parkinson atau efek obat, bukan langsung karena penglihatan memburuk.</p>
  <p>Pilihan 3 salah. Lidah yang bergerak terus dapat berupa dyskinesia akibat obat, bukan karena ingin menyampaikan sesuatu.</p>
  <p>Pilihan 5 salah. Mendengar suara laki-laki tidak boleh langsung dipastikan karena demensia. Pada Parkinson juga dapat muncul halusinasi pendengaran.</p>
</section>`,
  '2009-112': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Risiko dekubitus.</strong></p>
  <p>Soal ini menanyakan item asesmen yang tidak tepat untuk Yさん.</p>
  <p><strong>Pilihan 3 kurang tepat, sehingga menjadi jawaban benar.</strong> Yさん tidak tirah baring dan masih makan sendiri. Tidak ada informasi kuat tentang gizi buruk atau tekanan lama pada satu bagian tubuh, sehingga risiko dekubitus bukan fokus utama saat ini.</p>
  <p>Pilihan 1 tepat. Ia sering berkeliling karena tidak tahu kamar sendiri, sehingga perkembangan gejala wandering perlu dinilai.</p>
  <p>Pilihan 2 tepat. Ia memakai steroid jangka panjang. Efek samping steroid termasuk mudah terkena infeksi.</p>
  <p>Pilihan 4 tepat. Ia tampak goyah saat berjalan karena penurunan kekuatan tungkai, sehingga risiko jatuh perlu dinilai.</p>
  <p>Pilihan 5 tepat. Asupan cairan sedikit, sehingga risiko dehidrasi perlu diperhatikan.</p>
</section>`,
  '2009-113': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mobilitas dibuat menggunakan kursi roda.</strong></p>
  <p>Soal ini menanyakan rencana介護 yang tidak tepat untuk Yさん.</p>
  <p><strong>Pilihan 5 tidak tepat.</strong> Walaupun Yさん goyah saat berjalan, ia belum disebut membutuhkan kursi roda. Langsung menjadikan kursi roda sebagai cara mobilitas dapat menurunkan kekuatan tungkai. Lebih baik mendukung berjalan aman dan latihan/lingkungan yang sesuai.</p>
  <p>Pilihan 1 tepat. Karena ia sering tidak tahu arah atau kamar, memberi tanda pada toilet dapat membantu orientasi.</p>
  <p>Pilihan 2 tepat. Asupan cairan sedikit, jadi perlu mendorong minum cukup.</p>
  <p>Pilihan 3 tepat. Karena penggunaan steroid jangka panjang meningkatkan risiko infeksi, kebiasaan cuci tangan penting.</p>
  <p>Pilihan 4 tepat. Ada inkontinensia malam, sehingga kondisi eliminasi perlu diamati.</p>
</section>`,
  '2009-114': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. A salah, B salah, C benar, D benar.</strong></p>
  <p>Yさん memiliki rheumatoid arthritis, kulit gatal, dan perlu bantuan mandi yang tidak membebani tubuh maupun kulit.</p>
  <p><strong>A salah.</strong> Mandi terlalu lama membebani tubuh dan menyebabkan kelelahan, terutama pada orang dengan penyakit kronis.</p>
  <p><strong>B salah.</strong> Untuk kulit sensitif atau kering, sabun kuat/alkalis tidak cocok. Sabun lembut, misalnya weakly acidic, lebih sesuai.</p>
  <p><strong>C benar.</strong> Selama dalam rentang gerak sendi yang aman, Yさん sebaiknya mencuci bagian yang bisa dilakukan sendiri untuk menjaga kemandirian.</p>
  <p><strong>D benar.</strong> Karena ada gatal kulit dan memakai steroid lama, observasi kulit saat mandi penting.</p>
  <p>Jadi, kombinasi yang benar adalah A salah, B salah, C benar, D benar.</p>
</section>`,
  '2009-115': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menggerakkan leher.</strong></p>
  <p>Sさん mengalami cedera medula servikal C4. Pada C4, gerakan yang masih mungkin sangat terbatas.</p>
  <p><strong>Pilihan 2 benar.</strong> Pada cedera C4, pengguna biasanya masih dapat menggerakkan leher dan mengangkat/menurunkan bahu atau scapula secara terbatas.</p>
  <p>Pilihan 1 salah. Bergerak dalam posisi duduk secara mandiri tidak sesuai dengan kemampuan C4.</p>
  <p>Pilihan 3 salah. Menekuk siku membutuhkan fungsi C5-C6, sehingga pada C4 tidak diharapkan.</p>
  <p>Pilihan 4 salah. Berguling membutuhkan fungsi trunk dan ekstremitas yang lebih baik.</p>
  <p>Pilihan 5 salah. Gerakan mencubit membutuhkan fungsi tangan, yang tidak sesuai pada cedera C4.</p>
</section>`,
  '2009-116': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Rasa ingin buang air besar.</strong></p>
  <p>Soal ini menanyakan item observasi yang tidak tepat untuk kondisi Sさん.</p>
  <p><strong>Pilihan 2 tidak tepat.</strong> Dalam kasus disebutkan BAB dikelola dengan enema dan BAK dengan cystostomy. Ini menunjukkan fungsi eliminasi terganggu, sehingga rasa ingin BAB/BAK kemungkinan hilang atau tidak dapat diandalkan sebagai item observasi utama.</p>
  <p>Pilihan 1 tepat. Warna wajah perlu diamati karena dapat menunjukkan perubahan kondisi, gangguan sirkulasi, atau autonomic dysreflexia.</p>
  <p>Pilihan 3 tepat. Jumlah urine perlu dipantau karena排尿 dikelola dengan膀胱ろう.</p>
  <p>Pilihan 4 tepat. Ada atau tidaknya sakit kepala penting karena pada cedera medula spinalis dapat berkaitan dengan perubahan otonom.</p>
  <p>Pilihan 5 tepat. Kerusakan kulit perlu diamati karena pengguna dengan kelumpuhan berisiko luka tekan.</p>
</section>`,
  '2009-117': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. A benar, B salah, C salah, D benar.</strong></p>
  <p>Sさん mengatakan ingin pergi berbelanja setelah lama jarang keluar. Respons介護従事者 harus menangkap keinginan itu dan mendukung kemungkinan realisasinya.</p>
  <p><strong>A benar.</strong> “Anda ingin keluar ya, tolong ceritakan lebih rinci” adalah respons yang menerima keinginan Sさん dan menggali kebutuhan sebenarnya.</p>
  <p><strong>B salah.</strong> Mengatakan keramaian melelahkan dan berat dapat mematahkan motivasi Sさん, padahal akhir-akhir ini ia mulai aktif dan punya teman.</p>
  <p><strong>C salah.</strong> Sさん bukan meminta barang dibelikan, tetapi ingin pergi berbelanja sendiri. Menggantikan aktivitasnya tidak menghormati keinginan partisipasi sosialnya.</p>
  <p><strong>D benar.</strong> Membahas persiapan dengan staf menunjukkan sikap mendukung dan menghormati本人, sambil tetap mempertimbangkan keamanan.</p>
  <p>Jadi, urutannya A benar, B salah, C salah, D benar.</p>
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
