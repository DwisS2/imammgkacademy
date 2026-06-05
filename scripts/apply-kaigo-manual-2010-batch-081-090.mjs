import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2010-081': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 「眠れないのは辛いですね」</strong></p>
  <p>Soal ini menanyakan respons empatik saat pengguna berkata, “Semalam saya tidak bisa tidur nyenyak.”</p>
  <p><strong>Pilihan 2 benar</strong> karena kalimat ini menerima perasaan pengguna dan mencerminkan rasa sulitnya: “Tidak bisa tidur itu berat ya.” Ini adalah respons empatik.</p>
  <p>Pilihan 1 kurang tepat karena meremehkan keluhan dengan mengatakan kadang memang tidak bisa tidur.</p>
  <p>Pilihan 3 kurang tepat karena membantah pengalaman pengguna dengan fakta “saat patroli terlihat tidur”. Bisa membuat pengguna merasa tidak dipercaya.</p>
  <p>Pilihan 4 terlalu cepat langsung menghubungi perawat tanpa mendengarkan lebih dulu. Bisa dilakukan bila perlu, tetapi respons empatik awal belum ada.</p>
  <p>Pilihan 5 langsung memberi saran untuk tidur, bukan menerima perasaan pengguna.</p>
  <p>Jadi, respons pertama yang empatik adalah mengakui bahwa tidak bisa tidur terasa menyakitkan atau melelahkan.</p>
</section>`,

  '2010-082': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 睡眠</strong></p>
  <p>Soal ini menanyakan faktor yang <strong>tidak tepat</strong> sebagai penyebab kenaikan suhu tubuh.</p>
  <p><strong>Pilihan 4 benar sebagai jawaban</strong> karena saat tidur, metabolisme tubuh biasanya menurun dan suhu tubuh cenderung turun, bukan naik.</p>
  <p>Pilihan 1, makan, dapat menaikkan suhu tubuh karena metabolisme meningkat setelah makan.</p>
  <p>Pilihan 2, mandi, terutama mandi air hangat, dapat menaikkan suhu tubuh.</p>
  <p>Pilihan 3, olahraga, menaikkan produksi panas tubuh.</p>
  <p>Pilihan 5, kegembiraan/emosi, dapat meningkatkan aktivitas saraf otonom dan menaikkan suhu tubuh.</p>
  <p>Jadi, yang bukan faktor kenaikan suhu tubuh adalah tidur.</p>
</section>`,

  '2010-083': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 歩行補助つえ</strong></p>
  <p>Soal ini menanyakan福祉用具 yang menjadi objek <strong>貸与</strong> atau peminjaman dalam sistem介護保険.</p>
  <p><strong>Pilihan 3 benar</strong> karena tongkat bantu jalan atau <strong>歩行補助つえ</strong> termasuk福祉用具貸与.</p>
  <p>Pilihan 1,腰掛便座, termasuk alat yang umumnya menjadi対象 pembelian福祉用具, bukan貸与.</p>
  <p>Pilihan 2,簡易浴槽, juga termasuk pembelian alat khusus, bukan貸与.</p>
  <p>Pilihan 4, sabuk bantuan mandi, termasuk alat pembelian.</p>
  <p>Pilihan 5,吊り具 untuk lift移動用リフト, juga termasuk pembelian, sedangkan unit lift-nya dapat menjadi貸与.</p>
  <p>Jadi, dari pilihan yang ada, alat貸与 adalah歩行補助つえ.</p>
</section>`,

  '2010-084': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. ベッドの端に腰掛ける座位では、足底面を床につける。</strong></p>
  <p>Soal ini menanyakan cara mempertahankan postur yang stabil.</p>
  <p><strong>Pilihan 4 benar</strong> karena saat duduk di tepi tempat tidur, telapak kaki harus menapak lantai. Ini memperluas tumpuan dan membuat tubuh lebih stabil.</p>
  <p>Pilihan 1 salah karena saat berdiri, kedua kaki sebaiknya agak dibuka selebar bahu, bukan dirapatkan.</p>
  <p>Pilihan 2 salah karena saat duduk di kursi, berat badan sebaiknya seimbang, bukan ditumpukan ke sandaran tangan sisi dominan.</p>
  <p>Pilihan 3 salah karena tongkat tidak ditempelkan terlalu rapat ke tubuh. Tongkat diletakkan sedikit di samping dan depan agar memberi tumpuan stabil.</p>
  <p>Pilihan 5 salah karena pada posisi miring, tubuh tidak selalu harus lurus kaku. Bantal dapat dipakai untuk menjaga posisi nyaman dan mengurangi tekanan.</p>
  <p>Jadi, duduk di tepi tempat tidur yang stabil membutuhkan telapak kaki menapak lantai.</p>
</section>`,

  '2010-085': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 体温が低下する。</strong></p>
  <p>Soal ini menanyakan gejala dehidrasi lansia yang <strong>tidak tepat</strong>.</p>
  <p><strong>Pilihan 3 tidak tepat</strong> karena dehidrasi sering dapat menyebabkan suhu tubuh meningkat, terutama karena tubuh sulit mengatur panas. Penurunan suhu tubuh bukan gejala khas dehidrasi.</p>
  <p>Pilihan 1 benar sebagai gejala karena saat cairan kurang, jumlah urine menurun.</p>
  <p>Pilihan 2 benar karena ketiak yang biasanya lembap menjadi kering dapat menjadi tanda kurang cairan.</p>
  <p>Pilihan 4 benar karena tatapan kosong, kesadaran menurun, atau tampak lemah dapat muncul pada dehidrasi.</p>
  <p>Pilihan 5 benar karena lidah dan mulut kering adalah tanda umum dehidrasi.</p>
  <p>Jadi, yang tidak sesuai adalah mengatakan suhu tubuh menurun.</p>
</section>`,

  '2010-086': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 水分摂取を制限する。</strong></p>
  <p>Soal ini menanyakan tindakan yang <strong>tidak tepat</strong> saat pengguna fasilitas mengalami diare.</p>
  <p><strong>Pilihan 2 tidak tepat</strong> karena diare menyebabkan kehilangan cairan dan elektrolit. Membatasi cairan dapat memperburuk dehidrasi.</p>
  <p>Pilihan 1 tepat karena diare perlu dilaporkan kepada tenaga medis, terutama untuk mencegah dehidrasi dan infeksi menyebar.</p>
  <p>Pilihan 3 tepat karena setelah BAB, kebersihan area genital/anus penting untuk mencegah iritasi kulit dan infeksi.</p>
  <p>Pilihan 4 tepat karena menjaga perut tidak dingin dapat membantu kenyamanan.</p>
  <p>Pilihan 5 tepat karena isi makanan perlu dicek untuk melihat kemungkinan penyebab atau makanan yang memperberat diare.</p>
  <p>Jadi, pada diare cairan justru perlu dijaga, bukan dibatasi sembarangan.</p>
</section>`,

  '2010-087': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 着替える前に体調を確かめる。</strong></p>
  <p>Soal ini membahas bantuan memakai dan melepas pakaian di fasilitas.</p>
  <p><strong>Pilihan 2 benar</strong> karena sebelum mengganti pakaian,介護従事者 perlu memastikan kondisi tubuh pengguna, seperti lelah, nyeri, demam, pusing, atau sesak.</p>
  <p>Pilihan 1 salah karena mengganti pakaian tidak hanya saat mandi. Pakaian diganti sesuai kebersihan, kenyamanan, cuaca, dan aktivitas.</p>
  <p>Pilihan 3 salah karena tirai kamar harus ditutup untuk menjaga privasi.</p>
  <p>Pilihan 4 kurang tepat karena mengganti pakaian tidak selalu harus telentang. Posisi dipilih sesuai kemampuan dan kenyamanan pengguna.</p>
  <p>Pilihan 5 salah karena pakaian harus dipilih berdasarkan keinginan, kebiasaan, kondisi tubuh, dan kegiatan pengguna, bukan selera petugas.</p>
  <p>Jadi, langkah awal yang tepat adalah memastikan kondisi tubuh sebelum berganti pakaian.</p>
</section>`,

  '2010-088': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 利用者が心地よいと感じる体位にした。</strong></p>
  <p>Soal ini membahas bantuan perubahan posisi atau <strong>体位変換</strong> bagi pengguna yang tidak bisa mengubah posisi sendiri.</p>
  <p><strong>Pilihan 5 benar</strong> karena posisi harus dibuat nyaman bagi pengguna, sambil mencegah nyeri, tekanan, dan luka tekan.</p>
  <p>Pilihan 1 salah karena nyeri bukan alasan untuk tidak melakukan体位変換 sama sekali. Justru perlu cara yang mengurangi nyeri dan mencegah褥瘡.</p>
  <p>Pilihan 2 salah karena meskipun pengguna menutup mata, petugas tetap harus memberi tahu sebelum menyentuh atau mengubah posisi.</p>
  <p>Pilihan 3 salah karena ruang kosong antara tubuh dan matras perlu disangga dengan bantal agar posisi stabil dan tekanan berkurang.</p>
  <p>Pilihan 4 kurang tepat karena menunggu 4 jam terlalu lama bagi orang yang tidak bisa bergerak sendiri. Interval perlu disesuaikan, seringnya lebih pendek, untuk mencegah luka tekan.</p>
  <p>Jadi,体位変換 harus nyaman, aman, dan tetap mencegah tekanan.</p>
</section>`,

  '2010-089': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 唾液の分泌の抑制</strong></p>
  <p>Soal ini menanyakan tujuan perawatan mulut lansia yang <strong>salah</strong>.</p>
  <p><strong>Pilihan 1 salah</strong> karena口腔ケア bukan untuk menekan produksi air liur. Justru perawatan mulut membantu menjaga kelembapan mulut dan merangsang air liur.</p>
  <p>Pilihan 2 benar sebagai tujuan karena口腔ケア membantu mengurangi bau mulut.</p>
  <p>Pilihan 3 benar karena kebersihan mulut membantu mencegah pneumonia aspirasi atau誤嚥性肺炎.</p>
  <p>Pilihan 4 benar karena membersihkan gigi dan gusi membantu mencegah penyakit periodontal.</p>
  <p>Pilihan 5 benar karena mulut yang bersih dan nyaman dapat meningkatkan nafsu makan.</p>
  <p>Jadi, tujuan yang keliru adalah menekan sekresi air liur.</p>
</section>`,

  '2010-090': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. すり傷は、水道水で十分に洗い流す。</strong></p>
  <p>Soal ini membahas pertolongan pertama atau <strong>応急手当</strong>.</p>
  <p><strong>Pilihan 4 benar</strong> karena luka lecet harus dicuci bersih dengan air keran mengalir untuk menghilangkan kotoran dan mengurangi risiko infeksi.</p>
  <p>Pilihan 1 salah karena luka bakar suhu rendah tetap luka bakar. Area yang rusak tidak dipanaskan, tetapi ditangani seperti luka bakar dan didinginkan sesuai kebutuhan.</p>
  <p>Pilihan 2 salah karena perdarahan dari tangan sebaiknya ditekan dan jika mungkin bagian luka ditinggikan lebih tinggi dari jantung.</p>
  <p>Pilihan 3 salah karena tulang patah tidak boleh dipaksa kembali ke posisi normal. Immobilisasi dalam posisi yang ada dan cari bantuan medis.</p>
  <p>Pilihan 5 kurang tepat karena saat makanan tersedak, tindakan pertama tergantung kondisi. Jika masih bisa batuk, dorong batuk. Heimlich dilakukan saat obstruksi berat, bukan selalu pertama.</p>
  <p>Jadi, luka lecet dicuci bersih dengan air mengalir.</p>
</section>`
};

let updated = 0;
for (const question of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations in ${file}`);
