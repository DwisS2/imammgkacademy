import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2016-021', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Pemulihan hak manusia secara utuh.</strong></p>
  <p>Rehabilitasi bukan hanya latihan untuk memulihkan fungsi tubuh.</p>
  <p>Tujuan dasarnya adalah membantu seseorang menyesuaikan diri dengan kondisi disabilitas, memulihkan martabatnya, dan kembali hidup sebagai manusia secara utuh.</p>
  <p>Istilah yang menggambarkan gagasan ini adalah <strong>全人間的復権</strong>.</p>
  <p>Karena itu, pilihan 3 paling tepat.</p>
</section>`],
  ['2016-022', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Lingkungan hidup dan kebiasaan hidup sampai sekarang.</strong></p>
  <p>Kata kunci soal adalah <strong>その人らしい生活</strong>, yaitu kehidupan yang sesuai dengan diri pengguna.</p>
  <p>Untuk memahami kehidupan yang “sesuai dengan orang itu”, petugas perlu mengetahui bagaimana ia hidup selama ini, kebiasaannya, lingkungan rumahnya, pola harian, nilai, dan caranya menjalani hidup.</p>
  <p>Informasi medis seperti riwayat penyakit, skor tes kognitif, atau perubahan berat badan juga penting, tetapi bukan prioritas tertinggi untuk memahami “orang itu seperti apa”.</p>
  <p>Jenis dan nilai properti pengguna tidak perlu menjadi informasi utama bagi介護福祉職.</p>
  <p>Jadi informasi paling prioritas adalah lingkungan dan kebiasaan hidup sebelumnya.</p>
</section>`],
  ['2016-023', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Tingkat disabilitas untuk障害基礎年金 adalah tingkat 1 dan 2.</strong></p>
  <p>障害基礎年金 dalam sistem国民年金 memiliki tingkat disabilitas 1級 dan 2級.</p>
  <p>障害厚生年金 dalam sistem厚生年金 memiliki tingkat 1級 sampai 3級.</p>
  <p>Pilihan 2 salah karena sejak April 2006, orang berusia 65 tahun ke atas yang memiliki hak障害基礎年金 dan老齢厚生年金 dapat menerima keduanya.</p>
  <p>Pilihan 3 salah karena障害基礎年金 dihitung sebagai pendapatan dalam生活保護. Bantuan生活保護 diberikan sebagai selisih jika masih kurang dari standar.</p>
  <p>Pilihan 4 salah karena特別障害者手当 adalah sistem nasional, meskipun pengajuannya dilakukan melalui loket市区町村.</p>
  <p>Pilihan 5 salah karena disability addition dalam生活保護 tidak dihapus.</p>
</section>`],
  ['2016-024', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Penyedia tidak boleh menolak pemberian layanan tanpa alasan yang sah.</strong></p>
  <p>Dalam standar operasional通所介護, penyedia layanan tidak boleh menolak pengguna tanpa alasan yang benar.</p>
  <p>Pilihan 1 salah karena latihan penanganan bencana darurat wajib dilakukan, bukan opsional.</p>
  <p>Pilihan 3 salah karena通所介護計画 wajib dibuat.</p>
  <p>Pilihan 4 salah karena通所介護 tidak harus dikombinasikan dengan short stay dan home help.</p>
  <p>Pilihan 5 salah karena通所介護 tidak wajib menyediakan terapi fisik atau okupasi oleh terapis profesional. Itu lebih dekat dengan通所リハビリテーション atau day care.</p>
  <p>Karena itu, pilihan 2 paling tepat.</p>
</section>`],
  ['2016-025', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Pada dasarnya pengguna dan keluarganya ikut berpartisipasi.</strong></p>
  <p>サービス担当者会議 adalah pertemuan untuk berbagi informasi dan menyusun atau menyesuaikan rencana dukungan.</p>
  <p>Prinsipnya, pengguna dan keluarga ikut serta karena layanan harus dibuat berdasarkan kondisi dan keinginan pengguna.</p>
  <p>Jika pengguna atau keluarga tidak dapat hadir, hal itu perlu dicatat.</p>
  <p>Pilihan 1 salah karena tujuan utama bukan meningkatkan keterampilan penyedia layanan, tetapi menyamakan informasi dan rencana bantuan.</p>
  <p>Pilihan 3 salah karena penyelenggara biasanya care manager, bukan市町村社会福祉協議会.</p>
  <p>Pilihan 4 salah karena tempatnya tidak harus ruang rapat市町村; sering dilakukan di rumah pengguna atau tempat yang sesuai.</p>
  <p>Pilihan 5 salah karena kasus pengguna dibahas secara nyata, bukan harus dibuat anonim.</p>
</section>`],
  ['2016-026', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menerima perasaan pengguna saat ini dan memastikan latar belakang ucapannya.</strong></p>
  <p>Jika pengguna baru masuk施設 lalu langsung ingin keluar, petugas tidak boleh langsung memaksa atau langsung mengurus退所.</p>
  <p>Langkah pertama adalah mendengarkan perasaan pengguna dan mencari tahu mengapa ia ingin keluar.</p>
  <p>Jika alasan dan latar belakangnya jelas, barulah tim dapat mempertimbangkan dukungan yang sesuai.</p>
  <p>Pilihan 1 salah karena介護福祉職 tidak boleh memutuskan penggunaan obat penenang. Itu juga mengabaikan hak pengguna.</p>
  <p>Pilihan 2 tidak tepat karena入所 dilakukan karena ada kebutuhan, sehingga tidak bisa langsung memproses退所 tanpa asesmen.</p>
  <p>Pilihan 3 salah karena berbohong bahwa keluarga tidak mau merawat dapat membuat pengguna makin bingung dan terluka.</p>
  <p>Pilihan 5 hanya mengalihkan perhatian, padahal yang utama adalah mendengarkan keluhan pengguna.</p>
</section>`],
  ['2016-027', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memberikan介護 dengan memperhatikan rasa malu pengguna.</strong></p>
  <p>Setiap orang memiliki rasa malu dan kebutuhan privasi.</p>
  <p>Dalam fasilitas介護, petugas harus menghormati perasaan pengguna, terutama saat bantuan mandi, toileting, berpakaian, atau perawatan tubuh.</p>
  <p>Pilihan 2 salah karena memanggil pengguna dengan julukan seperti “chan” dapat terasa merendahkan dan menimbulkan masalah dengan keluarga.</p>
  <p>Pilihan 3 salah karena di kamar bersama, tirai juga penting untuk menjaga privasi pengguna.</p>
  <p>Pilihan 4 salah karena sebelum masuk kamar tetap perlu mengetuk pintu dan memberi salam.</p>
  <p>Pilihan 5 salah karena informasi yang diperlukan untuk pengelolaan kesehatan boleh diberikan kepada dokter sesuai kebutuhan dan aturan privasi.</p>
</section>`],
  ['2016-028', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Produk yang kualitasnya dijamin oleh lembaga sertifikasi pihak ketiga yang terdaftar pada negara.</strong></p>
  <p>Markah pada soal adalah JIS mark atauジスマーク.</p>
  <p>JIS berarti Japanese Industrial Standards, sekarang disebut日本産業規格.</p>
  <p>Produk yang telah disertifikasi oleh lembaga yang terdaftar pada negara dapat menampilkan JIS mark pada produk atau kemasannya.</p>
  <p>Artinya, markah ini menunjukkan produk memenuhi standar kualitas tertentu.</p>
  <p>Markah ini bukan tanda produk untuk menghilangkan pengekangan fisik, bukan produk khusus medical care oleh介護福祉士, bukan tanda bebas biaya dalam介護保険, dan bukan tanda program penyebaran robot介護.</p>
</section>`],
  ['2016-029', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mengumpulkan dan menganalisis kasus hiyari-hatto membantu mencegah kecelakaan.</strong></p>
  <p>Risk management dalam介護 bertujuan mengurangi risiko kecelakaan, bukan menganggap kecelakaan pasti tidak akan terjadi.</p>
  <p>Konsepヒヤリ・ハット berkaitan dengan Heinrich's law: di balik 1 kecelakaan berat, ada banyak kecelakaan ringan dan pengalaman hampir celaka.</p>
  <p>Dengan mengumpulkan dan menganalisis pengalaman hampir celaka, fasilitas dapat menemukan pola risiko sebelum menjadi kecelakaan besar.</p>
  <p>Pilihan 1 salah karena persiapan teliti tetap tidak menjamin kecelakaan tidak terjadi.</p>
  <p>Pilihan 2 salah karena kecelakaan kecil pun harus dilaporkan dan dibagi sebagai pembelajaran.</p>
  <p>Pilihan 3 salah karena setelah laporan, tim tetap perlu berbagi informasi, meninjau penyebab, dan mencegah pengulangan.</p>
  <p>Pilihan 4 salah karena pengalaman kerja tidak menghilangkan risiko kecelakaan sepenuhnya.</p>
</section>`],
  ['2016-030', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Sabun cair lebih disarankan daripada sabun batang.</strong></p>
  <p>Sabun batang lebih mudah menjadi tempat berkembangnya bakteri dibanding sabun cair.</p>
  <p>Karena itu, untuk pencegahan infeksi, sabun cair lebih disarankan.</p>
  <p>Namun sabun cair juga tetap bisa terkontaminasi jika wadahnya tidak dikelola dengan benar.</p>
  <p>Pilihan 1 salah karena介護福祉職 yang mengalami diare dan muntah terus-menerus sebaiknya tidak bekerja sampai sembuh agar tidak menyebarkan patogen.</p>
  <p>Pilihan 2 kurang tepat karena area yang sering disentuh juga perlu disinfeksi, dan kontaminasi yang tidak terlihat tidak boleh diabaikan.</p>
  <p>Pilihan 3 salah karena pembersihan lantai sehari-hari pada prinsipnya menggunakan metode basah, bukan mop kering saja.</p>
  <p>Pilihan 4 salah karena setelah menyentuh feses atau muntahan, cuci tangan atau disinfeksi tangan tetap diperlukan meskipun memakai sarung tangan.</p>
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
console.log(`Updated ${updated} explanations for 2016 batch 021-030.`);
