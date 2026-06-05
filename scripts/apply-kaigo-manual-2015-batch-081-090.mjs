import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2015-081', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Tidak bisa tidur dengan cukup.</strong></p>
  <p>Gejala demensia dibagi menjadi core symptoms atau中核症状 dan BPSD atau行動・心理症状.</p>
  <p>中核症状 muncul langsung karena kerusakan fungsi otak, seperti memory impairment, disorientation, aphasia, agnosia, apraxia, dan gangguan berhitung.</p>
  <p>BPSD dipengaruhi kondisi psikologis, lingkungan, dan hubungan dengan sekitar, misalnya wandering, delusion, kekerasan, gangguan tidur, dan kecemasan.</p>
  <p>Tidak bisa tidur cukup termasuk sleep disturbance, yaitu BPSD.</p>
  <p>Pilihan 1 adalah kesulitan mengenali orang dekat, lebih dekat ke disorientation atau agnosia sebagai中核症状.</p>
  <p>Pilihan 2 adalah aphasia atau kesulitan mengeluarkan kata.</p>
  <p>Pilihan 4 adalah apraxia, yaitu tidak dapat melakukan tindakan yang sebenarnya sudah dikenal.</p>
  <p>Pilihan 5 adalah gangguan berhitung, termasuk gangguan fungsi kognitif inti.</p>
</section>`],
  ['2015-082', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Tidak dapat membuat rencana dan mengatur urutan kerja.</strong></p>
  <p>実行機能障害 atau executive dysfunction adalah gangguan kemampuan merencanakan, menyusun langkah, memulai, dan menyelesaikan tindakan untuk mencapai tujuan.</p>
  <p>Orang mungkin tahu tujuan umum, tetapi tidak bisa menentukan urutan apa yang harus dilakukan.</p>
  <p>Contohnya ingin memasak, tetapi bingung langkah awal, urutan bahan, atau kapan mematikan kompor.</p>
  <p>Pilihan 1, 3, dan 4 lebih dekat ke gangguan pemahaman dan judgment saat menghadapi situasi berbeda atau beberapa informasi sekaligus.</p>
  <p>Pilihan 5 adalah memory impairment, yaitu sulit mengingat hal baru atau hal penting.</p>
</section>`],
  ['2015-083', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Tidak memahami aturan sosial dan norma umum.</strong></p>
  <p>Frontotemporal dementia sering memengaruhi area otak yang berhubungan dengan kontrol perilaku, kepribadian, dan norma sosial.</p>
  <p>Karena itu, gejala khasnya bisa berupa perilaku tidak pantas, kurang empati, mengikuti dorongan sendiri, atau mengabaikan aturan sosial.</p>
  <p>Pilihan 2 lebih khas Parkinson, yaitu gerak lambat dan kaku.</p>
  <p>Pilihan 3 menggambarkan emotional incontinence, yang sering terlihat pada vascular dementia atau gangguan otak tertentu.</p>
  <p>Pilihan 4 menggambarkan visual hallucination konkret, khas Lewy body dementia.</p>
  <p>Pilihan 5 menggambarkan executive dysfunction yang sering terlihat pada Alzheimer disease, meskipun fungsi eksekutif juga bisa terganggu pada berbagai demensia.</p>
</section>`],
  ['2015-084', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengganti dengan nasi biasa dan bertanya, "Sekarang sudah tidak apa-apa?"</strong></p>
  <p>Lewy body dementia sering disertai幻視 atau visual hallucination dan ilusi.</p>
  <p>Jika orang melihat furikake seperti semut, bagi orang itu semut tersebut terasa benar-benar ada.</p>
  <p>Memaksa makan atau membantah "tidak ada semut" biasanya tidak efektif dan dapat meningkatkan kecemasan.</p>
  <p>Respons yang tepat adalah mengganti makanan yang memicu ilusi, lalu memastikan apakah ia merasa aman untuk makan.</p>
  <p>Pilihan 1 salah karena bagi orang tersebut, itu sama saja seperti menyuruh makan semut.</p>
  <p>Pilihan 2 salah karena menyangkal pengalaman yang ia lihat tidak menyelesaikan rasa takut.</p>
  <p>Pilihan 3 kurang tepat karena makanan favorit tidak menghilangkan masalah utama, yaitu nasi terlihat seperti ada semut.</p>
  <p>Pilihan 5 salah karena masalahnya bukan tidak lapar atau pilih-pilih, tetapi tidak bisa makan karena persepsi visualnya.</p>
</section>`],
  ['2015-085', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mengawasi dan mendukung orang dengan demensia serta keluarganya.</strong></p>
  <p>認知症サポーター adalah orang yang memahami demensia dan mendukung orang dengan demensia serta keluarga di masyarakat.</p>
  <p>Mereka bukan spesialis介護 profesional, tetapi warga yang belajar cara memahami dan membantu secara tepat.</p>
  <p>Pilihan 2 salah karena target pembinaan bukan 100 ribu, tetapi jauh lebih besar, yaitu jutaan orang dalam gerakan nasional.</p>
  <p>Pilihan 3 salah karena認知症サポーター bukan bagian dari training profesional認知症介護実践者等養成事業.</p>
  <p>Pilihan 4 salah karena mereka bukan介護福祉職 spesialis dementia care.</p>
  <p>Pilihan 5 salah karena pelatihan dilakukan oleh自治体 dan jaringanキャラバン・メイト, bukan langsung negara sebagai pelaksana tunggal.</p>
</section>`],
  ['2015-086', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memperkenalkan地域包括支援センター.</strong></p>
  <p>Cさん tinggal sendiri setelah suaminya meninggal, lebih sering mengurung diri, dan baru didiagnosis mild cognitive impairment.</p>
  <p>Ia ingin menata berbagai hal sebelum kemampuan menilai menurun.</p>
  <p>介護福祉職 yang menerima telepon adalah staf di day service yang dulu digunakan suaminya, bukan penanggung jawab layanan Cさん.</p>
  <p>Karena itu, langkah paling tepat adalah menghubungkan Cさん ke地域包括支援センター sebagai pintu konsultasi awal untuk lansia di daerah.</p>
  <p>Pilihan 1 salah karena berkata "tidak perlu khawatir" tanpa dasar adalah respons yang tidak bertanggung jawab.</p>
  <p>Pilihan 2 salah karena menyarankan tinggal dengan anak tanpa memahami keinginan Cさん dan anaknya terlalu cepat.</p>
  <p>Pilihan 3 belum paling tepat sebagai langkah pertama karena saat ini ia masih MCI dan butuh konsultasi menyeluruh dulu.</p>
  <p>Pilihan 4 salah karena belum ada informasi bahwa Cさん membutuhkan居宅介護サービス saat ini.</p>
</section>`],
  ['2015-087', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Internal disability - respiratory function disorder.</strong></p>
  <p>内部障害 adalah disabilitas pada organ atau fungsi internal tubuh.</p>
  <p>呼吸器機能障害 termasuk internal disability karena berkaitan dengan fungsi organ pernapasan.</p>
  <p>Pilihan 1 salah karena hearing impairment berhubungan dengan pendengaran, sedangkan swallowing disorder adalah gangguan mengunyah/menelan.</p>
  <p>Pilihan 2 salah karena limb/trunk disability berhubungan dengan anggota gerak atau tubuh, sedangkan dysarthria adalah gangguan fungsi bicara.</p>
  <p>Pilihan 3 salah karena balance function disorder berbeda dari disturbance of consciousness.</p>
  <p>Pilihan 5 salah karena visual impairment berbeda dari hemispatial neglect. 半側空間無視 terjadi karena gangguan otak yang membuat satu sisi ruang tidak disadari.</p>
</section>`],
  ['2015-088', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Pembuatan Barrier-Free New Law.</strong></p>
  <p>Normalization adalah gagasan bahwa penyandang disabilitas dapat hidup di masyarakat dengan kehidupan dan hak yang senormal mungkin seperti warga lain.</p>
  <p>Barrier-Free New Law bertujuan memudahkan mobilitas lansia dan penyandang disabilitas, misalnya dengan mengurangi tangga, perbedaan tinggi lantai, dan hambatan akses.</p>
  <p>Karena mengatur lingkungan agar semua orang dapat memakai fasilitas dan transportasi lebih mudah, hukum ini sesuai dengan normalization.</p>
  <p>Pilihan 2 adalah sistem emergency medicine untuk masyarakat umum, bukan khusus gagasan normalization.</p>
  <p>Pilihan 3 adalah sistem public pension universal, bukan inti normalization.</p>
  <p>Pilihan 4 justru bertentangan dengan arah normalization jika menekankan施設 besar, karena normalization mendorong hidup di masyarakat.</p>
  <p>Pilihan 5 adalah hukum untuk mendukung keseimbangan kerja dengan育児 dan介護, bukan contoh paling langsung normalization disabilitas.</p>
</section>`],
  ['2015-089', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Gerak emosi menjadi miskin.</strong></p>
  <p>Schizophrenia memiliki positive symptoms dan negative symptoms.</p>
  <p>Negative symptoms berarti fungsi atau ekspresi yang seharusnya ada menjadi berkurang.</p>
  <p>Contohnya ekspresi emosi berkurang, motivasi menurun, bicara berkurang, atau aktivitas spontan menurun.</p>
  <p>Pilihan 2 adalah delusion of control, termasuk positive symptom.</p>
  <p>Pilihan 3 adalah auditory hallucination, termasuk positive symptom.</p>
  <p>Pilihan 4 adalah persecutory delusion atau delusi bahaya, juga positive symptom.</p>
  <p>Pilihan 5 menggambarkan thought disorder, yaitu isi pembicaraan makin tidak teratur, termasuk positive symptom.</p>
</section>`],
  ['2015-090', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Encephalitis atau脳炎.</strong></p>
  <p>Higher brain dysfunction adalah gangguan fungsi kognitif setelah kerusakan otak, misalnya gangguan memori, perhatian, fungsi eksekutif, atau perilaku.</p>
  <p>Penyebab umum termasuk cerebrovascular disease seperti stroke, traumatic brain injury, dan penyakit otak lain seperti encephalitis.</p>
  <p>Karena encephalitis dapat merusak otak dan menimbulkan gangguan fungsi tinggi, pilihan 5 benar.</p>
  <p>Down syndrome adalah kondisi genetik sejak lahir karena kelainan kromosom.</p>
  <p>Alzheimer type dementia adalah penyakit degeneratif progresif, bukan contoh utama penyebab higher brain dysfunction dalam konteks ini.</p>
  <p>Autism spectrum disorder adalah gangguan perkembangan saraf sejak awal perkembangan.</p>
  <p>Schizophrenia adalah gangguan mental kronis, bukan penyebab khas higher brain dysfunction akibat kerusakan otak acquired.</p>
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
console.log(`Updated ${updated} explanations for 2015 batch 081-090.`);
