import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2014-061', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Nさんは「何となく気持ちが悪い」と言った</strong></p>
  <p><strong>主観的情報</strong> adalah informasi yang berasal dari perasaan atau keluhan pengguna sendiri. Kalimat “rasanya tidak enak badan” adalah ucapan langsung dari Nさん, sehingga termasuk informasi subjektif.</p>
  <p>Pilihan 2 adalah pengamatan介護職 bahwa napas Nさん kasar dan tampak sakit. Ini termasuk客観的情報.</p>
  <p>Pilihan 3 adalah jumlah makanan yang dimakan. Ini dapat diukur, sehingga objektif.</p>
  <p>Pilihan 4 adalah fakta bahwa Nさん berjalan bolak-balik di lorong tiga kali tanpa istirahat. Ini juga objektif.</p>
  <p>Pilihan 5 adalah suhu tubuh 37,5 derajat pada pagi hari. Angka suhu adalah data objektif.</p>
  <p>Jadi, informasi subjektif adalah keluhan yang diucapkan langsung oleh pengguna.</p>
</section>`],

  ['2014-062', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 課題が複数ある場合は優先順位をつける</strong></p>
  <p>Dalam生活支援,課題 pengguna sering lebih dari satu. Misalnya sulit berjalan ke toilet, sulit memasak, dan cemas tinggal sendiri bisa muncul bersamaan.</p>
  <p>Karena semua masalah tidak selalu bisa diselesaikan sekaligus,介護職 perlu menentukan prioritas. Yang paling mendesak, berisiko tinggi, atau paling penting bagi kehidupan pengguna ditangani lebih dulu.</p>
  <p>Pilihan 2 salah karena課題潜在的 juga perlu diperhatikan. Risiko yang belum terjadi bisa dicegah jika dikenali lebih awal.</p>
  <p>Pilihan 3 salah karena問題解決思考 justru digunakan untuk memperjelas masalah.</p>
  <p>Pilihan 4 salah karena個人因子 dan環境因子 harus dilihat sesuai situasi. Tidak selalu環境因子 lebih prioritas.</p>
  <p>Pilihan 5 salah karena課題 tidak boleh diambil dari satu informasi saja. Perlu menggabungkan berbagai data dan menafsirkannya.</p>
  <p>Jadi, jika課題 ada beberapa, langkah yang tepat adalah membuat prioritas.</p>
</section>`],

  ['2014-063', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 利用者と家族の意向を反映する</strong></p>
  <p>介護計画 dibuat untuk mendukung kehidupan pengguna. Karena itu, rencana harus mencerminkan keinginan pengguna dan keluarga, bukan hanya pendapat staf.</p>
  <p>Pilihan 1 salah karena kebiasaan hidup sebelumnya sangat penting.生活歴 membantu membuat rencana yang sesuai dengan orang tersebut.</p>
  <p>Pilihan 2 salah karena metode pelaksanaan harus konkret. Jika terlalu abstrak, staf lain sulit melaksanakan dengan cara yang sama.</p>
  <p>Pilihan 3 salah karena keinginan介護職 tidak boleh didahulukan. Pengguna adalah pusat dukungan.</p>
  <p>Pilihan 5 salah karena waktu evaluasi dan peninjauan rencana perlu ditentukan. Rencana harus dievaluasi dan diperbaiki secara berkala.</p>
  <p>Jadi,介護計画 yang baik harus memasukkan意向 pengguna dan keluarga.</p>
</section>`],

  ['2014-064', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 介護職が判断した内容も記録する</strong></p>
  <p>介護記録 pada dasarnya harus berdasarkan fakta. Namun, jika介護職 membuat penilaian profesional berdasarkan fakta dan melakukan tindakan, isi判断 itu juga perlu dicatat.</p>
  <p>Misalnya pengguna sulit berbicara, lalu介護職 menilai dari ekspresi dan tindakan bahwa pengguna tampak tidak nyaman, kemudian melakukan dukungan tertentu. Penilaian dan dasar tindakannya perlu ditulis jelas.</p>
  <p>Pilihan 1 salah karena hal yang belum terjadi tidak boleh dicatat seolah-olah sudah terjadi.</p>
  <p>Pilihan 2 salah karena ucapan dan tindakan keluarga bisa menjadi informasi penting untuk dukungan pengguna.</p>
  <p>Pilihan 4 salah karena perasaan pengguna tidak boleh ditulis berdasarkan tebakan semata. Harus dibedakan antara fakta, ucapan, dan penilaian介護職.</p>
  <p>Pilihan 5 salah karena meskipun介護 dilakukan sesuai rencana, tetap perlu dicatat sebagai bukti pelaksanaan dan evaluasi.</p>
  <p>Jadi, catatan介護 boleh memuat判断介護職, asalkan dasarnya jelas dan tidak dicampur dengan fakta secara sembarangan.</p>
</section>`],

  ['2014-065', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 短期目標は評価の際の基準になる</strong></p>
  <p>Dalam evaluasi介護計画,短期目標 menjadi patokan untuk melihat apakah dukungan berjalan sesuai rencana. Jika tujuan pendek tercapai, rencana bisa dilanjutkan atau dinaikkan. Jika tidak, perlu ditinjau ulang.</p>
  <p>Pilihan 1 salah karena責任者 evaluasi介護計画 tidak selalu介護支援専門員.ケアマネジャー mengevaluasi居宅サービス計画, sedangkan計画 tiap layanan dievaluasi oleh pihak layanan terkait.</p>
  <p>Pilihan 3 salah karena意向 pengguna dan keluarga perlu diperhatikan. Mereka bisa merasakan hasil berbeda dari penilaian staf.</p>
  <p>Pilihan 4 salah karena evaluasi dapat dilakukan di luar jadwal jika kondisi berubah atau rencana tidak sesuai.</p>
  <p>Pilihan 5 salah karena bukan hanya hasil akhir yang penting. Proses pelaksanaan juga perlu dinilai agar kualitas layanan meningkat.</p>
  <p>Jadi,短期目標 adalah standar penting dalam evaluasi介護計画.</p>
</section>`],

  ['2014-066', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 構音障害がある</strong></p>
  <p>Dalam kasus Sさん disebutkan bahwa “ろれつが回らず言葉がはっきりしない”, yaitu artikulasi tidak jelas dan kata-kata sulit diucapkan dengan jelas. Ini menunjukkan <strong>構音障害</strong>.</p>
  <p>構音障害 adalah gangguan dalam menghasilkan bunyi atau pengucapan. Orangnya mungkin tahu apa yang ingin dikatakan, tetapi suara dan artikulasinya tidak jelas.</p>
  <p>Pilihan 1,着衣失行, adalah kesulitan memakai pakaian karena gangguan fungsi otak, bukan sekadar lama menaik-turunkan celana.</p>
  <p>Pilihan 3,更年期障害, tidak sesuai karena tidak ada informasi gejala menopause.</p>
  <p>Pilihan 4, gangguan pengaturan suhu tubuh, tidak sesuai karena suhu Sさん biasanya stabil.</p>
  <p>Pilihan 5,パーソナリティ障害, tidak dapat disimpulkan dari emosi yang berubah karena kasus ini berkaitan dengan脳梗塞 dan認知症.</p>
  <p>Jadi, interpretasi yang paling tepat adalah Sさん memiliki構音障害.</p>
</section>`],

  ['2014-067', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 朝食前に腹部を時計回りにマッサージする</strong></p>
  <p>Tujuan介護 adalah memperbaiki便秘 Sさん. Ia tidak suka座薬 dan juga mengurangi minum karena takut pakaian dalam kotor. Jadi dukungan harus tidak memaksa dan sesuai kondisi.</p>
  <p>Memijat perut searah jarum jam sebelum sarapan dapat merangsang gerakan usus. Ini adalah dukungan non-obat yang relatif mudah dilakukan dan tidak langsung bertentangan dengan keinginan Sさん.</p>
  <p>Pilihan 1 salah karena yang diresepkan adalah座薬, bukan緩下剤 minum.介護職 tidak boleh mendorong obat yang tidak diresepkan.</p>
  <p>Pilihan 2 sebenarnya cairan dapat membantu便秘, tetapi Sさん jelas takut minum karena takut mengompol. Langsung menyuruh minum banyak tidak menghormati alasannya.</p>
  <p>Pilihan 3, duduk di toilet setelah sarapan, bisa membantu kebiasaan排便, tetapi soal memilih yang paling sesuai dengan tujuan dan kondisi. Pilihan 5 lebih langsung untuk stimulasi usus tanpa menambah kecemasan排尿.</p>
  <p>Pilihan 4,ストレッチ, dapat membantu, tetapi tidak perlu dibatasi pada bentuk itu dan kurang langsung dibandingマッサージ abdomen.</p>
  <p>Jadi, dukungan yang tepat adalah memijat perut searah jarum jam sebelum sarapan.</p>
</section>`],

  ['2014-068', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 後期高齢者とは75歳以上の高齢者をいう</strong></p>
  <p><strong>後期高齢者</strong> adalah lansia berusia 75 tahun ke atas. Ini istilah penting dalam bidang福祉 dan医療.</p>
  <p>Pilihan 1 salah karena高齢社会 dihitung dari proporsi penduduk usia 65 tahun ke atas, bukan 70 tahun ke atas.高齢社会 berarti 14% sampai kurang dari 21%.</p>
  <p>Pilihan 3 salah karena tanda pengemudi lansia tidak wajib untuk semua orang 65 tahun ke atas. Ada aturan berbeda untuk usia 70 dan 75 tahun.</p>
  <p>Pilihan 4 salah karena第2号被保険者 dalam介護保険 adalah orang usia 40 sampai 64 tahun yang ikut医療保険. Usia 65 ke atas adalah第1号被保険者.</p>
  <p>Pilihan 5 salah karena高齢者虐待防止法 mendefinisikan高齢者 sebagai orang berusia 65 tahun ke atas, bukan 60 tahun.</p>
  <p>Jadi, pernyataan yang benar adalah後期高齢者 berarti usia 75 tahun ke atas.</p>
</section>`],

  ['2014-069', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 短期記憶</strong></p>
  <p>Aさん sulit mengingat nomor telepon yang jarang dipakai dan harus melihat catatan angka satu per satu. Ini menunjukkan kesulitan menyimpan informasi baru dalam waktu singkat.</p>
  <p><strong>短期記憶</strong> adalah memori jangka pendek, yaitu kemampuan menyimpan informasi baru untuk sementara. Contohnya mengingat nomor telepon baru beberapa detik atau menit.</p>
  <p>Pilihan 2,エピソード記憶, adalah ingatan tentang pengalaman pribadi, seperti perjalanan atau kejadian tertentu.</p>
  <p>Pilihan 3,意味記憶, adalah pengetahuan umum, seperti arti kata atau fakta.</p>
  <p>Pilihan 4,手続き記憶, adalah ingatan cara melakukan sesuatu, seperti mengendarai sepeda atau memakai alat.</p>
  <p>Pilihan 5,遠隔記憶, adalah ingatan lama dari masa lalu.</p>
  <p>Karena yang terganggu adalah mengingat nomor yang baru atau jarang digunakan dalam waktu singkat, jawabannya adalah短期記憶.</p>
</section>`],

  ['2014-070', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 脳血管疾患</strong></p>
  <p>Berdasarkan 国民生活基礎調査 tahun 2010, penyebab utama yang paling banyak membuat seseorang membutuhkan介護 adalah <strong>脳血管疾患</strong>, seperti stroke.</p>
  <p>脳血管疾患 dapat meninggalkan berbagai dampak, misalnya片麻痺, gangguan bicara, gangguan menelan, atau penurunan fungsi tubuh. Karena itu, banyak orang membutuhkan介護 setelah mengalaminya.</p>
  <p>Pilihan 1,心疾患, juga dapat menjadi penyebab kebutuhan介護, tetapi bukan yang paling banyak dalam data ini.</p>
  <p>Pilihan 2,呼吸器疾患, bukan penyebab terbanyak.</p>
  <p>Pilihan 3,骨折・転倒, sering menjadi penyebab介護 pada lansia, tetapi pada survei ini bukan nomor satu.</p>
  <p>Pilihan 5,認知症, juga penyebab besar, tetapi jawaban survei tahun 2010 yang ditanyakan adalah脳血管疾患.</p>
  <p>Jadi, penyebab utama terbanyak adalah <strong>脳血管疾患</strong>.</p>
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
console.log(`Updated ${updated} explanations for 2014 batch 061-070.`);
