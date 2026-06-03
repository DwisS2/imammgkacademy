import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const explanations = {
  '2023-041': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Sering muncul dari rasa cemas orang tersebut.</strong></p>
  <p>Delusi barang dicuri adalah salah satu bentuk delusi persecutory pada demensia. Orang merasa uang, buku tabungan, perhiasan, atau barang pentingnya dicuri.</p>
  <p>Perbedaannya dengan lupa menaruh barang adalah orang tersebut tidak sadar bahwa ia sendiri yang menaruh atau menghilangkan barang itu.</p>
  <p>Delusi ini sering berkaitan dengan gangguan memori, rasa cemas, kepribadian, dan latar belakang kehidupan orang tersebut.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena pada delusi barang dicuri, orang biasanya tidak sadar bahwa ia sendiri yang lupa menaruh barang. Penjelasan logis saja sering tidak membuatnya menyadari bahwa pikirannya salah.</p>
  <p>Pilihan 3 salah karena orang yang dituduh biasanya orang dekat, seperti keluarga atau caregiver, bukan orang yang tidak ada di dunia nyata.</p>
  <p>Pilihan 4 salah karena penyebab utamanya bukan halusinasi visual, tetapi gangguan memori, yaitu lupa bahwa ia sendiri yang meletakkan atau kehilangan barang.</p>
  <p>Pilihan 5 salah karena penjelasan asli menyebutkan obat demensia seperti cholinesterase inhibitor atau NMDA receptor antagonist dapat digunakan untuk gejala delusi terkait demensia, sedangkan antipsikotik dapat menimbulkan masalah seperti gangguan memori.</p>
  <p>Dalam care, jangan langsung membantah. Lebih penting memahami <strong>rasa tidak aman dan cemas</strong> di balik tuduhan itu.</p>
</section>`.trim(),

  '2023-042': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Penggunaan obat antikoagulan menjadi faktor risiko.</strong></p>
  <p>Chronic subdural hematoma adalah penyakit ketika darah terkumpul di antara dura mater, yaitu selaput keras yang menutupi otak, dan permukaan otak.</p>
  <p>Kondisi ini sering muncul setelah cedera kepala, tetapi prosesnya berjalan perlahan. Gumpalan darah terbentuk dalam waktu relatif lama.</p>
  <p>Penggunaan obat antikoagulan meningkatkan risiko karena obat ini membuat darah lebih sulit membeku. Faktor risiko lain adalah banyak minum alkohol, atrofi otak, setelah operasi hidrosefalus, dan dialisis.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena gangguan fungsi gerak dapat terjadi, tergantung lokasi hematoma.</p>
  <p>Pilihan 2 salah karena cedera kepala bisa menjadi pemicu, tetapi tidak harus disertai patah tulang tengkorak. Cedera ringan pun dapat menyebabkan kondisi ini.</p>
  <p>Pilihan 4 salah karena gejala sering muncul 1 sampai 2 bulan setelah cedera, bukan 2 sampai 3 hari. Gejalanya bisa berupa sakit kepala atau gejala mirip demensia.</p>
  <p>Pilihan 5 salah karena terapi dasar umumnya adalah operasi untuk mengeluarkan hematoma. Pada beberapa kondisi tertentu, terapi medis dapat dipilih sesuai ukuran dan kondisi hematoma.</p>
  <p>Jadi, pada lansia yang jatuh lalu beberapa minggu kemudian tampak bingung atau menurun fungsi geraknya, kondisi ini perlu dicurigai.</p>
</section>`.trim(),

  '2023-043': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Life support worker dapat membayar tagihan air atas nama Lさん.</strong></p>
  <p>Daily life independence support project adalah program untuk membantu orang yang merasa tidak aman menjalani kehidupan sehari-hari sendiri karena demensia atau disabilitas.</p>
  <p>Program ini dilakukan berdasarkan kontrak dengan pengguna, dan dilaksanakan oleh dewan kesejahteraan sosial atau social welfare council.</p>
  <p>Bentuk bantuannya antara lain membantu penggunaan layanan kesejahteraan, mengelola uang untuk kebutuhan sehari-hari, serta membantu pengurusan dokumen penting.</p>
  <p>Dalam kasus ini, Lさん mulai lupa menarik uang pensiun dan membayar tagihan air. Karena itu, penjelasan bahwa petugas dapat membantu membayar tagihan air adalah tepat.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena tempat konsultasi atau pendaftaran bukan pengadilan keluarga, melainkan social welfare council di kota atau daerah.</p>
  <p>Pilihan 2 salah karena program ini membantu pengelolaan pensiun dan buku tabungan, tetapi bukan mengubah rekening pensiun menjadi atas nama anak.</p>
  <p>Pilihan 3 salah karena program ini berdasarkan kontrak dengan pengguna. Jika Lさん tidak dapat memahami isi kontrak, bukan berarti anaknya otomatis bisa membuat kontrak melalui program ini.</p>
  <p>Pilihan 5 salah karena keluhan terkait program ini bukan diterima oleh federasi asuransi kesehatan nasional. Pintu masuk dasarnya adalah social welfare council.</p>
  <p>Intinya, program ini membantu orang dengan kemampuan menilai yang mulai menurun agar tetap hidup aman di komunitas.</p>
</section>`.trim(),

  '2023-044': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. "Berdiri" berarti memberi kesempatan untuk mengambil posisi berdiri.</strong></p>
  <p>Humanitude adalah salah satu teknik care yang efektif dalam perawatan demensia.</p>
  <p>Empat pilar Humanitude adalah melihat, berbicara, menyentuh, dan berdiri. Tujuannya adalah menyampaikan pesan bahwa orang tersebut adalah keberadaan yang penting.</p>
  <p>Pilar "berdiri" berarti menciptakan kesempatan agar orang mengambil posisi berdiri. Ini mendukung kemanusiaan orang tersebut dan membantu mencegah tirah baring terus-menerus.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena "melihat" bukan mengawasi dari jauh secara diam-diam. Dalam Humanitude, care worker menyesuaikan tinggi pandangan dan melihat dari depan agar pesan setara dan jujur tersampaikan.</p>
  <p>Pilihan 2 salah karena "berbicara" bukan memakai nada tinggi dan suara keras. Yang dianjurkan adalah berbicara dengan suara tenang dan lembut sehingga orang merasa dihargai.</p>
  <p>Pilihan 3 salah karena "menyentuh" bukan menyentuh ringan dengan ujung jari. Sentuhan sebaiknya lembut dengan area telapak yang luas, agar tidak terasa seperti membatasi kebebasan.</p>
  <p>Pilihan 5 salah karena auto-feedback bukan menilai care. Auto-feedback adalah caregiver mengucapkan apa yang sedang dilakukan, misalnya "saya akan mencuci tangan Anda", dan termasuk teknik berbicara.</p>
  <p>Empat kata kunci Humanitude: <strong>melihat, berbicara, menyentuh, berdiri</strong>.</p>
</section>`.trim(),

  '2023-045': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Dementia supporter yang mengikuti step-up course diharapkan ikut Team Orange.</strong></p>
  <p>Dementia supporter bukan orang yang harus melakukan tindakan khusus atau profesional.</p>
  <p>Mereka adalah orang yang memahami demensia dengan benar, tidak memiliki prasangka, dan mendukung orang dengan demensia serta keluarganya dalam batas kemampuan masing-masing.</p>
  <p>Team Orange adalah kegiatan ketika dementia supporter di lingkungan sekitar membentuk tim untuk memberi dukungan sejak dini kepada orang dengan demensia dan keluarganya. Anggotanya perlu mengikuti step-up training.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena target awal 1 juta supporter dalam 5 tahun sudah dicapai pada 2009. Menurut penjelasan asli, jumlahnya sudah melewati 14 juta pada akhir Juni 2023.</p>
  <p>Pilihan 3 salah karena training praktisi care demensia bertujuan meningkatkan kualitas care demensia untuk tenaga care dan pengelola layanan. Itu bukan penjelasan tentang dementia supporter.</p>
  <p>Pilihan 4 salah karena dementia supporter bukan care worker spesialis demensia. Spesialis care demensia adalah istilah yang berbeda.</p>
  <p>Pilihan 5 salah karena penyelenggara training dementia supporter adalah pemerintah daerah seperti prefektur dan kota, atau organisasi kerja berskala nasional, bukan pemerintah pusat secara langsung.</p>
  <p>Jadi, dementia supporter adalah <strong>pendukung masyarakat</strong>, dan setelah step-up training dapat terlibat lebih aktif lewat Team Orange.</p>
</section>`.trim(),

  '2023-046': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Ringkasan alur layanan sesuai kondisi orang dengan demensia.</strong></p>
  <p>Dementia care path adalah dokumen yang merangkum informasi dasar tentang demensia, tempat konsultasi, dan layanan yang bisa digunakan di wilayah tersebut.</p>
  <p>Isinya menunjukkan, sesuai kondisi demensia, kapan, di mana, dan layanan seperti apa yang bisa diterima.</p>
  <p>Karena itu, penjelasan paling tepat adalah alur penyediaan layanan yang sesuai dengan kondisi orang dengan demensia.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena care path dibuat per kota atau municipality, bukan per prefektur.</p>
  <p>Pilihan 2 salah karena care path bukan salah satu layanan komunitas dalam asuransi care. Layanan komunitas adalah layanan yang ditunjuk dan diawasi oleh municipality, seperti day service komunitas.</p>
  <p>Pilihan 4 salah karena respite care berarti dukungan agar keluarga caregiver dapat beristirahat sementara, misalnya melalui home care, day service, atau short stay.</p>
  <p>Pilihan 5 salah karena penyusunan dan pemanfaatan dementia care path didorong oleh dementia community support promoter yang ditempatkan di pusat dukungan komunitas atau pusat medis demensia, bukan terutama oleh care manager.</p>
  <p>Dementia care path penting karena membantu keluarga memahami <strong>langkah layanan dari tahap awal sampai tahap lanjut</strong>.</p>
</section>`.trim(),

  '2023-047': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mendukung keputusan diri orang dengan demensia.</strong></p>
  <p>Dementia life support model adalah cara berpikir untuk mendukung hidup orang dengan demensia secara menyeluruh.</p>
  <p>Model ini menekankan care yang berpusat pada orangnya, dukungan agar orang tetap tinggal di wilayah yang sudah dikenalnya, pemanfaatan kemampuan yang masih dimiliki, dukungan berkelanjutan sejak awal sampai akhir hayat, dukungan keluarga, serta kerja sama care, medis, dan masyarakat.</p>
  <p>Tiga sudut pandang pentingnya adalah: mendukung keputusan diri, mendukung penggunaan kemampuan yang masih dimiliki, dan mendukung kehidupan berkelanjutan di wilayah yang familiar.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena model ini bukan membuat tiap profesi menentukan tujuan sendiri-sendiri. Justru profesi perlu saling memahami peran dan bekerja sama.</p>
  <p>Pilihan 2 salah karena model ini bukan hanya intervensi pada akhir hayat. Dukungan dilakukan terus-menerus sejak tahap awal sampai akhir hayat.</p>
  <p>Pilihan 4 salah karena model ini bukan menyerahkan hidup orang kepada layanan care. Prinsipnya adalah mendukung orang memakai kemampuan dirinya semaksimal mungkin.</p>
  <p>Pilihan 5 salah karena model ini tidak mendorong masuk fasilitas. Salah satu fokusnya adalah mendukung orang tetap hidup di wilayah yang sudah dikenalnya.</p>
  <p>Intinya, orang dengan demensia tetap dipandang sebagai subjek yang memiliki pilihan, kemampuan, dan kehidupan sendiri.</p>
</section>`.trim(),

  '2023-048': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Procedural memory atau memori prosedural.</strong></p>
  <p>Mさん memiliki Alzheimer, tetapi ketika disarankan menjahit, ia bisa menjahit lap dalam waktu singkat karena dulu sudah lama melakukan kegiatan menjahit.</p>
  <p>Memori tentang cara melakukan keterampilan atau kebiasaan disebut procedural memory. Ini adalah ingatan tentang cara atau langkah melakukan sesuatu, sering kali sulit dijelaskan dengan kata-kata tetapi tubuh masih bisa melakukannya.</p>
  <p>Contohnya cara memainkan alat musik, naik sepeda, atau dalam soal ini, menjahit.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena working memory adalah kemampuan mengambil informasi yang diperlukan dan menyimpannya sementara saat melakukan tugas, misalnya berhitung.</p>
  <p>Pilihan 2 salah karena prospective memory adalah ingatan tentang hal yang harus dilakukan di masa depan, misalnya kapan dan apa yang harus dilakukan nanti.</p>
  <p>Pilihan 3 salah karena short-term memory adalah ingatan yang hanya bertahan beberapa detik sampai sekitar satu menit.</p>
  <p>Pilihan 4 salah karena declarative memory adalah ingatan yang bisa dijelaskan dengan kata-kata atau gambar, seperti episodic memory dan semantic memory.</p>
  <p>Jadi, kemampuan lama seperti menjahit yang masih bisa dilakukan termasuk <strong>memori prosedural</strong>.</p>
</section>`.trim(),

  '2023-049': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menemukan karakteristik dan kekuatan pribadi lalu memanfaatkannya dalam dukungan.</strong></p>
  <p>Strength berarti kekuatan atau kelebihan.</p>
  <p>Dalam kesejahteraan sosial, strength berarti motivasi, kemampuan, kelebihan, dan potensi yang dimiliki orang yang membutuhkan dukungan.</p>
  <p>Pendekatan strength tidak hanya melihat hal yang tidak bisa dilakukan. Fokusnya adalah menemukan apa yang masih bisa dilakukan dan menggunakan kemampuan orang tersebut untuk mendukung kehidupannya.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena itu menjelaskan normalisasi, yaitu membuat kondisi kehidupan sehari-hari orang dengan disabilitas sedekat mungkin dengan orang tanpa disabilitas.</p>
  <p>Pilihan 3 salah karena itu menjelaskan ide dasar rehabilitasi, yaitu pemulihan martabat dan kehidupan manusia secara menyeluruh, bukan hanya latihan fungsi tubuh.</p>
  <p>Pilihan 4 salah karena itu menjelaskan advocacy, yaitu membela atau mewakili hak seseorang agar haknya dapat terwujud.</p>
  <p>Pilihan 5 salah karena itu menjelaskan empowerment, yaitu membantu orang memperoleh kembali hak, kemampuan, dan kekuatan yang tertindas.</p>
  <p>Jadi, dalam perspektif strength, pertanyaan pentingnya adalah: <strong>apa kekuatan orang ini dan bagaimana kekuatan itu bisa digunakan?</strong></p>
</section>`.trim(),

  '2023-050': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Hidup dengan membuat keputusan sendiri.</strong></p>
  <p>Independent living movement atau IL movement adalah gerakan sosial yang dimulai oleh penyandang disabilitas sendiri di Amerika.</p>
  <p>Gerakan ini menuntut perubahan sistem sosial dan cara pandang masyarakat agar penyandang disabilitas dapat hidup di komunitas.</p>
  <p>Dalam IL movement, hidup mandiri bukan berarti semua ADL harus dilakukan sendiri tanpa bantuan. Hidup mandiri berarti seseorang dapat menerima bantuan yang diperlukan, tetapi tetap menentukan sendiri bagaimana ia menjalani hidupnya.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena itu menjelaskan normalisasi, yaitu hidup dengan kondisi yang sedekat mungkin dengan orang tanpa disabilitas.</p>
  <p>Pilihan 2 salah karena itu lebih dekat dengan rehabilitasi, yaitu memulihkan hak, martabat, atau kehidupan seseorang setelah mengalami disabilitas atau kehilangan fungsi.</p>
  <p>Pilihan 4 salah karena itu adalah cara pandang medical model, yang melihat disabilitas terutama sebagai masalah fungsi tubuh individu dan menekankan terapi atau rehabilitasi medis.</p>
  <p>Pilihan 5 salah karena "full participation and equality" adalah tema International Year of Disabled Persons yang ditetapkan PBB pada tahun 1981.</p>
  <p>Tokoh penting dalam IL movement adalah Ed Roberts. Gerakan ini juga mendorong munculnya independent living center yang dikelola oleh penyandang disabilitas sendiri.</p>
</section>`.trim(),
};

const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
let updated = 0;

for (const question of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations.`);
