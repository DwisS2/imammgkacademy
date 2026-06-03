import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const explanations = {
  '2023-051': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Kekerasan psikologis.</strong></p>
  <p>Undang-undang pencegahan kekerasan terhadap penyandang disabilitas dibuat pada tahun 2011.</p>
  <p>Tujuannya adalah melarang, mencegah, menemukan sejak dini, melindungi korban, mendukung kemandirian korban, dan menetapkan tanggung jawab negara dalam pencegahan kekerasan terhadap penyandang disabilitas.</p>
  <p>Ucapan kasar yang sangat menyakiti, hinaan, penolakan, pelecehan verbal, sengaja mengabaikan, atau memperlakukan orang dewasa seperti anak kecil termasuk <strong>kekerasan psikologis</strong>.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena kekerasan fisik berarti tindakan yang menyebabkan atau berpotensi menyebabkan luka tubuh, termasuk mengikat tubuh atau memberi obat secara berlebihan.</p>
  <p>Pilihan 2 salah karena neglect atau pengabaian berarti tidak memberikan care yang diperlukan, misalnya tidak memberi makan, tidak memandikan, atau tidak menghubungkan dengan layanan medis dan kesejahteraan yang dibutuhkan.</p>
  <p>Pilihan 3 salah karena kekerasan seksual berarti melakukan atau memaksa tindakan seksual tanpa persetujuan, termasuk kata-kata cabul atau membuat orang telanjang.</p>
  <p>Pilihan 5 salah karena kekerasan ekonomi berarti memakai atau membatasi harta orang tanpa persetujuan, misalnya gaji, pensiun, atau tabungan.</p>
  <p>Dalam undang-undang ini, pelaku kekerasan bisa caregiver keluarga, pekerja fasilitas kesejahteraan disabilitas, atau pemberi kerja.</p>
</section>`.trim(),

  '2023-052': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mengubah nilai terhadap disabilitas dan menjadi lebih aktif dalam hidup.</strong></p>
  <p>Model penerimaan disabilitas Ueda Satoshi umumnya menjelaskan proses: tahap shock, tahap denial, tahap confusion, tahap usaha menuju penyelesaian, lalu tahap acceptance.</p>
  <p>Tahap acceptance adalah ketika seseorang mulai mengakui bahwa disabilitas adalah bagian dari dirinya, mulai memikirkan pemanfaatan fungsi yang masih ada, dan beradaptasi dengan kehidupan yang baru.</p>
  <p>Karena itu, penjelasan yang paling tepat adalah perubahan nilai terhadap disabilitas dan munculnya sikap hidup yang lebih aktif.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena kondisi segera setelah cedera adalah tahap shock. Pada tahap ini orang masih terkejut dan belum sepenuhnya menyadari kemungkinan disabilitas akan menetap.</p>
  <p>Pilihan 2 salah karena menyangkal kondisi disabilitas adalah tahap denial. Orang mulai melihat kondisi tubuhnya, tetapi masih berpikir "tidak mungkin saya akan memiliki disabilitas".</p>
  <p>Pilihan 3 salah karena berusaha memulihkan fungsi lewat rehabilitasi adalah tahap usaha menuju penyelesaian. Orang mulai berpikir bahwa meskipun ada disabilitas, masih ada hal yang bisa dilakukan.</p>
  <p>Pilihan 4 salah karena berpikir "karena disabilitas saya tidak bisa melakukan apa-apa" adalah tahap confusion. Pada tahap ini orang bisa marah, pesimis, depresi, bahkan sangat tertekan.</p>
  <p>Proses penerimaan tidak selalu maju lurus. Seseorang bisa maju mundur beberapa kali sebelum benar-benar beradaptasi.</p>
</section>`.trim(),

  '2023-053': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Cedera medula spinalis bagian leher atau cervical cord injury.</strong></p>
  <p>Tetraplegia atau quadriplegia berarti kelumpuhan pada kedua tangan, kedua kaki, dan otot batang tubuh.</p>
  <p>Jika medula spinalis bagian leher atau cervical cord rusak, gangguan dapat muncul pada keempat anggota gerak. Karena itu, cervical cord injury dapat menyebabkan tetraplegia.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena stroke otak kanan biasanya menyebabkan gejala di sisi kiri tubuh, seperti kelumpuhan atau baal pada lengan, kaki, dan wajah kiri, gangguan lapang pandang, serta gejala khas otak kanan seperti agnosia atau perubahan kepribadian.</p>
  <p>Pilihan 2 salah karena stroke otak kiri biasanya menyebabkan gejala di sisi kanan tubuh, seperti kelumpuhan atau baal pada lengan, kaki, dan wajah kanan, gangguan lapang pandang, serta gejala khas otak kiri seperti apraxia atau aphasia.</p>
  <p>Pilihan 4 salah karena cedera medula spinalis bagian pinggang lebih menyebabkan kelumpuhan atau baal pada tubuh bagian bawah, seperti pinggul dan tungkai.</p>
  <p>Pilihan 5 salah karena cedera saraf perifer menimbulkan gangguan sesuai lokasi saraf yang rusak, seperti kelumpuhan motorik, gangguan rasa, atrofi otot, atau gangguan saraf otonom pada area tertentu.</p>
  <p>Semakin dekat cedera medula spinalis ke otak, umumnya dampaknya semakin luas dan berat.</p>
</section>`.trim(),

  '2023-054': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Sulit menguasai membaca, menulis, menghitung, dan kemampuan belajar tertentu.</strong></p>
  <p>Learning disability atau gangguan belajar adalah salah satu gangguan perkembangan.</p>
  <p>Ciri utamanya adalah tidak ada keterlambatan besar dalam perkembangan intelektual, tetapi ada kesulitan pada satu atau lebih kemampuan seperti mendengar, berbicara, membaca, menulis, menghitung, atau bernalar.</p>
  <p>Karena itu, jawaban yang paling tepat adalah kesulitan dalam menguasai membaca, menulis, atau menghitung.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena kurang perhatian adalah ciri ADHD, terutama aspek inattention, seperti sulit fokus, sulit memenuhi tenggat, dan sulit bertindak terencana.</p>
  <p>Pilihan 3 salah karena sulit diam juga lebih sesuai dengan ADHD, terutama gejala hiperaktivitas, seperti tidak bisa duduk tenang atau terus menggerakkan tangan dan kaki.</p>
  <p>Pilihan 4 salah karena gangguan perkembangan, termasuk learning disability, dipahami berkaitan dengan fungsi otak. Mekanismenya memang belum sepenuhnya jelas, tetapi bukan berarti tidak ada gangguan fungsi otak.</p>
  <p>Pilihan 5 salah karena learning disability bukan akibat cara orang tua mendidik, kurang kasih sayang, atau kurang usaha dari anak.</p>
  <p>Jadi, jangan menyalahkan anak atau keluarga. Yang penting adalah memahami pola kesulitan belajar dan memberi dukungan yang sesuai.</p>
</section>`.trim(),

  '2023-055': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Ataksia atau gangguan koordinasi gerak.</strong></p>
  <p>Spinocerebellar degeneration adalah penyakit langka yang berkaitan dengan kelainan pada sirkuit saraf di serebelum dan medula spinalis.</p>
  <p>Gejala pada soal adalah tangan bergetar saat mencoba mengambil benda, tubuh goyah saat berdiri atau berjalan, dan bicara tidak jelas karena artikulasi terganggu.</p>
  <p>Gejala-gejala ini menunjukkan ataksia, yaitu hilangnya kemampuan mengoordinasikan otot untuk gerakan yang halus dan terarah.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena motor paralysis adalah kondisi otot tidak dapat digerakkan sesuai kehendak akibat gangguan otak, medula spinalis, atau saraf perifer. Ini berbeda dari ataksia, yang lebih berupa gerakan tidak terkoordinasi.</p>
  <p>Pilihan 3 salah karena kontraktur sendi adalah sendi menjadi kaku dan gerakannya terbatas, biasanya karena jarang digerakkan akibat penyakit atau cedera.</p>
  <p>Pilihan 4 salah karena atrofi otot adalah serabut otot mengecil dan kekuatan otot menurun. Ini merupakan gejala utama pada ALS, yang berkaitan dengan gangguan saraf motorik.</p>
  <p>Pilihan 5 salah karena rigiditas otot adalah otot menjadi kaku dan sulit rileks sehingga gerakan menjadi tidak halus. Ini termasuk salah satu tanda utama penyakit Parkinson.</p>
  <p>Kata kunci spinocerebellar degeneration adalah <strong>goyah, gerakan tidak terkoordinasi, tremor saat melakukan gerakan, dan bicara tidak jelas</strong>.</p>
</section>`.trim(),

  '2023-056': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Terlibat agar Bさん sendiri dapat memutuskan dan menjalankan tindakannya.</strong></p>
  <p>Soal ini menanyakan sikap care worker saat mendukung Bさん yang memiliki skizofrenia dan mulai memikirkan pekerjaan.</p>
  <p>Pada skizofrenia, ada gejala positif seperti halusinasi dan delusi, serta gejala negatif seperti menurunnya motivasi dan spontanitas.</p>
  <p>Bさん sudah membaik dalam hal halusinasi dan delusi, tetapi motivasinya masih rendah. Dukungan harus menghormati kemandirian dan keputusan diri Bさん.</p>
  <p>Karena itu, care worker perlu mendampingi agar Bさん sendiri dapat memilih, memutuskan, dan menjalankan langkahnya.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena penjelasan harus diberikan dengan kata dan cara yang mudah dipahami, bukan dengan bahasa yang samar.</p>
  <p>Pilihan 2 salah karena care worker bukan langsung menggantikan semua prosedur. Perannya adalah membantu pengguna memahami dan mengekspresikan kebutuhannya.</p>
  <p>Pilihan 3 salah karena yang menentukan kehidupan dan pekerjaan adalah Bさん sendiri, bukan care worker yang memaksakan dukungan yang dianggap benar.</p>
  <p>Pilihan 4 salah karena menurunnya motivasi adalah bagian dari gejala skizofrenia. Memerintah dengan keras bisa memperburuk kondisi.</p>
  <p>Dukungan yang tepat adalah menghormati <strong>self-determination</strong> dan berjalan sesuai kondisi Bさん.</p>
</section>`.trim(),

  '2023-057': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mengembangkan sumber daya sosial di wilayah.</strong></p>
  <p>Soal ini menanyakan fungsi dan peran council dalam sistem dukungan disabilitas ketika ada kekurangan layanan di wilayah.</p>
  <p>Dalam kasus ini, keluarga ingin menggunakan dukungan perkembangan dan short stay untuk anak yang membutuhkan ventilator 24 jam, manajemen nutrisi, dan manajemen suhu tubuh.</p>
  <p>Masalahnya bukan hanya satu keluarga, tetapi di kota tersebut memang tidak ada penyedia layanan yang sesuai. Jadi, masalah utamanya adalah kekurangan sumber daya sosial.</p>
  <p>Karena itu, peran council yang paling diharapkan adalah mengembangkan sumber daya sosial wilayah, seperti layanan, tenaga, organisasi, dan sistem yang bisa menjawab kebutuhan warga.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena menyebarkan informasi tentang kasus sulit atau kekurangan sumber daya adalah fungsi informasi, tetapi belum menyelesaikan kekurangan layanan itu sendiri.</p>
  <p>Pilihan 2 salah karena pengembangan kegiatan advokasi hak bukan jawaban paling langsung untuk masalah tidak adanya layanan.</p>
  <p>Pilihan 4 salah karena meningkatkan kualitas anggota adalah fungsi pendidikan, tetapi inti kasus adalah kurangnya layanan di daerah.</p>
  <p>Pilihan 5 salah karena evaluasi operasi pusat konsultasi dasar adalah fungsi evaluasi, bukan solusi utama untuk kekurangan layanan.</p>
  <p>Kesimpulannya, jika masalahnya adalah "layanan yang dibutuhkan tidak ada", maka jawabannya adalah <strong>pengembangan sumber daya sosial</strong>.</p>
</section>`.trim(),

  '2023-058': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Consultation support specialist mengadakan service staff meeting.</strong></p>
  <p>Soal ini menanyakan peran profesi dan lembaga dalam kerja sama multidisiplin pada layanan kesejahteraan disabilitas.</p>
  <p>Eさん berusia 38 tahun, memiliki hemiplegia kanan dan gangguan bahasa setelah stroke, serta menggunakan layanan kesejahteraan disabilitas. Karena usianya 38 tahun, konteks utamanya bukan asuransi care lansia.</p>
  <p>Dalam layanan kesejahteraan disabilitas, consultation support specialist ditempatkan di kantor dukungan konsultasi tertentu. Perannya antara lain membuat service use plan dan mengadakan service staff meeting.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena care manager bekerja dalam sistem asuransi care. Eさん berusia 38 tahun sehingga bukan target utama asuransi care.</p>
  <p>Pilihan 2 salah karena surat pendapat dokter untuk care need certification juga berkaitan dengan sistem asuransi care.</p>
  <p>Pilihan 3 salah karena basic consultation support center adalah lembaga konsultasi komprehensif untuk penyandang disabilitas di wilayah. Disability welfare plan dibuat oleh municipality atau prefektur berdasarkan kebijakan dasar nasional, bukan oleh staf pusat tersebut.</p>
  <p>Pilihan 4 salah karena community comprehensive support center adalah lembaga berdasarkan undang-undang asuransi care. Disability support category certification dilakukan oleh municipality.</p>
  <p>Perbedaan penting: <strong>care manager dan care service plan</strong> untuk asuransi care, sedangkan <strong>consultation support specialist dan service use plan</strong> untuk kesejahteraan disabilitas.</p>
</section>`.trim(),

  '2023-059': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Barang steril memiliki tanggal kedaluwarsa.</strong></p>
  <p>Care worker perlu memahami disinfeksi dan sterilisasi untuk menjaga kebersihan, mencegah infeksi, dan mendukung medical care seperti suction dahak atau nutrisi enteral.</p>
  <p>Sterile item dapat mengalami penurunan kualitas bahan seiring waktu. Karena itu, barang steril memiliki masa berlaku.</p>
  <p>Sebelum digunakan, perlu dipastikan ada tanda sudah steril, masih dalam tanggal berlaku, dan kemasan belum dibuka.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena disinfeksi bukan membunuh semua mikroorganisme. Disinfeksi berarti membunuh atau melemahkan mikroorganisme patogen seperti bakteri dan virus.</p>
  <p>Pilihan 2 salah karena mencampur beberapa cairan disinfektan berbahaya dan tidak boleh dilakukan. Misalnya sodium hypochlorite jika dicampur dengan pembersih asam atau alkohol dapat menghasilkan gas beracun.</p>
  <p>Pilihan 4 salah karena air panas di rumah digunakan untuk disinfeksi, bukan sterilisasi. Disinfeksi air panas misalnya dilakukan dengan air 80 derajat selama 10 menit untuk menurunkan bakteri umum sampai tingkat tidak infeksius.</p>
  <p>Pilihan 5 salah karena disinfeksi tangan menggunakan alkohol. Sodium hypochlorite digunakan untuk benda atau linen tertentu, misalnya terkait norovirus atau alat tertentu, bukan untuk tangan.</p>
  <p>Perbedaan penting: <strong>disinfeksi menurunkan atau mematikan patogen, sterilisasi membunuh atau menghilangkan semua mikroorganisme</strong>.</p>
</section>`.trim(),

  '2023-060': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Dada dan perut mengembang dan mengempis dengan ritme tetap.</strong></p>
  <p>Respirasi adalah salah satu vital sign, bersama suhu tubuh, nadi, tekanan darah, dan kadang tingkat kesadaran.</p>
  <p>Pernapasan normal dilakukan dengan ritme yang teratur karena kerja pusat pernapasan di batang otak.</p>
  <p>Jika dada dan perut mengembang dan mengempis secara teratur, itu menunjukkan pola napas yang normal.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena suara napas seperti "goro-goro" menunjukkan dahak atau benda asing tertahan di saluran napas. Suara napas normal biasanya hanya suara halus udara lewat.</p>
  <p>Pilihan 3 salah karena kuku berwarna ungu menunjukkan sianosis, yaitu kekurangan oksigen dalam darah akibat gangguan napas atau sirkulasi.</p>
  <p>Pilihan 4 salah karena frekuensi napas normal dewasa sekitar 12 sampai 18 kali per menit. Empat puluh kali per menit terlalu cepat.</p>
  <p>Pilihan 5 salah karena napas dengan rahang bawah naik turun disebut mandibular breathing, yang terlihat pada fase akhir hayat.</p>
  <p>Jadi, saat mengamati napas, lihat <strong>frekuensi, ritme, suara napas, warna kulit atau kuku, dan usaha bernapas</strong>.</p>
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
