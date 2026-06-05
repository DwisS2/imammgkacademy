import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2019-071', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Kepekaan indra pengecap menurun.</strong></p>
  <p>Soal ini menanyakan perubahan fungsi tubuh akibat penuaan. Banyak fungsi sensorik cenderung menurun, bukan makin tajam.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Lapang pandang perifer tidak menjadi lebih luas. Pada lansia, fungsi penglihatan justru dapat menurun.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Pada penuaan, yang biasanya lebih dulu sulit didengar adalah suara bernada tinggi, bukan suara frekuensi rendah.</p>
  <p><strong>Pilihan 3 benar.</strong> Kepekaan terhadap rasa dapat menurun seiring usia. Akibatnya makanan terasa kurang kuat, tetapi bukan berarti harus langsung menambah garam.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Lansia tidak menjadi lebih peka terhadap getaran. Sensasi pada kulit cenderung menurun.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Penciuman tidak menjadi lebih sensitif. Fungsi penciuman dapat menurun seiring usia.</p>
  <p><strong>Intinya:</strong> perubahan penuaan pada indra umumnya berupa penurunan, termasuk rasa, penglihatan, pendengaran, dan penciuman.</p>
</section>`],
  ['2019-072', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Tidak bisa menahan sampai toilet lalu urine keluar disebut urge incontinence atau切迫性尿失禁.</strong></p>
  <p>Soal ini menanyakan jenis-jenis尿失禁. Setiap jenis dibedakan dari penyebab dan situasi saat urine keluar.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Urine keluar karena demensia atau sulit memahami toileting termasuk機能性尿失禁, bukan腹圧性尿失禁.</p>
  <p><strong>Pilihan 2 benar.</strong>切迫性尿失禁 terjadi saat muncul rasa ingin kencing yang kuat dan mendadak, lalu tidak sempat sampai toilet.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Urine keluar saat membawa benda berat, batuk, atau bersin karena tekanan perut meningkat disebut腹圧性尿失禁.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Banyak penyebab bercampur disebut混合性尿失禁. 溢流性尿失禁 terjadi ketika urine tertahan lalu meluap keluar.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Pembesaran prostat dapat menyebabkan sumbatan dan berhubungan dengan溢流性尿失禁, bukan機能性尿失禁.</p>
  <p><strong>Intinya:</strong>切迫性 = mendadak ingin kencing dan tidak tahan; 腹圧性 = keluar saat tekanan perut naik; 機能性 = fungsi gerak/kognitif menghambat ke toilet.</p>
</section>`],
  ['2019-073', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Learned helplessness atau学習性無力感.</strong></p>
  <p>Aさん awalnya sering menyampaikan keinginan seperti ingin belanja dan bertemu teman. Namun keinginannya tidak ditanggapi. Sekarang ia hanya berbaring dan menjawab “tidak ada” ketika ditanya ingin pergi ke mana.</p>
  <p><strong>Pilihan 1 benar.</strong>学習性無力感 terjadi ketika seseorang belajar dari pengalaman bahwa apa pun yang ia lakukan tidak akan mengubah keadaan. Akhirnya ia berhenti mencoba atau berhenti berharap.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Reaction formation adalah menunjukkan sikap yang berlawanan dengan perasaan sebenarnya. Kasus ini bukan itu.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Gejala negatif skizofrenia tidak sesuai karena tidak ada informasi diagnosis skizofrenia.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Delirium biasanya muncul akut dengan gangguan kesadaran dan perubahan perhatian. Aさん tidak menunjukkan kondisi itu.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Ini bukan sekadar perubahan kepribadian, tetapi hasil dari pengalaman keinginan yang berulang kali tidak dipenuhi.</p>
  <p><strong>Intinya:</strong> jika keinginan pengguna terus diabaikan, ia bisa merasa “percuma bicara” dan kehilangan inisiatif.</p>
</section>`],
  ['2019-074', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Efek obat dapat muncul lebih kuat.</strong></p>
  <p>Pada lansia, fungsi metabolisme, ekskresi, dan cadangan tubuh menurun. Karena itu obat bisa bertahan lebih lama dalam tubuh dan efek samping lebih mudah terjadi.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Lansia sering memiliki beberapa penyakit kronis sekaligus, bukan jarang.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Karena penyakit kronis bisa banyak, jenis obat yang diminum lansia sering lebih banyak daripada orang muda.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Makin banyak obat, makin tinggi risiko interaksi dan efek samping. Bukan makin sulit muncul efek samping.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Target terapi hipertensi pada lansia dapat berbeda dari orang muda karena perlu mempertimbangkan kondisi umum dan risiko jatuh.</p>
  <p><strong>Pilihan 5 benar.</strong> Karena fungsi tubuh menurun, efek obat dapat muncul lebih kuat atau lebih lama pada lansia.</p>
  <p><strong>Intinya:</strong> pada lansia, obat harus dipantau hati-hati karena polypharmacy dan efek obat yang lebih kuat.</p>
</section>`],
  ['2019-075', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Penurunan kekuatan otot perut dapat menjadi penyebab konstipasi.</strong></p>
  <p>Konstipasi pada lansia tidak hanya berarti tidak BAB setiap hari. Yang penting adalah pola BAB, kesulitan mengeluarkan, kerasnya feses, dan rasa tidak tuntas.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Tidak BAB satu kali sehari belum tentu konstipasi. Ada orang yang normal BAB setiap 2 atau 3 hari.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Penyakit dapat menjadi penyebab konstipasi, termasuk penyakit serius seperti kanker usus, terutama jika konstipasi baru muncul pada usia lanjut.</p>
  <p><strong>Pilihan 3 benar.</strong> Otot perut membantu mengejan dan mendorong feses keluar. Jika kekuatan otot menurun, BAB bisa menjadi sulit.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Obat dapat menyebabkan konstipasi. Beberapa obat memiliki efek samping memperlambat gerak usus.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Laksatif tidak selalu menjadi prioritas. Perlu lihat cairan, makanan, aktivitas, kebiasaan BAB, dan penyebabnya dulu.</p>
  <p><strong>Intinya:</strong> konstipasi lansia bisa dipengaruhi otot, aktivitas, cairan, makanan, obat, dan penyakit.</p>
</section>`],
  ['2019-076', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengurangi berat badan.</strong></p>
  <p>Bさん didiagnosis変形性膝関節症 dan memiliki berat badan 75 kg dengan tinggi 153 cm. Berat badan berlebih memberi beban besar pada lutut, terutama saat naik turun tangga.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Menghindari semua aktivitas berjalan tidak baik untuk jangka panjang. Aktivitas perlu disesuaikan, bukan dihentikan total.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Duduk正座 memberi beban besar pada lutut dan bisa memperburuk nyeri.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Jika ada panas atau bengkak akut, dingin bisa digunakan sementara. Namun secara umum menjaga lutut tetap hangat dan sirkulasi baik lebih sesuai.</p>
  <p><strong>Pilihan 4 benar.</strong> Mengurangi berat badan mengurangi tekanan pada lutut dan membantu mencegah gejala memburuk.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Tongkat dapat membantu mengurangi beban pada lutut saat berjalan. Jika dibutuhkan, tongkat justru boleh digunakan.</p>
  <p><strong>Intinya:</strong> pada osteoarthritis lutut, kurangi beban lutut: kontrol berat badan, hindari posisi berat seperti正座, dan gunakan alat bantu bila perlu.</p>
</section>`],
  ['2019-077', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Bertanya “Anda ingin pergi ke mana?” sambil berjalan berdampingan.</strong></p>
  <p>Pengguna認知症 keluar kamar malam-malam membawa barang dan bertanya letak pintu keluar. Respons yang tepat adalah memahami maksud dan perasaannya terlebih dahulu, bukan memaksa kembali.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Mengatakan “hari ini menginap di sini” bisa terasa seperti membantah atau tidak memahami kegelisahannya.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Berbohong bahwa keluarga segera menjemput dapat merusak kepercayaan dan bukan respons yang jujur.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Menganggap ia ingin ke toilet berarti mengabaikan ucapannya sendiri.</p>
  <p><strong>Pilihan 4 benar.</strong> Bertanya tujuan dan berjalan berdampingan menunjukkan介護職 mendengarkan dan mendampingi. Ini menjaga keselamatan sambil menghormati kehendaknya.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Mengambil barang atau menarik lengan dapat terasa memaksa dan membatasi tindakan pengguna.</p>
  <p><strong>Intinya:</strong> pada認知症, mulai dari mendengar alasan dan perasaan. Dampingi dengan aman, jangan langsung memaksa atau berbohong.</p>
</section>`],
  ['2019-078', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. C.</strong></p>
  <p>Soal ini menggunakan data penyebab utama perlunya介護 dari 国民生活基礎調査 tahun 2016. Pada tahun tersebut,認知症 menjadi salah satu penyebab utama dan ditunjukkan oleh bagian C pada grafik.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> A menunjukkan脳血管疾患 atau stroke, bukan認知症.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> B menunjukkan関節疾患 atau penyakit sendi.</p>
  <p><strong>Pilihan 3 benar.</strong> C menunjukkan認知症. Dalam data 2016,認知症 menjadi penyebab utama terbanyak kebutuhan介護.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> D menunjukkan骨折・転倒, yaitu patah tulang atau jatuh.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> E menunjukkan高齢による衰弱, yaitu kelemahan karena usia lanjut.</p>
  <p><strong>Intinya:</strong> untuk data penyebab介護,認知症 adalah poin penting yang sering keluar dalam ujian.</p>
</section>`],
  ['2019-079', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Dementia supporter memiliki pengetahuan dan pemahaman yang benar tentang認知症 serta mendukung orang dengan認知症.</strong></p>
  <p>Soal ini menanyakan kebijakan dan layanan untuk mendukung orang dengan認知症. Penting membedakan認知症サポーター, layanan介護保険, dan成年後見制度.</p>
  <p><strong>Pilihan 1 benar.</strong>認知症サポーター adalah orang yang belajar pengetahuan dasar tentang認知症 dan membantu memahami serta mendukung orang dengan認知症 di masyarakat.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong>認知症対応型共同生活介護 atau group home termasuk地域密着型サービス, bukan居宅サービス.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong>介護保険 berlaku untuk usia 40 tahun ke atas. Orang usia 39 tahun tidak dapat menggunakan介護保険 meskipun didiagnosis認知症.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong>認知症対応型通所介護 juga termasuk地域密着型サービス, bukan fasilitas service.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Dalam成年後見制度, penunjukan補助人, 保佐人, atau成年後見人 dilakukan oleh家庭裁判所, bukan social worker di地域包括支援センター.</p>
  <p><strong>Intinya:</strong>認知症サポーター adalah pendukung masyarakat, sedangkan group home dan day service認知症 termasuk地域密着型サービス.</p>
</section>`],
  ['2019-080', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Tidak menyadari bahwa dirinya lupa.</strong></p>
  <p>Lupa karena penuaan biasa berbeda dengan lupa karena認知症. Pada penuaan biasa, orang biasanya sadar bahwa ia lupa dan bisa ingat kembali jika diberi petunjuk. Pada認知症, orang sering tidak menyadari bahwa ia lupa.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Disorientasi atau見当識障害 sering muncul pada認知症, misalnya bingung tanggal, tempat, atau orang.</p>
  <p><strong>Pilihan 2 benar.</strong> Pada認知症, pengguna sering tidak sadar bahwa ia sudah lupa. Bahkan diberi petunjuk pun belum tentu bisa mengingat.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Lupa karena認知症 cenderung berkembang makin berat, bukan tidak berkembang.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong>認知症 dapat mengganggu kehidupan sehari-hari, seperti makan, minum obat, belanja, atau mencari jalan.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Pada penuaan biasa, biasanya hanya sebagian detail yang lupa. Pada認知症, seluruh pengalaman bisa terlupakan, misalnya lupa bahwa sudah makan.</p>
  <p><strong>Intinya:</strong> penuaan biasa = lupa sebagian dan sadar; 認知症 = lupa pengalaman, tidak sadar lupa, dan mengganggu hidup sehari-hari.</p>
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
console.log(`Updated ${updated} explanations for 2019 batch 071-080.`);
