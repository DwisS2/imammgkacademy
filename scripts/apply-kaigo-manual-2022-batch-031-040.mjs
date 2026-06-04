import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2022-031': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Pindah tempat dan mengalihkan topik pembicaraan.</strong></p>
  <p>Kさん memiliki gangguan fungsi otak tingkat tinggi setelah perdarahan otak. Ia sulit mengontrol emosi dan bisa marah dengan suara keras ketika sedang sangat terangsang atau gelisah.</p>
  <p>Dalam keadaan seperti ini, tujuan pertama bukan membahas alasan marah secara mendalam, tetapi membantu suasana menjadi lebih tenang.</p>
  <p>Memindahkan tempat dan mengganti topik dapat memutus rangsangan yang membuatnya makin emosi. Dengan begitu, Kさん bisa lebih mudah kembali tenang.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1, menanyakan alasan secara detail saat ia sedang emosi, bisa membuatnya merasa ditekan dan malah makin marah.</p>
  <p>Pilihan 2, menjelaskan bahwa marah itu tidak baik, terdengar seperti menyalahkan. Saat emosi sedang tinggi, nasihat seperti ini biasanya sulit diterima.</p>
  <p>Pilihan 3, membujuk agar tenang, juga bisa terasa memaksa. Untuk orang yang sulit mengontrol emosi, ajakan langsung seperti ini tidak selalu efektif.</p>
  <p>Pilihan 4, meminta mengikuti jadwal harian, kurang fleksibel. Pada kondisi emosi tidak stabil, petugas perlu menyesuaikan tindakan dengan situasi saat itu.</p>
  <p>Jadi, respons yang paling tepat adalah mengubah tempat atau suasana, lalu mengalihkan pembicaraan agar rangsangan emosinya berkurang.</p>
</section>`,

  '2022-032': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menghargai perawatan yang sudah dilakukan anak laki-laki, lalu menanyakan alasan ia ingin merawat ibunya sampai akhir hayat di rumah.</strong></p>
  <p>Anak laki-laki Kさん sudah berhenti bekerja lebih awal dan selama ini fokus merawat ibunya. Ia tampak lelah, tetapi tetap kuat ingin merawat ibunya di rumah sampai akhir hayat.</p>
  <p>Dalam kondisi seperti ini, petugas tidak boleh langsung menilai keinginannya benar atau salah. Yang penting adalah menerima perasaannya dan memahami alasan di balik keinginan itu.</p>
  <p>Dengan menghargai usaha perawatan yang sudah ia lakukan, hubungan komunikasi menjadi lebih baik. Setelah itu, menanyakan alasan keinginannya dapat membuka jalan untuk mencari solusi bersama.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 hanya menyemangati agar tidak mengubah niat. Ini belum cukup, karena kondisi kelelahan anak laki-laki juga perlu diperhatikan.</p>
  <p>Pilihan 2 langsung mengatakan harapannya tidak bisa diterima karena keinginan Kさん belum jelas. Ini terlalu memutus pembicaraan dan tidak menghargai perasaannya.</p>
  <p>Pilihan 4 langsung menyatakan hidup di rumah sudah batasnya. Ini adalah penilaian sepihak dari petugas.</p>
  <p>Pilihan 5 langsung mengikuti pendapat anak perempuan untuk masuk fasilitas. Ini juga mengabaikan perasaan anak laki-laki dan kondisi keluarga secara menyeluruh.</p>
  <p>Jadi, langkah awal yang paling baik adalah memberi apresiasi, mendengarkan, lalu memahami alasan dan kebutuhan keluarga sebelum menentukan langkah berikutnya.</p>
</section>`,

  '2022-033': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Segera melaporkan garis besarnya secara lisan, lalu membuat laporan tertulis.</strong></p>
  <p>Keluhan dari keluarga pengguna layanan harus ditangani cepat. Karena itu, atasan perlu segera mengetahui garis besar masalahnya.</p>
  <p>Namun, laporan lisan saja sering tidak cukup. Detail bisa terlupa, salah dengar, atau berbeda pemahaman.</p>
  <p>Karena itu, cara yang tepat adalah melaporkan ringkasan secara lisan secepat mungkin, kemudian membuat laporan tertulis yang lebih rinci.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 hanya melaporkan panjang lebar secara lisan. Ini berisiko ada bagian yang terlewat dan tidak meninggalkan catatan resmi.</p>
  <p>Pilihan 3 mengatakan “keluhan seperti biasa”. Ungkapan ini meremehkan keluhan dan dapat membuat masalah sebenarnya tidak dipahami.</p>
  <p>Pilihan 4 menyampaikan kepada rekan kerja karena atasan tampak sibuk. Keluhan tetap harus dilaporkan kepada atasan yang bertanggung jawab.</p>
  <p>Pilihan 5 menunggu sampai besok setelah perasaan tenang. Ini terlambat, dan respons terhadap keluhan keluarga bisa menjadi lambat.</p>
  <p>Jadi, laporan keluhan harus cepat, jelas, dan terdokumentasi.</p>
</section>`,

  '2022-034': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mendorong pengguna layanan ikut serta dan memasukkan keinginannya ke dalam arah perawatan.</strong></p>
  <p>Care conference adalah pertemuan untuk membahas cara dukungan yang lebih baik bagi pengguna layanan. Prinsip dasarnya adalah berpusat pada pengguna layanan.</p>
  <p>Karena perawatan dilakukan untuk kehidupan pengguna layanan, pendapat dan keinginannya perlu didengar secara langsung sejauh memungkinkan.</p>
  <p>Dengan mengajak pengguna layanan ikut serta, rencana perawatan dapat lebih sesuai dengan kebutuhan, harapan, dan cara hidupnya.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 membatasi pembahasan hanya pada dukungan informal. Padahal, dukungan informal seperti keluarga dan tetangga perlu dikombinasikan dengan layanan formal dari tenaga profesional.</p>
  <p>Pilihan 2 menjadikan kritik terhadap perawatan oleh介護福祉職 sebagai pusat pembahasan. Care conference bukan tempat menyalahkan, tetapi tempat mencari dukungan yang lebih baik.</p>
  <p>Pilihan 4 memutuskan dengan suara terbanyak. Perawatan tidak seharusnya ditentukan sekadar mayoritas, tetapi berdasarkan kebutuhan dan keinginan pengguna layanan.</p>
  <p>Pilihan 5 tidak membantah pendapat profesi lain demi menghindari konflik. Kerja tim justru membutuhkan pendapat yang jujur dan saling menghargai.</p>
  <p>Jadi, care conference harus menempatkan pengguna layanan sebagai pusat keputusan.</p>
</section>`,

  '2022-035': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Kamar tidur sebaiknya berada dekat dengan toilet.</strong></p>
  <p>Pada lansia, fungsi tubuh dapat menurun. Misalnya, berjalan menjadi lebih lambat, keseimbangan menurun, dan frekuensi buang air pada malam hari bisa meningkat.</p>
  <p>Jika kamar tidur dekat dengan toilet, jarak berpindah menjadi lebih pendek. Ini mengurangi risiko jatuh dan membuat lansia merasa lebih aman.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 menempatkan kamar tidur di lantai berbeda dari pintu masuk. Naik turun tangga dapat menjadi beban dan meningkatkan risiko kecelakaan.</p>
  <p>Pilihan 3 menyebut kebisingan malam 80 dB atau kurang. Angka 80 dB tetap sangat bising, setara lingkungan yang dapat mengganggu tidur. Untuk tidur, lingkungan harus jauh lebih tenang.</p>
  <p>Pilihan 4 menempatkan tempat tidur tepat di bawah lampu. Saat bangun malam, posisi cahaya dan bayangan bisa mengganggu gerak dan meningkatkan risiko jatuh.</p>
  <p>Pilihan 5 membuat wallpaper dan pegangan tangan berwarna sama. Jika kontrasnya rendah, lansia dengan penglihatan menurun sulit melihat pegangan tangan.</p>
  <p>Jadi, rumah lansia perlu dibuat aman, mudah dipakai, dan mengurangi jarak perpindahan yang berisiko.</p>
</section>`,

  '2022-036': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Papan transfer atau bangku transfer.</strong></p>
  <p>Lさん mengalami cedera pada Th7. Pada kondisi ini, fungsi kedua tungkai terganggu, tetapi fungsi kedua lengan masih dapat digunakan.</p>
  <p>Karena ia dapat hidup mandiri dengan kursi roda, alat bantu yang paling sesuai adalah alat yang membantu berpindah dari kursi roda ke area bak mandi.</p>
  <p>Papan atau bangku transfer diletakkan di antara kursi roda dan bak mandi, sehingga Lさん dapat menggunakan kedua lengan untuk berpindah dengan lebih aman.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1, alat penghilang perbedaan tinggi lantai, tidak menjadi kebutuhan utama karena masalahnya adalah transfer ke bak mandi.</p>
  <p>Pilihan 2, stretcher, dipakai untuk orang yang harus berbaring atau tidak bisa berpindah sendiri. Lさん masih bisa menggunakan lengan untuk berpindah.</p>
  <p>Pilihan 3, alas anti-selip, memang berguna untuk mencegah tergelincir, tetapi tidak membantu proses pindah dari kursi roda ke bak mandi. Bahkan saat transfer, terlalu anti-selip dapat menghambat gerakan geser.</p>
  <p>Pilihan 4, walker empat kaki, tidak sesuai karena fungsi tungkai Lさん tidak dapat diandalkan untuk berjalan.</p>
  <p>Jadi, alat yang paling tepat adalah bangku atau papan transfer untuk mendukung perpindahan mandiri dan aman.</p>
</section>`,

  '2022-037': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mengamati keadaan kotoran telinga.</strong></p>
  <p>Dalam menjaga kebersihan telinga, tugas介護福祉職 yang paling aman adalah mengamati kondisi telinga dan kotoran telinga.</p>
  <p>Jika ada kotoran telinga yang menumpuk atau dicurigai menyumbat, petugas perlu bekerja sama dengan tenaga medis atau menyarankan pemeriksaan THT.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 memasukkan cotton bud sekitar 3 cm. Ini terlalu dalam dan dapat melukai saluran telinga. Pembersihan hanya dilakukan di area dekat pintu masuk telinga.</p>
  <p>Pilihan 3 menarik daun telinga ke arah atas-depan. Untuk melihat bagian dalam lebih mudah, telinga biasanya ditarik sedikit ke belakang, bukan seperti pilihan ini.</p>
  <p>Pilihan 4 melembutkan sumbatan kotoran telinga dengan handuk hangat lalu mengeluarkannya. Sumbatan kotoran telinga membutuhkan penanganan tenaga profesional.</p>
  <p>Pilihan 5 membersihkan kotoran telinga setiap hari dengan alat korek telinga. Ini terlalu sering dan dapat melukai telinga.</p>
  <p>Jadi,介護福祉職 perlu mengamati, menjaga kebersihan secara aman, dan menghubungkan ke tenaga medis bila ada masalah.</p>
</section>`,

  '2022-038': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menyikat dengan menggerakkan sikat gigi sedikit demi sedikit.</strong></p>
  <p>Pada perawatan mulut menggunakan sikat gigi, gerakan kecil dan perlahan lebih efektif untuk membersihkan sela gigi dan batas antara gigi dengan gusi.</p>
  <p>Gerakan kecil juga mengurangi risiko melukai gusi, terutama pada lansia yang gigi dan gusinya lebih mudah rusak.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 menganjurkan bulu sikat yang keras. Pada lansia, enamel gigi bisa melemah, sehingga sikat keras dapat merusak gigi dan gusi.</p>
  <p>Pilihan 2 menyikat dengan tenaga kuat. Ini dapat menyebabkan luka pada gusi dan permukaan gigi.</p>
  <p>Pilihan 3 menghindari menyikat batas gigi dan gusi. Justru area ini penting dibersihkan untuk menjaga kesehatan gusi.</p>
  <p>Pilihan 5 menyimpan sikat gigi dengan bagian gagang di atas. Setelah dipakai, bagian kepala sikat harus dikeringkan dengan baik agar tidak mudah menjadi tempat jamur atau bakteri.</p>
  <p>Jadi, sikat gigi sebaiknya lembut, gerakannya kecil, dan dilakukan dengan tekanan yang tidak berlebihan.</p>
</section>`,

  '2022-039': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Saat memasukkan lengan kanan ke lengan baju, topang lengan bawah dari bawah.</strong></p>
  <p>Mさん memiliki hemiplegia kanan dan kontraktur fleksi pada lengan kanan. Selain itu, bahu kiri mulai terasa nyeri, sehingga ia membutuhkan bantuan memakai dan melepas baju luar.</p>
  <p>Saat membantu sisi yang lumpuh atau kaku, petugas harus melindungi sendi dan tidak menarik secara paksa.</p>
  <p>Karena itu, saat memasukkan siku kanan ke lengan baju, lengan bawah perlu ditopang dari bawah agar posisi sendi stabil dan nyeri berkurang.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 melepas baju dari lengan kanan terlebih dahulu. Prinsipnya, saat melepas baju, lepaskan dulu dari sisi yang sehat, yaitu sisi kiri.</p>
  <p>Pilihan 2 menggenggam pergelangan tangan kanan dengan kuat. Menggenggam kuat bisa menimbulkan nyeri. Lebih aman menopang dari bawah.</p>
  <p>Pilihan 3 menggerakkan siku kanan dengan cepat. Gerakan cepat dapat menyebabkan nyeri, cedera, atau dislokasi.</p>
  <p>Pilihan 5 memilih pakaian model pullover. Untuk orang dengan kontraktur dan nyeri, pakaian depan terbuka lebih mudah dan lebih ringan bebannya.</p>
  <p>Jadi, bantuan berpakaian harus mengikuti prinsip aman: sisi lumpuh dilindungi, sendi ditopang, dan gerakan dilakukan perlahan.</p>
</section>`,

  '2022-040': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Membersihkan langit-langit mulut dari bagian dalam ke arah depan.</strong></p>
  <p>Pada pengguna layanan yang mendapat nutrisi melalui selang, perawatan mulut tetap penting. Mulut yang tidak dipakai makan tetap bisa kotor dan kering.</p>
  <p>Saat membersihkan langit-langit mulut, arah gerakan sebaiknya dari bagian dalam ke depan. Tujuannya agar kotoran tidak terdorong ke tenggorokan.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 menggunakan spons dengan banyak air. Ini berbahaya karena air dapat masuk ke jalan napas dan menyebabkan aspirasi.</p>
  <p>Pilihan 3 melakukan perawatan mulut segera setelah nutrisi dimasukkan. Rangsangan pada mulut dapat memicu muntah atau refluks, lalu meningkatkan risiko aspirasi.</p>
  <p>Pilihan 4 mengakhiri dengan membuat mulut kering. Mulut yang kering membuat bakteri mudah berkembang dan memperburuk bau mulut, karies, serta masalah gusi.</p>
  <p>Pilihan 5 menghindari perawatan mulut saat perut kosong. Justru perawatan mulut lebih aman dilakukan sebelum pemberian nutrisi atau setelah menunggu cukup lama setelah pemberian nutrisi.</p>
  <p>Jadi, perawatan mulut pada pengguna nutrisi enteral harus memperhatikan arah pembersihan, jumlah air, dan waktu pelaksanaan agar tidak terjadi aspirasi.</p>
</section>`
};

let updated = 0;
for (const q of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, q.id)) {
    q.explanationHtml = explanations[q.id];
    updated++;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Expected ${Object.keys(explanations).length} updates, got ${updated}`);
}

fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
console.log(`Updated ${updated} explanations for 2022 batch 031-040.`);
