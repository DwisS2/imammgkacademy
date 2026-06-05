import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2016-001', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menjamin perkembangan manusia.</strong></p>
  <p>糸賀一雄 adalah tokoh yang mengabdikan hidupnya untuk kesejahteraan dan pendidikan anak-anak dengan disabilitas intelektual.</p>
  <p>Ia juga dikenal sebagai salah satu tokoh penting dalam perkembangan kesejahteraan penyandang disabilitas di Jepang.</p>
  <p>Ungkapan <strong>「この子らを世の光に」</strong> berarti anak-anak dengan disabilitas intelektual bukan hanya “dibantu”, tetapi keberadaan dan perkembangan mereka harus dihargai sebagai cahaya bagi masyarakat.</p>
  <p>Karena gagasan ini berhubungan dengan menjamin pertumbuhan dan perkembangan manusia, pilihan 2 paling tepat.</p>
  <p>Pilihan lain lebih berkaitan dengan jaminan ekonomi, bantuan minimum, stabilitas kerja penyandang disabilitas, atau larangan pengekangan fisik.</p>
</section>`],
  ['2016-002', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Setelah berkonsultasi dengan Aさん dan anaknya, mengupayakan pengiriman relawan pemantauan dari Dewan Kesejahteraan Sosial.</strong></p>
  <p>Advocacy berarti membela hak, menyuarakan kebutuhan, dan membantu orang yang sulit menyampaikan tuntutannya sendiri.</p>
  <p>Dalam kasus ini, Aさん sering keluar sendiri dan tersesat, sedangkan anaknya juga memiliki beban perawatan.</p>
  <p>Respons yang tepat adalah memahami kebutuhan Aさん dan anaknya, lalu menghubungkan mereka dengan sumber daya sosial yang dapat membantu, seperti relawan pemantauan.</p>
  <p>Pilihan 1 hanya menolak permintaan anak tanpa mencari dukungan lain.</p>
  <p>Pilihan 2 salah karena mengunci Aさん agar tidak keluar membatasi kebebasan dan dapat menjadi pengekangan.</p>
  <p>Pilihan 4 dapat membantu anak secara emosional, tetapi belum langsung mengatasi kebutuhan pengawasan Aさん.</p>
  <p>Pilihan 5 salah karena menyebarkan detail kondisi keluarga lewat回覧板 melanggar privasi.</p>
</section>`],
  ['2016-003', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memahami perasaan pengguna dari sudut pandang orang tersebut.</strong></p>
  <p>Sikap empatik berarti berusaha memahami perasaan dan pikiran orang lain dari posisinya.</p>
  <p>Dalam komunikasi介護, empati adalah sikap dasar untuk membangun rasa aman dan hubungan saling percaya.</p>
  <p>Petugas dapat menunjukkan empati dengan mendengarkan, memberi anggukan, atau merespons bahwa ia memahami perasaan pengguna.</p>
  <p>Pilihan 1 salah karena sikap menghakimi bertentangan dengan empati.</p>
  <p>Pilihan 3 salah karena petugas tetap harus membedakan perasaan pengguna dan perasaannya sendiri.</p>
  <p>Pilihan 4 lebih dekat dengan simpati atau kasihan, bukan empati profesional.</p>
  <p>Pilihan 5 salah karena perasaan negatif pengguna juga perlu diterima dan dipahami, bukan dihindari.</p>
</section>`],
  ['2016-004', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mendekati Bさん dan meminta ia mengulang sekali lagi.</strong></p>
  <p>Bさん memiliki suara kecil karena Parkinson, tetapi tidak mengalami gangguan pendengaran.</p>
  <p>Jika petugas tidak mendengar, tindakan yang sopan adalah mendekat ke Bさん lalu meminta ia mengulang dengan tenang.</p>
  <p>Meminta ulang bukan tindakan tidak sopan. Justru itu menunjukkan petugas ingin memahami maksud Bさん dengan benar.</p>
  <p>Pilihan 1 kurang tepat karena mendekatkan telinga ke mulut tanpa berkata apa-apa dapat terasa tidak nyaman dan tidak menghormati pengguna.</p>
  <p>Pilihan 3 salah karena meminta suara keras dari jauh tidak sesuai dengan kondisi Bさん yang sulit bersuara keras.</p>
  <p>Pilihan 4 salah karena mengatakan “tidak terdengar” dari jauh dapat melukai harga diri Bさん.</p>
  <p>Pilihan 5 salah karena membawa Bさん ke jendela tanpa memastikan maksudnya adalah tindakan berdasarkan dugaan petugas.</p>
</section>`],
  ['2016-005', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Hak menerima layanan dari市町村.</strong></p>
  <p>Orang asing yang memiliki alamat di wilayah市町村 diperlakukan sebagai penduduk wilayah tersebut untuk layanan administrasi dasar.</p>
  <p>Karena itu, meskipun bukan warga negara Jepang, ia tetap memiliki hak menerima layanan dasar dari市町村 tempat tinggalnya.</p>
  <p>Pilihan 2 salah karena hak memilih dalam pemilu lokal tidak diberikan kepada orang asing berdasarkan公職選挙法.</p>
  <p>Pilihan 3, 4, dan 5 juga bukan hak yang diberikan kepada orang asing hanya karena memiliki alamat di wilayah tersebut.</p>
  <p>Jadi hak yang paling tepat adalah menerima layanan dari pemerintah kota/desa setempat.</p>
</section>`],
  ['2016-006', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menurut Population Estimates, sejak 2011 jumlah penduduk total per 1 Oktober menurun setiap tahun.</strong></p>
  <p>Menurut data人口推計, jumlah penduduk Jepang mulai menunjukkan penurunan tahunan sejak 2011 jika dilihat per 1 Oktober.</p>
  <p>Penurunan ini dipengaruhi oleh kematian yang melebihi kelahiran, perubahan jumlah warga asing, dan perpindahan warga Jepang ke luar negeri.</p>
  <p>Pilihan 2 salah karena angka replacement level bukan 1,80. Angka fertilitas total Jepang pada 2015 sekitar 1,45.</p>
  <p>Pilihan 3 salah karena penyebab utama turunnya fertilitas bukan perpindahan perempuan muda ke luar negeri, tetapi faktor seperti meningkatnya tidak menikah, menikah lebih lambat, dan penurunan jumlah anak dalam keluarga.</p>
  <p>Pilihan 4 salah karena Jepang menjadi高齢社会 pada 1994, bukan 2000.</p>
  <p>Pilihan 5 salah karena generasi団塊 mencapai usia 75 tahun sekitar 2025, bukan 2015.</p>
</section>`],
  ['2016-007', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Penerima bantuan hidup生活保護 tidak menjadi peserta市町村国民健康保険.</strong></p>
  <p>Jika seseorang menerima生活保護, ia dikeluarkan dari peserta National Health Insurance kota/desa.</p>
  <p>Biaya medisnya kemudian ditanggung melalui医療扶助 dalam sistem生活保護.</p>
  <p>Pilihan 1 salah karena peserta国民健康保険 harus memiliki alamat di wilayah市町村, bukan cukup memiliki kewarganegaraan Jepang.</p>
  <p>Pilihan 2 salah karena kartu peserta dikembalikan ke kantor市町村, bukan kepada民生委員.</p>
  <p>Pilihan 3 salah karena kepala keluarga dapat mengurus penerbitan kartu peserta untuk anggota keluarganya.</p>
  <p>Pilihan 4 salah karena orang yang sebelumnya menjadi peserta健康保険 dapat menjadi peserta国民健康保険 jika memenuhi syarat.</p>
</section>`],
  ['2016-008', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Penghuni baru介護老人福祉施設 pada prinsipnya dibatasi untuk要介護3 ke atas.</strong></p>
  <p>Revisi sistem介護保険 yang berlaku April 2015 mengubah aturan masuk baru ke介護老人福祉施設.</p>
  <p>Untuk menjaga keberlanjutan sistem dan memprioritaskan orang dengan kebutuhan tinggi, penghuni baru pada prinsipnya harus要介護3 ke atas.</p>
  <p>Pilihan 1 salah karena beban premi untuk orang berpenghasilan rendah justru menjadi perhatian untuk dikurangi, bukan dinaikkan begitu saja.</p>
  <p>Pilihan 3 salah karena layanan pencegahan訪問介護 dan通所介護 dipindahkan ke事業市町村, bukan provinsi.</p>
  <p>Pilihan 4 salah karena補足給付 untuk biaya makan dan tempat tinggal tidak diperluas begitu saja; syaratnya justru diperketat dengan mempertimbangkan aset dan pendapatan.</p>
  <p>Pilihan 5 salah untuk revisi 2015 karena beban pengguna berpenghasilan tertentu naik menjadi 2割, bukan 3割.</p>
</section>`],
  ['2016-009', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 市町村 dan特別区.</strong></p>
  <p>Dalam介護保険法, pihak yang menjadi insurer atau保険者 adalah市町村 dan特別区.</p>
  <p>Artinya, kota, desa, dan distrik khusus bertanggung jawab sebagai pengelola asuransi介護 di wilayahnya.</p>
  <p>全国健康保険協会, pension insurer, negara, dan都道府県 bukan保険者 dalam介護保険法.</p>
  <p>Karena itu, pilihan 5 benar.</p>
</section>`],
  ['2016-010', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memberikan dokumen penjelasan penting kepada pengguna dan keluarga, menjelaskan layanan, mendapat persetujuan, lalu membuat kontrak dengan pengguna.</strong></p>
  <p>Kontrak layanan介護保険 harus dilakukan setelah pengguna dan keluarga memahami isi layanan serta hal-hal penting.</p>
  <p>Penjelasan diberikan sebelum kontrak, lalu persetujuan diperoleh, dan kontrak dibuat dengan pengguna sebagai pihak utama.</p>
  <p>Pilihan 1 salah karena menjelaskan lewat telepon kepada anak yang tinggal terpisah lalu mendapat persetujuan saja tidak cukup.</p>
  <p>Pilihan 3 salah karena dokumen penting dan isi layanan harus dijelaskan sebelum kontrak, bukan setelah kontrak.</p>
  <p>Pilihan 4 salah karena hanya mengirim dokumen kepada anak yang tinggal terpisah tidak menghormati keterlibatan pengguna.</p>
  <p>Pilihan 5 salah karena tetangga yang dekat tidak memiliki hubungan hukum untuk menandatangani kontrak menggantikan pengguna.</p>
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
console.log(`Updated ${updated} explanations for 2016 batch 001-010.`);
