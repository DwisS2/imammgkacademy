import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2018-031', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mendengarkan cerita Lさん.</strong></p>
  <p>Lさん merasa cemas dan datang kepada M職員 karena ia menganggap M職員 sebagai suaminya yang sudah meninggal. Dalam kondisi seperti ini, yang paling penting adalah menerima perasaan cemasnya dan mendengarkan ceritanya dengan tenang.</p>
  <p><strong>Pilihan 1 salah:</strong> Lさん ingin didengarkan oleh M職員. Mengalihkan kepada staf perempuan tidak menjawab kebutuhan emosionalnya saat itu.</p>
  <p><strong>Pilihan 2 salah:</strong> Mengatakan bahwa suaminya sudah meninggal bukan hal yang perlu disampaikan dalam situasi ini. Hal itu justru bisa membuat kecemasannya bertambah.</p>
  <p><strong>Pilihan 4 salah:</strong> Meminta Lさん melakukan pekerjaan ringan seperti melipat oshibori tidak sesuai dengan situasi, karena masalah utamanya adalah rasa cemas.</p>
  <p><strong>Pilihan 5 salah:</strong> Mengatakan sedang sibuk dan tidak bisa membantu dapat membuat Lさん merasa ditolak, sehingga kecemasannya bisa semakin kuat.</p>
  <p><strong>Intinya:</strong> Pada lansia dengan demensia, jangan langsung menyangkal persepsinya. Dengarkan dulu perasaan yang sedang muncul.</p>
</section>`],
  ['2018-032', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memegang tangan Aさん dan mengusapnya perlahan.</strong></p>
  <p>Aさん berada pada kondisi sangat lemah dan mengucapkan kata-kata tentang akhir kehidupan dengan wajah tenang. Sentuhan yang lembut dapat memberi rasa aman dan mengurangi kegelisahan.</p>
  <p><strong>Pilihan 1 salah:</strong> Menyuruh Aさん cepat tidur tanpa memikirkan apa-apa tidak memperhatikan perasaan Aさん.</p>
  <p><strong>Pilihan 3 salah:</strong> Tidak tepat mengatakan bahwa kata-kata seperti itu tidak boleh diucapkan. Perasaan Aさん perlu diterima, bukan dilarang.</p>
  <p><strong>Pilihan 4 salah:</strong> Memutuskan bahwa keluarga akan dipanggil besok bukan keputusan yang bisa dibuat sendiri oleh介護福祉職 dalam konteks ini.</p>
  <p><strong>Pilihan 5 salah:</strong> Menganggap itu biasa lalu keluar tanpa menyapa berarti mengabaikan perasaan Aさん.</p>
  <p><strong>Intinya:</strong> Pada tahap akhir kehidupan, kehadiran, sentuhan lembut, dan sikap menenangkan sering lebih tepat daripada nasihat panjang.</p>
</section>`],
  ['2018-033', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Dalam laporan lisan, sampaikan kesimpulan dulu, lalu jelaskan proses terjadinya kecelakaan.</strong></p>
  <p>Dalam penanganan kecelakaan, kecepatan sangat penting. Karena itu, saat melapor secara lisan, hal utama atau kesimpulannya harus disampaikan terlebih dahulu agar tindakan cepat bisa dilakukan.</p>
  <p><strong>Pilihan 2 salah:</strong> Laporan kecelakaan perlu dibagikan kepada staf terkait, bukan disimpan agar hanya dapat dilihat oleh pengelola.</p>
  <p><strong>Pilihan 3 salah:</strong> Walaupun kecelakaannya ringan, laporan harus dilakukan segera, bukan ditunda sampai hari lain.</p>
  <p><strong>Pilihan 4 salah:</strong> Penilaian dari介護福祉職 tidak perlu dihilangkan. Yang dilaporkan adalah fakta objektif dan penilaian petugas secara jelas.</p>
  <p><strong>Pilihan 5 salah:</strong> Walaupun sudah dicatat, laporan lisan tetap dibutuhkan agar respons bisa dilakukan segera.</p>
  <p><strong>Intinya:</strong> Saat kecelakaan terjadi, laporkan cepat, mulai dari poin terpenting, lalu jelaskan detailnya.</p>
</section>`],
  ['2018-034', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mengutamakan jumlah ide daripada kualitas ide.</strong></p>
  <p>Brainstorming adalah teknik berdiskusi dalam kelompok untuk mengeluarkan banyak ide secara bebas, lalu ide-ide itu digunakan untuk membantu memecahkan masalah.</p>
  <p>Prinsip brainstorming ada empat: menunda penilaian, bebas mengeluarkan ide, mengutamakan kuantitas, dan menggabungkan atau memperbaiki ide dari orang lain.</p>
  <p><strong>Pilihan 1 salah:</strong> Ide yang unik atau aneh juga tetap diterima. Dalam brainstorming, peserta bebas mengeluarkan ide tanpa terlalu banyak batasan.</p>
  <p><strong>Pilihan 2 salah:</strong> Menilai benar atau salahnya pendapat orang lain dilakukan nanti. Pada tahap awal, penilaian ditunda.</p>
  <p><strong>Pilihan 4 salah:</strong> Pendapat orang lain justru boleh dijadikan bahan untuk mengembangkan ide baru.</p>
  <p><strong>Pilihan 5 salah:</strong> Kritik bebas terhadap pendapat orang lain tidak sesuai dengan prinsip brainstorming, karena bisa menghambat orang mengeluarkan ide.</p>
  <p><strong>Intinya:</strong> Dalam brainstorming, keluarkan ide sebanyak mungkin dulu. Penilaian dan penyaringan dilakukan setelahnya.</p>
</section>`],
  ['2018-035', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. "Ada sesuatu yang membuat Ibu khawatir, ya?"</strong></p>
  <p>Bさん dan suaminya sangat menyayangi rumah mereka dan sejak dulu ingin tetap tinggal di rumah sampai akhir hayat. Karena itu, respons yang tepat adalah menerima perasaan Bさん dan menggali kekhawatirannya.</p>
  <p><strong>Pilihan 1 salah:</strong> Langsung menyarankan mencari fasilitas untuk pasangan tidak sesuai dengan keinginan mereka yang ingin tetap di rumah.</p>
  <p><strong>Pilihan 2 salah:</strong> Menyarankan alat bantu mungkin berguna di situasi lain, tetapi dalam percakapan ini Bさん sedang menyampaikan kecemasan, bukan meminta solusi alat.</p>
  <p><strong>Pilihan 3 salah:</strong> Menyarankan tinggal bersama keluarga bukan hal yang tepat untuk diputuskan atau diarahkan olehホームヘルパー.</p>
  <p><strong>Pilihan 4 salah:</strong> Menyarankan masuk rumah sakit saat keadaan sulit tidak memperhatikan keinginan Bさん untuk tetap tinggal di rumah.</p>
  <p><strong>Intinya:</strong> Saat pengguna mengungkapkan kecemasan, jangan langsung memberi solusi. Dengarkan dan pahami dulu perasaannya.</p>
</section>`],
  ['2018-036', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menempatkan furnitur yang sudah biasa digunakan oleh pengguna.</strong></p>
  <p>Dengan menggunakan furnitur yang sudah akrab bagi pengguna, kamar terasa lebih mirip rumah sendiri. Ini membantu pengguna merasa aman, nyaman, dan tetap memiliki kehidupan yang familiar.</p>
  <p><strong>Pilihan 2 salah:</strong> Membiarkan pintu kamar selalu terbuka tidak tepat dari sudut pandang privasi.</p>
  <p><strong>Pilihan 3 salah:</strong> Jam yang dipasang terlalu tinggi akan sulit dilihat atau digunakan. Letakkan di posisi yang mudah dilihat pengguna.</p>
  <p><strong>Pilihan 4 salah:</strong> Suhu kamar harus disesuaikan dengan rasa nyaman pengguna, bukan berdasarkan perasaan介護福祉職.</p>
  <p><strong>Pilihan 5 salah:</strong> Menata ruang agar bagian dalam kamar terlihat dari pintu tidak tepat karena mengurangi privasi. Penataan perlu mempertimbangkan pendapat pengguna.</p>
  <p><strong>Intinya:</strong> Lingkungan kamar harus mendukung rasa nyaman, kebiasaan hidup, dan privasi pengguna.</p>
</section>`],
  ['2018-037', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mengelap tatami mengikuti arah serat atau alur tatami.</strong></p>
  <p>Saat membersihkan tatami, lap harus digerakkan mengikuti alur tatami agar permukaannya tidak rusak.</p>
  <p><strong>Pilihan 1 salah:</strong> Ampas teh yang digunakan untuk menyapu sebaiknya dalam keadaan lembap, bukan kering. Ampas teh lembap membantu debu menempel dan tidak beterbangan.</p>
  <p><strong>Pilihan 2 salah:</strong> Kaca jendela sebaiknya dibersihkan dulu dengan lap basah untuk mengangkat kotoran, lalu diselesaikan dengan lap kering.</p>
  <p><strong>Pilihan 4 salah:</strong> Saat menggunakan cairan penghilang jamur di kamar mandi, jendela harus dibuka agar bahan berbahaya tidak terhirup.</p>
  <p><strong>Pilihan 5 salah:</strong> Membersihkan debu dengan kemoceng dimulai dari tempat yang tinggi, lalu ke bagian rendah.</p>
  <p><strong>Intinya:</strong> Prinsip membersihkan rumah adalah aman, tidak merusak benda, dan mencegah debu atau bahan kimia membahayakan pengguna.</p>
</section>`],
  ['2018-038', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Ruang yang menunjukkan kamar pribadi pengguna.</strong></p>
  <p>Dalam unit care, private space adalah ruang tempat pengguna dapat menjalani waktu pribadinya. Yang termasuk private space adalah kamar masing-masing pengguna.</p>
  <p><strong>Pilihan 1 salah:</strong> Ruang untuk rekreasi kelompok adalah ruang bersama, bukan ruang pribadi.</p>
  <p><strong>Pilihan 2 salah:</strong> Sudut kafe yang juga dapat digunakan warga sekitar termasuk fasilitas bersama, bukan private space.</p>
  <p><strong>Pilihan 3 salah:</strong> Ruang tempat beberapa pengguna berkumpul adalah ruang komunal, bukan ruang pribadi.</p>
  <p><strong>Pilihan 5 salah:</strong> Ruang untuk tamu atau pengunjung juga bukan ruang pribadi pengguna.</p>
  <p><strong>Intinya:</strong> Private space berarti ruang milik pribadi pengguna, terutama kamar pribadi, tempat ia bisa merasa sebagai dirinya sendiri.</p>
</section>`],
  ['2018-039', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menyarankan penggunaan sikat gigi dengan gagang yang dibuat lebih tebal.</strong></p>
  <p>Cさん mengalami kesemutan dan kelemahan pada jari, sehingga sulit memegang sikat gigi biasa. Gagang yang lebih tebal membuat sikat lebih mudah digenggam dan membantu Cさん tetap bisa menyikat gigi.</p>
  <p><strong>Pilihan 1 salah:</strong> Sikat interdental membutuhkan gerakan jari yang lebih halus daripada menyikat gigi biasa, sehingga tidak cocok untuk kondisi Cさん.</p>
  <p><strong>Pilihan 2 salah:</strong> Obat kumur boleh digunakan sebagai tambahan, tetapi tidak boleh menggantikan sikat gigi sepenuhnya.</p>
  <p><strong>Pilihan 4 salah:</strong> Menengadah saat berkumur berisiko menyebabkan tersedak atau aspirasi.</p>
  <p><strong>Pilihan 5 salah:</strong> Menekan sikat ke gusi dapat melukai gusi dan menjadi penyebab infeksi.</p>
  <p><strong>Intinya:</strong> Bantuan yang tepat adalah menyesuaikan alat agar pengguna tetap bisa melakukan perawatan mulut secara mandiri.</p>
</section>`],
  ['2018-040', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menyarankan memakai beberapa lapis pakaian tipis di antara pakaian.</strong></p>
  <p>Untuk meningkatkan efek hangat, memakai beberapa lapis pakaian tipis sangat efektif. Udara di antara lapisan pakaian membantu menahan panas tubuh.</p>
  <p><strong>Pilihan 2 salah:</strong> Pakaian yang memiliki sirkulasi udara baik lebih tepat dipakai dekat kulit, bukan sebagai lapisan paling luar. Ini membantu mencegah lembap dan gerah.</p>
  <p><strong>Pilihan 3 salah:</strong> Pakaian yang lebih kecil satu ukuran akan membuat pengguna sulit bergerak dan merasa tidak nyaman.</p>
  <p><strong>Pilihan 4 salah:</strong> Pakaian yang bersentuhan langsung dengan kulit dan bersifat sangat tahan air dapat membuat tubuh lembap. Lebih baik memilih bahan yang bernapas.</p>
  <p><strong>Pilihan 5 salah:</strong> Pakaian dengan lengan terlalu lebar membuat panas mudah keluar, sehingga efek hangat berkurang.</p>
  <p><strong>Intinya:</strong> Untuk menjaga kehangatan, gunakan pakaian berlapis tipis, nyaman, dan tetap memungkinkan kulit bernapas.</p>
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
console.log(`Updated ${updated} explanations for 2018 batch 031-040.`);
