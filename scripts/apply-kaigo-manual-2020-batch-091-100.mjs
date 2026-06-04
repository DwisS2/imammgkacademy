import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2020-091': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 共同生活援助 atau group home.</strong></p>
  <p>Fさん berusia 26 tahun, memiliki disabilitas intelektual berat, dan sedang menggunakan施設入所支援. Soal menanyakan sumber daya sosial untuk pindah ke kehidupan masyarakat.</p>
  <p>Untuk transisi dari fasilitas ke masyarakat, group home adalah pilihan yang sesuai karena menyediakan tempat tinggal bersama dengan bantuan kehidupan sehari-hari.</p>
  <p><strong>Opsi 1 salah.</strong> Care house adalah fasilitas untuk orang usia 60 tahun ke atas yang sulit tinggal di rumah karena alasan ekonomi atau keluarga. Fさん baru 26 tahun.</p>
  <p><strong>Opsi 2 benar.</strong> Group home untuk penyandang disabilitas membantu kehidupan bersama, hubungan interpersonal, pekerjaan rumah, dan persiapan hidup lebih mandiri.</p>
  <p><strong>Opsi 3 salah.</strong>自立支援医療 adalah sistem pengurangan biaya medis, bukan tempat atau sumber daya utama untuk pindah dari fasilitas ke masyarakat.</p>
  <p><strong>Opsi 4 salah.</strong> Tidak ada informasi bahwa Fさん membutuhkan perawatan di rumah sakit psikiatri.</p>
  <p><strong>Opsi 5 salah.</strong>同行援護 adalah bantuan keluar rumah untuk orang dengan gangguan penglihatan, bukan untuk kasus ini.</p>
  <p><strong>Intinya:</strong> untuk penyandang disabilitas yang pindah dari fasilitas ke masyarakat, group home sering menjadi sumber daya penting.</p>
</section>`,

  '2020-092': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Gangguan sosialitas atau kesulitan hubungan sosial.</strong></p>
  <p>Autism spectrum disorder ditandai dengan kesulitan hubungan interpersonal, kesulitan membaca situasi sosial, serta minat atau pola perilaku yang kuat dan berulang.</p>
  <p><strong>Opsi 1 salah.</strong> Kesulitan membaca dan menulis lebih khas pada learning disorder atau LD.</p>
  <p><strong>Opsi 2 benar.</strong> Kesulitan memahami hubungan sosial, kontak mata, dan suasana komunikasi adalah ciri autism spectrum disorder.</p>
  <p><strong>Opsi 3 salah.</strong> Gangguan perhatian lebih khas pada ADHD.</p>
  <p><strong>Opsi 4 salah.</strong> Conduct disorder atau gangguan perilaku adalah kategori lain, bukan ciri utama autism spectrum disorder.</p>
  <p><strong>Opsi 5 salah.</strong> Gangguan motorik berarti keterbatasan gerak tubuh yang menetap dan bukan ciri utama autism spectrum disorder.</p>
  <p><strong>Intinya:</strong> pada autism spectrum disorder, kata kuncinya adalah kesulitan sosial danこだわり atau keterikatan kuat pada pola tertentu.</p>
</section>`,

  '2020-093': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Penglihatan dan pendengaran biasanya tetap terjaga.</strong></p>
  <p>ALS adalah penyakit ketika sel saraf motorik yang mengirim perintah ke otot mengalami kerusakan. Akibatnya otot melemah dan mengecil.</p>
  <p>Gejala dapat berupa kelemahan anggota gerak, kesulitan bicara, dan kesulitan menelan. Namun sensasi tubuh, penglihatan, dan pendengaran umumnya tetap terjaga.</p>
  <p><strong>Opsi 1 salah.</strong> ALS bukan penyakit autoimun seperti rheumatoid arthritis atau systemic lupus erythematosus.</p>
  <p><strong>Opsi 2 salah.</strong> Tremor dan kekakuan otot adalah ciri khas Parkinson disease, bukan ALS.</p>
  <p><strong>Opsi 3 benar.</strong> Pada ALS, penglihatan dan pendengaran biasanya tetap terjaga.</p>
  <p><strong>Opsi 4 salah.</strong> Ataksia atau gangguan koordinasi bukan gejala utama ALS.</p>
  <p><strong>Opsi 5 salah.</strong> Peradangan organ seluruh tubuh lebih sesuai dengan systemic lupus erythematosus, bukan ALS.</p>
  <p><strong>Intinya:</strong> ALS terutama menyerang saraf motorik, sehingga gerak otot menurun tetapi fungsi sensorik seperti melihat dan mendengar biasanya tetap ada.</p>
</section>`,

  '2020-094': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Tidak bisa lagi menyangkal dan menjadi bingung.</strong></p>
  <p>Gさん diberitahu bahwa kebutaan tidak dapat dihindari. Setelah itu ia melampiaskan kemarahan dan membenturkan kepala ke dinding.</p>
  <p>Dalam proses penerimaan disabilitas, ini sesuai dengan fase <strong>混乱期</strong>, yaitu masa kebingungan, putus asa, marah, atau menyerang lingkungan karena mulai merasakan kenyataan disabilitas.</p>
  <p><strong>Opsi 1 salah.</strong> Ini menggambarkan fase shock, yaitu secara kepala tahu tetapi secara emosi belum terasa kuat.</p>
  <p><strong>Opsi 2 salah.</strong> Ini fase denial, yaitu menyangkal adanya disabilitas atau terlalu berharap akan pulih.</p>
  <p><strong>Opsi 3 salah.</strong> Ini fase usaha menuju solusi, ketika orang mulai berusaha menjalani rehabilitasi atau perawatan.</p>
  <p><strong>Opsi 4 benar.</strong> Karena Gさん sudah tidak bisa menyangkal dan menunjukkan kemarahan serta kebingungan, ini paling sesuai dengan混乱期.</p>
  <p><strong>Opsi 5 salah.</strong> Ini fase penerimaan, ketika seseorang mulai menemukan nilai dan peran baru.</p>
  <p><strong>Intinya:</strong> kemarahan, putus asa, dan perilaku kacau setelah menyadari disabilitas sering menunjukkan fase混乱期.</p>
</section>`,

  '2020-095': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Stage III.</strong></p>
  <p>Soal ini menanyakan klasifikasi Hoehn and Yahr pada Parkinson disease.</p>
  <p>Hさん mulai membungkuk saat berdiri dan tidak stabil saat berbalik ketika berjalan, tetapi ADL masih tidak membutuhkan bantuan.</p>
  <p><strong>Opsi 1 salah.</strong> Stage I adalah gejala hanya pada satu sisi tubuh.</p>
  <p><strong>Opsi 2 salah.</strong> Stage II adalah gejala pada kedua sisi tubuh, tetapi belum ada gangguan postur yang jelas seperti mudah jatuh saat berbalik.</p>
  <p><strong>Opsi 3 benar.</strong> Stage III ditandai dengan gangguan postur, langkah kecil, freezing, atau mudah tidak stabil saat berbalik, tetapi masih bisa hidup tanpa bantuan penuh.</p>
  <p><strong>Opsi 4 salah.</strong> Stage IV berarti berdiri dan berjalan sudah sangat sulit dan banyak bantuan dibutuhkan.</p>
  <p><strong>Opsi 5 salah.</strong> Stage V berarti membutuhkan kursi roda atau tempat tidur.</p>
  <p><strong>Intinya:</strong> Parkinson stage III adalah saat keseimbangan dan perubahan arah mulai bermasalah, tetapi ADL masih relatif mandiri.</p>
</section>`,

  '2020-096': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Konsultasi dan bantuan oleh民生委員.</strong></p>
  <p>Soal ini menanyakan sumber daya sosial di masyarakat yang sudah dilembagakan atau formal.</p>
  <p>Sumber daya formal adalah layanan berdasarkan sistem, hukum, atau pelayanan publik. Sumber daya informal adalah dukungan keluarga, tetangga, relawan, atau kelompok pribadi.</p>
  <p><strong>Opsi 1 salah.</strong> Konsultasi oleh keluarga会 adalah dukungan kelompok pribadi, sehingga termasuk informal.</p>
  <p><strong>Opsi 2 salah.</strong> Sapaan baik dari tetangga adalah dukungan informal.</p>
  <p><strong>Opsi 3 salah.</strong> Perawatan oleh keluarga serumah adalah dukungan informal.</p>
  <p><strong>Opsi 4 salah.</strong> Pengawasan oleh convenience store bukan layanan formal utama berdasarkan sistem publik.</p>
  <p><strong>Opsi 5 benar.</strong>民生委員 ditugaskan berdasarkan 民生委員法 oleh Menteri Kesehatan, Tenaga Kerja, dan Kesejahteraan, sehingga termasuk sumber daya formal.</p>
  <p><strong>Intinya:</strong> formal = berbasis sistem/hukum/publik; informal = keluarga, tetangga, relawan, dan hubungan pribadi.</p>
</section>`,

  '2020-097': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Hubungan baik dengan orang yang disukai.</strong></p>
  <p>Maslow membagi kebutuhan manusia menjadi lima tingkat: fisiologis, keamanan, rasa memiliki dan cinta, penghargaan, dan aktualisasi diri.</p>
  <p>所属・愛情欲求 adalah kebutuhan untuk menjadi bagian dari kelompok, memiliki hubungan, dan merasa dicintai atau diterima.</p>
  <p><strong>Opsi 1 salah.</strong> Tidak terancam nyawa termasuk safety needs atau kebutuhan keamanan.</p>
  <p><strong>Opsi 2 salah.</strong> Pujian dari orang lain termasuk esteem needs atau kebutuhan penghargaan.</p>
  <p><strong>Opsi 3 salah.</strong> Melanjutkan gen sendiri berkaitan dengan kebutuhan fisiologis.</p>
  <p><strong>Opsi 4 benar.</strong> Hubungan baik dengan orang yang disukai termasuk kebutuhan rasa memiliki dan kasih sayang.</p>
  <p><strong>Opsi 5 salah.</strong> Mengembangkan diri sendiri termasuk self-actualization atau aktualisasi diri.</p>
  <p><strong>Intinya:</strong> 所属・愛情欲求 berarti ingin terhubung, diterima, dan memiliki hubungan baik dengan orang lain.</p>
</section>`,

  '2020-098': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Lobus parietal atau 頭頂葉.</strong></p>
  <p>Soal ini menanyakan bagian otak besar yang menerima sensasi nyeri dari kulit.</p>
  <p>Lobus parietal berperan sebagai pusat sensasi tubuh, termasuk sentuhan, nyeri, suhu, dan beberapa persepsi tubuh.</p>
  <p><strong>Opsi 1 benar.</strong> 頭頂葉 menerima dan memproses sensasi tubuh seperti nyeri kulit.</p>
  <p><strong>Opsi 2 salah.</strong> Lobus frontal berkaitan dengan gerakan, berpikir, penilaian, dan fungsi eksekutif.</p>
  <p><strong>Opsi 3 salah.</strong> Lobus temporal berkaitan dengan pendengaran, bahasa, dan pengenalan.</p>
  <p><strong>Opsi 4 salah.</strong> Lobus oksipital berperan utama dalam penglihatan.</p>
  <p><strong>Opsi 5 salah.</strong> Sistem limbik berkaitan dengan emosi, naluri, dan memori.</p>
  <p><strong>Intinya:</strong> sensasi tubuh seperti nyeri dan sentuhan diproses terutama di lobus parietal.</p>
</section>`,

  '2020-099': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Kuku sendok dan anemia defisiensi besi.</strong></p>
  <p>Soal ini menanyakan hubungan perubahan kuku/jari dengan penyakit atau kondisi yang dapat diperkirakan.</p>
  <p><strong>Opsi 1 salah.</strong> Kuku putih keruh lebih mengarah pada jamur kuku atau penyakit hati, bukan sianosis.</p>
  <p><strong>Opsi 2 salah.</strong> Kuku tumbuh ke dalam biasanya terkait cara memotong kuku, hallux valgus, atau sepatu yang tidak cocok, bukan penyakit jantung.</p>
  <p><strong>Opsi 3 benar.</strong> Kuku sendok adalah kuku cekung seperti sendok dan sering terlihat pada anemia defisiensi besi.</p>
  <p><strong>Opsi 4 salah.</strong> Clubbing finger atauばち状指 lebih mengarah pada penyakit paru atau jantung, bukan gangguan gizi saja.</p>
  <p><strong>Opsi 5 salah.</strong> Kuku kebiruan atau ungu menunjukkan sianosis, yaitu kurang oksigen dalam darah, bukan jamur kuku.</p>
  <p><strong>Intinya:</strong> kuku sendok = anemia defisiensi besi; kuku kebiruan = sianosis; clubbing = curiga penyakit paru/jantung.</p>
</section>`,

  '2020-100': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Dapat menjadi penyebab seseorang menghindari interaksi dengan orang lain.</strong></p>
  <p>Soal ini membahas bau mulut atau口臭.</p>
  <p>Bau mulut dapat memengaruhi rasa percaya diri. Orang yang khawatir bau mulutnya tercium bisa menghindari percakapan atau makan bersama orang lain.</p>
  <p><strong>Opsi 1 salah.</strong> Tidak punya gigi bukan penyebab langsung bau mulut. Namun gigi palsu yang tidak dirawat dapat menjadi penyebab bau.</p>
  <p><strong>Opsi 2 salah.</strong> Air liur membantu membersihkan dan melembapkan mulut. Bau mulut lebih mudah terjadi saat air liur berkurang dan mulut kering.</p>
  <p><strong>Opsi 3 salah.</strong> Bau mulut dapat muncul karena bakteri, tetapi tidak berarti menjadi penyebab infeksi virus.</p>
  <p><strong>Opsi 4 salah.</strong> Peningkatan jumlah makan tidak langsung menyebabkan bau mulut. Bau bisa dipengaruhi jenis makanan, alkohol, atau kondisi mulut saat lapar.</p>
  <p><strong>Opsi 5 benar.</strong> Kekhawatiran tentang bau mulut dapat membuat seseorang enggan berbicara atau berinteraksi.</p>
  <p><strong>Intinya:</strong>口臭 bukan hanya masalah kebersihan mulut, tetapi juga dapat memengaruhi hubungan sosial dan kualitas hidup.</p>
</section>`,
};

let updated = 0;
for (const question of questions) {
  if (Object.hasOwn(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Expected ${Object.keys(explanations).length} updates, got ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2020 batch 091-100.`);
