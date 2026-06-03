import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const explanations = {
  '2023-031': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Social referencing atau rujukan sosial.</strong></p>
  <p>Soal ini menggambarkan eksperimen perkembangan anak. Kさん berhenti di batas antara pola kotak dan papan transparan, lalu melihat wajah ibunya dengan ekspresi takut.</p>
  <p>Ketika ibunya tersenyum dengan tenang, Kさん menjadi lebih berani dan mendekati ibunya. Artinya, Kさん menggunakan reaksi ibunya sebagai petunjuk untuk menentukan apakah situasi itu aman atau tidak.</p>
  <p>Perilaku seperti ini disebut <strong>social referencing</strong>, yaitu saat anak menggunakan ekspresi atau reaksi orang di sekitarnya sebagai acuan untuk memutuskan tindakan.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena egosentrisme adalah kecenderungan anak melihat sesuatu hanya dari sudut pandangnya sendiri dan belum memahami bahwa orang lain bisa memiliki pandangan berbeda.</p>
  <p>Pilihan 2 salah karena teori attachment menjelaskan ikatan emosional bayi dengan figur tertentu, terutama ibu. Ini memang berkaitan dengan rasa aman, tetapi fokus soal adalah anak melihat reaksi ibu untuk menentukan tindakan.</p>
  <p>Pilihan 3 salah karena perilaku prososial adalah tindakan membantu atau menghibur orang lain, misalnya anak memberi sesuatu kepada teman yang menangis.</p>
  <p>Pilihan 5 salah karena refleks primitif adalah gerakan refleks bayi yang muncul tanpa disadari karena rangsangan tertentu, seperti refleks menggenggam.</p>
  <p>Jadi, kata kuncinya adalah <strong>anak ragu, melihat wajah ibu, lalu bertindak berdasarkan reaksi ibu</strong>.</p>
</section>`.trim(),

  '2023-032': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menilai berdasarkan etika seperti hak asasi manusia dan kesetaraan.</strong></p>
  <p>Kohlberg adalah psikolog yang menjelaskan bahwa penilaian moral manusia berkembang secara bertahap.</p>
  <p>Teorinya membagi perkembangan moral menjadi 3 level dan 6 tahap. Tahap paling tinggi adalah tahap prinsip etika universal.</p>
  <p>Pada tahap tertinggi ini, seseorang menilai benar dan salah berdasarkan prinsip etika yang universal, seperti hak asasi manusia, hati nurani, keadilan, dan kesetaraan.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena patuh pada otoritas termasuk tahap 1, yaitu tahap hukuman dan kepatuhan. Contohnya, "karena guru bilang tidak boleh".</p>
  <p>Pilihan 2 salah karena menghindari hukuman juga termasuk tahap 1. Contohnya, "karena nanti dimarahi ayah atau ibu".</p>
  <p>Pilihan 3 salah karena mengikuti pendapat mayoritas termasuk tahap 3, yaitu tahap menyesuaikan diri dengan orang lain atau ingin dianggap anak baik.</p>
  <p>Pilihan 4 salah karena menilai berdasarkan untung rugi termasuk tahap 2, yaitu tahap imbalan dan pertukaran.</p>
  <p>Urutan sederhananya adalah: hukuman dan kepatuhan, imbalan dan pertukaran, ingin dinilai baik, hukum dan ketertiban, kontrak sosial dan hak individu, lalu <strong>prinsip etika universal</strong>.</p>
</section>`.trim(),

  '2023-033': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Sekitar usia 3 bulan.</strong></p>
  <p>Soal ini menanyakan pertumbuhan berat badan anak yang berkembang secara standar.</p>
  <p>Bayi yang lahir sehat dan tumbuh baik biasanya mengalami kenaikan berat badan cepat pada bulan-bulan awal.</p>
  <p>Secara umum, berat badan bayi menjadi sekitar dua kali berat lahir pada usia 3 sampai 4 bulan. Karena pilihan yang tersedia adalah usia 3 bulan, jawaban paling tepat adalah <strong>生後3か月</strong>.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena pada usia 6 bulan berat badan sudah melewati sekitar dua kali berat lahir pada banyak bayi.</p>
  <p>Pilihan 3 salah karena usia 9 bulan terlalu lambat untuk patokan berat badan menjadi dua kali berat lahir.</p>
  <p>Pilihan 4 salah karena sekitar usia 1 tahun, berat badan umumnya menjadi sekitar tiga kali berat lahir.</p>
  <p>Pilihan 5 salah karena usia 2 tahun bukan patokan berat badan dua kali lahir. Setelah tahun kedua, kenaikan berat badan lebih lambat, sekitar 2 kg per tahun.</p>
  <p>Patokan yang mudah diingat: <strong>3 sampai 4 bulan = sekitar 2 kali berat lahir, 1 tahun = sekitar 3 kali berat lahir</strong>.</p>
</section>`.trim(),

  '2023-034': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menceritakan perasaan sedih.</strong></p>
  <p>Coping berarti cara seseorang menghadapi stres atau beban psikologis.</p>
  <p>Dalam model Stroebe dan Schut, coping setelah kematian orang penting dibagi menjadi dua: loss-oriented coping dan restoration-oriented coping.</p>
  <p><strong>Loss-oriented coping</strong> berfokus pada kehilangan itu sendiri dan hubungan dengan orang yang telah meninggal. Contohnya adalah merindukan almarhum, menangis karena mengingat almarhum, atau menceritakan rasa sedih.</p>
  <p><strong>Restoration-oriented coping</strong> berfokus pada membangun kembali hidup setelah kehilangan, seperti menyesuaikan kehidupan baru, pindah rumah, bekerja lagi, atau membentuk identitas baru.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena mempererat hubungan dengan teman lama lebih mengarah pada membangun kembali kehidupan sosial, jadi termasuk restoration-oriented coping.</p>
  <p>Pilihan 3 salah karena mengikuti kegiatan klub baru adalah langkah membangun kehidupan dan identitas baru.</p>
  <p>Pilihan 4 salah karena aktif dalam kegiatan sukarela juga termasuk usaha memulihkan dan membangun kembali kehidupan.</p>
  <p>Pilihan 5 salah karena berusaha terbiasa dengan kehidupan baru jelas termasuk restoration-oriented coping.</p>
  <p>Jadi, jika fokusnya adalah <strong>menghadapi rasa kehilangan dan kesedihan terhadap orang yang meninggal</strong>, itu loss-oriented coping.</p>
</section>`.trim(),

  '2023-035': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memori semantik.</strong></p>
  <p>Soal ini menanyakan fungsi kognitif yang relatif tidak mudah dipengaruhi oleh penuaan.</p>
  <p>Kecerdasan sering dibagi menjadi crystallized intelligence dan fluid intelligence.</p>
  <p>Crystallized intelligence adalah kemampuan yang terbentuk dari pengalaman panjang, pendidikan, dan pembelajaran. Contohnya kemampuan bahasa, pemahaman, wawasan, dan pengetahuan umum.</p>
  <p>Fluid intelligence adalah kemampuan memproses informasi baru dengan cepat, menyesuaikan diri dengan situasi baru, berhitung, menghafal, dan menemukan pola. Kemampuan ini lebih mudah menurun karena usia.</p>
  <p>Memori semantik adalah ingatan tentang arti, fakta, dan konsep. Karena terbentuk melalui pengalaman dan pembelajaran berulang, memori ini relatif lebih tahan terhadap pengaruh penuaan.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena memori episodik adalah ingatan tentang pengalaman atau peristiwa pribadi. Ini cenderung dipengaruhi penuaan.</p>
  <p>Pilihan 2 salah karena working memory adalah kemampuan menyimpan sementara dan mengolah informasi. Ini juga dipengaruhi penuaan.</p>
  <p>Pilihan 3 salah karena selective attention adalah kemampuan memilih rangsangan penting di antara banyak rangsangan. Ini dapat menurun karena usia.</p>
  <p>Pilihan 4 salah karena fluid intelligence justru mudah dipengaruhi penuaan.</p>
  <p>Jadi, fungsi yang paling tahan terhadap penuaan dalam pilihan ini adalah <strong>memori semantik</strong>.</p>
</section>`.trim(),

  '2023-036': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Kemampuan memekatkan urine menurun.</strong></p>
  <p>Soal ini menanyakan perubahan ginjal dan sistem perkemihan pada lansia.</p>
  <p>Pada lansia, glomerulus di ginjal dapat mengalami pengerasan sehingga fungsi penyaringan menurun. Fungsi tubulus ginjal yang menyerap kembali air dan zat tertentu juga menurun.</p>
  <p>Akibat perubahan tersebut, ginjal menjadi kurang mampu memekatkan urine. Karena itu, pilihan yang benar adalah <strong>kemampuan konsentrasi urine menurun</strong>.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena lansia justru lebih mudah mengalami infeksi saluran kemih, misalnya karena daya tahan tubuh menurun, penyakit dasar, dan fungsi kandung kemih menurun.</p>
  <p>Pilihan 2 salah karena gejala utama pielonefritis bukan sakit kepala. Gejala yang lebih khas adalah nyeri punggung atau pinggang, demam, nyeri saat buang air kecil, sering kencing, dan rasa tidak tuntas.</p>
  <p>Pilihan 4 salah karena pembesaran prostat biasanya menimbulkan keluhan berkemih dan nyeri di sekitar perineum, skrotum, lipat paha, atau perut bawah, bukan terutama nyeri uretra.</p>
  <p>Pilihan 5 salah karena pada lansia, kecepatan pengeluaran obat menurun, sehingga waktu sampai obat keluar dari tubuh menjadi lebih lama.</p>
  <p>Kesimpulannya, pada lansia fungsi ginjal menurun, sehingga pengaturan cairan dan pengeluaran obat perlu lebih diperhatikan.</p>
</section>`.trim(),

  '2023-037': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Angka kejadian lebih tinggi pada perempuan daripada laki-laki.</strong></p>
  <p>Osteoarthritis lutut terjadi ketika tulang rawan yang melapisi permukaan sendi lutut menipis, lalu muncul peradangan dan perubahan bentuk sendi.</p>
  <p>Pada usia lanjut, penyakit ini lebih banyak terjadi pada perempuan. Karena itu, pilihan yang paling tepat adalah perempuan memiliki angka kejadian lebih tinggi daripada laki-laki.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena pada orang Jepang, bentuk kaki O atau varus lebih sering terlihat. Keluhan nyeri dan perubahan bentuk sering muncul di sisi dalam lutut, bukan karena deformitas valgus.</p>
  <p>Pilihan 3 salah karena mendinginkan bagian yang nyeri secara aktif dapat memperburuk aliran darah dan membuat nyeri terasa lebih kuat. Pada nyeri kronis, menghangatkan area sering lebih membantu.</p>
  <p>Pilihan 4 salah karena duduk seiza membuat lutut menekuk sangat dalam dan memberi beban besar pada sendi. Untuk osteoarthritis lutut, kehidupan dengan kursi lebih dianjurkan.</p>
  <p>Pilihan 5 salah karena obesitas meningkatkan beban pada lutut. Naik turun tangga memberi beban besar pada lutut, sehingga tidak dianjurkan secara aktif.</p>
  <p>Perawatan sehari-hari perlu mengurangi beban lutut, menjaga berat badan, dan memilih aktivitas yang aman.</p>
</section>`.trim(),

  '2023-038': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Berat badan dapat menurun.</strong></p>
  <p>Dehidrasi adalah kondisi ketika cairan tubuh kurang.</p>
  <p>Gejalanya dapat berupa mulut kering, tubuh lemas, pusing saat berdiri, kulit, bibir, dan lidah kering, elastisitas kulit menurun, demam ringan, nafsu makan turun, kelemahan, gangguan kesadaran, tekanan darah turun, dan denyut nadi cepat.</p>
  <p>Karena cairan tubuh berkurang, berat badan juga dapat turun. Tingkat keparahan dehidrasi dapat dilihat dari persentase penurunan berat badan.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena lansia lebih sulit merasakan haus dibanding orang muda. Sensitivitas pusat rasa haus menurun karena penuaan.</p>
  <p>Pilihan 2 salah karena jumlah cairan tubuh lansia lebih sedikit daripada orang muda. Otot dan jaringan bawah kulit yang menyimpan air juga berkurang.</p>
  <p>Pilihan 3 salah karena dehidrasi dapat menyebabkan tekanan darah turun, terutama saat berdiri.</p>
  <p>Pilihan 4 salah karena diare dan muntah dapat meningkatkan kehilangan cairan dan menjadi penyebab dehidrasi, terutama pada lansia.</p>
  <p>Patokan penjelasan asli: penurunan berat badan 1 sampai 2 persen menunjukkan dehidrasi ringan, 3 sampai 9 persen sedang, dan 10 persen atau lebih berat serta bisa berbahaya.</p>
</section>`.trim(),

  '2023-039': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Edukasi, penyebaran pemahaman, dan dukungan agar orang dengan demensia bisa menyampaikan suaranya sendiri.</strong></p>
  <p>Rencana besar kebijakan demensia tahun 2019 dibuat dengan tujuan menunda timbulnya demensia dan mewujudkan masyarakat tempat orang dengan demensia tetap bisa hidup sehari-hari dengan harapan.</p>
  <p>Kebijakan ini menekankan sudut pandang orang dengan demensia dan keluarganya, serta menjalankan dua arah besar: coexistence atau hidup bersama, dan prevention atau pencegahan.</p>
  <p>Lima pilar kebijakan tersebut adalah: edukasi dan dukungan penyampaian suara oleh orangnya sendiri, pencegahan, layanan medis dan care serta dukungan caregiver, dementia barrier-free dan dukungan demensia usia muda serta partisipasi sosial, lalu penelitian, pengembangan industri, dan kerja sama internasional.</p>
  <p>Karena itu, pilihan 2 termasuk salah satu dari lima pilar.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena pengembangan sistem untuk aktivitas citizen guardian termasuk program promosi citizen guardian, bukan salah satu dari lima pilar ini.</p>
  <p>Pilihan 3 salah karena pembagian handbook demensia usia muda berkaitan dengan guideline atau program dukungan, tetapi bukan nama pilar itu sendiri.</p>
  <p>Pilihan 4 salah karena tim dukungan intensif tahap awal demensia dibentuk berdasarkan program dukungan demensia komprehensif oleh pemerintah kota.</p>
  <p>Pilihan 5 salah karena penyebaran dementia cafe ke semua kota sudah didorong dalam New Orange Plan tahun 2015.</p>
  <p>Jadi, yang perlu diingat sebagai pilar adalah <strong>普及啓発・本人発信支援</strong>, yaitu edukasi masyarakat dan dukungan agar orang dengan demensia dapat menyampaikan pengalaman dan pendapatnya.</p>
</section>`.trim(),

  '2023-040': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. "Kita sekarang berada di mana?"</strong></p>
  <p>Orientation atau 見当識 adalah kemampuan memahami situasi diri sendiri, seperti tanggal, waktu, musim, tempat, dan orang yang sedang bersama kita.</p>
  <p>Jika terjadi gangguan orientasi, seseorang bisa tidak tahu hari ini tanggal berapa, sekarang jam berapa, sedang berada di mana, atau sedang berbicara dengan siapa.</p>
  <p>Pertanyaan "Kita sekarang berada di mana?" memeriksa apakah orang mengenali tempat. Karena itu, pertanyaan ini paling tepat untuk menilai gangguan orientasi.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena mengurangi 7 dari 100 secara berurutan digunakan untuk memeriksa kemampuan berhitung atau perhatian, bukan orientasi.</p>
  <p>Pilihan 3 salah karena meminta mengulang kata yang tadi diingat memeriksa delayed recall atau ingatan tunda.</p>
  <p>Pilihan 4 salah karena menyalin gambar memeriksa kemampuan visuospasial atau pengenalan ruang.</p>
  <p>Pilihan 5 salah karena mengikuti instruksi beberapa langkah memeriksa kemampuan memahami dan melakukan perintah. Jika tidak bisa, hal itu dapat berkaitan dengan apraxia atau gangguan menjalankan tindakan.</p>
  <p>Kata kunci orientasi adalah <strong>waktu, tempat, orang, dan situasi diri</strong>.</p>
</section>`.trim(),
};

const correctChoiceFixes = {
  '2023-032': '5',
};

const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
let updated = 0;
let fixedAnswers = 0;

for (const question of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }

  if (Object.prototype.hasOwnProperty.call(correctChoiceFixes, question.id)) {
    question.correctChoiceId = correctChoiceFixes[question.id];
    fixedAnswers += 1;
  }
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations.`);
console.log(`Fixed ${fixedAnswers} answer keys.`);
