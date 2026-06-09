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
  "ltw-26079": `<p><strong>【Arti Kalimat】</strong><br />わたしは あねが ふたりと おとうとが ふたり います。<br /><em>(Saya mempunyai dua orang kakak perempuan dan dua orang adik laki-laki.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わたしは おんなの きょうだいが よにん います。</strong> : Saya mempunyai empat orang saudara perempuan.</li>
  <li><strong>2．わたしは おとこの きょうだいが よにん います。</strong> : Saya mempunyai empat orang saudara laki-laki.</li>
  <li><strong>3．わたしは おんなの きょうだいが ふたりと、おとこの きょうだいが ふたりいます。</strong> : Saya mempunyai dua orang saudara perempuan dan dua orang saudara laki-laki.</li>
  <li><strong>4．わたしは おんなの きょうだいが いません。</strong> : Saya tidak mempunyai saudara perempuan.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. Kalimat soal menyatakan pembicara memiliki <strong>あね (kakak perempuan)</strong> sebanyak 2 orang (ふたり) dan <strong>おとうと (adik laki-laki)</strong> sebanyak 2 orang (ふたり). あね (kakak perempuan) dikelompokkan sebagai <strong>おんなのきょうだい (saudara perempuan)</strong>, sedangkan おとうと (adik laki-laki) dikelompokkan sebagai <strong>おとこのきょうだい (saudara laki-laki)</strong>. Oleh karena itu, kalimat pada pilihan 3 memiliki arti yang paling setara dengan kalimat soal.</li>
  <li>Pilihan 1, 2, dan 4 salah karena tidak mencerminkan komposisi jumlah saudara kandung laki-laki dan perempuan yang sebenarnya.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pahami pengelompokan jenis kelamin untuk saudara kandung dalam bahasa Jepang:<br />• <strong>きょうだい (兄弟)</strong> = saudara kandung (secara umum).<br />• <strong>おんなのきょうだい (女の兄弟)</strong> = saudara kandung perempuan (terdiri dari あね/kakak pr dan いもうと/adik pr).<br />• <strong>おとこのきょうだい (男の兄弟)</strong> = saudara kandung laki-laki (terdiri dari あに/kakak lk dan おとうと/adik lk).</blockquote>`,

  "ltw-26080": `<p><strong>【Arti Kalimat】</strong><br />すずきさんは そのことを きいて、びっくり しました。<br /><em>(Suzuki-san terkejut saat mendengar hal itu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．すずきさんは そのことを きいて、おどろきました。</strong> : Suzuki-san terkejut saat mendengar hal itu.</li>
  <li><strong>2．すずきさんは そのことを きいて、なきだしました。</strong> : Suzuki-san mulai menangis saat mendengar hal itu.</li>
  <li><strong>3．すずきさんは そのことを きいて、よろこびました。</strong> : Suzuki-san merasa gembira saat mendengar hal itu.</li>
  <li><strong>4．すずきさんは そのことを きいて、わかりました。</strong> : Suzuki-san menjadi mengerti saat mendengar hal itu.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Kalimat soal menggunakan kata <strong>びっくりしました (びっくりする - terkejut/kaget)</strong>. Kata ini bersinonim langsung dengan kata <strong>おどろきました (おどろく - 驚く - terkejut/heran)</strong>. Oleh karena itu, kalimat pada pilihan 1 memiliki arti yang paling mirip.</li>
  <li>Pilihan 2 「なきだしました」 (mulai menangis), pilihan 3 「よろこびました」 (senang), dan pilihan 4 「わかりました」 (mengerti) memiliki arti yang sangat berbeda dan tidak sesuai sebagai sinonim dari terkejut.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dalam JLPT N5 bagian sinonim (だいたいおなじいみのぶん), sering ditanyakan kesamaan arti kata emosi atau reaksi tubuh:<br />• <strong>びっくりする</strong> = <strong>おどろく</strong> (terkejut/kaget)</blockquote>`,

  "ltw-26081": `<p><strong>【Arti Kalimat】</strong><br />わたしは もくようびから どようびまで がっこうを やすみました。<br /><em>(Saya libur sekolah dari hari Kamis sampai hari Sabtu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わたしは げつようびに がっこうを やすみました。</strong> : Saya libur sekolah pada hari Senin.</li>
  <li><strong>2．わたしは きんようびに がっこうを やすみました。</strong> : Saya libur sekolah pada hari Jumat.</li>
  <li><strong>3．わたしは すいようびに がっこうを やすみました。</strong> : Saya libur sekolah pada hari Rabu.</li>
  <li><strong>4．わたしは かようびに がっこうを やすみました。</strong> : Saya libur sekolah pada hari Selasa.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. Rentang waktu libur sekolah yang disebutkan dalam soal adalah <strong>もくようび (hari Kamis)</strong> sampai <strong>どようび (hari Sabtu)</strong>. Hari yang berada di dalam rentang tersebut (Kamis, Jumat, Sabtu) adalah hari Jumat (きんようび).</li>
  <li>Pilihan 1 (Senin), pilihan 3 (Rabu), dan pilihan 4 (Selasa) berada di luar rentang waktu libur sekolah tersebut.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan nama-nama hari (曜日 - ようび) dalam bahasa Jepang:<br />• <strong>月曜日 (げつようび)</strong> = Senin<br />• <strong>火曜日 (かようび)</strong> = Selasa<br />• <strong>水曜日 (すいようび)</strong> = Rabu<br />• <strong>木曜日 (もくようび)</strong> = Kamis<br />• <strong>金曜日 (きんようび)</strong> = Jumat<br />• <strong>土曜日 (どようび)</strong> = Sabtu<br />• <strong>日曜日 (にちようび)</strong> = Minggu</blockquote>`,

  "ltw-26082": `<p><strong>【Arti Kalimat】</strong><br />さとうさんは でぐちさんに 「ひさしぶりですね」と いいました。<br /><em>(Sato-san berkata kepada Deguchi-san, "Lama tidak bertemu ya.")</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．さとうさんは でぐちさんに きのう あいました。</strong> : Sato-san bertemu Deguchi-san kemarin.</li>
  <li><strong>2．さとうさんは でぐちさんに いっしゅうかんまえに あいました。</strong> : Sato-san bertemu Deguchi-san satu minggu yang lalu.</li>
  <li><strong>3．さとうさんは でぐちさんに よく あいます。</strong> : Sato-san sering bertemu Deguchi-san.</li>
  <li><strong>4．さとうさんは でぐちさんに きょねん あいました。</strong> : Sato-san bertemu Deguchi-san tahun lalu.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. Ungkapan <strong>「ひさしぶりですね」 (Lama tidak bertemu ya / long time no see)</strong> digunakan saat bertemu seseorang yang sudah sangat lama tidak dijumpai. Dibandingkan dengan pilihan 1 (kemarin), pilihan 2 (seminggu yang lalu), atau pilihan 3 (sering bertemu), pilihan 4 (tahun lalu / きょねん あいました) adalah situasi yang paling logis untuk menggunakan ungkapan tersebut.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ungkapan <strong>久しぶり (ひさしぶり - hisashiburi)</strong> adalah ungkapan salam yang diucapkan ketika bertemu kembali setelah jangka waktu yang relatif lama (biasanya berbulan-bulan hingga bertahun-tahun).</blockquote>`,

  "ltw-26083": `<p><strong>【Arti Kalimat】</strong><br />あそこは みなとです。<br /><em>(Di sebelah sana adalah pelabuhan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あそこは バスに のったり おりたり する ところです。</strong> : Di sana adalah tempat naik dan turun bus.</li>
  <li><strong>2．あそこは ちかてつに のったり おりたり する ところです。</strong> : Di sana adalah tempat naik dan turun kereta bawah tanah.</li>
  <li><strong>3．あそこは ひこうきに のったり おりたり する ところです。</strong> : Di sana adalah tempat naik dan turun pesawat.</li>
  <li><strong>4．あそこは ふねに のったり おりたり する ところです。</strong> : Di sana adalah tempat naik dan turun kapal laut.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. Kata <strong>みなと (港 - minato)</strong> berarti pelabuhan. Pelabuhan adalah tempat di mana kapal laut (ふね - 船) bersandar untuk menaikkan atau menurunkan penumpang. Pola kalimat 「～たり ～たり する」 digunakan untuk menunjukkan aktivitas representatif.</li>
  <li>Pilihan 1: tempat naik turun bus adalah バスてい (halte) atau バスターミナル (terminal).</li>
  <li>Pilihan 2: tempat naik turun kereta adalah えき (stasiun).</li>
  <li>Pilihan 3: tempat naik turun pesawat adalah くうこう (bandara).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pasangan kata antara kendaraan dan tempat pemberhentiannya:<br />• <strong>ふね (kapal)</strong> ↔ <strong>みなと (pelabuhan)</strong><br />• <strong>ひこうき (pesawat)</strong> ↔ <strong>くうこう (bandara)</strong><br />• <strong>バス (bus)</strong> ↔ <strong>バスてい (halte)</strong> / <strong>バスターミナル (terminal)</strong><br />• <strong>でんしゃ (kereta)</strong> ↔ <strong>えき (stasiun)</strong></blockquote>`,

  "ltw-26089": `<p><strong>【Arti Kalimat】</strong><br />くらいから、 あかるく して ください。<br /><em>(Karena gelap, tolong buat menjadi terang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．でんきを つけて ください。</strong> : Tolong nyalakan lampu.</li>
  <li><strong>2．でんきを けして ください。</strong> : Tolong matikan lampu.</li>
  <li><strong>3．でんきを つけないで ください。</strong> : Tolong jangan nyalakan lampu.</li>
  <li><strong>4．でんきを けさないで ください。</strong> : Tolong jangan matikan lampu.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Kalimat menyatakan alasan <strong>くらいから (karena gelap)</strong> dan meminta lawan bicara untuk <strong>あかるくしてください (membuat ruangan terang)</strong>. Cara yang umum untuk menerangkan ruangan yang gelap adalah dengan menyalakan lampu listrik (でんきをつける).</li>
  <li>Pilihan 2 「けして ください」 (tolong matikan) justru membuat ruangan semakin gelap.</li>
  <li>Pilihan 3 & 4 merupakan bentuk larangan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pasangan kata kerja untuk alat listrik/lampu:<br />• <strong>つける (menyalakan)</strong> ↔ <strong>けす (mematikan)</strong><br />• Contoh: でんきをつける (menyalakan lampu), テレビをけす (mematikan TV).</blockquote>`,

  "ltw-26090": `<p><strong>【Arti Kalimat】</strong><br />きょうは ごぜんちゅう いそがしかったです。<br /><em>(Hari ini sepanjang pagi hari saya sibuk.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きょうは あさから ひるまで いそがしかったです。</strong> : Hari ini saya sibuk dari pagi sampai siang.</li>
  <li><strong>2．きょうは あさから ばんまで いそがしかったです。</strong> : Hari ini saya sibuk dari pagi sampai malam.</li>
  <li><strong>3．きょうは ひるから ばんまで いそがしかったです。</strong> : Hari ini saya sibuk dari siang sampai malam.</li>
  <li><strong>4．きょうは ひるから ゆうがたまで いそがしかったです。</strong> : Hari ini saya sibuk dari siang sampai sore.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Kata <strong>ごぜんちゅう (午前中 - gozenchuu)</strong> berarti "sepanjang pagi hari" atau "sebelum tengah hari", yang secara rentang waktu merujuk dari pagi hari (あさ) hingga siang hari jam 12:00 (ひる). Oleh karena itu, frasa ini setara dengan <strong>あさから ひるまで (dari pagi sampai siang)</strong>.</li>
  <li>Pilihan 2 (dari pagi sampai malam) mencakup satu hari penuh.</li>
  <li>Pilihan 3 dan 4 merujuk pada rentang setelah siang (午後 - ごご).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pembagian waktu dasar hari dalam bahasa Jepang:<br />• <strong>午前 (ごぜん)</strong> = Pagi hari / A.M. (Sebelum jam 12.00 siang).<br />• <strong>午後 (ごご)</strong> = Siang-Malam / P.M. (Setelah jam 12.00 siang).<br />• <strong>午前中 (ごぜんちゅう)</strong> = Sepanjang pagi hari.</blockquote>`,

  "ltw-26091": `<p><strong>【Arti Kalimat】</strong><br />おきゃくさんは げんかんで くつを ぬぎました。<br /><em>(Tamu/pengunjung melepas sepatu di area genkan [pintu masuk].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おきゃくさんは もんの まえで くつを ぬぎました。</strong> : Tamu melepas sepatu di depan gerbang.</li>
  <li><strong>2．おきゃくさんは いえの いりぐちで くつを ぬぎました。</strong> : Tamu melepas sepatu di pintu masuk rumah.</li>
  <li><strong>3．おきゃくさんは まどうの したで くつを ぬぎました。</strong> : Tamu melepas sepatu di bawah jendela.</li>
  <li><strong>4．おきゃくさんは ベッドの そばで くつを ぬぎました。</strong> : Tamu melepas sepatu di dekat tempat tidur.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. Kata <strong>げんかん (玄関 - genkan)</strong> adalah area pintu masuk utama rumah di Jepang. Tempat ini merupakan batas di mana tamu/penghuni melepas sepatu sebelum melangkah ke area lantai dalam rumah. Oleh karena itu, げんかん memiliki kesamaan fungsi dengan <strong>いえの いりぐち (pintu masuk rumah)</strong>.</li>
  <li>Pilihan 1 「もんの まえ」 (depan gerbang) terletak di luar halaman rumah.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dalam budaya Jepang, melepaskan sepatu di <strong>玄関 (げんかん)</strong> merupakan adat kebiasaan penting untuk menjaga kebersihan lantai dalam rumah yang sering digunakan untuk duduk atau meletakkan futon.</blockquote>`,

  "ltw-26092": `<p><strong>【Arti Kalimat】</strong><br />いのうえさんは 「いただきます」と いいました。<br /><em>(Inoue-san berkata "Itadakimasu".)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いのうえさんは うちを でます。</strong> : Inoue-san akan pergi keluar rumah.</li>
  <li><strong>2．いのうえさんは うちへ かえります。</strong> : Inoue-san akan pulang ke rumah.</li>
  <li><strong>3．いのうえさんは ごはんを たべます。</strong> : Inoue-san akan makan.</li>
  <li><strong>4．いのうえさんは ねます。</strong> : Inoue-san akan tidur.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. Ungkapan <strong>「いただきます」 (itadakimasu)</strong> adalah ucapan salam santun yang diucapkan tepat sebelum menyantap makanan (ごはんを たべる) sebagai bentuk rasa syukur atas makanan tersebut.</li>
  <li>Ucapan saat pergi keluar rumah: 「行ってきます (ittekimasu)」.</li>
  <li>Ucapan saat pulang ke rumah: 「ただいま (tadaima)」.</li>
  <li>Ucapan saat mau tidur: 「おやすみなさい (oyasuminasai)」.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan ungkapan salam sehari-hari (Aisatsu) terkait makan:<br />• Sebelum makan: <strong>いただきます</strong> (Itadakimasu)<br />• Setelah makan: <strong>ごちそうさまでした</strong> (Gochisousama deshita)</blockquote>`,

  "ltw-26093": `<p><strong>【Arti Kalimat】</strong><br />いま じゅういちじ よんじゅうごふんです。<br /><em>(Sekarang jam 11 lewat 45 menit.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いま じゅうにじ すぎです。</strong> : Sekarang lewat jam 12.</li>
  <li><strong>2．いま じゅういちじ まえです。</strong> : Sekarang sebelum jam 11.</li>
  <li><strong>3．いま じゅういちじ すぎです。</strong> : Sekarang lewat jam 11.</li>
  <li><strong>4．いま じゅうにじ まえです。</strong> : Sekarang sebelum jam 12 (jam 12 kurang).</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. Jam 11.45 menunjukkan waktu yang tinggal 15 menit lagi menuju jam 12.00. Dalam bahasa Jepang, waktu menjelang jam tertentu dinyatakan dengan pola <strong>「[Jam] まえ (前 - mae)」</strong> yang berarti "sebelum jam X" atau "jam X kurang". Maka jam 11.45 setara dengan <strong>じゅうにじ まえ (sebelum jam 12)</strong>.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>〜時前 (じまえ - ji mae)</strong> = sebelum jam X / jam X kurang.<br />• <strong>〜時過ぎ (じすぎ - ji sugi)</strong> = lewat jam X.</blockquote>`,

  "ltw-318": `<p><strong>【Arti Kalimat】</strong><br />８じすぎに いえを でました。<br /><em>(Saya keluar rumah lewat jam 8 sedikit.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．７じ５０ぷんごろ いえを でました。</strong> : Saya keluar rumah sekitar jam 7.50.</li>
  <li><strong>2．８じに いえを でました。</strong> : Saya keluar rumah jam 8 tepat.</li>
  <li><strong>3．８じ防... ８じ５ふんごろ いえを でました。</strong> : Saya keluar rumah sekitar jam 8.05.</li>
  <li><strong>4．９じごろ いえを でました。</strong> : Saya keluar rumah sekitar jam 9.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. Akhiran <strong>〜すぎ (過ぎ - sugi)</strong> yang melekat pada satuan waktu berarti "melebihi/lewat sedikit". Jadi, <strong>８じすぎ (8-ji sugi)</strong> berarti jam 8 lewat beberapa menit. Pilihan yang paling mendekati dan logis adalah <strong>８じ５ふんごろ (sekitar jam 8 lewat 5 menit)</strong>.</li>
  <li>Pilihan 1 adalah sebelum jam 8 (８じまえ).</li>
  <li>Pilihan 4 jam 9.00 terlalu jauh dari jam 8.00 untuk disebut lewat jam 8 sedikit.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Konsep waktu:<br />• <strong>[Waktu] すぎ (過ぎ)</strong> = Lewat sedikit dari waktu tersebut.<br />• <strong>[Waktu] まえ (前)</strong> = Sebelum waktu tersebut.</blockquote>`,

  "ltw-251": `<p><strong>【Arti Kalimat】</strong><br />さむいですから、（ <strong>あたたかい</strong> ） ものを たべましょう。<br /><em>(Karena dingin, mari kita makan makanan yang hangat.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あたたかい</strong> : hangat (untuk benda/makanan)</li>
  <li><strong>2．すずしい</strong> : sejuk (untuk cuaca/udara)</li>
  <li><strong>3．つめたい</strong> : dingin (untuk benda/makanan)</li>
  <li><strong>4．さむい</strong> : dingin (untuk cuaca/udara)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Kalimat diawali dengan <strong>さむいですから (karena cuaca dingin)</strong>. Hidangan yang tepat disantap saat cuaca dingin adalah makanan yang hangat, yang dinyatakan dengan kata sifat <strong>あたたかい (温かい - hangat)</strong>.</li>
  <li>Pilihan 2 「すずしい」 (sejuk) dan Pilihan 4 「さむい」 (dingin) adalah kata sifat untuk menerangkan cuaca/suhu udara, bukan makanan.</li>
  <li>Pilihan 3 「つめたい」 (dingin) tidak cocok dikonsumsi saat tubuh kedinginan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dalam bahasa Jepang, kata "hangat" dan "dingin" dibedakan berdasarkan apa yang diterangkan:<br />• <strong>Hangat:</strong><br />  - 暖かい (あたたかい) -> menerangkan cuaca/suhu udara.<br />  - 温かい (あたたかい) -> menerangkan makanan, minuman, atau sentuhan fisik.<br />• <strong>Dingin:</strong><br />  - 寒い (さむい) -> menerangkan cuaca/suhu udara.<br />  - 冷たい (つめたい) -> menerangkan makanan, minuman, atau sentuhan fisik.</blockquote>`,

  "ltw-252": `<p><strong>【Arti Kalimat】</strong><br />（ <strong>おくさん</strong> ）は おげんきですか。<br /><em>(Apakah istri Anda sehat?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かない</strong> : istri saya (bahasa merendah diri)</li>
  <li><strong>2．つま</strong> : istri saya (sebutan netral)</li>
  <li><strong>3．おっと</strong> : suami saya</li>
  <li><strong>4．おくさん</strong> : istri (orang lain)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. Kalimat menggunakan bentuk sopan <strong>「おげんきですか」 (apakah sehat?)</strong> yang diawali awalan kehormatan お. Ini menunjukkan pembicara sedang bertanya dengan sopan tentang keadaan anggota keluarga lawan bicara. Sebutan hormat/sopan untuk istri orang lain adalah <strong>おくさん (奥さん - okusan)</strong>.</li>
  <li>Pilihan 1 「かない (家内)」 dan Pilihan 2 「つま (妻)」 hanya digunakan untuk menyebut istri sendiri di depan orang lain.</li>
  <li>Pilihan 3 「おっと (夫)」 digunakan untuk menyebut suami sendiri.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pahami perbedaan sebutan keluarga sendiri vs keluarga orang lain (sopan):<br />• Istri sendiri = <strong>妻 (つま)</strong> / <strong>家内 (かない)</strong><br />• Istri orang lain = <strong>奥さん (おくさん)</strong><br />• Suami sendiri = <strong>夫 (おっと)</strong> / <strong>主人 (しゅじん)</strong><br />• Suami orang lain = <strong>ご主人 (ごしゅじん)</strong></blockquote>`,

  "ltw-253": `<p><strong>【Arti Kalimat】</strong><br />にほんは （ <strong>ぶっか</strong> ）が たかいです。<br /><em>(Di Jepang, biaya hidup [harga barang-barang] mahal.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ぶんか</strong> : kebudayaan</li>
  <li><strong>2．きんがく</strong> : nominal uang / jumlah harga</li>
  <li><strong>3．げんきん</strong> : uang tunai</li>
  <li><strong>4．ぶっか</strong> : harga barang / biaya hidup</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. Kata sifat たかい (高い - takai) jika dipasangkan dengan kata <strong>物価 (ぶっか - bukka)</strong> berarti "harga barang/biaya hidup mahal". Kalimat 「にほんは ぶっかが たかいです」 memiliki arti "di Jepang, biaya hidupnya mahal/tinggi".</li>
  <li>Pilihan 1 「ぶんか」 (kebudayaan) biasanya diterangkan dengan kata sifat lain (seperti unik/menarik), bukan "たかい".</li>
  <li>Pilihan 3 「げんきん」 (uang tunai) tidak disifati dengan "たかい".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingatlah kolokasi (pasangan kata) terkait biaya hidup:<br />• <strong>物価が高い (ぶっかが たかい)</strong> = biaya hidup/harga barang mahal.<br />• <strong>物価が安い (ぶっかが やすい)</strong> = biaya hidup/harga barang murah.</blockquote>`,

  "ltw-254": `<p><strong>【Arti Kalimat】</strong><br />（ <strong>は</strong> ）が いたいですから、ごはんが たべられません。<br /><em>(Karena gigi sakit, saya tidak bisa makan makanan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．は</strong> : gigi</li>
  <li><strong>2．あし</strong> : kaki</li>
  <li><strong>3．はな</strong> : hidung / bunga</li>
  <li><strong>4．みみ</strong> : telinga</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Kalimat menyatakan akibat <strong>ごはんが たべられません (tidak bisa makan)</strong>. Bagian tubuh yang berperan langsung dalam proses mengunyah dan memakan makanan adalah gigi, yaitu <strong>は (歯 - ha)</strong>. Oleh karena itu, jika gigi sakit (はが いたい), seseorang tidak dapat makan dengan baik.</li>
  <li>Pilihan 2 「あし」 (kaki), Pilihan 3 「はな」 (hidung/bunga), dan Pilihan 4 「みみ」 (telinga) tidak memiliki hubungan langsung dengan kemampuan memakan makanan secara mekanis.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan kosakata organ tubuh dasar:<br />• <strong>歯 (は)</strong> = gigi<br />• <strong>口 (くち)</strong> = mulut<br />• <strong>目 (め)</strong> = mata<br />• <strong>耳 (みみ)</strong> = telinga<br />• <strong>鼻 (はな)</strong> = hidung<br />• <strong>足 (あし)</strong> = kaki/tungkai</blockquote>`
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
