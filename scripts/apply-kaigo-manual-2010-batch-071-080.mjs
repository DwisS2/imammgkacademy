import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2010-071': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 意識障害がある。</strong></p>
  <p>Soal ini menanyakan pernyataan yang <strong>salah</strong> tentang Alzheimer type dementia atau <strong>アルツハイマー型認知症</strong>.</p>
  <p><strong>Pilihan 1 salah</strong> karena pada demensia Alzheimer, kesadaran biasanya tetap jernih terutama pada tahap awal. Jika ada gangguan kesadaran mendadak, perlu curiga kondisi lain seperti delirium.</p>
  <p>Pilihan 2 benar sebagai ciri karena ada gangguan intelektual/kognitif.</p>
  <p>Pilihan 3 benar karena gangguan orientasi atau見当識障害 sering muncul, misalnya bingung waktu dan tempat.</p>
  <p>Pilihan 4 benar karena demensia adalah gangguan yang didapat setelah sebelumnya fungsi berkembang, jadi termasuk後天的障害.</p>
  <p>Pilihan 5 benar karena Alzheimer adalah penyebab demensia yang paling banyak.</p>
  <p>Jadi, yang salah adalah mengatakan Alzheimer selalu disertai gangguan kesadaran.</p>
</section>`,

  '2010-072': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 精神保健福祉センターは、精神保健福祉に関する複雑又は困難な相談を扱う。</strong></p>
  <p>Soal ini membahas sistem kesehatan dan kesejahteraan mental atau <strong>精神保健福祉制度</strong>.</p>
  <p><strong>Pilihan 3 benar</strong> karena <strong>精神保健福祉センター</strong> menangani konsultasi yang kompleks atau sulit terkait kesehatan mental dan kesejahteraan mental, serta mendukung lembaga di wilayah.</p>
  <p>Pilihan 1 salah karena bentuk rawat inap pasien gangguan mental tidak dapat digeneralisasi bahwa医療保護入院 paling banyak sebagai pernyataan utama.</p>
  <p>Pilihan 2 salah karena rawat jalan kesehatan mental tidak selalu tanpa beban biaya. Ada sistem pengurangan beban seperti自立支援医療, tetapi tetap ada aturan beban.</p>
  <p>Pilihan 4 salah karena konsultasi精神保健福祉 di保健所 tidak selalu paling banyak berupa datang langsung; konsultasi telepon/kunjungan juga penting.</p>
  <p>Pilihan 5 salah karena gangguan mental termasuk対象 dalam障害者自立支援法.</p>
  <p>Jadi,精神保健福祉センター menangani konsultasi mental yang kompleks atau sulit.</p>
</section>`,

  '2010-073': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 研修会・学会における資料の利用者氏名は、匿名とした。</strong></p>
  <p>Soal ini membahas etika profesi介護福祉士.</p>
  <p><strong>Pilihan 2 benar</strong> karena saat memakai data pengguna untuk pelatihan atau konferensi, nama pengguna harus dibuat anonim untuk menjaga privasi dan rahasia.</p>
  <p>Pilihan 1 salah karena tidur bersama pengguna sampai pagi melanggar batas profesional dan dapat menimbulkan masalah etika.</p>
  <p>Pilihan 3 salah karena kondisi pengguna tidak boleh diberitahukan kepada teman lama melalui telepon tanpa izin pengguna.</p>
  <p>Pilihan 4 salah karena membalas email pribadi saat bekerja menunjukkan kurang profesional.</p>
  <p>Pilihan 5 salah karena menerima hadiah dari keluarga pengguna dapat menimbulkan konflik kepentingan atau perlakuan tidak adil. Biasanya harus ditolak sesuai aturan fasilitas.</p>
  <p>Jadi, menjaga匿名性 dalam materi pelatihan adalah tindakan etis.</p>
</section>`,

  '2010-074': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 「大丈夫です」と言う母親の言葉を信じた。</strong></p>
  <p>Soal ini menanyakan tindakan yang <strong>tidak tepat</strong> saat訪問介護員 menemukan memar seperti dicubit pada lengan ibu yang dirawat anaknya.</p>
  <p>Jika ada kemungkinan虐待, petugas tidak boleh langsung menyimpulkan aman hanya karena pengguna berkata “tidak apa-apa”. Korban bisa takut, menutupi, atau tidak ingin menyusahkan keluarga.</p>
  <p><strong>Pilihan 2 tidak tepat</strong> karena hanya percaya pada kata “大丈夫です” tanpa observasi dan konsultasi dapat membuat虐待 terlewat.</p>
  <p>Pilihan 1 tepat karena perlu melihat apakah ada memar lain.</p>
  <p>Pilihan 3 tepat karena harus berkonsultasi dengan atasan di事業所.</p>
  <p>Pilihan 4 tepat karena mengamati cara anak berinteraksi dengan ibu dapat membantu asesmen.</p>
  <p>Pilihan 5 tepat karena beban介護 anak perlu didengar. Beban berat bisa menjadi faktor risiko虐待 dan membutuhkan dukungan.</p>
  <p>Jadi, dugaan虐待 harus ditangani hati-hati, bukan langsung dianggap aman.</p>
</section>`,

  '2010-075': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 介護従事者の意向を優先する。</strong></p>
  <p>Soal ini menanyakan pernyataan yang <strong>tidak tepat</strong> tentang penyusunan rencana介護.</p>
  <p>介護計画 harus berpusat pada pengguna: kehidupannya selama ini, keinginannya, kemampuan, keluarga, dan situasi saat ini.</p>
  <p><strong>Pilihan 3 tidak tepat</strong> karena keinginan介護従事者 tidak boleh diprioritaskan di atas keinginan dan kebutuhan pengguna.</p>
  <p>Pilihan 1 tepat karena riwayat hidup pengguna penting untuk membuat rencana yang sesuai orangnya.</p>
  <p>Pilihan 2 tepat karena tujuan rencana adalah membantu mewujudkan kehidupan yang diinginkan pengguna.</p>
  <p>Pilihan 4 tepat karena pendapat keluarga juga perlu dipertimbangkan, terutama jika keluarga terlibat dalam perawatan.</p>
  <p>Pilihan 5 tepat karena rencana介護 harus diubah jika kondisi atau situasi pengguna berubah.</p>
  <p>Jadi, rencana介護 bukan untuk memudahkan petugas, tetapi untuk mendukung kehidupan pengguna.</p>
</section>`,

  '2010-076': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 水で冷やす。</strong></p>
  <p>Soal ini menanyakan pertolongan pertama saat pengguna terkena air panas di tungkai.</p>
  <p><strong>Pilihan 5 benar</strong> karena tindakan pertama pada luka bakar adalah mendinginkan area dengan air mengalir atau air bersih. Ini mengurangi panas, nyeri, dan perluasan kerusakan kulit.</p>
  <p>Pilihan 1 salah jika celana menempel pada kulit. Memaksa melepas pakaian dapat merusak kulit. Dinginkan dulu di atas pakaian jika perlu.</p>
  <p>Pilihan 2 salah karena disinfeksi bukan tindakan pertama untuk luka bakar.</p>
  <p>Pilihan 3 salah karena lepuhan atau水泡 tidak boleh dipecahkan. Itu meningkatkan risiko infeksi.</p>
  <p>Pilihan 4 salah karena salep tidak diberikan sembarangan sebelum penilaian medis.</p>
  <p>Jadi, pertolongan pertama luka bakar adalah segera mendinginkan dengan air.</p>
</section>`,

  '2010-077': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 飲みにくい散剤はオブラートに包む。</strong></p>
  <p>Soal ini membahas bantuan minum obat atau <strong>服薬介助</strong>.</p>
  <p><strong>Pilihan 3 benar</strong> karena obat bubuk atau散剤 yang sulit diminum dapat dibungkus denganオブラート agar lebih mudah ditelan, selama sesuai instruksi obat.</p>
  <p>Pilihan 1 salah karena tablet sublingual atau舌下錠 harus diletakkan di bawah lidah agar diserap, bukan dikunyah dan ditelan.</p>
  <p>Pilihan 2 salah karena kapsul tidak boleh dibuka sembarangan. Isi kapsul bisa mengiritasi, berubah cara kerja, atau dosisnya terganggu.</p>
  <p>Pilihan 4 salah karena食間薬 berarti diminum di antara waktu makan, bukan saat sedang makan.</p>
  <p>Pilihan 5 salah karena patch seperti vasodilator tidak ditempel setiap hari di tempat yang sama. Lokasi perlu diganti untuk mencegah iritasi kulit.</p>
  <p>Jadi,散剤 yang sulit diminum dapat dibantu denganオブラート jika diperbolehkan.</p>
</section>`,

  '2010-078': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 行なった介護記録に、記録者の署名をした。</strong></p>
  <p>Soal ini membahas catatan介護 atau <strong>介護記録</strong>.</p>
  <p><strong>Pilihan 2 benar</strong> karena catatan harus jelas siapa yang menulisnya. Tanda tangan atau nama pencatat penting untuk tanggung jawab dan pelacakan informasi.</p>
  <p>Pilihan 1 salah karena catatan resmi tidak memakai pensil. Gunakan alat tulis yang tidak mudah dihapus.</p>
  <p>Pilihan 3 salah karena catatan pengguna tidak langsung dibuang saat退所. Ada aturan penyimpanan dokumen.</p>
  <p>Pilihan 4 salah karena catatan harus membedakan fakta dan dugaan. Spekulasi pencatat tidak boleh dicampur seolah fakta.</p>
  <p>Pilihan 5 salah karena koreksi tidak boleh menggunakan correction fluid. Koreksi dilakukan dengan cara yang tetap meninggalkan catatan asli, misalnya garis dan paraf sesuai aturan.</p>
  <p>Jadi, catatan介護 harus ditandatangani/diberi nama pencatat.</p>
</section>`,

  '2010-079': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 地域包括支援センター - 虐待防止とその早期発見</strong></p>
  <p>Soal ini menanyakan pasangan fasilitas/lembaga dan tugasnya.</p>
  <p><strong>Pilihan 1 benar</strong> karena <strong>地域包括支援センター</strong> memiliki peran dalam hak lansia, termasuk pencegahan虐待 dan deteksi dini.</p>
  <p>Pilihan 2 salah karena居宅介護支援事業所 membuat care plan dan care management, bukan menerbitkan身体障害者手帳.</p>
  <p>Pilihan 3 salah karena社会福祉協議会 tidak mendirikan介護認定審査会. Itu merupakan tugas市町村.</p>
  <p>Pilihan 4 salah karena地域活動支援センター mendukung aktivitas dan kehidupan penyandang disabilitas, bukan mengangkat民生委員.</p>
  <p>Pilihan 5 salah karena介護老人福祉施設 memberikan layanan fasilitas untuk lansia, bukan介護予防マネジメント.介護予防マネジメント terkait地域包括支援センター.</p>
  <p>Jadi, pasangan yang benar adalah地域包括支援センター dengan pencegahan dan penemuan dini虐待.</p>
</section>`,

  '2010-080': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 利用者の服薬状況</strong></p>
  <p>Soal ini menanyakan hal dengan prioritas lebih rendah saat介護福祉士 mempertimbangkan pemilihan福祉用具 untuk居宅介護.</p>
  <p>Untuk memilih福祉用具, yang sangat penting adalah kondisi tubuh pengguna, struktur rumah, penempatan furnitur, cara bergerak, keamanan, dan kemampuan membayar.</p>
  <p><strong>Pilihan 4 benar sebagai jawaban</strong> karena status minum obat memang penting untuk memahami kesehatan umum, tetapi dalam pemilihan福祉用具 prioritasnya lebih rendah dibanding faktor fisik, rumah, dan ekonomi.</p>
  <p>Pilihan 1 penting karena struktur rumah menentukan apakah alat bisa dipakai, misalnya lebar pintu, tangga, dan kamar mandi.</p>
  <p>Pilihan 2 penting karena posisi furnitur memengaruhi jalur gerak dan keamanan.</p>
  <p>Pilihan 3 sangat penting karena alat harus sesuai dengan kemampuan fisik pengguna.</p>
  <p>Pilihan 5 penting karena biaya sewa/pembelian dan beban pengguna harus dipertimbangkan.</p>
  <p>Jadi, dibanding faktor lain,服薬状況 adalah prioritas yang lebih rendah untuk pemilihan福祉用具.</p>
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
