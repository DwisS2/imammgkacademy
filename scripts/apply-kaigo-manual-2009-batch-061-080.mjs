import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = {
  '2009-061': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Kadang tidak disertai nyeri.</strong></p>
  <p>Infark miokard akut biasanya terjadi mendadak dan merupakan kondisi gawat darurat.</p>
  <p><strong>Pilihan 4 benar.</strong> Pada lansia atau penderita diabetes, infark miokard dapat terjadi tanpa keluhan nyeri dada yang jelas. Ini disebut infark miokard tanpa nyeri.</p>
  <p>Pilihan 1 salah. Infark miokard akut umumnya muncul tiba-tiba, bukan perlahan.</p>
  <p>Pilihan 2 salah. Nyeri dada pada infark miokard biasanya berlangsung lama, sering lebih dari 30 menit, bukan hilang dalam 5 menit.</p>
  <p>Pilihan 3 salah. Bergantung lokasi infark, dapat muncul nyeri ulu hati, mual, atau rasa tidak nyaman di perut atas.</p>
  <p>Pilihan 5 salah. Keringat dingin, wajah pucat, sesak napas, dan rasa berat di dada sering menyertai infark.</p>
</section>`,
  '2009-062': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Vena pulmonalis.</strong></p>
  <p>Arteri dan vena dinamai berdasarkan arah aliran terhadap jantung, bukan berdasarkan kandungan oksigennya. Darah arteri berarti darah kaya oksigen.</p>
  <p><strong>Pilihan 3 benar.</strong> Vena pulmonalis membawa darah kaya oksigen dari paru-paru ke atrium kiri jantung, sehingga yang mengalir di dalamnya adalah darah arteri.</p>
  <p>Pilihan 1 dan 2 salah. Vena cava superior dan inferior membawa darah miskin oksigen dari tubuh ke jantung.</p>
  <p>Pilihan 4 dan 5 salah. Atrium kanan dan ventrikel kanan berisi darah vena yang akan dikirim ke paru-paru melalui arteri pulmonalis.</p>
  <p>Ingat pengecualian penting: vena pulmonalis berisi darah arteri, sedangkan arteri pulmonalis berisi darah vena.</p>
</section>`,
  '2009-063': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Degenerasi spinoserebelar → jalan sempoyongan.</strong></p>
  <p>Soal ini menanyakan pasangan penyakit saraf dan gejala khasnya.</p>
  <p><strong>Pilihan 4 benar.</strong> 脊髄小脳変性症 menyebabkan gangguan koordinasi gerak, sehingga muncul gaya berjalan goyah atau sempoyongan.</p>
  <p>Pilihan 1 salah. Sakit kepala hebat lebih khas pada perdarahan subaraknoid, bukan stroke iskemik/脳梗塞.</p>
  <p>Pilihan 2 salah. Alzheimer terutama menyebabkan penurunan memori dan disorientasi. Paralisis otot pernapasan lebih khas pada ALS.</p>
  <p>Pilihan 3 salah. Gerakan koreiform dapat muncul pada penyakit Huntington atau beberapa bentuk cerebral palsy, bukan khas perdarahan subaraknoid.</p>
  <p>Pilihan 5 salah. ALS menyebabkan kelemahan otot progresif dan dapat menyebabkan kelumpuhan otot pernapasan, bukan penurunan penglihatan sebagai gejala khas.</p>
</section>`,
  '2009-064': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Rasa lelah/lesu seluruh tubuh kuat.</strong></p>
  <p>Influenza adalah infeksi virus yang memiliki gejala sistemik kuat.</p>
  <p><strong>Pilihan 4 benar.</strong> Influenza sering menyebabkan demam tinggi, nyeri otot, sakit kepala, dan rasa lelah seluruh tubuh yang kuat.</p>
  <p>Pilihan 1 salah. Masa inkubasi influenza umumnya sekitar 1-3 hari, bukan 2-3 minggu.</p>
  <p>Pilihan 2 salah. Daya penularannya kuat, sehingga saat wabah dapat terjadi penutupan kelas atau pembatasan kunjungan rumah sakit.</p>
  <p>Pilihan 3 salah. Demam influenza sering tinggi, bukan ringan.</p>
  <p>Pilihan 5 salah. Influenza adalah infeksi virus, bukan infeksi bakteri.</p>
</section>`,
  '2009-065': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Rumah sakit memiliki fasilitas untuk merawat inap 20 pasien atau lebih.</strong></p>
  <p>Soal ini membedakan rumah sakit dan klinik dalam sistem medis Jepang.</p>
  <p><strong>Pilihan 1 benar.</strong> Rumah sakit adalah fasilitas medis yang memiliki tempat tidur rawat inap untuk 20 pasien atau lebih.</p>
  <p>Pilihan 2 salah. Tempat tidur umum biasanya untuk fase akut atau pasien dengan perkiraan masa rawat tertentu. Pasien yang membutuhkan療養 jangka panjang masuk ke tempat tidur療養.</p>
  <p>Pilihan 3 salah. Jumlah tempat tidur nasional di rumah sakit lebih banyak daripada klinik dengan tempat tidur.</p>
  <p>Pilihan 4 salah. Pengelola/administrator klinik harus dokter, tetapi pendiri atau pemilik bisa juga badan hukum.</p>
  <p>Pilihan 5 salah. Jumlah tempat tidur per 100.000 penduduk tidak paling banyak di Tokyo; beberapa prefektur seperti Kochi lebih tinggi.</p>
</section>`,
  '2009-066': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Pada prinsipnya diberikan sebagai manfaat berupa layanan, bukan uang tunai.</strong></p>
  <p>Dalam asuransi kesehatan publik Jepang, ketika sakit pengguna menerima layanan medis dan membayar sebagian biaya di loket. Sisanya ditanggung sistem asuransi.</p>
  <p><strong>Pilihan 1 benar.</strong> Ini disebut 現物給付, yaitu manfaat diberikan dalam bentuk layanan medis, bukan pengguna menerima uang tunai untuk membayar semua biaya sendiri.</p>
  <p>Pilihan 2 salah. Anak kecil tetap memiliki sebagian beban biaya, meskipun ada kebijakan pengurangan atau subsidi.</p>
  <p>Pilihan 3 salah. Dalam asuransi kesehatan, pembiayaan melibatkan premi dan juga dukungan dari kas negara dalam bentuk tertentu.</p>
  <p>Pilihan 4 salah. Rumah tangga penerima生活保護 tidak selalu masuk国民健康保険. Ada kasus kombinasi dengan asuransi kerja, dan ada kasus ditanggung melalui bantuan medis生活保護.</p>
  <p>Pilihan 5 salah. Persalinan normal bukan penyakit, sehingga bukan objek perawatan medis yang ditanggung asuransi kesehatan.</p>
</section>`,
  '2009-067': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Rawat inap sukarela adalah rawat inap berdasarkan persetujuan orang dengan gangguan mental itu sendiri.</strong></p>
  <p>Soal ini membahas Undang-Undang Kesehatan Mental dan Kesejahteraan Penyandang Gangguan Mental.</p>
  <p><strong>Pilihan 3 benar.</strong> 任意入院 adalah rawat inap yang dilakukan berdasarkan persetujuan本人. Karena ada persetujuan pengguna, ini berbeda dari rawat inap paksa.</p>
  <p>Pilihan 1 salah. Orang dengan disabilitas intelektual juga termasuk dalam definisi gangguan mental dalam konteks hukum ini.</p>
  <p>Pilihan 2 salah. Pusat kesehatan mental dan kesejahteraan wajib didirikan oleh都道府県, bukan市町村.</p>
  <p>Pilihan 4 salah. Jika gubernur prefektur menilai ada risiko melukai diri sendiri atau orang lain, itu berkaitan dengan措置入院, bukan医療保護入院.</p>
  <p>Pilihan 5 salah. Permohonan pemeriksaan terhadap orang yang diduga mengalami gangguan mental tidak hanya dapat dilakukan oleh polisi atau jaksa; pihak lain juga dapat mengajukan sesuai ketentuan.</p>
</section>`,
  '2009-068': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Pada panic disorder, orangnya dapat memprediksi sebelumnya kapan serangan panik terjadi.</strong></p>
  <p>Soal ini menanyakan pernyataan yang salah tentang gangguan panik.</p>
  <p><strong>Pilihan 2 salah, sehingga menjadi jawaban benar.</strong> Serangan panik biasanya muncul tiba-tiba tanpa tanda yang jelas. Setelah serangan berulang, seseorang mungkin tahu situasi yang mudah memicu, tetapi tidak berarti dapat memprediksi serangan secara pasti.</p>
  <p>Pilihan 1 benar. Serangan panik muncul dengan rasa takut atau tidak nyaman yang kuat meskipun tidak ada bahaya nyata.</p>
  <p>Pilihan 3 benar. Gangguan panik dapat membaik dengan obat, terapi kognitif perilaku, atau kombinasi keduanya.</p>
  <p>Pilihan 4 benar. Fobia spesifik dan fobia sosial juga dapat menunjukkan perilaku mirip serangan panik.</p>
  <p>Pilihan 5 benar. Serangan panik dapat muncul terkait gangguan kecemasan, gangguan mental lain, atau penyakit fisik.</p>
</section>`,
  '2009-069': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Penyakit Pick.</strong></p>
  <p>Soal ini menanyakan penyakit dengan gangguan kognitif yang paling sulit diperbaiki.</p>
  <p><strong>Pilihan 2 benar.</strong> Penyakit Pick, yang termasuk demensia frontotemporal, sulit diperbaiki karena penyebab dan terapi kuratifnya terbatas. Gejala khasnya dapat berupa perubahan kepribadian dan perilaku.</p>
  <p>Pilihan 1 salah sebagai jawaban karena hematoma subdural kronis dapat membaik dengan tindakan operasi.</p>
  <p>Pilihan 3 salah sebagai jawaban karena hidrosefalus tekanan normal dapat membaik bila ditemukan dini dan dilakukan operasi shunt.</p>
  <p>Pilihan 4 salah sebagai jawaban karena depresi dapat diobati dan kadang menyerupai demensia.</p>
  <p>Pilihan 5 salah sebagai jawaban karena hipotiroidisme dapat membaik dengan pemberian hormon tiroid.</p>
</section>`,
  '2009-070': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. B dan C.</strong></p>
  <p>Soal ini membahas kondisi mental pada berbagai tahap usia.</p>
  <p><strong>B benar.</strong> Pada masa awal lansia atau usia sekitar 40-60 tahun, depresi mudah muncul karena perubahan kesehatan, peran sosial, pekerjaan, dan relasi.</p>
  <p><strong>C benar.</strong> Pada usia lanjut, seseorang sering mengalami kehilangan keluarga, kesehatan, fungsi tubuh, peran, dan status sosial, sehingga mudah merasa kesepian.</p>
  <p>A salah. Anoreksia pada masa remaja lebih banyak terjadi pada perempuan, bukan laki-laki.</p>
  <p>D salah. Kondisi mental pada akhir hayat sering tidak stabil. Dapat muncul kecemasan, marah, sedih, penyangkalan, dan depresi. Karena itu dukungan psikologis sangat penting.</p>
  <p>Jadi, kombinasi yang benar adalah B dan C.</p>
</section>`,
  '2009-071': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Membersihkan kamar pengguna.</strong></p>
  <p>Soal ini membahas bantuan pekerjaan rumah dalam訪問介護. Istilah lama家事援助 sekarang lebih dikenal sebagai生活援助.</p>
  <p><strong>Pilihan 4 benar.</strong> Membersihkan kamar pengguna adalah bantuan kehidupan sehari-hari yang langsung diperlukan pengguna, sehingga dapat menjadi objek給付介護保険.</p>
  <p>Pilihan 1 salah. Menjemur futon keluarga bukan bantuan untuk pengguna.</p>
  <p>Pilihan 2 salah. Mengajak jalan anjing bukan layanan yang ditanggung介護保険.</p>
  <p>Pilihan 3 salah. Menyajikan teh untuk tamu bukan kebutuhan kehidupan pengguna yang ditanggung介護保険.</p>
  <p>Pilihan 5 salah. Mencabut rumput taman bukan bantuan kehidupan sehari-hari minimum pengguna dalam介護保険.</p>
</section>`,
  '2009-072': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Masalah pengguna yang menjadi tanggung jawab sebaiknya diselesaikan sendiri sebisa mungkin.</strong></p>
  <p>Soal ini menanyakan sikap yang tidak tepat sebagai pekerja介護.</p>
  <p><strong>Pilihan 3 tidak tepat.</strong> Masalah pengguna harus dibahas bersama melalui tim, konferensiケア, dan kerja sama banyak profesi. Menanggung sendiri dapat membuat keputusan sempit dan membebani pekerja.</p>
  <p>Pilihan 1 tepat. Belajar dan meningkatkan pengetahuan serta keterampilan adalah sikap profesional.</p>
  <p>Pilihan 2 tepat. Mengetahui kecenderungan perilaku diri sendiri membantu memperbaiki cara kerja dan mencegah respons yang bias.</p>
  <p>Pilihan 4 tepat. Menghormati kehendak pengguna, mengamati, dan mendukungnya adalah dasar介護.</p>
  <p>Pilihan 5 tepat. Rahasia pengguna yang diketahui dalam pekerjaan tidak boleh dibocorkan.</p>
</section>`,
  '2009-073': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Waktu berpindah ke介護 akhir hayat ditentukan oleh pekerja介護.</strong></p>
  <p>Soal ini menanyakan pernyataan yang tidak tepat tentang介護 pada akhir hayat.</p>
  <p><strong>Pilihan 3 tidak tepat.</strong> Keputusan bahwa seseorang memasuki fase akhir hayat tidak boleh ditentukan sendiri oleh pekerja介護. Perlu kerja sama dengan tenaga medis, profesi lain, pengguna, dan keluarga.</p>
  <p>Pilihan 1 tepat.介護 harus mengikuti keinginan pengguna dan keluarga sejauh mungkin.</p>
  <p>Pilihan 2 tepat. Cara menghadapi akhir hayat sebaiknya dibicarakan sebelumnya dengan pengguna dan keluarga.</p>
  <p>Pilihan 4 tepat. Keluarga perlu diberi kesempatan lebih banyak untuk bersama pengguna.</p>
  <p>Pilihan 5 tepat. Kerja sama erat dengan tenaga medis dan profesi lain sangat penting karena ada kebutuhan fisik, psikologis, medis, dan dukungan keluarga.</p>
</section>`,
  '2009-074': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. A benar, B benar, C benar, D salah.</strong></p>
  <p>Soal ini membahas bantuan eliminasi untuk lansia yang khawatir urine bocor.</p>
  <p><strong>A benar.</strong> Memahami pola eliminasi membantu menentukan waktu ajakan ke toilet dan metode bantuan yang tepat.</p>
  <p><strong>B benar.</strong> Memahami kemampuan berpindah membantu menata kamar, jalur menuju toilet, alat bantu, dan cara pendampingan.</p>
  <p><strong>C benar.</strong> Perasaan pengguna perlu didengar. Kekhawatiran urine bocor dapat membuat pengguna membatasi minum, tidak mau keluar, atau menjadi murung.</p>
  <p><strong>D salah.</strong> Membatasi cairan tanpa instruksi medis tidak tepat. Ini dapat menyebabkan dehidrasi, konstipasi, dan masalah kesehatan lain.</p>
  <p>Jadi, kombinasi yang benar adalah A benar, B benar, C benar, D salah.</p>
</section>`,
  '2009-075': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menggunakan bahan lantai yang tidak licin.</strong></p>
  <p>Dalam statistik kematian akibat kecelakaan tidak disengaja di rumah pada usia 65 tahun ke atas, urutan ketiga setelah tenggelam dan tersedak adalah jatuh/terjatuh.</p>
  <p><strong>Pilihan 2 benar.</strong> Untuk mencegah jatuh, lingkungan rumah perlu dibuat tidak licin, termasuk menggunakan bahan lantai yang tidak mudah menyebabkan terpeleset.</p>
  <p>Pilihan 1 lebih berkaitan dengan pencegahan kebakaran.</p>
  <p>Pilihan 3 lebih berkaitan dengan pencegahan heat shock saat mandi, bukan langsung untuk jatuh sebagai jawaban A.</p>
  <p>Pilihan 4 berkaitan dengan kelembapan udara dan kesehatan pernapasan.</p>
  <p>Pilihan 5 tidak langsung menjadi tindakan utama untuk mencegah jatuh.</p>
</section>`,
  '2009-076': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memanggil bantuan dan meminta kerja sama.</strong></p>
  <p>Tさん ditemukan jatuh di koridor dan tidak merespons ketika dipanggil. Dalam kondisi seperti ini, keselamatan dan bantuan cepat menjadi prioritas.</p>
  <p><strong>Pilihan 1 benar.</strong> Langkah pertama adalah memanggil bantuan. Penanganan orang tidak sadar membutuhkan beberapa tindakan seperti memeriksa napas, meminta AED, menghubungi layanan darurat, dan menjaga keselamatan.</p>
  <p>Pilihan 2 salah. Memindahkan Tさん ke ruang medis tanpa penilaian dapat memperburuk cedera.</p>
  <p>Pilihan 3 salah sebagai langkah pertama. Napas buatan dilakukan sesuai hasil penilaian napas dan protokol, setelah memanggil bantuan.</p>
  <p>Pilihan 4 salah sebagai langkah pertama. AED penting jika tersedia, tetapi pertama-tama perlu memanggil bantuan dan menilai kondisi.</p>
  <p>Pilihan 5 penting, tetapi dalam fasilitas, langkah awal bagi penemu sendirian adalah meminta bantuan agar pembagian tugas bisa dilakukan cepat.</p>
</section>`,
  '2009-077': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menyusun rencana介護.</strong></p>
  <p>Soal ini menanyakan hal yang tidak termasuk asesmen dalam proses介護.</p>
  <p><strong>Pilihan 5 tidak termasuk asesmen.</strong> Penyusunan rencana介護 dilakukan setelah asesmen selesai. Rencana dibuat berdasarkan masalah dan kebutuhan yang sudah dianalisis.</p>
  <p>Pilihan 1 termasuk asesmen karena informasi pengguna harus dikumpulkan terlebih dahulu.</p>
  <p>Pilihan 2 termasuk asesmen karena informasi perlu ditafsirkan maknanya.</p>
  <p>Pilihan 3 termasuk asesmen karena kebutuhan atauニーズ pengguna harus dipahami.</p>
  <p>Pilihan 4 termasuk asesmen karena masalah dalam kehidupan sehari-hari perlu diperjelas.</p>
  <p>Urutannya: kumpulkan informasi, analisis/asesmen, lalu susun rencana.</p>
</section>`,
  '2009-078': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. B dan D.</strong></p>
  <p>Dehidrasi bukan hanya kekurangan air, tetapi juga dapat melibatkan ketidakseimbangan elektrolit.</p>
  <p><strong>B benar.</strong> Mulut kering adalah tanda dehidrasi yang umum karena cairan tubuh berkurang.</p>
  <p><strong>D benar.</strong> Tampak melamun, lemas, dan tidak bertenaga dapat terjadi karena aliran darah dan cairan tubuh menurun, termasuk ke otak.</p>
  <p>A salah. Kaki bengkak lebih berkaitan dengan edema atau penumpukan cairan, bukan tanda khas dehidrasi.</p>
  <p>C salah. Masih ada keinginan buang air kecil dan bisa berkemih bukan tanda dehidrasi. Pada dehidrasi, urine biasanya berkurang dan lebih pekat.</p>
  <p>Gejala lain dehidrasi dapat berupa haus, pusing, tekanan darah turun, demam, mual, sakit kepala, dan kelemahan.</p>
</section>`,
  '2009-079': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menopang paha kanan pengguna saat membantu berdiri.</strong></p>
  <p>Pengguna memiliki hemiplegia kanan. Saat membantu berdiri,介護者 perlu berada dan memberi dukungan pada sisi麻痺 untuk menjaga keamanan.</p>
  <p><strong>Pilihan 5 benar.</strong> Menopang paha kanan membantu sisi yang lemah agar lutut tidak roboh dan pengguna dapat berdiri lebih stabil.</p>
  <p>Pilihan 1 salah. Duduk terlalu dalam membuat kaki berada terlalu maju dan sulit berdiri.</p>
  <p>Pilihan 2 salah. Agar mudah berdiri, kaki harus ditarik agak ke belakang, bukan diletakkan di depan lutut.</p>
  <p>Pilihan 3 salah. Karena麻痺 berada di kanan,介護者 sebaiknya berdiri di sisi kanan, yaitu sisi麻痺.</p>
  <p>Pilihan 4 salah. Kepala tidak boleh didorong menengadah ke belakang. Pengguna perlu sedikit membungkuk ke depan agar pusat gravitasi berpindah dan berdiri lebih mudah.</p>
</section>`,
  '2009-080': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Portable toilet dipilih yang kecil dan ringan.</strong></p>
  <p>Soal ini menanyakan pernyataan yang tidak tepat tentang bantuan eliminasi.</p>
  <p><strong>Pilihan 5 tidak tepat.</strong> Portable toilet justru harus cukup stabil. Jika terlalu kecil dan ringan, toilet mudah bergeser atau terguling saat pengguna duduk/berdiri.</p>
  <p>Pilihan 1 tepat. Saat mengganti popok, sarung tangan sekali pakai digunakan untuk mencegah infeksi.</p>
  <p>Pilihan 2 tepat. Menjaga posisi tubuh saat pengguna melakukan kateterisasi mandiri bukan tindakan medis invasif, tetapi dukungan posisi.</p>
  <p>Pilihan 3 tepat. Saat memakai bedpan untuk BAB, menaikkan bagian kepala tempat tidur sesuai kondisi membantu penggunaan otot perut dan memudahkan buang air besar.</p>
  <p>Pilihan 4 tepat. Menjaga kebersihan kulit dan mukosa sekitar kateter menetap membantu mencegah infeksi.</p>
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
