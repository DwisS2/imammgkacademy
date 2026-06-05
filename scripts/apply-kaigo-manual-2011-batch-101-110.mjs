import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2011-101': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. ランクC-1</strong></p>
  <p>Soal ini menanyakan tingkat kemandirian kehidupan sehari-hari lansia dengan disabilitas, atau <strong>障害高齢者の日常生活自立度（寝たきり度）</strong>.</p>
  <p>Kondisinya: sepanjang hari berada di atas tempat tidur, perlu bantuan untuk eliminasi, makan, dan ganti pakaian, tetapi masih bisa membalikkan badan sendiri.</p>
  <p><strong>Pilihan 4 benar</strong> karena <strong>ランクC-1</strong> adalah kondisi hampir seluruh hari di tempat tidur dan perlu bantuan dalam kehidupan sehari-hari, tetapi masih dapat melakukan寝返り atau membalikkan badan sendiri.</p>
  <p>Pilihan 1, ランクJ-2, adalah orang yang cukup mandiri dan bisa keluar rumah di sekitar lingkungan, sehingga tidak sesuai.</p>
  <p>Pilihan 2, ランクA-1, adalah orang yang dapat keluar rumah dengan bantuan atau berada di rumah tetapi tidak sepanjang hari di tempat tidur.</p>
  <p>Pilihan 3, ランクB-2, adalah kondisi lebih banyak di tempat tidur tetapi masih bisa duduk atau berpindah dengan bantuan tertentu. Soal menyebut sepanjang hari di tempat tidur dan perlu bantuan banyak aktivitas.</p>
  <p>Pilihan 5, ランクC-2, adalah kondisi lebih berat, yaitu tidak dapat membalikkan badan sendiri.</p>
  <p>Jadi, kata kuncinya adalah “sepanjang hari di tempat tidur” tetapi “masih bisa membalikkan badan sendiri”, sehingga jawabannya C-1.</p>
</section>`,

  '2011-102': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 側臥位では、両膝が接触しないようにした。</strong></p>
  <p>Soal ini menanyakan posisi tubuh untuk mencegah luka tekan atau <strong>褥瘡</strong> pada lansia yang tirah baring.</p>
  <p><strong>Pilihan 3 benar</strong> karena saat posisi miring atau <strong>側臥位</strong>, kedua lutut dapat saling menekan. Menaruh bantal di antara lutut mencegah tekanan dan gesekan.</p>
  <p>Pilihan 1 salah karena posisi miring justru dapat memberi tekanan pada area trokanter mayor atau <strong>大転子部</strong>. Untuk mengurangi tekanan, posisi miring 30 derajat lebih dianjurkan daripada miring penuh.</p>
  <p>Pilihan 2 salah karena posisi telentang atau <strong>仰臥位</strong> justru memberi tekanan pada sakrum atau <strong>仙骨部</strong>.</p>
  <p>Pilihan 4 kurang tepat karena untuk mengurangi tekanan tumit, tumit perlu dibuat mengambang atau tekanan dialihkan, bukan hanya menjaga pergelangan kaki 90 derajat.</p>
  <p>Pilihan 5 salah karena saat duduk di kursi roda, sudut panggul 45 derajat terlalu menekuk dan tidak stabil. Posisi duduk harus mendukung postur tegak dan distribusi tekanan yang baik.</p>
  <p>Jadi, mencegah lutut saling menekan saat側臥位 adalah tindakan yang tepat.</p>
</section>`,

  '2011-103': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 見当識障害</strong></p>
  <p>Soal ini menanyakan <strong>gejala inti demensia</strong> atau <strong>認知症の中核症状</strong>.</p>
  <p>Gejala inti adalah gejala yang muncul karena gangguan fungsi otak, seperti gangguan memori, gangguan orientasi, gangguan pemahaman dan penilaian, serta gangguan pelaksanaan aktivitas.</p>
  <p><strong>Pilihan 4 benar</strong> karena <strong>見当識障害</strong> adalah gangguan orientasi, misalnya tidak tahu tanggal, tempat, atau siapa orang di sekitarnya. Ini termasuk gejala inti demensia.</p>
  <p>Pilihan 1, halusinasi, termasuk gejala perilaku dan psikologis demensia atau BPSD, bukan gejala inti.</p>
  <p>Pilihan 2, berkeliaran atau徘徊, juga termasuk BPSD.</p>
  <p>Pilihan 3, perilaku tidak bersih atau不潔行為, termasuk gejala perilaku yang muncul akibat kondisi dan lingkungan, bukan gejala inti.</p>
  <p>Pilihan 5, ucapan atau perilaku agresif, juga termasuk BPSD.</p>
  <p>Jadi, yang termasuk中核症状 adalah gangguan orientasi, yaitu見当識障害.</p>
</section>`,

  '2011-104': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 滲出性中耳炎</strong></p>
  <p>Soal ini menanyakan penyebab gangguan pendengaran konduktif atau <strong>伝音性難聴</strong>.</p>
  <p>伝音性難聴 terjadi jika suara sulit dihantarkan melalui telinga luar atau telinga tengah. Masalahnya ada pada jalur penghantaran suara, bukan saraf pendengaran.</p>
  <p><strong>Pilihan 4 benar</strong> karena <strong>滲出性中耳炎</strong> atau otitis media dengan efusi terjadi di telinga tengah dan dapat menghambat penghantaran suara.</p>
  <p>Pilihan 1, presbikusis atau老人性難聴, umumnya termasuk gangguan sensorineural karena penuaan pada telinga dalam atau saraf.</p>
  <p>Pilihan 2, trauma akustik, biasanya merusak telinga dalam akibat suara keras, sehingga lebih dekat ke sensorineural.</p>
  <p>Pilihan 3, tuli mendadak atau突発性難聴, umumnya termasuk sensorineural.</p>
  <p>Pilihan 5, gangguan pendengaran karena infeksi virus, juga biasanya menyerang telinga dalam atau saraf pendengaran.</p>
  <p>Jadi, penyebab伝音性難聴 yang tepat adalah滲出性中耳炎.</p>
</section>`,

  '2011-105': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 身振り</strong></p>
  <p>Soal ini menanyakan cara komunikasi dengan orang yang memiliki <strong>感覚的失語症</strong>, yaitu afasia sensorik.</p>
  <p>Pada afasia sensorik, orang dapat mendengar suara, tetapi sulit memahami makna kata-kata. Karena itu, komunikasi verbal atau tulisan bisa sulit dipahami.</p>
  <p><strong>Pilihan 3 benar</strong> karena gerakan tubuh atau <strong>身振り</strong> dapat membantu menyampaikan makna secara visual dan sederhana.</p>
  <p>Pilihan 1, membaca, kurang tepat karena kemampuan memahami bahasa tertulis juga dapat terganggu.</p>
  <p>Pilihan 2, 触手話, adalah metode komunikasi untuk orang dengan gangguan penglihatan dan pendengaran, bukan utama untuk afasia sensorik.</p>
  <p>Pilihan 4, tabel五十音, lebih cocok untuk orang yang dapat memahami huruf dan memilih huruf, misalnya pada gangguan bicara tertentu, bukan afasia sensorik.</p>
  <p>Pilihan 5, menulis di telapak tangan, juga lebih cocok untuk orang dengan gangguan pendengaran dan penglihatan tertentu.</p>
  <p>Jadi, untuk感覚的失語症, gunakan isyarat tubuh sederhana agar pesan lebih mudah dipahami.</p>
</section>`,

  '2011-106': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 歩行時はつえをつき、体重を支える。</strong></p>
  <p>変形性膝関節症 adalah osteoartritis lutut. Pada kondisi ini, lutut terasa nyeri dan beban pada sendi perlu dikurangi.</p>
  <p><strong>Pilihan 5 benar</strong> karena menggunakan tongkat saat berjalan dapat membantu menopang berat badan dan mengurangi beban pada lutut yang nyeri.</p>
  <p>Pilihan 1 salah karena toilet jongkok atau和式トイレ memberi beban besar pada lutut. Toilet duduk lebih sesuai.</p>
  <p>Pilihan 2 salah karena pemanasan ringan sebelum berjalan dapat membantu mengurangi kaku dan mempersiapkan sendi.</p>
  <p>Pilihan 3 salah karena berjalan di kolam sering bermanfaat, karena daya apung air mengurangi beban pada lutut.</p>
  <p>Pilihan 4 salah karena naik turun tangga memberi beban besar pada lutut, sehingga tidak cocok sebagai olahraga rutin untuk kondisi ini.</p>
  <p>Jadi, dukungan kehidupan sehari-hari yang tepat adalah menggunakan tongkat untuk mengurangi beban lutut saat berjalan.</p>
</section>`,

  '2011-107': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 注意障害</strong></p>
  <p>Soal ini menanyakan gejala dari <strong>高次脳機能障害</strong>, yaitu gangguan fungsi otak tingkat tinggi.</p>
  <p>高次脳機能障害 dapat muncul setelah cedera otak atau stroke. Gejalanya dapat berupa gangguan perhatian, memori, fungsi eksekutif, perilaku, dan emosi.</p>
  <p><strong>Pilihan 1 benar</strong> karena <strong>注意障害</strong> atau gangguan perhatian adalah salah satu gejala khas. Contohnya sulit fokus, mudah teralihkan, atau tidak bisa mengerjakan beberapa hal secara berurutan.</p>
  <p>Pilihan 2, gangguan penglihatan, lebih termasuk gangguan fungsi sensorik.</p>
  <p>Pilihan 3, gangguan artikulasi atau構音障害, adalah gangguan produksi bunyi bicara karena masalah otot atau saraf motorik bicara, bukan gejala utama高次脳機能障害.</p>
  <p>Pilihan 4, gangguan pendengaran, termasuk gangguan sensorik.</p>
  <p>Pilihan 5, gangguan gerak, termasuk gangguan motorik.</p>
  <p>Jadi, gejala yang sesuai dengan高次脳機能障害 adalah注意障害.</p>
</section>`,

  '2011-108': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 吃逆（しゃっくり）が続くときは受診する。</strong></p>
  <p>Soal ini menanyakan perhatian kehidupan sehari-hari bagi orang yang memakai alat pacu jantung tanam atau <strong>埋込式心臓ペースメーカー</strong>.</p>
  <p><strong>Pilihan 5 benar</strong> karena cegukan yang terus-menerus atau <strong>吃逆</strong> dapat menandakan rangsangan diafragma atau masalah terkait alat pacu. Karena itu, perlu memeriksakan diri.</p>
  <p>Pilihan 1 salah karena setelah luka operasi sembuh dan dokter mengizinkan, mandi biasanya tidak harus menjaga permukaan air selalu lebih rendah dari lokasi implan.</p>
  <p>Pilihan 2 kurang tepat karena push-up memberi beban besar pada lengan dan dada, terutama sisi tempat alat dipasang. Aktivitas berat harus mengikuti instruksi dokter.</p>
  <p>Pilihan 3 salah karena penggunaan ponsel perlu hati-hati. Ponsel sebaiknya tidak ditempelkan dekat alat pacu dan lebih aman digunakan di sisi berlawanan.</p>
  <p>Pilihan 4 salah karena pengguna juga perlu belajar memeriksa denyut nadi sendiri sesuai arahan tenaga kesehatan, bukan selalu menunggu tenaga medis.</p>
  <p>Jadi, cegukan yang berlanjut setelah pemasangan pacemaker adalah tanda yang perlu dikonsultasikan.</p>
</section>`,

  '2011-109': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 部屋が掃除されていない場合は、利用者の了解を得て掃除をする。</strong></p>
  <p>Soal ini menanyakan dukungan paling tepat untuk orang dengan gangguan mental atau <strong>精神障害</strong>.</p>
  <p><strong>Pilihan 5 benar</strong> karena ketika kamar tidak dibersihkan, petugas perlu tetap menghormati hak dan wilayah pribadi pengguna. Membersihkan dilakukan setelah mendapat persetujuan pengguna.</p>
  <p>Pilihan 1 salah karena jika pengguna mengatakan “makanan diberi racun”, bertanya “siapa yang memasukkan?” dapat memperkuat waham. Lebih baik menerima rasa takutnya tanpa membenarkan isi waham, lalu memastikan keamanan dan melapor pada tim.</p>
  <p>Pilihan 2 kurang tepat karena pada gangguan mood, sulit bangun pagi bisa menjadi gejala. Membangunkan terus sampai sadar tanpa memahami kondisi dapat menekan pengguna. Perlu dukungan sesuai rencana perawatan.</p>
  <p>Pilihan 3 salah karena keluhan “obat membuat kondisi buruk” tidak cukup dijawab “lihat dulu saja”. Perlu dilaporkan dan dikonsultasikan dengan tenaga medis, karena bisa terkait efek samping atau ketidakpatuhan obat.</p>
  <p>Pilihan 4 salah karena jika tidak memahami ucapan pengguna, petugas tidak boleh pura-pura mengerti dengan mengangguk. Harus memastikan ulang dengan jujur dan tenang.</p>
  <p>Jadi, dukungan yang tepat adalah membantu sambil tetap meminta persetujuan dan menjaga martabat pengguna.</p>
</section>`,

  '2011-110': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 高身長</strong></p>
  <p>Soal ini menanyakan ciri Down syndrome atau <strong>ダウン症候群</strong> yang <strong>salah</strong>.</p>
  <p><strong>Pilihan 2 salah</strong> karena tinggi badan tinggi atau <strong>高身長</strong> bukan ciri khas Down syndrome. Yang lebih sering terlihat adalah pertumbuhan lambat dan tubuh cenderung pendek.</p>
  <p>Pilihan 1 benar sebagai ciri Down syndrome karena sering ada penurunan tonus otot atau <strong>筋緊張低下</strong>, terutama sejak bayi.</p>
  <p>Pilihan 3 benar karena perkembangan motorik dapat terlambat, misalnya duduk, berdiri, atau berjalan lebih lambat.</p>
  <p>Pilihan 4 benar karena dapat terjadi ketidakstabilan atlantoaksial atau <strong>環軸椎不安定</strong>, sehingga perlu perhatian pada gerakan leher tertentu.</p>
  <p>Pilihan 5 benar karena Down syndrome sering disertai penyakit jantung bawaan.</p>
  <p>Jadi, ciri yang keliru adalah tinggi badan tinggi.</p>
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
