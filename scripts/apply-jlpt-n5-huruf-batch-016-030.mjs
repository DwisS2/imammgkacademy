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
  "ltw-381": `<p><strong>【Arti Kalimat】</strong><br />きょうの 午後 ともだちに あいます。<br /><em>(Sore ini saya akan bertemu dengan teman.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．よる</strong> : malam (Kanji: 夜)</li>
  <li><strong>2．ゆうがた</strong> : sore menjelang malam (Kanji: 夕方)</li>
  <li><strong>3．ひる</strong> : siang (Kanji: 昼)</li>
  <li><strong>4．ごご</strong> : sore / P.M. (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (ごご)</strong>. Kanji <strong>午後 (sore / P.M.)</strong> dibaca:
    <ul>
      <li><strong>午 (tengah hari)</strong> dibaca secara onyomi sebagai <strong>ご (go)</strong>.</li>
      <li><strong>後 (setelah/belakang)</strong> dibaca secara onyomi sebagai <strong>ご (go)</strong>.</li>
    </ul>
  </li>
  <li>Gabungan keduanya membentuk kata keterangan waktu <strong>午後 (ごご - gogo)</strong> yang berarti sore atau sistem waktu setelah jam 12 siang (P.M.).</li>
  <li>Pilihan lainnya merupakan kosakata pembagian waktu lain yang sering muncul di tingkat N5.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingatlah pasangan pembagian format waktu berikut:<br />• <strong>午前 (ごぜん - gozen)</strong> = Pagi / A.M.<br />• <strong>午後 (ごご - gogo)</strong> = Sore-Malam / P.M.</blockquote>`,

  "ltw-382": `<p><strong>【Arti Kalimat】</strong><br />今週 の どようびから なつやすみです。<br /><em>(Mulai hari Sabtu minggu ini adalah libur musim panas.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ごんしゅ</strong> : salah</li>
  <li><strong>2．ごんしゅう</strong> : salah (jebakan dakuten pada 'ko' menjadi 'go')</li>
  <li><strong>3．こんしゅ</strong> : salah (kurang vokal panjang 'u' di akhir)</li>
  <li><strong>4．こんしゅう</strong> : minggu ini (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (こんしゅう)</strong>. Kanji <strong>今週 (minggu ini)</strong> dibaca:
    <ul>
      <li><strong>今 (sekarang)</strong> dibaca secara onyomi sebagai <strong>こん (kon)</strong>.</li>
      <li><strong>週 (minggu)</strong> dibaca secara onyomi sebagai <strong>しゅう (shuou/shu-u - vokal panjang)</strong>.</li>
    </ul>
  </li>
  <li>Hati-hati dengan panjang-pendek vokal. Kata **週** harus dibaca panjang yaitu **しゅう (shu-u)**, bukan *しゅ (shu)*.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pahami pola waktu mingguan berikut:<br />• 先週 (せんしゅう - senshuu) = minggu lalu.<br />• <strong>今週 (こんしゅう - konshuu)</strong> = minggu ini.<br />• 来週 (らいねん - raishuu) = minggu depan.</blockquote>`,

  "ltw-383": `<p><strong>【Arti Kalimat】</strong><br />電気 を けしてください。<br /><em>(Tolong matikan lampu [listrik].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．てんき</strong> : cuaca (Kanji: 天気 - dibaca tanpa dakuten pada 'te')</li>
  <li><strong>2．でんき</strong> : listrik / lampu (bacaan hiragana yang tepat)</li>
  <li><strong>3．てんぎ</strong> : salah</li>
  <li><strong>4．でんぎ</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (でんき)</strong>. Kanji <strong>電気 (listrik/lampu)</strong> dibaca:
    <ul>
      <li><strong>電 (listrik)</strong> dibaca secara onyomi sebagai <strong>でん (den)</strong>. Perhatikan dakuten pada <strong>で (de)</strong>.</li>
      <li><strong>気 (energi/roh)</strong> dibaca secara onyomi sebagai <strong>き (ki)</strong>.</li>
    </ul>
  </li>
  <li>Pengecoh utama adalah kata **天気 (てんき - tenki)** yang berarti cuaca. Bunyi 'te' pada cuaca tidak menggunakan dakuten, sedangkan bunyi 'de' pada listrik wajib menggunakan dakuten.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dalam ujian JLPT N5, perbedaan bunyi bersuara (dakuten) seperti <strong>てんき (tenki)</strong> dan <strong>でんき (denki)</strong> sangat sering diujikan untuk melatih ketelitian pendengaran dan membaca Anda.</blockquote>`,

  "ltw-384": `<p><strong>【Arti Kalimat】</strong><br />きょうは 水よう日 です。<br /><em>(Hari ini adalah hari Rabu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．げつようび</strong> : hari Senin (Kanji: 月曜日)</li>
  <li><strong>2．かようび</strong> : hari Selasa (Kanji: 火曜日)</li>
  <li><strong>3．すいようび</strong> : hari Rabu (bacaan hiragana yang tepat)</li>
  <li><strong>4．もくようび</strong> : hari Kamis (Kanji: 木曜日)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (すいようび)</strong>. Kata <strong>水よう日 (Rabu)</strong> dibaca:
    <ul>
      <li>Kanji <strong>水 (air)</strong> dibaca secara onyomi sebagai <strong>すい (sui)</strong>.</li>
      <li>Kata **曜日 (hari)** dibaca <strong>ようび (youbi)</strong>.</li>
    </ul>
  </li>
  <li>Pilihan lainnya merupakan nama-nama hari lain dalam satu minggu yang juga sering muncul sebagai pengecoh.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Cara cepat menghafal nama hari berbasis elemen alam dasar:<br />• 月 (Bulan) = <strong>月曜日 (げつようび)</strong> - Senin<br />• 火 (Api) = <strong>火曜日 (かようび)</strong> - Selasa<br />• 水 (Air) = <strong>水曜日 (すいようび)</strong> - Rabu</blockquote>`,

  "ltw-385": `<p><strong>【Arti Kalimat】</strong><br />わたしの まちに ゆうめいな 川 が あります。<br /><em>(Di kota saya ada sungai yang terkenal.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かわ</strong> : sungai (bacaan hiragana yang tepat)</li>
  <li><strong>2．うみ</strong> : laut (Kanji: 海)</li>
  <li><strong>3．いけ</strong> : kolam (Kanji: 池)</li>
  <li><strong>4．やま</strong> : gunung (Kanji: 山)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (かわ)</strong>. Kanji <strong>川 (sungai)</strong> dibaca secara kunyomi sebagai <strong>かわ (kawa)</strong>.</li>
  <li>Bentuk piktograf kanji 川 melambangkan tiga aliran air sungai yang mengalir sejajar.</li>
  <li>Pilihan lainnya adalah kenampakan alam air dan darat:
    <ul>
      <li>海 = <strong>うみ (umi - laut)</strong></li>
      <li>池 = <strong>いけ (ike - kolam)</strong></li>
      <li>山 = <strong>やま (yamah - gunung)</strong></li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>川 (kawa)</strong> sangat mudah dikenali karena bentuk garisnya yang menyerupai riak aliran air sungai.</blockquote>`,

  "ltw-391": `<p><strong>【Arti Kalimat】</strong><br />駅 の まえで ともだちに あいました。<br /><em>(Saya telah bertemu teman di depan stasiun.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いえ</strong> : rumah (Kanji: 家)</li>
  <li><strong>2．みせ</strong> : toko (Kanji: 店)</li>
  <li><strong>3．みち</strong> : jalan (Kanji: 道)</li>
  <li><strong>4．えき</strong> : stasiun (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (えき)</strong>. Kanji <strong>駅 (stasiun)</strong> dibaca secara kunyomi sebagai <strong>えき (eki)</strong>.</li>
  <li>Pilihan lainnya adalah kosakata tempat umum dan infrastruktur dasar N5:
    <ul>
      <li>家 = <strong>いえ (ie - rumah)</strong></li>
      <li>店 = <strong>みせ (mise - toko)</strong></li>
      <li>道 = <strong>みち (michi - jalan)</strong></li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>駅 (eki)</strong> tersusun atas radikal kuda (馬 - uma) di sebelah kiri dan bagian kanan (尺 - shaku) sebagai penunjuk bunyi/makna tempat pemberhentian kuda di zaman dahulu.</blockquote>`,

  "ltw-392": `<p><strong>【Arti Kalimat】</strong><br />この 花 の なまえを しって いますか。<br /><em>(Apakah Anda tahu nama bunga ini?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いろ</strong> : warna (Kanji: 色)</li>
  <li><strong>2．き</strong> : pohon / kayu (Kanji: 木)</li>
  <li><strong>3．はな</strong> : bunga (bacaan hiragana yang tepat)</li>
  <li><strong>4．くさ</strong> : rumput (Kanji: 草)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (はな)</strong>. Kanji <strong>花 (bunga)</strong> dibaca secara kunyomi sebagai <strong>はな (hana)</strong>.</li>
  <li>Kanji ini memiliki radikal rumput (艹 - kusakanmuri) di bagian atas, menandakan objek berupa tumbuhan atau bunga.</li>
  <li>Kosakata pengecoh terkait tumbuhan:
    <ul>
      <li>木 = <strong>き (ki - pohon)</strong></li>
      <li>草 = <strong>くさ (kusa - rumput)</strong></li>
      <li>色 = <strong>いろ (iro - warna)</strong></li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hati-hati dengan homofon kata <strong>はな (hana)</strong>:<br />• <strong>花 (hana)</strong> = bunga.<br />• 鼻 (hana) = hidung.</blockquote>`,

  "ltw-393": `<p><strong>【Arti Kalimat】</strong><br />母 と かいものに いきます。<br /><em>(Saya pergi berbelanja bersama ibu saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ちち</strong> : ayah saya (Kanji: 父)</li>
  <li><strong>2．はは</strong> : ibu saya (bacaan hiragana yang tepat)</li>
  <li><strong>3．あに</strong> : kakak laki-laki saya (Kanji: 兄)</li>
  <li><strong>4．あね</strong> : kakak perempuan saya (Kanji: 姉)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (はは)</strong>. Kanji <strong>母 (ibu)</strong> dibaca secara kunyomi sebagai <strong>はhaha / はは (haha)</strong> saat menyebutkan ibu sendiri kepada orang lain.</li>
  <li>Pilihan lainnya merupakan panggilan anggota keluarga sendiri (humble form) dalam bahasa Jepang:
    <ul>
      <li>父 = <strong>ちち (chichi - ayah saya)</strong></li>
      <li>兄 = <strong>あに (ani - kakak laki-laki saya)</strong></li>
      <li>姉 = <strong>あね (ane - kakak perempuan saya)</strong></li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan sebutan ini untuk keluarga sendiri:<br />• Ayah = <strong>父 (ちち - chichi)</strong>.<br />• Ibu = <strong>母 (はは - haha)</strong>.</blockquote>`,

  "ltw-394": `<p><strong>【Arti Kalimat】</strong><br />きっぷは いちまい 五百 えんです。<br /><em>(Tiketnya satu lembar seharga lima ratus yen.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ごひゃく</strong> : lima ratus (bacaan hiragana yang tepat)</li>
  <li><strong>2．ごしゃく</strong> : salah ejaan</li>
  <li><strong>3．ごひゃっく</strong> : salah (terdapat sokuon kecil yang salah)</li>
  <li><strong>4．ごびゃく</strong> : salah (bunyi 'byaku' hanya untuk angka 300 - さんびゃく)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (ごひゃく)</strong>. Kanji <strong>五百 (lima ratus)</strong> dibaca:
    <ul>
      <li><strong>五 (lima)</strong> = ご (go)</li>
      <li><strong>百 (ratus)</strong> = ひゃく (hyaku)</li>
    </ul>
  </li>
  <li>Pilihan 4 **ごびゃく (gobyaku)** adalah jebakan yang salah. Asimilasi bunyi dakuten menjadi **びゃく (byaku)** hanya berlaku pada angka 300 (三百 - さんびゃく), sedangkan asimilasi p-sound **ぱく (ppaku)** berlaku pada angka 600 (六百 - ろっぷゃく) dan 800 (八百 - はっぱく). Untuk angka 5 (五), pelafalan百 tetap standar **ひゃく (hyaku)**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai pengecualian pelafalan angka ratusan berikut:<br />• 300 = <strong>さんびゃく</strong> (sanbyaku)<br />• 600 = <strong>ろっぴゃく</strong> (roppyaku)<br />• 800 = <strong>はっぴゃく</strong> (happyaku)</blockquote>`,

  "ltw-395": `<p><strong>【Arti Kalimat】</strong><br />土よう日 に パーティーが あります。<br /><em>(Pada hari Sabtu ada pesta.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．にちようび</strong> : hari Minggu (Kanji: 日曜日)</li>
  <li><strong>2．かようび</strong> : hari Selasa (Kanji: 火曜日)</li>
  <li><strong>3．もくようび</strong> : hari Kamis (Kanji: 木曜日)</li>
  <li><strong>4．どようび</strong> : hari Sabtu (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (どようび)</strong>. Kata <strong>土よう日 (Sabtu)</strong> memiliki bacaan:
    <ul>
      <li>Kanji <strong>土 (tanah)</strong> dibaca secara onyomi sebagai <strong>ど (do)</strong>.</li>
      <li>Kata **曜日 (hari)** dibaca <strong>ようび (youbi)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Nama hari Sabtu dikaitkan dengan elemen tanah (土 - tsuchi) sehingga dibaca <strong>土曜日 (どようび - doyoubi)</strong>. Jangan tertukar dengan Minggu (日曜日 - にちようび).</blockquote>`,

  "ltw-401": `<p><strong>【Arti Kalimat】</strong><br />いえの 外 に だれか いますか。<br /><em>(Apakah ada seseorang di luar rumah?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．なか</strong> : dalam (Kanji: 中)</li>
  <li><strong>2．そと</strong> : luar (bacaan hiragana yang tepat)</li>
  <li><strong>3．まえ</strong> : depan (Kanji: 前)</li>
  <li><strong>4．うち</strong> : dalam / rumah (Kanji: 内)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (そと)</strong>. Kanji <strong>外 (luar)</strong> dibaca secara kunyomi sebagai <strong>そと (soto)</strong>.</li>
  <li>Pilihan lainnya merupakan kosakata arah posisi dasar N5:
    <ul>
      <li>中 = <strong>なか (naka - dalam)</strong></li>
      <li>前 = <strong>まえ (mae - depan)</strong></li>
      <li>内 = <strong>うち (uchi - dalam)</strong></li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Sepasang antonim arah ruang dasar:<br />• 中 (なか - naka) = dalam.<br />• <strong>外 (そと - soto)</strong> = luar.</blockquote>`,

  "ltw-402": `<p><strong>【Arti Kalimat】</strong><br />空 の いろが とても きれいです。<br /><em>(Warna langit sangat indah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．はな</strong> : bunga (Kanji: 花)</li>
  <li><strong>2．つき</strong> : bulan (Kanji: 月)</li>
  <li><strong>3．うみ</strong> : laut (Kanji: 海)</li>
  <li><strong>4．そら</strong> : langit (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (そら)</strong>. Kanji <strong>空 (langit)</strong> dibaca secara kunyomi sebagai <strong>そら (sora)</strong>.</li>
  <li>Pilihan lainnya merupakan objek alam semesta atau alam bebas:
    <ul>
      <li>月 = <strong>つき (tsuki - bulan)</strong></li>
      <li>海 = <strong>うみ (umi - laut)</strong></li>
      <li>花 = <strong>はな (hana - bunga)</strong></li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>空 (sora - langit)</strong> memiliki radikal penutup/atap (穴 - ana) di bagian atas, yang melukiskan kubah langit luas di atas kita.</blockquote>`,

  "ltw-403": `<p><strong>【Arti Kalimat】</strong><br />アイスクリームを 四つ ください。<br /><em>(Tolong beri saya empat buah es krim.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．みっつ</strong> : tiga buah (Kanji: 三つ)</li>
  <li><strong>2．ふたつ</strong> : dua buah (Kanji: 二つ)</li>
  <li><strong>3．よんつ</strong> : salah ejaan</li>
  <li><strong>4．よっつ</strong> : empat buah (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (よっつ)</strong>. Kanji <strong>四つ (empat buah)</strong> dibaca secara khusus menggunakan bilangan asli bahasa Jepang yaitu <strong>よっつ (yottsu)</strong> dengan sokuon kecil **っ (tsu)**.</li>
  <li>Pilihan 3 **よんつ (yontsu)** adalah jebakan yang salah, menggabungkan cara baca onyomi *yon* dengan akhiran *tsu*. Cara baca ini tidak ada dalam bahasa Jepang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan bilangan asli bahasa Jepang 1-10 yang diakhiri kata <strong>つ (tsu)</strong>:<br />• 1 = ひとつ, 2 = ふたつ, 3 = みっつ, 4 = <strong>よっつ (yottsu)</strong>, 5 = いつつ, 6 = むっつ, 7 = ななつ, 8 = やっつ, 9 = ここのつ, 10 = とお.</blockquote>`,

  "ltw-404": `<p><strong>【Arti Kalimat】</strong><br />まいあさ、 電車 に のります。<br /><em>(Setiap pagi, saya naik kereta listrik.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．でんじゃ</strong> : salah</li>
  <li><strong>2．でんちゃ</strong> : salah (kurang dakuten pada 'sha')</li>
  <li><strong>3．でしゃ</strong> : salah</li>
  <li><strong>4．でんしゃ</strong> : kereta listrik (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (でんしゃ)</strong>. Kanji <strong>電車 (kereta listrik)</strong> dibaca:
    <ul>
      <li><strong>電 (listrik)</strong> dibaca secara onyomi sebagai <strong>でん (den)</strong>.</li>
      <li><strong>車 (kendaraan/roda)</strong> dibaca secara onyomi sebagai <strong>しゃ (sha)</strong>.</li>
    </ul>
  </li>
  <li>Pilihan lainnya merupakan jebakan ejaan berupa hilangnya tanda dakuten atau asimilasi fonetis yang salah.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>車 (mobil/roda)</strong> memiliki bacaan kunyomi <strong>くるま (kuruma)</strong> saat berdiri sendiri, namun dibaca onyomi <strong>しゃ (sha)</strong> ketika bergabung membentuk kosakata transportasi (contoh: 電車 - *densha*, 自転車 - *jitensha*).</blockquote>`,

  "ltw-405": `<p><strong>【Arti Kalimat】</strong><br />この おかしは とても 高い です。<br /><em>(Kue ini sangat mahal.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．たかい</strong> : mahal / tinggi (bacaan hiragana yang tepat)</li>
  <li><strong>2．だっかい</strong> : salah</li>
  <li><strong>3．だかい</strong> : salah</li>
  <li><strong>4．たっかい</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (たかい)</strong>. Kata sifat-i <strong>高い (mahal/tinggi)</strong> dibaca secara kunyomi sebagai <strong>たかい (takai)</strong> dengan okurigana **い (i)** di luar kanji.</li>
  <li>Pilihan lainnya merupakan pengecoh bunyi dakuten dan sokuon ganda yang sengaja ditambahkan untuk membingungkan pembelajar pemula.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>高 (takai)</strong> melambangkan bangunan bertingkat tinggi yang memiliki gerbang bawah dan atap atas. Kata ini memiliki makna ganda:<br />• Tinggi (gedung, gunung, tinggi badan).<br />• Mahal (harga barang).</blockquote>`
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
