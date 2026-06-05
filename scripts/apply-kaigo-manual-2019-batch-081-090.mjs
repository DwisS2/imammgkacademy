import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2019-081', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Pada apraxia atau失行, seseorang bisa menjadi tidak mampu memakai pakaian dengan benar.</strong></p>
  <p>Soal ini menanyakan gangguan fungsi kognitif. Pada認知症, bukan hanya memori yang terganggu, tetapi juga orientasi, kemampuan mengenali, melakukan gerakan bermakna, dan fungsi eksekutif.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Procedural memory, seperti cara memasak atau memakai alat, sering masih relatif terjaga pada tahap awal. Yang lebih awal terganggu biasanya ingatan baru.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong>見当識障害 dapat mencakup waktu, tempat, dan orang. Jadi pengenalan terhadap orang juga bisa terganggu.</p>
  <p><strong>Pilihan 3 benar.</strong>失行 berarti seseorang tidak bisa melakukan tindakan yang sebenarnya sudah ia tahu, padahal fungsi gerak dasarnya tidak bermasalah. Contohnya着衣失行, yaitu sulit memakai pakaian dengan benar.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong>失認 bukan karena gangguan mata atau telinga. Indra bisa normal, tetapi otak tidak mampu mengenali makna informasi yang diterima.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Gangguan fungsi eksekutif membuat orang sulit merencanakan dan menjalankan urutan kegiatan, sehingga ADL dapat terganggu.</p>
  <p><strong>Intinya:</strong>失行 = tahu gerakannya tetapi tidak bisa melaksanakannya dengan benar; 失認 = indra ada, tetapi makna tidak dikenali.</p>
</section>`],
  ['2019-082', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Ada keluhan penurunan daya ingat.</strong></p>
  <p><strong>Mild Cognitive Impairment</strong> atau軽度認知障害 adalah kondisi di antara penuaan normal dan認知症. Orangnya merasakan penurunan memori atau fungsi kognitif, tetapi kehidupan sehari-hari umumnya masih dapat berjalan.</p>
  <p><strong>Pilihan 1 benar.</strong> Pada MCI, biasanya ada keluhan dari orang itu sendiri bahwa daya ingatnya menurun.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Jika sudah jelas mengganggu kehidupan sehari-hari, kemungkinan sudah masuk認知症, bukan MCI.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> MCI bukan salah satu jenis認知症. MCI adalah kondisi sebelum認知症 dan tidak selalu berkembang menjadi認知症.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> CDR 2 menunjukkan認知症 tingkat sedang. Itu bukan MCI.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Pada MCI, penurunan biasanya terbatas pada sebagian fungsi, bukan penurunan umum yang luas.</p>
  <p><strong>Intinya:</strong> MCI = ada keluhan kognitif, tetapi ADL relatif masih terjaga dan belum disebut認知症.</p>
</section>`],
  ['2019-083', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Efek samping seperti mual dan diare dapat terjadi.</strong></p>
  <p>Obat anti認知症 digunakan untuk memperlambat perkembangan gejala dan membantu mempertahankan fungsi. Namun obat ini tetap memiliki efek samping yang perlu diamati.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Ada obat anti認知症 berbentuk patch, misalnya rivastigmine patch.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Obat dapat digunakan bersama terapi non-obat, seperti aktivitas, komunikasi, latihan kognitif, dan dukungan lingkungan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Dosis obat anti認知症 biasanya dinaikkan bertahap sesuai toleransi, bukan dikurangi bertahap sejak awal.</p>
  <p><strong>Pilihan 4 benar.</strong> Efek samping saluran cerna seperti mual, muntah, nafsu makan turun, dan diare dapat muncul.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Pada sebagian orang, penggunaan obat dapat memperlambat penurunan dan membantu ADL tetap lebih baik.</p>
  <p><strong>Intinya:</strong> obat anti認知症 bukan menyembuhkan total, tetapi dapat memperlambat gejala. Amati efek samping pencernaan.</p>
</section>`],
  ['2019-084', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Vascular dementia berkaitan dengan depresi atau抑うつ.</strong></p>
  <p>Setiap jenis認知症 memiliki gejala khas yang sering muncul. Soal ini meminta pasangan penyakit dan BPSD yang tepat.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Pada Alzheimer, gejala khas yang sering dikenal adalah物盗られ妄想, misalnya merasa dompet dicuri padahal lupa menaruhnya.</p>
  <p><strong>Pilihan 2 benar.</strong> Pada vascular dementia, gejala emosi seperti depresi, motivasi menurun, atau emosi labil dapat muncul.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Lewy body dementia khas dengan幻視, misalnya melihat orang, anak kecil, atau hewan yang sebenarnya tidak ada.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Frontotemporal dementia khas dengan perubahan kepribadian dan perilaku sosial yang tidak sesuai.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Creutzfeldt-Jakob disease berkembang cepat dan dapat menimbulkan gangguan neurologis berat, bukan khas dengan徘徊.</p>
  <p><strong>Intinya:</strong> Alzheimer = dicuri; Lewy body = halusinasi visual; frontotemporal = perubahan kepribadian; vascular = depresi/labil emosi.</p>
</section>`],
  ['2019-085', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Berusaha memahami kehendak dan nilai hidup orang tersebut, lalu pihak terkait menilai yang terbaik bagi orang tersebut.</strong></p>
  <p>Keputusan tentang胃ろう pada lansia dengan認知症 berat adalah keputusan besar. Prinsipnya bukan “siapa yang berkuasa memutuskan”, tetapi bagaimana menghormati kehendak dan nilai hidup pengguna.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Dokter memberi penjelasan medis dan pendapat profesional, tetapi keputusan tidak boleh hanya ditentukan dokter.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Keluarga penting dalam proses, tetapi kehendak pengguna tetap menjadi dasar utama.</p>
  <p><strong>Pilihan 3 benar.</strong> Walaupun認知症 berat, tim harus berusaha memahami keinginan, riwayat nilai, dan apa yang paling baik bagi orang tersebut, lalu membahas bersama pihak terkait.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> 成年後見人 dapat membantu kontrak atau urusan hukum tertentu, tetapi tidak otomatis memiliki hak memutuskan tindakan medis seperti ini.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong>介護福祉職 tidak berwenang menghentikan胃ろう berdasarkan keputusan sendiri.</p>
  <p><strong>Intinya:</strong> keputusan medis besar harus berbasis kehendak pengguna, penjelasan medis, keluarga/tim, dan pertimbangan terbaik untuk pengguna.</p>
</section>`],
  ['2019-086', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. “Anda sudah merawat dengan sungguh-sungguh, apakah Anda merasa lelah?” lalu mendengarkan ceritanya.</strong></p>
  <p>Anak yang merawat ibunya dengan認知症 hampir memukul setelah dibentak. Ini tanda beban caregiver sudah sangat berat. Respons pertama介護職 adalah mencegah kekerasan dengan memahami dan mendukung caregiver.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Menyalahkan dengan kata-kata seperti “anak berbakti kok begitu” hanya menambah rasa bersalah dan tidak menyelesaikan beban.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Langsung mengancam akan melapor dapat merusak hubungan dan membuat keluarga menutup diri. Keselamatan tetap penting, tetapi respons awal harus menenangkan dan memahami situasi.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Mengatakan “karena認知症 jadi wajar” tidak cukup. Itu bisa membuat caregiver merasa tidak ada harapan.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Mengenalkan family association bisa berguna nanti, tetapi pada momen ini yang pertama dibutuhkan adalah mendengarkan kelelahan anak.</p>
  <p><strong>Pilihan 5 benar.</strong> Kalimat ini mengakui usaha anak dan membuka ruang untuk bicara tentang kelelahan. Ini membantu mencegah situasi memburuk.</p>
  <p><strong>Intinya:</strong> dukungan認知症 juga mencakup keluarga. Dengarkan beban caregiver sebelum memberi saran.</p>
</section>`],
  ['2019-087', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Nirje.</strong></p>
  <p>Normalisasi adalah gagasan bahwa orang dengan disabilitas berhak hidup senormal mungkin di masyarakat, dengan ritme dan kondisi hidup yang wajar seperti orang lain.</p>
  <p><strong>Pilihan 1 benar.</strong> Nirje merangkum prinsip normalisasi menjadi 8 prinsip.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Bank-Mikkelsen dikenal sebagai tokoh yang mengemukakan gagasan normalisasi, terutama di Denmark.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Wolfensberger mengembangkan dan memperluas gagasan normalisasi di Amerika Utara, serta terkait dengan Social Role Valorization.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Roberts dikenal dalam gerakan independent living bagi penyandang disabilitas.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Solomon dikenal terkait konsep empowerment dalam social work.</p>
  <p><strong>Intinya:</strong> Bank-Mikkelsen = gagasan normalisasi; Nirje = 8 prinsip normalisasi; Wolfensberger = pengembangan di Amerika Utara.</p>
</section>`],
  ['2019-088', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Rehabilitasi medis.</strong></p>
  <p>“Mengganti tangan dominan” berarti melatih tangan yang sebelumnya bukan tangan utama agar dapat menggantikan fungsi tangan yang terganggu. Ini berkaitan dengan pemulihan dan pemanfaatan fungsi tubuh.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Rehabilitasi vokasional berhubungan dengan pekerjaan, pelatihan kerja, dan kembali bekerja.</p>
  <p><strong>Pilihan 2 benar.</strong> Rehabilitasi medis dilakukan oleh tenaga kesehatan seperti dokter, PT, OT, dan bertujuan mempertahankan, memulihkan, atau mengganti fungsi tubuh. Latihan menggunakan tangan lain termasuk di sini.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Tidak ada kategori utama “rehabilitasi ekonomi” dalam klasifikasi ini. Kemandirian ekonomi lebih dekat dengan rehabilitasi vokasional.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Rehabilitasi pendidikan berkaitan dengan pendidikan sesuai kebutuhan anak atau orang dengan disabilitas.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Rehabilitasi sosial bertujuan menghilangkan hambatan sosial dan membantu partisipasi masyarakat.</p>
  <p><strong>Intinya:</strong> latihan fungsi tubuh atau kompensasi fungsi tubuh masuk rehabilitasi medis.</p>
</section>`],
  ['2019-089', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Cedera sumsum tulang belakang lumbal.</strong></p>
  <p>対麻痺 berarti kelumpuhan pada kedua tungkai. Kondisi ini sering terjadi jika sumsum tulang belakang bagian dada ke bawah mengalami cedera.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> ALS menyebabkan kelemahan otot yang progresif di berbagai bagian tubuh, bukan khas対麻痺 akibat cedera medula spinalis.</p>
  <p><strong>Pilihan 2 benar.</strong> Cedera腰髄 atau sumsum tulang belakang lumbal dapat menyebabkan kelumpuhan pada tungkai bawah, sehingga sesuai dengan対麻痺.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Malignant rheumatoid arthritis adalah penyakit autoimun dengan radang sendi dan gejala sistemik, bukan penyebab khas対麻痺.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Parkinson menyebabkan tremor, kekakuan, gerak lambat, dan gangguan postur, bukan対麻痺.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Spinocerebellar degeneration menyebabkan ataksia seperti goyah saat berjalan dan koordinasi buruk, bukan kelumpuhan tungkai bawah.</p>
  <p><strong>Intinya:</strong>対麻痺 paling mudah dihubungkan dengan cedera sumsum tulang belakang bagian bawah yang memengaruhi kedua tungkai.</p>
</section>`],
  ['2019-090', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Delusi atau妄想.</strong></p>
  <p>Schizophrenia atau統合失調症 memiliki gejala khas seperti delusi dan halusinasi. Delusi berarti keyakinan kuat yang tidak sesuai kenyataan, misalnya merasa diawasi atau dikejar.</p>
  <p><strong>Pilihan 1 benar.</strong>妄想 adalah gejala khas統合失調症. Contohnya delusi dianiaya, delusi diawasi, atau merasa pikirannya diketahui orang lain.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong>躁うつ mengarah pada bipolar disorder, yaitu ada fase mania dan depresi.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Obsession atau強迫観念 lebih khas pada obsessive-compulsive disorder.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Tremens delirium berkaitan dengan withdrawal alkohol berat, bukan gejala khas schizophrenia.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Fear of abandonment sering dikaitkan dengan borderline personality disorder.</p>
  <p><strong>Intinya:</strong>統合失調症 sering dikenali dari妄想 dan幻覚, terutama delusi dianiaya atau merasa diawasi.</p>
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
console.log(`Updated ${updated} explanations for 2019 batch 081-090.`);
