import fs from "node:fs";
import path from "node:path";

const filePath = "lib/jlpt/imported-questions.json";
const resolvedPath = path.resolve(filePath);

if (!fs.existsSync(resolvedPath)) {
  console.error(`Error: File not found at ${resolvedPath}`);
  process.exit(1);
}

const questions = JSON.parse(fs.readFileSync(resolvedPath, "utf8"));

const explanations = {
  "ltw-591": `<p><strong>【Arti Kalimat】</strong><br />ここから 学校 まで ３キロ ぐらい です。<br /><em>(Dari sini sampai sekolah kira-kira 3 kilometer.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しか</strong> : hanya (selalu diikuti kata kerja bentuk negatif)</li>
  <li><strong>2．ごろ</strong> : sekitar (hanya untuk penanda titik waktu spesifik seperti jam)</li>
  <li><strong>3．など</strong> : dan lain-lain</li>
  <li><strong>4．ぐらい</strong> : sekitar / kira-kira [kisaran jumlah/jarak] (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (ぐらい)</strong>. Partikel pembantu <strong>ぐらい (gurai)</strong> digunakan untuk menunjukkan perkiraan atau kisaran jumlah, volume, jangka waktu, atau jarak.
    <ul>
      <li>３キロ (3 kilometer) + <strong>ぐらい (sekitar)</strong> = sekitar 3 kilometer.</li>
    </ul>
  </li>
  <li>Pilihan 2 **ごろ (goro)** salah karena hanya digunakan untuk perkiraan waktu spesifik di kalender atau jam (contoh: ３時ごろ = sekitar jam 3).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan penggunaan kata "sekitar":<br />• <strong>ぐらい (gurai)</strong> = kisaran jumlah/durasi/jarak. Contoh: ３時間ぐらい (sekitar 3 jam).<br />• <strong>ごろ (goro)</strong> = kisaran titik waktu. Contoh: ３時ごろ (sekitar jam 3).</blockquote>`,

  "ltw-592": `<p><strong>【Arti Kalimat】</strong><br />この くつ 屋 では 安 い の は 売 って いません。<br /><em>(Toko sepatu ini tidak menjual yang murah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．で</strong> : di / dengan</li>
  <li><strong>2．が</strong> : penanda subjek</li>
  <li><strong>3．に</strong> : pada / di</li>
  <li><strong>4．の</strong> : yang [nominalisasi kata sifat] (partikel yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (の)</strong>. Partikel <strong>の (no)</strong> di sini berfungsi sebagai kata ganti orang atau benda (nominalisasi kata sifat) untuk menerjemahkan kata "yang".
    <ul>
      <li>安い (murah) + <strong>の (yang)</strong> = yang murah (merujuk pada sepatu murah).</li>
    </ul>
  </li>
  <li>Pola ini menghindari pengulangan kata benda "くつ" (sepatu) yang sudah disebutkan di awal kalimat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan rumus nominalisasi kata sifat berikut:<br />• <strong>[Kata Sifat-i / Kata Sifat-na + な] + の</strong> = Yang [Kata Sifat].<br />• Contoh: 青いの (yang biru), きれいなの (yang cantik).</blockquote>`,

  "ltw-593": `<p><strong>【Arti Kalimat】</strong><br />きのう 友 だちの アンさんは 学校 を 休 みました。<br /><em>(Kemarin Ann, teman saya, absen dari sekolah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．休 みました</strong> : meliburkan diri / absen [kata kerja lampau] (pilihan yang tepat)</li>
  <li><strong>2．休 みでした</strong> : telah libur [kata benda lampau]</li>
  <li><strong>3．休 みです</strong> : libur [kata benda non-lampau]</li>
  <li><strong>4．休 みます</strong> : akan meliburkan diri / absen [kata kerja non-lampau]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (休みました)</strong>.
    <ul>
      <li>Keterangan waktu **きのう (kemarin)** mewajibkan predikat menggunakan bentuk lampau (〜ました / 〜でした).</li>
      <li>Adanya partikel **を (o)** menunjukkan tindakan aktif meliburkan diri menggunakan kata kerja transitif <strong>休む (やすむ - yasumu / meliburkan diri)</strong> -> **休みました**.</li>
    </ul>
  </li>
  <li>Pilihan 2 **休みでした** salah karena "休み" adalah kata benda (hari libur) yang tidak mengambil objek langsung berpartikel **を**. Jika ingin memakai kata benda, kalimatnya menjadi "学校は休みでした" (sekolah kemarin libur).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perhatikan partikel penghubungnya:<br />• <strong>[Tempat/Kegiatan] + を + 休む</strong> = Absen/tidak menghadiri [Tempat].<br />• <strong>[Subjek] + は + 休みだ</strong> = [Subjek] sedang libur.</blockquote>`,

  "ltw-594": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Mengapa Ibu tidur sejak pagi?"</em><br />B: <em>"Karena Ibu sedang sakit..."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いつ</strong> : kapan</li>
  <li><strong>2．どうして</strong> : mengapa / kenapa (kata tanya yang tepat)</li>
  <li><strong>3．いくら</strong> : berapa banyak / berapa harga</li>
  <li><strong>4．どちら</strong> : yang mana (di antara dua pilihan)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (どうして)</strong>. Kalimat jawaban B diakhiri dengan alasan **〜ですから (karena...)**, sehingga kata tanya di kalimat A yang paling logis adalah kata tanya yang menanyakan alasan, yaitu <strong>どうして (doushite - mengapa)</strong>.
    <ul>
      <li><strong>どうして</strong> 朝から寝ていますか (<strong>Mengapa</strong> tidur dari pagi?).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pasangan kata tanya dan jawaban alasan:<br />• Kalimat Tanya: <strong>どうして (Mengapa) / なぜ (Kenapa)</strong>.<br />• Kalimat Jawaban: <strong>〜から (Karena...) / 〜ので (Sebab...)</strong>.</blockquote>`,

  "ltw-595": `<p><strong>【Arti Kalimat】</strong><br />Yamada: <em>"Rin, apakah tahun depan akan pulang ke negara asal?"</em><br />Rin: <em>"Tidak. Saya ingin bekerja di Jepang."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．はたらきたいです</strong> : ingin bekerja (pilihan yang tepat)</li>
  <li><strong>2．はたらきません</strong> : tidak bekerja</li>
  <li><strong>3．はたらきませんでした</strong> : telah tidak bekerja (bentuk lampau)</li>
  <li><strong>4．はたらきたくありません</strong> : tidak ingin bekerja</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (はたらきたいです)</strong>. Rin menjawab **いいえ (tidak)** terhadap pertanyaan pulang kampung, yang berarti dia akan tetap tinggal di Jepang.
    <ul>
      <li>Niat atau keinginan melakukan sesuatu dinyatakan dengan bentuk keinginan **〜たい (tai)**.</li>
      <li>はたらく (bekerja) -> はたらき + <strong>たいです (ingin bekerja)</strong>.</li>
    </ul>
  </li>
  <li>Pilihan 4 salah karena kontradiktif; jika tidak ingin bekerja dan tidak pulang kampung, maknanya menjadi tidak selaras.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola menyatakan keinginan pribadi:<br />• <strong>[Kata Kerja bentuk masu (tanpa masu)] + たいです</strong> = Ingin melakukan...<br />• Contoh: 日本に行きたいです (ingin pergi ke Jepang), 食べたいです (ingin makan).</blockquote>`,

  "ltw-601": `<p><strong>【Arti Kalimat】</strong><br />この 本 は わたし の ではありません。<br /><em>(Buku ini bukan kepunyaan saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．は</strong> : penanda topik utama</li>
  <li><strong>2．の</strong> : milik / kepunyaan (partikel yang tepat)</li>
  <li><strong>3．が</strong> : penanda subjek</li>
  <li><strong>4．へ</strong> : ke arah [tujuan perpindahan]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (の)</strong>. Partikel <strong>の (no)</strong> digunakan untuk menghubungkan dua kata benda dan menyatakan hubungan kepemilikan.
    <ul>
      <li>わたし (saya) + <strong>の (milik)</strong> + ではありません (bukan) = bukan kepunyaan saya.</li>
    </ul>
  </li>
  <li>Pola **わたしの** di sini menggantikan frasa "わたしの本" (buku saya) untuk menghindari pengulangan kata "本".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Penyingkatan kata benda kepemilikan:<br />• <strong>[Pemilik] + の + [Benda]</strong> bisa disingkat menjadi <strong>[Pemilik] + の</strong> (artinya: milik [Pemilik]).<br />• Contoh: これはあなたのペンですか？ (Apakah ini pulpen Anda?) -> いいえ、かれの[ペン]です (Bukan, itu miliknya).</blockquote>`,

  "ltw-602": `<p><strong>【Arti Kalimat】</strong><br />Yamada: <em>"Apakah Furukawa sering pergi ke supermarket?"</em><br />Furukawa: <em>"Ya. Saya pergi 3 kali dalam seminggu."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．に</strong> : per / dalam [frekuensi waktu] (partikel yang tepat)</li>
  <li><strong>2．か</strong> : atau</li>
  <li><strong>3．や</strong> : dan [penyebutan contoh benda]</li>
  <li><strong>4．を</strong> : penanda objek langsung</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (に)</strong>. Partikel <strong>に (ni)</strong> digunakan untuk menandai satuan jangka waktu dasar yang menjadi patokan frekuensi suatu kegiatan.
    <ul>
      <li>一週間 (satu minggu) + <strong>に (dalam/per)</strong> + ３回 (3 kali) = 3 kali dalam seminggu.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus menyatakan frekuensi kegiatan:<br />• <strong>[Rentang Waktu] + に + [Frekuensi] + [Kata Kerja]</strong> = Melakukan [KK] sebanyak [Frekuensi] dalam [Rentang Waktu].<br />• Contoh: 一日に三回薬を飲む (minum obat tiga kali dalam sehari).</blockquote>`,

  "ltw-603": `<p><strong>【Arti Kalimat】</strong><br />わたしは コーヒー も こうちゃも 好 きです。<br /><em>(Saya menyukai kopi dan juga teh.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．より</strong> : daripada (perbandingan)</li>
  <li><strong>2．しか</strong> : hanya (diikuti bentuk negatif)</li>
  <li><strong>3．も</strong> : juga / pun (partikel yang tepat)</li>
  <li><strong>4．か</strong> : atau</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (も)</strong>. Pola **[Kata Benda 1] も [Kata Benda 2] も** digunakan untuk menyatakan kelipatan atau kesetaraan "baik... maupun..." atau "... dan juga...".
    <ul>
      <li>コーヒー (kopi) + <strong>も (juga)</strong> + こうちゃ (teh) + も (juga) + 好きです (suka).</li>
    </ul>
  </li>
  <li>Pilihan 1 **より** tidak tepat karena tidak berpasangan dengan partikel **も** di kata kedua untuk menyatakan kesukaan sejajar.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus kesamaan dua objek:<br />• <strong>[KB 1] も [KB 2] も + Predikat Positif</strong> = Baik [KB 1] maupun [KB 2], dua-duanya...<br />• Contoh: 日本語も英語も話せます (Bisa bahasa Jepang dan juga bahasa Inggris).</blockquote>`,

  "ltw-604": `<p><strong>【Arti Kalimat】</strong><br />としょかんへは 電車 か バスで 行 きます。<br /><em>(Ke perpustakaan pergi menggunakan kereta atau bus.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．か</strong> : atau (partikel yang tepat)</li>
  <li><strong>2．は</strong> : penanda topik</li>
  <li><strong>3．を</strong> : penanda objek langsung</li>
  <li><strong>4．の</strong> : penghubung kata benda / kepunyaan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (か)</strong>. Partikel <strong>か (ka)</strong> yang diletakkan di antara dua kata benda berfungsi sebagai konjungsi alternatif pilihan, yang berarti "atau".
    <ul>
      <li>電車 (kereta) + <strong>か (atau)</strong> + バス (bus) = kereta atau bus.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan partikel **か** untuk menghubungkan pilihan benda:<br />• <strong>[Kata Benda A] + か + [Kata Benda B]</strong> = [A] atau [B].<br />• Contoh: お茶かコーヒーはいかがですか？ (Bagaimana kalau teh atau kopi?).</blockquote>`,

  "ltw-605": `<p><strong>【Arti Kalimat】</strong><br />(Di dalam taksi)<br />A: <em>"Tolong sampai ke stasiun."</em><br />B: <em>"Baik, saya mengerti."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．から</strong> : dari</li>
  <li><strong>2．まで</strong> : sampai (partikel yang tepat)</li>
  <li><strong>3．が</strong> : penanda subjek</li>
  <li><strong>4．を</strong> : penanda objek</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (まで)</strong>. Partikel <strong>まで (made)</strong> berarti "sampai" atau "hingga", digunakan untuk menunjukkan batas akhir tujuan atau lokasi pergerakan.
    <ul>
      <li>駅 (stasiun) + <strong>まで (sampai)</strong> + おねがいします (tolong) = Tolong antarkan sampai ke stasiun.</li>
    </ul>
  </li>
  <li>Pilihan 1 **から** salah karena berarti "dari stasiun", sedangkan penumpang taksi ingin menuju ke stasiun.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Frasa wajib saat naik taksi di Jepang:<br />• <strong>[Tempat Tujuan] + までお願いします (made onegai shimasu)</strong> = Tolong antarkan sampai ke [Tempat Tujuan].</blockquote>`,

  "ltw-611": `<p><strong>【Arti Kalimat】</strong><br />ゆきが たくさん ふって、 電車 が とまりました。<br /><em>(Karena salju turun dengan lebat, kereta berhenti.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ふる</strong> : turun hujan/salju [bentuk kamus]</li>
  <li><strong>2．ふった</strong> : telah turun [bentuk lampau biasa]</li>
  <li><strong>3．ふって</strong> : turun [bentuk Te] (kata kerja yang tepat)</li>
  <li><strong>4．ふらない</strong> : tidak turun [bentuk Nai]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (ふって)</strong>. Bentuk-Te dari kata kerja dapat digunakan untuk menghubungkan dua klausa yang menunjukkan hubungan **sebab-akibat** (sebab: salju lebat turun -> akibat: kereta terhenti).
    <ul>
      <li>降る (turun) -> <strong>降って (karena turun/dan...)</strong>.</li>
    </ul>
  </li>
  <li>Bentuk kamus atau bentuk lampau biasa tidak dapat menyambungkan klausa secara langsung tanpa partikel penghubung sebab seperti *kara* atau *node*.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Fungsi Bentuk-Te sebagai sebab-akibat:<br />• <strong>[Penyebab (KK bentuk-Te)] + [Akibat]</strong> = Karena terjadi [Sebab], maka terjadi [Akibat].<br />• Contoh: 地震があって、遅れました (Karena ada gempa bumi, saya terlambat).</blockquote>`,

  "ltw-612": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Apakah Anda membeli sesuatu di supermarket?"</em><br />B: <em>"Tidak, saya tidak membeli apa pun."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．何 も</strong> : apa pun [diikuti bentuk negatif] (pilihan yang tepat)</li>
  <li><strong>2．何 か</strong> : sesuatu [diikuti bentuk positif/tanya]</li>
  <li><strong>3．何 を</strong> : apa [penanda objek tanya]</li>
  <li><strong>4．何 でも</strong> : apa pun [bebas/diikuti bentuk positif]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (何 も - nani mo)</strong>. Kata tanya **何 (nani / apa)** jika digabungkan dengan partikel **も (mo)** dan diikuti kata kerja bentuk negatif (**買いませんでした - tidak membeli**) berarti "tidak... apa pun" (menyangkal secara total).
    <ul>
      <li>いいえ (tidak) + <strong>何も (apa pun)</strong> + 買いませんでした (tidak membeli).</li>
    </ul>
  </li>
  <li>Pilihan 2 **何か (nani ka)** salah karena digunakan untuk kalimat positif (contoh: 何か買いました = membeli sesuatu).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Penyangkalan total objek dan tempat dalam N5:<br />• <strong>何も + Kata Kerja Negatif</strong> = Tidak melakukan apa pun.<br />• <strong>どこも + Kata Kerja Negatif</strong> = Tidak ke mana pun / tidak di mana pun.</blockquote>`,

  "ltw-613": `<p><strong>【Arti Kalimat】</strong><br />父 は けさ ６ 時 に おきました。<br /><em>(Ayah bangun tidur jam 6 pagi tadi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．を</strong> : penanda objek langsung</li>
  <li><strong>2．に</strong> : pada [penanda titik waktu] (partikel yang tepat)</li>
  <li><strong>3．で</strong> : di [lokasi aktivitas] / dengan</li>
  <li><strong>4．と</strong> : dan / dengan [penyerta]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (に)</strong>. Partikel <strong>に (ni)</strong> wajib diletakkan setelah kata keterangan waktu yang mengandung angka spesifik (seperti jam, tanggal, tahun, bulan) untuk menunjukkan titik waktu terjadinya suatu aktivitas.
    <ul>
      <li>６時 (jam 6) + <strong>に (pada)</strong> + おきました (bangun tidur).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Aturan penggunaan partikel **に** pada waktu:<br />• <strong>Wajib menggunakan 「に」</strong>: Waktu berangka/nama hari. Contoh: 6時に (jam 6), 月曜日に (hari Senin).<br />• <strong>Dilarang menggunakan 「に」</strong>: Waktu relatif. Contoh: 朝 (pagi), きのう (kemarin), 来週 (minggu depan).</blockquote>`,

  "ltw-614": `<p><strong>【Arti Kalimat】</strong><br />この つくえは 木 で 作 りました。<br /><em>(Meja ini dibuat dari kayu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．で</strong> : dari / menggunakan [bahan mentah fisik] (partikel yang tepat)</li>
  <li><strong>2．へ</strong> : ke arah [perpindahan]</li>
  <li><strong>3．に</strong> : pada / di</li>
  <li><strong>4．を</strong> : penanda objek langsung</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (で)</strong>. Pola **[Bahan Mentah] + で + 作る (tsukuru - membuat)** digunakan untuk menyatakan bahan mentah fisik pembuat suatu benda, di mana bahan tersebut masih dapat dikenali wujud aslinya (seperti meja kayu).
    <ul>
      <li>木 (kayu) + <strong>で (dari)</strong> + 作りました (telah dibuat).</li>
    </ul>
  </li>
  <li>Jika bahan mentah mengalami perubahan kimiawi sehingga wujud aslinya tidak lagi tampak (misal susu menjadi keju), digunakan partikel **から (kara)**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perbedaan bahan pembuat benda:<br />• <strong>[Bahan Fisik] + で + 作る</strong>. Contoh: 紙で飛行機を作る (membuat pesawat dari kertas).<br />• <strong>[Bahan Kimia/Proses] + から + 作る</strong>. Contoh: 米から酒を作る (membuat sake dari beras).</blockquote>`,

  "ltw-615": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Orang yang berambut panjang di sana itu siapa?"</em><br />B: <em>"Kakak perempuannya Sdr. Tanaka lho."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．の</strong> : substitusi partikel が dalam klausa relatif (partikel yang tepat)</li>
  <li><strong>2．を</strong> : penanda objek langsung</li>
  <li><strong>3．で</strong> : di / dengan</li>
  <li><strong>4．に</strong> : di / pada</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (の)</strong>. Sub-klausa relatif yang menerangkan kata benda "人" (orang) awalnya berbunyi "かみが長い" (rambutnya panjang).
    <ul>
      <li>Dalam anak kalimat / klausa relatif bahasa Jepang, partikel subjek <strong>が (ga)</strong> dapat digantikan secara bebas oleh partikel kepunyaan <strong>の (no)</strong> tanpa mengubah maknanya.</li>
      <li>かみ (rambut) + <strong>の (substitusi が)</strong> + 長い (panjang) + 人 (orang) = orang yang berambut panjang.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus substitusi partikel subjek di klausa relatif:<br />• <strong>[Kata Benda] + が + Kata Sifat/Kata Kerja + [Kata Benda Utama]</strong><br />Dapat ditulis:<br />• <strong>[Kata Benda] + の + Kata Sifat/Kata Kerja + [Kata Benda Utama]</strong><br />• Contoh: 背が高い人 (orang yang berpostur tinggi) = 背のたかい人.</blockquote>`
};

let updated = 0;
for (const q of questions) {
  if (explanations[q.id]) {
    q.explanation = explanations[q.id];
    updated++;
  }
}

if (updated !== Object.keys(explanations).length) {
  console.error(`Warning: Expected ${Object.keys(explanations).length} updates, but updated ${updated}.`);
}

fs.writeFileSync(resolvedPath, JSON.stringify(questions, null, 2) + "\n", "utf8");
console.log(`Successfully updated ${updated} questions in ${filePath} with HTML formatting.`);
