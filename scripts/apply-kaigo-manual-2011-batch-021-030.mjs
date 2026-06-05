import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2011-021', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mendorong masuk施設.</strong></p>
  <p>Soal ini meminta arah kebijakan障害者福祉 yang <strong>tidak tepat</strong>. Arah kebijakan modern adalah地域生活,社会参加,相談支援, dan hak yang setara.</p>
  <p>Pilihan 5 tidak tepat karena kebijakan障害者福祉 bukan mendorong施設入所 sebagai arah dasar. Justru yang ditekankan adalah地域移行 dan hidup di masyarakat.</p>
  <p>Pilihan 1 tepat karena市町村 membuat rencana dasar terkait施策障害者 di daerah.</p>
  <p>Pilihan 2 tepat karenaICF membantu melihat fungsi hidup, aktivitas, partisipasi, dan lingkungan secara menyeluruh.</p>
  <p>Pilihan 3 tepat karena啓発・広報 penting untuk mengurangi diskriminasi dan meningkatkan pemahaman masyarakat.</p>
  <p>Pilihan 4 tepat karena相談支援体制 perlu diperkuat agar orang dengan障害 dan keluarga mudah mendapat dukungan.</p>
  <p>Intinya: arah kebijakan adalah地域で暮らす dan社会参加, bukan kembali ke施設中心.</p>
</section>`],
  ['2011-022', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 車いす.</strong></p>
  <p>補装具 adalah alat yang mengganti atau melengkapi fungsi tubuh yang hilang/terganggu, agar aktivitas dan partisipasi menjadi lebih mudah.</p>
  <p>Pilihan 2 benar karena車いす termasuk補装具 dalam障害者自立支援法.</p>
  <p>Pilihan 1シャワーチェアー, pilihan 3特殊寝台, pilihan 4便器, dan pilihan 5褥瘡予防マット lebih dekat ke福祉用具 atau日常生活用具, bukan補装具 utama dalam pilihan ini.</p>
  <p>Contoh補装具 lain adalah義肢,装具,補聴器,義眼,白杖, dan車いす.</p>
  <p>Tips: 補装具 = alat untuk mengganti/melengkapi fungsi tubuh. 福祉用具 = alat bantu kehidupan/perawatan.</p>
</section>`],
  ['2011-023', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 胸髄損傷 menyebabkan四肢麻痺.</strong></p>
  <p>Soal ini meminta pernyataan yang <strong>salah</strong>. Lokasi cedera medula spinalis menentukan bagian tubuh yang lumpuh.</p>
  <p>Pilihan 1 salah karena胸髄損傷 umumnya menyebabkan対麻痺 pada kedua tungkai, bukan四肢麻痺. 四肢麻痺 lebih berkaitan dengan頚髄損傷.</p>
  <p>Pilihan 2 benar karena頚髄損傷 dapat disertai膀胱直腸障害.</p>
  <p>Pilihan 3 benar karena脳性麻痺 memiliki gangguan運動 sebagai ciri utama.</p>
  <p>Pilihan 4 benar karena視野狭窄 pada tingkat tertentu termasuk視覚障害.</p>
  <p>Pilihan 5 benar karena二分脊椎 dapat menyebabkan肢体不自由 dan gangguan lain.</p>
  <p>Tips: 頚髄 = tangan dan kaki bisa kena. 胸髄 = terutama kaki dan tubuh bawah.</p>
</section>`],
  ['2011-024', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Dalam日常生活指導, perlindungan sendi sangat penting.</strong></p>
  <p>関節リウマチ adalah penyakit inflamasi kronis yang menyerang banyak sendi, terutama sendi kecil, dan dapat menimbulkan nyeri, bengkak, deformitas, serta kekakuan.</p>
  <p>Pilihan 3 benar karenaリハビリ dan日常生活指導 menekankan関節保護, yaitu mengurangi beban sendi dan mencegah deformitas.</p>
  <p>Pilihan 1 salah karena nyeri biasanya terjadi pada banyak sendi secara simetris, bukan hanya satu sendi.</p>
  <p>Pilihan 2 salah karenaこわばり khas関節リウマチ sering kuat pada pagi hari, bukan sore.</p>
  <p>Pilihan 4 salah karena saat membawa barang sebaiknya gunakan sendi besar dan kedua tangan, bukan membebani sendi kecil jari.</p>
  <p>Pilihan 5 salah karena関節リウマチ lebih banyak pada perempuan.</p>
  <p>Intinya:関節リウマチ = pagi kaku, banyak sendi, perempuan lebih banyak, lindungi sendi.</p>
</section>`],
  ['2011-025', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menjadikan精神障害 akut sebagai target utama.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong>. リハビリテーション精神障害 terutama mendukung pemulihan fungsi hidup dan sosial setelah kondisi lebih stabil.</p>
  <p>Pilihan 2 tidak tepat karena急性期 lebih berfokus pada pengobatan dan stabilisasi gejala. Rehabilitasi utama biasanya setelah fase akut lebih terkontrol.</p>
  <p>Pilihan 1 tepat karena薬物乱用者 juga dapat menjadi対象 rehabilitasi.</p>
  <p>Pilihan 3 tepat karena作業療法 membantu struktur aktivitas, kemampuan sosial, dan fungsi harian.</p>
  <p>Pilihan 4 tepat karena集団精神療法 dapat membantu melalui interaksi dan berbagi pengalaman.</p>
  <p>Pilihan 5 tepat karenaデイケア mendukung ritme hidup, kegiatan, dan hubungan sosial.</p>
  <p>Intinya: fase akut ditangani medis dulu; rehabilitasi membantu kembali ke生活 dan社会参加 secara bertahap.</p>
</section>`],
  ['2011-026', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Semua pendekatan profesi ditentukan oleh dokter.</strong></p>
  <p>Soal ini meminta pernyataan yang <strong>salah</strong>. チームアプローチ berarti banyak profesi bekerja sama dengan tujuan bersama, sambil memakai keahlian masing-masing.</p>
  <p>Pilihan 4 salah karena医師 memang punya peran penting, tetapi bukan berarti semua pendekatan専門職 ditentukan sepihak oleh dokter. Setiap profesi menilai dan memberi intervensi sesuai専門性.</p>
  <p>Pilihan 1 benar karena masing-masing職種 harus menunjukkan専門性.</p>
  <p>Pilihan 2 benar karena memahami pekerjaan profesi lain membuat kerja tim lebih efektif.</p>
  <p>Pilihan 3 benar karena tim perlu共通理解 tentang障害 pengguna.</p>
  <p>Pilihan 5 benar karena rencana支援 harus dipahami bersama.</p>
  <p>Intinya: tim bukan hierarki satu arah saja; tim adalah kolaborasi dengan tujuan yang sama.</p>
</section>`],
  ['2011-027', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 介護福祉士 wajib menjaga連携 dengan関係者福祉サービス sesuai hukum.</strong></p>
  <p>連携 berarti bekerja sama dengan orang dan lembaga terkait agar支援 pengguna tidak terputus. Dalam介護, ini adalah kewajiban profesional.</p>
  <p>Pilihan 2 benar karena介護福祉士 harus menjaga連携 dengan福祉サービス関係者等.</p>
  <p>Pilihan 1 salah karena連携 bukan hanya antar profesi sosial福祉. Bisa melibatkan医療, keluarga,行政,ボランティア, tetangga, dan lainnya.</p>
  <p>Pilihan 3 salah karena連携 bukan masing-masing profesi berjalan dengan tujuan sendiri. Harus ada tujuan dan方針 bersama.</p>
  <p>Pilihan 4 salah karena連携 diperlukan baik在宅 maupun施設.</p>
  <p>Pilihan 5 salah karena情報共有 tetap harus menjagaプライバシー. Informasi dibagikan seperlunya dan dengan aturan.</p>
  <p>Intinya:連携 = tujuan bersama + informasi yang perlu + menjaga privasi.</p>
</section>`],
  ['2011-028', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 社会資源 adalah keseluruhan orang, barang, dana, informasi, hukum, dan layanan.</strong></p>
  <p>社会資源 adalah semua hal yang dapat digunakan untuk membantu menyelesaikan生活問題 pengguna.</p>
  <p>Pilihan 1 benar karena社会資源 mencakup人,物,資金,情報,法制度,サービス, keluarga, komunitas, dan lembaga.</p>
  <p>Pilihan 2 salah karenaソーシャルアクション tidak dilarang. Ini adalah tindakan untuk memperbaiki制度 atau lingkungan sosial.</p>
  <p>Pilihan 3 salah karena自己覚知 berarti援助者 memahami nilai, emosi, bias, dan pola dirinya sendiri, bukan membuat利用者 sadar situasinya.</p>
  <p>Pilihan 4 salah karena逆転移 dapat mengganggu hubungan bantuan jika tidak disadari, bukan otomatis berguna.</p>
  <p>Pilihan 5 salah karena援助者 tidak menyelesaikan masalah menggantikan本人. Tujuannya mendukung本人 agar mampu memilih dan bertindak.</p>
  <p>Intinya: bantuan sosial memakai berbagai社会資源 dan tetap menghormati主体性 pengguna.</p>
</section>`],
  ['2011-029', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 援助者 perlu melakukan振り返り terhadap proses bantuan.</strong></p>
  <p>個別援助 adalah proses yang berjalan bertahap:インテーク,アセスメント,計画,実施,評価,終結. Setiap tahap perlu refleksi.</p>
  <p>Pilihan 5 benar karena援助者 harus meninjau kembali proses bantuan: apakah tujuan tepat, apakah hubungan baik, dan apakah支援 efektif.</p>
  <p>Pilihan 1 salah karenaインテーク bukan wawancara satu arah. Perlu mendengar dan membangun hubungan.</p>
  <p>Pilihan 2 salah karenaアセスメント harus berdasarkan informasi dan kebutuhan利用者, bukan nilai pribadi援助者.</p>
  <p>Pilihan 3 salah karena援助計画 harus melibatkan利用者.</p>
  <p>Pilihan 4 salah karena終結 tidak diputuskan sepihak oleh援助者. Perlu berdasarkan pencapaian tujuan dan kesepakatan.</p>
  <p>Intinya: bantuan yang baik selalu dievaluasi dan direfleksikan, bukan berjalan otomatis.</p>
</section>`],
  ['2011-030', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Warga daerah menjadi主体 untuk membuat「ふれあいサロン」.</strong></p>
  <p>Soal ini menanyakan cara mendorong partisipasi langsung住民 dalam地域福祉活動. Kuncinya adalah warga menjadi pelaku utama, bukan hanya penerima layanan.</p>
  <p>Pilihan 3 benar karenaふれあいサロン yang dibuat oleh地域住民 memberi ruang bertemu, saling mendukung, dan mencegah isolasi.</p>
  <p>Pilihan 1 kurang tepat karena県域 terlalu luas untuk membangun partisipasi langsung komunitas sehari-hari.</p>
  <p>Pilihan 2 lebih menggambarkan pengorganisasian活動訪問介護員, bukan partisipasi langsung warga.</p>
  <p>Pilihan 4 adalah permintaan民生委員 kepada行政, bukan warga langsung menjadi主体.</p>
  <p>Pilihan 5 tidak berhubungan dengan地域福祉活動, melainkan dorongan pembayaran保険料.</p>
  <p>Intinya: partisipasi warga berarti warga sendiri ikut merancang dan menjalankan kegiatan di komunitasnya.</p>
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
console.log(`Updated ${updated} explanations for 2011 batch 021-030.`);
