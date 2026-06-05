import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2014-081', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 無関心</strong></p>
  <p>Pada認知症, selain gangguan memori, dapat muncul penurunan motivasi atau意欲低下. Gejala yang sering muncul bersama kondisi ini adalah <strong>無関心</strong>, yaitu tidak tertarik atau tidak peduli terhadap hal sekitar.</p>
  <p>Pilihan 1,希死念慮, berarti pikiran ingin mati. Ini lebih kuat berkaitan dengan depresi berat, bukan gejala khas yang ditanyakan bersama意欲低下 pada認知症.</p>
  <p>Pilihan 2,罪悪感, juga sering dibahas pada depresi, bukan jawaban utama untuk認知症.</p>
  <p>Pilihan 3,幻覚, dapat muncul pada beberapa jenis認知症 sepertiレビー小体型認知症, tetapi tidak secara langsung berarti muncul bersama意欲低下.</p>
  <p>Pilihan 4,収集癖, adalah kebiasaan mengumpulkan barang, bukan gejala yang paling tepat.</p>
  <p>Jadi,意欲低下 pada認知症 paling dekat dengan無関心.</p>
</section>`],

  ['2014-082', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 感情を抑えられないのは感情失禁である</strong></p>
  <p><strong>感情失禁</strong> adalah kondisi ketika seseorang sulit mengendalikan emosi, misalnya tiba-tiba menangis, marah, atau tertawa secara tidak proporsional.</p>
  <p>Pilihan 1 salah karena mengira payung di tempat payung sebagai manusia adalah錯覚, yaitu salah mengenali benda nyata.幻視 berarti melihat sesuatu yang sebenarnya tidak ada.</p>
  <p>Pilihan 3 salah karena食欲が異常に亢進する adalah過食.異食 berarti memakan benda yang bukan makanan, seperti kertas atau plastik.</p>
  <p>Pilihan 4 salah karena夕暮れ症候群 adalah kondisi gelisah, ingin pulang, atau徘徊 yang muncul menjelang sore. Mengantuk pada sore hari bukan definisinya.</p>
  <p>Pilihan 5 salah karena berjalan tanpa tujuan disebut徘徊.常同行動 adalah mengulang gerakan atau tindakan yang sama secara berulang.</p>
  <p>Jadi, penjelasan BPSD yang paling tepat adalah pilihan 2.</p>
</section>`],

  ['2014-083', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 見当識障害</strong></p>
  <p>Istri dengan認知症 berkata kepada suaminya, “Suami saya akan pulang. Silakan Anda pulang.” Padahal orang di depannya adalah suaminya sendiri.</p>
  <p>Ini menunjukkan ia tidak dapat mengenali situasi dan orang di sekitarnya dengan benar. Gangguan seperti ini disebut <strong>見当識障害</strong>.</p>
  <p>Pilihan 1,実行機能障害, adalah kesulitan merencanakan atau menjalankan langkah-langkah aktivitas.</p>
  <p>Pilihan 2,失行, adalah kesulitan melakukan gerakan yang seharusnya bisa dilakukan walaupun kekuatan tubuh cukup.</p>
  <p>Pilihan 3,意識混濁, adalah kesadaran yang menurun atau kabur.</p>
  <p>Pilihan 5,エピソード記憶障害, adalah gangguan ingatan tentang pengalaman pribadi. Kasus ini lebih jelas sebagai salah mengenali orang dan situasi saat ini.</p>
  <p>Jadi, gejala istri tersebut adalah見当識障害.</p>
</section>`],

  ['2014-084', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 地域の認知症医療の連携を強化する役割をもつ</strong></p>
  <p><strong>認知症疾患医療センター</strong> adalah pusat medis yang menjadi basis koordinasi認知症 di地域. Perannya mencakup diagnosis, konsultasi, dukungan medis, dan memperkuat kerja sama antara医療 dan介護.</p>
  <p>Pilihan 1 salah karena pusat ini bukan sekadar rumah sakit jiwa tempat pasien認知症 dirawat inap.</p>
  <p>Pilihan 2 salah karena kewajiban penempatan tidak diringkas hanya pada認知症専門医 dan作業療法士 seperti pilihan itu.</p>
  <p>Pilihan 3 salah karena要介護認定 dilakukan oleh市町村 melalui mekanisme介護保険, bukan oleh認知症疾患医療センター.</p>
  <p>Pilihan 4 salah karena成年後見人 dipilih oleh家庭裁判所, bukan oleh pusat medis ini.</p>
  <p>Jadi, peran paling tepat dari認知症疾患医療センター adalah memperkuat jaringan medis認知症 di地域.</p>
</section>`],

  ['2014-085', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 家族介護者の会を紹介する</strong></p>
  <p>Dさん merawat ibunya yang memiliki認知症 dan被害妄想. Ia berkata bahwa penderitaan ini hanya dimengerti oleh orang yang pernah mengalaminya dan tidak punya tempat untuk mengeluh.</p>
  <p>Kalimat ini menunjukkan Dさん membutuhkan dukungan dari orang yang mengalami situasi serupa. Karena itu, memperkenalkan <strong>家族介護者の会</strong> adalah pilihan paling tepat.</p>
  <p>Pilihan 1,相談 ke dokter keluarga, bisa berguna jika ada masalah medis ibu, tetapi kebutuhan utama Dさん sekarang adalah dukungan emosional sebagai caregiver.</p>
  <p>Pilihan 2, menyarankan masuk施設, terlalu cepat dan tidak langsung menjawab keluhan Dさん.</p>
  <p>Pilihan 4, belajar teknik介護, mungkin membantu, tetapi Dさん terutama mengatakan ingin dipahami dan bisa mengeluh.</p>
  <p>Pilihan 5, menenangkan dengan “semua orang juga begitu”, bisa membuat perasaannya dianggap ringan.</p>
  <p>Jadi, dukungan yang paling sesuai adalah menghubungkan Dさん dengan kelompok keluarga caregiver.</p>
</section>`],

  ['2014-086', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. ICF lebih menekankan lingkungan dan interaksi lingkungan dengan individu daripada ICIDH</strong></p>
  <p>Perubahan dari ICIDH ke ICF adalah perubahan cara melihat disabilitas. ICIDH cenderung melihat gangguan, ketidakmampuan, dan hambatan secara linear.</p>
  <p>ICF melihat fungsi manusia lebih luas. Bukan hanya “apa yang tidak bisa dilakukan”, tetapi juga “apa yang bisa dilakukan jika lingkungan mendukung”. Karena itu, faktor lingkungan dan interaksi antara individu dengan lingkungan menjadi sangat penting.</p>
  <p>Pilihan 1 tidak tepat karena kritik utama bukan sekadar klasifikasi機能・形態障害 yang kurang.</p>
  <p>Pilihan 2 kurang tepat jika dikatakan ICF hanya peralihan dari医学モデル ke社会モデル. ICF menggabungkan sudut pandang medis dan sosial dalam model biopsikososial.</p>
  <p>Pilihan 3 salah karena kritiknya bukan hanya tidak sesuai untuk身体障害.</p>
  <p>Pilihan 4 salah karena dalam ICIDH,能力障害 lebih dekat dengan活動制限 dalam ICF, bukan参加制約.</p>
  <p>Jadi, inti ICF adalah memperhatikan fungsi, lingkungan, dan interaksi keduanya.</p>
</section>`],

  ['2014-087', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. すべての人を社会の一員として包み込み，共に支えあう</strong></p>
  <p><strong>ソーシャルインクルージョン</strong> berarti memasukkan semua orang sebagai bagian dari masyarakat dan saling mendukung. Dalam bahasa Indonesia, bisa dipahami sebagai inklusi sosial.</p>
  <p>Konsep ini tidak hanya untuk penyandang disabilitas. Orang miskin, orang yang terisolasi, orang dengan latar belakang sulit, dan siapa pun yang rentan tersingkir juga termasuk.</p>
  <p>Pilihan 2 lebih dekat denganノーマライゼーション, yaitu membantu orang hidup seperti orang sebaya tanpa disabilitas.</p>
  <p>Pilihan 3 lebih dekat dengan自己決定 dan自立生活, yaitu memilih hidup sendiri dengan dukungan yang diperlukan.</p>
  <p>Pilihan 4 lebih dekat denganエンパワメント, yaitu memulihkan kekuatan dan kemampuan memecahkan masalah.</p>
  <p>Pilihan 5 lebih dekat denganリハビリテーション dalam arti pemulihan hak dan kehidupan yang sesuai.</p>
  <p>Jadi,理念ソーシャルインクルージョン adalah semua orang dirangkul sebagai anggota masyarakat.</p>
</section>`],

  ['2014-088', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. びらんを防ぐために肛門周囲を清潔に保つ</strong></p>
  <p>Pada orang dengan HIV yang kekebalan tubuhnya menurun, infeksi dan kerusakan kulit perlu dicegah. Area sekitar anus mudah iritasi atauびらん, sehingga harus dijaga bersih.</p>
  <p>Pilihan 1 salah karena makanan mentah berisiko membawa bakteri atau parasit. Saat imun rendah, makanan sebaiknya dimasak matang.</p>
  <p>Pilihan 2 salah karena HIV tidak menular melalui kontak kulit biasa, berjabat tangan, atau kehidupan sehari-hari normal.</p>
  <p>Pilihan 4 salah karena menghindari semua sinar matahari bukan cara mencegah日和見感染. Paparan matahari secukupnya dan hidup teratur tetap penting.</p>
  <p>Pilihan 5 salah karena口腔ケア tetap penting. Jika mulut tidak dibersihkan, bakteri dapat bertambah dan meningkatkan risiko infeksi, termasuk pneumonia aspirasi.</p>
  <p>Jadi, menjaga kebersihan area anus untuk mencegahびらん adalah対応 yang tepat.</p>
</section>`],

  ['2014-089', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 壮年期には親と死別した後の生活への適応を支援する</strong></p>
  <p>Pada orang dengan知的障害, dukungan perlu disesuaikan denganライフステージ. Pada壮年期, orang tua yang selama ini menjadi pengasuh utama dapat menua atau meninggal. Karena itu, dukungan adaptasi setelah kehilangan orang tua menjadi penting.</p>
  <p>Pilihan 1 salah karena ketidakseimbangan pertumbuhan fisik dan mental lebih banyak diperhatikan pada masa青年期, bukan bayi.</p>
  <p>Pilihan 2 salah karena program kemandirian untuk pekerjaan masa depan lebih sesuai pada usia sekolah menengah atau remaja, bukan幼児期.</p>
  <p>Pilihan 3 kurang tepat karena dukungan penerimaan障害 oleh keluarga tidak hanya pada成人期. Itu perlu sejak障害 diketahui.</p>
  <p>Pilihan 5 kurang tepat karena pada老年期, dukungan juga perlu mengarah pada介護保険サービス sesuai usia dan kondisi, bukan hanya障害福祉サービス.</p>
  <p>Jadi, dukungan yang paling sesuai adalah membantu adaptasi hidup setelah berpisah atau kehilangan orang tua pada壮年期.</p>
</section>`],

  ['2014-090', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 「Eちゃんは，これから遊園地に行きます」</strong></p>
  <p>Untuk anak dengan自閉症スペクトラム障害, komunikasi sebaiknya jelas, konkret, dan singkat. Kalimat “Eちゃん akan pergi ke taman bermain sekarang” memberi informasi langsung tanpa syarat yang membingungkan.</p>
  <p>Pilihan 1 kurang tepat karena “lebih banyak air” adalah ungkapan yang tidak jelas. Anak mungkin tidak tahu seberapa banyak.</p>
  <p>Pilihan 2 salah karena “kalau jadi anak baik” terlalu abstrak. Anak mungkin tidak memahami standar “baik” yang dimaksud.</p>
  <p>Pilihan 3 memberi terlalu banyak instruksi sekaligus: cuci tangan, makan, sikat gigi, lalu pergi. Lebih baik instruksi diberikan satu per satu.</p>
  <p>Pilihan 4 memakai ancaman atau syarat negatif. Ini dapat meningkatkan kebingungan atau kecemasan.</p>
  <p>Jadi, komunikasi yang tepat adalah menyampaikan informasi secara sederhana dan konkret seperti pilihan 5.</p>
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
console.log(`Updated ${updated} explanations for 2014 batch 081-090.`);
