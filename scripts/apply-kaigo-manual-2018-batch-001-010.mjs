import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2018-001', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menekankan penghormatan terhadap self-determination berdasarkan pilihan penyandang disabilitas sendiri.</strong></p>
  <p>Independent living movement yang berkembang di Amerika sejak akhir 1960-an menekankan bahwa penyandang disabilitas adalah subjek utama kehidupannya sendiri. Mereka berhak memilih cara hidup, tempat hidup, dan dukungan yang dibutuhkan.</p>
  <p><strong>Pilihan 1 benar.</strong> Gerakan ini menuntut penghormatan terhadap pilihan dan keputusan penyandang disabilitas sendiri.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Independent living bukan berarti hidup mandiri di fasilitas atau rumah sakit, tetapi hidup di masyarakat dengan dukungan yang diperlukan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> “From cradle to grave” adalah ungkapan yang terkait kebijakan sosial Inggris, bukan inti gerakan independent living di Amerika.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Kemandirian tidak hanya berarti pemulihan fungsi tubuh. Orang tetap dapat mandiri jika ia mengambil keputusan sendiri meskipun membutuhkan bantuan.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Subjek kehidupan adalah penyandang disabilitas, bukan caregiver.</p>
  <p><strong>Intinya:</strong> independent living = hidup di masyarakat dengan hak memilih dan menentukan hidup sendiri.</p>
</section>`],
  ['2018-002', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menyampaikan perasaan Aさん terhadap Bさん.</strong></p>
  <p>Advocacy berarti membela dan menyuarakan kehendak atau perasaan orang yang sulit menyampaikan dirinya sendiri. Pada kasus認知症,介護職 dapat membantu menyampaikan perasaan yang biasanya diungkapkan pengguna.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Menyalahkan Bさん secara langsung hanya akan membuat ia makin terluka dan defensif. Yang dibutuhkan adalah pemahaman.</p>
  <p><strong>Pilihan 2 benar.</strong> Aさん sering berkata bahwa Bさん pintar, cantik, dan mirip istrinya. Menyampaikan hal ini membantu Bさん memahami bahwa Aさん tetap memiliki perasaan sayang kepadanya meskipun認知症 membuatnya tidak mengenali saat itu.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong>成年後見制度 tidak langsung relevan dengan situasi emosi saat kunjungan.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Melarang atau menyarankan tidak bertemu bukan solusi utama. Bさん perlu memahami認知症 dan cara berkomunikasi.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Fokus advocacy di sini adalah menyampaikan perasaan Aさん yang sulit ia nyatakan saat itu, bukan menjadi perantara perasaan Bさん.</p>
  <p><strong>Intinya:</strong> advocacy dalam kasus ini berarti membantu menyampaikan perasaan Aさん yang sebenarnya kepada keluarganya.</p>
</section>`],
  ['2018-003', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menghormati riwayat hidup pengguna.</strong></p>
  <p>Untuk membangun hubungan dengan pengguna,介護職 perlu memahami orang tersebut sebagai pribadi yang memiliki masa lalu, kebiasaan, nilai, pengalaman, dan pilihan hidup.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Mendengarkan memang penting, tetapi hanya diam sebagai pendengar tidak cukup. Perlu respons seperti anggukan, pengulangan, dan klarifikasi.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Suara yang terlalu datar membuat komunikasi terasa tidak hidup. Nada dan intonasi perlu disesuaikan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Gestur dan ekspresi adalah bagian penting dari komunikasi nonverbal, sehingga tidak perlu selalu diminimalkan.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Dasar komunikasi bukan subjektivitas介護職, tetapi perspektif dan kebutuhan pengguna.</p>
  <p><strong>Pilihan 5 benar.</strong> Menghormati生活史 membantu介護職 memahami makna perilaku, keinginan, dan cara berkomunikasi yang sesuai bagi pengguna.</p>
  <p><strong>Intinya:</strong> hubungan yang baik dimulai dari memahami kehidupan pengguna, bukan hanya kondisi介護 saat ini.</p>
</section>`],
  ['2018-004', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Ekspresi perasaan secara sengaja atau意図的な感情表出.</strong></p>
  <p>Biestek menjelaskan 7 prinsip casework, salah satunya adalah membantu klien mengungkapkan perasaannya secara aman. Dalam soal, Cさん berkata akan ikut rekreasi, tetapi wajahnya tidak cerah.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong>秘密保持 berarti menjaga rahasia informasi pengguna. Bukan inti ucapan “tidak perlu menahan perasaan”.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong>自己決定 berarti menghormati keputusan pengguna sendiri. Di sini fokusnya adalah mengajak Cさん mengekspresikan perasaan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong>非審判的態度 berarti tidak menghakimi. Ini penting, tetapi kalimat soal lebih langsung mendukung ekspresi emosi.</p>
  <p><strong>Pilihan 4 benar.</strong> D介護福祉職 mengatakan bahwa Cさん tidak perlu menahan perasaannya. Ini sesuai prinsip意図的な感情表出.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong>個別化 berarti memahami setiap orang secara unik, bukan inti kalimat dalam soal.</p>
  <p><strong>Intinya:</strong> jika staf mendorong pengguna mengungkapkan perasaan yang dipendam, itu意図的な感情表出.</p>
</section>`],
  ['2018-005', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Pada rumah tangga tunggal usia 65 tahun ke atas, perempuan lebih banyak daripada laki-laki.</strong></p>
  <p>Soal ini berdasarkan 国民生活基礎調査 tahun 2016. Pada rumah tangga tunggal lansia, jumlah perempuan lebih besar, salah satunya karena rata-rata harapan hidup perempuan lebih panjang.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Dari tiga struktur yang disebut, yang paling banyak adalah pasangan dengan anak belum menikah, bukan pasangan saja.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Pada 2016, persentase高齢者世帯 belum melebihi 30%.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Persentase rumah tangga ibu-anak tidak melebihi 5%.</p>
  <p><strong>Pilihan 4 benar.</strong> Pada単独世帯 usia 65 tahun ke atas, perempuan lebih banyak daripada laki-laki.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Untuk laki-laki usia 65 tahun ke atas yang tinggal sendiri, kelompok usia terbanyak bukan 75-79 tahun, melainkan kelompok usia yang lebih muda sekitar 65-69 tahun dalam data tersebut.</p>
  <p><strong>Intinya:</strong> data rumah tangga lansia sering terkait umur panjang perempuan dan meningkatnya lansia yang tinggal sendiri.</p>
</section>`],
  ['2018-006', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Proporsi pekerja nonregular melebihi sepertiga dari seluruh pekerja.</strong></p>
  <p>Soal ini menanyakan kondisi ketenagakerjaan Jepang. Salah satu ciri penting adalah tingginya proporsi pekerja nonregular seperti part-time,アルバイト,派遣, dan契約社員.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Sistem kerja regular dengan orientasi kerja jangka panjang belum hilang sepenuhnya.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Tingkat kepesertaan雇用保険 berbeda antara pekerja regular dan nonregular karena syarat kerja dan jam kerja berbeda.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Tingkat kerja orang usia 65 tahun ke atas cenderung meningkat setelah 2011, bukan menurun.</p>
  <p><strong>Pilihan 4 benar.</strong> Pekerja nonregular melebihi sepertiga dari seluruh pekerja.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Part-time danアルバイト adalah bagian besar dari pekerja nonregular, melebihi 30%.</p>
  <p><strong>Intinya:</strong> pahami bahwa pekerja nonregular di Jepang jumlahnya besar, lebih dari sepertiga total pekerja.</p>
</section>`],
  ['2018-007', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Saling mendukung antarwarga untuk meningkatkan kesejahteraan komunitas.</strong></p>
  <p>Dalam地域包括ケアシステム ada empat konsep: self-help, mutual help, social insurance-type help, dan public help. 互助 berarti saling membantu di antara warga atau komunitas.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Jaminan minimum nasional melalui negara termasuk公助.</p>
  <p><strong>Pilihan 2 benar.</strong> Saling membantu antarwarga untuk meningkatkan福祉 daerah adalah互助.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Membeli layanan pasar dengan uang sendiri termasuk自助.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Menggunakan layanan介護保険 termasuk共助 karena didukung oleh sistem asuransi sosial.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Respons berdasarkan hukum terhadap虐待 termasuk公助 karena memakai sistem publik dan kewenangan hukum.</p>
  <p><strong>Intinya:</strong>互助 = gotong royong warga; 共助 = asuransi sosial; 公助 = dukungan negara/administrasi; 自助 = usaha sendiri.</p>
</section>`],
  ['2018-008', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Hak untuk hidup atau生存権.</strong></p>
  <p>Pasal 25 Konstitusi Jepang menyatakan bahwa semua warga memiliki hak untuk menjalani kehidupan minimum yang sehat dan berbudaya. Ini adalah dasar生存権.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Hak mengejar kebahagiaan diatur dalam Pasal 13.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> “Hak-hak baru” bukan isi langsung Pasal 25.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Kebebasan berpikir diatur dalam Pasal 19.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Hak milik atau財産権 diatur dalam Pasal 29.</p>
  <p><strong>Pilihan 5 benar.</strong> Pasal 25 mengatur生存権 dan kewajiban negara meningkatkan kesejahteraan sosial, jaminan sosial, dan kesehatan publik.</p>
  <p><strong>Intinya:</strong> Konstitusi Jepang Pasal 25 = hidup minimum yang sehat dan berbudaya =生存権.</p>
</section>`],
  ['2018-009', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. National Health Insurance atau国民健康保険.</strong></p>
  <p>Eさん berusia 64 tahun, sudah pensiun, tidak bekerja, hidup dari pensiun, dan bukan tanggungan asuransi kesehatan keluarga lain. Karena itu pembayaran biaya medisnya menggunakan国民健康保険.</p>
  <p><strong>Pilihan 1 benar.</strong> Orang yang tidak masuk健康保険 perusahaan dan bukan tanggungan keluarga biasanya masuk国民健康保険.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong>介護保険 tidak digunakan untuk membayar operasi patah tulang di rumah sakit.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong>労災 berlaku untuk kecelakaan kerja. Eさん jatuh saat membersihkan halaman rumah dan tidak bekerja.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong>健康保険 perusahaan tidak berlaku karena ia tidak bekerja dan bukan tanggungan keluarga.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong>後期高齢者医療 berlaku mulai usia 75 tahun.</p>
  <p><strong>Intinya:</strong> pensiunan 64 tahun tanpa asuransi perusahaan/tanggungan keluarga =国民健康保険.</p>
</section>`],
  ['2018-010', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memberikan manfaat asuransi agar orang yang membutuhkan介護 tetap bermartabat dan dapat menjalani kehidupan mandiri sesuai kemampuannya.</strong></p>
  <p>Pasal 1介護保険法 menjelaskan tujuan sistem介護保険: membantu orang yang menjadi要介護 karena perubahan fisik/mental akibat penuaan agar dapat hidup mandiri sesuai kemampuan.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Ini lebih berkaitan dengan dasar kebijakan masyarakat lanjut usia, bukan isi Pasal 1介護保険法.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Perlindungan pengguna layanan福祉 dan pengembangan地域福祉 lebih dekat dengan社会福祉法.</p>
  <p><strong>Pilihan 3 benar.</strong>介護保険法 bertujuan memberi layanan kesehatan, medis, dan福祉 melalui manfaat asuransi agar pengguna dapat hidup mandiri sesuai kemampuannya.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Manfaat untuk penyakit, cedera, kematian, atau persalinan adalah ranah asuransi kesehatan, bukan Pasal 1介護保険法.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Ini lebih dekat dengan老人福祉法.</p>
  <p><strong>Intinya:</strong>介護保険法 Pasal 1 menekankan尊厳,自立, dan pemberian layanan介護 melalui sistem asuransi.</p>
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
console.log(`Updated ${updated} explanations for 2018 batch 001-010.`);
