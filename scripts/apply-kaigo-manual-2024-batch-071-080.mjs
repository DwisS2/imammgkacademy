import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const explanations = {
  '2024-071': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mengarahkan evakuasi vertikal.</strong></p>
  <p>Soal ini menanyakan tindakan yang tepat ketika fasilitas lansia tiga lantai mendapat peringatan level 3 terkait bahaya banjir.</p>
  <p>Piktogram pada soal menunjukkan bahaya banjir. Peringatan level 3 berarti <strong>lansia dan orang yang membutuhkan waktu lebih lama untuk mengungsi harus mulai evakuasi</strong>.</p>
  <p>Karena fasilitas ini memiliki tiga lantai, tindakan yang paling tepat adalah <strong>evakuasi vertikal</strong>, yaitu naik ke lantai yang lebih tinggi, misalnya lantai 2 atau lantai 3.</p>
  <p>Untuk lansia atau penyandang disabilitas yang sulit pergi jauh ke tempat evakuasi, pindah ke lantai atas bangunan bisa menjadi pilihan yang lebih aman.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena membuka pintu masuk lebih terkait dengan respons saat gempa, bukan banjir.</p>
  <p>Pilihan 2 salah karena menggunakan alat pemadam api adalah tindakan saat kebakaran, bukan saat peringatan banjir.</p>
  <p>Pilihan 4 salah karena memberi kabar kepada keluarga memang penting, tetapi bukan tindakan pertama untuk melindungi keselamatan penghuni.</p>
  <p>Pilihan 5 salah karena memperbaiki benda yang mudah jatuh lebih cocok untuk persiapan gempa.</p>
  <p>Jadi, kata kuncinya adalah <strong>banjir + fasilitas bertingkat + lansia</strong>. Tindakan yang paling tepat adalah mengarahkan penghuni untuk naik ke lantai yang lebih tinggi.</p>
</section>`.trim(),

  '2024-072': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Saat membantu eliminasi, sarung tangan diganti untuk setiap pengguna layanan.</strong></p>
  <p>Soal ini menanyakan tindakan pencegahan infeksi yang tepat di tempat perawatan.</p>
  <p>Dasar pencegahan infeksi adalah <strong>standard precautions</strong>. Artinya, darah, cairan tubuh, muntahan, urine, feses, dan cairan lain harus dianggap berpotensi menularkan infeksi.</p>
  <p>Karena itu, saat membantu eliminasi atau membersihkan kotoran, sarung tangan harus digunakan dan <strong>diganti setiap kali berpindah ke pengguna layanan lain</strong>.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena sabun batang lebih mudah menjadi tempat berkembangnya bakteri. Sabun cair lebih tepat digunakan di fasilitas perawatan.</p>
  <p>Pilihan 2 salah karena tangan yang dipakai menutup mulut saat bersin bisa membawa kuman. Setelah bersin, harus melakukan kebersihan tangan sebelum menyajikan makanan.</p>
  <p>Pilihan 3 salah karena muntahan bisa mengandung virus atau bakteri. Penanganannya harus memakai sarung tangan dan alat pelindung yang sesuai.</p>
  <p>Pilihan 5 salah karena gelas berkumur tidak boleh dipakai bersama. Air liur dapat menjadi jalur penularan infeksi.</p>
  <p>Intinya, pencegahan infeksi dilakukan dengan tiga cara: <strong>menghilangkan sumber infeksi, memutus jalur penularan, dan meningkatkan daya tahan tubuh</strong>.</p>
</section>`.trim(),

  '2024-073': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Membantu minum obat dengan memahami efek samping obat.</strong></p>
  <p>Soal ini menanyakan hal yang tepat dilakukan介護福祉職 saat membantu pengguna layanan minum obat.</p>
  <p>Obat ditentukan oleh dokter.介護福祉職 tidak boleh mengubah waktu, jumlah, atau cara minum obat berdasarkan keputusan sendiri.</p>
  <p>Namun,介護福祉職 perlu memahami efek obat dan efek samping yang mungkin muncul. Jika ada perubahan kondisi sebelum atau sesudah minum obat, informasi itu harus disampaikan kepada tenaga medis.</p>
  <p>Karena itu, pilihan 5 paling tepat.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena waktu minum obat harus mengikuti instruksi dokter, misalnya sebelum makan, sesudah makan, atau sebelum tidur.</p>
  <p>Pilihan 2 salah karena obat yang tersisa tidak boleh dibuang berdasarkan keputusan介護福祉職. Harus dikonsultasikan kepada dokter, perawat, atau apoteker.</p>
  <p>Pilihan 3 salah karena menyatukan beberapa obat dalam satu kemasan hanya boleh dilakukan berdasarkan instruksi dokter atau apoteker.</p>
  <p>Pilihan 4 salah karena dosis obat tidak boleh diubah sesuai kondisi hari itu oleh介護福祉職. Perubahan dosis adalah kewenangan tenaga medis.</p>
  <p>Kesimpulannya, peran介護福祉職 adalah <strong>membantu sesuai instruksi, mengamati kondisi, dan melaporkan perubahan</strong>, bukan mengatur obat sendiri.</p>
</section>`.trim(),

  '2024-074': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Tersenyum dengan ekspresi mata dan mengangguk besar.</strong></p>
  <p>Soal ini menanyakan komunikasi nonverbal yang menunjukkan pemahaman empatik kepada pengguna layanan dengan gangguan pendengaran ringan.</p>
  <p>Cさん memakai alat bantu dengar ringan dan staf sedang memakai masker karena pencegahan infeksi. Karena masker menutupi mulut, ekspresi wajah bagian bawah sulit terlihat.</p>
  <p>Dalam kondisi ini, menunjukkan senyum melalui mata dan mengangguk dengan jelas adalah cara nonverbal yang mudah dipahami.</p>
  <p>Komunikasi nonverbal berarti menyampaikan pesan tanpa kata-kata, misalnya melalui ekspresi wajah, tatapan, anggukan, gerakan tubuh, dan sikap tubuh.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena menulis di kertas termasuk komunikasi verbal tertulis, bukan nonverbal.</p>
  <p>Pilihan 3 salah karena berbicara dekat telinga tetap termasuk komunikasi verbal, dan terlalu dekat juga kurang tepat saat ada pencegahan infeksi.</p>
  <p>Pilihan 4 salah karena mengatakan “saya juga senang” adalah komunikasi verbal.</p>
  <p>Pilihan 5 salah karena papan kana juga termasuk komunikasi verbal melalui tulisan, dan belum tentu diperlukan untuk gangguan pendengaran ringan.</p>
  <p>Jadi, karena yang diminta adalah <strong>nonverbal</strong>, jawaban yang paling sesuai adalah ekspresi mata dan anggukan.</p>
</section>`.trim(),

  '2024-075': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mendengarkan pengalaman keluarga dalam merawat dengan sikap empati.</strong></p>
  <p>Soal ini menanyakan komunikasi yang paling tepat untuk membangun hubungan saling percaya dengan keluarga pengguna layanan.</p>
  <p>Dasar hubungan kepercayaan adalah <strong>mendengarkan, menerima, dan menunjukkan empati</strong>.</p>
  <p>Keluarga sering membawa pengalaman, kesulitan, dan perasaan selama merawat. Ketika介護福祉職 mendengarkan pengalaman itu dengan empati, keluarga akan merasa dipahami.</p>
  <p>Karena itu, pilihan 3 paling tepat.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena mengajarkan teknik perawatan bisa bermanfaat, tetapi itu bukan langkah utama untuk membangun kepercayaan.</p>
  <p>Pilihan 2 salah karena menyarankan kelompok dukungan adalah pemberian informasi, bukan komunikasi utama untuk membangun hubungan.</p>
  <p>Pilihan 4 salah karena menanyakan secara langsung apakah keluarga ingin terus merawat bisa terasa menekan dan dapat merusak hubungan.</p>
  <p>Pilihan 5 salah karena menjelaskan ruang lingkup asuransi perawatan juga termasuk pemberian informasi, bukan inti pembentukan kepercayaan.</p>
  <p>Kesimpulannya, sebelum memberi saran,介護福祉職 perlu <strong>mendengarkan dan memahami perasaan keluarga</strong>.</p>
</section>`.trim(),

  '2024-076': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mengatakan dengan singkat, “Mandi, besok.”</strong></p>
  <p>Soal ini membahas cara berkomunikasi dengan pengguna layanan yang mengalami gangguan bahasa setelah stroke.</p>
  <p>Eさん bisa berbicara, tetapi sulit mengungkapkan isi pikirannya dengan baik. Ia masih bisa memahami kata-kata sehari-hari, tetapi sulit memahami kalimat yang tersambung panjang.</p>
  <p>Kalimat “hari ini tidak mandi, mandinya besok” terlalu panjang untuk kondisi Eさん. Karena itu, informasi perlu disampaikan dengan kata-kata pendek dan jelas.</p>
  <p>“Mandi, besok” adalah bentuk yang lebih mudah dipahami karena memakai kata kunci yang sederhana.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena menanyakan bagian mana yang tidak dipahami tetap membutuhkan kemampuan menjawab dan bisa membuat Eさん bingung.</p>
  <p>Pilihan 3 salah karena “ingin mandi hari ini?” adalah kalimat tanya yang bisa menambah kebingungan.</p>
  <p>Pilihan 4 salah karena mengganti dengan kalimat lengkap tetap sulit dipahami jika masalahnya ada pada pemahaman kalimat.</p>
  <p>Pilihan 5 salah karena mengucapkan satu bunyi demi satu bunyi justru dapat membuat makna kata hilang.</p>
  <p>Untuk afasia, prinsipnya adalah <strong>gunakan kata kunci, kalimat pendek, dan konfirmasi pemahaman secara tenang</strong>.</p>
</section>`.trim(),

  '2024-077': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. “Rasanya sangat berat, ya.”</strong></p>
  <p>Soal ini menanyakan respons yang tepat kepada pengguna layanan dengan kondisi depresi yang mengatakan “ingin mati”.</p>
  <p>Pada orang dengan depresi,介護福祉職 tidak boleh langsung menyemangati, menyalahkan, atau menyangkal perasaannya.</p>
  <p>Yang dibutuhkan pertama adalah menerima perasaan orang tersebut dan menunjukkan empati.</p>
  <p>Kalimat “rasanya sangat berat, ya” menunjukkan bahwa介護福祉職 mendengarkan dan memahami penderitaan Fさん tanpa menghakimi.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena “jangan murung” menyangkal perasaan Fさん.</p>
  <p>Pilihan 3 salah karena “kenapa selalu tidur?” terdengar menyalahkan.</p>
  <p>Pilihan 4 salah karena langsung mengajak pergi berbicara di ruang makan tanpa menerima perasaannya terlebih dahulu.</p>
  <p>Pilihan 5 salah karena “semangat, berusaha lagi” bisa menjadi beban bagi orang yang sedang depresi.</p>
  <p>Dalam kondisi depresi, respons awal yang tepat adalah <strong>mendengarkan, menerima, dan berempati</strong>.</p>
</section>`.trim(),

  '2024-078': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. “Saya membuat Anda terkejut, ya. Mari saya temani berjalan.”</strong></p>
  <p>Soal ini menanyakan respons yang menerima perasaan pengguna layanan dengan gangguan penglihatan pada malam hari.</p>
  <p>Gさん mengalami retinitis pigmentosa dan memiliki rabun senja. Artinya, ia sulit melihat di tempat gelap atau redup.</p>
  <p>Ketika介護福祉職 tiba-tiba menyapa di koridor yang remang-remang, Gさん merasa terkejut dan tidak aman.</p>
  <p>Respons pilihan 1 tepat karena menerima perasaan Gさん, lalu menawarkan bantuan berjalan bersama.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 kurang tepat karena cahaya yang tiba-tiba terlalu terang bisa menyilaukan, dan kalimatnya lebih berupa instruksi daripada penerimaan perasaan.</p>
  <p>Pilihan 3 salah karena latihan braille tidak langsung menjawab rasa terkejut dan tidak aman saat itu.</p>
  <p>Pilihan 4 salah karena tongkat putih tidak selalu diperlukan hanya karena rabun senja, dan ini juga tidak menerima perasaan Gさん.</p>
  <p>Pilihan 5 salah karena “jangan murung, berusahalah” menyangkal perasaan pengguna layanan.</p>
  <p>Jadi, respons yang baik adalah <strong>mengakui rasa terkejutnya terlebih dahulu, lalu memberi bantuan konkret</strong>.</p>
</section>`.trim(),

  '2024-079': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Membagikan masalah kasus dalam tim dan menemukan cara penyelesaiannya.</strong></p>
  <p>Soal ini menanyakan tujuan dari <strong>事例検討</strong> atau pembahasan kasus.</p>
  <p>事例検討 adalah kegiatan membahas kasus nyata dari berbagai sudut pandang untuk memahami masalah dan mencari solusi yang lebih baik.</p>
  <p>Tujuannya bukan sekadar melaporkan, tetapi membuat tim memiliki pemahaman yang sama dan menentukan cara memperbaiki dukungan.</p>
  <p>Karena itu, pilihan 4 paling tepat.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena menjelaskan rencana perawatan kepada keluarga dan mendapatkan persetujuan adalah bagian dari proses care management, bukan tujuan utama pembahasan kasus.</p>
  <p>Pilihan 2 salah karena melaporkan hasil kepada atasan dan meminta persetujuan bukan pembahasan bersama dalam tim.</p>
  <p>Pilihan 3 kurang tepat karena pembahasan rencana perawatan lebih mengarah ke rapat tentang care plan, bukan tujuan utama 事例検討.</p>
  <p>Pilihan 5 salah karena berbagi kekhawatiran harian tiap profesi bukan inti dari pembahasan kasus.</p>
  <p>Intinya, 事例検討 digunakan untuk <strong>memahami masalah kasus, menyatukan pandangan tim, dan mencari solusi dukungan</strong>.</p>
</section>`.trim(),

  '2024-080': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memasukkan kegiatan berbelanja dan memasak.</strong></p>
  <p>Soal ini menanyakan kegiatan rekreasi yang tepat di fasilitas perawatan lansia.</p>
  <p>Rekreasi dalam perawatan bukan hanya hiburan. Rekreasi juga dapat membantu menjaga fungsi tubuh, mencegah penurunan kognitif, meningkatkan semangat hidup, dan menjaga hubungan sosial.</p>
  <p>Kegiatan berbelanja dan memasak adalah contoh rekreasi yang dekat dengan kehidupan sehari-hari. Kegiatan ini dapat melatih kemampuan fisik, kognitif, komunikasi, dan rasa percaya diri.</p>
  <p>Karena itu, pilihan 3 paling tepat.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena rekreasi tidak boleh dipaksakan kepada semua pengguna layanan. Harus mempertimbangkan minat, kondisi, dan pilihan masing-masing orang.</p>
  <p>Pilihan 2 salah karena program tidak harus selalu berbeda setiap kali. Yang penting adalah sesuai kebutuhan dan minat pengguna layanan.</p>
  <p>Pilihan 4 salah karena hobi masa lalu justru penting. Hobi lama bisa memunculkan kenangan dan membantu menjaga identitas diri.</p>
  <p>Pilihan 5 salah karena relawan masyarakat dapat membantu pengguna layanan tetap terhubung dengan lingkungan sosial.</p>
  <p>Jadi, rekreasi yang baik adalah kegiatan yang <strong>bermakna, sesuai minat, dan mendukung kehidupan sehari-hari</strong>.</p>
</section>`.trim(),
};

const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

let updated = 0;
for (const question of data) {
  if (Object.hasOwn(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
console.log(`Updated ${updated} explanations.`);
