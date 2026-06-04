import fs from "node:fs";

const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const data = JSON.parse(fs.readFileSync(file, "utf8"));

const explanations = {
  "2022-001": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Milton Mayeroff.</strong></p>
  <p>Soal ini menanyakan tokoh yang menulis buku <em>On Caring</em>, dalam bahasa Jepang dikenal sebagai 「ケアの本質－生きることの意味」.</p>
  <p><strong>Opsi 1 salah.</strong> Kamiya Mieko adalah psikiater Jepang. Karya terkenalnya adalah 「生きがいについて」, bukan 「ケアの本質」.</p>
  <p><strong>Opsi 2 salah.</strong> Itoga Kazuo dikenal karena berjuang untuk kesejahteraan dan pendidikan anak dengan disabilitas intelektual. Ia sering disebut “bapak kesejahteraan sosial” di Jepang.</p>
  <p><strong>Opsi 3 salah.</strong> Florence Nightingale adalah perawat Inggris yang berperan besar dalam keperawatan dan reformasi kebersihan medis, terutama saat Perang Krimea.</p>
  <p><strong>Opsi 4 benar.</strong> Milton Mayeroff adalah filsuf Amerika. Ia menulis 「ケアの本質－生きることの意味」 dan menjelaskan care sebagai bantuan agar seseorang bertumbuh dan mewujudkan dirinya.</p>
  <p><strong>Opsi 5 salah.</strong> Bengt Nirje dikenal dengan prinsip normalisasi, khususnya “8 prinsip normalisasi”.</p>
  <p><strong>Intinya:</strong> jika muncul frasa “care membantu seseorang bertumbuh dan self-realization”, kaitkan dengan Milton Mayeroff.</p>
</section>`,
  "2022-002": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mencurigai kekerasan oleh anak laki-laki, melapor ke atasan, lalu melapor ke市町村.</strong></p>
  <p>A mengatakan dipukul oleh anaknya, merasa takut, dan ditemukan ada beberapa memar di tubuhnya. Ini adalah situasi yang kuat mengarah pada虐待 atau kekerasan terhadap lansia.</p>
  <p><strong>Opsi 1 benar.</strong> Berdasarkan高齢者虐待防止法, petugas layanan介護 yang menemukan atau mencurigai虐待 terhadap lansia wajib melapor ke市町村. Dalam pekerjaan, ia juga perlu melapor kepada atasan atau organisasi.</p>
  <p><strong>Opsi 2 salah.</strong> Memperkenalkan Hello Work kepada anak laki-laki tidak menyelesaikan bahaya langsung yang dialami A. Fokus pertama adalah keselamatan A.</p>
  <p><strong>Opsi 3 salah.</strong> Menghargai perasaan A penting, tetapi “tidak melakukan apa-apa” berarti membiarkan虐待 berlanjut dan mengabaikan kewajiban pelaporan.</p>
  <p><strong>Opsi 4 salah.</strong> Memanggil anak laki-laki dan menanyakan fakta secara langsung dapat membuat ia menyangkal, marah, atau memperburuk kekerasan terhadap A.</p>
  <p><strong>Opsi 5 salah.</strong> Bertanya kepada tetangga berisiko menyebarkan informasi pribadi dan bisa sampai kepada anak laki-laki. Ini dapat membahayakan A.</p>
  <p><strong>Intinya:</strong> jika ada dugaan虐待 lansia,介護職 tidak menyelesaikan sendiri. Amankan informasi, laporkan ke atasan, dan hubungkan ke市町村.</p>
</section>`,
  "2022-003": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. “Anda sudah berusaha keras demi ibu Anda, ya.”</strong></p>
  <p>B lelah secara fisik dan mental karena merawat ibunya yang demensia dan sering berkeliaran tengah malam. Respons介護福祉職 seharusnya menunjukkan傾聴, yaitu mendengarkan, menerima, dan memahami posisi lawan bicara.</p>
  <p><strong>Opsi 1 salah.</strong> Langsung menyarankan masuk fasilitas dapat membuat B merasa disalahkan atau ditinggalkan. Sebelum memberi solusi, dengarkan dulu perasaannya.</p>
  <p><strong>Opsi 2 salah.</strong> “Saya juga lelah” mengalihkan fokus ke petugas. Ini tidak benar-benar menerima perasaan B.</p>
  <p><strong>Opsi 3 salah.</strong> Mengatakan semua keluarga juga lelah dapat membuat penderitaan B dianggap biasa saja. Ini bukan respons empatik.</p>
  <p><strong>Opsi 4 salah.</strong> Meminta bantuan tetangga tanpa persetujuan B dapat menambah beban psikologis dan menimbulkan masalah privasi.</p>
  <p><strong>Opsi 5 benar.</strong> Kalimat ini mengakui usaha B dan menerima perasaannya. Ini sesuai prinsip傾聴 karena tidak menyalahkan, tidak memaksa solusi, dan memberi dukungan emosional.</p>
  <p><strong>Intinya:</strong> saat keluarga mengungkapkan kelelahan, respons pertama adalah menerima dan menghargai usaha mereka, bukan langsung memberi nasihat keras.</p>
</section>`,
  "2022-004": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Untuk membentuk hubungan saling percaya dengan pengguna.</strong></p>
  <p>自己開示 berarti membuka informasi tentang diri sendiri secara tepat. Dalam komunikasi介護, tujuannya bukan bercerita sebanyak-banyaknya, tetapi membangun rasa aman dan kepercayaan.</p>
  <p><strong>Opsi 1 salah.</strong> Dalam Johari Window, self-disclosure memperluas “open area”, bukan mempersempitnya. Open area adalah bagian diri yang diketahui oleh diri sendiri dan orang lain.</p>
  <p><strong>Opsi 2 benar.</strong> Dengan membuka diri secara tepat, pengguna lebih mudah mengenal介護職 dan merasa aman. Ini membantu membangun hubungan baik dan信頼関係.</p>
  <p><strong>Opsi 3 kurang tepat.</strong> Self-disclosure dari pengguna memang bisa terdorong, tetapi tujuan介護職 membuka diri adalah membangun hubungan saling percaya, bukan sekadar membuat pengguna membuka informasi.</p>
  <p><strong>Opsi 4 salah.</strong> Self-disclosure bukan alat untuk menilai apakah hubungan sudah percaya atau belum. Ini dilakukan untuk membangun hubungan tersebut.</p>
  <p><strong>Opsi 5 salah.</strong> Menganalisis diri sendiri secara mendalam dan objektif adalah自己覚知, bukan自己開示.</p>
  <p><strong>Intinya:</strong>自己開示 yang tepat membantu pengguna merasa dekat, aman, dan percaya kepada介護職.</p>
</section>`,
  "2022-005": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 我が事・丸ごとの地域づくり.</strong></p>
  <p>「ニッポン一億総活躍プラン」 menekankan terwujudnya地域共生社会, yaitu masyarakat tempat anak, lansia, penyandang disabilitas, dan semua orang saling membangun kehidupan, peran, dan makna hidup di komunitas.</p>
  <p><strong>Opsi 1 salah.</strong> 日本型福祉社会 adalah konsep yang muncul sekitar akhir 1970-an untuk merespons perubahan sosial seperti alienasi manusia, kekerasan dalam keluarga, dan awal penuaan masyarakat.</p>
  <p><strong>Opsi 2 benar.</strong> 地域共生社会 bertujuan agar masalah komunitas dianggap sebagai “urusan kita sendiri” dan ditangani secara menyeluruh, bukan dipisah-pisah. Ini disebut 我が事・丸ごとの地域づくり.</p>
  <p><strong>Opsi 3 salah.</strong> “Jaminan kehidupan minimum yang sehat dan berbudaya” adalah isi hak hidup atau生存権 dalam Pasal 25 Konstitusi Jepang.</p>
  <p><strong>Opsi 4 salah.</strong> Reformasi terpadu jaminan sosial dan pajak berkaitan dengan stabilisasi sistem jaminan sosial dan penggunaan kenaikan pajak konsumsi.</p>
  <p><strong>Opsi 5 salah.</strong> Sistem semua orang memiliki asuransi dan pensiun berkaitan dengan国民皆保険・皆年金, yang mulai berjalan pada 1961.</p>
  <p><strong>Intinya:</strong> kata kunci地域共生社会 adalah semua warga punya peran dan saling mendukung: 我が事・丸ごと.</p>
</section>`,
  "2022-006": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Jumlah rumah tangga terbanyak adalah rumah tangga berisi 2 orang.</strong></p>
  <p>Soal ini menanyakan kondisi rumah tangga Jepang tahun 2019 berdasarkan data seperti国民生活基礎調査.</p>
  <p><strong>Opsi 1 salah.</strong> Rata-rata jumlah anggota rumah tangga bukan lebih dari 3 orang, melainkan sekitar 2,39 orang.</p>
  <p><strong>Opsi 2 benar.</strong> Pada 2019, rumah tangga berisi 2 orang adalah yang paling banyak, termasuk pasangan saja atau orang tua tunggal dengan anak belum menikah.</p>
  <p><strong>Opsi 3 salah.</strong> Dalam rumah tangga tunggal, lansia 65 tahun ke atas memang hampir setengah, sekitar 49,5%, tetapi tidak melewati setengah keseluruhan.</p>
  <p><strong>Opsi 4 salah.</strong> Jika rumah tangga ibu-anak dan ayah-anak digabung, jumlahnya sekitar 720 ribu rumah tangga. Ini tidak melebihi jumlah rumah tangga lansia.</p>
  <p><strong>Opsi 5 salah.</strong> Total rumah tangga nasional sekitar 51,785 juta, bukan lebih dari 70 juta.</p>
  <p><strong>Intinya:</strong> Jepang mengalami rumah tangga makin kecil, dan pada data 2019 rumah tangga 2 orang menjadi kelompok terbanyak.</p>
</section>`,
  "2022-007": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Generasi usia produktif yang menopang lansia cenderung menurun.</strong></p>
  <p>Setelah 2015, Jepang menghadapi少子高齢化. Artinya jumlah anak menurun, lansia meningkat, dan usia produktif yang menopang sistem sosial makin berkurang.</p>
  <p><strong>Opsi 1 salah.</strong> Populasi Jepang tidak cenderung meningkat. Karena少子高齢化, populasi cenderung menurun.</p>
  <p><strong>Opsi 2 salah.</strong> Jumlah rumah tangga suami-istri yang sama-sama bekerja cenderung meningkat karena perubahan peran perempuan, struktur keluarga, dan nilai kerja.</p>
  <p><strong>Opsi 3 salah.</strong> Pekerja non-reguler tidak cenderung menurun. Karena bentuk kerja makin beragam, jumlah pekerja non-reguler cenderung meningkat.</p>
  <p><strong>Opsi 4 benar.</strong> 生産年齢人口, yaitu penduduk usia produktif, cenderung menurun. Ini menyebabkan kekurangan tenaga kerja dan masalah pembiayaan pensiun.</p>
  <p><strong>Opsi 5 salah.</strong> Beban nasional Jepang tidak berada di kelompok atas OECD. Dalam penjelasan asli, Jepang sekitar 31,4%, di bawah rata-rata OECD dan posisinya tergolong rendah.</p>
  <p><strong>Intinya:</strong> isu besar Jepang modern adalah populasi menurun, lansia meningkat, dan usia produktif semakin sedikit.</p>
</section>`,
  "2022-008": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mendorong penataan basis data medis dan介護.</strong></p>
  <p>Revisi Social Welfare Act tahun 2020 bertujuan mendukung地域共生社会 dan membangun sistem layanan yang bisa merespons kebutuhan warga yang makin kompleks.</p>
  <p><strong>Opsi 1 salah.</strong> Rencana kesejahteraan地域 oleh市町村 sudah berkaitan dengan perubahan sebelumnya, bukan poin khas revisi 2020 ini.</p>
  <p><strong>Opsi 2 salah.</strong> Revisi 2020 bukan tentang memperluas施設入所 secara besar-besaran. Arah kebijakan lebih ke dukungan komunitas dan sistem layanan地域.</p>
  <p><strong>Opsi 3 benar.</strong> Salah satu isi revisi adalah mendorong basis data medis dan介護. Data digunakan untuk meningkatkan mutu layanan dan pengambilan kebijakan.</p>
  <p><strong>Opsi 4 salah.</strong> Memperluas layanan介護 yang langsung dikelola市町村 bukan isi utama revisi ini.</p>
  <p><strong>Opsi 5 salah.</strong> Arah kebijakan bukan meninggalkan robot lalu kembali hanya ke care manusia. Sebaliknya, pemanfaatan robot介護 dan efisiensi kerja juga didorong.</p>
  <p><strong>Intinya:</strong> revisi 2020 mencakup dukungan体制市町村, kebijakan demensia dan layanan介護地域, basis data medis介護, penguatan SDM/efisiensi, dan法人連携 baru.</p>
</section>`,
  "2022-009": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. サービス付き高齢者向け住宅.</strong></p>
  <p>C berusia 78 tahun,要支援1, tinggal sendiri, masih menikmati memasak sendiri, tetapi naik turun tangga lantai 3 mulai berat karena masalah lutut. Tempat tinggal baru harus mendukung kemandirian dan tetap memungkinkan hidup seperti sebelumnya.</p>
  <p><strong>Opsi 1 salah.</strong> グループホーム認知症 biasanya untuk orang dengan demensia dan minimal要支援2 atau要介護1. C adalah要支援1 dan tidak disebut demensia.</p>
  <p><strong>Opsi 2 kurang tepat.</strong> 介護付き有料老人ホーム memberi介護 yang lebih intensif. C masih cukup mandiri dan ingin memasak sendiri, sehingga belum perlu layanan介護付き.</p>
  <p><strong>Opsi 3 salah.</strong> 軽費老人ホームA型 menyediakan makan dan ditujukan bagi orang yang sulit mendapat dukungan keluarga atau sulit memasak. C justru menikmati memasak sendiri.</p>
  <p><strong>Opsi 4 benar.</strong> サービス付き高齢者向け住宅 cocok untuk lansia yang ingin tetap hidup mandiri dengan dukungan seperti pemantauan keselamatan dan konsultasi生活. C juga bisa tetap mempertahankan aktivitas seperti memasak.</p>
  <p><strong>Opsi 5 salah.</strong> 養護老人ホーム ditujukan untuk lansia yang mengalami kesulitan ekonomi atau lingkungan hidup yang tidak memungkinkan. C memiliki pensiun 190 ribu yen per bulan dan tidak disebut miskin.</p>
  <p><strong>Intinya:</strong> untuk lansia ringan yang masih mandiri tetapi butuh tempat tinggal lebih aman,サ高住 sering menjadi pilihan yang sesuai.</p>
</section>`,
  "2022-010": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 公費, premi asuransi golongan pertama, dan premi asuransi golongan kedua.</strong></p>
  <p>Soal ini menanyakan sumber dana保険給付 dalam介護保険制度.</p>
  <p><strong>Opsi 1 salah.</strong> Premi asuransi saja tidak cukup.介護保険 juga dibiayai oleh公費 atau dana publik.</p>
  <p><strong>Opsi 2 salah.</strong> Dana publik saja juga tidak cukup. Sistem ini memakai kombinasi dana publik dan premi.</p>
  <p><strong>Opsi 3 salah.</strong> “Dukungan dari generasi aktif” sebagai istilah pilihan ini bukan komposisi resmi財源保険給付介護保険. Komposisinya adalah公費 dan premi dari第1号・第2号被保険者.</p>
  <p><strong>Opsi 4 salah.</strong> Premi第1号 saja belum lengkap karena premi第2号 juga menjadi sumber dana.</p>
  <p><strong>Opsi 5 benar.</strong>財源介護保険 terdiri dari公費 sekitar 50% dan保険料 sekitar 50%. Premi berasal dari第1号被保険者, yaitu usia 65 tahun ke atas, dan第2号被保険者, yaitu usia 40 sampai 64 tahun.</p>
  <p><strong>Intinya:</strong>介護保険 dibiayai bersama oleh pajak/dana publik dan premi peserta, bukan hanya salah satu.</p>
</section>`,
};

let updated = 0;
for (const question of data) {
  if (Object.hasOwn(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Updated ${updated}, expected ${Object.keys(explanations).length}`);
}

fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2022 batch 001-010.`);
