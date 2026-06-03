import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const explanations = {
  '2024-121': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mengganti ke gelas dengan sedotan.</strong></p>
  <p>Soal ini menanyakan respons介護福祉職 saat Eさん minum teh.</p>
  <p>Eさん memiliki cerebral palsy tipe athetosis dengan gerakan tidak sadar, terutama gerakan leher. Saat membawa gelas ke mulut, teh mulai tumpah.</p>
  <p>Namun, Eさん sehari-hari ingin melakukan hal yang bisa ia lakukan sendiri. Jadi, dukungan harus menjaga kemandiriannya, bukan langsung mengambil alih.</p>
  <p>Gelas dengan sedotan membantu Eさん minum tanpa harus mengangkat dan mengarahkan gelas sampai tepat ke mulut. Ini mengurangi tumpahan dan tetap memungkinkan ia minum sendiri.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena吸い飲み biasanya membuat pengguna perlu memiringkan leher atau kepala, padahal Eさん punya gerakan leher tidak sadar dan keluhan nyeri leher.</p>
  <p>Pilihan 3 salah karena gelas berat justru dapat memperberat gerakan membawa gelas ke mulut dan bisa membuat tumpahan makin sulit dikendalikan.</p>
  <p>Pilihan 4 salah karena memegang gelas dengan dua tangan tidak menyelesaikan masalah gerakan leher tidak sadar.</p>
  <p>Pilihan 5 salah karena total assistance tidak sesuai dengan keinginan Eさん untuk melakukan sendiri, dan ia masih memiliki kemampuan untuk minum dengan alat yang tepat.</p>
  <p>Kesimpulannya, bantuan yang tepat adalah <strong>mengubah alat agar Eさん tetap bisa mandiri</strong>.</p>
</section>`.trim(),

  '2024-122': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 移動支援.</strong></p>
  <p>Soal ini menanyakan layanan yang paling tepat agar Eさん bisa pergi dari rumah ke kelas lukis cat minyak di kota sebelah.</p>
  <p>Masalah utama yang ditanyakan adalah bantuan untuk pergi keluar atau berpindah tempat.</p>
  <p>Eさん memiliki cerebral palsy, yaitu gangguan fungsi motorik. Untuk penyandang disabilitas fisik yang sulit bergerak di luar rumah, layanan yang sesuai adalah移動支援.</p>
  <p>移動支援 mendukung perjalanan keluar rumah untuk kebutuhan hidup dan partisipasi sosial, termasuk pergi ke kegiatan seperti kelas seni.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena自立生活援助 adalah bantuan konsultasi dan nasihat melalui kunjungan berkala agar kehidupan komunitas berjalan lancar, bukan bantuan menemani pergi ke kelas.</p>
  <p>Pilihan 2 salah karena療養介護 adalah layanan untuk penyandang disabilitas yang membutuhkan medical care dan介護 terus-menerus.</p>
  <p>Pilihan 4 salah karena自立訓練 adalah pelatihan untuk meningkatkan fungsi tubuh dan kemampuan hidup, bukan bantuan transportasi atau keluar rumah langsung.</p>
  <p>Pilihan 5 salah karena同行援護 khusus untuk orang dengan gangguan penglihatan yang kesulitan mobilitas.</p>
  <p>Bedakan layanan mobilitas: <strong>gangguan fisik = 移動支援, gangguan penglihatan = 同行援護, gangguan intelektual atau mental dengan risiko perilaku = 行動援護</strong>.</p>
</section>`.trim(),

  '2024-123': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 強度行動障害.</strong></p>
  <p>Soal ini menanyakan kondisi Fさん saat pulang ke rumah.</p>
  <p>Fさん memiliki autism spectrum disorder dan disabilitas intelektual berat. Di tempat layanan ia relatif tenang, tetapi di rumah ia menggigit, menanduk ibunya, dan memukul kepalanya sendiri.</p>
  <p>強度行動障害 adalah kondisi ketika muncul perilaku berat seperti kekerasan, merusak barang, menyakiti diri, berteriak keras, atau perilaku yang sangat memengaruhi keselamatan diri dan orang sekitar.</p>
  <p>Karena Fさん menunjukkan perilaku agresif kepada keluarga dan self-injury, pilihan 4 paling tepat.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena learning disability berkaitan dengan kesulitan membaca, menulis, berhitung, atau memahami, tanpa keterlambatan intelektual umum. Tidak sesuai dengan kasus ini.</p>
  <p>Pilihan 2 salah karena ADHD ditandai oleh inattention, hyperactivity, dan impulsivity, bukan inti perilaku menggigit, menanduk, dan self-injury berat seperti kasus ini.</p>
  <p>Pilihan 3 salah karena higher brain dysfunction terjadi akibat cedera atau penyakit otak, sedangkan kasus ini berdasarkan ASD dan disabilitas intelektual.</p>
  <p>Pilihan 5 salah karena mood disorder adalah gangguan suasana hati seperti depresi atau bipolar, bukan perilaku agresif dan self-injury berat seperti ini.</p>
  <p>Jadi, kata kuncinya adalah <strong>ASD/disabilitas intelektual + kekerasan berat + self-injury + sulit ditangani keluarga</strong>.</p>
</section>`.trim(),

  '2024-124': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. “Kakak sudah menggantikan peran ibu sejak kecil, ya.”</strong></p>
  <p>Soal ini menanyakan respons介護福祉職 kepada kakak Fさん.</p>
  <p>Kakak Fさん sejak kecil pulang langsung ke rumah dan membantu merawat adiknya, menggantikan ibu yang bekerja.</p>
  <p>Setelah Fさん masuk施設, kakaknya berkata merasa seperti meninggalkan adiknya dan merasa bersalah.</p>
  <p>Respons yang paling tepat adalah menerima dan memahami perasaan kakak, bukan menambah beban atau langsung memberi solusi.</p>
  <p>Kalimat “Kakak sudah menggantikan peran ibu sejak kecil, ya” menunjukkan bahwa介護福祉職 mendengarkan pengalaman dan beban yang sudah lama ia tanggung.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena menyuruh tetap merawat dengan kuat justru menambah beban pada kakak yang sudah lama merawat.</p>
  <p>Pilihan 2 salah karena tidak sesuai fakta. Fさん memang memiliki perilaku self-injury dan agresif.</p>
  <p>Pilihan 4 salah karena langsung menyarankan mengurangi kunjungan tidak terlebih dahulu menerima rasa bersalah kakak.</p>
  <p>Pilihan 5 salah karena kakak tidak mengatakan menyesal memilih fasilitas. Menyimpulkan begitu dan mengajak kembali ke home care terlalu terburu-buru.</p>
  <p>Jadi, langkah pertama adalah <strong>mendengarkan dan memvalidasi pengalaman keluarga</strong>.</p>
</section>`.trim(),

  '2024-125': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 計画相談支援.</strong></p>
  <p>Soal ini menanyakan layanan yang digunakan saat meninjau kembali dan memperbaiki dukungan untuk Fさん.</p>
  <p>Dalam障害者総合支援法,相談支援 terbagi menjadi beberapa jenis. Untuk membuat, menyesuaikan, dan meninjau rencana penggunaan layanan障害福祉, yang digunakan adalah計画相談支援.</p>
  <p>計画相談支援 mencakupサービス利用支援, yaitu membuat rencana penggunaan layanan, dan継続サービス利用支援, yaitu memeriksa kondisi penggunaan layanan lalu meninjau dan menyesuaikan rencana.</p>
  <p>Karena kasus ini menyebut meninjau生活 dan支援 selama ini lalu memperbaiki dukungan agar Fさん stabil di施設, pilihan 2 paling tepat.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena地域定着支援 mendukung orang dengan disabilitas yang tinggal sendiri di komunitas, termasuk sistem kontak dan bantuan darurat.</p>
  <p>Pilihan 3 salah karena地域移行支援 membantu orang keluar dari fasilitas atau rumah sakit agar bisa hidup di masyarakat. Fさん saat ini justru sedang meninjau dukungan di施設.</p>
  <p>Pilihan 4 salah karena基幹相談支援センター adalah pusat konsultasi umum di wilayah, tetapi “基幹相談支援” bukan nama layanan yang digunakan untuk revisi rencana ini.</p>
  <p>Pilihan 5 salah karena基本相談支援 adalah pintu awal konsultasi, pemberian informasi, dan nasihat. Untuk penyesuaian rencana layanan, yang tepat adalah計画相談支援.</p>
  <p>Ringkasnya: <strong>rencana layanan dan revisinya = 計画相談支援</strong>.</p>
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
