import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2019-111', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Setelah suction selesai, periksa kondisi kerja ventilator.</strong></p>
  <p>Pada orang dengan trakeostomi dan ventilator, suction harus dilakukan tanpa mengganggu jalan napas dan alat bantu napas. Setelah tindakan, kondisi ventilator harus dipastikan kembali.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Kanula trakea tidak dilepas untuk melakukan suction.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Leher tidak dibuat fleksi ke depan. Posisi harus memudahkan napas, misalnya tubuh bagian atas dinaikkan atau wajah dimiringkan sesuai kondisi.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Lama suction satu kali umumnya sekitar 10 sampai 15 detik, bukan 20 sampai 30 detik.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Kateter suction tidak dimasukkan sampai mendekati percabangan trakea. Jangan melewati ujung kanula secara berlebihan.</p>
  <p><strong>Pilihan 5 benar.</strong> Setelah suction, pastikan ventilator bekerja normal karena pengguna bergantung pada alat tersebut.</p>
  <p><strong>Intinya:</strong> suction pada pengguna ventilator harus singkat, aman, dan selalu diikuti pengecekan alat.</p>
</section>`],
  ['2019-112', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memastikan identitas pengguna.</strong></p>
  <p>Dalam pemberian nutrisi enteral melalui胃ろう, setelah nutrisi dibawa ke dekat pengguna, tindakan pertama adalah memastikan bahwa orangnya benar.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Posisi tubuh dicek setelah identitas, penjelasan, dan persetujuan.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Kondisi alat seharusnya sudah dicek saat persiapan sebelum dibawa ke pengguna.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Instruksi nutrisi juga harus dicek saat persiapan, sebelum dibawa.</p>
  <p><strong>Pilihan 4 benar.</strong> Kesalahan identitas dapat menyebabkan tindakan diberikan kepada orang yang salah. Karena itu identifikasi pengguna adalah langkah pertama di tempat pengguna.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Fiksasi tube dicek setelah identitas, penjelasan, persetujuan, dan posisi tubuh.</p>
  <p><strong>Intinya:</strong> prinsip dasar tindakan medis/介護 adalah “benar orangnya” sebelum melanjutkan prosedur.</p>
</section>`],
  ['2019-113', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Permukaan cairan nutrisi dibuat sekitar 50 cm lebih tinggi dari lambung.</strong></p>
  <p>Pada経鼻経管栄養 dengan irrigator atau botol infus, aliran nutrisi memanfaatkan gravitasi. Tinggi botol memengaruhi kecepatan tetesan.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Nutrisi semi-solid membutuhkan alat seperti pressure bag, bukan metode tetesan biasa dengan irrigator.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Jika ada mual, hentikan sementara dan observasi. Jangan hanya memperlambat tetesan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Setelah nutrisi disiapkan dan kondisi pengguna baik, pemberian dimulai sesuai prosedur. Tidak ditunggu 2 jam setelah masuk botol.</p>
  <p><strong>Pilihan 4 benar.</strong> Permukaan cairan sekitar 50 cm di atas lambung membantu aliran tetesan yang sesuai.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Peralatan tidak didisinfeksi dengan ethanol, tetapi menggunakan larutan yang sesuai seperti natrium hipoklorit 0,02% sesuai prosedur.</p>
  <p><strong>Intinya:</strong> pada drip enteral feeding, tinggi cairan dan observasi mual sangat penting.</p>
</section>`],
  ['2019-114', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Service担当者会議.</strong></p>
  <p>Dalam kasus ini,介護支援専門員 atauケアマネジャー mengumpulkan pihak terkait untuk membahas layanan setelah pulang danケアプラン. Ini sesuai denganサービス担当者会議.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong>退院前カンファレンス biasanya diselenggarakan oleh pihak rumah sakit atau medical social worker untuk transisi pulang.</p>
  <p><strong>Pilihan 2 benar.</strong>サービス担当者会議 diselenggarakan olehケアマネジャー untuk membahas isi care plan bersama pengguna, keluarga, dan profesi terkait.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong>支援調整会議 berkaitan dengan生活困窮者自立支援法, bukan kasus care plan介護保険 ini.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong>地域ケア会議 biasanya terkait地域包括支援センター dan isu dukungan individu atau masalah regional.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong>介護・医療連携推進会議 adalah rapat yang wajib pada layanan地域密着型 tertentu untuk meningkatkan kualitas layanan dan hubungan dengan daerah.</p>
  <p><strong>Intinya:</strong> jikaケアマネ mengumpulkan tim untuk membahasケアプラン, ituサービス担当者会議.</p>
</section>`],
  ['2019-115', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. A.</strong></p>
  <p>Fさん memiliki麻痺 di sisi kiri dan bisa berjalan dengan tongkat. Saat memasang handrail toilet untuk hemiplegia, prinsipnya adalah memasang pada sisi健側, yaitu sisi yang lebih kuat.</p>
  <p><strong>Pilihan 1 benar.</strong> Karena sisi kanan adalah sisi yang lebih kuat, posisi A paling tepat untuk membantu berdiri dari toilet dengan aman.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Posisi B tidak sebaik A untuk kebutuhan utama berdiri, terutama jika bentuk atau arah pegangan tidak mendukung gerakan naik.</p>
  <p><strong>Pilihan 3, 4, dan 5 kurang tepat.</strong> Posisi ini tidak sesuai prinsip membantu dari sisi健側 pada kondisi左片麻痺.</p>
  <p><strong>Intinya:</strong> pada hemiplegia, handrail untuk berdiri biasanya ditempatkan di sisi yang kuat, dan bentuknya harus mendukung gerakan berdiri.</p>
</section>`],
  ['2019-116', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menjaga kaki tetap kering.</strong></p>
  <p>Fさん memiliki白癬 atau tinea pada jari kaki. 白癬 disebabkan jamur, dan jamur mudah berkembang pada lingkungan hangat dan lembap.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Menghangatkan tubuh atau membuat area makin lembap bisa memperburuk pertumbuhan jamur.</p>
  <p><strong>Pilihan 2 benar.</strong> Kaki perlu dijaga bersih dan kering, terutama sela jari. Ini membantu mencegah pertumbuhan jamur.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Heat treatment pakaian dan bedding bisa membunuh jamur, tetapi dapat menambah beban istri dan bukan instruksi paling praktis utama.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Vaseline tidak membunuh jamur. Gunakan obat yang diresepkan dokter.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Obat oles harus digunakan sesuai instruksi dokter, bukan hanya saat ingat.</p>
  <p><strong>Intinya:</strong> tinea kaki dirawat dengan kering, bersih, dan obat antijamur sesuai resep.</p>
</section>`],
  ['2019-117', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Halusinasi visual atau幻視.</strong></p>
  <p>Gさん didiagnosisレビー小体型認知症. Gejala khas penyakit ini antara lain parkinsonism, halusinasi visual, gangguan perilaku tidur REM, gejala otonom, dan fluktuasi kognitif.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Hemiplegia lebih berhubungan dengan stroke, bukan gejala khas Lewy body dementia.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Disinhibition lebih khas pada frontotemporal dementia.</p>
  <p><strong>Pilihan 3 benar.</strong>幻視 adalah gejala khas Lewy body dementia, misalnya melihat orang, hewan, atau benda yang sebenarnya tidak ada.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Repetitive stereotyped behavior lebih sering dikaitkan dengan frontotemporal dementia.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Emotional incontinence dapat muncul pada gangguan neurologis tertentu, tetapi bukan gejala khas utama Lewy body dementia.</p>
  <p><strong>Intinya:</strong> Lewy body dementia = parkinsonism +幻視 + fluktuasi kognitif.</p>
</section>`],
  ['2019-118', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memberi arahan agar melangkahi tanda di lantai.</strong></p>
  <p>Gさん mengalami gejala seperti kaki membeku dan langkah pertama sulit keluar. Ini mirip gejala parkinsonism padaレビー小体型認知症. Cue visual di lantai dapat membantu memulai langkah.</p>
  <p><strong>Pilihan 1 benar.</strong> Tanda di lantai dapat menjadi rangsangan visual agar pengguna melangkahinya. Ini membantu mengatasi freezing of gait.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Langsung memakai kursi roda dapat menurunkan kesempatan berjalan, padahal Gさん masih ingin melanjutkan hidup di fasilitas dan mempertahankan kemampuan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Karpet dapat menjadi hambatan kecil dan meningkatkan risiko tersandung.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Meminta langkah lebih kecil justru bisa memperburuk pola langkah kecil pada parkinsonism.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Empat titik tongkat belum tentu sesuai dan bukan dukungan paling langsung untuk freezing.</p>
  <p><strong>Intinya:</strong> pada freezing gait, cue visual seperti garis atau tanda lantai dapat membantu memulai langkah.</p>
</section>`],
  ['2019-119', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 特定施設入居者生活介護.</strong></p>
  <p>Gさん ingin tetap tinggal di養護老人ホーム yang sudah mendapat指定 sebagai penyedia layanan介護保険. Layanan yang sesuai adalah dukungan kehidupan bagi penghuni fasilitas tertentu.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong>看護小規模多機能型居宅介護 menggabungkan kunjungan, day service, short stay, dan nursing untuk orang yang tinggal di rumah, bukan untuk tetap tinggal di養護老人ホーム.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong>小規模多機能型居宅介護 juga layanan berbasis rumah, bukan untuk mempertahankan hidup di fasilitas ini.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong>短期入所療養介護 adalah short stay di fasilitas medis atau介護保険施設.</p>
  <p><strong>Pilihan 4 benar.</strong>特定施設入居者生活介護 diberikan kepada penghuni fasilitas tertentu seperti介護付き有料老人ホーム atau養護老人ホーム yang mendapat指定.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong>認知症対応型共同生活介護 berarti pindah ke group home, sedangkan Gさん ingin tetap tinggal di fasilitas sekarang.</p>
  <p><strong>Intinya:</strong> penghuni fasilitas指定 yang ingin tetap tinggal di sana menggunakan特定施設入居者生活介護.</p>
</section>`],
  ['2019-120', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Middle insomnia atau中途覚醒.</strong></p>
  <p>Hさん mengatakan ia mudah tertidur, tetapi segera terbangun dan tidak bisa tidur lagi. Ini menunjukkan kesulitan mempertahankan tidur.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Restless legs syndrome berupa rasa tidak nyaman di tungkai, tetapi Hさん memiliki paraplegia dan keluhannya bukan kaki gelisah.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Circadian rhythm sleep disorder berkaitan dengan pergeseran jam biologis, bukan “mudah tidur tetapi cepat terbangun”.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> REM sleep behavior disorder membuat orang bergerak sesuai mimpi, bukan cepat terbangun seperti kasus ini.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Environmental sleep disorder disebabkan kebisingan atau lingkungan tidur, dan tidak disebutkan pada kasus.</p>
  <p><strong>Pilihan 5 benar.</strong>中途覚醒 adalah terbangun di tengah tidur dan sulit tidur kembali. Ini cocok dengan keluhan Hさん.</p>
  <p><strong>Intinya:</strong>寝つきは良いがすぐ目が覚める =中途覚醒.</p>
</section>`],
  ['2019-121', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. “Beristirahat perlahan juga perlu.”</strong></p>
  <p>Hさん mengalami depresi dan ingin cepat sembuh. Pada depresi, kata-kata yang menambah tekanan seperti “cepat sembuh” atau “semangat” dapat membuat orang merasa harus memaksakan diri.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> “Cepat sembuh ya” dapat menambah rasa terburu-buru dan tekanan.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> “Segera sembuh” tidak berdasar dan bisa menjadi harapan palsu.</p>
  <p><strong>Pilihan 3 benar.</strong> Kalimat ini menerima penderitaan Hさん dan memberi izin untuk beristirahat tanpa menyalahkan dirinya.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> “頑張って” bisa membuat orang depresi merasa harus lebih berusaha, padahal ia sudah lelah.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Menyarankan perjalanan tanpa permintaan dari Hさん terlalu cepat dan tidak sesuai kondisi.</p>
  <p><strong>Intinya:</strong> untuk depresi, hindari tekanan. Dengarkan, terima perasaan, dan dukung istirahat.</p>
</section>`],
  ['2019-122', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Rework program.</strong></p>
  <p>Hさん sudah pulih sampai bisa menikmati scuba diving lagi dan ingin kembali bekerja. Layanan yang paling sesuai adalah program dukungan kembali kerja.</p>
  <p><strong>Pilihan 1 benar.</strong> Rework program membantu orang yang cuti karena depresi atau gangguan mental untuk mempersiapkan kembali ke tempat kerja.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Respite service adalah layanan agar keluarga caregiver bisa beristirahat sementara, bukan program復職.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Peer counseling adalah konseling oleh orang dengan pengalaman serupa. Ini bisa membantu, tetapi tidak paling langsung untuk復職.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Self-help group adalah kelompok saling membantu, bukan program khusus kembali kerja.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Guide help service adalah dukungan mobilitas luar rumah untuk orang yang sulit keluar sendiri. Hさん sudah dapat scuba diving dan masalahnya復職.</p>
  <p><strong>Intinya:</strong> depresi lalu ingin kembali kerja = rework program.</p>
</section>`],
  ['2019-123', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Child Welfare Act atau児童福祉法.</strong></p>
  <p>K君 berusia 15 tahun dan masuk障害児入所施設. Layanan dan fasilitas untuk anak dengan disabilitas berada dalam kerangka児童福祉法.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong>母子及び父子並びに寡婦福祉法 mendukung keluarga orang tua tunggal dan janda/duda, bukan dasar fasilitas masuk K君.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong>障害者総合支援法 penting untuk layanan disabilitas, tetapi障害児入所施設 untuk anak didasarkan pada児童福祉法.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong>生活保護法 berkaitan dengan jaminan minimum kehidupan bagi orang miskin.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong>児童虐待防止法 berfokus pada pencegahan kekerasan terhadap anak, bukan dasar utama fasilitas ini.</p>
  <p><strong>Pilihan 5 benar.</strong>児童福祉法 mengatur kesejahteraan anak dan layanan bagi anak dengan disabilitas, termasuk障害児入所支援.</p>
  <p><strong>Intinya:</strong> jika konteksnya anak di障害児入所施設, dasar hukumnya児童福祉法.</p>
</section>`],
  ['2019-124', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 児童発達支援管理責任者.</strong></p>
  <p>Dalam fasilitas atau layanan anak dengan disabilitas, orang yang bertanggung jawab membuat dan mengelola個別支援計画 adalah児童発達支援管理責任者.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong>生活支援員 membantu kehidupan harian seperti makan, mandi, dan aktivitas, tetapi bukan penanggung jawab utama個別支援計画.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong>児童自立支援専門員 bekerja di児童自立支援施設 untuk anak dengan masalah perilaku atau kenakalan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong>サービス提供責任者 adalah peran di訪問介護, bukan fasilitas障害児入所.</p>
  <p><strong>Pilihan 4 benar.</strong>児童発達支援管理責任者 membuat個別支援計画 sesuai karakteristik anak dan mengelola dukungan berdasarkan rencana itu.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong>相談支援専門員 membuat rencana pemanfaatan layanan dan mendukung konsultasi, tetapi bukan penanggung jawab個別支援計画 di fasilitas.</p>
  <p><strong>Intinya:</strong>個別支援計画 untuk anak dengan disabilitas = tanggung jawab児童発達支援管理責任者.</p>
</section>`],
  ['2019-125', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memiringkan wajah dan mengangkat dagu.</strong></p>
  <p>K君 mengalami serangan epilepsi tonik-klonik. Saat serangan,介護職 harus tetap tenang, menjaga keselamatan, dan memastikan jalan napas tetap aman setelah kejang mereda.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Memanggil nama dengan suara keras tidak menghentikan kejang dan bisa membuat situasi makin panik.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Jangan memasukkan handuk atau benda apa pun ke mulut. Ini bisa menyebabkan cedera atau sumbatan jalan napas.</p>
  <p><strong>Pilihan 3 benar.</strong> Memiringkan wajah dan mengangkat dagu membantu menjaga jalan napas dan mencegah saliva atau muntahan masuk ke jalan napas.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Ambulans diperlukan jika kejang lama, berulang sebelum sadar kembali, cedera berat, atau kondisi darurat lain. Tidak selalu langsung pada setiap kejang yang mereda.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Menahan tubuh untuk menghentikan kejang dapat menyebabkan cedera.</p>
  <p><strong>Intinya:</strong> saat epilepsi, jangan tahan tubuh dan jangan masukkan benda ke mulut. Amankan sekitar, jaga jalan napas, dan observasi durasi serta pemulihan.</p>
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
console.log(`Updated ${updated} explanations for 2019 batch 111-125.`);
