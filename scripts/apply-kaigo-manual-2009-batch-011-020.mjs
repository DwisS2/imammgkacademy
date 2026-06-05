import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = {
  '2009-011': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Fasilitas kesehatan lansia dibuat untuk memberikan perawatan medis, layanan kehidupan sehari-hari, keperawatan,介護, dan latihan fungsi.</strong></p>
  <p>Soal ini membahas perkembangan layanan介護 dan fasilitas untuk lansia.</p>
  <p><strong>Pilihan 3 benar.</strong> 老人保健施設, yang sekarang disebut 介護老人保健施設, dibuat sebagai fasilitas yang menekankan keperawatan,介護, latihan fungsi, perawatan medis, dan dukungan kehidupan sehari-hari. Tujuannya adalah membantu pengguna pulih dan kembali ke kehidupan rumah atau masyarakat.</p>
  <p>Pilihan 1 salah. Masalah “rawat inap sosial” sudah menjadi masalah sebelum sistem tempat tidur療養病床 dibentuk. Rawat inap sosial berarti pasien sebenarnya secara medis bisa keluar, tetapi tetap dirawat karena kondisi keluarga atau lingkungan tidak memungkinkan.</p>
  <p>Pilihan 2 salah. Rawat inap sosial bukan terutama karena kebutuhan perawatan medis yang lebih berat, tetapi karena kurangnya dukungan kehidupan dan介護 di luar rumah sakit.</p>
  <p>Pilihan 4 salah. 訪問介護 berisi bantuan tubuh dan bantuan kehidupan sehari-hari, bukan介護 di bawah manajemen medis. Jika ada manajemen medis, itu lebih dekat dengan layanan kesehatan seperti訪問看護.</p>
  <p>Pilihan 5 salah. 介護療養型医療施設 memang termasuk fasilitas介護保険, tetapi tetap merupakan rumah sakit berdasarkan Medical Care Act. Jadi statusnya tidak berubah menjadi bukan rumah sakit.</p>
</section>`,
  '2009-012': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Setiap unit harus memiliki unit leader tetap.</strong></p>
  <p>Unit-type designated介護老人福祉施設 adalah fasilitas yang membagi penghuni ke dalam kelompok kecil sebagai satuan kehidupan, agar kehidupan sehari-hari lebih dekat dengan suasana rumah.</p>
  <p><strong>Pilihan 3 benar.</strong> Dalam fasilitas tipe unit, setiap unit perlu ditempatkan seorang unit leader tetap. Peran ini penting untuk mengatur kehidupan unit, koordinasi staf, dan menjaga kualitas dukungan bagi penghuni.</p>
  <p>Pilihan 1 salah. Unit bukan hanya gabungan beberapa kamar. Unit adalah satuan kehidupan kecil yang mencakup kamar pribadi, ruang bersama, toilet, tempat cuci, dan kegiatan harian seperti makan atau aktivitas.</p>
  <p>Pilihan 2 salah. Toilet tidak harus selalu berada di dalam kamar. Toilet dapat ditempatkan di kamar atau disediakan untuk masing-masing unit.</p>
  <p>Pilihan 4 salah. Fasilitas justru harus menghargai hubungan dengan keluarga dan masyarakat. Privasi penting, tetapi bukan berarti penghuni dipisahkan dari地域.</p>
  <p>Pilihan 5 salah. Pada fasilitas tipe unit, makan pada prinsipnya dilakukan per unit, bukan selalu di ruang makan besar seluruh fasilitas.</p>
  <p>Intinya, unit care bertujuan membuat kehidupan di fasilitas lebih individual, kecil, akrab, dan mendukung kemandirian.</p>
</section>`,
  '2009-013': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 地域包括支援センター.</strong></p>
  <p>Soal ini menanyakan hal yang pertama kali ditunjukkan secara hukum dalam revisi Undang-Undang介護保険 tahun 2005.</p>
  <p><strong>Pilihan 4 benar.</strong> 地域包括支援センター atau pusat dukungan komprehensif地域 diperkenalkan melalui revisi介護保険 tahun 2005. Pusat ini berperan dalam konsultasi umum, pencegahan介護, dukungan manajemenケア, dan perlindungan hak lansia di wilayah.</p>
  <p>Pilihan 1 salah. Group home untuk demensia sudah ada seiring pelaksanaan介護保険 tahun 2000.</p>
  <p>Pilihan 2 salah. Konsep dukungan kemandirian sudah ada sejak awal pelaksanaan介護保険 tahun 2000.</p>
  <p>Pilihan 3 salah. Gold Plan 21 adalah kebijakan terkait layanan lansia yang diumumkan sebelum revisi 2005, bukan hal yang pertama kali muncul dalam revisi tersebut.</p>
  <p>Pilihan 5 salah. Rencana usaha介護保険 oleh市町村 sudah ditunjukkan sebelum revisi 2005.</p>
</section>`,
  '2009-014': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Perhitungan imbalan介護予防訪問介護 dilakukan per bulan.</strong></p>
  <p>Soal ini membahas sistem perhitungan報酬 dalam介護保険.</p>
  <p><strong>Pilihan 2 benar.</strong> 報酬 untuk介護予防訪問介護 dihitung dengan satuan bulanan. Karena layanan pencegahan介護 bertujuan menjaga fungsi dan mencegah memburuknya kondisi, sistem pembayarannya berbeda dari layanan kunjungan biasa.</p>
  <p>Pilihan 1 salah. 通所介護 tidak dihitung hanya per hari tanpa memperhatikan waktu layanan. Perhitungannya dipengaruhi oleh waktu pemberian layanan dan tingkat介護.</p>
  <p>Pilihan 3 salah. 報酬 untuk特定施設入居者生活介護 dan介護老人福祉施設 berbeda karena jenis layanan dan sistemnya berbeda. Yang satu layanan居宅, yang satu layanan fasilitas.</p>
  <p>Pilihan 4 salah. Untuk pengguna berpenghasilan rendah, ada pengurangan beban biaya tempat tinggal dan makan.</p>
  <p>Pilihan 5 salah. 居宅療養管理指導 dibayar dari介護保険, bukan dari asuransi kesehatan medis.</p>
</section>`,
  '2009-015': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Jika memasukkan layanan medis seperti訪問看護 ke dalam rencana layanan rumah, diperlukan instruksi dokter.</strong></p>
  <p>居宅サービス計画 adalah rencana layanan bagi pengguna yang tinggal di rumah. Rencana ini biasanya dibuat oleh介護支援専門員 atauケアマネジャー.</p>
  <p><strong>Pilihan 4 benar.</strong> Jika dalam rencana dimasukkan layanan medis seperti訪問看護, maka diperlukan instruksi dokter. Ini karena layanan tersebut menyangkut perawatan medis dan harus berdasarkan penilaian medis.</p>
  <p>Pilihan 1 salah. Dalam keadaan darurat atau kondisi tertentu, layanan dapat digunakan sebelum rencana selesai dibuat. Biaya bisa dibayar dulu penuh, lalu jika認定介護 disetujui, pengguna dapat menerima pengembalian sesuai ketentuan.</p>
  <p>Pilihan 2 salah. Persetujuan pengguna terhadap rencana layanan harus dilakukan secara tertulis, bukan cukup lisan.</p>
  <p>Pilihan 3 salah. Rencana layanan rumah dibuat oleh介護支援専門員. Pegawai biasa tanpa資格ケアマネジャー tidak dapat membuatnya hanya karena berada di bawah arahanケアマネジャー.</p>
  <p>Pilihan 5 salah. Rencana dapat diberikan kepada penyedia layanan terkait karena diperlukan untuk penyusunan dan pelaksanaan layanan介護. Tentu tetap harus memperhatikan perlindungan informasi pribadi.</p>
</section>`,
  '2009-016': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Lebih dari separuh介護者 utama yang tinggal bersama pengguna berusia 60 tahun ke atas.</strong></p>
  <p>Soal ini memakai data Survei Dasar Kehidupan Nasional tahun 2004 tentang介護者 utama bagi orang yang membutuhkan介護.</p>
  <p><strong>Pilihan 4 benar.</strong> Banyak介護者 utama yang tinggal bersama pengguna adalah lansia juga. Lebih dari separuhnya berusia 60 tahun ke atas. Ini menunjukkan masalah “lansia merawat lansia” atau <em>老老介護</em>.</p>
  <p>Pilihan 1 salah.介護者 keluarga yang tinggal bersama jauh lebih banyak daripada keluarga yang tinggal terpisah.</p>
  <p>Pilihan 2 salah. Hubungan yang paling banyak bukan menantu, tetapi pasangan.</p>
  <p>Pilihan 3 salah. Di antara介護者 utama yang tinggal bersama, perempuan jauh lebih banyak daripada laki-laki.</p>
  <p>Pilihan 5 salah. Pada pengguna要介護5 yang tinggal bersama介護者 utama, jumlah yang mendapat介護 hampir sepanjang hari sekitar setengah, bukan hanya sekitar 20%.</p>
  <p>Intinya, data ini menunjukkan beban keluarga, terutama pasangan dan perempuan lansia, dalam介護 di rumah.</p>
</section>`,
  '2009-017': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memberikan kesempatan kerja sementara, jangka pendek, atau pekerjaan ringan kepada lansia pensiunan.</strong></p>
  <p>Silver Human Resources Center adalah organisasi yang membantu lansia tetap berpartisipasi dalam masyarakat melalui pekerjaan yang sesuai kemampuan.</p>
  <p><strong>Pilihan 2 benar.</strong> Tujuannya adalah menyediakan kesempatan kerja sementara, jangka pendek, atau pekerjaan ringan bagi orang lanjut usia yang sudah pensiun.</p>
  <p>Pilihan 1 salah. Organisasi ini bukan ditunjuk oleh Menteri Kesehatan, Tenaga Kerja, dan Kesejahteraan untuk setiap市町村. Dasarnya adalah izin atau pengakuan dari gubernur prefektur.</p>
  <p>Pilihan 3 salah. Pusat ini pada prinsipnya tidak menjalankan jasa penempatan kerja berbayar. Bentuknya adalah penyediaan kesempatan kerja yang bersifat sosial dan tidak mencari keuntungan seperti agen kerja komersial.</p>
  <p>Pilihan 4 salah. 高齢者能力開発情報センター dan Silver Human Resources Center adalah hal berbeda.</p>
  <p>Pilihan 5 salah. Dasar hukumnya bukan Basic Act on Measures for the Aging Society, tetapi hukum tentang stabilisasi kerja bagi lansia.</p>
</section>`,
  '2009-018': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Konvensi Hak Penyandang Disabilitas diadopsi tahun 2006 dan Jepang menandatanganinya tahun 2007.</strong></p>
  <p>Soal ini menanyakan sejarah hak penyandang disabilitas di tingkat internasional dan Jepang.</p>
  <p><strong>Pilihan 5 benar.</strong> Convention on the Rights of Persons with Disabilities diadopsi pada Sidang Umum PBB ke-61 tahun 2006. Pemerintah Jepang menandatangani konvensi ini pada tahun 2007.</p>
  <p>Pilihan 1 salah. Declaration on the Rights of Disabled Persons bukan tahun 1970, melainkan tahun 1975.</p>
  <p>Pilihan 2 salah. United Nations Decade of Disabled Persons berlangsung dari 1983 sampai 1992, bukan mulai 1990.</p>
  <p>Pilihan 3 salah. ADA Amerika Serikat disahkan tahun 1990, sedangkan United Nations Decade of Disabled Persons sudah dimulai tahun 1983. Jadi ADA tidak mendahului dekade tersebut.</p>
  <p>Pilihan 4 salah. Undang-Undang Dasar Penyandang Disabilitas tidak hanya mendefinisikan penyandang disabilitas sebagai orang dengan disabilitas fisik atau intelektual. Definisinya juga mencakup disabilitas mental, termasuk gangguan perkembangan, serta hambatan sosial yang membatasi kehidupan sehari-hari atau sosial.</p>
</section>`,
  '2009-019': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. B dan C.</strong></p>
  <p>Soal ini membahas Rencana Dasar Penyandang Disabilitas Jepang.</p>
  <p><strong>B benar.</strong> Rencana ini memuat penguatan kerja sama di kawasan Asia Pasifik, berkaitan dengan perpanjangan “Asia and Pacific Decade of Disabled Persons” dari ESCAP.</p>
  <p><strong>C benar.</strong> Rencana ini juga menyebutkan promosi barrier-free dalam informasi, yaitu membuat informasi lebih mudah diakses oleh penyandang disabilitas.</p>
  <p>A salah. Rencana tersebut bukan hanya tujuh tahun dari 2003 sampai 2009. Rencana yang dimaksud menunjukkan arah dasar kebijakan penyandang disabilitas dari 2003 sampai 2012, yaitu 10 tahun.</p>
  <p>D salah. Rencana tersebut juga membahas layanan fasilitas, termasuk restrukturisasi layanan fasilitas dalam dukungan kehidupan.</p>
  <p>Jadi, kombinasi yang benar adalah B dan C.</p>
</section>`,
  '2009-020': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Warna permukaan blok pemandu tunanetra pada prinsipnya kuning.</strong></p>
  <p>Soal ini menanyakan dukungan keluar rumah bagi penyandang disabilitas.</p>
  <p><strong>Pilihan 5 benar.</strong> Blok pemandu untuk tunanetra pada prinsipnya berwarna kuning agar mudah dikenali dan memiliki kontras dengan permukaan jalan.</p>
  <p>Pilihan 1 salah. Kursi roda untuk penyandang disabilitas, baik manual maupun elektrik, diperlakukan sebagai pejalan kaki dalam aturan lalu lintas, bukan sebagai kendaraan ringan seperti sepeda.</p>
  <p>Pilihan 2 kurang tepat dalam pilihan ini karena hukum menyebut orang yang tidak dapat melihat harus membawa tongkat yang ditentukan atau membawa anjing pemandu saat berjalan di jalan. Kewajiban ini tidak bergantung pada ada atau tidaknya pendamping.</p>
  <p>Pilihan 3 salah. Anjing bantuan bagi penyandang disabilitas terdiri dari tiga jenis: anjing pemandu, anjing pendamping/介助犬, dan anjing pendengar/聴導犬.</p>
  <p>Pilihan 4 salah. Blok garis atau 線状ブロック digunakan untuk menunjukkan arah berjalan. Yang memberi peringatan seperti adanya tangga atau bahaya adalah blok titik atau 点状ブロック.</p>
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
