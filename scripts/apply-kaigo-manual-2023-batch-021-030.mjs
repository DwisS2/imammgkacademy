import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const explanations = {
  '2023-021': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Otot paha depan atau quadriceps femoris.</strong></p>
  <p>Soal ini menanyakan otot antigravitasi, yaitu otot yang membantu tubuh mempertahankan posisi berdiri.</p>
  <p>Untuk berdiri, tubuh harus menahan gaya gravitasi. Karena itu, otot-otot di tungkai bawah dan paha sangat penting, terutama otot yang membantu meluruskan lutut dan menopang tubuh.</p>
  <p>Otot paha depan berada di bagian depan paha. Fungsinya meluruskan sendi lutut. Saat berdiri, otot ini membantu kaki tetap kuat dan stabil, sehingga termasuk otot penting untuk mempertahankan posisi berdiri.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena biceps brachii berada di lengan atas. Otot ini terutama membengkokkan siku dan memutar lengan bawah, bukan otot utama untuk berdiri.</p>
  <p>Pilihan 2 salah karena pectoralis major berada di dada. Otot ini menggerakkan bahu dan lengan, bukan menopang posisi berdiri.</p>
  <p>Pilihan 4 salah karena trapezius berada di leher, bahu, dan punggung atas. Fungsinya banyak berkaitan dengan gerakan leher dan tulang belikat.</p>
  <p>Pilihan 5 salah karena deltoid berada di bahu. Otot ini mengangkat dan menggerakkan lengan atas.</p>
  <p>Intinya, untuk soal tentang posisi berdiri, fokuslah pada otot yang menopang tubuh bagian bawah. Karena itu, jawaban paling tepat adalah <strong>otot paha depan</strong>.</p>
</section>`.trim(),

  '2023-022': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Keadaan depresi.</strong></p>
  <p>Disuse syndrome adalah kondisi ketika fungsi fisik dan mental menurun karena terlalu lama beristirahat, terlalu banyak diam, atau aktivitas harian sangat berkurang.</p>
  <p>Jika seseorang jarang bergerak dan jarang berinteraksi dengan orang lain, tubuh melemah dan kondisi mental juga bisa ikut menurun.</p>
  <p>Karena hubungan sosial berkurang, orang bisa merasa sedih, kehilangan semangat, tidak tertarik melakukan aktivitas, dan masuk ke keadaan depresi. Ini termasuk salah satu akibat disuse syndrome.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena hipertensi biasanya berkaitan dengan garam berlebihan, obesitas, kurang olahraga, stres, alkohol, atau merokok. Pada disuse syndrome, yang sering muncul justru hipotensi ortostatik, yaitu tekanan darah turun saat berdiri.</p>
  <p>Pilihan 3 salah karena arthritis bukan gejala khas disuse syndrome. Yang bisa terjadi karena tidak bergerak adalah kontraktur sendi, yaitu sendi menjadi kaku dan sulit digerakkan.</p>
  <p>Pilihan 4 salah karena wandering atau berjalan mondar-mandir lebih sering dikaitkan dengan gejala perilaku dan psikologis pada demensia, bukan akibat langsung disuse syndrome.</p>
  <p>Pilihan 5 salah karena diare biasanya disebabkan infeksi, makanan, gangguan pencernaan, makan atau minum berlebihan, dan stres. Ini bukan gejala khas disuse syndrome.</p>
  <p>Contoh akibat disuse syndrome adalah <strong>depresi, hipotensi ortostatik, kontraktur sendi, atrofi otot, osteoporosis, luka tekan, trombosis vena, dan pneumonia aspirasi</strong>.</p>
</section>`.trim(),

  '2023-023': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Daerah sakrum.</strong></p>
  <p>Luka tekan atau decubitus mudah terjadi pada bagian tubuh yang tulangnya menonjol dan mendapat tekanan terus-menerus.</p>
  <p>Pada posisi telentang, area yang sering terkena adalah sakrum, belakang kepala, dan tumit. Sakrum adalah bagian tulang di bawah pinggang, dekat tulang ekor.</p>
  <p>Pada posisi miring, luka tekan sering muncul di sekitar tulang panggul, trokanter besar di paha bagian samping, dan mata kaki bagian luar.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena di bagian kepala, area yang lebih sering terkena saat telentang adalah belakang kepala, bukan sisi kepala.</p>
  <p>Pilihan 2 salah karena leher bukan lokasi yang umum menjadi tempat luka tekan.</p>
  <p>Pilihan 3 salah karena perut bukan area tulang menonjol yang biasanya mendapat tekanan terus-menerus saat berbaring.</p>
  <p>Pilihan 5 salah karena pada kaki, area yang lebih sering terkena adalah tumit saat telentang atau mata kaki luar saat miring, bukan jari kaki.</p>
  <p>Jadi, lokasi yang paling tepat sebagai tempat luka tekan sering terjadi adalah <strong>daerah sakrum</strong>.</p>
</section>`.trim(),

  '2023-024': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Penyakit periodontal atau penyakit gusi.</strong></p>
  <p>Bau mulut adalah bau pada napas yang membuat orang tersebut atau orang di sekitarnya merasa tidak nyaman.</p>
  <p>Sebagian besar bau mulut terjadi karena sisa makanan, air liur, dan kotoran dari mukosa mulut mengandung protein yang kemudian diuraikan dan difermentasi oleh bakteri. Proses ini menghasilkan gas berbau tidak sedap.</p>
  <p>Penyakit periodontal adalah penyakit pada jaringan sekitar gigi. Bakteri berkembang di antara gigi dan gusi, lalu menyebabkan peradangan. Bakteri dan zat hasil penguraian di mulut dapat menghasilkan bau tidak sedap, sehingga penyakit periodontal menjadi penyebab bau mulut.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena air liur justru membantu membersihkan mulut, menekan pertumbuhan bakteri, dan melindungi mukosa mulut. Yang menjadi penyebab bau mulut adalah berkurangnya air liur, bukan bertambahnya air liur.</p>
  <p>Pilihan 2 salah karena memakai gigi palsu saja tidak otomatis menyebabkan bau mulut. Bau muncul jika gigi palsu tidak dibersihkan dengan baik.</p>
  <p>Pilihan 4 salah karena gangguan sendi rahang tidak langsung menjadi penyebab bau mulut. Namun, masalah gigitan bisa meningkatkan risiko penyakit gusi.</p>
  <p>Pilihan 5 salah karena penjelasan asli menyebutkan tidak ada hubungan sebab-akibat langsung antara malnutrisi dan bau mulut dalam konteks soal ini.</p>
  <p>Selain penyakit gusi, stres dan perubahan hormon juga dapat memengaruhi bau mulut.</p>
</section>`.trim(),

  '2023-025': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mengatur posisi duduk.</strong></p>
  <p>Aspirasi atau salah telan terjadi ketika makanan atau minuman yang seharusnya masuk ke kerongkongan justru masuk ke saluran napas.</p>
  <p>Pada lansia, refleks menelan dapat menurun. Karena itu, makanan lebih mudah masuk ke saluran napas dan menyebabkan tersedak atau aspirasi.</p>
  <p>Dalam soal, Jさん makan sendiri dengan sumpit dan sendok, makanannya habis, tetapi akhir-akhir ini tubuhnya melorot dari kursi roda, lehernya menengadah ke belakang, dan ia sering tersedak.</p>
  <p>Posisi menelan yang lebih aman adalah duduk stabil dengan dagu sedikit ditarik. Jika leher terlalu menengadah, risiko aspirasi meningkat.</p>
  <p>Karena masalah yang jelas terlihat adalah posisi duduk yang rusak, tindakan pertama yang paling tepat adalah <strong>mengatur posisi duduk di kursi roda</strong>.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena Jさん masih bisa menghabiskan makanan. Mengubah frekuensi makan bukan masalah utama.</p>
  <p>Pilihan 3 salah karena mengganti alat makan berguna jika orang sulit mengambil makanan sendiri. Dalam kasus ini, masalahnya bukan alat makan.</p>
  <p>Pilihan 4 salah karena Jさん makan habis, sehingga jumlah makanan bukan penyebab utama aspirasi.</p>
  <p>Pilihan 5 salah karena mengganti tempat makan berguna jika orang sulit fokus, tetapi dalam kasus ini masalah utama adalah postur.</p>
  <p>Jadi, sebelum mengubah makanan atau tempat makan, perbaiki dulu <strong>postur duduk dan posisi leher</strong>.</p>
</section>`.trim(),

  '2023-026': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Bentuk atau tekstur cairan yang diminum.</strong></p>
  <p>Soal ini menanyakan hal yang paling harus diprioritaskan untuk mencegah dehidrasi pada lansia yang mudah aspirasi.</p>
  <p>Mudah aspirasi berarti fungsi menelan menurun. Pada kondisi ini, cairan yang terlalu encer lebih mudah turun cepat ke tenggorokan sebelum saluran napas tertutup sempurna.</p>
  <p>Saat menelan, epiglotis dan pita suara menutup untuk mencegah makanan atau minuman masuk ke saluran napas. Jika cairan terlalu encer, cairan bisa masuk lebih cepat dan menyebabkan aspirasi.</p>
  <p>Karena itu, untuk mencegah dehidrasi sekaligus mengurangi risiko aspirasi, yang paling penting adalah memastikan <strong>bentuk cairan yang diminum</strong>, misalnya apakah perlu diberi pengental.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena kondisi gigi palsu lebih berpengaruh pada mengunyah. Memang bisa terkait dengan makan, tetapi bukan prioritas utama untuk dehidrasi pada orang yang mudah aspirasi.</p>
  <p>Pilihan 2 salah karena rentang gerak sendi lengan tidak berpengaruh langsung pada fungsi menelan.</p>
  <p>Pilihan 3 salah karena waktu tidur perlu diperiksa jika kantuk siang hari mengganggu makan dan minum. Namun soal ini fokus pada risiko aspirasi.</p>
  <p>Pilihan 4 salah karena batuk malam bisa menjadi tanda aspirasi saliva atau penurunan fungsi menelan, tetapi untuk mencegah dehidrasi, yang paling langsung adalah melihat cairan yang diminum.</p>
  <p>Jika cairan encer menyebabkan aspirasi, penggunaan <strong>pengental atau toromi</strong> dapat membantu membuat cairan lebih aman ditelan.</p>
</section>`.trim(),

  '2023-027': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Kolon transversum atau usus besar melintang.</strong></p>
  <p>Soal ini menanyakan urutan jalannya isi usus dalam pembentukan feses.</p>
  <p>Urutan jalannya makanan setelah lambung adalah duodenum, jejunum, ileum, sekum, kolon asendens, kolon transversum, kolon desendens, kolon sigmoid, rektum, lalu anus.</p>
  <p>Karena yang ditanyakan adalah bagian setelah kolon asendens, jawabannya adalah <strong>kolon transversum</strong>.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena kolon sigmoid berada setelah kolon desendens dan sebelum rektum.</p>
  <p>Pilihan 2 salah karena ileum berada sebelum sekum dan sebelum kolon asendens.</p>
  <p>Pilihan 3 salah karena rektum berada setelah kolon sigmoid dan sebelum anus.</p>
  <p>Pilihan 4 salah karena kolon desendens berada setelah kolon transversum, bukan langsung setelah kolon asendens.</p>
  <p>Hafalkan urutan pentingnya: <strong>asendens -> transversum -> desendens -> sigmoid -> rektum</strong>.</p>
</section>`.trim(),

  '2023-028': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Efek obat bisa masih tersisa sampai pagi berikutnya.</strong></p>
  <p>Banyak lansia mengalami masalah tidur, seperti sulit mulai tidur, tidur tidak nyenyak, sering terbangun di tengah malam, atau bangun terlalu pagi.</p>
  <p>Karena itu, beberapa lansia menggunakan obat tidur. Care worker perlu memahami cara penggunaan dan efek sampingnya.</p>
  <p>Pada lansia, metabolisme tubuh menurun. Kemampuan tubuh untuk mengeluarkan obat juga berkurang. Akibatnya, efek obat tidur dapat bertahan sampai pagi berikutnya.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena obat tidur dapat menimbulkan ketergantungan. Jika dipakai lama, efeknya bisa berkurang, dan jika dihentikan tiba-tiba bisa muncul gejala putus obat.</p>
  <p>Pilihan 3 salah karena obat tidur sebaiknya diminum sesuai waktu tidur biasa, lalu orang masuk tempat tidur dalam waktu sekitar 30 menit setelah minum obat.</p>
  <p>Pilihan 4 salah karena minum obat tidur bersama alkohol sangat berbahaya. Alkohol dapat memperkuat efek obat, menyebabkan mabuk berat, gangguan ingatan, dan risiko lain. Obat sebaiknya diminum dengan air atau air hangat.</p>
  <p>Pilihan 5 salah karena obat tidur dapat menyebabkan sempoyongan, terutama pada lansia yang lebih sensitif terhadap obat. Ini dapat meningkatkan risiko jatuh.</p>
  <p>Obat tidur harus selalu digunakan sesuai instruksi dokter. Jangan menambah dosis, menggandakan obat, atau mengatur sendiri jumlah obat.</p>
</section>`.trim(),

  '2023-029': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Grief atau duka mendalam.</strong></p>
  <p>Soal ini menanyakan istilah untuk reaksi setelah kehilangan orang yang sangat penting.</p>
  <p>Grief berarti duka, kesedihan mendalam, atau reaksi kehilangan. Reaksi ini bisa muncul setelah seseorang kehilangan orang yang dicintai, orang penting, atau makhluk hidup yang dekat dengannya.</p>
  <p>Gejalanya dapat berupa rasa sepi, hampa, tidak berdaya, gangguan tidur, nafsu makan menurun, dan rasa lelah. Jadi istilah yang paling tepat adalah <strong>grief</strong>.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena demensia adalah kondisi penurunan fungsi otak karena berbagai penyebab sehingga mengganggu kehidupan sehari-hari.</p>
  <p>Pilihan 3 salah karena living will adalah pernyataan keinginan seseorang saat masih hidup, misalnya tentang perawatan atau tindakan memperpanjang hidup yang diinginkan atau tidak diinginkan.</p>
  <p>Pilihan 4 salah karena spiritual berkaitan dengan hal batin, makna hidup, kematian, dan penderitaan. Dalam care, ada istilah spiritual care, tetapi ini bukan istilah khusus untuk reaksi kehilangan.</p>
  <p>Pilihan 5 salah karena panic disorder adalah gangguan dengan serangan mendadak seperti pusing, berdebar, sulit bernapas, disertai rasa takut atau cemas yang kuat.</p>
  <p>Jadi, reaksi sedih secara mental dan fisik setelah kehilangan disebut <strong>grief</strong>.</p>
</section>`.trim(),

  '2023-030': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Napas berbunyi atau death rattle.</strong></p>
  <p>Care worker dapat terlibat dalam perawatan akhir hayat. Karena itu, perubahan tubuh menjelang kematian perlu dipahami agar bisa bekerja sama dengan keluarga dan tenaga medis.</p>
  <p>Menjelang kematian, sekret atau lendir dapat menumpuk di saluran napas. Saat orang bernapas, lendir itu bergetar dan menimbulkan bunyi napas. Kondisi ini disebut death rattle dan dapat muncul beberapa hari sampai beberapa jam sebelum kematian.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena menjelang atau setelah kematian yang dikenal sebagai salah satu tanda kematian adalah pupil melebar, bukan mengecil. Tanda kematian utama meliputi berhentinya napas, berhentinya denyut jantung, dan pupil melebar.</p>
  <p>Pilihan 2 salah karena kekakuan otot terjadi setelah kematian. Saat kematian mendekat, otot justru melemas, sehingga posisi tubuh sulit dipertahankan dan rahang bawah bisa turun.</p>
  <p>Pilihan 3 salah karena berkeringat bukan perubahan khas menjelang kematian. Saat sirkulasi menurun, kulit dapat menjadi pucat dan suhu tubuh turun.</p>
  <p>Pilihan 4 salah karena mata merah atau konjungtiva merah biasanya berkaitan dengan alergi atau infeksi, bukan perubahan khas menjelang kematian.</p>
  <p>Perubahan lain menjelang kematian dapat berupa sianosis pada bibir atau kuku, edema di punggung atau anggota gerak, napas rahang bawah, napas Cheyne-Stokes, aritmia, perubahan jumlah urine, serta inkontinensia urine atau feses.</p>
</section>`.trim(),
};

const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
let updated = 0;

for (const question of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations.`);
