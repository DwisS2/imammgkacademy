import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2010-041': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. エリクソンは、「発達段階説」を唱えた。</strong></p>
  <p>Soal ini menanyakan teori perkembangan.</p>
  <p><strong>Pilihan 1 benar</strong> karena Erikson mengemukakan teori tahap perkembangan psikososial atau <strong>発達段階説</strong>. Ia menjelaskan bahwa manusia berkembang melalui beberapa tahap sepanjang hidup, masing-masing dengan tugas perkembangan.</p>
  <p>Pilihan 2 salah karena Watson dikenal dengan behaviorisme dan penekanan pada pembelajaran/lingkungan, bukan成熟優位説.</p>
  <p>Pilihan 3 salah karena Stern dikenal dengan teori konvergensi atau <strong>輻輳説</strong>, bukan学習優位説.</p>
  <p>Pilihan 4 salah karena Piaget dikenal dengan teori perkembangan kognitif, bukan輻輳説.</p>
  <p>Pilihan 5 salah karena Gesell dikenal dengan teori maturasi atau <strong>成熟優位説</strong>, bukan相互作用説.</p>
  <p>Jadi, pasangan yang benar adalah Erikson dengan発達段階説.</p>
</section>`,

  '2010-042': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 喪失体験を引き起こす原因の一つに定年退職がある。</strong></p>
  <p>Soal ini membahas pengaruh psikologis dari penuaan.</p>
  <p><strong>Pilihan 2 benar</strong> karena pensiun atau <strong>定年退職</strong> dapat menjadi pengalaman kehilangan. Orang bisa kehilangan peran kerja, hubungan sosial, rutinitas, dan rasa dibutuhkan.</p>
  <p>Pilihan 1 salah karena pembentukan identitas diri atau自我同一性 terutama menonjol pada masa remaja menurut Erikson, bukan masa lansia.</p>
  <p>Pilihan 3 salah karena kecerdasan yang meningkat berdasarkan pengalaman disebut結晶性知能, bukan流動性知能. 流動性知能 cenderung menurun dengan usia.</p>
  <p>Pilihan 4 salah karena informasi dari memori sensorik tidak disimpan semi-permanen. Memori sensorik bertahan sangat singkat.</p>
  <p>Pilihan 5 tidak selalu benar karena menyadari penuaan tidak otomatis meningkatkan interaksi aktif dengan orang lain. Pada sebagian orang justru bisa muncul kecemasan atau penarikan diri.</p>
  <p>Jadi, pensiun adalah salah satu penyebab pengalaman kehilangan pada lansia.</p>
</section>`,

  '2010-043': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 疲れたら休息を促し様子を見る。</strong></p>
  <p>Soal ini membahas depresi pada masa lansia dan respons yang sesuai.</p>
  <p><strong>Pilihan 5 benar</strong> karena pada depresi, ketika pengguna merasa lelah, dukungan yang tepat adalah mendorong istirahat dan mengamati kondisi dengan tenang. Jangan memaksa.</p>
  <p>Pilihan 1 salah karena gejala fisik dan depresi pada lansia sangat berkaitan. Depresi lansia sering muncul sebagai keluhan tubuh, nyeri, sulit tidur, atau tidak nafsu makan.</p>
  <p>Pilihan 2 salah karena depresi dapat berkaitan dengan risiko bunuh diri. Risiko ini harus diperhatikan serius.</p>
  <p>Pilihan 3 salah karena dorongan seperti “ayo semangat” dapat menjadi tekanan bagi orang depresi.</p>
  <p>Pilihan 4 salah karena setelah gejala membaik pun, kembali terlalu cepat ke pekerjaan atau rumah tangga dapat memicu kelelahan dan kekambuhan.</p>
  <p>Jadi, respons yang tepat adalah tidak memaksa, memberi kesempatan istirahat, dan mengamati.</p>
</section>`,

  '2010-044': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 部屋の表示や目印を活用する。</strong></p>
  <p>Soal ini menanyakan dukungan agar lansia dengan demensia di fasilitas merasa lebih stabil secara psikologis.</p>
  <p><strong>Pilihan 5 benar</strong> karena tanda kamar, simbol, warna, foto, atau penanda yang mudah dikenali membantu orang dengan認知症 memahami tempat dan mengurangi kebingungan.</p>
  <p>Pilihan 1 salah karena orang dengan認知症 cenderung lebih tenang dengan benda yang sudah akrab, bukan terus diganti dengan benda baru walaupun praktis.</p>
  <p>Pilihan 2 salah karena sering mengganti kamar membuat orientasi tempat makin kacau dan dapat meningkatkan kecemasan.</p>
  <p>Pilihan 3 salah karena suasana makan juga penting. Nutrisi penting, tetapi suasana yang tenang dan menyenangkan membantu makan dengan lebih baik.</p>
  <p>Pilihan 4 kurang tepat karena pencahayaan memang harus cukup, tetapi “sebisa mungkin terang” dapat menyilaukan dan tidak selalu menenangkan.</p>
  <p>Jadi, penggunaan tanda dan penanda ruangan membantu rasa aman pada lansia認知症.</p>
</section>`,

  '2010-045': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 手足を失った事実の否認は、治療の受け入れを困難にする。</strong></p>
  <p>Soal ini membahas kondisi psikologis orang yang kehilangan tangan atau kaki akibat kecelakaan.</p>
  <p><strong>Pilihan 3 benar</strong> karena penyangkalan terhadap fakta kehilangan anggota tubuh dapat membuat seseorang sulit menerima pengobatan, rehabilitasi, dan penggunaan prostesis.</p>
  <p>Pilihan 1 salah karena banyak orang yang mengalami amputasi merasakan <strong>幻肢</strong>, yaitu sensasi seolah anggota tubuh yang hilang masih ada. Angkanya tidak dapat dianggap kurang dari 50% sebagai pernyataan umum.</p>
  <p>Pilihan 2 salah karena幻肢 dapat disertai nyeri, disebut幻肢痛.</p>
  <p>Pilihan 4 salah karena幻肢 tidak selalu hilang dalam beberapa minggu. Bisa berlangsung lama.</p>
  <p>Pilihan 5 salah karena mengatakan anggota tubuh yang sudah tidak ada masih terasa bukan untuk menarik simpati. Itu pengalaman sensorik yang nyata bagi orang tersebut.</p>
  <p>Jadi, penyangkalan kehilangan anggota tubuh dapat menghambat penerimaan terapi.</p>
</section>`,

  '2010-046': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. セルフヘルプグループへの参加は、回復への支えとなる。</strong></p>
  <p>Soal ini membahas alkoholisme atau <strong>アルコール依存症</strong>.</p>
  <p><strong>Pilihan 4 benar</strong> karena mengikuti kelompok self-help seperti kelompok pemulihan dapat menjadi dukungan penting. Orang dapat berbagi pengalaman, saling mendukung, dan menjaga motivasi untuk tidak minum.</p>
  <p>Pilihan 1 salah karena gejala putus alkohol atau離脱症状 bisa berat dan mengganggu kehidupan, bahkan berbahaya.</p>
  <p>Pilihan 2 salah karena orang dengan ketergantungan sering menyangkal masalahnya meskipun keluarga menunjukkan jumlah minumnya.</p>
  <p>Pilihan 3 salah karena menyadari ketergantungan tidak otomatis membuat orang bisa mengontrol minum sendiri. Perlu pengobatan dan dukungan berkelanjutan.</p>
  <p>Pilihan 5 salah karena alkoholisme dapat disertai hilang ingatan saat minum atau blackout.</p>
  <p>Jadi, kelompok self-help merupakan dukungan pemulihan yang penting.</p>
</section>`,

  '2010-047': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. バウムテストは、実のある木の絵を描画する検査である。</strong></p>
  <p>Soal ini membahas psikotes atau <strong>心理検査</strong>.</p>
  <p><strong>Pilihan 3 benar</strong> karena <strong>バウムテスト</strong> adalah tes menggambar pohon. Biasanya orang diminta menggambar pohon yang berbuah atau pohon tertentu, lalu gambar digunakan sebagai bahan pemahaman psikologis.</p>
  <p>Pilihan 1 salah karena YG性格検査 adalah tes kepribadian berbentuk pertanyaan, bukan melengkapi kalimat. Melengkapi kalimat lebih dekat dengan SCT.</p>
  <p>Pilihan 2 salah karenaコース立方体組み合わせテスト menggunakan kubus untuk menyusun pola, bukan sekadar menyalin gambar dengan menggambar.</p>
  <p>Pilihan 4 salah karena改訂長谷川式簡易知能評価スケール atau HDS-R tidak berisi tugas menggambar. Tes menggambar lebih dikenal pada MMSE.</p>
  <p>Pilihan 5 salah karena PFスタディ bukan tes bercak tinta. Tes bercak tinta adalah Rorschach.</p>
  <p>Jadi,バウムテスト adalah tes menggambar pohon.</p>
</section>`,

  '2010-048': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 箱庭を作ることで退行が起きる。</strong></p>
  <p>Soal ini membahas <strong>箱庭療法</strong>, yaitu terapi sandplay atau terapi kotak pasir.</p>
  <p>Dalam箱庭療法, klien membuat dunia kecil di dalam kotak pasir menggunakan miniatur. Ekspresi nonverbal ini dapat membantu mengungkap kondisi batin.</p>
  <p><strong>Pilihan 4 benar</strong> karena proses membuat箱庭 dapat memunculkan <strong>退行</strong>, yaitu kembali sementara ke keadaan psikologis yang lebih awal/anak-anak. Dalam terapi, ini bisa menjadi bagian dari proses penyembuhan dan ekspresi diri.</p>
  <p>Pilihan 1 salah karena箱庭療法 bukan terutama digunakan sebagai tes intelegensi.</p>
  <p>Pilihan 2 salah karena terapis tidak terus-menerus memberi nasihat saat proses. Klien diberi ruang untuk mengekspresikan diri.</p>
  <p>Pilihan 3 salah karena対象 bukan hanya anak-anak. Orang dewasa juga dapat menggunakan terapi ini.</p>
  <p>Pilihan 5 kurang tepat karena tujuan terapi bukan membuat stres atau kecemasan. Walaupun emosi bisa muncul, prosesnya diarahkan untuk ekspresi dan pemahaman.</p>
  <p>Jadi, karakteristik yang paling tepat adalah kemungkinan munculnya退行 dalam proses membuat箱庭.</p>
</section>`,

  '2010-049': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 民法では、直系血族及び兄弟姉妹は、互いに扶養をする義務があるとしている。</strong></p>
  <p>Soal ini membahas hukum yang berkaitan dengan kehidupan keluarga.</p>
  <p><strong>Pilihan 3 benar</strong> karena民法 menyatakan bahwa keluarga sedarah garis lurus dan saudara kandung, yaitu <strong>直系血族及び兄弟姉妹</strong>, saling memiliki kewajiban扶養.</p>
  <p>Pilihan 1 salah karena dalam児童虐待防止法, kekerasan oleh orang yang tinggal bersama dan berperan dalam pengasuhan juga dapat menjadi masalah perlindungan anak. Tidak hanya orang tua kandung.</p>
  <p>Pilihan 2 salah karenaDV防止法 justru memungkinkan intervensi dan perlindungan terhadap kekerasan pasangan.</p>
  <p>Pilihan 4 salah karena penyalahgunaan atau pembuangan harta lansia secara tidak adil dapat termasuk虐待 ekonomi dalam高齢者虐待防止法.</p>
  <p>Pilihan 5 salah karena成年後見人 tidak harus dipilih dari ahli waris menurut民法. Pengadilan keluarga memilih orang atau法人 yang sesuai.</p>
  <p>Jadi, pernyataan yang benar adalah kewajiban扶養 antara直系血族 dan兄弟姉妹.</p>
</section>`,

  '2010-050': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 牛乳を用いた加工食品は、牛乳が含まれていることの表示が義務づけられている。</strong></p>
  <p>Soal ini membahas susu atau <strong>牛乳</strong>.</p>
  <p><strong>Pilihan 3 benar</strong> karena makanan olahan yang menggunakan susu wajib mencantumkan bahwa produk tersebut mengandung susu. Ini penting terutama untuk orang dengan alergi susu.</p>
  <p>Pilihan 1 salah karena kalsium dalam susu umumnya lebih mudah diserap dibanding sebagian sumber lain seperti ikan kecil, jadi tidak dapat dikatakan hampir sama begitu saja.</p>
  <p>Pilihan 2 salah karena susu setelah sterilisasi harus disimpan pada suhu rendah yang lebih ketat, umumnya 10℃ atau kurang, bukan 20℃ atau kurang.</p>
  <p>Pilihan 4 salah karena lapisan yang muncul di permukaan susu panas bukan karena perubahan laktosa, tetapi terutama karena protein dan lemak susu.</p>
  <p>Pilihan 5 salah karena susu long-life atau LL milk bisa disimpan suhu ruang sebelum dibuka, tetapi setelah dibuka harus disimpan dingin dan segera digunakan.</p>
  <p>Jadi, pernyataan yang benar adalah kewajiban label jika makanan olahan mengandung susu.</p>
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
