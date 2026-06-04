import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2022-051': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menganjurkan berjalan-jalan.</strong></p>
  <p>Pada lansia, aktivitas fisik yang menurun dapat menyebabkan gerakan usus menjadi lambat. Hal ini mudah menimbulkan konstipasi.</p>
  <p>Berjalan-jalan membantu merangsang gerakan usus secara alami. Karena itu, jalan kaki adalah dukungan yang sesuai untuk mendorong buang air besar alami.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 melewatkan sarapan. Sarapan justru membantu merangsang gerakan usus setelah bangun pagi.</p>
  <p>Pilihan 2 mengurangi minyak. Lemak atau minyak dalam jumlah tepat dapat membantu melumasi usus dan mempermudah keluarnya feses.</p>
  <p>Pilihan 4 mendinginkan pinggang. Untuk membantu gerakan usus, perut atau pinggang lebih baik dijaga hangat, bukan didinginkan.</p>
  <p>Pilihan 5 duduk di toilet sebelum tidur. Waktu yang lebih efektif adalah setelah sarapan, karena refleks buang air besar biasanya lebih mudah muncul.</p>
  <p>Jadi, untuk konstipasi pada lansia, bantu dengan pola makan teratur, cukup cairan, serat, aktivitas fisik, dan kebiasaan toilet setelah makan.</p>
</section>`,

  '2022-052': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menyalakan lampu toilet dan membiarkan pintunya terbuka.</strong></p>
  <p>Ini adalah kasus inkontinensia urine fungsional karena penurunan fungsi kognitif. Masalah utamanya bukan kandung kemih, tetapi pengguna layanan tidak mengenali atau tidak menemukan toilet pada malam hari.</p>
  <p>Jika toilet dibuat lebih mudah terlihat dengan lampu menyala dan pintu terbuka, pengguna layanan lebih mudah memahami lokasi toilet.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 latihan mengangkat kaki lebih cocok jika penyebabnya masalah gerak, bukan penurunan kognitif seperti pada soal.</p>
  <p>Pilihan 2 mengganti karet celana menjadi longgar cocok jika masalahnya sulit melepas celana, tetapi soal tidak menunjukkan hal itu.</p>
  <p>Pilihan 3 latihan kandung kemih lebih sesuai untuk inkontinensia urgensi, yaitu tidak mampu menahan rasa ingin buang air kecil.</p>
  <p>Pilihan 4 melarang masuk ke tempat tertentu tidak menyelesaikan masalah, karena ia tetap belum tahu toilet berada di mana.</p>
  <p>Jadi, pada inkontinensia fungsional karena demensia atau penurunan kognitif, lingkungan harus dibuat mudah dikenali.</p>
</section>`,

  '2022-053': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menyediakan tempat di dalam lemari untuk meletakkan pakaian kotor.</strong></p>
  <p>Pengguna layanan dengan demensia yang menyembunyikan pakaian kotor tidak selalu berniat buruk. Sering kali itu adalah tindakan untuk menjaga harga diri karena merasa malu.</p>
  <p>Karena itu, respons yang baik bukan memarahi atau melarang keras, tetapi menyesuaikan lingkungan agar perilakunya tetap bisa ditangani dengan aman dan bermartabat.</p>
  <p>Menyediakan tempat khusus untuk pakaian kotor di lemari membuat petugas dapat mengambil dan mencuci pakaian dengan lebih mudah tanpa mempermalukan pengguna layanan.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 menempel tulisan larangan di lemari dapat mempermalukan dan melukai harga diri.</p>
  <p>Pilihan 3 mengawasi dari dekat saat ke toilet terasa seperti memata-matai, sehingga melukai rasa malu dan martabat.</p>
  <p>Pilihan 4 menyarankan pakaian terusan dapat membatasi kemampuan melepas pakaian sendiri dan dapat termasuk pembatasan fisik.</p>
  <p>Pilihan 5 menegur setiap kali melihat perilaku itu dapat membuat pengguna layanan bingung, defensif, atau makin menutupi perilakunya.</p>
  <p>Jadi, dukungan pada demensia perlu memahami alasan di balik perilaku dan menjaga harga diri pengguna layanan.</p>
</section>`,

  '2022-054': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memiliki efek membunuh atau mengurangi kuman pada pakaian.</strong></p>
  <p>Natrium hipoklorit adalah bahan utama pemutih klorin. Bahan ini memiliki efek oksidasi yang kuat dan dapat digunakan untuk desinfeksi pada benda atau pakaian tertentu.</p>
  <p>Karena itu, pemutih pakaian berbahan natrium hipoklorit dapat memberi efek disinfeksi pada pakaian.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 dapat digunakan untuk semua pakaian putih. Ini salah, karena beberapa bahan seperti sutra atau bahan tertentu bisa rusak, dan bagian logam bisa berkarat atau berubah warna.</p>
  <p>Pilihan 2 cocok untuk pakaian bermotif atau berwarna. Pemutih klorin dapat menyebabkan warna luntur, sehingga untuk pakaian berwarna biasanya lebih sesuai pemutih oksigen.</p>
  <p>Pilihan 3 diencerkan dengan air panas. Natrium hipoklorit lemah terhadap panas dan efektivitasnya dapat menurun.</p>
  <p>Pilihan 4 cocok untuk desinfeksi tangan. Ini berbahaya karena bersifat kuat dan dapat merusak kulit. Untuk tangan gunakan bahan yang memang ditujukan untuk kulit.</p>
  <p>Jadi, natrium hipoklorit efektif untuk disinfeksi benda atau pakaian tertentu, tetapi harus digunakan sesuai bahan, konsentrasi, suhu, dan aturan keamanan.</p>
</section>`,

  '2022-055': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Matsuri-nui atau jahitan sembunyi untuk kelim.</strong></p>
  <p>Untuk menaikkan ujung celana, jahitan yang ideal adalah jahitan yang tidak terlihat jelas dari bagian luar.</p>
  <p>Matsuri-nui adalah teknik jahit tangan yang sering dipakai untuk kelim karena jahitannya dibuat kecil dan hampir tidak tampak dari sisi luar kain.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 nami-nui adalah jahitan jelujur dasar. Mudah terlihat, sehingga kurang cocok untuk kelim yang ingin rapi dari luar.</p>
  <p>Pilihan 2 han-gaeshi-nui atau setengah tusuk balik kuat, tetapi jahitannya lebih terlihat.</p>
  <p>Pilihan 3 hon-gaeshi-nui atau tusuk balik penuh sangat kuat seperti jahitan mesin, tetapi bukan pilihan utama untuk kelim yang tidak ingin terlihat.</p>
  <p>Pilihan 4 ko-no-ji-nui sering dipakai untuk menutup lubang jahitan atau menyatukan sisi kain secara rapi, tetapi bukan teknik standar untuk ujung celana agar jahitan tidak tampak.</p>
  <p>Jadi, untuk kelim celana yang tampak rapi dari luar, gunakan matsuri-nui.</p>
</section>`,

  '2022-056': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Untuk mencegah kerutan, tarik dan rapikan sudut seprai ke arah diagonal.</strong></p>
  <p>Tempat tidur yang rapi penting untuk kenyamanan tidur dan pencegahan luka tekan. Kerutan pada seprai dapat menekan kulit, terutama pada orang yang sulit bergerak sendiri.</p>
  <p>Menarik seprai ke arah diagonal membantu meratakan kain dan mengurangi kerutan.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 melepas seprai dengan bagian kotor di luar. Bagian kotor seharusnya digulung ke dalam agar kotoran dan kulit mati tidak menyebar.</p>
  <p>Pilihan 3 meletakkan lipatan sarung bantal di sisi atas. Lipatan dapat menekan kepala dan membuat tidak nyaman, bahkan bisa menjadi penyebab tekanan pada kulit.</p>
  <p>Pilihan 4 memasukkan selimut rapat tanpa kelonggaran di kaki. Ini membuat kaki sulit bergerak dan dapat menyebabkan posisi kaki tidak nyaman.</p>
  <p>Pilihan 5 mengubah posisi barang pengguna layanan agar tampak mudah dipakai. Barang pribadi sebaiknya dikembalikan ke tempat semula karena itu bagian dari ruang hidup dan kebiasaan pengguna layanan.</p>
  <p>Jadi, bed making harus bersih, tidak berkerut, nyaman, dan tetap menghormati kebiasaan pengguna layanan.</p>
</section>`,

  '2022-057': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Setelah pulang dari shift malam, menghindari cahaya matahari, misalnya dengan memakai kacamata hitam.</strong></p>
  <p>Pekerja shift malam perlu menjaga ritme tidur. Setelah shift malam, tubuh perlu masuk ke mode istirahat meskipun di luar sudah terang.</p>
  <p>Cahaya matahari memberi sinyal bangun pada tubuh dan dapat membuat tidur setelah shift malam menjadi lebih sulit. Karena itu, mengurangi paparan cahaya saat pulang dapat membantu kualitas tidur.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 tidak tidur sebentar sebelum shift malam. Justru tidur pendek sebelum shift malam dapat membantu mengurangi kantuk dan kelelahan.</p>
  <p>Pilihan 2 mengecek email di smartphone sebelum tidur. Cahaya layar dan rangsangan informasi dapat mengganggu tidur.</p>
  <p>Pilihan 3 mengubah jam sarapan dan makan malam setiap hari. Jadwal makan yang tidak teratur dapat mengganggu ritme tubuh.</p>
  <p>Pilihan 5 tidur panjang untuk “menabung tidur” saat libur. Tidur tidak bisa ditabung dengan efektif, dan pola seperti ini bisa mengacaukan jam biologis.</p>
  <p>Jadi, pekerja malam perlu mengatur cahaya, tidur pendek, jadwal makan, dan kebiasaan sebelum tidur.</p>
</section>`,

  '2022-058': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Keadaan pernapasan.</strong></p>
  <p>Bさん berada pada kondisi sangat dekat dengan kematian karena老衰. Ia sudah sulit makan lewat mulut, lebih banyak berbaring, dan keluarga memilih看取り di fasilitas.</p>
  <p>Pada tahap akhir kehidupan, perubahan pernapasan sangat penting diamati. Misalnya napas menjadi dangkal, tidak teratur, ada jeda tidak bernapas, atau muncul napas dengan gerakan rahang.</p>
  <p>Informasi pernapasan membantu petugas memperkirakan perubahan kondisi dan menghubungi keluarga agar mereka dapat mendampingi pada waktu yang tepat.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 penurunan berat badan memang penting dalam perawatan umum, tetapi pada kondisi sangat dekat kematian bukan informasi paling prioritas.</p>
  <p>Pilihan 2 lama tidur malam kurang relevan karena Bさん sudah menghabiskan sebagian besar hari dengan mata tertutup dan berbaring.</p>
  <p>Pilihan 3 keinginan terapi perpanjangan hidup penting dibahas sebelumnya, tetapi dalam soal keluarga sudah memilih看取り.</p>
  <p>Pilihan 4 bentuk makanan yang masih bisa ditelan kurang tepat karena Bさん sudah sulit makan melalui mulut sejak satu minggu sebelumnya.</p>
  <p>Jadi, pada fase sangat akhir, observasi pernapasan adalah informasi kunci untuk看取り.</p>
</section>`,

  '2022-059': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menjelaskan perubahan fisik yang dapat terjadi dalam proses menuju kematian.</strong></p>
  <p>Keluarga sering merasa cemas saat melihat kondisi pengguna layanan berubah pada fase akhir kehidupan. Mereka bisa bingung apakah perubahan itu normal atau tanda penderitaan.</p>
  <p>Dengan menjelaskan perubahan fisik yang mungkin terjadi, keluarga dapat lebih siap secara emosional dan lebih mudah menerima proses看取り.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 menyarankan kontak darurat hanya satu orang. Lebih aman menyiapkan beberapa kontak dengan urutan prioritas, karena satu orang belum tentu selalu bisa dihubungi.</p>
  <p>Pilihan 2 meminta keluarga menahan diri untuk tidak menjenguk. Pada fase akhir, jika keluarga ingin bertemu, fasilitas perlu membantu mengatur agar waktu bersama dapat terwujud.</p>
  <p>Pilihan 4 menyarankan pakaian setelah meninggal harus yukata. Pakaian setelah meninggal sebaiknya menyesuaikan keinginan, kebiasaan, agama, budaya, atau pakaian yang bermakna bagi orang tersebut.</p>
  <p>Pilihan 5 mengatakan hadir pada detik kematian adalah yang paling penting. Tidak semua keluarga bisa atau ingin hadir pada momen itu. Yang penting adalah mendukung proses berpisah sesuai keadaan keluarga.</p>
  <p>Jadi, dukungan keluarga pada akhir hayat harus memberi informasi, pilihan, dan rasa siap tanpa memaksa.</p>
</section>`,

  '2022-060': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Melakukan perawatan sambil tetap berbicara kepada pengguna layanan seperti saat masih hidup.</strong></p>
  <p>Perawatan setelah kematian atau angel care tetap harus menjaga martabat orang yang meninggal.</p>
  <p>Meskipun orang tersebut sudah meninggal, petugas tetap perlu bersikap hormat. Berbicara dengan lembut sambil mengenang atau menghargai kehidupan orang tersebut menunjukkan penghormatan terhadap martabatnya.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 dilakukan setelah kaku mayat muncul. Perawatan justru sebaiknya dilakukan sebelum kaku mayat, karena setelah itu tubuh sulit diposisikan.</p>
  <p>Pilihan 3 melepas gigi palsu. Gigi palsu membantu mempertahankan bentuk wajah. Jika dilepas, setelah kaku mayat mungkin sulit dipasang kembali.</p>
  <p>Pilihan 4 tidak memberi krim setelah mencukur. Perawatan kulit dan pelembapan tetap penting agar tampilan kulit lebih baik.</p>
  <p>Pilihan 5 mengikat pergelangan tangan dengan perban agar tangan terlipat. Mengikat dapat menyebabkan bekas, perubahan warna, atau merusak kulit.</p>
  <p>Jadi, perawatan setelah kematian harus dilakukan cepat, lembut, dan tetap menghormati orang yang meninggal.</p>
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
console.log(`Updated ${updated} explanations for 2022 batch 051-060.`);
