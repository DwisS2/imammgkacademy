import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2020-031': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. "Mari kita bicara di sini."</strong></p>
  <p>Soal ini membahas cara berbicara kepada Jさん, yang memiliki autisme disertai disabilitas intelektual sedang.</p>
  <p>Jさん sulit memahami kata abstrak, sulit membaca perasaan orang lain, dan sulit menilai perilakunya berdasarkan baik-buruk secara sosial.</p>
  <p>Karena itu, saat dibawa ke ruang terpisah, kalimat pertama harus sederhana, konkret, dan menjelaskan apa yang akan dilakukan sekarang.</p>
  <p><strong>Opsi 1 salah.</strong> "Memukul orang tidak boleh" adalah penjelasan moral. Jさん sulit menilai perilaku berdasarkan konsep baik-buruk sosial, sehingga ini bukan kalimat pertama yang paling tepat.</p>
  <p><strong>Opsi 2 salah.</strong> "Bayangkan perasaan orang lain" terlalu abstrak dan sulit dipahami oleh Jさん yang kesulitan membaca emosi orang lain.</p>
  <p><strong>Opsi 3 salah.</strong> "Renungkan perbuatanmu" juga abstrak. Kata seperti "反省" sulit dipahami secara konkret.</p>
  <p><strong>Opsi 4 benar.</strong> Setelah tempat berpindah ke ruang pribadi,介護福祉職 perlu menjelaskan dengan jelas apa yang akan dilakukan: "di sini kita bicara."</p>
  <p><strong>Opsi 5 salah.</strong> Menanyakan "mengapa memukul?" sebelum menjelaskan situasi bisa membuat Jさん bingung dan belum tentu dapat membantu menenangkan diri.</p>
  <p><strong>Intinya:</strong> untuk orang dengan autisme dan kesulitan memahami kata abstrak, gunakan kalimat pendek, konkret, dan jelaskan tindakan sekarang terlebih dahulu.</p>
</section>`,

  '2020-032': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mendengarkan対応 keluarga selama ini dan perasaan mereka terhadap Jさん.</strong></p>
  <p>Soal ini menanyakan対応介護福祉職 kepada keluarga yang memarahi Jさん dengan nada kesal.</p>
  <p>Dalam situasi seperti ini,介護福祉職 tidak boleh langsung membenarkan atau menyalahkan keluarga. Langkah awal yang baik adalah mendengarkan pengalaman, kesulitan, dan perasaan keluarga.</p>
  <p><strong>Opsi 1 salah.</strong> Langsung mendukung bahwa memarahi itu benar tidak tepat. Situasinya perlu dipahami dulu.</p>
  <p><strong>Opsi 2 salah.</strong> Langsung mengatakan対応 keluarga salah dapat membuat keluarga defensif dan hubungan kerja sama menjadi buruk.</p>
  <p><strong>Opsi 3 benar.</strong> Mendengarkan対応 keluarga selama ini dan perasaan mereka menunjukkan sikap mendampingi keluarga. Dari sana,介護福祉職 dapat memberi saran yang lebih tepat.</p>
  <p><strong>Opsi 4 salah.</strong> Membiarkan tanpa intervensi tidak tepat, karena cara memarahi dengan nada kesal dapat berdampak buruk bagi Jさん dan keluarga.</p>
  <p><strong>Opsi 5 salah.</strong>介護福祉職 dapat memberi nasihat, tetapi tidak boleh memerintah keluarga agar selalu mengikuti instruksi.</p>
  <p><strong>Intinya:</strong> saat menghadapi keluarga yang sedang emosional, mulai dari mendengarkan dan memahami, bukan langsung menghakimi atau memberi perintah.</p>
</section>`,

  '2020-033': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menyapa sambil mengamati ekspresi dan perilaku.</strong></p>
  <p>Soal ini membahas対応 awal kepada Kさん, penghuni group home dengan demensia sedang.</p>
  <p>Kさん mengatakan ingin pulang karena merasa pekerjaannya selesai. Saat介護福祉職 masuk kamar, Kさん sedang mengeluarkan pakaian dari lemari.</p>
  <p>Dalam situasi seperti ini, langkah pertama adalah mengamati keadaan Kさん dengan tenang, bukan langsung membantah atau menghentikan perilakunya.</p>
  <p><strong>Opsi 1 salah.</strong> Langsung menyuruh mengembalikan pakaian bisa membuat Kさん merasa ditolak atau bingung.</p>
  <p><strong>Opsi 2 salah.</strong> Meminta agar tidak keluar kamar adalah pembatasan perilaku. Pada kasus ini belum ada alasan untuk membatasi seperti itu.</p>
  <p><strong>Opsi 3 salah.</strong> Menanyakan apakah ia lupa bahwa ia tinggal di sini dapat membuat Kさん semakin bingung atau merasa disalahkan.</p>
  <p><strong>Opsi 4 salah.</strong> Menjelaskan "ini bukan tempat kerja" berarti membantah dunia yang sedang diyakini Kさん. Ini biasanya tidak efektif pada demensia.</p>
  <p><strong>Opsi 5 benar.</strong> Menyapa sambil mengamati ekspresi dan tindakan adalah langkah awal yang tepat untuk memahami kondisi dan menentukan対応 berikutnya.</p>
  <p><strong>Intinya:</strong> pada demensia, jangan buru-buru membantah. Amati dulu perasaan dan perilaku orang tersebut, lalu tanggapi dengan tenang.</p>
</section>`,

  '2020-034': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Sekitar pukul 16.00, ada ucapan "Pekerjaan sudah selesai. Saya pulang."</strong></p>
  <p>Soal ini menanyakan catatan介護 yang menunjukkan <strong>fakta objektif</strong>.</p>
  <p>Catatan objektif harus berisi hal yang benar-benar dilihat atau didengar, bukan dugaan, penilaian, atau interpretasi介護福祉職.</p>
  <p><strong>Opsi 1 benar.</strong> Kalimat ini mencatat waktu dan ucapan Kさん secara apa adanya. Ini adalah fakta objektif.</p>
  <p><strong>Opsi 2 salah.</strong> "Khawatir tentang rumah" adalah dugaan介護福祉職. Tidak ada bukti langsung bahwa itulah alasannya.</p>
  <p><strong>Opsi 3 salah.</strong> "Dikhawatirkan keluar tanpa izin saat cemas" adalah penilaian dan prediksi, bukan fakta objektif.</p>
  <p><strong>Opsi 4 salah.</strong> "Demensia memburuk" dan "sepertinya tidak memahami tempat" adalah interpretasi tanpa dasar yang cukup.</p>
  <p><strong>Opsi 5 salah.</strong> "Ada keinginan pulang tetapi tidak ada masalah" terlalu menyimpulkan dan tidak mencatat fakta secara konkret.</p>
  <p><strong>Intinya:</strong> catatan objektif menulis apa yang terjadi, kapan, dan apa yang dikatakan atau dilakukan pengguna, tanpa menambahkan dugaan pribadi.</p>
</section>`,

  '2020-035': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Barang yang dibawa saat darurat dikumpulkan dalam ransel.</strong></p>
  <p>Soal ini membahas saran訪問介護員 tentang persiapan gempa di rumah satu lantai atau rumah pribadi.</p>
  <p>Saat gempa, yang penting adalah mencegah benda jatuh, memastikan jalur evakuasi, dan menyiapkan barang darurat agar mudah dibawa.</p>
  <p><strong>Opsi 1 salah.</strong> Memasang roda pada furnitur justru berbahaya karena furnitur dapat bergerak saat gempa.</p>
  <p><strong>Opsi 2 salah.</strong> Menaruh barang berat di bagian atas rak buku berbahaya karena dapat jatuh dan menyebabkan cedera.</p>
  <p><strong>Opsi 3 salah.</strong> Melepas pintu kaca lemari piring dapat membuat piring keluar dan pecah berserakan saat gempa.</p>
  <p><strong>Opsi 4 salah.</strong> Jalur evakuasi sebaiknya disiapkan lebih dari satu arah. Jika hanya satu jalur, ada risiko jalur itu tertutup.</p>
  <p><strong>Opsi 5 benar.</strong> Mengumpulkan barang darurat dalam ransel memudahkan pengguna membawa barang penting saat harus mengungsi.</p>
  <p><strong>Intinya:</strong> persiapan gempa harus memikirkan pencegahan benda jatuh, jalur keluar, dan barang darurat yang mudah dibawa.</p>
</section>`,

  '2020-036': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mengganti lantai menjadi bahan yang tidak mudah licin.</strong></p>
  <p>Soal ini menanyakan改修 toilet yang termasuk対象住宅改修 dalam asuransi介護.</p>
  <p>住宅改修 yang ditanggung介護保険 mencakup perbaikan untuk mencegah jatuh dan memudahkan gerak, misalnya pemasangan pegangan tetap, penggantian pintu, atau penggantian bahan lantai agar tidak licin.</p>
  <p><strong>Opsi 1 salah.</strong> Dalam住宅改修, pintu ayun bisa diganti menjadi pintu geser. Namun mengganti menjadi pintu otomatis bukan contoh umum yang ditanggung.</p>
  <p><strong>Opsi 2 salah.</strong> Dudukan toilet di atas toilet jongkok termasuk福祉用具, bukan住宅改修 yang dimaksud dalam soal.</p>
  <p><strong>Opsi 3 benar.</strong> Mengganti lantai toilet menjadi bahan yang tidak mudah licin termasuk住宅改修 yang dapat ditanggung介護保険.</p>
  <p><strong>Opsi 4 salah.</strong> Pegangan yang ditanggung sebagai住宅改修 adalah pegangan yang dipasang tetap, bukan yang mudah dilepas.</p>
  <p><strong>Opsi 5 salah.</strong> Menambahkan fungsi bidet atau pembersih pada toilet duduk yang sudah ada bukan対象住宅改修介護保険.</p>
  <p><strong>Intinya:</strong>住宅改修介護保険 berfokus pada keamanan dan aksesibilitas, seperti lantai anti-slip, pegangan tetap, dan perubahan pintu yang membantu mobilitas.</p>
</section>`,

  '2020-037': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Ukuran dan ruang yang dapat digunakan siapa saja terjamin.</strong></p>
  <p>Soal ini membahas <strong>7 prinsip universal design</strong>.</p>
  <p>Universal design adalah desain yang mudah digunakan oleh banyak orang tanpa membedakan usia, disabilitas, jenis kelamin, bahasa, atau budaya.</p>
  <p>Tujuh prinsipnya mencakup keadilan penggunaan, fleksibilitas, sederhana, informasi mudah dipahami, aman, beban fisik rendah, dan ruang yang cukup.</p>
  <p><strong>Opsi 1 salah.</strong> Universal design bukan hanya memprioritaskan lansia. Tujuannya agar semua orang dapat menggunakan secara adil.</p>
  <p><strong>Opsi 2 salah.</strong> Cara penggunaan tidak harus diseragamkan. Justru perlu ada fleksibilitas agar orang dapat memilih cara yang mudah bagi dirinya.</p>
  <p><strong>Opsi 3 salah.</strong> Penyampaian informasi sebaiknya memakai berbagai cara, misalnya tulisan, gambar, simbol, suara, cahaya, atau bahasa lain.</p>
  <p><strong>Opsi 4 salah.</strong> Universal design seharusnya mudah digunakan tanpa latihan khusus, bahkan bagi orang dengan pengalaman berbeda.</p>
  <p><strong>Opsi 5 benar.</strong> Menyediakan ukuran dan ruang yang cukup untuk berbagai kondisi tubuh dan kemampuan adalah salah satu prinsip universal design.</p>
  <p><strong>Intinya:</strong> universal design berarti desain yang sejak awal dibuat agar sebanyak mungkin orang dapat menggunakannya dengan mudah dan aman.</p>
</section>`,

  '2020-038': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memberi tanda pada pakaian agar kanan dan kiri mudah dibedakan.</strong></p>
  <p>Soal ini membahas bantuan berpakaian untuk orang dengan <strong>着衣失行</strong> akibat gangguan fungsi otak tingkat tinggi.</p>
  <p>着衣失行 adalah kondisi ketika seseorang sulit mengenali cara memakai pakaian, misalnya bingung kanan-kiri, depan-belakang, atau urutan memakai baju.</p>
  <p><strong>Opsi 1 salah.</strong> Menanyakan alasan mengapa tidak bisa berpakaian tidak langsung membantu proses berpakaian. Orang tersebut mungkin juga sulit menjelaskan alasannya.</p>
  <p><strong>Opsi 2 benar.</strong> Memberi tanda pada pakaian membantu membedakan kanan dan kiri, sehingga proses berpakaian menjadi lebih mudah.</p>
  <p><strong>Opsi 3 salah.</strong> Memberi semua instruksi secara lisan sebelum mulai bisa membingungkan. Lebih baik instruksi singkat, bertahap, dan bisa dibantu gambar atau tulisan.</p>
  <p><strong>Opsi 4 salah.</strong> Jika pakaian dilipat lalu diberikan, orang dengan着衣失行 bisa semakin sulit mengenali bagian atas-bawah, depan-belakang, atau kanan-kiri.</p>
  <p><strong>Opsi 5 salah.</strong> Cara berpakaian sebaiknya dibuat konsisten, bukan diubah setiap kali. Konsistensi membantu pemahaman.</p>
  <p><strong>Intinya:</strong> pada着衣失行, bantuan terbaik adalah membuat petunjuk visual yang konkret dan menjaga urutan cara berpakaian tetap sama.</p>
</section>`,

  '2020-039': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menganjurkan kancing magnet untuk pengguna yang sulit melakukan gerakan halus dengan jari.</strong></p>
  <p>Soal ini membahas bantuan saat mengganti pakaian.</p>
  <p>Bantuan berpakaian harus disesuaikan dengan kesulitan pengguna, misalnya kesulitan jari, kekuatan kaki, gangguan penglihatan, atau kelumpuhan sebelah.</p>
  <p><strong>Opsi 1 benar.</strong> Kancing magnet membantu orang yang sulit melakukan gerakan kecil dan halus dengan jari, sehingga pakaian lebih mudah dipakai.</p>
  <p><strong>Opsi 2 salah.</strong> Button aid adalah alat bantu untuk orang yang sulit mengancingkan karena masalah pada jari atau tangan, bukan khusus untuk demensia.</p>
  <p><strong>Opsi 3 salah.</strong> Pengguna dengan kelemahan otot tungkai sebaiknya berganti pakaian dalam posisi duduk agar tidak jatuh.</p>
  <p><strong>Opsi 4 salah.</strong> Sock aid adalah alat bantu memakai kaus kaki sambil duduk, terutama untuk orang yang sulit menjangkau kaki. Ini bukan alat utama untuk gangguan penglihatan.</p>
  <p><strong>Opsi 5 salah.</strong> Untuk pengguna dengan hemiplegia, lubang lengan yang kecil membuat berpakaian lebih sulit. Sebaiknya pilih pakaian dengan lubang lengan lebih besar.</p>
  <p><strong>Intinya:</strong> alat bantu berpakaian harus dipilih sesuai masalah fungsional pengguna, bukan hanya berdasarkan nama penyakit.</p>
</section>`,

  '2020-040': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Perawat memotong kuku pengguna yang membutuhkan pengelolaan karena diabetes.</strong></p>
  <p>Soal ini menanyakan peran profesi dalam perawatan penampilan diri di介護老人保健施設.</p>
  <p>Setiap profesi memiliki peran yang berbeda.介護福祉職 perlu memahami kapan harus bekerja sama dengan profesi lain.</p>
  <p><strong>Opsi 1 salah.</strong> Memperbaiki keterbatasan rentang gerak sendi saat mencuci muka lebih berkaitan dengan rehabilitasi, terutama peran terapis seperti理学療法士.</p>
  <p><strong>Opsi 2 salah.</strong> 支援相談員 berperan dalam相談援助, bukan memilih alat bantu berpakaian secara teknis.</p>
  <p><strong>Opsi 3 salah.</strong> Memperbaiki gigi palsu yang rusak adalah peran teknisi gigi atau tenaga kedokteran gigi, bukan ahli gizi.</p>
  <p><strong>Opsi 4 benar.</strong> Pada pengguna dengan diabetes, pemotongan kuku perlu hati-hati karena risiko luka dan infeksi. Dalam kondisi seperti ini, perawat yang menangani.</p>
  <p><strong>Opsi 5 salah.</strong> 理学療法士 berperan dalam rehabilitasi fungsi gerak, bukan membuat ulang pakaian sesuai kondisi tubuh.</p>
  <p><strong>Intinya:</strong> memahami batas peran profesi penting agar pengguna mendapat bantuan yang aman dan sesuai keahlian.</p>
</section>`,
};

let updated = 0;
for (const question of questions) {
  if (Object.hasOwn(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Expected ${Object.keys(explanations).length} updates, got ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2020 batch 031-040.`);
