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
  "ltw-26099": `<p><strong>【Arti Kalimat】</strong><br />きのう たなかさんに 電話 しました。<br /><em>(Kemarin saya menelepon Sdr. Tanaka.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．てんは</strong> : salah</li>
  <li><strong>2．てんわ</strong> : salah (kurang dakuten pada huruf 'te')</li>
  <li><strong>3．でんは</strong> : salah (partikel/huruf 'wa' ditulis dengan 'ha' salah untuk kata ini)</li>
  <li><strong>4．でんわ</strong> : telepon (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (でんわ)</strong>. Kanji <strong>電話 (telepon)</strong> dibaca:
    <ul>
      <li><strong>電 (listrik)</strong> dibaca secara onyomi sebagai <strong>でん (den)</strong> dengan dakuten.</li>
      <li><strong>話 (berbicara)</strong> dibaca secara onyomi sebagai <strong>わ (wa)</strong>.</li>
    </ul>
  </li>
  <li>Ejaan **わ (wa)** pada kata ini ditulis menggunakan hiragana **わ (wa)** asli, bukan partikel **は (ha)**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Meskipun dalam tatabahasa Jepang bunyi "wa" sering diwakili oleh partikel **は (ha)**, untuk kata benda mandiri seperti <strong>電話 (でんわ - denwa)</strong>, penulisan bunyi "wa" mutlak menggunakan huruf **わ (wa)**.</blockquote>`,

  "ltw-26100": `<p><strong>【Arti Kalimat】</strong><br />こんばん いっしょに ビールを 飲み ましょう。<br /><em>(Malam ini, mari kita minum bir bersama.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．こみ</strong> : salah</li>
  <li><strong>2．すみ</strong> : salah</li>
  <li><strong>3．のみ</strong> : minum (bacaan hiragana yang tepat)</li>
  <li><strong>4．よみ</strong> : baca (Kanji: 読み)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (のみ)</strong>. Kata kerja <strong>飲み (minum)</strong> dibaca secara kunyomi sebagai <strong>のみ (nomi)</strong> yang dilekatkan dengan akhiran tata bahasa **〜ましょう (mari...)** menjadi <strong>飲みましょう (nomimashou - mari minum)</strong>.</li>
  <li>Pilihan 4 **よみ (yomi)** berasal dari kata kerja **読む (yumu - membaca)** yang sering menjadi pengecoh karena bentuk kanjinya memiliki kemiripan struktur di bagian radikal.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perhatikan cara baca kunyomi untuk kata kerja dasar berikut:<br />• 飲む (のむ - nomu) = minum.<br />• 読む (よむ - yomu) = membaca.</blockquote>`,

  "ltw-26101": `<p><strong>【Arti Kalimat】</strong><br />きょうは 七月 ようか もくようびです。<br /><em>(Hari ini adalah hari Kamis, tanggal delapan Juli.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しちがつ</strong> : Juli (bacaan hiragana yang tepat)</li>
  <li><strong>2．しつげつ</strong> : salah</li>
  <li><strong>3．なのがつ</strong> : salah</li>
  <li><strong>4．なのげつ</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (しちがつ)</strong>. Kanji <strong>七月 (Juli)</strong> dibaca:
    <ul>
      <li><strong>七 (tujuh)</strong> dibaca secara onyomi penanggalan sebagai <strong>しち (shichi)</strong>.</li>
      <li><strong>月 (bulan)</strong> dibaca secara onyomi nama bulan sebagai <strong>がつ (gatsu)</strong>.</li>
    </ul>
  </li>
  <li>Pilihan 3 **なのがつ** salah karena menggunakan bacaan kunyomi **なな (nana)** yang biasanya digunakan untuk jumlah benda, bukan untuk nama bulan kalender.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Penyebutan nama bulan Juli dalam bahasa Jepang wajib dilafalkan **しちがつ (shichigatsu)**, bukan *nanagatsu*. Hindari kesalahan umum pembelajar pemula ini.</blockquote>`,

  "ltw-26102": `<p><strong>【Arti Kalimat】</strong><br />やまださんは 白い セーターを きて います。<br /><em>(Sdr. Yamada sedang memakai sweter putih.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あおい</strong> : biru / hijau (Kanji: 青い)</li>
  <li><strong>2．あかい</strong> : merah (Kanji: 赤い)</li>
  <li><strong>3．くろい</strong> : hitam (Kanji: 黒い)</li>
  <li><strong>4．しろい</strong> : putih (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (しろい)</strong>. Kanji <strong>白い (putih)</strong> dibaca secara kunyomi sebagai <strong>しろい (shiroi)</strong> dengan okurigana **い (i)**.</li>
  <li>Pilihan lainnya merupakan nama-nama warna dasar dalam bahasa Jepang yang wajib dikuasai di tingkat JLPT N5.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai empat warna utama berakhiran kata sifat-i:<br />• 赤い (あかい - akai) = merah.<br />• 青い (あおい - aoi) = biru.<br />• 黒い (くろい - kuroi) = hitam.<br />• <strong>白い (しろい - shiroi)</strong> = putih.</blockquote>`,

  "ltw-26103": `<p><strong>【Arti Kalimat】</strong><br />いちろうくんは とうきょうだいがくの 学生 です。<br /><em>(Ichiro adalah mahasiswa Universitas Tokyo.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かくせい</strong> : salah (kurang dakuten pada huruf 'ka')</li>
  <li><strong>2．がくせい</strong> : siswa / mahasiswa (bacaan hiragana yang tepat)</li>
  <li><strong>3．かっせい</strong> : salah</li>
  <li><strong>4．がっせい</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (がくせい)</strong>. Kanji <strong>学生 (siswa/pelajar)</strong> dibaca:
    <ul>
      <li><strong>学</strong> = がく (gaku - belajar).</li>
      <li><strong>生</strong> = せい (sei - hidup/pelajar).</li>
    </ul>
  </li>
  <li>Pilihan lainnya merupakan jebakan dakuten (titik dua) atau penambahan sokuon kecil (tsu) yang salah.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dalam bahasa Jepang, kata <strong>学生 (がくせい - gakusei)</strong> digunakan untuk siswa secara umum, terutama mahasiswa tingkat universitas. Untuk siswa sekolah menengah digunakan kata 生徒 (せいと - seito).</blockquote>`,

  "ltw-441": `<p><strong>【Arti Kalimat】</strong><br />コーヒーを のみました。<br /><em>(Saya telah minum kopi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．飯みました</strong> : salah (Kanji 飯 berarti nasi/makanan - *meshi*)</li>
  <li><strong>2．飲みました</strong> : minum (kanji yang tepat)</li>
  <li><strong>3．餃みました</strong> : salah (Kanji 餃 merujuk pada gyoza/pangsit)</li>
  <li><strong>4．食みました</strong> : salah (Kanji 食 berarti makan - *taberu*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (飲みました)</strong>. Kata kerja <strong>のむ (nomu - minum)</strong> memiliki tulisan kanji <strong>飲</strong>.</li>
  <li>Pilihan 4 **食** digunakan untuk kata kerja makan yaitu **食べる (たべる - taberu)**. Radikal kedua kanji ini mirip karena sama-sama berhubungan dengan makanan (飠 - shokuhen).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai perbedaan bentuk visual kanji aktivitas makan dan minum:<br />• Makan = <strong>食べる (たべる - taberu)</strong>.<br />• Minum = <strong>飲む (のむ - nomu)</strong>.</blockquote>`,

  "ltw-442": `<p><strong>【Arti Kalimat】</strong><br />この くつは 2,000えん です。<br /><em>(Sepatu ini harganya 2.000 yen.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．2,000内</strong> : salah (Kanji 内 berarti di dalam - *uchi/nai*)</li>
  <li><strong>2．2,000用</strong> : salah (Kanji 用 berarti kegunaan - *you*)</li>
  <li><strong>3．2,000円</strong> : 2.000 yen (kanji mata uang yang tepat)</li>
  <li><strong>4．2,000冊</strong> : salah (Kanji 冊 adalah satuan lembar/jilid buku - *satsu*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (2,000円)</strong>. Kanji <strong>円 (yen)</strong> dibaca <strong>えん (en)</strong> yang merupakan mata uang resmi Jepang.</li>
  <li>Pilihan lainnya merupakan pengecoh bentuk kanji dengan coretan menyerupai kotak persegi terbuka.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>円 (えん - en)</strong> juga memiliki arti geometri berupa "lingkaran" atau "bulat" karena bentuk koin mata uang yang melingkar.</blockquote>`,

  "ltw-443": `<p><strong>【Arti Kalimat】</strong><br />しゅくだいが はんぶん おわりました。<br /><em>(Pekerjaan rumahnya sudah selesai setengahnya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．羊分</strong> : salah (Kanji 羊 berarti domba - *hitsuji*)</li>
  <li><strong>2．半分</strong> : setengah (kanji yang tepat)</li>
  <li><strong>3．羊文</strong> : salah</li>
  <li><strong>4．半文</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (半分)</strong>. Kata <strong>はんぶん (hanbun - setengah)</strong> ditulis menggunakan kanji:
    <ul>
      <li><strong>半 (setengah/separuh)</strong> = はん (han).</li>
      <li><strong>分 (bagian/menit)</strong> = ぶん (bun).</li>
    </ul>
  </li>
  <li>Kanji **半** dan **羊 (domba)** memiliki kemiripan coretan di bagian atasnya, sehingga sering digunakan sebagai pengecoh ketelitian visual.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan kedua kanji yang mirip ini:<br />• <strong>半 (han - setengah)</strong> memiliki garis vertikal lurus menembus ke bawah.<br />• 羊 (hitsuji - domba) memiliki tiga garis horizontal sejajar dengan ekor kecil di bawah.</blockquote>`,

  "ltw-444": `<p><strong>【Arti Kalimat】</strong><br />きのう 山田 さんと あいました。<br /><em>(Kemarin saya sudah bertemu dengan Sdr. Yamada.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．会いました</strong> : bertemu (kanji yang tepat)</li>
  <li><strong>2．見ました</strong> : melihat / menonton (Kanji: 見る)</li>
  <li><strong>3．書いました</strong> : salah (terjadi kontaminasi kanji 書-menulis dengan bentuk lampau *katta*)</li>
  <li><strong>4．今いました</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (会いました)</strong>. Kata kerja <strong>あう (au - bertemu)</strong> ditulis menggunakan kanji <strong>会</strong>.</li>
  <li>Kanji ini tersusun dari bentuk piktograf atap pertemuan tiga orang di bawah satu atap yang sama.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Jangan tertukar antara tiga kata kerja berakhiran bunyi "-au" berikut:<br />• <strong>会う (あう - bertemu)</strong>.<br />• 買う (かう - membeli) [Kanji: 買].<br />• 合う (あう - cocok/sesuai) [Kanji: 合].</blockquote>`,

  "ltw-445": `<p><strong>【Arti Kalimat】</strong><br />わたしの うちに きて ください。<br /><em>(Tolong datang ke rumah saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．木て</strong> : salah (Kanji 木 berarti pohon)</li>
  <li><strong>2．着て</strong> : memakai baju / tiba (Kanji: 着る)</li>
  <li><strong>3．聞いて</strong> : mendengar / bertanya (Kanji: 聞く)</li>
  <li><strong>4．来て</strong> : datang (kanji yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (来て)</strong>. Kata kerja <strong>くる (kuru - datang)</strong> merupakan kata kerja golongan 3 (irregular verb). Dalam bentuk te, kata ini dilafalkan <strong>きて (kite)</strong> dan ditulis menggunakan kanji <strong>来</strong>.</li>
  <li>Pilihan 2 **着て** dilafalkan sama yaitu *kite*, namun arti kanjinya berbeda jauh yaitu "memakai baju" (dari kata kerja *kiru*). Konteks kalimat ini meminta kehadiran (datang), sehingga kanji yang tepat adalah **来**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perhatikan homofon pelafalan **きて (kite)**:<br />• <strong>来て (kite)</strong> = datang (dari 来る).<br />• 着て (kite) = memakai pakaian (dari 着る).</blockquote>`,

  "ltw-451": `<p><strong>【Arti Kalimat】</strong><br />木山 さんは おんがくを きいて います。<br /><em>(Sdr. Kiyama sedang mendengarkan musik.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．問いて</strong> : salah (Kanji 問 berarti bertanya/masalah)</li>
  <li><strong>2．間いて</strong> : salah (Kanji 間 berarti antara/sela)</li>
  <li><strong>3．聞いて</strong> : mendengar / menyimak (kanji yang tepat)</li>
  <li><strong>4．門いて</strong> : salah (Kanji 門 berarti gerbang - *mon*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (聞いて)</strong>. Kata kerja <strong>きく (kiku - mendengar)</strong> ditulis dengan kanji <strong>聞</strong>. Kata kerja bentuk sedang berlangsung (-te iru) menjadi <strong>聞いています (kiite imas)</strong>.</li>
  <li>Kanji **聞 (mendengar)** memiliki bentuk gerbang luar **門** dengan radikal telinga **耳** di bagian dalamnya. Ini mengindikasikan fungsi telinga untuk menyimak informasi yang melewati batas gerbang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Semua pilihan jawaban menggunakan radikal gerbang luar (門 kamae) yang sangat mirip secara visual. Pilihlah yang memiliki bagian dalam berupa <strong>耳 (telinga)</strong> untuk aktivitas mendengar.</blockquote>`,

  "ltw-452": `<p><strong>【Arti Kalimat】</strong><br />この へやに はいらない で ください。<br /><em>(Tolong jangan masuk ke kamar ini.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．人らない</strong> : salah (Kanji 人 berarti orang - *hito*)</li>
  <li><strong>2．入らない</strong> : jangan masuk (kanji yang tepat)</li>
  <li><strong>3．大らない</strong> : salah (Kanji 大 berarti besar - *ookii*)</li>
  <li><strong>4．メらない</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (入らない)</strong>. Kata kerja <strong>はいる (hairu - masuk)</strong> ditulis dengan kanji <strong>入</strong>. Bentuk negatifnya adalah <strong>入らない (hairanai)</strong>.</li>
  <li>Pengecoh terberat adalah kanji <strong>人 (orang)</strong> yang penulisan goresannya berkebalikan arah dengan kanji <strong>入 (masuk)</strong>.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan goresan dua kanji serupa ini:<br />• <strong>入 (masuk)</strong> = goresan kiri lebih pendek dan menempel di bawah goresan kanan.<br />• 人 (orang) = goresan kiri lebih panjang dan menopang goresan kanan di bagian atas.</blockquote>`,

  "ltw-453": `<p><strong>【Arti Kalimat】</strong><br />こんど、いっしょに ゆうえんちに いきましょう。<br /><em>(Lain kali, mari kita pergi ke taman bermain bersama.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．遊きましょう</strong> : salah (Kanji 遊 berarti bermain - *asobu*)</li>
  <li><strong>2．生きましょう</strong> : mari hidup (Kanji 生 berarti hidup - *ikiru*)</li>
  <li><strong>3．行きましょう</strong> : mari pergi (kanji yang tepat)</li>
  <li><strong>4．来きましょう</strong> : salah (Kanji 来 berarti datang)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (行きましょう)</strong>. Kata kerja <strong>いく (iku - pergi)</strong> ditulis dengan kanji <strong>行</strong>. Bentuk ajakan sopan (*volitional form*) diubah menjadi <strong>行きましょう (ikimashou)</strong>.</li>
  <li>Pilihan lainnya merupakan kata kerja dasar yang sering digunakan sehari-hari namun memiliki arti yang berbeda.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai struktur kanji <strong>行 (iku/okonau)</strong> yang melambangkan persimpangan jalan atau langkah kaki melangkah pergi.</blockquote>`,

  "ltw-454": `<p><strong>【Arti Kalimat】</strong><br />きょうは はは の たんじょうびです。<br /><em>(Hari ini adalah hari ulang tahun ibu saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．母</strong> : ibu saya (kanji yang tepat)</li>
  <li><strong>2．毎</strong> : setiap (Kanji: 毎)</li>
  <li><strong>3．海</strong> : laut (Kanji: 海)</li>
  <li><strong>4．父</strong> : ayah saya (Kanji: 父)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (母)</strong>. Panggilan **はは (haha - ibu sendiri)** ditulis menggunakan kanji <strong>母</strong>.</li>
  <li>Kanji **毎 (setiap)** dan **海 (laut)** memiliki bagian kanan/bawah yang sangat mirip dengan **母**, sehingga menuntut kecermatan pembacaan radikal kanji.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>母 (ibu)</strong> melambangkan seorang ibu yang sedang menyusui bayinya (terdapat dua titik di bagian tengah kanji).</blockquote>`,

  "ltw-455": `<p><strong>【Arti Kalimat】</strong><br />あれは なん でしょうか。<br /><em>(Apakah itu [benda jauh]?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．同</strong> : sama (Kanji: 同じ - *onaji*)</li>
  <li><strong>2．伺</strong> : berkunjung/bertanya (Kanji: 伺う - *ukagau*)</li>
  <li><strong>3．何</strong> : apa (kanji yang tepat)</li>
  <li><strong>4．向</strong> : menghadap (Kanji: 向く - *muku*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (何)</strong>. Kata tanya **なん (nan - apa)** ditulis dengan kanji <strong>何</strong>.</li>
  <li>Kanji ini tersusun atas radikal orang di sebelah kiri (亻) dan bagian kanan yang menyatakan pertanyaan/sesuatu.</li>
  <li>Pilihan lainnya menggunakan bentuk komponen kotak/kanji luar yang mirip namun artinya sangat berbeda.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>何 (apa)</strong> memiliki dua cara baca dasar bergantung pada bunyi partikel setelahnya:<br />• <strong>なん (nan)</strong> = jika diikuti bunyi deret t, d, n (contoh: 何ですか - *nan desu ka*).<br />• なに (nani) = jika berdiri sendiri atau diikuti partikel objek (contoh: 何を食べますか - *nani o tabemasu ka*).</blockquote>`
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
