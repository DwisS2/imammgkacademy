import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2013-061', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Melakukan asesmen termasuk “hal yang ingin dilakukan” dan “hal yang bisa dilakukan” oleh pengguna.</strong></p>
  <p>介護過程 adalah alur sistematis agar介護 dilakukan secara ilmiah:アセスメント, 計画, 実践, lalu評価. Jika hasilnya belum sesuai, proses kembali ditinjau.</p>
  <p>Pilihan 3 benar karena saatアセスメント,介護職 harus mengumpulkan informasi tentang keinginan pengguna, kemampuan yang masih ada, kondisi kesehatan, lingkungan, dan dukungan sekitar.</p>
  <p>Pilihan 1 salah karena rencana dibuat setelah mendengar keinginan dan mengumpulkan informasi, bukan sebaliknya.</p>
  <p>Pilihan 2 salah karena kondisi kesehatan pengguna adalah informasi penting dalamアセスメント.</p>
  <p>Pilihan 4 salah karena keinginan本人 tidak boleh langsung dikeluarkan hanya karena ada risiko masalah. Yang perlu dipikirkan adalah cara dukungan agar risiko berkurang.</p>
  <p>Pilihan 5 salah karena meskipun pengguna puas,計画 tetap perlu評価 untuk melihat efektivitas dan fungsi secara keseluruhan.</p>
  <p>Jadi,介護過程 dimulai dari memahami orangnya, bukan langsung membuat rencana.</p>
</section>`],
  ['2013-062', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengamati perubahan ucapan dan perilaku akhir-akhir ini.</strong></p>
  <p>アセスメント adalah tahap mengumpulkan dan menganalisis informasi. Jika jumlah makan tiba-tiba menurun,介護職 harus mencari penyebabnya dulu.</p>
  <p>Pilihan 4 benar karena perubahan ucapan dan perilaku dapat memberi petunjuk penyebab penurunan nafsu makan, misalnya nyeri, depresi, kebingungan, masalah mulut, atau perubahan lingkungan.</p>
  <p>Pilihan 1 salah karena “harus menghabiskan makanan” adalah arahan, bukanアセスメント.</p>
  <p>Pilihan 2 salah karena menjelaskan risiko imun turun bisa penting, tetapi bukan langkah utama pada tahap asesmen.</p>
  <p>Pilihan 3 salah karena membahas経管栄養 terlalu cepat sebelum mengetahui penyebab penurunan makan.</p>
  <p>Pilihan 5 salah karena hanya menunggu tanpa mengumpulkan informasi dapat melewatkan masalah serius.</p>
  <p>Jadi, saat ada perubahan mendadak, jangan langsung memaksa solusi. Kumpulkan informasi dulu.</p>
</section>`],
  ['2013-063', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Pada malam hari dapat排泄 menggunakanポータブルトイレ.</strong></p>
  <p>Tujuan介護 harus ditulis dari sudut pengguna dan berisi keadaan yang ingin dicapai. Bentuk yang baik biasanya memakai ekspresi seperti「できる」.</p>
  <p>Pilihan 1 benar karena menyatakan hasil yang dicapai oleh pengguna: malam hari bisa排泄 diポータブルトイレ.</p>
  <p>Pilihan 2 salah karena「理解させる」berarti介護者 membuat pengguna memahami. Ini berpusat pada介護者, bukan pengguna.</p>
  <p>Pilihan 3 salah karena meletakkanポータブルトイレ di sisi tempat tidur adalah isi dukungan, bukan tujuan.</p>
  <p>Pilihan 4 salah karena「介護をする」adalah tindakan介護者, bukan tujuan pengguna.</p>
  <p>Pilihan 5 salah karena「排泄させない」adalah keinginan介護者 dan bernada memaksa.</p>
  <p>Ingat: 介護目標 sebaiknya menggambarkan apa yang dapat dilakukan pengguna secara aktif.</p>
</section>`],
  ['2013-064', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memeriksa apakah layanan dijalankan sesuai rencana.</strong></p>
  <p>モニタリング adalah tahap memeriksa proses yang sedang berjalan: apakah layanan sesuai rencana, apakah tujuan mulai tercapai, dan apakah pengguna serta keluarga puas.</p>
  <p>Pilihan 1 benar karena mengecek pelaksanaan sesuai計画 adalah intiモニタリング.</p>
  <p>Pilihan 2 salah karena menetapkan tujuan dilakukan pada tahap計画.</p>
  <p>Pilihan 3 salah karena penjelasan kepada pengguna dan keluarga dilakukan sebelum pelaksanaan介護.</p>
  <p>Pilihan 4 salah karena mengumpulkan informasi tentang「できること」adalah tahapアセスメント.</p>
  <p>Pilihan 5 salah karena mengakhiri介護過程 setelah tujuan tercapai termasuk penilaian/keputusan tahap評価, bukan isi utamaモニタリング.</p>
  <p>Jadi,モニタリング berarti “memantau apakah rencana berjalan dan memberi hasil”.</p>
</section>`],
  ['2013-065', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Evaluasi tidak dibandingkan dengan pencapaian pengguna lain.</strong></p>
  <p>評価 dalam介護過程 menilai apakah dukungan efektif untuk pengguna tersebut. Patokannya adalah kondisi, tujuan, reaksi, dan kepuasan pengguna itu sendiri.</p>
  <p>Pilihan 5 benar karena pencapaian tidak dibandingkan dengan pengguna lain. Setiap pengguna punya kondisi dan tujuan berbeda.</p>
  <p>Pilihan 1 salah karena hasil評価 perlu disampaikan juga kepada本人 agar dapat memahami perkembangan dan ikut menentukan langkah berikutnya.</p>
  <p>Pilihan 2 salah karena reaksi pengguna adalah informasi penting dalam評価.</p>
  <p>Pilihan 3 salah karena rencana yang tidak terlaksana pun perlu dievaluasi: mengapa tidak dilakukan, apa hambatannya, dan perlu diubah atau tidak.</p>
  <p>Pilihan 4 salah karena meskipun tujuan tercapai, tetap perlu menilai prosesnya: apa yang berhasil, apakah cara itu efektif, dan apa target berikutnya.</p>
  <p>Jadi,評価 harus individual, objektif, dan menjadi dasar perbaikan rencana.</p>
</section>`],
  ['2013-066', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Di kamar terdapat pakaian dan sampah berserakan, tetapi Nさん tidak mencoba merapikannya.</strong></p>
  <p>客観的情報 adalah fakta yang dapat diamati, tanpa memasukkan kesan, penilaian, atau dugaan dari介護職.</p>
  <p>Pilihan 2 benar karena menyebut fakta: pakaian dan sampah berserakan, dan Nさん tidak merapikan.</p>
  <p>Pilihan 1 salah karena kata「汚い」adalah kesan atau penilaian介護職.</p>
  <p>Pilihan 3 salah karena「ada kemungkinan jatuh」adalah prediksi介護職, bukan fakta observasi langsung.</p>
  <p>Pilihan 4 salah karena Nさん berkata「面倒だ」, bukan「tidak suka merapikan」. Menyimpulkan ia benci merapikan bukan fakta.</p>
  <p>Pilihan 5 salah karena「sepertinya sulit hidup」adalah kesan介護職.</p>
  <p>Tips menulis catatan: tulis apa yang terlihat, terdengar, dan dikatakan. Pisahkan dari pendapat atau analisis.</p>
</section>`],
  ['2013-067', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Berjalan-jalan di dalam fasilitas bersama職員.</strong></p>
  <p>Sさん ingin terus hidup dengan berjalan sebisa mungkin, tetapi memiliki penurunan kekuatan kaki dan risiko jatuh. Tujuan jangka pendeknya adalah tidak jatuh.</p>
  <p>Pilihan 2 benar karena berjalan bersama職員 memenuhi dua hal: menghormati keinginan Sさん untuk berjalan dan mengurangi risiko jatuh.</p>
  <p>Pilihan 1 salah karenaセンサーマット hanya mendeteksi離床, tidak langsung mendukung keinginan berjalan atau melatih kaki.</p>
  <p>Pilihan 3 salah karena langsung memakai kursi roda mengabaikan keinginan本人 dan dapat menurunkan kekuatan kaki lebih lanjut.</p>
  <p>Pilihan 4 salah karenaスリッパ mudah menyebabkan terpeleset atau jatuh.</p>
  <p>Pilihan 5 salah karena tinggal di kamar mengurangi kesempatan berjalan dan mempercepat penurunan筋力.</p>
  <p>Jadi, dukungan yang tepat adalah menjaga keselamatan sambil tetap memberi kesempatan bergerak.</p>
</section>`],
  ['2013-068', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Pengguna adalah pusat dariチームアプローチ.</strong></p>
  <p>チームアプローチ berarti berbagai pihak seperti介護,医療,地域, keluarga, dan relawan bekerja sama untuk memberi layanan yang menyeluruh dan berkualitas.</p>
  <p>Pilihan 4 benar karena semua kerja tim harus berpusat pada keinginan, kondisi, dan kehidupan pengguna.</p>
  <p>Pilihan 1 salah karena setiap anggota perlu memahami peran anggota lain agar kerja sama lancar.</p>
  <p>Pilihan 2 salah karena医療職 tidak selalu memimpin seluruhチーム. Profesi yang memimpin bergantung pada masalah dan bidang dukungan.</p>
  <p>Pilihan 3 salah karena jumlah anggota tim tidak tetap. Disesuaikan dengan kebutuhan pengguna.</p>
  <p>Pilihan 5 salah karenaボランティア juga dapat menjadi anggota tim jika mendukung kehidupan pengguna.</p>
  <p>Jadi, tim bukan berpusat pada profesi, tetapi pada利用者本人.</p>
</section>`],
  ['2013-069', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menguasai keterampilan dasar seperti membaca, menulis, dan berhitung.</strong></p>
  <p>Menurut Havighurst, setiap tahap perkembangan memiliki tugas perkembangan. 児童期 atau masa anak sekolah dasar berkaitan dengan keterampilan dasar belajar dan sosial.</p>
  <p>Pilihan 2 benar karena membaca, menulis, dan berhitung adalah tugas perkembangan khas児童期.</p>
  <p>Pilihan 1 salah karena mengontrol排泄 adalah tugas perkembangan乳幼児期.</p>
  <p>Pilihan 3 salah karena mandiri secara emosional dari orang tua dan orang dewasa lain adalah tugas青年期.</p>
  <p>Pilihan 4 salah karena dasar membedakan baik dan buruk lebih berkaitan dengan masa lebih awal.</p>
  <p>Pilihan 5 salah karena perilaku bertanggung jawab secara sosial adalah tugas青年期.</p>
  <p>Tips mudah: 児童期 = usia sekolah dasar, jadi kata kuncinya membaca, menulis, berhitung, bermain, dan belajar aturan kelompok.</p>
</section>`],
  ['2013-070', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 喪失体験.</strong></p>
  <p>Aさん kehilangan suaminya 3 bulan lalu, lalu mulai mengeluh sulit tidur dan lebih sering berbaring. Perubahan ini paling sesuai dengan pengalaman kehilangan.</p>
  <p>Pilihan 4 benar karena喪失体験 adalah pengalaman kehilangan orang atau hal penting, seperti pasangan, keluarga, teman, peran, atau tempat tinggal, yang dapat mengubah kehidupan dan emosi seseorang.</p>
  <p>Pilihan 1 salah karenaせん妄 adalah gangguan fungsi otak akut yang dapat disertai halusinasi, ilusi, atau kebingungan, biasanya karena penyakit fisik, obat, atau gangguan otak.</p>
  <p>Pilihan 2 salah karena妄想 adalah keyakinan tidak rasional yang sulit dikoreksi meskipun tidak sesuai kenyataan.</p>
  <p>Pilihan 3 salah karena感情失禁 adalah kondisi emosi sulit dikontrol sehingga tiba-tiba menangis atau marah.</p>
  <p>Pilihan 5 salah karena老性自覚 berarti menyadari bahwa diri sudah menjadi tua.</p>
  <p>Jadi, pemicu utama situasi Aさん adalah kehilangan suami, yaitu喪失体験.</p>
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
console.log(`Updated ${updated} explanations for 2013 batch 061-070.`);
