import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2019-011': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Pembentukan 介護医療院.</strong></p>
  <p>Soal ini menanyakan isi revisi sistem介護保険 yang mulai berlaku pada 2018.</p>
  <p>介護医療院 dibuat sebagai fasilitas baru untuk menggantikan介護療養型病床 yang dihapus pada akhir tahun fiskal 2017.</p>
  <p><strong>Opsi 1 benar.</strong>介護医療院 dibentuk untuk pengguna要介護 yang membutuhkan perawatan medis dan療養 jangka panjang.</p>
  <p><strong>Opsi 2 salah.</strong>定期巡回・随時対応型訪問介護看護 mulai berlaku pada April 2012, bukan 2018.</p>
  <p><strong>Opsi 3 salah.</strong>在宅医療・介護連携推進事業 mulai diposisikan dalam地域支援事業 sejak 2015.</p>
  <p><strong>Opsi 4 salah.</strong> Penempatan担当者 untuk koordinasi demensia berkaitan dengan proyek darurat demensia yang diumumkan pada 2008.</p>
  <p><strong>Opsi 5 salah.</strong> Kewajiban membangun sistem manajemen kepatuhan hukum dibuat melalui revisi介護保険法 tahun 2009.</p>
  <p><strong>Intinya:</strong> revisi 2018 yang penting adalah pembentukan介護医療院.</p>
</section>`,

  '2019-012': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Beban 30% diperkenalkan untuk pengguna dengan penghasilan tertentu ke atas.</strong></p>
  <p>Soal ini membahas perubahan beban biaya pengguna介護保険 yang mulai berlaku pada 2018.</p>
  <p>Sebelumnya, sebagian pengguna dengan pendapatan tertentu membayar 20%. Setelah perubahan, pengguna dengan pendapatan lebih tinggi dapat membayar 30%.</p>
  <p><strong>Opsi 1 salah.</strong> Biaya makan fasilitas menjadi beban sendiri sudah sejak 2005, bukan baru 2018.</p>
  <p><strong>Opsi 2 salah.</strong> Aset belum dikeluarkan dari syarat補足給付 pada konteks soal ini.</p>
  <p><strong>Opsi 3 salah.</strong> Pada saat itu,居宅介護サービス計画費 belum diberi beban sendiri kepada pengguna.</p>
  <p><strong>Opsi 4 salah.</strong> Biaya tempat tinggal fasilitas menjadi di luar manfaat asuransi sudah sejak 2005, bukan baru 2018.</p>
  <p><strong>Opsi 5 benar.</strong> Kategori 30% diperkenalkan untuk pengguna dengan pendapatan tertentu yang lebih tinggi.</p>
  <p><strong>Intinya:</strong> perubahan penting tahun 2018 tentang beban pengguna adalah munculnya beban 30% untuk penghasilan tinggi.</p>
</section>`,

  '2019-013': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Dibentuk 自立生活援助 untuk mendukung penyandang disabilitas yang ingin hidup sendiri di masyarakat.</strong></p>
  <p>Soal ini menanyakan isi revisi障害者総合支援法 tahun 2016.</p>
  <p>自立生活援助 adalah layanan yang mendukung kehidupan masyarakat melalui kunjungan berkala dan respons sesuai kebutuhan bagi penyandang disabilitas yang ingin hidup sendiri.</p>
  <p><strong>Opsi 1 salah.</strong>放課後等デイサービス dibuat melalui revisi児童福祉法, bukan revisi障害者総合支援法 tahun 2016.</p>
  <p><strong>Opsi 2 benar.</strong>自立生活援助 dibuat untuk mendukung orang dengan disabilitas yang ingin tinggal sendiri di komunitas.</p>
  <p><strong>Opsi 3 salah.</strong>就労定着支援 dibuat pada revisi tahun 2018, dan isinya adalah dukungan masalah kehidupan yang muncul setelah bekerja.</p>
  <p><strong>Opsi 4 salah.</strong>保育所等訪問支援 dibuat melalui revisi児童福祉法 yang berlaku pada 2012.</p>
  <p><strong>Opsi 5 salah.</strong>医療型障害児入所施設 dibuat berdasarkan児童福祉法.</p>
  <p><strong>Intinya:</strong> revisi 2016障害者総合支援法 = ingat 自立生活援助.</p>
</section>`,

  '2019-014': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Speech-language-hearing therapist melakukan pemeriksaan pendengaran, latihan bahasa, dan latihan menelan.</strong></p>
  <p>Soal ini menanyakan tugas utama profesi yang mendukung penyandang disabilitas.</p>
  <p><strong>Opsi 1 salah.</strong>社会福祉士 menerima相談 dan menghubungkan orang dengan layanan sesuai kebutuhan. Tugas administrasi援護 dan措置 berdasarkan hukum dilakukan oleh福祉事務所.</p>
  <p><strong>Opsi 2 salah.</strong>精神保健福祉士 mendukung reintegrasi sosial orang dengan gangguan mental. Pemeriksaan psikologis dan penilaian mental dilakukan oleh psikiater atau psikolog klinis.</p>
  <p><strong>Opsi 3 salah.</strong>理学療法士 berfokus pada gerak dasar seperti berdiri dan berjalan. Latihan aktivitas seperti kerajinan, pekerjaan rumah, dan kegiatan aplikatif adalah bidang作業療法士.</p>
  <p><strong>Opsi 4 benar.</strong>言語聴覚士 mendukung fungsi berbicara, mendengar, dan makan/menelan.</p>
  <p><strong>Opsi 5 salah.</strong>栄養士 memberi bimbingan nutrisi. Latihan makan dilakukan言語聴覚士, sedangkan alat bantu makan dapat dibuat/dipilih oleh作業療法士.</p>
  <p><strong>Intinya:</strong>言語聴覚士 = bicara, dengar, dan menelan.</p>
</section>`,

  '2019-015': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menjelaskan mekanisme penanganan keluhan事業所介護保険 dan menyarankan konsultasi kepada penanggung jawab.</strong></p>
  <p>Eさん ingin menyampaikan keluhan tentang職員 day service kepada home helper dari事業所 lain.</p>
  <p>Home helper tidak boleh langsung menegur事業所 lain berdasarkan penilaiannya sendiri. Yang tepat adalah menjelaskan jalur keluhan resmi dan menyarankan相談 kepada pihak yang bertanggung jawab.</p>
  <p><strong>Opsi 1 salah.</strong> Tidak tepat jika home helper sendiri mengatakan akan menegur職員 day service.</p>
  <p><strong>Opsi 2 salah.</strong>介護保険審査会 menangani keberatan tentang認定 atau給付, bukan keluhan isi layanan sehari-hari.</p>
  <p><strong>Opsi 3 benar.</strong> Keluhan layanan dapat ditangani oleh penyedia layanan,居宅介護支援事業者, atau市町村. Pengguna perlu diarahkan ke mekanisme yang benar.</p>
  <p><strong>Opsi 4 salah.</strong> Eさん sudah meminta bantuan sekarang. Menunggu tanpa tindakan tidak tepat.</p>
  <p><strong>Opsi 5 salah.</strong>日常生活自立支援事業 membantu penggunaan layanan福祉 dan pengelolaan uang, bukan menyelesaikan keluhan layanan secara langsung.</p>
  <p><strong>Intinya:</strong> saat menerima keluhan tentang layanan, jelaskan jalur resmi dan hubungkan ke pihak yang tepat.</p>
</section>`,

  '2019-016': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Untuk meningkatkan transparansi operasional, laporan keuangan dipublikasikan.</strong></p>
  <p>Soal ini membahas社会福祉法人.</p>
  <p>社会福祉法人 adalah badan hukum dengan sifat publik yang tinggi, sehingga transparansi keuangan dan operasional sangat penting.</p>
  <p><strong>Opsi 1 salah.</strong> Dalam pendirian, perwakilan pendiri mengajukan kepada gubernur prefektur atau wali kota terkait, bukan gubernur melapor ke Menteri厚生労働.</p>
  <p><strong>Opsi 2 salah.</strong>社会福祉法人 dapat menjalankan usaha yang menghasilkan pendapatan, tetapi pendapatan itu harus digunakan untuk社会福祉事業 atau公益事業 dan tidak boleh mengganggu kegiatan utama.</p>
  <p><strong>Opsi 3 benar.</strong> Dokumen perhitungan, daftar aset, dan sejenisnya harus disampaikan dan dipublikasikan untuk meningkatkan transparansi.</p>
  <p><strong>Opsi 4 salah.</strong>評議員会 bukan opsional.評議員 harus dipasang sesuai aturan.</p>
  <p><strong>Opsi 5 salah.</strong> Tanggung jawab membuat pedoman tentang 확보 tenaga福祉 ada pada Menteri厚生労働.</p>
  <p><strong>Intinya:</strong>社会福祉法人 wajib transparan, termasuk publikasi informasi keuangan.</p>
</section>`,

  '2019-017': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Ingin menerima perawatan di rumah sendiri.</strong></p>
  <p>Soal ini menanyakan hasil survei kesadaran kesehatan lansia tahun 2012 tentang tempat yang diinginkan untuk menerima介護.</p>
  <p>Jawaban yang paling banyak adalah <strong>自宅で介護してほしい</strong>, yaitu ingin dirawat di rumah sendiri.</p>
  <p>Urutan berikutnya adalah ingin dirawat di rumah sakit atau institusi medis, lalu masuk介護老人福祉施設, menggunakan介護老人保健施設, menggunakan panti lansia berbayar swasta, dan paling sedikit dirawat di rumah anak.</p>
  <p><strong>Opsi 1 salah.</strong> Dirawat di rumah anak bukan pilihan terbanyak.</p>
  <p><strong>Opsi 2 salah.</strong> Masuk介護老人福祉施設 bukan pilihan terbanyak.</p>
  <p><strong>Opsi 3 benar.</strong> Pilihan terbanyak adalah ingin dirawat di rumah sendiri.</p>
  <p><strong>Opsi 4 salah.</strong> Rumah sakit/instansi medis berada setelah rumah sendiri.</p>
  <p><strong>Opsi 5 salah.</strong> Panti lansia berbayar swasta bukan pilihan terbanyak.</p>
  <p><strong>Intinya:</strong> banyak lansia ingin tetap menerima介護 di rumah sendiri.</p>
</section>`,

  '2019-018': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Berkolaborasi dengan pihak terkait layanan kesejahteraan.</strong></p>
  <p>Soal ini menanyakan kewajiban介護福祉士 menurut社会福祉士及び介護福祉士法.</p>
  <p>介護福祉士 berada dekat dengan pengguna, sehingga harus bekerja sama dengan profesi dan pihak layanan lain untuk mendukung pengguna secara menyeluruh.</p>
  <p><strong>Opsi 1 salah.</strong> Pencegahan介護離職 keluarga adalah kebijakan yang ditangani oleh厚生労働省 dan lembaga ketenagakerjaan, bukan kewajiban khusus介護福祉士 dalam hukum ini.</p>
  <p><strong>Opsi 2 salah.</strong> Manajemen medis adalah tugas dokter dan perawat.</p>
  <p><strong>Opsi 3 salah.</strong> Latihan untuk adaptasi kehidupan sehari-hari terutama dilakukan理学療法士 atau作業療法士.</p>
  <p><strong>Opsi 4 benar.</strong>介護福祉士 wajib bekerja sama dengan pihak terkait layanan福祉 dan profesi lain.</p>
  <p><strong>Opsi 5 salah.</strong> Dukungan pengasuhan anak memiliki sistem dan petugas tersendiri seperti子育て支援員.</p>
  <p><strong>Intinya:</strong> kewajiban penting介護福祉士 adalah bekerja sama dengan profesi dan layanan terkait.</p>
</section>`,

  '2019-019': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Membicarakan cara menyiapkan teh karena ia dulu guru茶道.</strong></p>
  <p>Fさん dulu adalah師範茶道. Sekarang ia lebih sering tidur dan ekspresinya berkurang. Dukungan yang baik adalah menghubungkan perawatan dengan hal yang bermakna dalam hidupnya.</p>
  <p><strong>Opsi 1 salah.</strong> Langsung menyarankan masuk fasilitas kepada anak tidak tepat. Masalah sebaiknya dicari solusinya sambil mempertahankan lingkungan hidup sejauh mungkin.</p>
  <p><strong>Opsi 2 salah.</strong> Melarang masuk kamar tidur siang hanya karena ingin tidur dapat membuat Fさん tidak nyaman.</p>
  <p><strong>Opsi 3 salah.</strong> Mengubah minuman menjadi teh hijau sebaiknya tidak diputuskan oleh介護福祉職. Tanyakan keinginan Fさん.</p>
  <p><strong>Opsi 4 salah.</strong> Menyarankan membaca juga keputusan sepihak jika belum tahu ia menginginkannya.</p>
  <p><strong>Opsi 5 benar.</strong> Membahas cara menyiapkan teh berkaitan dengan pengalaman, kebanggaan, dan identitas Fさん, sehingga dapat memunculkan minat bicara.</p>
  <p><strong>Intinya:</strong> dukungan yang baik menghargai riwayat hidup dan hal yang pernah menjadi peran penting pengguna.</p>
</section>`,

  '2019-020': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mengiringi lagu dalam rekreasi termasuk "partisipasi".</strong></p>
  <p>ICF memahami seseorang dari kesehatan, fungsi tubuh, aktivitas, partisipasi, faktor lingkungan, dan faktor pribadi.</p>
  <p>Dalam soal, Gさん ikut rekreasi dan memainkan iringan lagu. Itu adalah peran sosial dalam kegiatan, sehingga termasuk参加.</p>
  <p><strong>Opsi 1 salah.</strong> Alzheimer sebagai diagnosis termasuk健康状態, bukan心身機能・身体構造.</p>
  <p><strong>Opsi 2 benar.</strong> Mengiringi lagu di rekreasi berarti berperan dalam kegiatan sosial, sehingga termasuk参加.</p>
  <p><strong>Opsi 3 salah.</strong> Tetangga,民生委員, dan murid SD yang datang adalah lingkungan di sekitar Gさん, sehingga termasuk環境因子.</p>
  <p><strong>Opsi 4 salah.</strong> Pernah menjadi guru SD adalah riwayat pribadi, sehingga termasuk個人因子.</p>
  <p><strong>Opsi 5 salah.</strong> Tidak tahu lokasi toilet menunjukkan gangguan fungsi mental/kognitif, sehingga termasuk心身機能・身体構造.</p>
  <p><strong>Intinya:</strong> dalam ICF, partisipasi berarti memiliki peran dalam kehidupan sosial atau kegiatan masyarakat.</p>
</section>`,
};

let updated = 0;
for (const question of questions) {
  if (Object.hasOwn(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Expected ${Object.keys(explanations).length} updates, got ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2019 batch 011-020.`);
