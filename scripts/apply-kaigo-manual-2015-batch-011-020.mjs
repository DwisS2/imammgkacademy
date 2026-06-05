import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2015-011', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 介護福祉士 - memberikan訪問介護 atau home help service.</strong></p>
  <p>介護福祉士 adalah tenaga profesional yang memberi dukungan kehidupan sehari-hari, termasuk bantuan makan, mandi, toileting, mobilitas, dan生活支援.</p>
  <p>訪問介護 atau home help service termasuk bidang kerja yang dapat dilakukan oleh介護福祉士.</p>
  <p>社会福祉士 bukan profesi yang melakukan tindakan medis. Perannya lebih ke相談援助, koordinasi, dan権利擁護.</p>
  <p>介護支援専門員 atau care manager membuatケアプラン untuk layanan介護保険, bukan terutama権利擁護 di地域包括支援センター.</p>
  <p>主任介護支援専門員 biasanya berperan memberi dukungan dan supervisi kepada care manager, terutama di地域包括支援センター, bukan menerbitkan kartu insured介護保険.</p>
  <p>医師 melakukan tindakan medis, bukan membuatケアプラン介護給付 sebagai tugas utama.</p>
  <p>Penerbitan介護保険被保険者証 dilakukan oleh窓口 pemerintah市町村.</p>
</section>`],
  ['2015-012', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memberi informasi tentang kehidupan di masyarakat sambil memastikan harapan Bさん.</strong></p>
  <p>Bさん sudah dirawat di rumah sakit psikiatri selama 10 tahun dan menyampaikan keinginan untuk tinggal di masyarakat.</p>
  <p>Dalam地域移行支援, hal pertama yang penting adalah mendengar harapan本人 dan memberi informasi yang dibutuhkan agar ia dapat membayangkan kehidupan di masyarakat.</p>
  <p>Pilihan 1 kurang tepat karena langsung menekankan kesulitan dapat menurunkan motivasi Bさん.</p>
  <p>Pilihan 3 terlalu cepat karena地域移行支援計画 perlu dibuat setelah memahami kemampuan, kebutuhan, harapan, dan kondisi lingkungan Bさん.</p>
  <p>Pilihan 4 salah karena care meeting tidak cukup hanya C職員 dan pihak rumah sakit. Bさん sendiri dan pihak pendukung di daerah juga perlu dilibatkan.</p>
  <p>Pilihan 5 salah karena setelah pindah ke masyarakat, monitoring tetap perlu dilakukan untuk memastikan masalah baru tidak muncul dan dukungan berjalan sesuai kebutuhan.</p>
</section>`],
  ['2015-013', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 市町村審査会 dapat mendengar pendapat keluarga障害者 saat menilai障害支援区分.</strong></p>
  <p>障害者総合支援法 mengatur dukungan agar penyandang disabilitas dapat hidup di masyarakat sesuai kebutuhannya.</p>
  <p>Saat障害支援区分 diperiksa dan ditentukan, 市町村審査会 dapat mendengar pendapat keluarga orang yang dinilai.</p>
  <p>Ini membantu memahami kondisi orang tersebut dari sudut pandang kehidupan sehari-hari.</p>
  <p>Pilihan 1 salah karena tujuan undang-undang bukan menjamin pendapatan orang tua障害児, tetapi memberi layanan dan dukungan kepada障害者 atau障害児.</p>
  <p>Pilihan 2 salah karena dalam undang-undang ini障害者 umumnya berarti orang berusia 18 tahun ke atas, bukan 20 tahun ke atas.</p>
  <p>Pilihan 3 salah karena pada prinsipnya orang dengan disabilitas sendiri yang mengajukan支給決定. Untuk障害児, orang tua atau wali yang mengajukan.</p>
  <p>Pilihan 4 salah karena调查 untuk障害支援区分 tetap diperlukan; tidak boleh dihilangkan hanya karena ada laporan dari wali.</p>
</section>`],
  ['2015-014', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menunjukkan bahwa bangunan atau fasilitas dapat digunakan oleh penyandang disabilitas.</strong></p>
  <p>Simbol internasional untuk penyandang disabilitas dipakai untuk menunjukkan bangunan, fasilitas, atau jalur yang dapat digunakan oleh penyandang disabilitas.</p>
  <p>Maknanya bukan hanya untuk pengguna kursi roda, tetapi untuk penyandang disabilitas secara luas.</p>
  <p>Pilihan 2 salah karena simbol ini tidak terbatas untuk pengguna kursi roda saja.</p>
  <p>Pilihan 3 salah karena simbol ini bukan tanda wajib untuk mobil yang dikendarai penyandang disabilitas.</p>
  <p>Untuk kendaraan, ada tanda lain seperti tanda untuk pengemudi dengan gangguan pendengaran atau tanda untuk pengemudi dengan disabilitas fisik.</p>
  <p>Pilihan 4 salah karena penggunaan simbol ini memiliki pedoman. Simbol digunakan untuk menunjukkan fasilitas yang dapat diakses atau arah menuju fasilitas tersebut.</p>
  <p>Pilihan 5 salah karena fasilitas tanpa simbol tidak berarti boleh membatasi penggunaan oleh penyandang disabilitas. Membatasi seperti itu dapat menjadi diskriminasi.</p>
</section>`],
  ['2015-015', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Dalam任意後見制度,本人 dapat memilih任意後見人.</strong></p>
  <p>権利擁護 berarti melindungi hak dan kepentingan orang yang mungkin sulit membuat keputusan sendiri.</p>
  <p>任意後見制度 adalah sistem ketika seseorang yang masih punya kemampuan membuat keputusan memilih sendiri calon任意後見人 untuk masa depan.</p>
  <p>Karena pilihan任意後見人 berasal dari keinginan本人, pilihan 2 benar.</p>
  <p>Pilihan 1 salah karena permohonan法定後見 tidak hanya dapat dilakukan oleh本人 dan pasangan, tetapi juga keluarga sampai derajat tertentu, dan dalam kondisi tertentu oleh wali kota atau kepala市町村.</p>
  <p>Pilihan 3 salah karena日常生活自立支援事業 tidak hanya untuk lansia dengan demensia. Orang dengan disabilitas intelektual atau mental yang kemampuan menilainya kurang juga dapat menjadi対象.</p>
  <p>Pilihan 4 salah karena bantuan membayar tagihan publik dapat termasuk dukungan pengelolaan uang sehari-hari.</p>
  <p>Pilihan 5 salah karena video dan suara juga dapat menjadi個人情報 jika dapat mengidentifikasi seseorang.</p>
</section>`],
  ['2015-016', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memberikan konsultasi kesehatan, bimbingan kesehatan, pemeriksaan kesehatan, dan kegiatan kesehatan masyarakat lain untuk warga.</strong></p>
  <p>市町村保健センター adalah pusat kesehatan di tingkat kota/desa yang dekat dengan warga.</p>
  <p>Perannya adalah menjalankan kegiatan kesehatan masyarakat seperti健康相談, 保健指導, 健康診査, dan program kesehatan lokal lainnya.</p>
  <p>Pilihan 1 salah karena berdasarkan地域保健法,市町村 dapat mendirikan保健センター, tetapi bukan kewajiban untuk setiap市町村.</p>
  <p>Pilihan 2 adalah peran児童相談所, yaitu menilai kondisi anak dan keluarga dari aspek medis, psikologis, pendidikan, sosial, dan mental health.</p>
  <p>Pilihan 3 adalah peran知的障害者更生相談所.</p>
  <p>Pilihan 5 adalah peran児童相談所 atau fasilitas一時保護, bukan市町村保健センター.</p>
</section>`],
  ['2015-017', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 日本学術会議 menyampaikan pendapat tentang keahlian dan sistem kualifikasi care worker.</strong></p>
  <p>介護福祉士制度 dibuat untuk mengakui介護 sebagai pekerjaan profesional yang membutuhkan pengetahuan dan keterampilan khusus.</p>
  <p>Latar belakang langsungnya adalah pendapat dari日本学術会議 mengenai専門性 dan資格制度 untuk介護職員.</p>
  <p>Soal ini juga menguji urutan sejarah kebijakan sosial Jepang.</p>
  <p>社会福祉士及び介護福祉士法 dibuat pada 1987.</p>
  <p>Jepang menjadi高齢社会 ketika angka lansia melewati 14 persen pada 1995, jadi pilihan 1 terjadi setelah pembentukan制度.</p>
  <p>介護保険法 dibuat pada 1997, juga setelah制度介護福祉士.</p>
  <p>制度特別養護老人ホーム berasal dari老人福祉法 tahun 1963, tetapi bukan latar langsung pembentukan kualifikasi介護福祉士.</p>
  <p>Gold Plan dibuat pada 1989, setelah undang-undang介護福祉士 tahun 1987.</p>
</section>`],
  ['2015-018', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Jika caregiver utama adalah keluarga serumah, usia caregiver laki-laki dan perempuan yang 60 tahun ke atas melebihi separuh.</strong></p>
  <p>Soal ini memakai data国民生活基礎調査 tahun 2010.</p>
  <p>Dalam keluarga yang merawat anggota keluarga serumah, banyak caregiver juga sudah berusia lanjut.</p>
  <p>Karena itu, proporsi caregiver laki-laki dan perempuan usia 60 tahun ke atas melebihi setengah.</p>
  <p>Pilihan 1 salah karena pada rumah tangga yang memiliki orang usia 65 tahun ke atas, gabungan single household dan couple-only household sudah lebih dari separuh.</p>
  <p>Pilihan 2 salah karena three-generation household tidak melebihi separuh.</p>
  <p>Pilihan 3 salah karena caregiver utama yang paling banyak bukan menantu, melainkan pasangan atau anak sesuai kategori data.</p>
  <p>Pilihan 5 salah karena proporsi caregiver laki-laki sekitar 30 persen, bukan sekitar 10 persen.</p>
  <p>Inti yang perlu diingat adalah fenomena老老介護, yaitu lansia merawat lansia, semakin terlihat dalam data.</p>
</section>`],
  ['2015-019', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 介護福祉士 harus berusaha meningkatkan pengetahuan dan keterampilan tentang介護.</strong></p>
  <p>介護福祉士 adalah資格 dengan tanggung jawab profesional.</p>
  <p>Karena kondisi pengguna layanan,制度, dan teknologi perawatan berubah,介護福祉士 wajib terus belajar dan meningkatkan専門性.</p>
  <p>Pilihan 1 salah karena介護福祉士 adalah名称独占, bukan業務独占.</p>
  <p>名称独占 berarti hanya orang yang punya資格 boleh memakai nama "介護福祉士".</p>
  <p>業務独占 berarti pekerjaan tertentu hanya boleh dilakukan oleh pemegang資格, seperti tindakan medis oleh dokter.介護福祉士 bukan jenis itu.</p>
  <p>Pilihan 2 salah karena資格介護福祉士 tidak memakai sistem pembaruan berkala.</p>
  <p>Pilihan 3 salah karena pendaftaran bukan kepada gubernur prefektur, tetapi ke lembaga registrasi yang ditentukan.</p>
  <p>Pilihan 5 salah karena orang yang pernah mendapat hukuman pidana tidak selalu selamanya tidak bisa menjadi介護福祉士; ada ketentuan waktu dan syarat tertentu.</p>
</section>`],
  ['2015-020', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memberi dukungan bukan hanya aspek fisik, tetapi juga aspek psikologis dan sosial.</strong></p>
  <p>QOL atau quality of life berarti kualitas hidup seseorang secara menyeluruh.</p>
  <p>Dalam介護, QOL tidak hanya dinilai dari kondisi tubuh atau penyakit.</p>
  <p>Perasaan, hubungan sosial, rasa bermakna, lingkungan, dan kesempatan memilih juga memengaruhi QOL.</p>
  <p>Karena itu, dukungan yang baik harus melihat sisi fisik, psikologis, dan sosial pengguna layanan.</p>
  <p>Pilihan 2 salah karena jadwal hidup pengguna tidak boleh disesuaikan hanya demi jam kerja staf.</p>
  <p>Pilihan 3 salah karena waktu makan tidak bisa disamakan untuk semua orang. Ada yang butuh waktu lebih lama atau pola makan berbeda.</p>
  <p>Pilihan 4 kurang tepat karena lingkungan kamar memang penting, tetapi bukan selalu prioritas tertinggi dibanding kondisi fisik, psikologis, dan kebutuhan本人.</p>
  <p>Pilihan 5 salah karena kebutuhan pengguna layanan tidak seragam. Dukungan harus individual sesuai orangnya.</p>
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
console.log(`Updated ${updated} explanations for 2015 batch 011-020.`);
