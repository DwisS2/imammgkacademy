import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2010-001': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 身体障害者福祉法や知的障害者福祉法に基づく福祉サービスの利用は、措置制度から「支援費制度」へ移行することとなった。</strong></p>
  <p>Soal ini membahas revisi tahun 2000 atau <strong>平成12年の社会福祉事業法等改正</strong>. Inti reformasi ini adalah perubahan besar dari sistem “pemerintah menentukan layanan” menuju sistem “pengguna memilih layanan”.</p>
  <p><strong>Pilihan 3 benar</strong> karena layanan kesejahteraan untuk penyandang disabilitas fisik dan intelektual berpindah dari <strong>措置制度</strong> ke <strong>支援費制度</strong>. Artinya, pengguna lebih diberi posisi untuk memilih dan menggunakan layanan berdasarkan dukungan biaya.</p>
  <p>Pilihan 1 salah karena市町村 tidak dihapus begitu saja dari pihak yang dapat menjalankan usaha kesejahteraan sosial jenis pertama.</p>
  <p>Pilihan 2 salah karena perusahaan株式会社 tidak secara umum ditambahkan sebagai pengelola第一種社会福祉事業. Jenis pertama tetap sangat dibatasi karena menyangkut perlindungan pengguna.</p>
  <p>Pilihan 4 salah karena arah reformasi bukan menaikkan syarat skala fasilitas dan aset untuk mendirikan社会福祉法人.</p>
  <p>Pilihan 5 salah karena養護老人ホーム tetap kuat berkaitan dengan措置 oleh市町村, bukan langsung berubah menjadi kontrak langsung fasilitas-pengguna seperti layanan介護保険.</p>
  <p>Jadi, kata kunci soal ini adalah perpindahan dari措置制度 ke支援費制度.</p>
</section>`,

  '2010-002': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 生活保護を受給中の障害者は、必要とする介護の状況に応じて、生活保護から介護費用の支給を受けることができる。</strong></p>
  <p>Soal ini menanyakan hubungan antara生活保護 dan介護.</p>
  <p><strong>Pilihan 3 benar</strong> karena penerima生活保護 yang membutuhkan介護 dapat menerima bantuan biaya介護 sesuai kebutuhannya melalui perlindungan kehidupan, terutama jika tidak tercakup atau tidak cukup tercakup oleh sistem lain.</p>
  <p>Pilihan 1 salah karena penerima生活保護 yang menjadi第1号被保険者 tetap berkaitan dengan介護保険料. Dalam praktiknya, biaya tersebut dapat ditangani melalui扶助, bukan berarti kewajiban hilang begitu saja.</p>
  <p>Pilihan 2 salah karena orang usia 40-64 tahun yang menerima生活保護 dan tidak masuk asuransi kesehatan tidak otomatis menjadi peserta介護保険第2号被保険者. 第2号被保険者 terkait dengan keikutsertaan dalam医療保険.</p>
  <p>Pilihan 4 salah karena penghuni fasilitas介護保険施設 pun dapat menjadi penerima生活保護 jika memenuhi syarat.</p>
  <p>Pilihan 5 salah karena居宅介護支援 dilakukan oleh介護支援専門員, bukan oleh社会福祉主事福祉事務所 sebagai pelaksana langsung care management介護保険.</p>
  <p>Jadi,生活保護 dapat menanggung biaya介護 sesuai kebutuhan orang tersebut.</p>
</section>`,

  '2010-003': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 理事は、その法人の職員を兼務する事ができる。</strong></p>
  <p>Soal ini membahas aturan dasar <strong>社会福祉法人</strong>.</p>
  <p><strong>Pilihan 3 benar</strong> karena direktur atau <strong>理事</strong> dapat merangkap sebagai pegawai法人 dalam kondisi yang sesuai. Rangkap jabatan tidak selalu dilarang.</p>
  <p>Pilihan 1 salah karena社会福祉法人 dapat melakukan収益事業 selama tidak mengganggu tujuan utama dan hasilnya digunakan untuk mendukung usaha sosial.</p>
  <p>Pilihan 2 salah karena pendirian法人 tidak cukup hanya dengan認可.法人成立 membutuhkan pendaftaran atau <strong>登記</strong>.</p>
  <p>Pilihan 4 salah karena監事 bukan sekadar opsional jika diperlukan.社会福祉法人 harus memiliki mekanisme pengawasan sesuai ketentuan.</p>
  <p>Pilihan 5 salah karena法人 yang mengelola fasilitas入所 pun dapat bubar jika mengikuti prosedur hukum. Tidak benar bahwa tidak bisa dibubarkan sama sekali.</p>
  <p>Jadi, pernyataan yang tepat adalah理事 dapat merangkap sebagai pegawai法人.</p>
</section>`,

  '2010-004': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 生活保護における生活扶助は、原則として金銭給付である。</strong></p>
  <p>Soal ini menanyakan cara pemberian layanan atau manfaat dalam sistem kesejahteraan sosial.</p>
  <p><strong>Pilihan 2 benar</strong> karena <strong>生活扶助</strong> dalam生活保護 pada prinsipnya diberikan dalam bentuk uang atau <strong>金銭給付</strong>. Tujuannya agar penerima dapat memenuhi kebutuhan hidup sehari-hari.</p>
  <p>Pilihan 1 salah karena介護保険制度 mencakup peminjaman福祉用具 dan pembayaran biaya pembelian alat tertentu.</p>
  <p>Pilihan 3 salah karena penjelasan itu adalah <strong>償還払い</strong>, yaitu pengguna membayar dulu lalu mendapat penggantian sebagian setelahnya.</p>
  <p>Pilihan 4 salah karena penjelasan itu lebih dekat dengan <strong>概算払い</strong>, yaitu biaya perkiraan diberikan lebih dulu lalu disesuaikan kemudian.</p>
  <p>Pilihan 5 salah karena入所 ke児童自立支援施設 dalam児童福祉法 bukan contoh utama sistem kontrak bebas. Itu berkaitan dengan tindakan perlindungan/pengaturan oleh administrasi.</p>
  <p>Jadi, poin pentingnya:生活扶助 pada prinsipnya adalah bantuan uang.</p>
</section>`,

  '2010-005': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. （A）年金保険 - （B）医療保険 - （C）介護保険</strong></p>
  <p>Soal ini meminta kombinasi yang benar untuk komposisi biaya manfaat jaminan sosial Jepang.</p>
  <p>Bagian paling besar dalam社会保障給付費 adalah <strong>年金保険</strong>, yaitu pensiun. Karena itu, A adalah年金保険.</p>
  <p>Bagian berikutnya yang besar adalah <strong>医療保険</strong>, sehingga B adalah医療保険.</p>
  <p>Sementara itu, setelah介護保険 dimulai pada tahun 2000, bagian <strong>介護保険</strong> meningkat. Karena angka C naik dari 4.2% menjadi 6.7%, C adalah介護保険.</p>
  <p><strong>Pilihan 1 benar</strong> karena susunannya sesuai: pensiun paling besar, medis berikutnya, dan介護 meningkat.</p>
  <p>Pilihan 2 sampai 5 salah karena menukar posisi年金保険, 医療保険, dan介護保険 sehingga tidak sesuai dengan kecenderungan data yang diberikan.</p>
  <p>Jadi, urutannya adalah年金保険, 医療保険, lalu介護保険.</p>
</section>`,

  '2010-006': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 高額療養費の自己負担限度額は、健康保険と同じである。</strong></p>
  <p>Soal ini membahas国民健康保険 yang保険者-nya adalah市町村.</p>
  <p><strong>Pilihan 5 benar</strong> karena batas beban sendiri dalam sistem <strong>高額療養費</strong> pada国民健康保険 pada dasarnya disesuaikan dengan健康保険, sehingga struktur batasnya sama berdasarkan kategori seperti usia dan pendapatan.</p>
  <p>Pilihan 1 salah karena傷病手当金 tidak wajib diberikan dalam国民健康保険市町村 seperti pada健康保険 pekerja.</p>
  <p>Pilihan 2 salah karena proporsi一部負担金 tidak selalu 30% tanpa melihat usia atau pendapatan. Ada perbedaan untuk lansia dan kategori tertentu.</p>
  <p>Pilihan 3 salah karena出産育児一時金 juga dapat diberikan dalam国民健康保険.</p>
  <p>Pilihan 4 salah karena cara perhitungan保険料 tidak diseragamkan hanya dengan応能負担. Ada unsur seperti pendapatan, jumlah anggota, dan lain-lain tergantung daerah.</p>
  <p>Jadi, pernyataan yang benar adalah batas高額療養費 sama dengan健康保険.</p>
</section>`,

  '2010-007': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 「福祉人材確保指針」の見直し（平成19年度）では、ライフスタイルに応じた働きやすい労働環境の整備などが盛り込まれた。</strong></p>
  <p>Soal ini membahas upaya memastikan tenaga kerja untuk layanan福祉・介護.</p>
  <p><strong>Pilihan 1 benar</strong> karena revisi <strong>福祉人材確保指針</strong> tahun 2007 memasukkan perbaikan lingkungan kerja agar lebih mudah bekerja sesuai gaya hidup, seperti keseimbangan kerja dan kehidupan.</p>
  <p>Pilihan 2 salah karena tidak ada aturan bahwa negara harus mengumumkan proyeksi supply-demand介護福祉士 setiap tiga tahun berdasarkan指針 tersebut.</p>
  <p>Pilihan 3 salah karena福祉人材センター bukan baru didirikan oleh介護従事者処遇改善法 tahun 2008. Pusat tenaga kerja福祉 sudah memiliki dasar dalam sistem lain.</p>
  <p>Pilihan 4 salah karena revisi介護報酬 tahun 2009 justru berkaitan dengan kenaikan untuk mengamankan tenaga介護.</p>
  <p>Pilihan 5 salah karena orang asing yang memiliki kualifikasi medis atau介護 di negara asal tidak otomatis dianggap sebagai pemegang資格介護福祉士 Jepang.</p>
  <p>Jadi, jawaban yang tepat adalah perbaikan lingkungan kerja sesuaiライフスタイル.</p>
</section>`,

  '2010-008': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 新たに資質向上の責務が規定された。</strong></p>
  <p>Soal ini menanyakan isi revisi tahun 2007 pada <strong>社会福祉士及び介護福祉士法</strong>.</p>
  <p><strong>Pilihan 4 benar</strong> karena revisi tersebut menambahkan tanggung jawab untuk meningkatkan kualitas atau <strong>資質向上の責務</strong>. Artinya, tenaga profesional harus terus belajar dan meningkatkan kemampuan.</p>
  <p>Pilihan 1 salah karena rumusan “介護等” bukan diubah menjadi hanya “入浴、排泄、食事その他の介護” sebagai inti revisi tersebut.</p>
  <p>Pilihan 2 salah karena ketentuan欠格事由 tidak dihapus begitu saja.</p>
  <p>Pilihan 3 salah karena larangan perilaku yang merusak kepercayaan atau <strong>信用失墜行為の禁止</strong> tidak dihapus.</p>
  <p>Pilihan 5 salah karena介護福祉士 adalah資格名称独占, bukan業務独占. Artinya, nama資格 dilindungi, tetapi semua pekerjaan介護 tidak hanya boleh dilakukan oleh介護福祉士.</p>
  <p>Jadi, poin revisi yang benar adalah kewajiban meningkatkan kualitas profesional.</p>
</section>`,

  '2010-009': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 2030年には、世帯主が65歳以上の世帯のうち単独世帯の割合は、4割近くまで上昇すると見通される。</strong></p>
  <p>Soal ini membahas lansia yang tinggal sendiri atau <strong>一人暮らし高齢者</strong>.</p>
  <p><strong>Pilihan 4 benar</strong> karena proyeksi jumlah rumah tangga Jepang menunjukkan bahwa pada 2030, proporsi rumah tangga tunggal di antara rumah tangga dengan kepala keluarga berusia 65 tahun ke atas diperkirakan mendekati 40%.</p>
  <p>Pilihan 1 salah karena jumlah単独世帯 lansia memang meningkat, tetapi pernyataan “menjadi 4 kali dibanding平成7年” tidak sesuai dengan data yang dimaksud.</p>
  <p>Pilihan 2 salah karena urutan proporsi rumah tangga lansia saat itu bukan単独世帯 yang paling banyak diikuti夫婦のみ dan3世代 dalam urutan tersebut.</p>
  <p>Pilihan 3 salah karena kontak darurat untuk lansia tinggal sendiri paling banyak bukan “tetangga sekitar” sebagai jawaban utama; biasanya keluarga/kerabat lebih dominan.</p>
  <p>Pilihan 5 salah karena proyeksi jumlah rumah tangga tunggal lansia laki-laki dan perempuan tertukar. Jumlah perempuan tinggal sendiri lebih besar daripada laki-laki.</p>
  <p>Jadi, hal yang benar adalah tren meningkatnya proporsi rumah tangga tunggal lansia hingga mendekati 40%.</p>
</section>`,

  '2010-010': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 平成2年の改正によって、社会的活動への参加が基本的理念に盛り込まれた。</strong></p>
  <p>Soal ini membahas <strong>老人福祉法</strong>.</p>
  <p><strong>Pilihan 1 benar</strong> karena revisi tahun 1990 memasukkan partisipasi dalam kegiatan sosial atau <strong>社会的活動への参加</strong> ke dalam理念 dasar. Ini mencerminkan pandangan bahwa lansia bukan hanya objek perlindungan, tetapi juga anggota masyarakat yang aktif.</p>
  <p>Pilihan 2 salah karena措置 dalam老人福祉法 tidak seluruhnya dihapus karena adanya介護保険制度. Beberapa措置 masih ada.</p>
  <p>Pilihan 3 salah karena syarat masuk養護老人ホーム bukan要介護認定, melainkan alasan lingkungan dan ekonomi yang membuat sulit hidup di rumah.</p>
  <p>Pilihan 4 salah karena高齢者用賃貸住宅 bukan diatur dalam老人福祉法 sebagai fasilitas utama.</p>
  <p>Pilihan 5 salah karena有料老人ホーム diatur dalam老人福祉法, tetapi bukan termasuk老人福祉施設 seperti養護老人ホーム atau特別養護老人ホーム.</p>
  <p>Jadi, revisi平成2年 menekankan partisipasi sosial lansia.</p>
</section>`
};

let updated = 0;
for (const question of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations in ${file}`);
