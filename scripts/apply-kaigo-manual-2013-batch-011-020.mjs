import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2013-011', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Masa berlaku kualifikasi介護支援専門員 adalah 5 tahun.</strong></p>
  <p>介護支援専門員（ケアマネジャー） adalah profesi yang menyusun rencana layanan dan menghubungkan pengguna dengan layanan介護保険. Karena tugasnya berhubungan langsung dengan sistem dan layanan, kualifikasinya harus diperbarui secara berkala.</p>
  <p><strong>Poin utamanya:</strong> kualifikasi介護支援専門員 berlaku selama <strong>5 tahun</strong>. Jadi, pilihan 3 tepat.</p>
  <p>Pilihan 1 salah karena ujian実務研修受講試験 dilaksanakan oleh <strong>都道府県</strong>, bukan市町村.</p>
  <p>Pilihan 2 salah karena syarat pengalaman praktik untuk mengikuti ujian bukan 3 tahun, melainkan pada dasarnya <strong>5 tahun</strong> sesuai bidang yang ditentukan.</p>
  <p>Pilihan 4 salah karena kewajiban menjaga rahasia diatur dalam <strong>介護保険法</strong>, bukan社会福祉法.</p>
  <p>Pilihan 5 salah karena orang yang menjadi成年被後見人 atau被保佐人 termasuk alasan kehilangan atau tidak dapat mempertahankan kualifikasi menurut ketentuan saat itu.</p>
  <p>Jadi, yang paling tepat adalah memahami bahwa kualifikasiケアマネジャー memiliki masa berlaku 5 tahun dan perlu pembaruan.</p>
</section>`],
  ['2013-012', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Orang berusia 65 tahun ke atas juga termasuk dalam definisi障害者.</strong></p>
  <p>Soal ini menanyakan definisi「障害者」dalam障害者自立支援法. Dalam hukum ini, yang dimaksud障害者 pada dasarnya adalah orang dewasa yang memiliki障害, termasuk orang lanjut usia jika memenuhi kondisi tersebut.</p>
  <p>Pilihan 2 benar karena <strong>障害者 yang berusia 65 tahun ke atas tetap termasuk</strong> dalam cakupan hukum ini.</p>
  <p>Pilihan 1 salah karena anak di bawah 18 tahun diperlakukan sebagai <strong>障害児</strong>, bukan sebagai障害者 dalam pengertian orang dewasa pada hukum ini.</p>
  <p>Pilihan 3 salah karena発達障害 juga termasuk dalam cakupan支援.</p>
  <p>Pilihan 4 salah karena高次脳機能障害 juga dapat termasuk dalam対象障害.</p>
  <p>Pilihan 5 salah karena双極性感情障害 termasuk dalam gangguan mental, sehingga tidak otomatis dikecualikan.</p>
  <p>Catatan belajar: nama hukum ini kemudian berubah menjadi障害者総合支援法, dan cakupannya diperluas, termasuk dukungan untuk難病等.</p>
</section>`],
  ['2013-013', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Penilaian障害程度区分 dilakukan oleh市町村審査会.</strong></p>
  <p>Soal ini membahas sistem dukungan bagi penyandang disabilitas di daerah. Untuk menentukan tingkat kebutuhan dukungan, diperlukan proses penilaian yang resmi.</p>
  <p>Pilihan 4 benar karena審査判定 untuk障害程度区分 dilakukan oleh <strong>市町村審査会</strong>. Artinya, proses ini berada pada mekanisme pemeriksaan di tingkat市町村.</p>
  <p>Pilihan 1 salah karena地域活動支援センター berfungsi menyediakan kegiatan kreatif, produksi, dan交流 sosial. Bukan tempat untuk melakukan判定 medis atau psikologis.</p>
  <p>Pilihan 2 salah karena基幹相談支援センター pada dasarnya didirikan oleh市町村 atau melalui委託, bukan oleh都道府県 sebagai aturan utama.</p>
  <p>Pilihan 3 salah karena知的障害者相談員 tidak ditugaskan oleh厚生労働大臣. Penugasan dilakukan oleh都道府県知事 atau wali kota kota besar yang ditentukan.</p>
  <p>Pilihan 5 salah karena jumlah負担 pengguna tidak ditentukan oleh市町村障害福祉計画, melainkan berdasarkan aturan制度.</p>
  <p>Jadi, kunci soal ini adalah membedakan fungsi lembaga相談, pusat kegiatan, dan lembaga審査.</p>
</section>`],
  ['2013-014', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. P市社会福祉協議会.</strong></p>
  <p>Cさん mulai kesulitan mengatur pembayaran tagihan dan pembicaraannya menjadi kurang jelas. Karena itu, layanan yang disarankan adalah日常生活自立支援事業.</p>
  <p>日常生活自立支援事業 adalah layanan untuk membantu orang yang kemampuan menilainya mulai menurun, misalnya karena認知症, intellectual disability, atau gangguan mental, tetapi masih dapat membuat kontrak layanan.</p>
  <p>Layanan ini membantu hal praktis seperti penggunaan layanan福祉, prosedur administrasi, pembayaran, dan pengelolaan uang sehari-hari.</p>
  <p>Pilihan 4 benar karena tempat konsultasi yang dekat dengan warga biasanya adalah <strong>市町村社会福祉協議会</strong>. Pelaksana utamanya adalah社会福祉協議会 di tingkat都道府県 atau指定都市, dengan窓口 di tingkat lokal.</p>
  <p>Pilihan 1 salah karena国民生活センター lebih berhubungan dengan masalah konsumen.</p>
  <p>Pilihan 2 salah karena家庭裁判所 berkaitan dengan成年後見制度, bukan pintu konsultasi utama untuk日常生活自立支援事業.</p>
  <p>Pilihan 3 salah karena年金事務所 menangani urusan年金, bukan dukungan kehidupan harian.</p>
  <p>Pilihan 5 salah karena認知症専門医 penting untuk diagnosis dan pengobatan, tetapi bukan窓口制度 ini.</p>
</section>`],
  ['2013-015', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Dalam日常生活自立支援事業 ada専門員 yang menangani konsultasi awal dan kontrak.</strong></p>
  <p>Soal ini menanyakan制度 yang melindungi hak dan kepentingan pribadi. Salah satunya adalah日常生活自立支援事業, yaitu dukungan bagi orang yang kemampuan menilainya mulai menurun agar tetap bisa hidup aman di masyarakat.</p>
  <p>Pilihan 3 benar karena dalam日常生活自立支援事業, <strong>専門員</strong> melakukan konsultasi awal, penilaian kebutuhan, penyusunan rencana, kontrak, dan pemantauan. Pelaksanaan bantuan sehari-hari dapat dilakukan oleh生活支援員.</p>
  <p>Pilihan 1 salah karena成年後見制度 bukan hanya dua jenis. Ada tiga kategori utama: <strong>後見・保佐・補助</strong>.</p>
  <p>Pilihan 2 salah karena日常生活自立支援事業 tetap perlu memastikan kemampuan orang tersebut untuk memahami dan membuat kontrak.</p>
  <p>Pilihan 4 salah karena perlindungan data pribadi memiliki pengecualian tertentu. Tidak semua pemberian informasi tanpa persetujuan selalu dilarang.</p>
  <p>Pilihan 5 salah karena高齢者虐待防止法 juga mengatur虐待 oleh従事者施設等, bukan hanya oleh keluarga atau養護者.</p>
  <p>Jadi, pilihan 3 paling tepat karena menjelaskan peran専門員 dalam proses dukungan.</p>
</section>`],
  ['2013-016', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 緊急措置入院 digunakan ketika prosedur措置入院 biasa tidak sempat dilakukan.</strong></p>
  <p>Soal ini membahas bentuk入院 dalam精神保健福祉法. Intinya, jenis入院 berbeda tergantung kebutuhan medis, risiko, persetujuan本人, dan persetujuan家族/保護者.</p>
  <p>Pilihan 1 benar. 緊急措置入院 digunakan ketika ada risiko kuat melukai diri sendiri atau orang lain, tetapi prosedur措置入院 biasa tidak dapat segera dilakukan. Dalam keadaan darurat, keputusan dapat dilakukan berdasarkan pemeriksaan oleh satu精神保健指定医.</p>
  <p>Pilihan 2 salah karena措置入院 tidak berdasarkan persetujuan本人 atau保護者. Pada prinsipnya, perlu penilaian oleh dua指定医 dan keputusan oleh都道府県知事.</p>
  <p>Pilihan 3 salah karena医療保護入院 bukan berdasarkan keinginan本人. Ini digunakan ketika指定医 menilai入院 diperlukan dan ada persetujuan家族等.</p>
  <p>Pilihan 4 salah karena任意入院 adalah入院 berdasarkan kehendak本人, bukan persetujuan保護者.</p>
  <p>Pilihan 5 salah karena応急入院 dapat dilakukan tanpa persetujuan本人 atau保護者 berdasarkan penilaian指定医, dengan batas waktu tertentu. Pernyataan dalam pilihan tidak tepat.</p>
  <p>Kunci belajar: bedakan入院 karena本人 setuju,入院 karena keluarga menyetujui, dan入院 darurat karena risiko keselamatan.</p>
</section>`],
  ['2013-017', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Saat didirikan,特別養護老人ホーム ditujukan bagi lansia 65 tahun ke atas yang membutuhkan perawatan terus-menerus karena gangguan fisik atau mental yang berat.</strong></p>
  <p>特別養護老人ホーム mulai dibentuk pada tahun 1963. Pada masa awal, targetnya adalah lansia yang membutuhkan介護 terus-menerus karena kondisi fisik atau mental yang berat.</p>
  <p>Pilihan 2 benar karena sesuai dengan tujuan awal pendirian特別養護老人ホーム.</p>
  <p>Pilihan 1 salah karena施設 untuk lansia yang mengalami kesulitan ekonomi adalah養護老人ホーム, bukan特別養護老人ホーム.</p>
  <p>Pilihan 3 salah karena pada masa awal, pandangan施設 masih kuat sebagai tempat収容. Gagasan sebagai「生活の場」berkembang kemudian.</p>
  <p>Pilihan 4 salah karena short stay belum menjadi kewajiban saat特別養護老人ホーム pertama kali didirikan.</p>
  <p>Pilihan 5 salah karena寮母 bukan profesi名称独占 seperti介護福祉士.</p>
  <p>Jadi, pilihan 2 paling tepat karena menjelaskan sasaran awal特別養護老人ホーム.</p>
</section>`],
  ['2013-018', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 介護福祉士 harus bekerja sama dengan pihak terkait layanan福祉.</strong></p>
  <p>Soal ini menanyakan isi社会福祉士及び介護福祉士法 tentang介護福祉士. Dalam praktik,介護福祉士 tidak bekerja sendirian, tetapi berkolaborasi dengan banyak profesi dan lembaga.</p>
  <p>Pilihan 1 benar karena hukum mengatur bahwa介護福祉士 harus menjaga連携 dengan pihak terkait layanan福祉 dan pihak lain yang relevan.</p>
  <p>Pilihan 2 salah karena kewajiban menjaga rahasia tidak berhenti saat tidak lagi bekerja. Rahasia tetap harus dijaga setelah berhenti dari pekerjaan.</p>
  <p>Pilihan 3 salah karena revisi hukum menekankan努力 untuk meningkatkan pengetahuan dan keterampilan, bukan kewajiban menghadiri pelatihan dalam bentuk seperti pilihan ini.</p>
  <p>Pilihan 4 salah karena penggunaan nama介護福祉士 saat資格停止 dikenai sanksi denda, bukan hukuman penjara 1 tahun seperti pernyataan tersebut.</p>
  <p>Pilihan 5 salah karena信用失墜行為の禁止 sudah ada sejak awal. Revisi 2007 terutama menambahkan誠実義務 dan努力義務 untuk meningkatkan kualitas.</p>
  <p>Jadi, jawaban paling tepat adalah pilihan 1:介護福祉士 wajib bekerja sama dengan関係者.</p>
</section>`],
  ['2013-019', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memastikan cara makan yang paling mudah bagi Aさん.</strong></p>
  <p>Aさん memiliki右片麻痺 dan baru masuk施設. Dalam支援 yang menghormati自己決定,介護職 tidak langsung menentukan semuanya, tetapi terlebih dahulu bertanya dan memastikan cara yang diinginkan atau paling mudah bagi本人.</p>
  <p>Pilihan 2 benar karena介護職確認 dulu bagaimana Aさん dapat makan dengan nyaman dan aman. Ini menghormati kemampuan, kebiasaan, dan pilihan本人.</p>
  <p>Pilihan 1 salah karena langsung memberi tahu tempat duduk yang sudah ditentukan tanpa確認 ke本人 kurang menghormati自己決定.</p>
  <p>Pilihan 3 salah karena langsung memakaikan apron bisa terasa memaksa jika belum確認 kebutuhan atau keinginan Aさん.</p>
  <p>Pilihan 4 salah karena langsung memotong lauk berarti mengambil alih bantuan tanpa確認 apakah Aさん memang membutuhkannya.</p>
  <p>Pilihan 5 salah karena全介助 terlalu berlebihan jika belum dinilai kemampuan makan Aさん.</p>
  <p>Prinsipnya: sebelum membantu, pastikan dulu apa yang bisa dilakukan本人 dan bantuan apa yang benar-benar dibutuhkan.</p>
</section>`],
  ['2013-020', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Bertanya apakah Dさん merasa ingin buang air kecil.</strong></p>
  <p>Dさん selama ini memakai popok di rumah karena sering mengotori pakaian dalam. Namun, keluarga mengatakan bahwa dari ekspresi wajahnya mereka dapat memperkirakan尿意. Selain itu, komunikasi verbal masih bisa dilakukan.</p>
  <p>Karena tujuannya adalah menuju排泄の自立, langkah pertama adalah memahami kondisi本人. Pilihan 3 benar karena介護職 perlu bertanya langsung apakah Dさん merasa ingin buang air kecil.</p>
  <p>Pilihan 1 salah karena langsung mengatakan popok harus segera dilepas dapat membuat本人 tidak nyaman dan tidak membangun kepercayaan.</p>
  <p>Pilihan 2 salah karena kemampuan duduk di toilet memang penting, tetapi sebelum itu perlu memastikan dulu apakah本人 merasakan尿意.</p>
  <p>Pilihan 4 salah karena bertanya apakah bisa menahan urine bukan langkah awal yang paling tepat. Fokus awal adalah menangkap tanda dan keinginan buang air.</p>
  <p>Pilihan 5 salah karena menganjurkan minuman diuretik tidak sesuai dengan tujuan awal dan bisa memperburuk masalah排泄.</p>
  <p>Jadi, langkah pertama yang tepat adalah bertanya dengan tenang tentang尿意 dan membangun pola bantuan berdasarkan kondisi Dさん.</p>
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
console.log(`Updated ${updated} explanations for 2013 batch 011-020.`);
