import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2016-041', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memberikan dukungan berdasarkan hubungan saling percaya.</strong></p>
  <p>生活支援 tidak dapat berjalan baik jika tidak ada hubungan percaya antara pengguna dan pendukung.</p>
  <p>Dengan hubungan percaya, pengguna lebih mudah menyampaikan keinginan, kebiasaan, dan kesulitannya.</p>
  <p>Pilihan 1 salah karena yang diprioritaskan adalah nilai dan keinginan pengguna, bukan nilai pendukung.</p>
  <p>Pilihan 2 salah karena生活支援 harus melihat kehidupan secara keseluruhan, bukan hanya gerakan atau ADL.</p>
  <p>Pilihan 3 salah karena hanya menekankan istirahat dapat menurunkan fungsi tubuh dan kognitif.</p>
  <p>Pilihan 4 salah karena dukungan harus berpusat pada pengguna, bukan aturan pihak pendukung.</p>
</section>`],
  ['2016-042', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Membantu agar pengguna secepat mungkin memiliki staf yang akrab.</strong></p>
  <p>Masuk fasilitas baru dapat memberi beban fisik dan mental bagi lansia karena lingkungan, orang, dan rutinitas berubah.</p>
  <p>Jika ada staf yang cepat menjadi familiar dan dapat dipercaya, rasa aman pengguna akan meningkat.</p>
  <p>Pilihan 1 salah karena kunjungan keluarga sebaiknya tetap didukung agar pengguna merasa terhubung dengan kehidupan sebelumnya.</p>
  <p>Pilihan 2 salah karena perabot yang sudah familiar lebih menenangkan daripada perabot baru.</p>
  <p>Pilihan 3 kurang tepat karena ruang makan yang luas dapat membuat pengguna merasa diawasi dan cemas.</p>
  <p>Pilihan 4 salah karena pengguna tidak harus langsung mengikuti jam hidup fasilitas; sebisa mungkin ritme pribadinya dihormati.</p>
</section>`],
  ['2016-043', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mengisap dengan vacuum cleaner.</strong></p>
  <p>Alergen tungau seperti bangkai dan kotoran tungau dapat tertinggal di dalam futon.</p>
  <p>Menggunakan vacuum cleaner efektif untuk mengangkat alergen tersebut.</p>
  <p>Pilihan 1 kurang tepat karena menjemur di tempat teduh saja tidak cukup; biasanya lebih baik dijemur di bawah matahari lalu divakum.</p>
  <p>Pilihan 3 salah karena memukul futon kuat-kuat dapat menyebarkan alergen ke udara.</p>
  <p>Pilihan 4 salah karena memberi kelembapan dapat mendukung lingkungan yang disukai tungau.</p>
  <p>Pilihan 5 tidak cukup karena mengganti cover saja tidak menghilangkan alergen yang ada di dalam futon.</p>
</section>`],
  ['2016-044', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memotong kuku sedikit demi sedikit.</strong></p>
  <p>Kuku lansia sering rapuh dan mudah pecah.</p>
  <p>Jika dipotong sekaligus banyak, kulit bisa ikut terluka atau kuku bisa retak.</p>
  <p>Karena itu kuku dipotong sedikit demi sedikit, lebih baik setelah mandi atau setelah dihangatkan dengan handuk hangat agar kuku lebih lunak.</p>
  <p>Pilihan 1 salah karena menata rambut penting untuk suasana hati dan hubungan sosial; hair styling product boleh digunakan sesuai keinginan pengguna.</p>
  <p>Pilihan 2 salah karena kotoran mata dibersihkan dari sudut dalam mata ke arah sudut luar.</p>
  <p>Pilihan 4 salah karena jika earwax keras, sebaiknya ditangani dokter THT, bukan dicabut dengan pinset oleh petugas.</p>
  <p>Pilihan 5 salah karena gigi palsu dapat berubah bentuk atau retak jika dibiarkan kering.</p>
</section>`],
  ['2016-045', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menyarankan mengganti pakaian siang dan malam untuk menjaga ritme hidup.</strong></p>
  <p>Membedakan pakaian siang dan malam membantu memberi ritme pada kehidupan sehari-hari.</p>
  <p>Hal ini juga membantu menjaga kebersihan.</p>
  <p>Pilihan 1 salah karena pakaian dipilih bukan berdasarkan mudah bagi pendukung, tetapi berdasarkan mudah dan nyaman bagi pengguna.</p>
  <p>Pilihan 2 salah karena prinsip pada hemiplegia adalah <strong>脱健着患</strong>: saat melepas pakaian mulai dari sisi sehat, saat memakai mulai dari sisi lumpuh.</p>
  <p>Pilihan 4 salah karena pilihan pakaian harus menghormati keinginan pengguna, bukan ditentukan sepihak oleh pendukung.</p>
  <p>Pilihan 5 salah karena pakaian harus sesuai musim. Pada musim dingin, kehangatan tetap penting.</p>
</section>`],
  ['2016-046', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Jika sementara meninggalkan pengguna, arahkan ke posisi yang dapat menyentuh pilar atau dinding.</strong></p>
  <p>Orang dengan gangguan penglihatan akan merasa cemas jika ditinggalkan di ruang terbuka tanpa petunjuk fisik.</p>
  <p>Jika pendukung harus meninggalkan sebentar, beri tahu terlebih dahulu lalu arahkan pengguna ke tempat yang dapat menyentuh dinding atau pilar.</p>
  <p>Pilihan 1 salah karena saat naik mobil atau taksi, pengguna dengan gangguan penglihatan masuk lebih dulu, sedangkan pendukung membantu pintu dan panduan. Saat turun, pendukung turun lebih dulu.</p>
  <p>Pilihan 2 salah karena menunggu di atas tactile paving menghalangi pengguna lain yang membutuhkannya untuk berjalan.</p>
  <p>Pilihan 3 salah karena di lorong sempit, pendukung berjalan di depan setelah memberi tahu.</p>
  <p>Pilihan 4 salah karena hood pada raincoat dapat membuat suara sekitar lebih sulit didengar, padahal saat hujan suara lingkungan sudah sulit ditangkap.</p>
</section>`],
  ['2016-047', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Meminta menarik satu kaki ke belakang terlebih dahulu lalu mulai berjalan.</strong></p>
  <p>Parkinson dapat menyebabkan gangguan berjalan seperti freezing gait, langkah kecil-kecil, dan festinating gait.</p>
  <p>Pada freezing gait, orang sulit memulai langkah.</p>
  <p>Gerakan yang dibuat sadar, seperti menarik satu kaki ke belakang lebih dulu atau diberi aba-aba “se-no”, dapat membantu memulai langkah.</p>
  <p>Pilihan 1 dan 2 salah karena orang dengan Parkinson sulit berbelok. Di tikungan, lebih baik berbelok dengan gerakan lebih lebar.</p>
  <p>Pilihan 4 salah karena harus mengikuti tempo pengguna. Memberi ritme seperti “1, 2, 1, 2” dapat membantu.</p>
  <p>Pilihan 5 salah karena beberapa orang Parkinson lebih mudah menggunakan tangga daripada ramp, karena tangga membuat mereka sadar mengangkat kaki.</p>
</section>`],
  ['2016-048', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Jelly.</strong></p>
  <p>Untuk orang dengan fungsi menelan menurun, makanan yang mudah menyebabkan aspirasi perlu dihindari.</p>
  <p>Makanan yang berisiko adalah makanan terlalu cair, kering dan rapuh seperti roti kering, sulit dikunyah seperti konnyaku, atau mudah menempel di mulut seperti nori.</p>
  <p>Makanan yang relatif mudah ditelan adalah makanan licin, lembut, atau memiliki kekentalan yang sesuai, seperti yogurt dan jelly.</p>
  <p>Dari pilihan yang ada, jelly paling sesuai sebagai snack.</p>
</section>`],
  ['2016-049', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Natto.</strong></p>
  <p>Vitamin K penting dalam pencegahan osteoporosis karena membantu proses penggunaan kalsium untuk tulang.</p>
  <p>Natto mengandung banyak vitamin K.</p>
  <p>Susu mengandung kalsium, protein, lemak, karbohidrat, mineral, dan vitamin secara seimbang, tetapi bukan pilihan tertinggi untuk vitamin K di sini.</p>
  <p>Telur sering disebut makanan bergizi lengkap, tetapi bukan sumber utama vitamin K dalam pilihan ini.</p>
  <p>Daging babi kaya vitamin B1, yang sering dikaitkan dengan pemulihan kelelahan.</p>
  <p>Ikan herring banyak mengandung vitamin B6 dan D.</p>
  <p>Karena yang ditanya adalah makanan kaya vitamin K, jawabannya adalah natto.</p>
</section>`],
  ['2016-050', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Oral rehydration solution atau経口補水液.</strong></p>
  <p>Kata kunci pada kasus ini adalah hari musim panas, bibir kering, asupan cairan sejak kemarin hanya sekitar 450 ml, buang air kecil sedikit, dan warna urine lebih pekat.</p>
  <p>Gejala tersebut menunjukkan kemungkinan dehidrasi.</p>
  <p>Pada kondisi dehidrasi, minuman yang paling sesuai adalah経口補水液 karena mengandung air dan elektrolit dengan komposisi yang membantu rehidrasi.</p>
  <p>Susu hangat, teh dingin, banana juice, dan vegetable juice bisa menjadi cairan, tetapi tidak paling tepat untuk mengatasi dugaan dehidrasi.</p>
  <p>Lansia cenderung kurang merasa haus dan kadang mengurangi minum karena malas ke toilet, sehingga risiko dehidrasi dan heatstroke meningkat.</p>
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
console.log(`Updated ${updated} explanations for 2016 batch 041-050.`);
