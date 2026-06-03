import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';

const explanations = {
  '2023-011': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Isi penjelasan lisan dari pengawas ujian diberikan secara tertulis.</strong></p>
  <p>Soal ini menanyakan reasonable accommodation atau配慮 yang sesuai untuk Fさん dengan gangguan pendengaran bawaan.</p>
  <p>Fさん mengikuti ujian tertulis. Karena masalahnya adalah pendengaran, hambatan utama ada pada penjelasan lisan dari pengawas ujian.</p>
  <p>Jika penjelasan lisan diberikan dalam bentuk tulisan, Fさん bisa memahami aturan dan instruksi ujian dengan kondisi yang setara dengan mahasiswa lain.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena memperpanjang waktu ujian tidak langsung berkaitan dengan gangguan pendengaran dan bisa mengganggu keadilan dengan peserta lain.</p>
  <p>Pilihan 2 salah karena memperbesar huruf lebih sesuai untuk gangguan penglihatan, bukan gangguan pendengaran.</p>
  <p>Pilihan 3 salah karena mengizinkan membawa teks akan mengganggu keadilan ujian.</p>
  <p>Pilihan 5 salah karena membacakan soal tidak membantu orang dengan gangguan pendengaran. Ini lebih sesuai untuk gangguan penglihatan.</p>
  <p>Jadi, reasonable accommodation harus <strong>menghilangkan hambatan pendengaran tanpa memberi keuntungan akademik yang tidak adil</strong>.</p>
</section>`.trim(),

  '2023-012': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Penghapusan hambatan sosial.</strong></p>
  <p>Soal ini menanyakan hal yang baru diatur dalam revisi障害者基本法 tahun 2011 menuju ratifikasi Convention on the Rights of Persons with Disabilities tahun 2014.</p>
  <p>Convention on the Rights of Persons with Disabilities adalah perjanjian internasional PBB untuk memastikan hak asasi, kebebasan dasar, dan martabat penyandang disabilitas.</p>
  <p>Sebelum Jepang meratifikasi perjanjian itu,障害者基本法 direvisi pada tahun 2011.</p>
  <p>Dalam revisi itu, definisi disabilitas diperbarui dengan menekankan bahwa pembatasan dalam kehidupan sehari-hari dan sosial terjadi karena <strong>disabilitas dan hambatan sosial</strong>.</p>
  <p>Karena itu, penghapusan hambatan sosial menjadi konsep penting.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena自立支援医療 untuk rawat jalan psikiatri berkaitan dengan sistem lain dan bukan hal baru dari revisi 2011.</p>
  <p>Pilihan 2 salah karena group home sudah diposisikan sebagai layanan dalam障害者自立支援法 tahun 2006.</p>
  <p>Pilihan 3 salah karena成年後見制度 dibuat melalui revisi tahun 1999.</p>
  <p>Pilihan 5 salah karena Tokyo 2020 Paralympics diputuskan kemudian dan tidak berkaitan langsung dengan revisi障害者基本法 2011.</p>
  <p>Intinya, revisi ini menguatkan cara pandang bahwa masyarakat juga harus <strong>menghapus hambatan yang membatasi penyandang disabilitas</strong>.</p>
</section>`.trim(),

  '2023-013': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mengajukan permohonan pemberian layanan atau支給申請.</strong></p>
  <p>Soal ini menanyakan langkah pertama yang dilakukan pengguna layanan kepada市町村 saat ingin memakai介護給付 berdasarkan障害者総合支援法.</p>
  <p>Untuk menggunakan介護給付, orang pertama-tama mengajukan支給申請 ke kantor市町村 tempat tinggalnya.</p>
  <p>Setelah itu baru dilakukan認定調査, penilaian,認定障害支援区分, penyusunanサービス等利用計画, dan keputusan支給.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena認定調査 dilakukan setelah支給申請 diajukan.</p>
  <p>Pilihan 3 salah karena審査会 dilakukan setelah调查 dan penilaian awal.</p>
  <p>Pilihan 4 salah karena障害支援区分 ditetapkan setelah proses penilaian dan審査会.</p>
  <p>Pilihan 5 salah karenaサービス等利用計画 dibuat setelah区分 dan kebutuhan layanan menjadi jelas.</p>
  <p>Urutannya adalah <strong>支給申請 → 認定調査 → 審査会 → 障害支援区分の認定 → サービス等利用計画</strong>.</p>
</section>`.trim(),

  '2023-014': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Membayar sesuai kemampuan menanggung biaya pengguna layanan.</strong></p>
  <p>Soal ini menanyakan prinsip beban biaya saat menggunakan居宅介護 dalam障害者総合支援法.</p>
  <p>居宅介護 adalah layanan kunjungan ke rumah untuk membantu kehidupan sehari-hari orang dengan disabilitas, misalnya bantuan makan, mandi, eliminasi, memasak, mencuci, membersihkan rumah, dan konsultasi kehidupan.</p>
  <p>Beban pengguna dalam layanan障害福祉 ditentukan berdasarkan kemampuan membayar atau penghasilan.</p>
  <p>Ada batas maksimum pembayaran bulanan sesuai kategori seperti生活保護, low income,一般1, dan一般2. Jadi pengguna tidak membayar melebihi batas itu.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena beban tidak hanya dihitung berdasarkan jenis dan jumlah layanan. Ada batas beban bulanan berdasarkan penghasilan.</p>
  <p>Pilihan 3 salah karena bukan sekadar persentase tetap dari biaya layanan.</p>
  <p>Pilihan 4 salah karena pengguna tidak membayar seluruh biaya layanan.</p>
  <p>Pilihan 5 salah karena bukan berarti semua pengguna tidak membayar sama sekali. Beban ditentukan sesuai kategori penghasilan.</p>
  <p>Jadi, prinsipnya adalah <strong>応能負担</strong>, yaitu beban sesuai kemampuan membayar.</p>
</section>`.trim(),

  '2023-015': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Saat memberikan informasi pribadi kepada pihak ketiga, pada prinsipnya diperlukan persetujuan本人.</strong></p>
  <p>Soal ini menanyakan perlindungan privasi berdasarkan個人情報保護法.</p>
  <p>Informasi pribadi adalah informasi tentang individu yang masih hidup dan dapat mengidentifikasi orang tersebut, termasuk nama, tanggal lahir, gambar, suara, pekerjaan, jabatan, dan nomor identifikasi pribadi seperti My Number.</p>
  <p>Pada prinsipnya, jika informasi pribadi diberikan kepada pihak ketiga, harus ada persetujuan dari本人.</p>
  <p>Pengecualian ada, misalnya berdasarkan hukum atau saat perlu melindungi nyawa, tubuh, atau harta dan sulit mendapat persetujuan, seperti memberi informasi kepada ambulans saat keadaan darurat.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena catatan elektronik atau data digital juga termasuk informasi pribadi.</p>
  <p>Pilihan 2 salah karena nomor identifikasi pribadi seperti My Number termasuk informasi pribadi.</p>
  <p>Pilihan 3 salah karena informasi seperti riwayat hidup pengguna dapat diberikan kepada peserta praktik jika ada persetujuan pengguna dan ada kewajiban menjaga rahasia.</p>
  <p>Pilihan 5 salah karena ketua RT atau自治会長 tidak bebas mendapatkan informasi pribadi tanpa persetujuan. Organisasi seperti自治会 juga tunduk pada aturan perlindungan data pribadi.</p>
  <p>Dalam studi kasus atau presentasi, informasi harus <strong>dianonimkan agar orangnya tidak bisa diidentifikasi</strong>.</p>
</section>`.trim(),

  '2023-016': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Petugas fasilitas介護 yang menemukan虐待 wajib melaporkan.</strong></p>
  <p>高齢者虐待防止法 dibuat tahun 2005 untuk mencegah虐待 terhadap lansia dan menjaga martabat mereka.</p>
  <p>Dalam hukum ini, jika petugas fasilitas atau layanan介護 menemukan虐待 terhadap lansia, ada kewajiban melapor kepada市町村.</p>
  <p>Fasilitas juga wajib menyiapkan langkah pencegahan, seperti pelatihan staf dan sistem penanganan keluhan.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena hukum ini mendefinisikan虐待 oleh養護者 di rumah atau oleh要介護施設従事者等, bukan membagi tempat menjadi rumah, fasilitas, dan rumah sakit.</p>
  <p>Pilihan 2 salah karena対象 tidak hanya pengguna layanan fasilitas介護保険. Lansia 65 tahun ke atas yang mengalami虐待 juga termasuk対象.</p>
  <p>Pilihan 3 salah karena mengikat seseorang di kursi roda agar tidak berkeliaran termasuk身体拘束. Selain kondisi darurat yang sangat terbatas,身体拘束 dapat termasuk虐待 fisik.</p>
  <p>Pilihan 5 salah karena penentuan akhir apakah terjadi虐待 dilakukan oleh市町村, bukan kepala kantor polisi.</p>
  <p>Ingat syarat身体拘束 yang darurat: <strong>切迫性, 非代替性, dan 一時性</strong>. Semua harus terpenuhi.</p>
</section>`.trim(),

  '2023-017': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menyarankan mendapat informasi layanan介護保険 di地域包括支援センター.</strong></p>
  <p>Soal ini menanyakan nasihat yang tepat untuk Gさん yang ingin tetap tinggal berdua dengan ibunya.</p>
  <p>Gさん memiliki developmental disorder dan selama ini merawat ibunya yang memiliki schizophrenia. Sekarang ibunya berusia 65 tahun dan dicurigai mengalami demensia.</p>
  <p>Ibu Gさん berusia 65 tahun, sehingga termasuk第1号被保険者介護保険. Jika mendapat要介護認定, ia dapat menggunakan layanan介護保険.</p>
  <p>地域包括支援センター adalah pusat konsultasi lokal untuk kesehatan dan kehidupan lansia. Karena Gさん ingin tetap hidup bersama ibunya, mendapatkan informasi介護保険 di sana adalah nasihat paling sesuai.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena Gさん tidak sedang berkonsultasi tentang pekerjaan tetap. Fokus masalahnya adalah dukungan untuk hidup bersama ibunya.</p>
  <p>Pilihan 3 salah karena Gさん tidak meminta相談 tentang pengobatan developmental disorder-nya.</p>
  <p>Pilihan 4 salah karena langsung memperkenalkan fasilitas入所 mengabaikan keinginan Gさん untuk tetap tinggal berdua.</p>
  <p>Pilihan 5 salah karena kebutuhan rawat inap psikiatri adalah keputusan medis oleh dokter dan tidak sesuai dengan harapan Gさん.</p>
  <p>Jadi, nasihat yang tepat adalah menghubungkan keluarga ke <strong>地域包括支援センター untuk memikirkan layanan介護保険</strong>.</p>
</section>`.trim(),

  '2023-018': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1.対象 adalah orang yang berisiko tidak dapat mempertahankan kehidupan minimum.</strong></p>
  <p>生活困窮者自立支援法 dibuat untuk mendukung kemandirian orang yang mengalami kesulitan ekonomi sebelum sampai pada生活保護.</p>
  <p>Undang-undang ini menargetkan orang yang karena kondisi kerja, kondisi fisik-mental, hubungan sosial, atau alasan lain sedang mengalami kesulitan ekonomi dan berisiko tidak mampu mempertahankan kehidupan minimum.</p>
  <p>Jadi, pilihan 1 paling tepat.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena給付金 dalam生活困窮者自立支援法 adalah住居確保給付金. 就労自立給付金 terkait生活保護法.</p>
  <p>Pilihan 3 salah karena undang-undang ini tidak memberi biaya medis. Dalam生活保護, bantuan medis diberikan sebagai医療扶助.</p>
  <p>Pilihan 4 salah karena dukungan belajar anak termasuk事業 opsional, bukan wajib. Yang wajib adalah自立相談支援事業 dan住居確保給付金.</p>
  <p>Pilihan 5 salah karena safety net terakhir atau第3のセーフティーネット adalah生活保護. 生活困窮者自立支援法 adalah safety net kedua.</p>
  <p>Ringkasnya: <strong>sebelum jatuh ke生活保護, orang yang berisiko miskin dibantu agar bisa mandiri</strong>.</p>
</section>`.trim(),

  '2023-019': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 円熟型.</strong></p>
  <p>Soal ini menanyakan tipe kepribadian masa tua menurut Reichard.</p>
  <p>Reichard membagi kepribadian lansia berdasarkan cara mereka beradaptasi setelah pensiun dan menghadapi masa tua.</p>
  <p>Hさん hidup sendiri, tetapi aktif ikut kegiatan sosial bersama tetangga, memiliki banyak hobi, punya banyak teman, dan merasa puas dengan hubungan pertemanan.</p>
  <p>Ia juga dinilai menjalani hari-harinya dengan bermakna. Ini sesuai dengan円熟型.</p>
  <p>円熟型 adalah tipe yang menerima hidup dan penuaan, aktif berpartisipasi dalam masyarakat, menikmati kehidupannya, dan memiliki pandangan realistis tentang masa depan.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 1 salah karena自責型 merasa hidupnya gagal dan menyalahkan diri sendiri.</p>
  <p>Pilihan 2 salah karena防衛型 tampak sangat aktif untuk menekan rasa takut dan cemas terhadap penuaan.</p>
  <p>Pilihan 3 salah karena憤慨型 sulit menerima masa lalu dan penuaan, lalu menyalahkan lingkungan atau orang lain.</p>
  <p>Pilihan 5 salah karena依存型 menerima penuaan secara pasif dan cenderung menunggu diajak dalam kegiatan sosial.</p>
  <p>Jadi, Hさん adalah contoh lansia yang <strong>menerima penuaan dan aktif menikmati kehidupan sosial</strong>.</p>
</section>`.trim(),

  '2023-020': `
<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Area visual atau視覚野.</strong></p>
  <p>Soal ini menanyakan lokalisasi fungsi di lobus oksipital otak besar.</p>
  <p>Otak besar secara umum dibagi menjadi empat lobus: frontal, parietal, temporal, dan oksipital.</p>
  <p>視覚野 atau area visual berada di lobus oksipital. Karena itu jawaban 1 tepat.</p>
  <p><strong>Kenapa pilihan lain salah?</strong></p>
  <p>Pilihan 2 salah karena area pendengaran atau聴覚野 berada di lobus temporal.</p>
  <p>Pilihan 3 salah karena area motorik atau運動野 berada di lobus frontal, khususnya precentral gyrus.</p>
  <p>Pilihan 4 salah karena area somatosensori atau体性感覚野 berada di lobus parietal, khususnya postcentral gyrus.</p>
  <p>Pilihan 5 salah karena Wernicke area atau感覚性言語野 berada di lobus temporal.</p>
  <p>Ringkasnya: <strong>oksipital = penglihatan, temporal = pendengaran dan Wernicke, frontal = gerak, parietal = sensasi tubuh</strong>.</p>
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
