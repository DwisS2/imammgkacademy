import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2015-021', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Lengan atas dapat bergerak bebas, sehingga dapat bergerak dengan kursi roda.</strong></p>
  <p>Dalam ICF, 心身機能・身体構造 berarti fungsi tubuh dan struktur tubuh.</p>
  <p>活動 berarti pelaksanaan aktivitas oleh orang tersebut, misalnya bergerak, makan, berpakaian, atau berpindah tempat.</p>
  <p>Pilihan 2 menunjukkan hubungan keduanya: lengan atas masih dapat digerakkan bebas adalah 心身機能・身体構造.</p>
  <p>Karena fungsi lengan masih baik, Dさん dapat bergerak memakai kursi roda. Ini adalah 活動.</p>
  <p>Pilihan 1 menghubungkan penggunaan kursi roda dengan berhenti bekerja; berhenti bekerja lebih dekat ke制限参加 atau participation restriction.</p>
  <p>Pilihan 3 menghubungkan barrier-free di pintu masuk sebagai環境因子 dengan bisa keluar sendiri sebagai活動.</p>
  <p>Pilihan 4 menghubungkan kesenangan bersepeda sebagai個人因子 dengan persiapan ikut wheelchair marathon sebagai参加.</p>
  <p>Pilihan 5 menghubungkan spinal cord injury sebagai健康状態 dengan kesulitan kontrol buang air kecil sebagai心身機能.</p>
</section>`],
  ['2015-022', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Berdasarkan usia, mempertimbangkan zaman yang ia jalani dan mendengarkan pengalaman hidupnya.</strong></p>
  <p>個別性・多様性 berarti melihat orang sebagai individu, bukan hanya berdasarkan stereotip.</p>
  <p>Usia dapat memberi petunjuk tentang zaman, budaya, pengalaman sosial, dan nilai hidup yang pernah dialami seseorang.</p>
  <p>Namun yang penting bukan menebak sepihak, melainkan mendengarkan cerita pengalaman hidup orang tersebut.</p>
  <p>Pilihan 1 salah karena warna dan desain pakaian tidak boleh ditentukan hanya dari jenis kelamin.</p>
  <p>Pilihan 3 salah karena adanya disabilitas tidak otomatis berarti orang harus tinggal di fasilitas.</p>
  <p>Pilihan 4 salah karena karakter seseorang tidak dapat dinilai hanya dari susunan keluarga.</p>
  <p>Pilihan 5 salah karena isi rekreasi sebaiknya berdasarkan minat, riwayat hidup, dan kebutuhan, bukan hanya pendapatan.</p>
</section>`],
  ['2015-023', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Penerima障害基礎年金 yang memiliki anak di bawah 18 tahun mendapat tambahan sesuai jumlah anak.</strong></p>
  <p>障害基礎年金 adalah pensiun dasar untuk orang yang memenuhi syarat disabilitas tertentu.</p>
  <p>Jika penerima memiliki anak yang memenuhi syarat, misalnya anak di bawah 18 tahun, ada加算 atau tambahan berdasarkan jumlah anak.</p>
  <p>Pilihan 1 salah karena untuk disabilitas sebelum usia 20 tahun, ada pembatasan berdasarkan penghasilan本人 karena belum membayar iuran pensiun sendiri.</p>
  <p>Pilihan 2 salah karena tidak semua penyandang disabilitas usia 20 tahun ke atas otomatis menerima hanya dengan mengajukan. Ada syarat waktu pemeriksaan pertama, tingkat disabilitas, dan status iuran.</p>
  <p>Pilihan 3 salah karena特別障害給付金 ditujukan untuk kasus tertentu yang tidak menerima障害基礎年金 karena dahulu tidak ikut国民年金 secara任意, bukan tambahan jika uang pensiun tidak cukup.</p>
  <p>Pilihan 4 salah karena jumlah pembayaran berbeda menurut tingkat disabilitas, misalnya kelas 1 dan kelas 2.</p>
</section>`],
  ['2015-024', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Staf yang bertanggung jawab pada unit ditempatkan tetap untuk jangka waktu tertentu.</strong></p>
  <p>ユニットケア adalah perawatan dalam kelompok kecil yang menghargai kebiasaan hidup dan rasa "rumah" bagi pengguna.</p>
  <p>Unit biasanya terdiri dari sekitar 10 orang, bukan kelompok besar.</p>
  <p>Agar pengguna merasa aman dan staf mengenal kebiasaan masing-masing orang, staf unit sebaiknya tidak sering berganti.</p>
  <p>Karena itu, penempatan staf tetap selama periode tertentu sesuai dengan prinsipユニットケア.</p>
  <p>Pilihan 1 salah karena kamar pada unit care pada prinsipnya individual room, bukan 4 orang atau lebih satu kamar.</p>
  <p>Pilihan 2 salah karena satu unit sekitar 10 orang, bukan sekitar 20 orang.</p>
  <p>Pilihan 3 salah karena hubungan sosial pengguna tidak harus dibatasi hanya dalam unit yang sama.</p>
  <p>Pilihan 4 salah karena kamar biasanya disusun mengelilingi shared living space, bukan berjajar menghadap koridor seperti institusi besar.</p>
</section>`],
  ['2015-025', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Membuat訪問介護計画 berdasarkan居宅サービス計画.</strong></p>
  <p>サービス提供責任者 adalah orang kunci dalam layanan訪問介護.</p>
  <p>Ia menyusun訪問介護計画 berdasarkan居宅サービス計画 yang dibuat oleh care manager.</p>
  <p>Ia juga menjelaskan rencana, mengatur home helper, memantau pelaksanaan訪問介護, dan memberi arahan teknis kepada staf.</p>
  <p>Pilihan 1 adalah tugas care manager, yaitu melakukan monitoring dan kunjungan berkala.</p>
  <p>Pilihan 2 salah karena perubahan居宅サービス計画 dilakukan oleh介護支援専門員, bukanサービス提供責任者.</p>
  <p>Pilihan 4 salah karena service担当者会議 dipanggil atau dikoordinasikan oleh care manager, meskipunサービス提供責任者 dapat ikut hadir.</p>
  <p>Pilihan 5 juga tugas care manager karena mencakup monitoring layanan介護 lain yang dipakai pengguna.</p>
</section>`],
  ['2015-026', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 地域包括支援センター.</strong></p>
  <p>地域包括支援センター adalah pusat dukungan komprehensif untuk lansia di daerah.</p>
  <p>Salah satu perannya adalah権利擁護, termasuk pencegahan dan respons terhadap elder abuse.</p>
  <p>Karena itu, lembaga ini menjadi pusat dalam membangun jaringan pencegahan虐待高齢者 di地域.</p>
  <p>福祉事務所 memang menangani berbagai urusan kesejahteraan, tetapi bukan pusat utama jaringan pencegahan elder abuse.</p>
  <p>老人福祉施設 dapat menjadi bagian dari jaringan, tetapi tidak menjadi pusat jaringan daerah karena fasilitas adalah penyedia layanan.</p>
  <p>民生委員協議会 dapat membantu menemukan masalah di komunitas, tetapi bukan pusat resmi jaringan pencegahan虐待.</p>
  <p>警察署 penting ketika ada risiko kejahatan atau keselamatan, tetapi posisinya sebagai anggota jaringan, bukan pusat koordinasi utama.</p>
</section>`],
  ['2015-027', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Berbagi masalah atau課題.</strong></p>
  <p>Self-help group adalah自助グループ, yaitu kelompok orang yang memiliki pengalaman, penyakit, masalah, atau kesulitan yang sama.</p>
  <p>Tujuannya adalah saling berbagi pengalaman, perasaan, kesulitan, dan cara menghadapi masalah.</p>
  <p>Dalam kelompok ini, anggota berada pada posisi setara.</p>
  <p>Fokusnya bukan satu ahli memberi layanan kepada peserta, tetapi peserta saling mendukung.</p>
  <p>Pilihan 1 adalah bimbingan pengelolaan療養, lebih cocok dilakukan tenaga medis atau profesional.</p>
  <p>Pilihan 2 adalah pemberian pengetahuan profesional, bukan tujuan utama self-help group.</p>
  <p>Pilihan 3 adalah membuat alat bantu mandiri, bukan inti self-help group.</p>
  <p>Pilihan 4 adalah fungsi layanan dukungan kerja, bukan self-help group.</p>
</section>`],
  ['2015-028', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mewakili kebutuhan pengguna layanan.</strong></p>
  <p>Eさん sering memanggil staf pada malam hari, tetapi saat staf datang ia mengatakan tidak apa-apa.</p>
  <p>F介護福祉職 tidak langsung menilai perilaku itu sebagai gangguan, tetapi mendengarkan makna dan perasaan di baliknya.</p>
  <p>Eさん sebenarnya merasa berat saat malam, memikirkan masa depan, lalu ingin memanggil seseorang, tetapi tidak bisa mengatakannya ketika staf datang.</p>
  <p>Dengan persetujuan Eさん, F介護福祉職 menyampaikan isi dan makna perasaan itu kepada staf lain dalam rapat.</p>
  <p>Ini adalah代弁, yaitu menyampaikan kebutuhan atau perasaan pengguna layanan yang sulit ia ungkapkan sendiri.</p>
  <p>Karena itu, makna tindakan F介護福祉職 adalah利用者ニーズの代弁.</p>
  <p>Privacy tetap penting karena dilakukan dengan persetujuan Eさん, tetapi inti tindakan dalam soal adalah mewakili kebutuhan.</p>
</section>`],
  ['2015-029', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Saat turun di slope curam, kursi roda dibuat menghadap belakang.</strong></p>
  <p>Saat menuruni ramp atau slope yang curam, kursi roda lebih aman diturunkan dengan posisi mundur.</p>
  <p>Dengan cara ini,介護福祉職 dapat menahan berat kursi roda dari belakang dan mencegah pengguna jatuh ke depan.</p>
  <p>Pilihan 1 salah karena pemeriksaan kursi roda harus dilakukan setiap sebelum digunakan, bukan hanya saat staf ingat.</p>
  <p>Pilihan 2 salah karena menurunkan tekanan udara ban justru dapat membuat rem tidak bekerja baik dan merusak roda.</p>
  <p>Pilihan 3 sangat berbahaya karena mendorong dua kursi roda sekaligus meningkatkan risiko jatuh atau kehilangan kontrol.</p>
  <p>Pilihan 4 salah karena mengoperasikan kursi roda dengan satu tangan tidak aman. Pintu sebaiknya dibuka atau ditahan terlebih dahulu dengan cara aman.</p>
</section>`],
  ['2015-030', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Taman atau halaman.</strong></p>
  <p>Soal ini memakai survei Cabinet Office tahun 2010 tentang rumah dan lingkungan hidup lansia.</p>
  <p>Pada jawaban tentang kecelakaan jatuh di rumah, tempat paling banyak adalah庭 atau halaman/taman.</p>
  <p>Banyak orang membayangkan jatuh pada lansia selalu terjadi di kamar mandi, toilet, atau ruang tamu.</p>
  <p>Namun survei ini対象nya lansia 60 tahun ke atas secara luas, bukan hanya orang dengan介護度 tinggi.</p>
  <p>Di halaman, permukaan tanah bisa tidak rata, ada batu, tanaman, tangga kecil, atau hambatan lain.</p>
  <p>Karena itu, halaman menjadi tempat yang paling banyak dilaporkan dalam survei tersebut.</p>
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
console.log(`Updated ${updated} explanations for 2015 batch 021-030.`);
