import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2011-081': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 「気掛かりなことはなんですか」</strong></p>
  <p>Soal ini menanyakan contoh <strong>pertanyaan terbuka</strong> atau <strong>開かれた質問</strong>.</p>
  <p>Pertanyaan terbuka adalah pertanyaan yang tidak hanya dijawab dengan “ya/tidak” atau pilihan terbatas. Pengguna bisa menjawab dengan bebas, sesuai pikiran dan perasaannya.</p>
  <p><strong>Pilihan 2 benar</strong> karena pertanyaan “Apa yang sedang Anda khawatirkan?” memberi kesempatan kepada pengguna untuk menceritakan isi pikirannya secara luas.</p>
  <p>Pilihan 1 kurang tepat karena jawabannya dibatasi pada dua pilihan, yaitu jalan-jalan atau belanja.</p>
  <p>Pilihan 3 dan 5 kurang tepat karena cenderung dijawab dengan “ya” atau “tidak”. Ini termasuk pertanyaan tertutup.</p>
  <p>Pilihan 4 juga kurang tepat karena meskipun jawabannya bukan “ya/tidak”, pertanyaannya hanya meminta informasi tertentu, yaitu prefektur tempat lahir. Ruang jawabannya tetap sempit.</p>
  <p>Jadi, untuk menggali perasaan atau masalah pengguna, pertanyaan terbuka seperti pilihan 2 paling sesuai.</p>
</section>`,

  '2011-082': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 排尿時に痛みがあるので、食欲について聞いた。</strong></p>
  <p>Soal ini menanyakan tindakan yang <strong>tidak tepat</strong> saat memastikan kondisi kesehatan pengguna.</p>
  <p>Jika pengguna merasa nyeri saat buang air kecil, hal utama yang perlu dikaji adalah kondisi buang air kecilnya. Misalnya, frekuensi BAK, warna urine, urine keruh atau tidak, demam, rasa panas, dan keluhan nyeri.</p>
  <p><strong>Pilihan 5 tidak tepat</strong> karena langsung menanyakan nafsu makan tidak berhubungan langsung dengan keluhan utama, yaitu nyeri saat buang air kecil.</p>
  <p>Pilihan 1 tepat karena muntah dapat berkaitan dengan sakit kepala, peningkatan tekanan intrakranial, atau kondisi serius lainnya, sehingga perlu ditanyakan.</p>
  <p>Pilihan 2 tepat karena mulut kering dapat berkaitan dengan kurang cairan, sehingga jumlah minum perlu dipastikan.</p>
  <p>Pilihan 3 tepat karena perdarahan bawah kulit pada tungkai perlu diamati bentuk, luas, warna, dan perubahan memarnya.</p>
  <p>Pilihan 4 tepat karena sering mengantuk pada siang hari perlu dilihat responsnya saat dipanggil, untuk menilai tingkat kesadaran.</p>
  <p>Jadi, pada keluhan nyeri saat BAK, fokus awal harus pada gejala saluran kemih, bukan langsung pada nafsu makan.</p>
</section>`,

  '2011-083': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 床材はすべりにくいものにする。</strong></p>
  <p>Eさん berjalan di dalam rumah dengan berpegangan pada benda sekitar atau <strong>伝い歩き</strong>, dan memasak sambil duduk di kursi.</p>
  <p>Dalam kondisi seperti ini, dapur harus dibuat aman agar risiko jatuh berkurang.</p>
  <p><strong>Pilihan 2 benar</strong> karena lantai yang tidak licin membantu mencegah terpeleset saat Eさん berpindah tempat di dapur.</p>
  <p>Pilihan 1 kurang tepat karena menaruh karpet hanya sebagian di sekitar meja masak justru bisa membuat kaki tersangkut atau karpet bergeser.</p>
  <p>Pilihan 3 kurang tepat karena meja masak yang tinggi akan menyulitkan Eさん yang memasak sambil duduk.</p>
  <p>Pilihan 4 kurang tepat karena wastafel yang dalam membuat pengguna harus membungkuk atau menjangkau terlalu jauh, sehingga tidak aman dan melelahkan.</p>
  <p>Pilihan 5 kurang tepat karena jarak yang terlalu lebar antara meja masak dan meja makan menyulitkan perpindahan, terutama bagi orang yang berjalan sambil berpegangan.</p>
  <p>Jadi, prioritas utama adalah lantai yang stabil dan tidak licin.</p>
</section>`,

  '2011-084': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 認知症老人徘徊感知機器</strong></p>
  <p>Soal ini menanyakan alat kesejahteraan atau <strong>福祉用具</strong> yang dapat menjadi objek peminjaman atau pembelian dalam sistem asuransi perawatan Jepang, yaitu <strong>介護保険制度</strong>.</p>
  <p><strong>Pilihan 1 benar</strong> karena alat pendeteksi lansia demensia yang berkeliaran atau <strong>認知症老人徘徊感知機器</strong> termasuk alat yang dapat dipinjam melalui介護保険.</p>
  <p>Alat ini membantu mendeteksi ketika orang dengan demensia keluar atau bergerak ke area tertentu, sehingga keluarga dan petugas bisa merespons lebih cepat.</p>
  <p>Pilihan 2, alat stoma, termasuk alat yang berkaitan dengan kebutuhan medis atau bantuan untuk disabilitas, bukan kategori utama 福祉用具 dalam介護保険.</p>
  <p>Pilihan 3, kaki atau tangan palsu, termasuk prostesis atau <strong>義肢</strong>, biasanya masuk dalam sistem bantuan alat untuk penyandang disabilitas.</p>
  <p>Pilihan 4, alat bantu dengar, juga bukan alat pinjaman utama dalam介護保険.</p>
  <p>Pilihan 5, alat komunikasi untuk penyandang disabilitas berat, juga termasuk alat bantu dalam sistem kesejahteraan disabilitas, bukan alat介護保険 yang dimaksud soal.</p>
  <p>Jadi, yang sesuai dengan福祉用具 dalam介護保険 adalah pilihan 1.</p>
</section>`,

  '2011-085': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. T字杖を用いる際には、肘関節を30度程度屈曲できる高さに調節する。</strong></p>
  <p>Soal ini menanyakan cara penggunaan alat bantu jalan yang tepat.</p>
  <p><strong>Pilihan 4 benar</strong> karena tinggi tongkat T atau <strong>T字杖</strong> biasanya disesuaikan agar siku sedikit menekuk, sekitar 30 derajat. Dengan posisi ini, tubuh lebih stabil dan beban lebih mudah ditopang.</p>
  <p>Pilihan 1 salah karena pada kruk ketiak, berat badan tidak boleh ditumpukan pada ketiak. Beban harus ditopang terutama oleh tangan. Menekan ketiak dapat melukai saraf dan pembuluh darah.</p>
  <p>Pilihan 2 salah karena alat seperti歩行器 atau tongkat tidak digunakan untuk menopang dengan siku, tetapi dengan pegangan tangan.</p>
  <p>Pilihan 3 salah karena tinggi tongkat berkaki empat atau <strong>四点杖</strong> tidak disesuaikan setinggi pusar. Tingginya disesuaikan seperti tongkat biasa, sekitar pergelangan tangan saat berdiri tegak.</p>
  <p>Pilihan 5 salah karena pada <strong>ロフストランドクラッチ</strong>, siku juga tidak dibuat menekuk 90 derajat. Umumnya siku dibuat sedikit menekuk, bukan terlalu tajam.</p>
  <p>Jadi, prinsip pentingnya adalah tinggi alat bantu jalan harus membuat pegangan nyaman dan siku sedikit menekuk.</p>
</section>`,

  '2011-086': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 唾液の分泌量が減少するので、食前に口腔内を湿らせる。</strong></p>
  <p>Soal ini menanyakan perubahan fisik karena penuaan dan bantuan makan yang sesuai.</p>
  <p>Pada lansia, produksi air liur dapat menurun. Akibatnya mulut menjadi kering, makanan sulit dikunyah dan ditelan, serta risiko tersedak dapat meningkat.</p>
  <p><strong>Pilihan 1 benar</strong> karena membasahi rongga mulut sebelum makan membantu proses mengunyah dan menelan.</p>
  <p>Pilihan 2 salah karena penurunan penglihatan tidak diatasi dengan menaruh lauk di atas nasi. Lebih baik makanan disusun jelas, warna piring dan makanan dibuat kontras, dan posisi makanan dijelaskan.</p>
  <p>Pilihan 3 salah karena penurunan pengecapan tidak boleh langsung diatasi dengan memperkuat rasa asin. Terlalu banyak garam dapat memperburuk hipertensi atau penyakit lain.</p>
  <p>Pilihan 4 salah karena jika refleks menelan menurun, dagu justru biasanya diarahkan sedikit ke bawah, bukan diangkat. Mengangkat dagu dapat meningkatkan risiko aspirasi.</p>
  <p>Pilihan 5 salah karena penurunan gerak usus tidak diatasi dengan mengurangi jumlah makan. Yang penting adalah asupan serat, cairan, aktivitas, dan pola BAB yang baik.</p>
  <p>Jadi, bantuan yang paling sesuai adalah membasahi mulut sebelum makan.</p>
</section>`,

  '2011-087': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 両膝を伸ばした姿勢にする。</strong></p>
  <p>Soal ini menanyakan tindakan yang <strong>tidak tepat</strong> saat membantu perempuan menggunakan pispot atau <strong>便器</strong> di atas tempat tidur.</p>
  <p>Saat menggunakan pispot, posisi tubuh harus dibuat stabil, nyaman, dan tetap menjaga privasi.</p>
  <p><strong>Pilihan 3 tidak tepat</strong> karena kedua lutut tidak sebaiknya diluruskan. Lutut biasanya sedikit ditekuk agar panggul lebih mudah diangkat, posisi pispot lebih pas, dan pengguna lebih nyaman saat BAK.</p>
  <p>Pilihan 1 tepat karena meninggikan tubuh bagian atas sedikit dapat membuat posisi lebih alami dan memudahkan buang air kecil.</p>
  <p>Pilihan 2 tepat karena pakaian dalam diturunkan sampai sekitar lutut agar tidak mengganggu penggunaan pispot, sambil tetap menjaga privasi.</p>
  <p>Pilihan 4 tepat karena tisu dapat disiapkan di area genital setelah BAK untuk menjaga kebersihan.</p>
  <p>Pilihan 5 tepat karena menutup tubuh bagian bawah membantu menjaga rasa malu dan privasi pengguna.</p>
  <p>Jadi, posisi meluruskan kedua lutut adalah tindakan yang tidak sesuai.</p>
</section>`,

  '2011-088': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 静水圧</strong></p>
  <p>Soal ini menanyakan alasan mengapa mandi seluruh tubuh atau <strong>全身浴</strong> memberi beban lebih besar pada sistem peredaran darah dibandingkan mandi setengah badan atau <strong>半身浴</strong>.</p>
  <p><strong>Pilihan 4 benar</strong> karena saat tubuh masuk ke air, tubuh menerima tekanan air yang disebut <strong>静水圧</strong>.</p>
  <p>Tekanan air ini menekan pembuluh darah di tubuh, membuat darah lebih banyak kembali ke jantung. Akibatnya kerja jantung meningkat dan beban sirkulasi menjadi lebih besar.</p>
  <p>Pilihan 1, berkeringat, memang terjadi saat tubuh hangat, tetapi bukan alasan utama beban sirkulasi全身浴 lebih besar.</p>
  <p>Pilihan 2, efek panas, juga memengaruhi tubuh, tetapi soal membandingkan全身浴 dan半身浴. Perbedaan besarnya terutama karena bagian tubuh yang terkena tekanan air lebih luas.</p>
  <p>Pilihan 3, efek menenangkan secara mental, bukan penyebab beban sirkulasi meningkat.</p>
  <p>Pilihan 5, daya apung, membantu tubuh terasa lebih ringan, tetapi bukan alasan utama peningkatan beban pada jantung.</p>
  <p>Jadi, kata kuncinya adalah tekanan air atau静水圧.</p>
</section>`,

  '2011-089': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 知覚神経の興奮を抑制する。</strong></p>
  <p>Soal ini menanyakan efek dari kompres hangat atau <strong>温罨法</strong>.</p>
  <p>Kompres hangat membuat area tubuh menjadi hangat, pembuluh darah melebar, aliran darah meningkat, otot lebih rileks, dan rasa nyeri dapat berkurang.</p>
  <p><strong>Pilihan 5 benar</strong> karena rangsangan hangat dapat menekan kegembiraan saraf sensorik atau <strong>知覚神経</strong>, sehingga nyeri terasa lebih ringan.</p>
  <p>Pilihan 1 salah karena kompres hangat tidak menekan metabolisme. Justru panas dapat meningkatkan metabolisme lokal.</p>
  <p>Pilihan 2 salah karena pembuluh darah lokal tidak menyempit, tetapi melebar.</p>
  <p>Pilihan 3 salah karena kompres hangat tidak terutama merangsang saraf simpatis. Efeknya lebih ke relaksasi.</p>
  <p>Pilihan 4 salah karena otot polos tidak menjadi tegang. Panas membantu relaksasi otot.</p>
  <p>Jadi, efek温罨法 yang sesuai adalah membantu meredakan nyeri dengan menekan rangsangan saraf sensorik.</p>
</section>`,

  '2011-090': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 外傷性出血がある場合は、清潔なガーゼで出血部位を圧迫する。</strong></p>
  <p>Soal ini menanyakan pertolongan pertama yang tepat saat keadaan darurat.</p>
  <p><strong>Pilihan 1 benar</strong> karena pada perdarahan akibat luka, tindakan dasar adalah menekan langsung bagian yang berdarah dengan kasa atau kain bersih. Ini disebut penekanan langsung dan bertujuan menghentikan perdarahan.</p>
  <p>Pilihan 2 salah karena jika orang jatuh dan tidak bernapas, tindakan awal bukan hanya memiringkan tubuh ke posisi pemulihan. Harus segera meminta bantuan, memanggil layanan darurat, menggunakan AED jika ada, dan mulai RJP/CPR.</p>
  <p>Pilihan 3 kurang tepat karena pada fraktur, bagian yang cedera perlu diistirahatkan dan difiksasi. Prinsipnya bukan sekadar menurunkan bagian yang cedera lebih rendah dari jantung.</p>
  <p>Pilihan 4 salah karena jika tertelan pemutih klorin, jangan langsung memaksa muntah. Muntah dapat membuat zat korosif kembali melukai kerongkongan. Segera hubungi tenaga medis atau pusat informasi racun.</p>
  <p>Pilihan 5 salah karena perbandingan kompresi dada dan napas bantuan pada CPR orang dewasa bukan 50:1, tetapi umumnya 30:2.</p>
  <p>Jadi, tindakan pertolongan pertama yang tepat pada soal ini adalah menekan luka berdarah dengan kasa bersih.</p>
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
