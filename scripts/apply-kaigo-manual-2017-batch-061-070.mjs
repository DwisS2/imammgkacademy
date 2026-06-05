import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2017-061', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memperjelas masalah kehidupan.</strong></p>
  <p>Assessment dalam proses keperawatan berarti mengumpulkan dan menilai informasi sebelum membuat rencana bantuan.</p>
  <p>Tujuannya bukan sekadar mengumpulkan informasi sebanyak mungkin, tetapi memahami apa yang dibutuhkan pengguna dan masalah apa yang muncul dalam kehidupan sehari-harinya.</p>
  <p>Dari proses itu, <strong>生活課題</strong> atau masalah kehidupan pengguna menjadi jelas.</p>
  <p>Jadi pilihan 3 adalah yang paling tepat.</p>
</section>`],
  ['2017-062', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Membuat tujuan sambil berdiskusi dengan pengguna.</strong></p>
  <p>Rencana keperawatan harus berangkat dari keinginan dan kehidupan yang diharapkan oleh pengguna.</p>
  <p>Dalam prinsip dukungan kemandirian, tujuan dibuat agar pengguna bisa mendekati cara hidup yang ia inginkan. Karena itu, diskusi dengan pengguna sangat penting.</p>
  <p>Pilihan 1 salah karena tujuan tidak bisa dipisahkan dari assessment. Assessment dipakai untuk menemukan masalah kehidupan, sedangkan rencana dibuat untuk mengatasinya.</p>
  <p>Pilihan 3 salah karena rencana keperawatan harus sesuai dengan care plan. Kalau tidak dicek, arah bantuannya bisa melenceng dari tujuan utama.</p>
  <p>Pilihan 4 salah karena keinginan keluarga penting untuk didengar, tetapi yang menjadi pusat tetap pengguna sendiri.</p>
  <p>Pilihan 5 salah karena subjek tujuan adalah pengguna, bukan petugas. Rencana harus menunjukkan apa yang akan dicapai oleh pengguna.</p>
</section>`],
  ['2017-063', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Hubungan pertemanan dengan Dさん dapat dipertahankan.</strong></p>
  <p>Cさん mencari Dさん karena merasa kesepian setelah teman dekatnya pindah kamar. Dさん juga mengatakan ingin bertemu Cさん.</p>
  <p>Masalah utama di sini bukan sekadar Cさん berjalan di lorong atau masuk ke kamar orang lain, tetapi hubungan pentingnya dengan Dさん terputus.</p>
  <p>Pilihan 1 kurang tepat karena Cさん memiliki demensia, sehingga memahami alasan perpindahan kamar bisa sulit.</p>
  <p>Pilihan 2 tidak menyelesaikan akar masalah. Berjalan bebas juga bisa mengganggu pengguna lain jika masuk ke kamar mereka.</p>
  <p>Pilihan 3 tidak menghormati perasaan Cさん dan Dさん. Membuat teman baru bukan solusi langsung untuk kehilangan hubungan yang sudah ada.</p>
  <p>Pilihan 4 hanya menargetkan agar Cさん tenang di kamar, tetapi salah satu alasan ia bisa tenang justru karena bisa bertemu Dさん.</p>
  <p>Karena itu, prioritasnya adalah menjaga hubungan Cさん dan Dさん.</p>
</section>`],
  ['2017-064', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Rencana perawatan berikutnya yang dilakukan oleh介護福祉職.</strong></p>
  <p>SOAP adalah cara mencatat proses bantuan secara terstruktur.</p>
  <p><strong>S</strong> adalah Subjective, yaitu keluhan atau perkataan pengguna dan keluarga sebagaimana disampaikan.</p>
  <p><strong>O</strong> adalah Objective, yaitu hal yang dilihat, didengar, atau dialami oleh petugas secara objektif.</p>
  <p><strong>A</strong> adalah Assessment, yaitu penilaian petugas terhadap fakta dan analisis masalah.</p>
  <p><strong>P</strong> adalah Plan, yaitu rencana bantuan berikutnya berdasarkan fakta dan hasil penilaian sebelumnya.</p>
  <p>Jadi P berarti rencana perawatan ke depan, sehingga pilihan 5 benar.</p>
</section>`],
  ['2017-065', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Conference atau konferensi.</strong></p>
  <p>Setelah pengguna diberi penjelasan dan setuju dengan revisi rencana, petugas perlu menyamakan pemahaman di antara sesama介護福祉職.</p>
  <p>Kegiatan untuk membahas informasi dan menyatukan arah bantuan seperti itu disebut <strong>カンファレンス</strong> atau konferensi.</p>
  <p>Informed consent adalah persetujuan setelah mendapat penjelasan. Dalam soal, tahap ini sudah selesai.</p>
  <p>Screening adalah memilah kebutuhan atau calon penerima layanan berdasarkan kriteria tertentu.</p>
  <p>Monitoring adalah memantau kondisi pengguna dan memastikan layanan yang dibutuhkan benar-benar diberikan.</p>
  <p>Intake adalah wawancara atau konsultasi pertama saat mulai menerima pengguna.</p>
  <p>Karena yang ditanya adalah cara menyamakan pemahaman antarpetugas, jawabannya adalah conference.</p>
</section>`],
  ['2017-066', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Berpindah dari kursi roda ke toilet.</strong></p>
  <p>Dalam ICF, informasi dilihat dari sisi fungsi kehidupan, termasuk apa yang dapat dilakukan seseorang dalam aktivitas sehari-hari.</p>
  <p>Yang ditanya adalah <strong>能力</strong>, yaitu aktivitas yang dapat dilakukan oleh Eさん.</p>
  <p>Berpindah dari kursi roda ke toilet adalah aktivitas konkret dalam kehidupan sehari-hari, dan dokter menilai Eさん memungkinkan untuk melakukannya.</p>
  <p>Pilihan 1 sampai 3 lebih menggambarkan fungsi tubuh atau kemampuan gerak dasar, seperti menggenggam, duduk, dan berdiri.</p>
  <p>Pilihan 4 adalah ekspresi perasaan, yaitu “tidak mau memakai popok”. Ini bukan aktivitas dalam kategori kemampuan.</p>
  <p>Karena itu, yang termasuk kemampuan aktivitas adalah pilihan 5.</p>
</section>`],
  ['2017-067', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Bisa buang air di toilet.</strong></p>
  <p>Eさん awalnya mengatakan tidak suka memakai popok. Karena itu, tujuan jangka pendek dibuat agar ia bisa berpindah dari kursi roda ke toilet dan buang air di toilet.</p>
  <p>Setelah latihan berjalan dua minggu, Eさん merasa putus asa dan mengatakan cukup memakai popok saja karena tidak ingin merepotkan orang lain.</p>
  <p>Perkataan seperti ini bisa muncul karena rasa lelah, kecewa, atau perasaan sementara.</p>
  <p>Petugas perlu memahami kebutuhan yang sebenarnya, bukan langsung mengikuti kata-kata yang keluar saat pengguna sedang menyerah.</p>
  <p>Kebutuhan utama Eさん tetap ingin buang air tanpa popok, yaitu bisa melakukan排泄 di toilet.</p>
  <p>Jadi pilihan 2 paling sesuai.</p>
</section>`],
  ['2017-068', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memperoleh identitas diri.</strong></p>
  <p>Menurut teori tahap perkembangan Erikson, setiap masa kehidupan memiliki tugas perkembangan utama.</p>
  <p>Pada masa bayi, tugasnya adalah memperoleh rasa percaya.</p>
  <p>Pada masa kanak-kanak awal, tugasnya adalah otonomi.</p>
  <p>Pada masa kanak-kanak berikutnya, tugasnya adalah inisiatif.</p>
  <p>Pada masa anak sekolah, tugasnya adalah ketekunan atau rasa mampu bekerja.</p>
  <p>Pada masa remaja, tugas utamanya adalah memperoleh <strong>同一性</strong>, yaitu identitas diri.</p>
  <p>Pada masa dewasa awal, tugasnya adalah keintiman. Pada masa dewasa tengah, generativitas. Pada masa lanjut usia, integritas.</p>
  <p>Karena yang ditanya adalah masa remaja, jawabannya adalah identitas diri.</p>
</section>`],
  ['2017-069', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Dalam Undang-Undang Lalu Lintas, orang berusia 75 tahun ke atas yang memperpanjang SIM wajib menjalani tes fungsi kognitif.</strong></p>
  <p>Menurut aturan lalu lintas Jepang, orang berusia 75 tahun ke atas yang ingin memperpanjang SIM wajib menjalani pemeriksaan fungsi kognitif.</p>
  <p>Pilihan 1 salah karena 老人福祉法 tidak secara sederhana menetapkan semua kebijakan untuk usia 70 tahun ke atas.</p>
  <p>Pilihan 2 salah karena peserta asuransi介護保険 golongan kedua adalah usia 40 sampai di bawah 65 tahun, bukan mulai 50 tahun.</p>
  <p>Pilihan 3 salah karena sistem medis lansia tahap akhir atau 後期高齢者医療制度 pada prinsipnya ditujukan untuk usia 75 tahun ke atas, bukan 60 tahun ke atas.</p>
  <p>Pilihan 4 salah karena aturan ketenagakerjaan lansia mewajibkan langkah agar pekerja yang ingin tetap bekerja dapat bekerja sampai usia 65 tahun, bukan 75 tahun.</p>
  <p>Jadi pernyataan yang benar adalah pilihan 5.</p>
</section>`],
  ['2017-070', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Interaksi antara beberapa obat mudah terjadi.</strong></p>
  <p>Banyak lansia memiliki lebih dari satu penyakit, sehingga jumlah obat yang diminum juga sering bertambah.</p>
  <p>Semakin banyak obat yang digunakan, semakin besar kemungkinan terjadinya interaksi antarobat.</p>
  <p>Pilihan 1 kurang tepat karena walaupun fungsi saluran cerna menurun, pengaruhnya terhadap penyerapan obat tidak selalu besar.</p>
  <p>Pilihan 2 salah karena fungsi hati menurun pada lansia, sehingga waktu metabolisme obat cenderung menjadi lebih lama, bukan lebih pendek.</p>
  <p>Pilihan 3 salah karena fungsi ginjal menurun, sehingga pembuangan obat berkurang dan obat lebih mudah menumpuk di tubuh.</p>
  <p>Pilihan 4 salah karena lemak tubuh lansia cenderung meningkat, sehingga obat yang larut dalam lemak justru lebih mudah tersimpan.</p>
  <p>Karena itu, pilihan 5 paling tepat.</p>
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
console.log(`Updated ${updated} explanations for 2017 batch 061-070.`);
