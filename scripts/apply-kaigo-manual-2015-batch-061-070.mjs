import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2015-061', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Tidak menilai hanya dari satu informasi.</strong></p>
  <p>Assessment adalah proses mengumpulkan, menganalisis, dan menyusun informasi untuk memahami keadaan pengguna layanan.</p>
  <p>Dalam assessment, kita tidak boleh menyimpulkan hanya dari satu informasi.</p>
  <p>Perlu melihat kemampuan yang masih ada, kesulitan, keinginan, informasi dari keluarga, informasi dari profesi lain, dan kondisi lingkungan.</p>
  <p>Pilihan 1 salah karena aktivitas yang saat ini bisa dilakukan justru harus dianalisis sebagai strength.</p>
  <p>Pilihan 2 salah karena aktivitas yang mungkin bisa dilakukan ke depan juga perlu diprediksi untuk membuat rencana dukungan.</p>
  <p>Pilihan 3 salah karena hal yang tidak disukai pengguna tetap perlu dipertimbangkan jika berkaitan dengan masalah yang harus diselesaikan, tentu dengan penjelasan yang hati-hati.</p>
  <p>Pilihan 4 salah karena informasi dari profesi lain penting untuk memahami masalah secara objektif dan menyeluruh.</p>
</section>`],
  ['2015-062', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Ada kecemasan terhadap jatuh.</strong></p>
  <p>Bさん tinggal di lantai 3 tanpa elevator dan pernah jatuh 5 tahun lalu, tetapi saat ini tidak ada masalah berjalan.</p>
  <p>Masalah yang sedang membuat kehidupannya berubah adalah rasa takut jatuh.</p>
  <p>Karena takut jatuh, ia mulai jarang keluar rumah meskipun sebelumnya sosial.</p>
  <p>Jadi prioritas課題 adalah mengurangi kecemasan terhadap jatuh.</p>
  <p>Pilihan 1 bukan prioritas karena soal tidak mengatakan Bさん kesulitan langsung karena tidak ada elevator.</p>
  <p>Pilihan 3 juga bukan prioritas karena hidup sendiri belum disebut sebagai masalah utama.</p>
  <p>Pilihan 4 tidak menjadi prioritas karena riwayat operasi ada, tetapi sekarang berjalan tidak bermasalah.</p>
  <p>Pilihan 5 memang masalah, tetapi penyebabnya adalah takut jatuh. Jika rasa takut ini berkurang, kesempatan keluar kemungkinan meningkat.</p>
</section>`],
  ['2015-063', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Dさん dan Cさん dapat menghabiskan waktu dengan tenang.</strong></p>
  <p>Cさん mengalami delusi barang dicuri, dan Dさん menjadi sasaran tuduhan.</p>
  <p>Dalam demensia, tujuan介護 tidak realistis jika langsung ingin menghilangkan semua BPSD.</p>
  <p>Tujuan yang lebih tepat adalah membuat hubungan dan situasi menjadi lebih tenang, termasuk saat Dさん datang berkunjung.</p>
  <p>Pilihan 1 terlalu umum dan sulit dijadikan tujuan介護 yang konkret karena BPSD berkaitan dengan demensia.</p>
  <p>Pilihan 2 salah karena mencoba membuktikan Dさん tidak bersalah bisa terasa menyangkal dunia Cさん dan memperburuk ketegangan.</p>
  <p>Pilihan 4 salah karena membuat Cさん memahami penjelasan tidak realistis sebagai tujuan utama pada Alzheimer yang sedang berkembang.</p>
  <p>Pilihan 5 salah karena sedasi dengan obat adalah keputusan medis, bukan tujuan介護福祉職.</p>
</section>`],
  ['2015-064', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Merencanakan cara untuk menyelesaikan生活課題.</strong></p>
  <p>介護計画 adalah rencana dukungan untuk menyelesaikan masalah kehidupan pengguna layanan.</p>
  <p>Rencana harus berdasarkan assessment, kebutuhan pengguna, kemampuan yang masih ada, dan tujuan yang realistis.</p>
  <p>Pilihan 2 salah karena meskipun suatu cara terlihat efektif, assessment tetap perlu dilakukan dan rencana harus dievaluasi.</p>
  <p>Pilihan 3 salah karena介護計画 justru berpusat pada dukungan kehidupan sehari-hari.</p>
  <p>Pilihan 4 salah karena pengalaman sukses masa lalu boleh dijadikan referensi, tetapi tidak boleh diterapkan begitu saja tanpa menyesuaikan individu saat ini.</p>
  <p>Pilihan 5 salah karena target harus realistis dan dapat dicapai. Tujuan yang tidak mungkin bukan tujuan yang baik dalam介護計画.</p>
</section>`],
  ['2015-065', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Perlu memastikan latar belakang mengapa Eさん berteriak.</strong></p>
  <p>Assessment tidak hanya melihat perilaku di permukaan.</p>
  <p>Eさん biasanya diajak menjemur pakaian bersama, tetapi kali ini berulang kali berteriak "kenapa saya harus melakukan itu".</p>
  <p>介護福祉職 perlu mencari alasan di balik perubahan itu.</p>
  <p>Mungkin Eさん lelah, tidak memahami tujuan kegiatan, merasa dipaksa, sakit, atau ada perubahan emosi.</p>
  <p>Pilihan 1 terlalu cepat karena tidak cukup dasar untuk segera meminta diagnosis demensia.</p>
  <p>Pilihan 2 hanya mengatasi suara agar tidak terdengar, bukan memahami masalah pengguna.</p>
  <p>Pilihan 4 salah karena rencana tidak boleh dipaksakan hanya karena sudah ditentukan.</p>
  <p>Pilihan 5 belum tentu tepat karena sebelum meminta keluarga menyemangati, perlu memahami penyebab perilaku dulu.</p>
</section>`],
  ['2015-066', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 介護福祉職.</strong></p>
  <p>Evaluasi dalam介護過程 dilakukan untuk menilai apakah bantuan yang diberikan berjalan sesuai tujuan.</p>
  <p>Yang bertanggung jawab melaksanakan evaluasi adalah profesi yang memberikan layanan介護, yaitu介護福祉職.</p>
  <p>Pengguna layanan dan keluarga tentu perlu didengar pendapatnya.</p>
  <p>Tenaga medis dan lembaga administrasi juga bisa memberi informasi atau dukungan sesuai perannya.</p>
  <p>Namun tanggung jawab utama terhadap evaluasi介護過程 berada pada介護福祉職 yang menjalankan proses bantuan.</p>
</section>`],
  ['2015-067', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mendengar pemikiran Fさん.</strong></p>
  <p>主観的情報 adalah informasi berdasarkan perasaan, pendapat, keluhan, atau keinginan orang tersebut.</p>
  <p>Untuk mendapatkan informasi subjektif dari Fさん, cara paling tepat adalah bertanya langsung tentang pikirannya.</p>
  <p>Pilihan 1 adalah informasi objektif karena berat badan berupa angka.</p>
  <p>Pilihan 3 juga objektif karena jumlah makanan yang dimakan dapat diamati atau dicatat.</p>
  <p>Pilihan 4 adalah dugaan subjektif dari home helper, bukan informasi subjektif Fさん.</p>
  <p>Pilihan 5 adalah informasi tentang dukungan keluarga dari sudut orang lain, bukan pemikiran Fさん sendiri.</p>
  <p>Dalam介護過程, suara本人 penting agar rencana tidak hanya berdasarkan pengamatan luar.</p>
</section>`],
  ['2015-068', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Melaporkan pikiran本人 dan keluarga dalam care conference.</strong></p>
  <p>Dalam team approach, home helper adalah profesi yang sering melihat kehidupan pengguna dan keluarga secara langsung.</p>
  <p>Karena itu, perannya penting untuk menyampaikan perubahan kondisi, keluhan, dan pikiran本人 serta keluarga kepada tim.</p>
  <p>Dalam kasus ini, anak perempuan Fさん mengatakan ada masalah makanan, nyeri pinggang saat membantu, dan mulai memikirkan施設入所.</p>
  <p>Informasi seperti ini perlu dibawa ke care conference agar seluruh tim dapat mempertimbangkan rencana dukungan.</p>
  <p>Pilihan 1 salah karena perubahan service plan dilakukan oleh care manager, bukan home helper sendiri.</p>
  <p>Pilihan 2 salah karena belum ada keinginan本人 untuk masuk fasilitas, dan home helper tidak langsung mewakili prosedur入所.</p>
  <p>Pilihan 3 terlalu jauh karena meminta estimasi renovasi adalah langkah yang perlu dibahas tim lebih dulu.</p>
  <p>Pilihan 5 salah karena care conference membahas pengguna dan keluarga, bukan nyeri pinggang home helper. Jika yang dibahas nyeri pinggang keluarga karena介護, itu baru relevan.</p>
</section>`],
  ['2015-069', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Preoperational stage atau前操作期.</strong></p>
  <p>A君 bermain balok sebagai pesawat. Ini menunjukkan kemampuan simbolik, yaitu benda dipakai sebagai lambang benda lain.</p>
  <p>Namun ketika jus 150 ml dimasukkan ke gelas berbeda bentuk, A君 merasa jumlah B君 lebih banyak.</p>
  <p>Ini menunjukkan belum kuatnya konsep conservation, yaitu memahami bahwa jumlah tetap sama walaupun bentuk wadah berubah.</p>
  <p>Menurut Piaget, kondisi ini sesuai dengan前操作期, sekitar usia 2 sampai 6 tahun.</p>
  <p>感覚運動期 adalah usia 0 sampai 2 tahun, ketika anak belajar melalui gerak dan indera.</p>
  <p>具体的操作期 adalah sekitar 6 sampai 11 tahun, saat anak mulai memahami conservation dan berpikir lebih logis untuk benda konkret.</p>
  <p>形式的操作期 adalah mulai sekitar 11 tahun, ketika anak dapat berpikir abstrak dan membuat hipotesis.</p>
  <p>再接近期 bukan tahap perkembangan kognitif Piaget.</p>
</section>`],
  ['2015-070', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Aktivitas produktif mencakup self-care.</strong></p>
  <p>Productive aging adalah konsep bahwa lansia tetap dapat hidup aktif, bermakna, dan berkontribusi sesuai kemampuannya.</p>
  <p>Konsep ini dikemukakan oleh Robert N. Butler, bukan Baltes.</p>
  <p>Produktif di sini tidak hanya berarti bekerja dan menghasilkan uang.</p>
  <p>Aktivitas seperti menjaga kesehatan diri, self-care, aktivitas keluarga, sukarela, belajar, dan partisipasi sosial juga termasuk.</p>
  <p>Pilihan 2 salah karena tujuan productive aging bukan semata kemandirian ekonomi.</p>
  <p>Pilihan 3 salah karena productive aging justru melawan ageism, yaitu prasangka dan diskriminasi terhadap lansia.</p>
  <p>Pilihan 4 salah karena productive aging berkaitan dengan subjective well-being; partisipasi dan rasa bermakna dapat memengaruhi kebahagiaan subjektif.</p>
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
console.log(`Updated ${updated} explanations for 2015 batch 061-070.`);
