import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2016-011', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Pemerintah harus menyusun Basic Program for Persons with Disabilities.</strong></p>
  <p>Dalam障害者基本法, pemerintah wajib menyusun <strong>障害者基本計画</strong>.</p>
  <p>Rencana ini dibuat agar kebijakan untuk mendukung kemandirian dan partisipasi sosial penyandang disabilitas dapat dijalankan secara menyeluruh dan terencana.</p>
  <p>Pilihan 1 salah karena penghapusan hambatan sosial bukan kewajiban penyandang disabilitas dengan usaha sendiri. Masyarakat dan pemerintah harus menciptakan lingkungan tanpa hambatan.</p>
  <p>Pilihan 3 salah karena障害者政策委員会 ditempatkan di Cabinet Office, bukan wajib didirikan oleh setiap都道府県.</p>
  <p>Pilihan 4 salah karena larangan diskriminasi tidak dihapus hanya karena adanya障害者差別解消法.</p>
  <p>Pilihan 5 salah karena kebijakan dasar juga mencakup pencegahan bencana dan pencegahan kejahatan agar penyandang disabilitas dapat hidup aman di masyarakat.</p>
</section>`],
  ['2016-012', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menjelaskan bahwa perlu mendapat認定障害支援区分.</strong></p>
  <p>Cさん memiliki身体障害者手帳 tingkat 2, tetapi itu menunjukkan tingkat disabilitas tubuh, bukan langsung menentukan layanan yang bisa digunakan.</p>
  <p>Untuk menggunakan居宅介護 berdasarkan障害者総合支援法, ia perlu mendapat認定障害支援区分.</p>
  <p>障害支援区分 menunjukkan seberapa besar bantuan yang diperlukan agar seseorang dapat hidup mandiri.</p>
  <p>Alur umumnya adalah menerima konsultasi dan pengajuan, penilaian障害支援区分, pembuatanサービス等利用計画, keputusan pemberian layanan, lalu penggunaan layanan.</p>
  <p>Karena itu, jawaban yang paling tepat adalah menjelaskan perlunya認定障害支援区分.</p>
</section>`],
  ['2016-013', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Penyedia layanan wajib menilai kualitas layanan dan berusaha meningkatkannya.</strong></p>
  <p>指定障害福祉サービス事業者 harus melakukan evaluasi kualitas layanan yang diberikan.</p>
  <p>Mereka juga harus mengambil langkah untuk meningkatkan kualitas layanan障害福祉.</p>
  <p>Pilihan 1 salah karena penunjukan指定 dilakukan oleh gubernur都道府県, bukan Menteri Kesehatan, Tenaga Kerja, dan Kesejahteraan.</p>
  <p>Pilihan 2 salah karena standar jumlah dan jenis tenaga ditentukan oleh aturan, bukan bebas ditentukan oleh tiap penyedia sesuai kondisi masing-masing.</p>
  <p>Pilihan 4 salah karena masa berlaku penunjukan ada, yaitu 6 tahun.</p>
  <p>Pilihan 5 salah karena tidak ada kewajiban khusus untuk beriklan di wilayah市町村 tempat usaha berjalan.</p>
</section>`],
  ['2016-014', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Melapor kepada市町村 tempat kerja Dさん berada.</strong></p>
  <p>Dさん menyampaikan bahwa ia mengalami虐待 dari atasan di tempat kerja.</p>
  <p>Jika menemukan atau menerima laporan dugaan kekerasan terhadap penyandang disabilitas, petugas harus melaporkannya kepada市町村 atau都道府県 sesuai障害者虐待防止法.</p>
  <p>Dalam kasus ini, pilihan yang paling tepat adalah melapor ke市町村 tempat perusahaan Dさん berada.</p>
  <p>Pilihan 1 jelas salah karena menyuruh korban menahan虐待 tidak boleh dilakukan.</p>
  <p>Pilihan 2 bisa terlalu cepat jika belum mengikuti jalur pelaporan yang sesuai untuk虐待 terhadap penyandang disabilitas.</p>
  <p>Pilihan 3 salah karena地域包括支援センター bukan lembaga utama untuk kasus ini.</p>
  <p>Pilihan 5 berisiko memperbesar masalah dan bukan prosedur yang tepat bagi介護福祉職.</p>
</section>`],
  ['2016-015', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Rumah sakit harus memiliki fasilitas rawat inap 20 tempat tidur atau lebih.</strong></p>
  <p>Dalam医療法, rumah sakit atau病院 adalah fasilitas medis yang memiliki 20 tempat tidur atau lebih.</p>
  <p>Pilihan 2 salah karena rumah sakit dengan layanan kedokteran gigi dapat didirikan.</p>
  <p>Pilihan 3 salah karena診療所 adalah fasilitas tanpa tempat tidur atau dengan 19 tempat tidur atau kurang, bukan 29 atau kurang.</p>
  <p>Pilihan 4 salah karena apotek yang melakukan dispensing termasuk fasilitas penyedia layanan medis menurut医療法.</p>
  <p>Pilihan 5 salah karena介護老人保健施設 bukan rumah sakit dengan療養病床. Itu adalah fasilitas untuk rehabilitasi dan dukungan agar lansia dapat kembali atau mempertahankan kehidupan di rumah.</p>
</section>`],
  ['2016-016', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Standar minimum kehidupan yang dijamin生活保護 harus dapat mempertahankan kehidupan yang sehat dan berbudaya.</strong></p>
  <p>生活保護法 menyatakan bahwa standar minimum kehidupan yang dijamin oleh hukum ini harus dapat mempertahankan tingkat kehidupan yang sehat dan berbudaya.</p>
  <p>Ini sejalan dengan prinsip生存権 dalam Konstitusi Jepang.</p>
  <p>Pilihan 2 salah karena permohonan生活保護 dimulai berdasarkan pengajuan orang yang membutuhkan perlindungan, kewajiban nafkahnya, atau keluarga yang tinggal bersama, bukan petugas layanan menggantikan begitu saja.</p>
  <p>Pilihan 3 salah karena prinsipnya memang per rumah tangga, tetapi dalam kondisi tertentu dapat ditentukan per individu.</p>
  <p>Pilihan 4 salah karena kepemilikan rumah atau mobil tidak selalu otomatis membuat seseorang tidak memenuhi syarat. Ada kasus tertentu yang tetap bisa dipertimbangkan.</p>
  <p>Pilihan 5 salah karena adanya pensiun atau penghasilan kerja tidak otomatis meniadakan kemungkinan menerima生活保護. Yang dinilai adalah kebutuhan dan kemampuan memenuhi standar minimum.</p>
</section>`],
  ['2016-017', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Rumah tangga tunggal meningkat pada 2013 dibanding 2004.</strong></p>
  <p>Menurut国民生活基礎調査, rumah tangga tunggal yang memiliki orang berusia 65 tahun ke atas meningkat dari 20,9% pada 2004 menjadi 25,6% pada 2013.</p>
  <p>Karena itu, pernyataan bahwa単独世帯 meningkat adalah benar.</p>
  <p>Pilihan 1 salah karena rumah tangga dengan orang berusia 65 tahun ke atas adalah 38,6% pada 2004 dan 44,7% pada 2013, belum melebihi 60%.</p>
  <p>Pilihan 2 salah karena “orang tua dan anak belum menikah saja” meningkat dari 16,4% menjadi 19,8%.</p>
  <p>Pilihan 3 salah karena “pasangan suami istri saja” juga meningkat dari 29,4% menjadi 31,1%.</p>
  <p>Pilihan 5 salah karena rumah tangga tiga generasi adalah 21,9% pada 2004 dan 13,2% pada 2013, keduanya tidak melebihi 30%.</p>
</section>`],
  ['2016-018', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Selalu bekerja dari sudut pandang pengguna yang ditangani.</strong></p>
  <p>Menurut社会福祉士及び介護福祉士法,社会福祉士 dan介護福祉士 memiliki誠実義務 atau kewajiban bertindak dengan jujur dan sungguh-sungguh.</p>
  <p>Isi kewajiban ini adalah bekerja dengan selalu berdiri pada posisi orang yang ditangani.</p>
  <p>Tujuannya agar orang tersebut dapat mempertahankan martabat pribadi dan menjalani kehidupan sehari-hari yang mandiri.</p>
  <p>Karena itu, pilihan 1 paling sesuai dengan isi kewajiban誠実義務.</p>
</section>`],
  ['2016-019', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mendorong Fさん menunjukkan makanan yang ingin dimakan dengan tangan kiri.</strong></p>
  <p>Fさん memiliki afasia motorik, tetapi masih bisa menyampaikan keinginan dengan ekspresi wajah, anggukan, gerakan, dan tangan kiri.</p>
  <p>Ia juga bisa membawa makanan yang sudah berada di atas sendok ke mulut dengan tangan kiri.</p>
  <p>Dalam bantuan makan, keinginan pengguna tetap harus dihormati. Karena itu, petugas sebaiknya meminta Fさん menunjukkan makanan yang ingin dimakan dengan tangan kiri.</p>
  <p>Pilihan 1 salah karena Fさん bisa duduk di kursi roda sekitar 2 jam, sehingga makan di kursi roda lebih baik daripada di tempat tidur untuk mencegah aspirasi dan mendukung rehabilitasi.</p>
  <p>Pilihan 2 salah karena menu tetap perlu dijelaskan.</p>
  <p>Pilihan 4 salah karena mencampur nasi dan lauk tanpa keinginan pengguna mengabaikan pilihannya.</p>
  <p>Pilihan 5 salah karena urutan makan makanan favorit bukan sesuatu yang boleh ditentukan oleh petugas.</p>
</section>`],
  ['2016-020', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Melalui empowerment approach, kemampuan pengguna untuk mengambil keputusan sendiri meningkat.</strong></p>
  <p>Empowerment approach adalah pendekatan yang memperhatikan kekuatan atau kemampuan yang sudah dimiliki pengguna.</p>
  <p>Petugas membantu agar kemampuan itu muncul, digunakan, dan berkembang.</p>
  <p>Pendekatan ini mendukung prinsip自己決定, yaitu menghormati kepribadian dan pilihan pengguna.</p>
  <p>Pilihan 1 salah karena pendukung justru boleh dan perlu membantu proses pengguna mengambil keputusan, selama tidak memaksakan.</p>
  <p>Pilihan 2 salah karena menerima bantuan tidak berarti kehilangan hak untuk mengambil keputusan.</p>
  <p>Pilihan 3 salah karena walaupun kemampuan menilai rendah, keinginan pengguna tetap harus dihormati; keluarga tidak otomatis selalu diprioritaskan.</p>
  <p>Pilihan 5 salah karena self-determination tidak hanya diberikan kepada orang dengan kemampuan tanggung jawab penuh. Dukungan harus disesuaikan dengan kondisi pengguna.</p>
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
console.log(`Updated ${updated} explanations for 2016 batch 011-020.`);
