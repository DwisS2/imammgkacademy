import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2017-051', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Suhu air dicek langsung oleh介護福祉職 dengan kulit.</strong></p>
  <p>Sebelum mandi, suhu air harus dipastikan oleh petugas dengan menyentuh langsung menggunakan kulit. Ini penting untuk mencegah luka bakar pada pengguna.</p>
  <p><strong>Pilihan 1 salah:</strong> Jika tekanan darah lebih tinggi dari biasanya, walaupun tidak ada gejala subjektif, perlu berhati-hati dan berkonsultasi dengan perawat atau memantau kondisi.</p>
  <p><strong>Pilihan 2 salah:</strong> Privasi tetap dijaga, tetapi kondisi kulit tetap perlu diamati saat mandi untuk menemukan luka tekan atau masalah kulit.</p>
  <p><strong>Pilihan 4 salah:</strong> Shower chair untuk masuk keluar bak mandi harus disesuaikan setinggi bak mandi, bukan lebih rendah.</p>
  <p><strong>Pilihan 5 salah:</strong> Pada hemiplegia, masuk ke bak mandi dari sisi sehat lebih aman, bukan dari sisi lumpuh.</p>
  <p><strong>Intinya:</strong> Perawatan mandi harus menjaga keselamatan, suhu, privasi, dan observasi kulit.</p>
</section>`],
  ['2017-052', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Alat pemroses ekskresi otomatis.</strong></p>
  <p>Suami Aさん dalam kondisi寝たきり dan Aさん memakai urinal untuk bantuan eliminasi. Untuk mengurangi beban malam hari, alat pemroses ekskresi otomatis dapat membantu membersihkan dan menangani urine/feses dengan lebih otomatis dan menjaga kebersihan.</p>
  <p><strong>Pilihan 1 salah:</strong> Bedpan sisip digunakan untuk BAB dalam posisi tidur dan justru bisa menambah beban dibanding urinal.</p>
  <p><strong>Pilihan 3 salah:</strong> Portable toilet membutuhkan transfer dari tempat tidur, sangat berat untuk orang yang寝たきり.</p>
  <p><strong>Pilihan 4 salah:</strong> Popok tetap perlu diganti berkala. Bisa membantu dalam beberapa kasus, tetapi dalam soal ini alat otomatis lebih tepat untuk mengurangi beban malam.</p>
  <p><strong>Pilihan 5 salah:</strong> Handrail sederhana di sisi tempat tidur tidak banyak membantu karena suami Aさん寝たきり.</p>
  <p><strong>Intinya:</strong> Untuk寝たきり dan beban perawatan malam, pilih alat yang langsung mengurangi pekerjaan eliminasi.</p>
</section>`],
  ['2017-053', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Masukkan popok kotor ke kantong plastik dan ikat rapat mulut kantong.</strong></p>
  <p>Pada diare karena enterohemorrhagic E. coli, feses adalah sumber infeksi. Popok kotor harus segera dimasukkan ke kantong dan ditutup rapat agar penyebaran kuman dicegah.</p>
  <p><strong>Pilihan 2 salah:</strong> Seprai kotor sebaiknya didisinfeksi dengan sodium hypochlorite, bukan cukup disemprot alkohol.</p>
  <p><strong>Pilihan 3 salah:</strong> Cuci tangan harus memakai sabun dan banyak air mengalir, bukan air tampungan di baskom.</p>
  <p><strong>Pilihan 4 salah:</strong> Kotoran di bokong tidak cukup hanya dilap dengan tisu toilet. Bersihkan dengan air atau handuk hangat agar benar-benar bersih.</p>
  <p><strong>Pilihan 5 salah:</strong> Sarung tangan harus sekali pakai dan dibuang setiap selesai digunakan.</p>
  <p><strong>Intinya:</strong> Pada diare infeksi, kunci pencegahan adalah isolasi kotoran, disinfeksi tepat, sarung tangan sekali pakai, dan cuci tangan benar.</p>
</section>`],
  ['2017-054', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Rebusan gobo.</strong></p>
  <p>Konstipasi atonik atau弛緩性便秘 terjadi karena gerakan peristaltik usus menurun. Untuk membantu peristaltik, asupan serat dan cairan perlu ditingkatkan.</p>
  <p>Gobo mengandung banyak serat, sehingga sesuai untuk membantu konstipasi jenis ini.</p>
  <p><strong>Pilihan 2 salah:</strong> Ikan putih mudah dicerna, tetapi bukan pilihan paling kuat untuk meningkatkan serat.</p>
  <p><strong>Pilihan 3 salah:</strong> Bubur lembut tetapi rendah serat.</p>
  <p><strong>Pilihan 4 salah:</strong> Telur rebus bukan makanan tinggi serat.</p>
  <p><strong>Pilihan 5 salah:</strong> Yakiniku bukan pilihan utama untuk konstipasi atonik.</p>
  <p><strong>Intinya:</strong> 弛緩性便秘 membutuhkan serat, cairan, dan aktivitas untuk membantu gerakan usus.</p>
</section>`],
  ['2017-055', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menyarankan penggunaan silver car.</strong></p>
  <p>Bさん ingin tetap berjalan ke pertokoan dekat rumah, memilih sendiri bahan makanan, dan memasak sendiri walaupun butuh waktu. Silver car membantu berjalan, memiliki tempat barang, dan dapat dipakai duduk saat istirahat.</p>
  <p><strong>Pilihan 1 salah:</strong> Layanan belanja menggantikan aktivitas memilih bahan sendiri dan tidak sesuai keinginan Bさん.</p>
  <p><strong>Pilihan 2 salah:</strong> Net supermarket juga tidak sesuai dengan keinginan berjalan ke pertokoan.</p>
  <p><strong>Pilihan 3 salah:</strong> Kursi roda listrik tidak sesuai dengan keinginan Bさん untuk berjalan.</p>
  <p><strong>Pilihan 5 salah:</strong> Renovasi dapur untuk kursi roda tidak menjawab masalah beban pergi belanja.</p>
  <p><strong>Intinya:</strong> Bantuan terbaik adalah yang mengurangi beban tetapi tetap menjaga aktivitas yang ingin dilakukan pengguna.</p>
</section>`],
  ['2017-056', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 10万円.</strong></p>
  <p>Disposable income atau可処分所得 adalah pendapatan nyata setelah dikurangi pengeluaran non-konsumsi seperti pajak dan premi asuransi sosial.</p>
  <p>Perhitungannya: pendapatan riil 12万円 - pengeluaran non-konsumsi 2万円 = 10万円.</p>
  <p><strong>Intinya:</strong> 可処分所得 = 実収入 - 非消費支出.</p>
</section>`],
  ['2017-057', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5.</strong></p>
  <p>Dalam penyajian dasar washoku 一汁三菜 untuk orang tangan kanan, posisi umum adalah nasi di kiri depan, sup di kanan depan, main dish di kanan belakang, dan side dish di posisi lain.</p>
  <p>Dalam gambar soal, D adalah posisi sup, B adalah main dish, sedangkan A dan C adalah side dish. Karena itu kombinasi yang benar adalah pilihan 5.</p>
  <p><strong>Intinya:</strong> Untuk配膳 washoku, hafalkan pola dasar: nasi kiri depan, sup kanan depan, lauk utama kanan belakang.</p>
</section>`],
  ['2017-058', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Melakukan stretching ringan sebelum tidur.</strong></p>
  <p>Stretching ringan memberi efek relaksasi. Ketika sistem saraf parasimpatis lebih dominan, tubuh menjadi lebih siap untuk tidur nyenyak.</p>
  <p><strong>Pilihan 1 salah:</strong> Mandi tepat sebelum tidur dapat menaikkan suhu tubuh dan membuat sulit tidur.</p>
  <p><strong>Pilihan 2 salah:</strong> Makan malam tambahan sebelum tidur dapat menyebabkan gangguan pencernaan, refluks, dan obesitas.</p>
  <p><strong>Pilihan 4 salah:</strong> Kopi dan teh mengandung kafein yang membuat tubuh lebih terjaga.</p>
  <p><strong>Pilihan 5 salah:</strong> Banyak minum alkohol membuat tidur menjadi dangkal dan kualitas tidur buruk.</p>
  <p><strong>Intinya:</strong> Kebiasaan sebelum tidur sebaiknya menenangkan, bukan merangsang otak atau membebani pencernaan.</p>
</section>`],
  ['2017-059', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Setelah bangun, buka tirai dan terkena sinar matahari.</strong></p>
  <p>Cahaya matahari setelah bangun membantu mengatur ulang circadian rhythm atau jam biologis tubuh. Ini adalah dukungan penting untuk memperbaiki ritme tidur-bangun.</p>
  <p><strong>Pilihan 1 salah:</strong> Olahraga yang terlalu berat pada pagi hari tidak diperlukan. Olahraga sedang lebih tepat.</p>
  <p><strong>Pilihan 3 salah:</strong> Tryptophan berhubungan dengan pembentukan melatonin, tetapi penyerapannya membutuhkan waktu. Jika ingin memanfaatkannya, konsumsi pagi lebih sesuai daripada baru saat makan malam.</p>
  <p><strong>Pilihan 4 salah:</strong> TV dan komputer sebelum tidur merangsang otak dan mengganggu proses tidur.</p>
  <p><strong>Pilihan 5 salah:</strong> "Balas tidur" di hari libur justru bisa mengacaukan ritme tidur.</p>
  <p><strong>Intinya:</strong> Untuk memperbaiki circadian rhythm, gunakan cahaya pagi dan rutinitas tidur-bangun yang stabil.</p>
</section>`],
  ['2017-060', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Care terhadap duka keluarga dilakukan bersamaan dengan terminal care.</strong></p>
  <p>Terminal care tidak hanya mendukung pengguna, tetapi juga keluarga. Keluarga mulai mengalami duka bahkan sebelum kematian terjadi, sehingga grief care perlu dilakukan selama proses akhir hayat.</p>
  <p><strong>Pilihan 2 salah:</strong> Palliative care bukan hanya menghilangkan nyeri fisik, tetapi juga penderitaan mental, sosial, dan spiritual.</p>
  <p><strong>Pilihan 3 salah:</strong> Oral care tetap penting pada akhir hayat untuk kenyamanan, kebersihan, dan pencegahan masalah mulut.</p>
  <p><strong>Pilihan 4 salah:</strong> Tempat看取り ditentukan berdasarkan keinginan本人 dan keluarga, bukan dokter saja.</p>
  <p><strong>Pilihan 5 salah:</strong> Jika sistem dukungan tersedia, terminal care pengguna group home demensia dapat dilakukan di group home dengan kunjungan dokter atau訪問看護.</p>
  <p><strong>Intinya:</strong> Terminal care mencakup pengguna dan keluarga, dengan fokus pada kenyamanan, martabat, dan pilihan本人.</p>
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
console.log(`Updated ${updated} explanations for 2017 batch 051-060.`);
