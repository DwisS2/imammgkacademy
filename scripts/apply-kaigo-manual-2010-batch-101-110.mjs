import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2010-101': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 尿路感染症</strong></p>
  <p>Soal ini menanyakan penyakit yang mudah terjadi karena dehidrasi.</p>
  <p><strong>Pilihan 2 benar</strong> karena saat tubuh kekurangan cairan, jumlah urine berkurang. Urine yang sedikit dan pekat membuat bakteri lebih mudah berkembang, sehingga risiko <strong>尿路感染症</strong> meningkat.</p>
  <p>Pilihan 1, hepatitis kronis, tidak terutama disebabkan oleh dehidrasi.</p>
  <p>Pilihan 3, refluks esofagitis, lebih berkaitan dengan asam lambung naik, posisi tubuh, dan fungsi saluran cerna.</p>
  <p>Pilihan 4, pembesaran prostat, berkaitan dengan organ prostat pada pria, bukan akibat dehidrasi.</p>
  <p>Pilihan 5, perdarahan otak, tidak disebut sebagai penyakit yang mudah terjadi langsung karena dehidrasi dalam konteks ini.</p>
  <p>Jadi, dehidrasi meningkatkan risiko infeksi saluran kemih.</p>
</section>`,

  '2010-102': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 抑うつ</strong></p>
  <p>Soal ini menanyakan kondisi yang mudah terjadi pada lansia tirah baring atau寝たきり.</p>
  <p><strong>Pilihan 5 benar</strong> karena orang yang lama di tempat tidur mudah kehilangan peran, aktivitas, dan hubungan sosial. Hal ini dapat menyebabkan depresi atau <strong>抑うつ</strong>.</p>
  <p>Pilihan 1 kurang tepat karena tirah baring lama justru sering menyebabkan hipotensi ortostatik, bukan kenaikan tekanan darah sebagai ciri utama.</p>
  <p>Pilihan 2 bukan ciri khas langsung寝たきり. Suhu tubuh naik lebih berkaitan dengan infeksi atau kondisi lain.</p>
  <p>Pilihan 3 salah karena kurang bergerak menyebabkan kepadatan tulang menurun, bukan meningkat.</p>
  <p>Pilihan 4 salah karena aktivitas rendah sering membuat nafsu makan menurun, bukan meningkat.</p>
  <p>Jadi, salah satu risiko besar寝たきり adalah抑うつ.</p>
</section>`,

  '2010-103': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 起立性低血圧 - 座位の訓練</strong></p>
  <p>Soal ini menanyakan pasangan komplikasi tirah baring dan pencegahannya.</p>
  <p><strong>Pilihan 4 benar</strong> karena <strong>起立性低血圧</strong> dapat terjadi setelah lama berbaring. Latihan duduk atau <strong>座位の訓練</strong> membantu tubuh beradaptasi secara bertahap terhadap posisi tegak.</p>
  <p>Pilihan 1 salah karena kontraktur sendi dicegah dengan latihan rentang gerak atau posisi yang baik, bukan terutama dengan kalsium.</p>
  <p>Pilihan 2 salah karena sisa urine tidak dicegah dengan membatasi cairan. Membatasi cairan dapat memperburuk infeksi dan dehidrasi.</p>
  <p>Pilihan 3 salah karena penurunan fungsi mental tidak dicegah dengan memindahkan ke kamar pribadi. Stimulasi, komunikasi, dan aktivitas justru penting.</p>
  <p>Pilihan 5 kurang tepat karena konstipasi dicegah dengan cairan, serat, aktivitas, dan pola BAB. Enema bukan pencegahan rutin utama.</p>
  <p>Jadi,起立性低血圧 dicegah dengan latihan duduk/berdiri bertahap.</p>
</section>`,

  '2010-104': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 食事の準備を手伝う様子が見られたので、箸を並べてもらった。</strong></p>
  <p>Soal ini membahas介護 untuk lansia認知症 yang tinggal di fasilitas.</p>
  <p><strong>Pilihan 3 benar</strong> karena jika pengguna tampak ingin membantu persiapan makan, memberi peran sederhana seperti menyusun sumpit dapat menjaga kemampuan, harga diri, dan rasa berguna.</p>
  <p>Pilihan 1 salah karena memanggil dari belakang dapat mengejutkan orang dengan認知症. Lebih baik mendekat dari depan dengan tenang.</p>
  <p>Pilihan 2 salah karena barang yang mengingatkan rumah justru bisa memberi rasa aman, bukan langsung dibawa pulang.</p>
  <p>Pilihan 4 salah karena mengatakan “tadi sudah tanya” dapat membuat pengguna malu atau bingung. Jawab dengan sabar.</p>
  <p>Pilihan 5 salah karena saat ingin keluar, perlu memahami alasan dan mengalihkan dengan aman, bukan hanya melarang berada di luar kamar.</p>
  <p>Jadi, dukungan yang tepat adalah memberi peran yang aman dan bermakna.</p>
</section>`,

  '2010-105': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 糖尿病性網膜症 - 網膜出血</strong></p>
  <p>Soal ini menanyakan pasangan penyakit penyebab gangguan penglihatan dan cirinya.</p>
  <p><strong>Pilihan 1 benar</strong> karena <strong>糖尿病性網膜症</strong> dapat menyebabkan perdarahan retina atau <strong>網膜出血</strong>, akibat kerusakan pembuluh darah kecil retina karena diabetes.</p>
  <p>Pilihan 2 salah karena緑内障 berkaitan dengan kerusakan saraf optik dan sering terkait tekanan bola mata, bukan degenerasi sel fotoreseptor retina.</p>
  <p>Pilihan 3 salah karena白内障 adalah kekeruhan lensa, bukan kenaikan tekanan bola mata.</p>
  <p>Pilihan 4 salah karena網膜色素変性症 adalah penyakit degeneratif retina, bukan uveitis.</p>
  <p>Pilihan 5 salah karenaベーチェット病 dapat menyebabkan uveitis, bukan kekeruhan lensa sebagai ciri utama.</p>
  <p>Jadi, pasangan yang benar adalah diabetes retinopathy dengan perdarahan retina.</p>
</section>`,

  '2010-106': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 中耳 - 気圧の調節をする</strong></p>
  <p>Soal ini menanyakan struktur telinga dan fungsinya.</p>
  <p><strong>Pilihan 3 benar</strong> karena telinga tengah atau <strong>中耳</strong> berhubungan dengan tuba eustachius, yang membantu menyesuaikan tekanan udara antara telinga tengah dan luar.</p>
  <p>Pilihan 1 salah karena keseimbangan tubuh berkaitan dengan telinga dalam, bukan telinga luar.</p>
  <p>Pilihan 2 salah karena mengumpulkan suara adalah fungsi daun telinga/telinga luar. Gendang telinga menerima getaran suara.</p>
  <p>Pilihan 4 salah karena mengubah suara menjadi sinyal listrik terjadi di koklea telinga dalam, bukan rongga timpani.</p>
  <p>Pilihan 5 salah karena telinga dalam tidak “menggetarkan suara”, tetapi mengubah getaran menjadi impuls saraf dan juga berperan dalam keseimbangan.</p>
  <p>Jadi,中耳 membantu pengaturan tekanan udara.</p>
</section>`,

  '2010-107': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. ファックスやメールは、通信手段として有効である。</strong></p>
  <p>Soal ini membahas sarana komunikasi bagi orang dengan gangguan pendengaran.</p>
  <p><strong>Pilihan 5 benar</strong> karena fax dan email menggunakan tulisan, sehingga efektif sebagai sarana komunikasi jarak jauh bagi orang dengan聴覚障害.</p>
  <p>Pilihan 1 kurang tepat karena筆談 bisa akurat, tetapi tidak selalu cepat dan sulit menyampaikan nuansa halus dalam waktu singkat.</p>
  <p>Pilihan 2 salah karena memakai alat bantu dengar pertama kali tidak langsung membuat orang mendengar seperti orang tanpa gangguan pendengaran. Perlu penyesuaian dan latihan.</p>
  <p>Pilihan 3 salah karena orang yang kehilangan pendengaran pada usia lanjut tidak otomatis cocok dengan bahasa isyarat atau finger spelling. Banyak yang lebih terbiasa dengan tulisan atau alat bantu dengar.</p>
  <p>Pilihan 4 kurang tepat karena人工内耳 bukan sekadar untuk semua orang yang masih punya sisa pendengaran. Indikasinya perlu penilaian medis khusus.</p>
  <p>Jadi, fax dan email adalah alat komunikasi yang efektif.</p>
</section>`,

  '2010-108': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 肩甲骨部</strong></p>
  <p>Soal ini menanyakan lokasi luka tekan yang <strong>keliru</strong> untuk orang dengan cedera sumsum tulang belakang lumbal atau <strong>腰髄損傷</strong>.</p>
  <p>腰髄損傷 terutama memengaruhi tubuh bagian bawah. Risiko褥瘡 tinggi pada area yang menahan tekanan saat duduk atau berbaring, seperti sakrum, tumit, maleolus, dan tuberositas ischium.</p>
  <p><strong>Pilihan 1 benar sebagai jawaban</strong> karena area scapula atau肩甲骨部 bukan lokasi khas utama terkait腰髄損傷 dibanding area bawah tubuh yang lebih berisiko.</p>
  <p>Pilihan 2,外果部, dapat mengalami tekanan saat posisi miring.</p>
  <p>Pilihan 3,仙骨部, adalah lokasi褥瘡 yang sangat umum.</p>
  <p>Pilihan 4,踵骨部, juga mudah tertekan saat berbaring.</p>
  <p>Pilihan 5,坐骨結節部, berisiko tinggi saat duduk di kursi roda.</p>
  <p>Jadi, yang bukan lokasi khas pada konteks腰髄損傷 adalah肩甲骨部.</p>
</section>`,

  '2010-109': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 水分摂取量は医師の指示を守るように説明した。</strong></p>
  <p>Soal ini membahas kehidupan sehari-hari pengguna dengan gangguan fungsi ginjal yang menjalani hemodialisis atau <strong>血液透析</strong>.</p>
  <p><strong>Pilihan 4 benar</strong> karena asupan cairan pada pasien dialisis harus mengikuti instruksi dokter. Cairan berlebihan dapat menyebabkan edema, sesak, dan beban jantung.</p>
  <p>Pilihan 1 salah karena garam 10 g/hari terlalu banyak untuk pasien dialisis. Pembatasan garam biasanya diperlukan.</p>
  <p>Pilihan 2 kurang tepat karena setelah dialisis, kondisi tubuh bisa lelah atau tekanan darah tidak stabil. Mandi segera setelah dialisis tidak selalu dianjurkan.</p>
  <p>Pilihan 3 salah karena sayuran mentah tinggi kalium dapat menjadi masalah. Pasien sering perlu mengatur kalium, misalnya dengan merendam atau merebus sayuran sesuai instruksi.</p>
  <p>Pilihan 5 salah karena keluar rumah tidak harus dihindari. Dengan pengaturan kondisi dan jadwal dialisis, aktivitas sosial tetap penting.</p>
  <p>Jadi, cairan harus mengikuti arahan dokter.</p>
</section>`,

  '2010-110': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 幻聴は否定せず本人にとっての事実として認める。</strong></p>
  <p>Soal ini membahas dukungan kehidupan bagi orang dengan gangguan mental.</p>
  <p><strong>Pilihan 5 benar</strong> karena halusinasi dengar atau <strong>幻聴</strong> tidak perlu dibantah keras. Bagi orang tersebut, pengalaman itu terasa nyata. Petugas perlu menerima rasa takut atau kebingungannya tanpa ikut membenarkan isi halusinasi.</p>
  <p>Pilihan 1 salah karena interaksi dengan sesama penyandang gangguan mental tidak harus dihindari. Peer support dapat membantu pemulihan.</p>
  <p>Pilihan 2 salah karena hidup sendiri tidak selalu harus dihindari. Dukungan disesuaikan dengan kemampuan dan kondisi.</p>
  <p>Pilihan 3 salah karena keputusan tentang hidup pengguna tidak seharusnya diserahkan sepenuhnya kepada keluarga. Keinginan本人 tetap dihormati.</p>
  <p>Pilihan 4 salah karena jumlah obat tidak boleh diatur sendiri sesuai rencana keluar. Obat harus diminum sesuai instruksi dokter.</p>
  <p>Jadi, saat ada幻聴, terima pengalaman pengguna dengan tenang tanpa membantah kasar.</p>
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
