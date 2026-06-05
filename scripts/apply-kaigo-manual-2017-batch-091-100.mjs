import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2017-091', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Sulit merasakan kenyataan sebagai sesuatu yang benar-benar terjadi.</strong></p>
  <p>Proses penerimaan disabilitas biasanya dijelaskan melalui beberapa tahap: shock, penyangkalan, kebingungan, usaha menuju penyelesaian, lalu penerimaan.</p>
  <p>Pada tahap shock, disabilitas baru saja terjadi. Secara fisik orang mungkin merasakan sakit atau perubahan tubuh, tetapi secara mental ia belum mampu memahami apa yang terjadi pada dirinya.</p>
  <p>Karena itu, ciri tahap shock adalah sulit merasakan kenyataan secara nyata.</p>
  <p>Depresi, melampiaskan emosi, menyadari perlunya usaha, dan mampu menerima disabilitas lebih sesuai dengan tahap-tahap berikutnya.</p>
</section>`],
  ['2017-092', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Rheumatoid arthritis atau関節リウマチ.</strong></p>
  <p>Alat bantu pada gambar adalah sisir panjang. Alat seperti ini membantu orang yang sulit mengangkat atau menggerakkan lengan karena nyeri atau keterbatasan sendi.</p>
  <p>Rheumatoid arthritis menyebabkan nyeri, bengkak, dan perubahan bentuk sendi. Karena rentang gerak sendi bisa terbatas dan kekuatan otot menurun, sisir panjang menjadi alat bantu yang sesuai.</p>
  <p>Pilihan 1 kurang tepat karena Parkinson terutama mengganggu kelincahan dan kontrol gerakan, tetapi sisir panjang bukan pilihan paling khas.</p>
  <p>Pilihan 2 salah karena pada cedera medula lumbal, anggota gerak atas umumnya masih dapat digunakan.</p>
  <p>Pilihan 4 salah karena diabetes lebih sering menyebabkan kesemutan atau gangguan saraf perifer, bukan kebutuhan utama memakai sisir panjang.</p>
  <p>Pilihan 5 salah karena Crohn adalah penyakit radang saluran cerna, tidak berkaitan langsung dengan penggunaan sisir panjang.</p>
</section>`],
  ['2017-093', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Hati-hati terhadap aspirasi atau tersedak masuk ke saluran napas.</strong></p>
  <p>Pada klasifikasi Hoehn-Yahr tahap 3, gejala Parkinson muncul pada kedua sisi tubuh.</p>
  <p>Pada tahap ini dapat terlihat postur membungkuk, langkah menyeret, gangguan keseimbangan, dan gangguan menelan.</p>
  <p>Karena ada gangguan menelan, pengguna perlu berhati-hati terhadap誤嚥 atau aspirasi.</p>
  <p>Pilihan 1 salah karena sandal meningkatkan risiko jatuh.</p>
  <p>Pilihan 3 salah karena pengguna tetap memerlukan aktivitas dan latihan yang sesuai, bukan hanya istirahat total.</p>
  <p>Pilihan 4 salah karena obat Parkinson tidak boleh digandakan jika lupa minum. Dosis harus mengikuti instruksi medis.</p>
  <p>Pilihan 5 salah karena serat justru membantu mencegah sembelit, yang sering menjadi masalah pada Parkinson.</p>
</section>`],
  ['2017-094', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Occupational therapist melakukan latihan aktivitas kehidupan sehari-hari.</strong></p>
  <p>作業療法士 atau occupational therapist membantu latihan aktivitas kehidupan sehari-hari, seperti makan, berpakaian, mandi, dan aktivitas rumah tangga.</p>
  <p>Pilihan 2 salah karena latihan berdiri dilakukan oleh理学療法士 atau作業療法士, bukan pembuat prostesis dan orthosis.</p>
  <p>Pilihan 3 salah karena pembuatan alat orthosis, seperti short leg brace, adalah peran義肢装具士.</p>
  <p>Pilihan 4 salah karena evaluasi afasia dilakukan oleh言語聴覚士 atau speech-language-hearing therapist.</p>
  <p>Pilihan 5 salah karena wawancara untuk masalah psikologis merupakan peran psikolog klinis, bukan peran utama speech-language-hearing therapist.</p>
</section>`],
  ['2017-095', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menggunakan respite care.</strong></p>
  <p>Eさん merawat anak dengan disabilitas berat, harus membantu makan, dan melakukan suction dahak setiap 2 sampai 3 jam siang dan malam.</p>
  <p>Waktu tidurnya hanya sekitar 4 jam dan ia mengeluh lelah karena tidak bisa tidur cukup.</p>
  <p>Respite care berarti layanan untuk memberi waktu istirahat bagi caregiver.</p>
  <p>Tujuannya adalah mengurangi beban perawatan, memulihkan kondisi fisik dan mental caregiver, serta membantu agar perawatan dapat terus berlanjut.</p>
  <p>Karena masalah utama dalam kasus ini adalah kelelahan caregiver, saran paling tepat adalah memanfaatkan respite care.</p>
</section>`],
  ['2017-096', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Hippocampus atau海馬.</strong></p>
  <p>海馬 berada di bagian dalam otak dan berperan penting dalam mengatur, menyusun, dan menyimpan memori.</p>
  <p>Medulla oblongata atau延髄 adalah pusat fungsi vital seperti pernapasan dan menelan.</p>
  <p>Thalamus atau視床 berperan sebagai pusat penyampaian dan pengaturan berbagai sensasi tubuh.</p>
  <p>Pineal gland atau松果体 menghasilkan melatonin dan berkaitan dengan ritme sirkadian.</p>
  <p>Cerebellum atau小脳 terutama berperan dalam koordinasi gerakan.</p>
  <p>Karena bagian yang mengatur memori adalah hippocampus, pilihan 2 benar.</p>
</section>`],
  ['2017-097', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mempercepat atau mendorong pencernaan.</strong></p>
  <p>Sistem saraf parasimpatis bekerja dominan saat tubuh beristirahat dan memulihkan diri.</p>
  <p>Ketika parasimpatis aktif, gerakan organ pencernaan meningkat sehingga proses pencernaan menjadi lebih aktif.</p>
  <p>Parasimpatis juga membuat tubuh lebih rileks dan memperlambat denyut jantung.</p>
  <p>Pelebaran jalan napas, naiknya gula darah, peningkatan denyut jantung, dan pelebaran pupil lebih berkaitan dengan sistem saraf simpatis.</p>
  <p>Jadi efek parasimpatis yang benar adalah memperlancar pencernaan.</p>
</section>`],
  ['2017-098', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Kuku memutih dan menebal - tinea atau白癬.</strong></p>
  <p>白癬 adalah infeksi jamur, sering dikenal sebagai kurap atau kutu air. Jika mengenai kuku, disebut爪白癬.</p>
  <p>Gejala爪白癬 dapat berupa kuku menjadi putih keruh dan menebal.</p>
  <p>Pilihan 2 salah karena kulit menguning lebih berkaitan dengan gangguan hati, bukan penyakit ginjal.</p>
  <p>Pilihan 3 salah karena kekeruhan lensa mata adalah cataract atau白内障, bukan glaucoma.</p>
  <p>Pilihan 4 salah karena舌苔 biasanya berkaitan dengan kebersihan mulut, mulut kering atau bernapas lewat mulut, penurunan imunitas, atau penyakit sistemik seperti diabetes, bukan khas stroke.</p>
  <p>Pilihan 5 salah karena mimisan lebih sering berkaitan dengan kondisi seperti hipertensi, bukan diabetes sebagai pasangan paling tepat.</p>
</section>`],
  ['2017-099', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Quadriceps femoris atau大腿四頭筋.</strong></p>
  <p>Antigravity muscles adalah otot yang bekerja melawan gravitasi untuk mempertahankan postur berdiri.</p>
  <p>Contohnya adalah tibialis anterior, quadriceps femoris, otot perut, otot fleksor leher, triceps surae, hamstring, gluteus maximus, dan erector spinae.</p>
  <p>Dari pilihan yang tersedia, yang termasuk otot penting untuk mempertahankan posisi berdiri adalah大腿四頭筋.</p>
  <p>Otot ini membantu menjaga lutut tetap stabil saat berdiri.</p>
</section>`],
  ['2017-100', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Melakukan olahraga secukupnya.</strong></p>
  <p>Olahraga yang sesuai memberi rangsangan pada tulang.</p>
  <p>Rangsangan tersebut membantu metabolisme tulang dan mendukung penguatan tulang.</p>
  <p>Pilihan 1 salah karena tubuh memerlukan paparan sinar matahari yang cukup untuk membantu pembentukan vitamin D.</p>
  <p>Pilihan 2 salah karena serat penting untuk pencernaan, tetapi tidak secara langsung memperkuat tulang.</p>
  <p>Pilihan 3 salah karena vitamin yang penting untuk tulang adalah vitamin D, bukan vitamin E.</p>
  <p>Pilihan 5 salah karena membatasi karbohidrat bukan cara utama untuk memperkuat tulang.</p>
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
console.log(`Updated ${updated} explanations for 2017 batch 091-100.`);
