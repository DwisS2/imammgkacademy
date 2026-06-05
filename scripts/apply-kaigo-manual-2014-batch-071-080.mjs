import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2014-071', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 生活の質（QOL）への影響が大きい</strong></p>
  <p>Penyakit pada lansia sering berdampak besar pada ADL dan QOL. Misalnya, satu kali patah tulang bisa menyebabkan masa tirah baring, penurunan otot, sulit berjalan, dan akhirnya kualitas hidup turun.</p>
  <p>Pilihan 1 salah karena gejala penyakit pada lansia sering tidak khas. Kadang gejala ringan tetapi penyakit serius.</p>
  <p>Pilihan 2 salah karena gejala depresi dapat menyertai penyakit lansia, terutama jika aktivitas dan peran sosial menurun.</p>
  <p>Pilihan 3 salah karena lansia sering memiliki beberapa penyakit sekaligus atau多疾患併存.</p>
  <p>Pilihan 4 salah karena lansia mudah dipengaruhi faktor lingkungan, seperti suhu, tempat tinggal, hubungan keluarga, dan dukungan sosial.</p>
  <p>Jadi, ciri yang tepat adalah penyakit lansia sangat memengaruhi <strong>QOL</strong>.</p>
</section>`],

  ['2014-072', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. C型肝炎は進行すると肝硬変・肝がんへ変化しやすい</strong></p>
  <p>C型肝炎 dapat menjadi kronis dan dalam perjalanan panjang dapat berkembang menjadi肝硬変 lalu肝がん. Karena itu, pilihan 3 benar.</p>
  <p>Pilihan 1 salah karenaA型肝炎 kebanyakan menular lewat口から, terutama makanan atau air yang tercemar feses. Bukan terutama setelah transfusi.</p>
  <p>Pilihan 2 salah karenaB型肝炎 dapat menjadi感染 kronis pada sebagian kasus dan dapat menyebabkan慢性肝炎.</p>
  <p>Pilihan 4 salah karenaE型肝炎 bukan bagian terbesar hepatitis virus di Jepang. Di Jepang, C型 dan B型 lebih banyak dikenal sebagai penyebab utama.</p>
  <p>Pilihan 5 salah karenaアルコール性肝障害 dapat berkembang dari脂肪肝 menjadi肝炎 dan akhirnya肝硬変.</p>
  <p>Jadi, pernyataan yang benar adalah C型肝炎 dapat berkembang menjadi肝硬変 dan肝がん.</p>
</section>`],

  ['2014-073', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 振戦</strong></p>
  <p>Gejala khasパーキンソン病 adalah <strong>振戦</strong>, yaitu tremor atau gemetar. Gejala lain yang sering muncul adalah筋強剛,無動, dan動作緩慢.</p>
  <p>Pilihan 2 salah karenaパーキンソン病 bukan ditandai dengan relaksasi otot, melainkan kekakuan otot.</p>
  <p>Pilihan 3,多動, bukan ciri utama. Sebaliknya, gerakan sering melambat.</p>
  <p>Pilihan 4, diare, bukan gejala representatif.</p>
  <p>Pilihan 5, hipertensi, juga bukan gejala khasパーキンソン病.</p>
  <p>Dalam介護, perlu juga memperhatikan perasaan pengguna karena tremor dapat membuat mereka malu atau enggan beraktivitas di depan orang lain.</p>
  <p>Jadi, gejala代表的パーキンソン病 adalah振戦.</p>
</section>`],

  ['2014-074', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 頻脈になることが多い</strong></p>
  <p>心房細動 adalah salah satu jenis不整脈. Pada kondisi ini, denyut jantung sering menjadi tidak teratur dan dapat menjadi cepat atau頻脈.</p>
  <p>Pilihan 1 salah karena komplikasi yang sering dikhawatirkan pada心房細動 adalah脳梗塞 atau脳塞栓, bukan脳出血.</p>
  <p>Pilihan 2 salah karenaワルファリンなど dapat digunakan untuk mencegah pembekuan darah, meskipun pada lansia perlu hati-hati terhadap risiko perdarahan dan dosis.</p>
  <p>Pilihan 4 salah karena prevalensi心房細動 meningkat seiring usia. Pada usia 80 tahun ke atas, angkanya bukan 1% ke bawah.</p>
  <p>Pilihan 5 salah karena高血圧 berkaitan dengan beban jantung dan dapat meningkatkan risiko心房細動.</p>
  <p>Jadi, pernyataan yang benar adalah心房細動 sering menyebabkan頻脈.</p>
</section>`],

  ['2014-075', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 早めに主治医に相談するよう助言する</strong></p>
  <p>Bさん memakai obat yang meningkatkan sekresi insulin. Ia merasa sangat lapar danふわふわ pada sore hari, lalu membaik setelah makan kue. Ini sangat mencurigakan sebagai gejala低血糖.</p>
  <p>Karena fungsi ginjalnya juga memburuk, kondisi obat dan makanan perlu dievaluasi oleh dokter.介護職 harus menyarankan agar segera berkonsultasi dengan主治医.</p>
  <p>Pilihan 1 salah karena melarang semua makanan manis tanpa menilai低血糖 bisa berbahaya. Saat低血糖, gula cepat kadang diperlukan sebagai pertolongan sementara.</p>
  <p>Pilihan 3 salah karena masalah utamanya bukan sekadar pusing, tetapi kemungkinan低血糖 akibat obat diabetes.</p>
  <p>Pilihan 4 salah karena menunggu satu minggu berisiko.低血糖 dapat menjadi serius.</p>
  <p>Pilihan 5 salah karena menambah olahraga sore dapat memperburuk低血糖.</p>
  <p>Jadi, respons yang tepat adalah menyarankan相談 cepat kepada主治医.</p>
</section>`],

  ['2014-076', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 現実の感覚や認識を確認して見当識に働きかける療法</strong></p>
  <p><strong>リアリティ・オリエンテーション</strong> adalah pendekatan untuk membantu見当識, yaitu orientasi terhadap waktu, tempat, dan orang.</p>
  <p>Contohnya, menyampaikan “hari ini tanggal berapa”, “di sini adalah tempat apa”, atau “orang ini siapa” secara berulang dan lembut agar pengguna lebih terhubung dengan kenyataan.</p>
  <p>Pilihan 2 salah karena ini bukan sekadar metode komunikasi khusus untuk認知症, tetapi terapi yang menargetkan見当識.</p>
  <p>Pilihan 3 adalah回想法, yaitu berbagi kenangan masa lalu dalam kelompok.</p>
  <p>Pilihan 4 lebih dekat dengan作業療法 untuk kehidupan mandiri.</p>
  <p>Pilihan 5 adalah動物介在療法, yaitu terapi dengan perantara hewan.</p>
  <p>Jadi,リアリティ・オリエンテーション adalah pendekatan untuk memperkuat orientasi realitas.</p>
</section>`],

  ['2014-077', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 高熱</strong></p>
  <p><strong>せん妄</strong> adalah gangguan kesadaran akut yang dapat muncul mendadak, terutama pada lansia. Faktor risiko atau pemicu langsungnya termasuk高熱, infeksi, dehidrasi, obat, dan perubahan lingkungan.</p>
  <p>高熱 dapat memengaruhi kondisi tubuh dan otak, sehingga meningkatkan risikoせん妄.</p>
  <p>Pilihan 1, tidur berlebihan, bukan faktor khas yang ditanyakan sebagai risiko utama.</p>
  <p>Pilihan 2, kekurangan vitamin C, bukan faktor umum yang langsung dikaitkan denganせん妄.</p>
  <p>Pilihan 3,多血症, bukan jawaban paling tepat dalam konteks ini.</p>
  <p>Pilihan 5, merokok, dapat berdampak pada kesehatan, tetapi bukan faktor risiko langsung paling khas untukせん妄 dalam pilihan ini.</p>
  <p>Jadi, faktor risiko yang benar adalah高熱.</p>
</section>`],

  ['2014-078', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 日常の動作が遅くなったり，転倒したりする</strong></p>
  <p>レビー小体型認知症 memiliki ciri yang mirip dengan gejalaパーキンソン病, seperti gerakan melambat, tubuh kaku, dan mudah jatuh. Karena itu, pilihan 3 paling mungkin.</p>
  <p>Pilihan 1 seperti迷子 atau徘徊 dapat muncul pada認知症, tetapi lebih khas dibahas padaアルツハイマー型認知症 dan bukan ciri paling khas kasus ini.</p>
  <p>Pilihan 2 tentang mencuri barang orang lain atau mengganggu orang lain bukan gejala khasレビー小体型認知症.</p>
  <p>Pilihan 4, kelumpuhan anggota gerak, lebih sesuai dengan脳血管障害 seperti stroke, bukanレビー小体型認知症.</p>
  <p>Pilihan 5, gerakan seperti chorea atau舞踏病様運動, bukan ciri utamaレビー小体型認知症.</p>
  <p>Jadi, keadaan yang paling mungkin adalah gerakan harian melambat dan risiko jatuh meningkat.</p>
</section>`],

  ['2014-079', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. アルツハイマー型認知症が含まれる</strong></p>
  <p><strong>若年性認知症</strong> adalah認知症 yang muncul sebelum usia 65 tahun. Jenisnya bisa bermacam-macam, termasukアルツハイマー型認知症.</p>
  <p>Pilihan 1 salah karena batasnya bukan 40 tahun ke bawah, tetapi kurang dari 65 tahun.</p>
  <p>Pilihan 2 salah karena罹患率 bukan lebih tinggi pada perempuan secara umum. Pada若年性認知症, laki-laki juga banyak terkena tergantung jenis penyebab.</p>
  <p>Pilihan 3 salah karena認知症 terkait alkohol juga dapat termasuk jika muncul sebelum 65 tahun.</p>
  <p>Pilihan 5 salah karena血管性認知症 juga termasuk若年性認知症 jika onset-nya sebelum 65 tahun.</p>
  <p>Jadi,アルツハイマー型認知症 juga dapat termasuk若年性認知症.</p>
</section>`],

  ['2014-080', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mini-Mental State Examination（MMSE）</strong></p>
  <p><strong>MMSE</strong> adalah pemeriksaan sederhana untuk menilai fungsi kognitif orang dewasa. Isinya mencakup jawaban lisan dan tugas seperti meniru gambar.</p>
  <p>Pilihan 1, FAST, menilai tahapアルツハイマー型認知症 berdasarkan gangguan ADL. Ini bukan pemeriksaan dengan jawaban lisan dan meniru gambar.</p>
  <p>Pilihan 2,改訂長谷川式簡易知能評価スケール, juga menilai fungsi kognitif secara sederhana melalui jawaban lisan, tetapi tidak memiliki tugas meniru gambar seperti yang disebutkan soal.</p>
  <p>Pilihan 4,ビネー式知能検査, adalah tes intelegensi atau IQ, bukan alat utama untuk penilaian認知機能 pada demensia.</p>
  <p>Pilihan 5, CDR, menilai tingkat keparahan demensia berdasarkan wawancara, pemeriksaan dokter, dan informasi keluarga, bukan tes sederhana seperti soal.</p>
  <p>Jadi, metode yang sesuai dengan jawaban lisan dan模写図形 adalah <strong>MMSE</strong>.</p>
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
console.log(`Updated ${updated} explanations for 2014 batch 071-080.`);
