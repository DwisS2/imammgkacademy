import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = {
  '2009-001': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. C dan D.</strong></p>
  <p>Soal ini menanyakan kombinasi pernyataan yang tepat tentang pembentukan sistem kesejahteraan sosial Jepang setelah Perang Dunia II.</p>
  <p><strong>C benar.</strong> Undang-Undang Bantuan Publik yang baru, yaitu <em>Shin Seikatsu Hogo Ho</em> tahun 1950, menegaskan bahwa orang yang mengalami kemiskinan berhak menerima perlindungan tanpa dibedakan berdasarkan penyebab kemiskinannya. Ini berkaitan dengan prinsip tidak diskriminatif dan persamaan dalam bantuan publik.</p>
  <p><strong>D benar.</strong> Undang-Undang Usaha Kesejahteraan Sosial tahun 1951 dibuat dengan latar belakang tuntutan “6 butir” dari GHQ. Isinya antara lain pembenahan administrasi kesejahteraan, pembagian tanggung jawab antara usaha sosial publik dan privat, pembentukan dewan kesejahteraan sosial, serta pelatihan pegawai khusus.</p>
  <p>A salah. Undang-Undang Kesejahteraan Anak tahun 1947 memang penting, tetapi pada awal pembentukannya fokus utamanya adalah perlindungan anak-anak pascaperang, terutama anak yatim perang. Pernyataan bahwa hukum ini pertama kali menuliskan tanggung jawab negara atas perlindungan dan bantuan kemandirian tidak tepat.</p>
  <p>B salah. Sistem petugas bantuan rumah tangga bukan dibentuk oleh Undang-Undang Kesejahteraan Penyandang Disabilitas Fisik tahun 1949. Sistem tersebut dibuat kemudian melalui Undang-Undang Kesejahteraan Lansia tahun 1963.</p>
  <p>Jadi, kombinasi yang benar adalah C dan D.</p>
</section>`,
  '2009-002': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. A dan C.</strong></p>
  <p>Soal ini menanyakan batas usia dalam beberapa sistem kesejahteraan sosial dan jaminan sosial Jepang.</p>
  <p><strong>A benar.</strong> Dalam Undang-Undang Kesejahteraan Anak, anak didefinisikan sebagai orang yang belum berusia 18 tahun. Namun, dalam praktik fasilitas kesejahteraan anak, ada kondisi tertentu ketika orang yang sudah melewati 18 tahun tetap dapat mendapat penempatan atau dukungan, misalnya sampai usia tertentu sesuai kebutuhan.</p>
  <p><strong>C benar.</strong> Dalam Undang-Undang Asuransi Perawatan Jangka Panjang, tertanggung golongan pertama atau <em>dai-ichi-go hihokensha</em> adalah orang berusia 65 tahun ke atas.</p>
  <p>B salah. Pernyataan bahwa anak penyandang disabilitas dalam Undang-Undang Dukungan Kemandirian Penyandang Disabilitas adalah orang dengan disabilitas di bawah 20 tahun tidak tepat sebagai rumusan umum. Ada bagian layanan yang berkaitan dengan anak, tetapi tidak semua sasaran hukum ini dibatasi pada usia di bawah 20 tahun.</p>
  <p>D salah. Untuk pensiun karyawan atau <em>kosei nenkin</em>, tidak ada batas bawah 20 tahun seperti pada pensiun nasional. Jadi, mengatakan pesertanya adalah usia 20 sampai belum 65 tahun tidak tepat.</p>
  <p>Karena A dan C yang benar, jawabannya adalah pilihan 2.</p>
</section>`,
  '2009-003': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. A = moral hazard, B = beban sesuai manfaat, C = penggunaan layanan asuransi perawatan.</strong></p>
  <p>Soal ini menanyakan istilah yang tepat tentang beban biaya pengguna dalam layanan kesejahteraan.</p>
  <p>Bagian A menjelaskan penggunaan sistem yang menyimpang dari tujuan aslinya. Istilah yang tepat adalah <strong>moral hazard</strong>, yaitu keadaan ketika kesadaran atau etika pengguna melemah sehingga sistem atau layanan digunakan secara tidak semestinya.</p>
  <p>Bagian B menjelaskan beban biaya sesuai manfaat yang diperoleh dari layanan. Ini disebut <strong>応益負担</strong> atau beban sesuai manfaat. Artinya, orang membayar berdasarkan manfaat layanan yang diterimanya.</p>
  <p>Bagian C menanyakan contoh sistem yang memakai cara berpikir tersebut. Contoh utamanya adalah <strong>penggunaan layanan dalam Undang-Undang Asuransi Perawatan Jangka Panjang</strong>, karena pengguna membayar sebagian biaya layanan yang diterima.</p>
  <p><strong>漏給</strong> berarti orang yang seharusnya menerima bantuan justru tidak mendapatkannya. Ini tidak cocok dengan kalimat tentang penggunaan yang menyimpang.</p>
  <p><strong>応能負担</strong> berarti beban biaya berdasarkan kemampuan ekonomi pengguna. Ini berbeda dari beban berdasarkan manfaat layanan.</p>
  <p>Jadi, kombinasi yang benar adalah moral hazard, beban sesuai manfaat, dan penggunaan layanan asuransi perawatan.</p>
</section>`,
  '2009-004': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. A salah, B salah, C benar, D benar.</strong></p>
  <p>Soal ini membahas tokoh dan konsep dalam survei kesejahteraan sosial.</p>
  <p><strong>A salah.</strong> Booth melakukan survei kemiskinan di London dan menemukan bahwa banyak kemiskinan bukan terutama karena masalah moral pribadi seperti minum alkohol atau boros, melainkan karena masalah pekerjaan, upah rendah, dan pengangguran. Jadi pernyataan bahwa penyebab utama kemiskinan adalah moral individu tidak tepat.</p>
  <p><strong>B salah.</strong> Rowntree melakukan survei kemiskinan di York dan menekankan standar minimum untuk mempertahankan kesehatan dan kemampuan bekerja. Ia berperan penting dalam pemikiran tentang garis kemiskinan minimum, bukan terutama “penemuan kembali kemiskinan melalui deprivasi relatif” seperti dalam pernyataan.</p>
  <p><strong>C benar.</strong> Dalam kesejahteraan sosial, survei kesejahteraan sosial termasuk salah satu teknik bantuan tidak langsung. Teknik tidak langsung mencakup pekerjaan komunitas, metode survei sosial, perencanaan kesejahteraan sosial, dan manajemen administrasi kesejahteraan.</p>
  <p><strong>D benar.</strong> Survei kesejahteraan sosial tidak hanya berupa analisis statistik. Turun langsung ke lapangan, mendengar suara pengguna, dan menggambarkan kondisi nyata juga penting untuk memahami kebutuhan masyarakat.</p>
  <p>Karena urutannya adalah A salah, B salah, C benar, D benar, jawabannya adalah pilihan 5.</p>
</section>`,
  '2009-005': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Ada kewajiban meningkatkan kualitas dan setelah masa tertentu perlu pembaruan資格.</strong></p>
  <p>Soal ini menanyakan pernyataan yang salah tentang revisi sistem pekerja sosial dan介護福祉士 pada tahun 2007.</p>
  <p><strong>Pilihan 5 salah, sehingga menjadi jawaban benar.</strong> Revisi tersebut memang menambahkan tanggung jawab untuk meningkatkan kualitas, yaitu tenaga profesional harus berusaha meningkatkan pengetahuan dan keterampilan agar dapat menyesuaikan diri dengan perubahan lingkungan sosial dan pekerjaan介護. Namun, aturan bahwa資格 harus diperbarui setelah periode tertentu tidak ditetapkan.</p>
  <p>Pilihan 1 benar. Definisi介護福祉士 berubah dari penekanan pada bantuan mandi, eliminasi, makan, dan介護 lainnya menjadi介護 yang sesuai dengan kondisi fisik dan mental pengguna.</p>
  <p>Pilihan 2 benar. Isi pendidikan di lembaga pelatihan介護福祉士 juga ditinjau kembali agar sesuai dengan kebutuhan profesional yang lebih luas.</p>
  <p>Pilihan 3 benar. Kewajiban bersikap tulus atau <em>seijitsu gimu</em> diperjelas, termasuk menjaga martabat pribadi dan mendukung kemandirian kehidupan sehari-hari dari sudut pandang pengguna.</p>
  <p>Pilihan 4 benar. Kerja sama dengan berbagai pihak, termasuk layanan kesejahteraan dan layanan kesehatan, juga ditinjau dan diperkuat.</p>
  <p>Intinya, revisi 2007 menuntut peningkatan kualitas, tetapi bukan sistem pembaruan資格 berkala.</p>
</section>`,
  '2009-006': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. B dan D.</strong></p>
  <p>Soal ini menanyakan kegiatan swasta dalam Undang-Undang Kesejahteraan Sosial.</p>
  <p><strong>B benar.</strong> Penggalangan dana bersama atau <em>kyodo bokin</em> berasal dari gerakan saling membantu masyarakat. Dalam pelaksanaannya, kerja sama sukarela dari para penyumbang menjadi dasar penting.</p>
  <p><strong>D benar.</strong> Dewan Kesejahteraan Sosial atau <em>Shakai Fukushi Kyogikai</em> adalah organisasi yang bertujuan mendorong kesejahteraan masyarakat di wilayah setempat.</p>
  <p>A salah. 民生委員 bukan ditunjuk oleh gubernur berdasarkan rekomendasi wali kota/kepala desa. Rumusan yang tepat adalah direkomendasikan oleh gubernur dan diangkat oleh Menteri Kesehatan, Tenaga Kerja, dan Kesejahteraan.</p>
  <p>C salah. Badan NPO dapat menjadi pengelola usaha kesejahteraan sosial jenis kedua, bukan pengelola utama untuk usaha kesejahteraan sosial jenis pertama.</p>
  <p>Jadi, kombinasi yang tepat adalah B dan D.</p>
</section>`,
  '2009-007': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. B dan D.</strong></p>
  <p>Soal ini membahas penyelesaian keluhan dalam layanan kesejahteraan.</p>
  <p><strong>B benar.</strong> Komite Penyesuaian Operasional atau <em>Un'ei Tekiseika Iinkai</em> dapat membantu penyelesaian keluhan jika ada pengajuan keluhan, dengan persetujuan pihak penyedia layanan. Komite ini ditempatkan di dewan kesejahteraan sosial tiap prefektur sebagai pihak ketiga dalam penyelesaian keluhan.</p>
  <p><strong>D benar.</strong> Dalam program dukungan kemandirian kehidupan sehari-hari, terdapat bantuan terkait penggunaan layanan kesejahteraan. Ini termasuk bantuan dalam menyelesaikan keluhan tentang penggunaan layanan.</p>
  <p>A salah. Keluhan terkait layanan介護保険 tidak hanya ditangani oleh Federasi Asuransi Kesehatan Nasional. Keluhan juga dapat diterima oleh penyedia layanan介護, Komite Penyesuaian Operasional, pusat dukungan komprehensif地域, dan pihak terkait lainnya.</p>
  <p>C salah. Komite tidak harus selalu segera memberi tahu gubernur prefektur tanpa melihat ada atau tidaknya dugaan tindakan tidak pantas. Pemberitahuan dilakukan sesuai kondisi keluhan dan ketentuan yang berlaku.</p>
  <p>Karena B dan D yang benar, jawabannya adalah pilihan 4.</p>
</section>`,
  '2009-008': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. A salah, B salah, C benar, D benar.</strong></p>
  <p>Nさん adalah pengguna dengan tingkat要介護1. Ia masih bisa berjalan sendiri, tetapi mudah goyah dan membutuhkan waktu saat bangun atau berpindah posisi. Soal ini menanyakan pemanfaatan alat bantu kesejahteraan yang tepat.</p>
  <p><strong>A salah.</strong> Karena Nさん masih dapat berjalan sendiri, menyarankan kursi roda listrik untuk mempermudah keluar rumah terlalu berlebihan dan dapat menurunkan kemampuan berjalan yang masih ada.</p>
  <p><strong>B salah.</strong> Untuk kondisi Nさん, langsung menyarankan ranjang listrik tidak tepat. Ia memang lambat saat bergerak, tetapi masih dapat bangun dan berjalan. Alat bantu harus dipilih sesuai kebutuhan, bukan langsung memilih alat yang paling besar.</p>
  <p><strong>C benar.</strong> Karena Nさん bisa berjalan tetapi goyah, informasi tentang tongkat bantu jalan dapat membantu menstabilkan berjalan dan mendukung kemandirian.</p>
  <p><strong>D benar.</strong> Meminta pendapat ahli rehabilitasi penting agar alat bantu yang dipilih sesuai dengan kemampuan fisik, cara bergerak, dan lingkungan tempat tinggal Nさん.</p>
  <p>Jadi urutannya adalah A salah, B salah, C benar, D benar.</p>
</section>`,
  '2009-009': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. A = menjaga kesehatan fisik mental dan kestabilan hidup, B = kegiatan sosial, C = kehidupan sehari-hari.</strong></p>
  <p>Soal ini menanyakan istilah yang sesuai dalam hukum terkait lansia.</p>
  <p>Dalam tujuan Undang-Undang Kesejahteraan Lansia, disebutkan bahwa tindakan yang diperlukan dilakukan untuk <strong>menjaga kesehatan fisik dan mental serta kestabilan kehidupan</strong> lansia.</p>
  <p>Dalam salah satu prinsip dasarnya, lansia harus diberi kesempatan untuk bekerja sesuai harapan dan kemampuannya, serta kesempatan untuk ikut dalam <strong>kegiatan sosial</strong>.</p>
  <p>Dalam tujuan Undang-Undang Asuransi Perawatan Jangka Panjang, layanan diberikan agar orang yang membutuhkan介護 dapat mempertahankan martabatnya dan menjalani <strong>kehidupan sehari-hari</strong> secara mandiri sesuai kemampuan yang dimiliki.</p>
  <p>Karena itu, kombinasi yang benar adalah pilihan 1.</p>
</section>`,
  '2009-010': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. B dan C.</strong></p>
  <p>Soal ini menanyakan jenis kantor layanan介護保険 yang penunjukan penyelenggaranya dilakukan oleh wali kota/kepala pemerintah kota atau desa, yaitu 市町村長.</p>
  <p><strong>B benar.</strong> Kantor dukungan pencegahan介護 atau <em>kaigo yobo shien jigyosho</em> ditunjuk oleh 市町村長.</p>
  <p><strong>C benar.</strong> Kantor layanan kehidupan bersama untuk lansia dengan demensia, yaitu <em>認知症対応型共同生活介護</em> atau group home demensia, termasuk layanan berbasis地域. Penunjukannya dilakukan oleh 市町村長.</p>
  <p>A salah. Kantor layanan pencegahan介護 secara umum ditunjuk oleh gubernur prefektur, bukan 市町村長.</p>
  <p>D salah. Kantor penjualan alat kesejahteraan khusus atau <em>tokutei fukushi yogu hanbai</em> juga ditunjuk oleh gubernur prefektur.</p>
  <p>Jadi, kombinasi yang benar adalah B dan C.</p>
</section>`,
};

let updated = 0;

for (const question of data) {
  const html = explanations[question.id];
  if (html) {
    question.explanationHtml = html;
    updated += 1;
  }
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);

console.log(`Updated ${updated} explanations in ${filePath}`);
