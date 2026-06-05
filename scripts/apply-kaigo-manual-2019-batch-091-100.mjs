import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2019-091', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Angka komorbid epilepsi tinggi.</strong></p>
  <p>知的障害 muncul pada masa perkembangan dan sering disertai kondisi lain. Salah satu komorbid yang cukup sering adalah epilepsi.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong>知的障害 muncul pada masa perkembangan, kira-kira sebelum usia 18 tahun, bukan baru pada masa dewasa.</p>
  <p><strong>Pilihan 2 benar.</strong>知的障害 memiliki angka komorbid yang tinggi dengan epilepsi, cerebral palsy, dan gangguan perkembangan lainnya.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Secara umum jumlah laki-laki dengan知的障害 lebih banyak daripada perempuan, jadi tidak tepat jika dikatakan perempuan lebih tinggi.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Tidak benar bahwa mayoritas adalah berat atau sangat berat. Banyak orang berada pada tingkat ringan atau sedang.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Penyebab知的障害 beragam, seperti kondisi bawaan, gangguan otak, kromosom, atau faktor lain. Tidak bisa disimpulkan mayoritas karena genetik.</p>
  <p><strong>Intinya:</strong>知的障害 muncul sejak masa perkembangan dan sering disertai epilepsi atau gangguan perkembangan lain.</p>
</section>`],
  ['2019-092', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Dukungan dari job coach atau職場適応援助者.</strong></p>
  <p>Soal ini menanyakan layanan untuk orang dengan発達障害 yang menuju pekerjaan umum. Fokusnya adalah membantu orang beradaptasi di tempat kerja nyata.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong>行動援護 adalah dukungan untuk orang dengan kesulitan perilaku berat saat bergerak atau beraktivitas, bukan khusus menuju一般就労.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong>就労定着支援 diberikan setelah seseorang sudah bekerja, agar dapat bertahan di pekerjaan. Soal menanyakan menuju pekerjaan umum.</p>
  <p><strong>Pilihan 3 benar.</strong> Job coach membantu pekerja dengan disabilitas menyesuaikan diri di tempat kerja, memberi saran kepada perusahaan, dan mengatur lingkungan kerja sesuai karakteristik orang tersebut.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong>同行援護 adalah dukungan keluar rumah untuk orang dengan gangguan penglihatan.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong>就労継続支援B型 memberikan kesempatan kerja tanpa kontrak kerja bagi orang yang sulit bekerja di perusahaan umum. Ini bukan dukungan utama menuju一般就労 dalam soal ini.</p>
  <p><strong>Intinya:</strong> untuk adaptasi di tempat kerja umum, kata kuncinya adalah job coach.</p>
</section>`],
  ['2019-093', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Night blindness atau夜盲.</strong></p>
  <p>網膜色素変性症 adalah penyakit retina yang berkembang perlahan. Gejala awal yang khas adalah sulit melihat di tempat gelap.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Perdarahan vitreous lebih berkaitan dengan kondisi seperti diabetic retinopathy atau age-related macular degeneration.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Stomatitis adalah radang di mulut, tidak berhubungan dengan gejala awal penyakit retina ini.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Tekanan bola mata meningkat lebih khas pada glaucoma.</p>
  <p><strong>Pilihan 4 benar.</strong>夜盲 berarti sulit melihat di tempat gelap atau saat cahaya redup. Ini gejala awal khas retinitis pigmentosa.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Kekeruhan lensa adalah cataract atau白内障.</p>
  <p><strong>Intinya:</strong>網膜色素変性症 sering dimulai dari夜盲, lalu dapat berkembang menjadi penyempitan lapang pandang.</p>
</section>`],
  ['2019-094', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Fase shock.</strong></p>
  <p>Menurut teori tahap penerimaan disabilitas oleh Ueda Satoshi, proses psikologis dimulai ketika seseorang menerima kenyataan adanya penyakit atau disabilitas yang berat.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Fase penerimaan adalah tahap akhir, ketika orang mulai menerima kondisi dan menata kembali hidupnya.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Fase denial atau否定期 adalah tahap setelah shock, ketika orang belum bisa mengakui kondisi tersebut.</p>
  <p><strong>Pilihan 3 benar.</strong> Shock phase adalah tahap pertama, ketika seseorang belum mampu memahami kenyataan yang baru terjadi pada dirinya.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Fase confusion muncul setelah denial, dengan emosi seperti marah, sedih, dan tidak stabil.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Effort toward solution adalah tahap saat orang mulai mencoba beradaptasi dan mencari cara menghadapi kondisi.</p>
  <p><strong>Intinya:</strong> urutannya: shock, denial, confusion, effort toward solution, acceptance.</p>
</section>`],
  ['2019-095', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Saat mencuci tubuh, gunakan handuk dengan loop.</strong></p>
  <p>Pada rheumatoid arthritis, sendi tangan, jari, pergelangan, lutut, dan bagian lain dapat nyeri atau berubah bentuk. Bantuan ADL harus mengurangi beban pada sendi.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Kursi rendah membuat berdiri lebih sulit dan memberi beban pada tangan atau sendi saat menopang tubuh.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Tidur dengan lutut tertekuk memberi beban pada sendi dan dapat memperburuk kekakuan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Menggenggam pegangan tas membebani sendi jari. Lebih baik tas ransel atau pegangan yang bisa disangkutkan di lengan bawah.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Gagang pintu bulat perlu digenggam dan diputar, sehingga membebani jari dan pergelangan. Lever handle lebih mudah.</p>
  <p><strong>Pilihan 5 benar.</strong> Handuk dengan loop bisa dikaitkan ke tangan atau lengan sehingga tidak perlu menggenggam kuat. Ini mengurangi beban sendi.</p>
  <p><strong>Intinya:</strong> pada rheumatoid arthritis, pilih alat yang mengurangi gerakan menggenggam, memutar, dan tekanan pada sendi.</p>
</section>`],
  ['2019-096', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Konseling psikologis.</strong></p>
  <p>Cさん mengalami stroke dengan left hemiplegia. Ia sulit berjalan, tidak berinteraksi dengan pasien lain, dan cenderung mengurung diri di kamar. Saat ini masalah psikologis dan penerimaan kondisi perlu diperhatikan.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Ia right-handed dan hemiplegia ada di kiri. Tangan dominannya masih kanan, sehingga latihan mengganti tangan dominan bukan prioritas.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Karena berjalan masih sulit dan ia tertutup, latihan naik turun tangga terlalu dini.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Ia tidak mengalami amputasi, sehingga tidak perlu membuat kaki palsu.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Push-up training lebih khas untuk transfer pada paraplegia, bukan prioritas utama pada kasus hemiplegia kiri ini.</p>
  <p><strong>Pilihan 5 benar.</strong> Karena ia menarik diri dan tidak berinteraksi, perlu memahami kecemasan, kesedihan, atau hambatan psikologis melalui konseling.</p>
  <p><strong>Intinya:</strong> rehabilitasi bukan hanya latihan fisik. Jika pasien menarik diri, dukungan psikologis bisa menjadi langkah awal yang penting.</p>
</section>`],
  ['2019-097', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menerima proses menua apa adanya.</strong></p>
  <p>Menurut Reichard, tipe kepribadian lansia円熟型 adalah tipe yang dapat menerima masa lalu dan kondisi saat ini secara positif.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Menyalahkan diri atas masa lalu termasuk内罰型 atau self-blame type.</p>
  <p><strong>Pilihan 2 benar.</strong>円熟型 menerima penuaan apa adanya, tetap positif, dan mampu menyesuaikan diri dengan perubahan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Berusaha mempertahankan aktivitas muda secara defensif lebih dekat dengan armored type atau自己防衛型.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Bergantung pada bantuan orang lain termasuk dependent type atau安楽椅子型.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Menyukai bebas dari tanggung jawab juga termasuk安楽椅子型.</p>
  <p><strong>Intinya:</strong>円熟型 = menerima masa tua, adaptif, dan tetap positif terhadap hidup.</p>
</section>`],
  ['2019-098', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Hati menyimpan glycogen.</strong></p>
  <p>Soal ini menanyakan pasangan organ dan fungsi. Hati memiliki banyak fungsi metabolisme, salah satunya menyimpan glukosa dalam bentuk glycogen.</p>
  <p><strong>Pilihan 1 benar.</strong> Hati mengubah glukosa menjadi glycogen dan menyimpannya. Hati juga membuat empedu dan membantu detoksifikasi.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Kandung kemih menyimpan urine. Yang memekatkan urine adalah ginjal.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Cerebellum mengatur koordinasi gerak dan keseimbangan. Pusat napas berada di batang otak.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Kelenjar adrenal menghasilkan hormon adrenal. Insulin dihasilkan oleh pankreas.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Jantung memompa darah. Pertukaran gas terjadi di alveolus paru.</p>
  <p><strong>Intinya:</strong> hati = metabolisme dan glycogen; ginjal = konsentrasi urine; paru = gas exchange; pankreas = insulin.</p>
</section>`],
  ['2019-099', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Saliva memiliki efek antibakteri.</strong></p>
  <p>Air liur menjaga mulut tetap lembap, membantu pencernaan awal, melindungi gigi dan mukosa, serta memiliki fungsi antibakteri.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Saraf parasimpatis justru meningkatkan sekresi saliva. Saraf simpatis cenderung menurunkan saliva cair.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Saliva tidak hanya keluar saat makan. Ada saliva saat istirahat dan saliva yang keluar karena rangsangan makan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Duktus kelenjar parotis membuka ke vestibula mulut, bukan dasar mulut.</p>
  <p><strong>Pilihan 4 benar.</strong> Saliva mengandung zat seperti lysozyme dan lactoferrin yang berperan dalam antibakteri.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Kelenjar sublingual termasuk kelenjar saliva besar, bukan kelenjar kecil.</p>
  <p><strong>Intinya:</strong> saliva bukan hanya membasahi mulut. Ia juga membantu melindungi mulut dari bakteri.</p>
</section>`],
  ['2019-100', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Posisi yang paling sedikit mengganggu ADL.</strong></p>
  <p><strong>良肢位</strong> adalah posisi sendi yang dijaga pada sudut fungsional agar kontraktur sulit terjadi dan aktivitas sehari-hari tidak terlalu terganggu.</p>
  <p><strong>Pilihan 1 benar.</strong> Tujuan良肢位 adalah menjaga posisi tubuh yang paling fungsional untuk ADL.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong>良肢位 bukan berarti siku diluruskan penuh. Siku biasanya dijaga sedikit fleksi sesuai posisi fungsional.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Ujung kaki mengarah ke bawah dapat menyebabkan尖足 atau foot drop, sehingga berjalan menjadi sulit.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong>良肢位 justru bertujuan mencegah kontraktur, bukan membuat kontraktur mudah terjadi.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Cushion boleh digunakan untuk mempertahankan posisi sendi yang tepat dan juga membantu distribusi tekanan.</p>
  <p><strong>Intinya:</strong>良肢位 adalah posisi fungsional untuk mencegah kontraktur dan menjaga ADL.</p>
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
console.log(`Updated ${updated} explanations for 2019 batch 091-100.`);
