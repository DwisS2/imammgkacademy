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
  "ltw-411": `<p><strong>【Arti Kalimat】</strong><br />外国 へ りょこうに いきたいです。<br /><em>(Saya ingin pergi berwisata ke luar negeri.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．がいこく</strong> : luar negeri (bacaan hiragana yang tepat)</li>
  <li><strong>2．かいくに</strong> : salah</li>
  <li><strong>3．かいこく</strong> : salah (jebakan tanpa dakuten pada 'gai')</li>
  <li><strong>4．がいくに</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (がいこく)</strong>. Kanji <strong>外国 (luar negeri)</strong> dibaca:
    <ul>
      <li><strong>外 (luar)</strong> dibaca secara onyomi sebagai <strong>がい (gai)</strong> dengan dakuten.</li>
      <li><strong>国 (negara)</strong> dibaca secara onyomi sebagai <strong>こく (koku)</strong>.</li>
    </ul>
  </li>
  <li>Pengecoh lainnya mencoba menjebak dengan menggunakan bacaan kunyomi **くに (kuni)** untuk **国** atau menghilangkan dakuten pada **外**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Seringlah melatih bacaan kata majemuk kanji (onyomi):<br />• <strong>外国 (がいこく - gaikoku)</strong> = luar negeri.<br />• 外国人 (がいこくじん - gaikokujin) = orang asing.</blockquote>`,

  "ltw-412": `<p><strong>【Arti Kalimat】</strong><br />鈴木 さんに お金 を かしました。<br /><em>(Saya meminjamkan uang kepada Sdr. Suzuki.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おぎん</strong> : salah</li>
  <li><strong>2．おかね</strong> : uang (bacaan hiragana yang tepat)</li>
  <li><strong>3．おがね</strong> : salah (jebakan dakuten pada 'ka' menjadi 'ga')</li>
  <li><strong>4．おきん</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (おかね)</strong>. Kanji <strong>お金 (uang)</strong> dibaca:
    <ul>
      <li>Awalan kehormatan <strong>お (o)</strong>.</li>
      <li>Kanji <strong>金 (logam/emas)</strong> dibaca secara kunyomi sebagai <strong>かね (kane)</strong>.</li>
    </ul>
  </li>
  <li>Meskipun kanji **金** memiliki onyomi **きん (kin)** (seperti pada 金曜日 - *kin'youbi*), untuk penyebutan "uang" secara mandiri wajib dibaca kunyomi yaitu **かね (kane)**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Awalan **お (o)** digunakan untuk memperhalus bahasa (polite prefix). Mengucapkan **お金 (okane)** terdengar jauh lebih sopan daripada hanya menyebut **かね (kane)**.</blockquote>`,

  "ltw-413": `<p><strong>【Arti Kalimat】</strong><br />この コートは 十万 えん しました。<br /><em>(Mantel ini harganya seratus ribu [100.000] yen.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ちゅまん</strong> : salah</li>
  <li><strong>2．じゅまん</strong> : salah (kurang vokal panjang 'u' pada 'jyuu')</li>
  <li><strong>3．じゅうまん</strong> : seratus ribu (bacaan hiragana yang tepat)</li>
  <li><strong>4．ちゅうまん</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (じゅうまん)</strong>. Kanji <strong>十万 (seratus ribu)</strong> dibaca:
    <ul>
      <li><strong>十 (sepuluh)</strong> dibaca secara onyomi sebagai <strong>じゅう (juu)</strong> dengan vokal panjang.</li>
      <li><strong>万 (sepuluh ribu)</strong> dibaca secara onyomi sebagai <strong>まん (man)</strong>.</li>
    </ul>
  </li>
  <li>Dalam sistem angka Jepang, basis hitungnya adalah empat digit (万 - sepuluh ribu). Maka 100.000 dibaca sebagai 10 puluh ribu (十万 - じゅうまん).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Konversi angka puluhan ribu ke ratusan ribu dalam bahasa Jepang:<br />• 10.000 = 一万 (いちまん - ichiman)<br />• 100.000 = <strong>十万 (じゅうまん - juuman)</strong></blockquote>`,

  "ltw-414": `<p><strong>【Arti Kalimat】</strong><br />この デパートは 来月 は やすみません。<br /><em>(Toko serba ada ini bulan depan tidak libur.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．らいげつ</strong> : bulan depan (bacaan hiragana yang tepat)</li>
  <li><strong>2．らいづき</strong> : salah</li>
  <li><strong>3．だいげつ</strong> : salah (jebakan dakuten pada 'rai')</li>
  <li><strong>4．らげつ</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (らいげつ)</strong>. Kanji <strong>来月 (bulan depan)</strong> dibaca:
    <ul>
      <li><strong>来 (datang)</strong> dibaca secara onyomi sebagai <strong>らい (rai)</strong>.</li>
      <li><strong>月 (bulan)</strong> dibaca secara onyomi sebagai <strong>げつ (getsu)</strong>.</li>
    </ul>
  </li>
  <li>Pilihan 2 **らいづき** menggunakan bacaan kunyomi **つき (tsuki)** yang salah untuk kata majemuk ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pahami pola waktu bulanan dasar berikut:<br />• 先月 (せんげつ - sengetsu) = bulan lalu.<br />• 今月 (こんげつ - kongetsu) = bulan ini.<br />• <strong>来月 (らいげつ - raigetsu)</strong> = bulan depan.</blockquote>`,

  "ltw-415": `<p><strong>【Arti Kalimat】</strong><br />わたしは 古い アパートに すんで います。<br /><em>(Saya tinggal di apartemen yang lama/tua.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．せまい</strong> : sempit (Kanji: 狭い)</li>
  <li><strong>2．やすい</strong> : murah (Kanji: 安い)</li>
  <li><strong>3．ふるい</strong> : tua / lama (bacaan hiragana yang tepat)</li>
  <li><strong>4．あたらしい</strong> : baru (Kanji: 新しい)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (ふるい)</strong>. Kanji <strong>古い (lama/tua)</strong> dibaca secara kunyomi sebagai <strong>ふるい (furui)</strong> dengan okurigana **い (i)**.</li>
  <li>Pilihan lainnya adalah kata sifat dasar N5 untuk mendeskripsikan kondisi bangunan atau harga barang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai pasangan kata sifat antonim berikut:<br />• 新しい (あたらしい - atarashii) = baru.<br />• <strong>古い (ふるい - furui)</strong> = lama / tua.</blockquote>`,

  "ltw-421": `<p><strong>【Arti Kalimat】</strong><br />わたしは バスで 会社 に いきます。<br /><em>(Saya pergi ke perusahaan [tempat kerja] naik bus.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あいしゃ</strong> : salah</li>
  <li><strong>2．かしゃ</strong> : salah</li>
  <li><strong>3．がいしゃ</strong> : mobil impor / asing (Kanji: 外車)</li>
  <li><strong>4．かいしゃ</strong> : perusahaan (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (かいしゃ)</strong>. Kanji <strong>会社 (perusahaan)</strong> dibaca:
    <ul>
      <li><strong>会 (bertemu)</strong> dibaca secara onyomi sebagai <strong>かい (kai)</strong>.</li>
      <li><strong>社 (kuil/perkumpulan)</strong> dibaca secara onyomi sebagai <strong>しゃ (sha)</strong>.</li>
    </ul>
  </li>
  <li>Pengecoh **がいしゃ (gaisha)** merupakan homofon yang ditulis **外車** (mobil luar negeri).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perhatikan cara membaca kanji 会社 yang sering tertukar susunannya dengan **社会 (しゃかい - shakai)** yang berarti masyarakat sosial.</blockquote>`,

  "ltw-422": `<p><strong>【Arti Kalimat】</strong><br />きょうは じゅうにがつ 五日 です。<br /><em>(Hari ini adalah tanggal lima Desember.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いつか</strong> : tanggal lima / lima hari (bacaan hiragana yang tepat)</li>
  <li><strong>2．ごか</strong> : salah</li>
  <li><strong>3．ごび</strong> : salah</li>
  <li><strong>4．ごにち</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (いつか)</strong>. Kanji <strong>五日 (tanggal lima)</strong> dibaca secara khusus menggunakan sistem penanggalan asli Jepang yaitu <strong>いつか (itsuka)</strong>.</li>
  <li>Pilihan 4 **ごにち** merupakan penyebutan harfiah angka 5 (ご - go) + hari (にち - nichi) yang salah dan tidak lazim digunakan untuk menyebut tanggal 5.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hati-hati, ejaan tanggal 5 **いつか (itsuka)** memiliki pelafalan yang sangat mirip dengan tanggal 9 yaitu **ここのつ / ここのか (kokonoka)**. Tetap teliti menghafal angka penanggalan 1 hingga 10.</blockquote>`,

  "ltw-423": `<p><strong>【Arti Kalimat】</strong><br />まちの 東 に えきが あります。<br /><em>(Di sebelah timur kota ada stasiun.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ひがし</strong> : timur (bacaan hiragana yang tepat)</li>
  <li><strong>2．にし</strong> : barat (Kanji: 西)</li>
  <li><strong>3．きた</strong> : utara (Kanji: 北)</li>
  <li><strong>4．みなみ</strong> : selatan (Kanji: 南)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (ひがし)</strong>. Kanji <strong>東 (timur)</strong> dibaca secara kunyomi arah mata angin sebagai <strong>ひがし (higashi)</strong>.</li>
  <li>Pilihan lainnya merupakan arah mata angin utama dalam bahasa Jepang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai 4 arah mata angin dasar dalam JLPT N5:<br />• <strong>東 (ひがし - higashi)</strong> = timur.<br />• 西 (にし - nishi) = barat.<br />• 南 (みなみ - minami) = selatan.<br />• 北 (きた - kita) = utara.</blockquote>`,

  "ltw-424": `<p><strong>【Arti Kalimat】</strong><br />ちちは 毎週 びょういんに いきます。<br /><em>(Ayah saya pergi ke rumah sakit setiap minggu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．まいしゅ</strong> : salah</li>
  <li><strong>2．まいにち</strong> : setiap hari (Kanji: 毎日)</li>
  <li><strong>3．まいしゅう</strong> : setiap minggu (bacaan hiragana yang tepat)</li>
  <li><strong>4．まいんち</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (まいしゅう)</strong>. Kanji <strong>毎週 (setiap minggu)</strong> dibaca:
    <ul>
      <li><strong>毎 (setiap)</strong> dibaca secara onyomi sebagai <strong>まい (mai)</strong>.</li>
      <li><strong>週 (minggu)</strong> dibaca secara onyomi sebagai <strong>しゅう (shuu)</strong> dengan vokal panjang.</li>
    </ul>
  </li>
  <li>Pengecoh **まいしゅ** salah karena tidak melafalkan vokal panjang 'u' di akhir kata.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan awalan **毎 (まい - mai)** untuk menyatakan perulangan rutin:<br />• 毎日 (まいにち - mainichi) = setiap hari.<br />• <strong>毎週 (まいしゅう - maishuu)</strong> = setiap minggu.<br />• 毎月 (まいつき - maitsuki) = setiap bulan.</blockquote>`,

  "ltw-425": `<p><strong>【Arti Kalimat】</strong><br />あしたは 九時 から アルバイトが あります。<br /><em>(Besok ada kerja paruh waktu mulai jam sembilan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きゅうじ</strong> : salah</li>
  <li><strong>2．くっじ</strong> : salah</li>
  <li><strong>3．くうじ</strong> : salah</li>
  <li><strong>4．くじ</strong> : jam sembilan (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (くじ)</strong>. Kanji <strong>九時 (jam sembilan)</strong> dibaca:
    <ul>
      <li>Angka <strong>九 (sembilan)</strong> saat menerangkan satuan jam dinding (**時 - じ - ji**) wajib dibaca <strong>く (ku)</strong>, bukan *きゅう (kyuu)* atau *くう (kuu)*.</li>
    </ul>
  </li>
  <li>Perubahan bacaan ini bersifat mutlak dalam pelafalan waktu jam di bahasa Jepang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hati-hati dengan angka jam yang mengalami perubahan pelafalan khusus:<br />• Jam 4 = よじ (yoji) - *bukan yonji*.<br />• Jam 7 = しちじ (shichiji) - *bukan nanaji*.<br />• Jam 9 = <strong>くじ (kuji)</strong> - *bukan kyuuji*.</blockquote>`,

  "ltw-431": `<p><strong>【Arti Kalimat】</strong><br />お父さん と いっしょに でかけます。<br /><em>(Pergi keluar bersama dengan Ayah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おとさん</strong> : salah</li>
  <li><strong>2．おとおさん</strong> : salah ejaan vokal (karena bunyinya memakai vokal 'u' di dalam hiragana)</li>
  <li><strong>3．おっとさん</strong> : salah</li>
  <li><strong>4．おとうさん</strong> : Ayah (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (おとうさん)</strong>. Kanji <strong>お父さん (Ayah)</strong> dibaca <strong>おとうさん (otousan)</strong>.
    <ul>
      <li>Meskipun diucapkan dengan vokal panjang [otoo-san], secara ejaan hiragana wajib ditulis menggunakan huruf **う (u)** yaitu **おとうさん**.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan aturan vokal panjang pada deret hiragana O (お/おー): sebagian besar kata dengan bunyi panjang "o" ditulis menggunakan huruf **う (u)**, contohnya:<br />• <strong>お父さん (おとうさん - otousan)</strong>.<br />• お兄さん (おにいさん - oniisan) [deret I memakai i].</blockquote>`,

  "ltw-432": `<p><strong>【Arti Kalimat】</strong><br />うちから えきまで あるいて 十五分 です。<br /><em>(Dari rumah ke stasiun dengan jalan kaki adalah lima belas menit.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．じゅっごぷん</strong> : salah</li>
  <li><strong>2．じゅっごぶん</strong> : salah</li>
  <li><strong>3．じゅうごぷん</strong> : salah</li>
  <li><strong>4．じゅうごふん</strong> : lima belas menit (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (じゅうごふん)</strong>. Kanji <strong>十五分 (15 menit)</strong> dibaca:
    <ul>
      <li><strong>十五 (lima belas)</strong> = じゅうご (juugo).</li>
      <li><strong>分 (menit)</strong> = ふん (fun). Karena angka sebelum menit diakhiri angka 5 (五 - ご - go), pelafalan menit tetap menggunakan bunyi standar **ふん (fun)**, tidak berasimilasi menjadi p-sound *ぷん (pun)*.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Asimilasi bunyi p-sound **〜分 (pun)** hanya terjadi setelah angka yang diakhiri bunyi sokuon (seperti 1, 3, 4, 6, 8, 10). Untuk angka ganjil 5 dan angka genap 7, pelafalannya tetap **ふん (fun)**. Contoh: 15 menit = <strong>じゅうごふん (juugofun)</strong>.</blockquote>`,

  "ltw-433": `<p><strong>【Arti Kalimat】</strong><br />ケーキを 八つ かいました。<br /><em>(Saya membeli delapan buah kue.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．むっつ</strong> : enam buah (Kanji: 六つ)</li>
  <li><strong>2．よっつ</strong> : empat buah (Kanji: 四つ)</li>
  <li><strong>3．やっつ</strong> : delapan buah (bacaan hiragana yang tepat)</li>
  <li><strong>4．ここのつ</strong> : sembilan buah (Kanji: 九つ)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (やっつ)</strong>. Kanji <strong>八つ (delapan buah)</strong> dibaca secara bilangan asli Jepang sebagai <strong>やっつ (yattsu)</strong> dengan sokuon kecil.</li>
  <li>Pilihan lainnya merupakan bilangan hitung benda (ko) dasar lainnya yang perlu dihafalkan dengan baik.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bilangan asli bahasa Jepang memiliki kemiripan bunyi ritme yang bisa melatih memori Anda:<br />• 6 buah = 六つ (むっつ - muttsu)<br />• 8 buah = <strong>八つ (やっつ - yattsu)</strong></blockquote>`,

  "ltw-434": `<p><strong>【Arti Kalimat】</strong><br />きょねんの 四月 に にほんに きました。<br /><em>(Saya datang ke Jepang pada bulan April tahun lalu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しがつ</strong> : April (bacaan hiragana yang tepat)</li>
  <li><strong>2．しげつ</strong> : salah</li>
  <li><strong>3．よんがつ</strong> : salah</li>
  <li><strong>4．よげつ</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (しがつ)</strong>. Kanji <strong>四月 (April / bulan keempat)</strong> dibaca <strong>しがつ (shigatsu)</strong>.
    <ul>
      <li>Sama seperti penyebutan jam, angka 4 ketika menerangkan penanggalan nama bulan (**〜月 - がつ - gatsu**) dibaca secara khusus menggunakan bacaan onyomi pendek yaitu <strong>し (shi)</strong>, bukan *よん (yon)* atau *よ (yo)*.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan tiga bulan dengan pelafalan angka khusus yang sering salah diucapkan:<br />• April = <strong>四月 (しがつ - shigatsu)</strong>.<br />• Juli = 七月 (しちがつ - shichigatsu).<br />• September = 九月 (くがつ - kugatsu).</blockquote>`,

  "ltw-435": `<p><strong>【Arti Kalimat】</strong><br />きょうしつに 学生 が います。<br /><em>(Di dalam kelas ada murid/siswa.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．がくうせ</strong> : salah</li>
  <li><strong>2．がくせん</strong> : salah</li>
  <li><strong>3．がくせい</strong> : siswa / mahasiswa (bacaan hiragana yang tepat)</li>
  <li><strong>4．があくせ</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (がくせい)</strong>. Kanji <strong>学生 (siswa/pelajar)</strong> dibaca:
    <ul>
      <li><strong>学 (belajar)</strong> dibaca secara onyomi sebagai <strong>がく (gaku)</strong>.</li>
      <li><strong>生 (hidup/lahir)</strong> dibaca secara onyomi sebagai <strong>せい (sei)</strong>.</li>
    </ul>
  </li>
  <li>Pilihan lainnya merupakan jebakan panjang-pendek vokal dan variasi hiragana yang salah.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ejaan kata **学生 (がくせい - gakusei)** dilafalkan dengan memperpanjang bunyi vokal 'se' menjadi [gakusee], namun secara penulisan wajib menyertakan huruf **い (i)**.</blockquote>`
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
