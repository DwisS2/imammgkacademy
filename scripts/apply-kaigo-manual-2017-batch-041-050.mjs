import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2017-041', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. "Ibu berkeringat ya. Bagaimana kalau jaketnya dilepas?"</strong></p>
  <p>Lさん memakai jaket tebal saat musim panas dan berkeringat. Petugas perlu membantu menyesuaikan pakaian agar kondisi tubuh tidak memburuk, tetapi tetap memakai kata-kata yang tidak menyakiti perasaan.</p>
  <p><strong>Pilihan 1 salah:</strong> Terburu-buru menyuruh ganti karena mobil menunggu dapat membuat Lさん tertekan.</p>
  <p><strong>Pilihan 2 salah:</strong> Menunjukkan cermin lalu menunjuk kesalahan dapat mempermalukan pengguna.</p>
  <p><strong>Pilihan 3 salah:</strong> Mengatakan "sekarang musim panas" bisa terasa seperti menyalahkan kesalahan pengguna.</p>
  <p><strong>Pilihan 4 salah:</strong> Menghormati pilihan penting, tetapi jika pakaian berisiko membuat kondisi tubuh memburuk, penyesuaian tetap perlu dibantu.</p>
  <p><strong>Intinya:</strong> Pada demensia, bantu dengan kalimat yang menjaga martabat dan fokus pada kondisi tubuh, bukan kesalahan.</p>
</section>`],
  ['2017-042', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menunjukkan gerakan memakai pakaian di sebelah pengguna.</strong></p>
  <p>Executive function disorder membuat seseorang sulit menjalankan rangkaian aktivitas bertujuan. Karena itu, bantuan yang efektif adalah menunjukkan langkah satu per satu secara konkret.</p>
  <p><strong>Pilihan 1 salah:</strong> Memilihkan pakaian saja tidak menyelesaikan kesulitan melakukan urutan berpakaian.</p>
  <p><strong>Pilihan 2 salah:</strong> Fungsi pakaian penting, tetapi selera pengguna juga harus dihormati.</p>
  <p><strong>Pilihan 3 salah:</strong> Memberikan semua pakaian sekaligus dapat membuat pengguna bingung.</p>
  <p><strong>Pilihan 5 salah:</strong> Menulis urutan di kertas belum tentu bisa dijalankan oleh orang dengan executive function disorder.</p>
  <p><strong>Intinya:</strong> Untuk executive function disorder, pecah aktivitas menjadi langkah kecil dan beri contoh nyata.</p>
</section>`],
  ['2017-043', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menyarankan memasang loop pada kaus kaki.</strong></p>
  <p>Pada cedera servikal dengan fungsi tersisa sampai C6, gerakan bahu, siku, dan ekstensi pergelangan tangan masih mungkin. Dengan tenodesis action, jari dapat membantu menggenggam saat pergelangan tangan diekstensi.</p>
  <p>Loop pada kaus kaki memungkinkan jari dikaitkan untuk menarik atau melepas kaus kaki, sehingga mendukung kemandirian berpakaian.</p>
  <p><strong>Pilihan 1 salah:</strong> Pakaian pullover juga bisa dipakai/dilepas dengan cara yang sesuai, tidak harus selalu depan terbuka.</p>
  <p><strong>Pilihan 2 salah:</strong> Menarik celana lebih mudah dilakukan dalam posisi berbaring daripada duduk.</p>
  <p><strong>Pilihan 3 salah:</strong> Kancing sulit digunakan. Lebih baik memakai resleting yang diberi ring.</p>
  <p><strong>Pilihan 5 salah:</strong> Melepas dan memakai atasan lebih baik diajarkan dengan posisi duduk seperti bed dinaikkan, bukan telentang datar.</p>
  <p><strong>Intinya:</strong> Pada C6, modifikasi kecil seperti loop atau ring dapat membuat aktivitas berpakaian lebih mandiri.</p>
</section>`],
  ['2017-044', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Sliding board.</strong></p>
  <p>Mさん tidak bisa mempertahankan berdiri, tetapi bisa memakai kursi roda dan membutuhkan sebagian bantuan saat transfer. Sliding board memungkinkan transfer sambil duduk dengan cara menggeser tubuh dari tempat tidur ke kursi roda.</p>
  <p><strong>Pilihan 2 salah:</strong> Sliding sheet biasanya digunakan untuk menggeser orang yang sedang berbaring di tempat tidur.</p>
  <p><strong>Pilihan 3 salah:</strong> Turntable diletakkan di bawah kaki untuk membantu berputar saat transfer, tetapi syaratnya pengguna bisa berdiri.</p>
  <p><strong>Pilihan 4 salah:</strong> Mさん dapat mengoperasikan kursi roda sendiri, sehingga kursi roda介助型 tidak paling tepat.</p>
  <p><strong>Pilihan 5 salah:</strong> Kondisi Mさん belum sampai membutuhkan lift transfer.</p>
  <p><strong>Intinya:</strong> Jika pengguna bisa duduk dan memakai lengan, sliding board membantu transfer aman tanpa berdiri penuh.</p>
</section>`],
  ['2017-045', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menggeser bantal ke sisi kiri.</strong></p>
  <p>Jika pengguna dengan hemiplegia kanan diubah dari telentang ke miring kiri, kepala akan berada di sisi kiri. Karena itu, bantal perlu disiapkan lebih dulu di sisi kiri agar posisi kepala nyaman dan aman.</p>
  <p><strong>Pilihan 1 salah:</strong> Tidak perlu memindahkan tubuh secara horizontal ke kiri terlebih dahulu.</p>
  <p><strong>Pilihan 2 salah:</strong> Lengan sebaiknya diletakkan di atas tubuh agar tidak terjepit atau tertarik saat berguling.</p>
  <p><strong>Pilihan 3 salah:</strong> Kedua kaki sebaiknya ditekuk di lutut agar perubahan posisi lebih mudah.</p>
  <p><strong>Pilihan 5 salah:</strong> Lebih mudah memutar tubuh dari lutut terlebih dahulu, bukan menjatuhkan bahu dan lutut bersamaan.</p>
  <p><strong>Intinya:</strong> Saat reposisi, lindungi lengan/kaki sisi lumpuh dan siapkan bantal sesuai arah kepala berpindah.</p>
</section>`],
  ['2017-046', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Greater trochanter atau大転子部.</strong></p>
  <p>Lofstrand crutch adalah tongkat dengan cuff atau lingkar penyangga lengan bawah. Sama seperti pengaturan tinggi pegangan tongkat lain, tinggi grip ditentukan berdasarkan posisi大転子部.</p>
  <p><strong>Pilihan 1 salah:</strong> Pusar bukan patokan tinggi pegangan.</p>
  <p><strong>Pilihan 2 salah:</strong> Ketiak bukan patokan untuk grip Lofstrand crutch.</p>
  <p><strong>Pilihan 4 salah:</strong> Sendi siku diperhatikan untuk sudut siku, tetapi patokan tinggi pegangan adalah大転子部.</p>
  <p><strong>Pilihan 5 salah:</strong> Tulang ilium bukan patokan utama pegangan.</p>
  <p><strong>Intinya:</strong> Tinggi pegangan crutch/tongkat umumnya disesuaikan dengan greater trochanter.</p>
</section>`],
  ['2017-047', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Saat naik tangga, berdiri di kiri belakang pengguna.</strong></p>
  <p>Pengguna mengalami hemiplegia kiri. Saat naik tangga,介護者 berdiri di belakang sisi sakit agar bisa menopang jika keseimbangan terganggu.</p>
  <p><strong>Pilihan 1 salah:</strong> Saat naik tangga, kaki sehat maju lebih dulu.</p>
  <p><strong>Pilihan 3 salah:</strong> Yang perlu diperhatikan atau ditopang adalah sisi sakit, bukan lengan sisi sehat.</p>
  <p><strong>Pilihan 4 salah:</strong> Saat turun tangga, kaki sisi sakit turun lebih dulu.</p>
  <p><strong>Pilihan 5 salah:</strong> Saat turun juga bantu dari sisi kiri dan perhatikan risiko lutut tertekuk.</p>
  <p><strong>Intinya:</strong> Naik: kaki sehat dulu. Turun: kaki sakit dulu. Petugas berada di sisi sakit untuk menjaga keselamatan.</p>
</section>`],
  ['2017-048', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memasukkan rekreasi individual.</strong></p>
  <p>Disuse syndrome terjadi karena kurang gerak dan kurang aktivitas. Rekreasi individual yang sesuai minat dan kemampuan dapat meningkatkan waktu aktivitas, sehingga membantu pencegahan.</p>
  <p><strong>Pilihan 1 salah:</strong> Terus berbaring dan menjaga istirahat justru menjadi penyebab disuse syndrome.</p>
  <p><strong>Pilihan 2 salah:</strong> Perubahan posisi biasanya dilakukan sebelum melewati 2 jam, bukan 4 jam.</p>
  <p><strong>Pilihan 3 salah:</strong> Semua ADL tidak boleh langsung全介助. Gunakan kemampuan sisa pengguna semaksimal mungkin.</p>
  <p><strong>Pilihan 5 salah:</strong> Lingkungan untuk sendirian terus tidak tepat. Waktu bersama orang lain juga membantu aktivitas dan stimulasi.</p>
  <p><strong>Intinya:</strong> Pencegahan廃用症候群 adalah mempertahankan gerak, aktivitas, kemampuan sisa, dan keterlibatan sosial.</p>
</section>`],
  ['2017-049', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Untuk penurunan gerak peristaltik usus, aktif memasukkan makanan yang mengandung bakteri asam laktat.</strong></p>
  <p>Makanan yang mengandung乳酸菌 diharapkan membantu kondisi usus dan mendorong peristaltik, sehingga sesuai untuk perubahan fungsi pencernaan akibat penuaan.</p>
  <p><strong>Pilihan 1 salah:</strong> Jika pengecapan menurun, jangan menambah garam dan gula berlebihan. Gunakan dashi, rasa asam, atau bumbu agar tetap enak dengan rasa ringan.</p>
  <p><strong>Pilihan 2 salah:</strong> Jika pencernaan dan penyerapan menurun, makanan harus seimbang dan mudah dicerna, bukan hanya berpusat pada karbohidrat.</p>
  <p><strong>Pilihan 3 salah:</strong> Roti cenderung kering dan dapat menyebabkan tersedak atau tersangkut jika air liur menurun.</p>
  <p><strong>Pilihan 4 salah:</strong> Jika daya kunyah menurun, daging tetap dapat diberikan dengan bentuk cincang atau dimasak lunak agar gizi seimbang.</p>
  <p><strong>Intinya:</strong> Pada lansia, sesuaikan tekstur dan rasa tanpa mengorbankan keseimbangan gizi.</p>
</section>`],
  ['2017-050', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Untuk mencegah hiperkolesterolemia, konsumsi makanan tinggi serat.</strong></p>
  <p>Serat pangan membantu menekan penyerapan kolesterol dari saluran cerna. Karena itu, makanan tinggi serat bermanfaat untuk pencegahan kolesterol tinggi.</p>
  <p><strong>Pilihan 1 salah:</strong> Pencegahan diabetes berfokus pada pengendalian energi/kalori dan pola makan seimbang, bukan sekadar menambah protein.</p>
  <p><strong>Pilihan 2 salah:</strong> Kalium membantu mengeluarkan garam dan menurunkan tekanan darah. Jadi bukan memilih makanan rendah kalium untuk mencegah hipertensi.</p>
  <p><strong>Pilihan 4 salah:</strong> Vitamin K diperlukan untuk pembentukan tulang, sehingga tidak tepat memilih makanan rendah vitamin K untuk mencegah osteoporosis.</p>
  <p><strong>Pilihan 5 salah:</strong> Setelah bangun tidur tubuh cenderung kekurangan cairan. Cairan sebaiknya cukup, bukan dihindari.</p>
  <p><strong>Intinya:</strong> Pencegahan lifestyle disease membutuhkan pola makan seimbang sesuai risiko: serat untuk kolesterol, kalium untuk tekanan darah, dan cukup cairan.</p>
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
console.log(`Updated ${updated} explanations for 2017 batch 041-050.`);
