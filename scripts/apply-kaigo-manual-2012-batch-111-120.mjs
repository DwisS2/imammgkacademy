import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2012-111', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Tidak lagi membicarakan suaminya.</strong></p>
  <p>認知症高齢者の日常生活自立度ランクⅣ berarti認知症 sudah berat dan membutuhkan介護 terus-menerus. Kemampuan memahami keadaan dan menyampaikan pikiran makin menurun.</p>
  <p>Pilihan 4 benar karena jika認知症 semakin maju, Kさん bisa tidak lagi terus mengatakan tentang suaminya. Bukan karena masalah selesai, tetapi karena kemampuan ingatan, bahasa, dan ekspresi berubah.</p>
  <p>Pilihan 1 kurang tepat karena semakin berat認知症, kecil kemungkinan ia makin aktif mencemaskan usaha anaknya secara realistis.</p>
  <p>Pilihan 2 salah karena kemampuan melakukan身の回りのこと biasanya menurun, bukan membaik.</p>
  <p>Pilihan 3 tidak paling tepat karena kekhawatiran soal biaya makan bukan perubahan yang paling dapat diprediksi dari進行 keランクⅣ.</p>
  <p>Pilihan 5 salah karena妄想による問題行動 tidak selalu berlanjut dengan bentuk yang sama. Pada tahap lebih berat, ekspresi perilaku bisa berubah atau melemah.</p>
  <p>Intinya: pada進行認知症, gejala yang dulu menonjol bisa berubah karena fungsi kognitif dan komunikasi makin menurun.</p>
</section>`],
  ['2012-112', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. “Maukah kamu pelan-pelan menceritakan perasaanmu sekarang?”</strong></p>
  <p>Lさん masih sulit menerima障害 setelah事故. Ia merasa kehilangan pekerjaan, olahraga, dan masa depan. Pada kondisi seperti ini,介護職 perluまず傾聴.</p>
  <p>Pilihan 4 benar karena membuka ruang agar Lさん mengungkapkan perasaan tanpa dipaksa. Ini membantu membangun信頼関係.</p>
  <p>Pilihan 1 “kalau berusaha pasti membaik” terdengar menyemangati, tetapi bisa mengabaikan rasa kehilangan dan kondisi障害 nyata.</p>
  <p>Pilihan 2 terlalu cepat mengarahkan ke復職 sebelum menerima perasaan Lさん.</p>
  <p>Pilihan 3 mengajak menonton sepak bola bisa baik nanti, tetapi saat ia sedang mengungkapkan putus asa, mendengar dulu lebih penting.</p>
  <p>Pilihan 5 bertemu teman lama juga bisa menjadi dukungan, tetapi belum tentu siap dan tidak menjawab perasaan saat itu.</p>
  <p>Intinya: saat pengguna mengucapkan kehilangan yang berat, jangan buru-buru memberi solusi. Dengarkan dulu.</p>
</section>`],
  ['2012-113', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 移動支援.</strong></p>
  <p>Lさん ingin ikut障害者スポーツ di地域. Untuk bisa berpartisipasi, ia perlu dukungan pergi ke tempat kegiatan dan kembali dengan aman.</p>
  <p>Pilihan 1 benar karena移動支援 membantu orang dengan障害 keluar rumah untuk kegiatan sosial, olahraga, atau partisipasi masyarakat.</p>
  <p>Pilihan 2行動援護 ditujukan untuk orang dengan kesulitan perilaku berat yang membutuhkan dukungan khusus saat bergerak. Soal tidak menunjukkan itu.</p>
  <p>Pilihan 3重度障害者等包括支援 untuk kebutuhan支援 sangat berat dan menyeluruh, tidak cocok sebagai jawaban utama.</p>
  <p>Pilihan 4居宅介護 adalah bantuan di rumah seperti身体介護 atau家事援助, bukan terutama pergi ke olahraga luar rumah.</p>
  <p>Pilihan 5コミュニケーション支援 ditujukan untuk dukungan komunikasi, bukan mobilitas keスポーツセンター.</p>
  <p>Jadi, untuk ikut kegiatan di luar rumah, kata kuncinya adalah移動支援.</p>
</section>`],
  ['2012-114', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memperhatikan膝折れ pada kaki kanan.</strong></p>
  <p>Lさん sudah bisa menahan berat badan dengan右足. Ia ingin transfer dari tempat tidur ke車いす menggunakan kakinya sendiri. Bantuan harus memaksimalkan kemampuan, tetapi mencegah jatuh.</p>
  <p>Pilihan 5 benar karena右足 menjadi kaki yang diandalkan. Jika膝折れ terjadi, tubuh bisa jatuh saat berdiri atau pivot transfer.</p>
  <p>Pilihan 1 belum tentu benar karena posisi車いす harus disesuaikan dengan sisi yang lebih aman dan kuat. Soal menekankan右足 yang bisa menyangga.</p>
  <p>Pilihan 2 salah karena kaki yang menyangga biasanya diletakkan lebih dekat dan stabil, bukan asal dimajukan ke depan.</p>
  <p>Pilihan 3 salah karena saat berdiri dari duduk, badan perlu sedikit前傾, bukan tegak lurus sejak awal.</p>
  <p>Pilihan 4 salah karena berdiri dengan勢い meningkatkan risiko jatuh. Gerakan harus terkontrol.</p>
  <p>Intinya: saat latihan transfer mandiri, dukung kemampuan yang ada dan awasi titik risiko utama, yaitu lutut kaki penopang.</p>
</section>`],
  ['2012-115', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 嚥下障害.</strong></p>
  <p>Mさん memilikiALS dan球麻痺症状 makin kuat. 球麻痺 memengaruhi otot bicara, menelan, dan pernapasan, sehingga makan dan bernapas menjadi sulit.</p>
  <p>Pilihan 3 benar karena Mさん sudah makanミキサー食 dan dokter menjelaskan kemungkinan胃瘻. Ini menunjukkan嚥下障害 semakin berat.</p>
  <p>Pilihan 1認知障害 bukan gejala utamaALS pada kasus ini.</p>
  <p>Pilihan 2感覚障害 biasanya relatif tidak menonjol padaALS.</p>
  <p>Pilihan 4膀胱直腸障害 juga bukan gejala khas utamaALS.</p>
  <p>Pilihan 5眼球運動障害 biasanya tetap relatif terjaga sampai tahap lanjut dan tidak menjadi gejala yang ditunjukkan soal.</p>
  <p>Intinya: ALS terutama merusak運動 neuron. Pada球麻痺, perhatikan嚥下 dan呼吸.</p>
</section>`],
  ['2012-116', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 特定福祉用具販売.</strong></p>
  <p>簡易浴槽 adalah alat yang berhubungan langsung dengan入浴 dan kebersihan. Dalam介護保険, beberapa福祉用具 yang bersentuhan dengan kulit atau air tidak disewakan, tetapi dibeli melalui特定福祉用具販売.</p>
  <p>Pilihan 1 benar karena簡易浴槽 termasuk対象 dari特定福祉用具販売.</p>
  <p>Pilihan 2生活支援事業 bukan layanan utama untuk membeli簡易浴槽 dalam介護保険.</p>
  <p>Pilihan 3日常生活用具給付等事業 adalah sistem pada障害福祉, tetapi dalam kasus ini Mさん要介護5 dan pertanyaan mengarah pada layanan介護保険 untuk福祉用具.</p>
  <p>Pilihan 4福祉用具貸与 salah karena簡易浴槽 termasuk alat yang umumnya dibeli, bukan disewa.</p>
  <p>Pilihan 5難病患者等居宅生活支援事業 bukan pilihan paling tepat untuk簡易浴槽 pada konteks ini.</p>
  <p>Tips: alat入浴 seperti腰掛便座,入浴補助用具,簡易浴槽 sering masuk特定福祉用具販売.</p>
</section>`],
  ['2012-117', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Bekerja sama dengan tenaga medis dan mengelola kondisi tubuh.</strong></p>
  <p>Mさん ingin menghadiri pernikahan putrinya. KondisinyaALS lanjut,嚥下 dan呼吸 memburuk, sehingga rencana keluar rumah harus aman dan melibatkan tim.</p>
  <p>Pilihan 1 benar karena訪問介護員 berperan mengamati kondisi harian, membantu aktivitas, melaporkan perubahan, dan bekerja sama dengan医療職 agar体調管理 aman.</p>
  <p>Pilihan 2 salah karena mengajarkan痰の吸引 adalah peran medis atau tenaga yang memiliki pelatihan dan kewenangan khusus, bukan peran umum訪問介護員.</p>
  <p>Pilihan 3下見結婚式場 lebih cocok untuk作業療法士 atauケアマネジャー bersama tim terkait aksesibilitas, bukan peran paling utama訪問介護員 dalam pilihan ini.</p>
  <p>Pilihan 4工夫スイッチ意思伝達装置 lebih cocok untuk作業療法士 atau ahli alat bantu.</p>
  <p>Pilihan 5対応方法人工呼吸器事故 juga merupakan area医療職 yang harus memberi instruksi khusus.</p>
  <p>Intinya:訪問介護員 mendukung kehidupan sehari-hari dan menghubungkan informasi kondisi pengguna dengan tim medis.</p>
</section>`],
  ['2012-118', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Perubahan berat badan.</strong></p>
  <p>Nさん mengalami心不全. Pada心不全, tubuh mudah menahan cairan sehingga munculむくみ,息切れ, perut terasa penuh, dan berat badan naik cepat.</p>
  <p>Pilihan 2 benar karena体重の変化 adalah informasi sangat penting untuk訪問看護師. Kenaikan berat badan mendadak bisa menunjukkan retensi cairan dan memburuknya心不全.</p>
  <p>Pilihan 1口臭 bukan prioritas utama untuk心不全.</p>
  <p>Pilihan 3便の回数 penting untuk生活, tetapi tidak sepenting berat badan dalam menilai memburuknya心不全.</p>
  <p>Pilihan 4睡眠時間 bisa berhubungan dengan sesak malam, tetapi data paling langsung dari pilihan yang ada adalah体重.</p>
  <p>Pilihan 5家事動作 penting untuk kemampuan hidup, tetapi laporan prioritas ke看護師 adalah perubahan kondisi fisik terkait心不全.</p>
  <p>Intinya: pada心不全, pantau berat badan, edema, sesak, kelelahan, dan jumlah urine.</p>
</section>`],
  ['2012-119', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mengajak membuat makanan bersama.</strong></p>
  <p>Setelah gejala心不全 membaik, dokter menyarankan bergerak sedikit demi sedikit. 支援 harus mendorong aktivitas ringan yang aman, bukan langsung aktivitas berat.</p>
  <p>Pilihan 3 benar karena memasak bersama adalah aktivitas harian yang bisa disesuaikan bebannya. Nさん dapat ikut bagian ringan sambil tetap diawasi.</p>
  <p>Pilihan 1 salah karena menambah jumlah makan sekali banyak tidak sesuai. Pada心不全, pola makan, garam, dan beban tubuh perlu diperhatikan.</p>
  <p>Pilihan 2 salah karena pergi belanja dapat membebani jantung, apalagi rumahnya di lantai 3 tanpa elevator.</p>
  <p>Pilihan 4 salah karena mengangkat futon dan membersihkan adalah aktivitas berat.</p>
  <p>Pilihan 5 salah karena mandi lama membebani jantung dan berisiko memperburuk心不全.</p>
  <p>Jadi, pemulihan aktivitas dimulai dari kegiatan ringan, pendek, aman, dan bermakna.</p>
</section>`],
  ['2012-120', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menganjurkan konsultasi tentang pindah ke lantai 1.</strong></p>
  <p>Nさん sudah mendekati kondisi sebelum sakit, tetapi tetap memiliki riwayat心不全, tinggal sendiri di lantai 3 tanpa elevator, dan keponakan yang membantu金銭管理 pindah jauh. Dukungan harus menjaga自立 jangka panjang.</p>
  <p>Pilihan 4 benar karena tinggal di lantai 3 tanpa elevator memberi beban besar pada jantung dan aktivitas sehari-hari. Konsultasi pindah ke lantai 1 membantu mencegah kekambuhan dan mendukung hidup mandiri.</p>
  <p>Pilihan 1 salah karena langsung menghentikan訪問介護 tidak tepat; perubahan dukungan harus dievaluasi bersamaケアマネジャー dan kondisi Nさん.</p>
  <p>Pilihan 2 salah karena訪問介護員 tidak mengambil alih pengelolaan uang pribadi. Perlu sistem dukungan yang tepat seperti相談支援 atau権利擁護 bila dibutuhkan.</p>
  <p>Pilihan 3 salah karena menyuruh Nさん mengunjungi keponakan jauh sendiri tidak realistis dan bisa membebani tubuh.</p>
  <p>Pilihan 5 salah karena味付け yang lebih asin dapat memperburuk高血圧 dan心不全.</p>
  <p>Intinya: dukung自立 dengan lingkungan yang aman, bukan mengambil alih uang atau membiarkan beban fisik besar tetap ada.</p>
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
console.log(`Updated ${updated} explanations for 2012 batch 111-120.`);
