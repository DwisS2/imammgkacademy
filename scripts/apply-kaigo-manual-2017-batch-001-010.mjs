import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2017-001', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Meninjau ulang posisi meja dan kursi di ruang makan, lalu mengajak Aさん mencoba berjalan bersama.</strong></p>
  <p>Aさん menjadi takut berjalan karena pernah jatuh setelah kakinya menyentuh kursi di ruang makan. Jadi, dukungan yang tepat bukan hanya menyuruh berjalan, tetapi membuat lingkungan lebih aman dan mengajak Aさん perlahan mencoba kembali.</p>
  <p><strong>Pilihan 1 salah:</strong> Aさん menjadi pendiam karena mungkin merasa bersalah, takut, atau tidak ingin merepotkan orang lain. Justru perlu komunikasi aktif yang menenangkan.</p>
  <p><strong>Pilihan 2 salah:</strong> Mengulang-ulang ajakan berjalan saja tidak cukup. Aさん perlu merasa aman melalui perbaikan lingkungan.</p>
  <p><strong>Pilihan 3 salah:</strong> Dorongan dari pengguna lain bukan pendekatan utama.介護福祉職 harus memberikan dukungan profesional.</p>
  <p><strong>Pilihan 4 salah:</strong> Membujuk agar berjalan bukan hanya tugas petugas penanggung jawab. Seluruh staf perlu terlibat sesuai rencana dukungan.</p>
  <p><strong>Intinya:</strong> Untuk memulihkan kemandirian, hilangkan sumber kecemasan dan dampingi pengguna mencoba lagi dengan aman.</p>
</section>`],
  ['2017-002', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mendekatkan lingkungan hidup kepada kehidupan biasa.</strong></p>
  <p>Normalisasi adalah gagasan agar anak atau orang dengan disabilitas dapat hidup sedekat mungkin dengan kehidupan biasa di masyarakat. Fokusnya bukan memisahkan, tetapi membuat kehidupan sehari-hari menjadi wajar dan setara.</p>
  <p><strong>Pilihan 1 salah:</strong> Normalisasi bukan berarti harus menyembuhkan penyakit penyebab disabilitas terlebih dahulu.</p>
  <p><strong>Pilihan 2 salah:</strong> Dukungan harus sesuai kebutuhan masing-masing orang, bukan menyamakan pekerjaan berdasarkan jenis disabilitas.</p>
  <p><strong>Pilihan 3 salah:</strong> Normalisasi tidak bertujuan membuat anak dan orang dewasa disabilitas tinggal bersama di fasilitas khusus.</p>
  <p><strong>Pilihan 5 salah:</strong> Kesejahteraan ekonomi penting, tetapi inti normalisasi adalah kehidupan biasa yang sesuai dan setara, bukan sekadar menyamakan tingkat ekonomi.</p>
  <p><strong>Intinya:</strong> Normalisasi = hidup biasa di masyarakat, dengan dukungan yang sesuai kebutuhan individu.</p>
</section>`],
  ['2017-003', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Dilakukan untuk membangun hubungan manusia yang baik.</strong></p>
  <p>Self-disclosure atau自己開示 adalah menyampaikan informasi tentang diri sendiri, seperti pengalaman, perasaan, atau pandangan hidup, kepada orang lain secara tepat. Tujuannya adalah membangun hubungan dan rasa saling percaya.</p>
  <p><strong>Pilihan 1 salah:</strong> Tujuannya bukan agar orang lain selalu menilai kita baik, tetapi agar hubungan lebih terbuka dan percaya.</p>
  <p><strong>Pilihan 2 salah:</strong> Pada pertemuan pertama, tidak tepat membuka terlalu banyak informasi. Harus memperhatikan jarak dan situasi hubungan.</p>
  <p><strong>Pilihan 3 salah:</strong> Self-disclosure bukan untuk memaksa orang lain membuka informasi.</p>
  <p><strong>Pilihan 5 salah:</strong> Dalam Johari Window, open area adalah bagian diri yang diketahui diri sendiri dan orang lain. Self-disclosure justru memperluas area ini, bukan mempersempitnya.</p>
  <p><strong>Intinya:</strong> Self-disclosure yang tepat membantu komunikasi menjadi lancar dan hubungan menjadi lebih baik.</p>
</section>`],
  ['2017-004', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Tactile sign language atau触手話.</strong></p>
  <p>Bさん adalah penyandang tunarungu sejak lahir dan sekarang juga memiliki gangguan penglihatan berat. Pada orang dengan gangguan pendengaran dan penglihatan, komunikasi yang sesuai adalah触手話, yaitu penerima menyentuh tangan pembicara saat pembicara menggunakan bahasa isyarat.</p>
  <p><strong>Pilihan 2 salah:</strong> 筆談 sulit karena penglihatan Bさん hanya dapat membedakan terang dan gelap.</p>
  <p><strong>Pilihan 3 salah:</strong> Braille dapat berguna, tetapi mempelajarinya pada usia lanjut sering sulit, dan riwayat komunikasi Bさん adalah bahasa isyarat dengan teman sesama disabilitas.</p>
  <p><strong>Pilihan 4 salah:</strong> Papan huruf transparan membutuhkan kemampuan melihat huruf, sehingga sulit untuk kondisi Bさん.</p>
  <p><strong>Pilihan 5 salah:</strong> Alat bantu percakapan portabel biasanya mengubah input teks menjadi suara. Bさん sulit melihat dan memasukkan teks, sehingga tidak paling tepat.</p>
  <p><strong>Intinya:</strong> Untuk orang deafblind yang terbiasa dengan bahasa isyarat,触手話 adalah pilihan komunikasi yang sangat sesuai.</p>
</section>`],
  ['2017-005', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Untuk memperpanjang usia sehat, penanganan locomotive syndrome penting.</strong></p>
  <p>Locomotive syndrome adalah kondisi menurunnya fungsi alat gerak seperti tulang, sendi, otot, dan saraf, yang dapat menyebabkan risiko membutuhkan介護. Pencegahannya penting untuk memperpanjang healthy life expectancy.</p>
  <p><strong>Pilihan 1 salah:</strong> WHO mendefinisikan sehat bukan hanya tidak sakit atau tidak disabilitas, tetapi keadaan sejahtera secara fisik, mental, dan sosial.</p>
  <p><strong>Pilihan 3 salah:</strong> Pada 2010, selisih rata-rata usia harapan hidup dan healthy life expectancy di Jepang sekitar 9 tahun untuk laki-laki dan 12 tahun untuk perempuan.</p>
  <p><strong>Pilihan 4 salah:</strong> Pada 2014, kematian kanker terbanyak menurut lokasi bukan lambung untuk kedua jenis kelamin; laki-laki banyak pada paru, perempuan banyak pada usus besar.</p>
  <p><strong>Pilihan 5 salah:</strong> Health Japan 21 tahap kedua mencakup pencegahan konsumsi alkohol pada anak di bawah umur.</p>
  <p><strong>Intinya:</strong> Menjaga fungsi gerak adalah bagian penting dari masyarakat panjang umur yang sehat.</p>
</section>`],
  ['2017-006', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Maternity allowance atau出産手当金.</strong></p>
  <p>出産手当金 diberikan dari sistem asuransi kesehatan untuk mengganti sebagian kehilangan atau penurunan pendapatan selama cuti melahirkan sebelum dan sesudah persalinan.</p>
  <p><strong>Pilihan 1 salah:</strong> 出産育児一時金 adalah bantuan biaya persalinan, misalnya sejumlah tertentu per anak. Ini bukan kompensasi pendapatan.</p>
  <p><strong>Pilihan 2 salah:</strong> 休業補償給付 diberikan ketika pekerja tidak bisa bekerja karena cedera atau penyakit akibat kerja.</p>
  <p><strong>Pilihan 3 salah:</strong> 傷病手当金 diberikan saat seseorang tidak bisa bekerja karena sakit atau cedera pribadi, bukan cuti melahirkan.</p>
  <p><strong>Pilihan 4 salah:</strong> 育児休業給付 berasal dari雇用保険 dan digunakan saat cuti mengasuh anak, bukan cuti melahirkan itu sendiri.</p>
  <p><strong>Intinya:</strong> Cuti melahirkan dari asuransi kesehatan untuk kompensasi pendapatan = 出産手当金.</p>
</section>`],
  ['2017-007', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Terdiri dari lima: asuransi kesehatan, pensiun, asuransi kerja, asuransi kecelakaan kerja, dan asuransi介護.</strong></p>
  <p>Sistem asuransi sosial Jepang terdiri dari lima bidang utama: 医療保険, 年金保険, 雇用保険, 労災保険, dan 介護保険.</p>
  <p><strong>Pilihan 1 salah:</strong> Asuransi sosial pada dasarnya bersifat wajib, bukan bebas dipilih oleh individu.</p>
  <p><strong>Pilihan 2 salah:</strong> Sumber dana utamanya adalah premi, tetapi sebagian juga ditanggung oleh dana publik.</p>
  <p><strong>Pilihan 4 salah:</strong> Bentuk manfaat tidak hanya uang tunai. Layanan kesehatan dan介護 pada prinsipnya merupakan manfaat dalam bentuk layanan.</p>
  <p><strong>Pilihan 5 salah:</strong> Premi tidak ditentukan berdasarkan risiko pribadi seperti asuransi komersial, tetapi berdasarkan penghasilan dan aturan sistem.</p>
  <p><strong>Intinya:</strong> Lima asuransi sosial Jepang harus dihafal sebagai satu paket.</p>
</section>`],
  ['2017-008', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Sejak tahun fiskal 2000, proporsi biaya untuk介護 dalam social security benefits cenderung meningkat.</strong></p>
  <p>Setelah sistem介護保険 dimulai pada tahun 2000, kebutuhan介護 meningkat seiring penuaan penduduk. Karena itu, bagian biaya untuk tindakan介護 dalam social security benefits cenderung naik.</p>
  <p><strong>Pilihan 1 salah:</strong> Social security benefits adalah total biaya yang dikeluarkan untuk berbagai jaminan sosial, bukan hanya uang tunai dan bukan dengan mengecualikan layanan.</p>
  <p><strong>Pilihan 3 salah:</strong> Total manfaat pada tahun fiskal 2013 sekitar 115 triliun yen, bukan 50 triliun yen.</p>
  <p><strong>Pilihan 4 salah:</strong> Jika dilihat berdasarkan sistem, social insurance sekitar 80 persen, bukan 70 persen.</p>
  <p><strong>Pilihan 5 salah:</strong> Perbandingan bidang pension, medical, dan welfare/other sekitar 5:3:2, bukan 5:4:1.</p>
  <p><strong>Intinya:</strong> Karena masyarakat menua, porsi biaya介護 dalam jaminan sosial meningkat.</p>
</section>`],
  ['2017-009', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Konsultasi dan nasihat tentang kehidupan sehari-hari.</strong></p>
  <p>Dalam訪問介護, layanan mencakup bantuan fisik, bantuan生活, serta相談・助言 yang berkaitan dengan kehidupan pengguna. Karena itu, konsultasi dan nasihat tentang kehidupan termasuk layanan yang tepat.</p>
  <p><strong>Pilihan 1 salah:</strong> Layanan salon atau perawatan rambut tidak termasuk cakupan介護保険訪問介護.</p>
  <p><strong>Pilihan 2 salah:</strong> Menyimpan buku tabungan dan stempel bukan layanan訪問介護. Pengelolaan harta memerlukan sistem lain seperti成年後見制度.</p>
  <p><strong>Pilihan 4 salah:</strong> Mencabut rumput halaman tidak langsung membantu kehidupan pribadi pengguna, sehingga bukan tugas訪問介護.</p>
  <p><strong>Pilihan 5 salah:</strong> Sekadar memastikan keselamatan pada hari selain jadwal kunjungan atau hanya health check tidak dapat dihitung sebagai biaya訪問介護.</p>
  <p><strong>Intinya:</strong> 訪問介護 berfokus pada bantuan yang langsung berkaitan dengan kehidupan pengguna.</p>
</section>`],
  ['2017-010', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Administrasi terkait manfaat asuransi.</strong></p>
  <p>Dalam sistem介護保険, insurer atau保険者 adalah市町村 dan特別区. Mereka melakukan penarikan premi, pemberian manfaat layanan, menjadi loket aplikasi, dan mengurus administrasi認定.</p>
  <p><strong>Pilihan 1 salah:</strong> Penunjukan penyedia layanan居宅サービス dilakukan oleh都道府県.</p>
  <p><strong>Pilihan 3 salah:</strong> Standar要介護認定 ditetapkan oleh negara.</p>
  <p><strong>Pilihan 4 salah:</strong> 介護保険審査会 dibentuk oleh都道府県.</p>
  <p><strong>Pilihan 5 salah:</strong> Registrasi care manager dilakukan oleh都道府県.</p>
  <p><strong>Intinya:</strong> 保険者介護保険 adalah市町村/特別区, dan tugas utamanya adalah administrasi premi, aplikasi,認定, dan manfaat.</p>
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
console.log(`Updated ${updated} explanations for 2017 batch 001-010.`);
