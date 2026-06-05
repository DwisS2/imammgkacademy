import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = {
  '2009-041': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Verbalism adalah keadaan ketika anak hanya mempelajari kata tanpa konsep atau gambaran yang tepat.</strong></p>
  <p>Soal ini membahas perkembangan anak dengan hambatan penglihatan bawaan.</p>
  <p><strong>Pilihan 2 benar.</strong> バーバリズム atau verbalism berarti anak tahu kata-katanya, tetapi belum memiliki pengalaman, konsep, atau gambaran nyata yang mendukung kata tersebut. Pada anak tunanetra, ini bisa terjadi karena informasi visual tidak diperoleh langsung.</p>
  <p>Pilihan 1 salah. Pendidikan dan latihan sejak dini memang penting, tetapi tidak bisa dikatakan perkembangan pasti berhenti jika tidak dimulai sejak usia 1 tahun.</p>
  <p>Pilihan 3 salah. Usia 2 tahun belum cukup untuk memahami secara jelas bahwa dirinya berbeda karena tidak bisa melihat. Kesadaran tentang disabilitas biasanya muncul lebih lambat dan berbeda pada tiap anak.</p>
  <p>Pilihan 4 salah. Fungsi kompensasi tidak hanya berarti pendengaran berkembang melebihi penglihatan. Indra lain seperti sentuhan, penciuman, dan pendengaran membantu menggantikan informasi visual.</p>
  <p>Pilihan 5 salah. Perilaku seperti menggoyangkan tubuh bukan karena rangsangan luar berlebihan. Salah satu penjelasannya adalah anak mencari rangsangan atau informasi yang tidak diperoleh lewat penglihatan.</p>
</section>`,
  '2009-042': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Dalam kehidupan sehari-hari, temukan hal yang masih bisa dilakukan dan dukung hal itu.</strong></p>
  <p>Dukungan pada lansia dengan demensia harus menjaga kemampuan yang masih tersisa dan memberi pengalaman berhasil.</p>
  <p><strong>Pilihan 4 benar.</strong> Menemukan hal yang masih bisa dilakukan dan mendukungnya dapat menjaga fungsi, meningkatkan rasa percaya diri, dan membantu memperlambat penurunan kondisi.</p>
  <p>Pilihan 1 salah. Menunjukkan kesalahan dan meminta refleksi dapat membuat pengguna kehilangan kepercayaan diri, bingung, atau sedih.</p>
  <p>Pilihan 2 salah. Walaupun emosi tidak stabil, rangsangan psikologis tetap penting. Ekspresi wajah, nada suara, dan sikap staf tetap dirasakan oleh pengguna.</p>
  <p>Pilihan 3 salah. Aktivitas intelektual tidak selalu harus dihindari. Yang penting adalah memilih aktivitas yang sesuai kemampuan.</p>
  <p>Pilihan 5 salah. Penyebab demensia berbeda-beda dan dapat disertai gejala fisik yang berbeda, sehingga respons juga perlu disesuaikan.</p>
</section>`,
  '2009-043': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Sensorimotor → praoperasional → operasional konkret → operasional formal.</strong></p>
  <p>Piaget menjelaskan perkembangan berpikir anak dalam beberapa tahap.</p>
  <p><strong>Urutan yang benar adalah pilihan 5.</strong> Tahap pertama adalah <strong>sensorimotor</strong> sekitar 0-2 tahun, ketika anak memahami dunia melalui indera dan gerakan seperti melihat, menyentuh, menggenggam, dan menjatuhkan benda.</p>
  <p>Tahap kedua adalah <strong>praoperasional</strong> sekitar 2-6 tahun. Pada tahap ini mulai muncul permainan pura-pura, bahasa, pemikiran intuitif, dan egosentrisme.</p>
  <p>Tahap ketiga adalah <strong>operasional konkret</strong> sekitar 6-11 tahun. Anak mulai memahami konsep konservasi, misalnya jumlah atau volume tetap sama meskipun bentuk tampilan berubah.</p>
  <p>Tahap terakhir adalah <strong>operasional formal</strong> mulai sekitar 11 tahun sampai dewasa. Anak mulai dapat berpikir abstrak, hipotesis, dan tidak hanya berdasarkan benda konkret.</p>
</section>`,
  '2009-044': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. A benar, B salah, C benar, D benar.</strong></p>
  <p>Peer counseling berarti konseling oleh sesama atau orang yang memiliki pengalaman/posisi serupa.</p>
  <p><strong>A benar.</strong> Saat menceritakan pengalaman pribadi, cara yang tepat adalah memakai ungkapan seperti “kalau saya...” agar pengalaman tidak dipaksakan sebagai aturan untuk orang lain.</p>
  <p><strong>B salah.</strong> Peran peer counselor bukan mengajar atau memerintah teman, tetapi mendengar, berbagi pengalaman, dan mendukung secara setara.</p>
  <p><strong>C benar.</strong> Salah satu tujuan peer counseling adalah pelepasan emosi atau 感情開放, sehingga peserta bisa mengungkapkan perasaan yang tertahan.</p>
  <p><strong>D benar.</strong> Dalam sesi, peserta berbicara secara bergantian dan setara. Hubungannya bukan atasan-bawahan.</p>
  <p>Jadi, kombinasi yang benar adalah A benar, B salah, C benar, D benar.</p>
</section>`,
  '2009-045': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Tes intelegensi Wechsler terdiri dari soal verbal dan soal performa.</strong></p>
  <p>Soal ini membahas pengukuran fungsi kognitif pada lansia.</p>
  <p><strong>Pilihan 4 benar.</strong> Tes Wechsler menilai kemampuan dari sisi verbal dan performa/nonverbal, sehingga dapat melihat berbagai aspek kemampuan intelektual.</p>
  <p>Pilihan 1 salah. Tes Binet lebih cocok untuk anak, bukan untuk mengukur intelegensi lansia 65 tahun ke atas.</p>
  <p>Pilihan 2 salah. Penjelasan tersebut adalah metode longitudinal, yaitu mengikuti perubahan individu dari waktu ke waktu. Metode cross-sectional membandingkan kelompok usia berbeda pada waktu yang sama.</p>
  <p>Pilihan 3 salah. MMSE menilai fungsi kognitif melalui jawaban terhadap pertanyaan, bukan observasi berbagai perilaku sehari-hari.</p>
  <p>Pilihan 5 salah. Kriteria Karasawa menilai penurunan intelegensi dari kemampuan hidup sehari-hari, percakapan, dan komunikasi, bukan hanya aspek bahasa.</p>
</section>`,
  '2009-046': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. A benar, B salah, C salah, D benar.</strong></p>
  <p>Soal ini membahas dampak psikologis yang mudah muncul pada Parkinson.</p>
  <p><strong>A benar.</strong> Setelah diberi tahu diagnosis Parkinson, pengguna dan keluarga sama-sama dapat merasa cemas tentang perkembangan penyakit dan kebutuhan介護 di masa depan.</p>
  <p><strong>B salah.</strong> Parkinson sering disertai penurunan motivasi, perasaan putus asa, dan kecemasan, bukan otomatis menjadi lebih aktif bekerja atau hobi karena merasa waktunya terbatas.</p>
  <p><strong>C salah.</strong> Tiba-tiba tidak bisa berjalan saat sedang berjalan adalah salah satu gejala Parkinson, bukan manja. Ini bisa berupa freezing gait.</p>
  <p><strong>D benar.</strong> Pengguna dapat merasa tidak berguna, menjadi beban keluarga, dan mengalami isolasi. Gejala psikologis seperti waham curiga juga dapat memperkuat perasaan terasing.</p>
  <p>Jadi, urutannya adalah A benar, B salah, C salah, D benar.</p>
</section>`,
  '2009-047': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Untuk mencegah arteriosklerosis, konsumsi makanan yang banyak mengandung DHA.</strong></p>
  <p>Soal ini membahas pencegahan penyakit gaya hidup melalui makanan.</p>
  <p><strong>Pilihan 5 benar.</strong> DHA banyak terdapat pada ikan dan termasuk asam lemak tak jenuh yang dapat membantu menjaga kesehatan pembuluh darah.</p>
  <p>Pilihan 1 salah. Meningkatkan konsumsi gula justru meningkatkan risiko diabetes.</p>
  <p>Pilihan 2 salah. Untuk pencegahan hipertensi, kalium membantu pembuangan natrium. Jadi makanan yang mengandung kalium justru penting, kecuali ada pembatasan medis tertentu.</p>
  <p>Pilihan 3 salah. Fosfor memang berkaitan dengan tulang, tetapi berlebihan dapat mengganggu penyerapan kalsium. Untuk osteoporosis, kalsium, vitamin D, dan keseimbangan gizi lebih penting.</p>
  <p>Pilihan 4 salah. Lemak hewani banyak mengandung lemak jenuh yang dapat meningkatkan risiko penyakit jantung iskemik.</p>
</section>`,
  '2009-048': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Serat pangan memiliki efek menekan penyerapan kolesterol.</strong></p>
  <p>Serat pangan membantu fungsi usus dan metabolisme. Jenisnya antara lain serat larut air dan tidak larut air.</p>
  <p><strong>Pilihan 2 benar.</strong> Serat pangan, terutama serat larut air, dapat membantu mengurangi penyerapan kolesterol dan mendukung pengaturan kadar lemak darah.</p>
  <p>Pilihan 1 kurang tepat. Sebagian serat dapat difermentasi oleh bakteri usus, tetapi serat bukan sumber energi utama yang diandalkan seperti karbohidrat biasa.</p>
  <p>Pilihan 3 salah. Efek memperlancar buang air besar lebih kuat pada serat tidak larut air karena menambah volume feses dan merangsang gerak usus.</p>
  <p>Pilihan 4 salah. Target asupan dewasa lebih tinggi dari 10 gram per hari. Angka pada pembahasan lama menyebut sekitar 19 gram lebih untuk pria dan 17 gram lebih untuk wanita.</p>
  <p>Pilihan 5 salah. Diare dapat menyebabkan kehilangan mineral seperti kalsium dan unsur mikro, sehingga cairan dan elektrolit perlu diperhatikan.</p>
</section>`,
  '2009-049': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Karena produksi air liur menurun, bentuk masakan perlu disesuaikan.</strong></p>
  <p>Pada lansia, air liur berkurang, gigi dan kemampuan mengunyah dapat menurun, dan risiko tersedak meningkat. Karena itu bentuk makanan perlu dibuat mudah dikunyah dan ditelan.</p>
  <p><strong>Pilihan 1 benar.</strong> Mengatur bentuk makanan, misalnya tekstur lebih lembut atau ukuran lebih kecil, membantu lansia makan dengan aman.</p>
  <p>Pilihan 2 salah. Walaupun gerak usus menurun, makanan cair tidak boleh menjadi dasar untuk semua lansia. Terlalu lembek justru dapat makin menurunkan fungsi mengunyah dan usus.</p>
  <p>Pilihan 3 salah. Rasa yang terlalu asam mudah menyebabkan tersedak, bahkan pada orang yang tidak lansia.</p>
  <p>Pilihan 4 salah. 全がゆ adalah bubur 5 kali, yaitu perbandingan beras:air sekitar 1:5, bukan 1:2.</p>
  <p>Pilihan 5 salah. Sup yang diberi pengental justru lebih sulit tersedak dibanding cairan encer.</p>
</section>`,
  '2009-050': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Lebih banyak terjadi pada musim dingin daripada musim panas.</strong></p>
  <p>Norovirus adalah virus penyebab gastroenteritis akut dan keracunan makanan. Kejadiannya banyak pada musim dingin.</p>
  <p><strong>Pilihan 5 benar.</strong> Norovirus sering meningkat pada suhu rendah, terutama sekitar November sampai Maret.</p>
  <p>Pilihan 1 salah. Norovirus berkembang biak di usus manusia.</p>
  <p>Pilihan 2 salah. Makanan penyebab yang sering dikaitkan adalah kerang seperti tiram, bukan terutama daging ayam.</p>
  <p>Pilihan 3 salah. Penularan tidak hanya lewat makanan. Feses dan muntahan orang yang terinfeksi juga dapat menjadi sumber penularan, termasuk melalui permukaan atau debu yang terkontaminasi.</p>
  <p>Pilihan 4 salah. Norovirus tidak kuat terhadap panas yang cukup. Pemanasan yang tepat efektif untuk pencegahan.</p>
</section>`,
  '2009-051': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Pakaian yang memperhatikan gerakan ganti baju, dengan bukaan dan lengan yang dirancang mudah dipakai.</strong></p>
  <p>Pakaian lansia harus mendukung kenyamanan, keamanan, kemudahan bergerak, dan martabat.</p>
  <p><strong>Pilihan 4 benar.</strong> Bukaan yang mudah dibuka-tutup, lengan yang mudah dimasukkan, dan desain yang membantu gerakan ganti baju membuat lansia lebih mandiri.</p>
  <p>Pilihan 1 salah. Lansia tidak harus memakai warna dan motif kusam. Warna cerah yang sesuai dapat memberi efek psikologis positif dan juga membantu keselamatan.</p>
  <p>Pilihan 2 salah. Pakaian jadi sering tidak pas untuk lansia karena postur tiap orang berbeda, misalnya punggung bungkuk atau lutut menekuk.</p>
  <p>Pilihan 3 salah. Pakaian lansia sebaiknya cukup longgar agar mudah bergerak dan tidak menekan tubuh.</p>
  <p>Pilihan 5 salah. Bahan keras membatasi gerak. Bahan lembut dan fleksibel lebih sesuai.</p>
</section>`,
  '2009-052': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. A dan D.</strong></p>
  <p>Soal ini membahas penggunaan popok dan pemilihan jenis popok.</p>
  <p><strong>A benar.</strong> Menggunakan popok dapat menimbulkan rasa malu, enggan, atau kehilangan martabat bagi pengguna. Karena itu penggunaannya harus hati-hati dan menghormati perasaan本人.</p>
  <p><strong>D benar.</strong> Popok harus dipilih sesuai bentuk tubuh, jumlah urine, situasi pemakaian, dan fungsi popok.</p>
  <p>B salah. Polimer penyerap tinggi digunakan untuk meningkatkan daya serap, bukan menjamin tidak terjadi ruam popok. Ruam tetap bisa terjadi jika kulit lembap, kotor, atau popok tidak cocok.</p>
  <p>C salah. Popok dengan daya serap besar bukan terutama untuk meringankan beban介護者. Tujuan utamanya adalah menyesuaikan jumlah eliminasi, mencegah bocor, menjaga kulit, dan menjaga kenyamanan pengguna.</p>
  <p>Jadi, kombinasi yang tepat adalah A dan D.</p>
</section>`,
  '2009-053': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. A dan D.</strong></p>
  <p>Soal ini membahas lingkungan rumah yang ramah bagi lansia.</p>
  <p><strong>A benar.</strong> Perbedaan suhu antara kamar tidur dan toilet sebaiknya dibuat sekecil mungkin. Perpindahan dari ruangan hangat ke tempat dingin dapat menyebabkan perubahan tekanan darah mendadak atau heat shock.</p>
  <p><strong>D benar.</strong> Udara dingin dari AC berkumpul di bawah, sehingga kaki mudah dingin. Lansia memiliki kemampuan pengaturan suhu tubuh yang menurun, jadi kaki perlu dijaga tetap hangat.</p>
  <p>B salah. Lansia biasanya membutuhkan pencahayaan lebih terang daripada orang muda, sekitar 1,5 sampai 2 kali, tetapi jangan sampai menyilaukan.</p>
  <p>C salah. Anak tangga kecil justru sering berbahaya karena pengguna merasa sudah terbiasa dan tidak menyadarinya. Perbedaan tinggi kecil di area hidup juga perlu diprioritaskan.</p>
  <p>Jadi, kombinasi yang benar adalah A dan D.</p>
</section>`,
  '2009-054': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. B dan C.</strong></p>
  <p>Soal ini menggunakan data Survei Dasar Kehidupan Nasional tahun 2006 tentang kondisi rumah tangga.</p>
  <p><strong>B benar.</strong> Pendapatan rata-rata rumah tangga lansia sekitar 3 juta yen. Angka ini lebih rendah dibanding banyak rumah tangga usia kerja.</p>
  <p><strong>C benar.</strong> Komposisi pendapatan rumah tangga lansia sekitar 70% berasal dari pensiun publik dan tunjangan sejenis.</p>
  <p>A salah. Proporsi rumah tangga tunggal bukan 10% atau kurang, melainkan sekitar 25%.</p>
  <p>D salah. Rumah tangga lansia yang menjawab kehidupannya sulit bukan 40% atau kurang, tetapi sekitar 56%.</p>
  <p>Jadi, kombinasi yang benar adalah B dan C.</p>
</section>`,
  '2009-055': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Gejalanya bersifat khas/standar.</strong></p>
  <p>Soal ini menanyakan pernyataan yang salah tentang karakteristik penyakit pada lansia.</p>
  <p><strong>Pilihan 2 salah, sehingga menjadi jawaban benar.</strong> Pada lansia, gejala sering tidak khas. Satu penyakit dapat tampak berbeda, dan beberapa penyakit bisa muncul bersamaan sehingga gambaran gejala menjadi kompleks.</p>
  <p>Pilihan 1 benar. Lansia sering memiliki beberapa penyakit sekaligus.</p>
  <p>Pilihan 3 benar. Kondisi sosial seperti tinggal sendiri, kehilangan pasangan, atau kurang dukungan dapat sangat memengaruhi kesehatan lansia.</p>
  <p>Pilihan 4 benar. Gangguan organ yang tersembunyi atau belum tampak jelas sering ditemukan pada lansia.</p>
  <p>Pilihan 5 benar. Lansia mudah mengalami gejala depresi karena kehilangan, penurunan fungsi tubuh, atau perubahan peran sosial.</p>
</section>`,
  '2009-056': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Pemeriksaan mata secara berkala diperlukan.</strong></p>
  <p>Diabetes dapat menyebabkan berbagai komplikasi, termasuk pada mata.</p>
  <p><strong>Pilihan 2 benar.</strong> Diabetes dapat berkembang menjadi retinopati diabetik, sehingga pemeriksaan mata oleh dokter mata secara berkala sangat penting, bahkan ketika belum ada keluhan jelas.</p>
  <p>Pilihan 1 salah. Perubahan kecil gula darah biasanya tidak langsung dirasakan. Namun hipoglikemia berat dapat menyebabkan keringat dingin, gemetar, bahkan kehilangan kesadaran.</p>
  <p>Pilihan 3 salah. Diabetes, terutama jika kontrol gula darah buruk, meningkatkan risiko infeksi karena fungsi imun menurun.</p>
  <p>Pilihan 4 salah. Pada diabetes tipe 1, insulin diperlukan. Pada tipe 2, insulin bisa dipakai tergantung kondisi. Jadi tidak benar bahwa insulin tidak diberikan pada tahap awal secara umum.</p>
  <p>Pilihan 5 salah. Pada diabetes tipe 2, terapi dasar adalah pengaturan makan dan olahraga. Olahraga dapat efektif sejak awal bila sesuai kondisi medis.</p>
</section>`,
  '2009-057': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Katarak.</strong></p>
  <p>Soal ini menanyakan penyakit mata yang paling dapat diharapkan membaik penglihatannya dengan operasi.</p>
  <p><strong>Pilihan 1 benar.</strong> Katarak adalah kekeruhan lensa mata. Dengan operasi penggantian lensa atau pemasangan lensa intraokular, penglihatan sering dapat membaik secara nyata.</p>
  <p>Pilihan 2 salah. Operasi glaukoma terutama bertujuan menurunkan tekanan bola mata dan mencegah kerusakan lebih lanjut, bukan terutama memperbaiki penglihatan yang sudah hilang.</p>
  <p>Pilihan 3, 4, dan 5 salah. Oklusi vena retina, degenerasi makula terkait usia, dan retinopati diabetik sering ditangani dengan obat, laser, atau kontrol penyakit, tetapi perbaikan visus melalui operasi tidak sejelas pada katarak.</p>
</section>`,
  '2009-058': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Gangguan kognitif menjadi faktor yang memperburuk kepatuhan minum obat.</strong></p>
  <p>Pada lansia, minum obat sering menjadi sulit karena banyak obat, gangguan ingatan, penglihatan, atau kemampuan tangan.</p>
  <p><strong>Pilihan 1 benar.</strong> Gangguan kognitif dapat membuat pengguna lupa apakah sudah minum obat, lupa waktu minum, atau minum berulang. Karena itu perlu pengecekan dan pengelolaan oleh orang lain bila perlu.</p>
  <p>Pilihan 2 salah. Tablet yang makin kecil memang bisa lebih mudah ditelan, tetapi juga lebih mudah jatuh, sulit dipegang, dan sulit dikenali.</p>
  <p>Pilihan 3 salah. Lansia justru lebih mudah mengalami efek samping karena fungsi hati, ginjal, dan metabolisme menurun.</p>
  <p>Pilihan 4 salah. Jika ingatan minum obat tidak jelas, tidak boleh langsung diminum lagi karena risiko dosis ganda. Harus dicek catatan atau konsultasi sesuai aturan.</p>
  <p>Pilihan 5 salah. Obat yang diresepkan rumah sakit tetap perlu dikelola di fasilitas介護保険 sesuai kebutuhan pengguna.</p>
</section>`,
  '2009-059': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Stenosis kanal spinal → tungkai kesemutan setelah berjalan jarak pendek.</strong></p>
  <p>Soal ini menanyakan pasangan penyakit tulang/sendi lansia dan gejala khasnya.</p>
  <p><strong>Pilihan 5 benar.</strong> 脊柱管狭窄症 dapat menyebabkan kesemutan, nyeri, atau kelemahan tungkai saat berjalan beberapa jarak. Gejala membaik setelah istirahat atau membungkuk disebut klaudikasio intermiten neurogenik.</p>
  <p>Pilihan 1 salah. Osteoartritis lutut menyebabkan nyeri dan penurunan tulang rawan, bukan subluksasi karena sendi longgar sebagai gejala khas.</p>
  <p>Pilihan 2 salah. Fraktur leher femur menyebabkan sulit berdiri atau berjalan setelah jatuh, bukan nyeri pinggang saat mengangkat barang berat.</p>
  <p>Pilihan 3 salah. Rheumatoid arthritis menyebabkan nyeri, bengkak, kaku sendi, dan mudah lelah, bukan kehilangan sensasi berkemih sebagai gejala khas.</p>
  <p>Pilihan 4 salah. Fraktur kompresi tulang belakang menyebabkan nyeri kuat saat bergerak, tetapi bukan khas menyebabkan kelumpuhan tungkai setelah jatuh.</p>
</section>`,
  '2009-060': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Rheumatoid arthritis.</strong></p>
  <p>Soal ini menanyakan penyakit yang bukan termasuk penyakit gaya hidup.</p>
  <p><strong>Pilihan 4 benar.</strong> Rheumatoid arthritis adalah penyakit autoimun yang terutama menyerang sendi dan menyebabkan nyeri serta peradangan. Ini bukan penyakit gaya hidup utama.</p>
  <p>Pilihan 1 salah sebagai jawaban karena penyakit periodontal dipengaruhi kebiasaan seperti kebersihan mulut, merokok, stres, cara makan, dan pola ngemil.</p>
  <p>Pilihan 2 salah sebagai jawaban karena hiperurisemia dipengaruhi pola makan dan kebiasaan minum alkohol.</p>
  <p>Pilihan 3 salah sebagai jawaban karena bronkitis kronis sangat dipengaruhi kebiasaan merokok.</p>
  <p>Pilihan 5 salah sebagai jawaban karena penyakit hati alkoholik jelas berkaitan dengan kebiasaan minum alkohol.</p>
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
