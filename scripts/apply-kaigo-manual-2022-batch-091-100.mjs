import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2022-091': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mendukung Fさん agar dapat melihat hal-hal yang masih bisa ia lakukan sendiri.</strong></p>
  <p>Fさん mengalami kelumpuhan berat setelah cedera servikal akibat kecelakaan. Ia sedang berada dalam masa sulit menerima disabilitasnya.</p>
  <p>Kemarahan kepada orang sekitar dapat muncul sebagai bagian dari kebingungan, frustrasi, dan proses adaptasi psikologis.</p>
  <p>Dukungan yang tepat adalah menerima perasaannya dan membantu ia melihat kemampuan yang masih tersisa, agar ia bisa membayangkan kehidupan ke depan secara lebih positif.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 memaksa latihan agar bisa berjalan. Pada kondisi emosi seperti ini, dorongan seperti itu bisa terasa menekan.</p>
  <p>Pilihan 2 menjauh agar tidak terjadi masalah. Ini membuat Fさん terisolasi dan tidak membantu proses penerimaan.</p>
  <p>Pilihan 3 menegur keras sikap hidupnya. Ini dapat memperburuk kemarahan.</p>
  <p>Pilihan 5 membantu semua hal karena disabilitas berat. Ini menghambat kemandirian dan dapat meningkatkan ketergantungan.</p>
  <p>Jadi, fokusnya adalah mendampingi emosi dan mengembangkan kemampuan yang masih ada.</p>
</section>`,

  '2022-092': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Gangguan mempertahankan postur.</strong></p>
  <p>Gさん dengan Parkinson mengalami tubuh condong saat berdiri, sulit berhenti saat berjalan, dan sulit mengubah arah.</p>
  <p>Gejala ini menunjukkan sulit mempertahankan keseimbangan dan postur tubuh, yaitu姿勢保持障害.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 tremor saat istirahat adalah gemetar ketika sedang diam.</p>
  <p>Pilihan 2 kekakuan otot adalah otot terasa kaku dan sulit digerakkan.</p>
  <p>Pilihan 3 akinesia adalah gerakan menjadi sangat sulit atau lambat untuk dimulai.</p>
  <p>Pilihan 4 bradikinesia atau hipokinesia adalah gerakan kecil dan lambat, misalnya langkah menjadi pendek.</p>
  <p>Jadi, kata kunci pada soal adalah pusat berat miring dan sulit menjaga posisi tubuh.</p>
</section>`,

  '2022-093': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Hubungan timbal balik dengan masyarakat atau lingkungan sosial.</strong></p>
  <p>Ecomap adalah alat asesmen yang menggambarkan hubungan seseorang dengan lingkungan sosialnya.</p>
  <p>Di dalamnya dapat terlihat hubungan dengan keluarga, tetangga, layanan kesehatan, sekolah, tempat kerja, lembaga sosial, dan sumber daya masyarakat lain.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 hubungan keluarga lebih tepat digambarkan dengan genogram.</p>
  <p>Pilihan 3 fungsi kognitif dinilai dengan alat asesmen kognitif atau skala terkait demensia.</p>
  <p>Pilihan 4 tingkat kemandirian fungsi dapat dinilai dengan alat seperti Barthel Index.</p>
  <p>Pilihan 5 ADL dinilai dengan skala aktivitas sehari-hari, bukan ecomap.</p>
  <p>Jadi, ecomap membantu memahami jaringan sosial dan sumber dukungan seseorang.</p>
</section>`,

  '2022-094': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Membahas pengembangan sistem dukungan sesuai kondisi nyata di wilayah setempat.</strong></p>
  <p>協議会 dalam 障害者総合支援法 adalah forum untuk membahas dukungan disabilitas di tingkat daerah.</p>
  <p>Tujuannya adalah memperkuat sistem dukungan sesuai kebutuhan dan masalah nyata di wilayah tersebut.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 salah karena anggotanya tidak hanya ahli selain本人 dan keluarga. Pihak terkait, organisasi, profesi,本人, dan keluarga dapat terlibat.</p>
  <p>Pilihan 2 salah karena forum ini tidak menerbitkan療育手帳.</p>
  <p>Pilihan 3 salah karena相談支援専門員 bisa terlibat, tetapi bukan berarti wajib ditempatkan sebagai syarat forum.</p>
  <p>Pilihan 4 salah karena forum ini dibentuk oleh pemerintah daerah seperti市町村, bukan langsung oleh negara.</p>
  <p>Jadi,協議会 adalah tempat koordinasi untuk membangun sistem dukungan daerah.</p>
</section>`,

  '2022-095': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Rencana penggunaan layanan dan sejenisnya atau サービス等利用計画.</strong></p>
  <p>相談支援専門員 membuatサービス等利用計画 ketika penyandang disabilitas akan memakai layanan kesejahteraan disabilitas.</p>
  <p>Rencana ini memuat tujuan, masalah, jenis layanan yang digunakan, jumlah layanan, dan arah dukungan.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 地域福祉計画 adalah rencana kesejahteraan masyarakat pada tingkat wilayah.</p>
  <p>Pilihan 2 個別支援計画 dibuat oleh penyedia layanan berdasarkanサービス等利用計画.</p>
  <p>Pilihan 4 障害福祉計画 adalah rencana pemerintah daerah tentang penyediaan sistem layanan disabilitas.</p>
  <p>Pilihan 5 介護サービス計画 adalah care plan dalam sistem asuransi perawatan lansia, dibuat oleh care manager.</p>
  <p>Jadi, jika pertanyaannya “相談支援専門員 membuat rencana untuk memakai障害福祉サービス”, jawabannya adalahサービス等利用計画.</p>
</section>`,

  '2022-096': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mendampingi rasa cemas keluarga, lalu bersama-sama merapikan dan memikirkan masalah saat ini.</strong></p>
  <p>Hさん masih memiliki hemiplegia kanan dan gangguan bahasa setelah stroke. Istrinya Jさん bekerja paruh waktu, memiliki anak kecil, dan merasa cemas tentang masa depan.</p>
  <p>Dukungan untuk keluarga bukan berarti petugas langsung menentukan keputusan. Yang tepat adalah mendengarkan kecemasan, memahami kondisi keluarga, dan bersama-sama menyusun masalah serta langkah berikutnya.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 mengutamakan perasaan Jさん saja. Perasaan keluarga penting, tetapi keinginan Hさん sebagai pihak utama juga harus dihormati.</p>
  <p>Pilihan 3 meminta Jさん sering datang ke fasilitas. Ini dapat menambah beban dan kecemasan.</p>
  <p>Pilihan 4 profesional memimpin dan menentukan arah. Ini terlalu sepihak dan tidak menghormati本人 serta keluarga.</p>
  <p>Pilihan 5 menyarankan respite care. Respite bisa berguna pada situasi tertentu, tetapi saat ini masalah utamanya adalah kecemasan masa depan dan penataan masalah.</p>
  <p>Jadi, dukungan keluarga dimulai dari mendengar, merapikan masalah, dan berpikir bersama.</p>
</section>`,

  '2022-097': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Delusi barang dicuri.</strong></p>
  <p>Kさん berulang kali mengatakan bahwa buku tabungannya dibawa oleh istri anak laki-lakinya. Ini sesuai denganもの盗られ妄想.</p>
  <p>Delusi ini sering muncul pada Alzheimer ketika orang lupa tempat menyimpan barang, lalu merasa barangnya dicuri.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 hipokondriakal adalah delusi bahwa dirinya sakit atau kondisi tubuhnya bermasalah.</p>
  <p>Pilihan 3 delusi kemiskinan adalah keyakinan berlebihan bahwa dirinya miskin atau tidak punya uang.</p>
  <p>Pilihan 4 delusi bersalah adalah merasa sangat bersalah atas sesuatu secara berlebihan.</p>
  <p>Pilihan 5 delusi cemburu adalah keyakinan pasangan tidak setia tanpa dasar yang nyata.</p>
  <p>Jadi, tuduhan “barang saya diambil” pada demensia adalah ciriもの盗られ妄想.</p>
</section>`,

  '2022-098': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Selimut tebal.</strong></p>
  <p>Lさん tidur pada siang musim panas dengan selimut tebal, tanpa AC, lalu ditemukan banyak berkeringat dan suhu tubuh 38,5 derajat.</p>
  <p>Penyebab paling masuk akal dari kenaikan suhu tubuh adalah panas yang terperangkap oleh selimut tebal pada cuaca panas.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 berkeringat bukan penyebab utama kenaikan suhu. Berkeringat adalah respons tubuh untuk menurunkan suhu.</p>
  <p>Pilihan 3 lapar tidak menjelaskan kenaikan suhu sampai 38,5 derajat dalam situasi ini.</p>
  <p>Pilihan 4 insomnia memang masalah kesehatan, tetapi bukan penyebab langsung suhu tubuh naik saat itu.</p>
  <p>Pilihan 5 konstipasi dapat membuat tidak nyaman, tetapi penyebab yang paling langsung dalam kasus ini adalah selimut tebal dan lingkungan panas.</p>
  <p>Jadi, pada kunjungan rumah musim panas, perhatikan risiko heat illness terutama pada lansia yang tidak memakai pendingin dan memakai selimut tebal.</p>
</section>`,

  '2022-099': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Waktu untuk beradaptasi terhadap terang dan gelap menjadi lebih lama.</strong></p>
  <p>Dengan penuaan, reaksi pupil dan fungsi mata untuk menyesuaikan cahaya melemah. Akibatnya, adaptasi dari terang ke gelap atau sebaliknya membutuhkan waktu lebih lama.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 salah karena lensa mata biasanya menjadi keruh keputihan pada katarak, bukan menjadi cokelat sebagai jawaban umum.</p>
  <p>Pilihan 2 salah karena kemampuan melihat jauh juga dapat menurun, bukan menjadi lebih mudah.</p>
  <p>Pilihan 4 salah karena kemampuan fokus justru melambat atau menurun.</p>
  <p>Pilihan 5 salah karena produksi air mata cenderung menurun, sehingga mata mudah kering.</p>
  <p>Jadi, pada lansia perlu pencahayaan cukup dan waktu adaptasi saat pindah dari area terang ke gelap.</p>
</section>`,

  '2022-100': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Bibir menjadi sulit menutup.</strong></p>
  <p>Pengucapan yang jelas membutuhkan kerja sama lidah, bibir, gigi, langit-langit, air liur, dan otot wajah.</p>
  <p>Jika bibir sulit menutup, bunyi tertentu sulit dibentuk dengan jelas. Akibatnya, ucapan terdengar tidak jelas.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 peningkatan air liur biasanya membantu kelembapan mulut. Mulut yang terlalu kering justru dapat mengganggu bicara.</p>
  <p>Pilihan 2 gerakan lidah aktif membantu artikulasi menjadi lebih jelas.</p>
  <p>Pilihan 3 sudut mulut naik dapat membantu ekspresi dan gerakan otot wajah, bukan penyebab utama bicara tidak jelas.</p>
  <p>Pilihan 4 gigi palsu yang sudah disesuaikan membantu pengucapan. Gigi palsu yang tidak pas justru dapat mengganggu bicara.</p>
  <p>Jadi, kesulitan menutup bibir adalah salah satu penyebab artikulasi menjadi tidak jelas.</p>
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
console.log(`Updated ${updated} explanations for 2022 batch 091-100.`);
