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
  "ltw-351": `<p><strong>【Arti Kalimat】</strong><br />この クラスは 女の子 が おおいです。<br /><em>(Di kelas ini ada banyak anak perempuan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おんなのこ</strong> : anak perempuan (bacaan hiragana yang tepat)</li>
  <li><strong>2．おなのこ</strong> : salah (kurang huruf sokuon/bunyi konsonan ganda 'n')</li>
  <li><strong>3．おんなのこう</strong> : salah (terdapat vokal panjang 'ou' yang tidak perlu di akhir)</li>
  <li><strong>4．おなのこう</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (おんなのこ)</strong>. Kanji <strong>女の子 (anak perempuan)</strong> tersusun dari:
    <ul>
      <li><strong>女 (perempuan)</strong> dibaca secara kunyomi sebagai <strong>おんな (onna)</strong>.</li>
      <li>Partikel <strong>の (no)</strong> sebagai penghubung kepunyaan/sifat.</li>
      <li><strong>子 (anak)</strong> dibaca secara kunyomi sebagai <strong>こ (ko)</strong>.</li>
    </ul>
  </li>
  <li>Pilihan lainnya merupakan jebakan ejaan yang sering membingungkan antara bunyi double 'n' (ん) atau penambahan vokal panjang yang salah.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai sebutan gender anak-anak dalam bahasa Jepang:<br />• <strong>女の子 (おんなのこ - onnanoko)</strong> = anak perempuan.<br />• <strong>男の子 (おとこのこ - otokonoko)</strong> = anak laki-laki.</blockquote>`,

  "ltw-352": `<p><strong>【Arti Kalimat】</strong><br />木よう日 の じゅぎょうは ありません。<br /><em>(Tidak ada kelas/pelajaran pada hari Kamis.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．すいようび</strong> : hari Rabu (Kanji: 水曜日)</li>
  <li><strong>2．すいようひ</strong> : salah ejaan (huruf 'bi' tidak menggunakan dakuten)</li>
  <li><strong>3．もくようひ</strong> : salah ejaan (huruf 'bi' tidak menggunakan dakuten)</li>
  <li><strong>4．もくようび</strong> : hari Kamis (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (もくようび)</strong>. Kata <strong>木よう日 (Kamis)</strong> memiliki bacaan:
    <ul>
      <li>Kanji <strong>木 (pohon/kayu)</strong> dibaca secara onyomi sebagai <strong>もく (moku)</strong>.</li>
      <li>Kata **曜日 (hari)** dibaca <strong>ようび (youbi)</strong>. Perhatikan penulisan dakuten (titik dua) pada huruf <strong>び (bi)</strong>, bukan ひ (hi).</li>
    </ul>
  </li>
  <li>Pilihan 1 dan 2 merujuk pada hari Rabu yaitu 水曜日 (すいようび).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Nama-nama hari dalam bahasa Jepang selalu diakhiri dengan kata <strong>曜日 (ようび - youbi)</strong> yang ditulis dengan huruf <strong>び (bi)</strong> menggunakan dakuten. Hati-hati dengan pilihan jebakan tanpa dakuten (ようひ).</blockquote>`,

  "ltw-353": `<p><strong>【Arti Kalimat】</strong><br />わたしの いぬは 耳 が ちゃいろです。<br /><em>(Telinga anjing saya berwarna cokelat.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．め</strong> : mata (Kanji: 目)</li>
  <li><strong>2．みみ</strong> : telinga (bacaan hiragana yang tepat)</li>
  <li><strong>3．からだ</strong> : tubuh (Kanji: 体)</li>
  <li><strong>4．あし</strong> : kaki (Kanji: 足)</li>
</ul>
<p><strong>&lrm;【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (みみ)</strong>. Kanji <strong>耳 (telinga)</strong> dibaca secara kunyomi sebagai <strong>みみ (mimi)</strong>.</li>
  <li>Pilihan lainnya merupakan organ tubuh lain dalam bahasa Jepang:
    <ul>
      <li>目 = <strong>め (me - mata)</strong></li>
      <li>体 = <strong>からだ (karada - tubuh)</strong></li>
      <li>足 = <strong>あし (ashi - kaki)</strong></li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>耳 (telinga)</strong> merupakan kanji piktograf yang dibuat berdasarkan bentuk visual telinga bagian luar manusia. Mudah diingat jika Anda membayangkan lekukan telinga.</blockquote>`,

  "ltw-354": `<p><strong>【Arti Kalimat】</strong><br />今年 の なつは うみで およぎたいです。<br /><em>(Musim panas tahun ini, saya ingin berenang di laut.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．こんねん</strong> : tahun ini (bacaan onyomi harfiah, terlalu formal/kaku untuk percakapan ini)</li>
  <li><strong>2．ことし</strong> : tahun ini (bacaan hiragana yang tepat)</li>
  <li><strong>3．こんとし</strong> : salah (penggabungan onyomi dan kunyomi yang salah)</li>
  <li><strong>4．こねん</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (ことし)</strong>. Gabungan kanji <strong>今年 (tahun ini)</strong> dibaca secara khusus sebagai <strong>ことし (kotoshi)</strong>. Bacaan ini dikategorikan sebagai *gikun* (bacaan khusus yang disepakati untuk makna kata tersebut, menyimpang dari onyomi/kunyomi reguler).</li>
  <li>Onyomi harfiah <strong>こんねん (konnen)</strong> memang ada, tetapi hanya dipakai dalam dokumen tertulis resmi/sangat formal, tidak alami untuk kalimat sehari-hari.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Tiga sebutan waktu tahun dasar di N5 yang wajib dihafalkan:<br />• 去年 (きょねん - kyonen) = tahun lalu.<br />• <strong>今年 (ことし - kotoshi)</strong> = tahun ini.<br />• 来年 (らいねん - rainen) = tahun depan.</blockquote>`,

  "ltw-355": `<p><strong>【Arti Kalimat】</strong><br />うちから がっこうまで 一時間半 かかります。<br /><em>(Dari rumah sampai sekolah memakan waktu satu setengah jam.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いちじはん</strong> : jam setengah dua / satu setengah jam (titik waktu pada jam dinding)</li>
  <li><strong>2．いちじかんはん</strong> : satu setengah jam (durasi/lama waktu - bacaan yang tepat)</li>
  <li><strong>3．いじはんかん</strong> : salah susunan</li>
  <li><strong>4．いちじはんかん</strong> : salah susunan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (いちじかんはん)</strong>. Kanji <strong>一時間半 (satu setengah jam)</strong> dibaca:
    <ul>
      <li><strong>一 (satu)</strong> = いち (ichi)</li>
      <li><strong>時間 (jam - menyatakan jangka/durasi waktu)</strong> = じかん (jikan)</li>
      <li><strong>半 (setengah)</strong> = はん (han)</li>
    </ul>
  </li>
  <li>Pilihan 1 「いちじはん (一時半)」 merujuk pada titik waktu (jam setengah dua) pada jam dinding, bukan durasi perjalanan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pahami perbedaan titik waktu vs durasi waktu:<br />• Jam 1 tepat = <strong>一時 (いちじ - ichi-ji)</strong>.<br />• Selama 1 jam = <strong>一時間 (いちじかん - ichi-jikan)</strong>.<br />• Selama 1 setengah jam = <strong>一時間半 (いちじかんはん - ichi-jikan-han)</strong>.</blockquote>`,

  "ltw-361": `<p><strong>【Arti Kalimat】</strong><br />わたしは サッカーが 下手 です。<br /><em>(Saya payah dalam bermain sepak bola.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．びた</strong> : salah</li>
  <li><strong>2．へた</strong> : payah / tidak pandai (bacaan hiragana yang tepat)</li>
  <li><strong>3．した</strong> : bawah (hanya bacaan kanji 下 saja)</li>
  <li><strong>4．したて</strong> : posisi lebih rendah / rendah hati (istilah khusus)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (へた)</strong>. Gabungan kanji <strong>下手 (payah / tidak mahir)</strong> dibaca secara khusus sebagai <strong>へた (heta)</strong>. Kata ini merupakan bentuk *jukujougo* di mana gabungan kanji dibaca sebagai satu kesatuan arti utuh, bukan dibaca per karakter.</li>
  <li>Jika dibaca terpisah: 下 dibaca *shita* dan 手 dibaca *te*, namun gabungan kata sifatnya wajib dilafalkan **へた**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai sepasang antonim kemahiran berikut:<br />• 上手 = <strong>じょうず (jouzu)</strong> - mahir / pintar.<br />• 下手 = <strong>へた (heta)</strong> - payah / tidak mahir.</blockquote>`,

  "ltw-362": `<p><strong>【Arti Kalimat】</strong><br />がっこうと スーパーの 間 に ほんやが あります。<br /><em>(Di antara sekolah dan supermarket ada toko buku.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ま</strong> : celah / ruang (bacaan kunyomi alternatif)</li>
  <li><strong>2．かん</strong> : durasi / antara (bacaan onyomi)</li>
  <li><strong>3．あいだ</strong> : di antara (bacaan hiragana yang tepat)</li>
  <li><strong>4．まなか</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (あいだ)</strong>. Kanji <strong>間 (antara)</strong> yang berdiri sendiri di dalam pola tata bahasa **「A と B の 間 に」** dibaca secara kunyomi sebagai **あいだ (aida)**.</li>
  <li>Bacaan onyomi **かん (kan)** biasanya digunakan saat kanji 間 bergabung dengan kanji lain membentuk kata majemuk durasi (contoh: 時間 - *jikan*, 週間 - *shuukan*).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan pola posisi arah berikut:<br />• <strong>〜の 間 (あいだ - aida)</strong> = Di antara...<br />• Contoh: AとBの間 = Di antara A dan B.</blockquote>`,

  "ltw-363": `<p><strong>【Arti Kalimat】</strong><br />ちちは ちゅうがっこうの 校長 せんせいです。<br /><em>(Ayah adalah kepala sekolah SMP.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．こちょう</strong> : salah (huruf 'ko' kurang bunyi panjang)</li>
  <li><strong>2．こじょう</strong> : salah</li>
  <li><strong>3．こうちょう</strong> : kepala sekolah (bacaan hiragana yang tepat)</li>
  <li><strong>4．こうじょう</strong> : pabrik (Kanji: 工場)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (こうちょう)</strong>. Kanji <strong>校長 (kepala sekolah)</strong> dibaca:
    <ul>
      <li><strong>校 (sekolah)</strong> dibaca secara onyomi sebagai <strong>こう (kou)</strong>.</li>
      <li><strong>長 (pemimpin/ketua)</strong> dibaca secara onyomi sebagai <strong>ちょう (chou)</strong>.</li>
    </ul>
  </li>
  <li>Pilihan 4 「こうじょう (工場)」 merupakan homofon (bunyi mirip) yang berarti pabrik, sering menjadi pengecoh ejaan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hati-hati dengan panjang-pendek vokal (chouon) di tingkat N5:<br />• 校 = <strong>こう</strong> (kou - bunyi panjang)<br />• 長 = <strong>ちょう</strong> (chou - bunyi panjang)<br />• Pengucapan yang tepat harus memuat bunyi "u" (う) di tengahnya.</blockquote>`,

  "ltw-364": `<p><strong>【Arti Kalimat】</strong><br />こんしゅうは あめの ひが 多い です。<br /><em>(Minggu ini hari hujan banyak.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おい</strong> : keponakan laki-laki (Kanji: 甥)</li>
  <li><strong>2．おうい</strong> : salah</li>
  <li><strong>3．おいい</strong> : salah</li>
  <li><strong>4．おおい</strong> : banyak (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (おおい)</strong>. Kata sifat-i <strong>多い (banyak)</strong> dibaca <strong>おおい (ooi)</strong> dengan okurigana **い (i)** di luar kanji.</li>
  <li>Pilihan 1 **おい (oi)** memiliki arti yang sangat berbeda (keponakan laki-laki). Pengecoh lainnya dibuat mirip untuk menguji ketelitian ejaan vokal ganda.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dalam bahasa Jepang, ejaan kata sifat dengan vokal ganda harus dihafalkan dengan teliti:<br />• <strong>多い (おおい - ooi)</strong> = banyak.<br />• 遠い (とおい - tooi) = jauh.</blockquote>`,

  "ltw-365": `<p><strong>【Arti Kalimat】</strong><br />ドアの 後ろ に だれか いますよ。<br /><em>(Di belakang pintu ada seseorang lho.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．うしろ</strong> : belakang (bacaan hiragana yang tepat)</li>
  <li><strong>2．あとろ</strong> : salah</li>
  <li><strong>3．のちろ</strong> : salah</li>
  <li><strong>4．ごろ</strong> : sekitar (keterangan waktu/jam)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (うしろ)</strong>. Kanji <strong>後ろ (belakang)</strong> dibaca secara kunyomi sebagai **うしろ (ushiro)** dengan okurigana **ろ (ro)** di luar kanji.</li>
  <li>Kanji **後** memiliki beberapa cara baca bergantung konteks kalimat:
    <ul>
      <li>Posisi fisik belakang = 後ろ (<strong>うしろ - ushiro</strong>).</li>
      <li>Keterangan waktu "nanti/setelah" = 後で (<strong>あとで - ato de</strong>).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan cara baca kanji 後 berdasarkan konteksnya:<br />• Posisi spasial/letak = 後ろ (**うしろ - ushiro**).<br />• Kronologi waktu = 後で (**あとで - ato de**).</blockquote>`,

  "ltw-371": `<p><strong>【Arti Kalimat】</strong><br />この パソコンは 四年前 に かいました。<br /><em>(Komputer ini saya beli empat tahun lalu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．よんねんまえ</strong> : salah (angka 4 dibaca 'yon' di sini tidak tepat)</li>
  <li><strong>2．よねんまえ</strong> : empat tahun lalu (bacaan hiragana yang tepat)</li>
  <li><strong>3．よねんまい</strong> : salah ejaan pada kata 'mae'</li>
  <li><strong>4．よんねんまい</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (よねんまえ)</strong>. Kanji **四年前 (empat tahun yang lalu)** dibaca **よねんまえ (yonenmae)**.
    <ul>
      <li>Angka <strong>四 (empat)</strong> ketika diikuti satuan hitung tahun (**年 - ねん - nen**) mengalami perubahan pelafalan wajib menjadi **よ (yo)**, bukan *yon* atau *shi*.</li>
      <li>Kanji <strong>前 (sebelum/lalu)</strong> dibaca **まえ (mae)**.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perhatikan pelafalan khusus untuk angka 4 (四) dalam durasi tahun:<br />• 4 tahun = <strong>よねん (yonen)</strong> - *bukan yon-nen atau shi-nen*.<br />• 4 tahun yang lalu = <strong>よねんまえ (yonenmae)</strong>.</blockquote>`,

  "ltw-372": `<p><strong>【Arti Kalimat】</strong><br />えんぴつが 六本 あります。<br /><em>(Ada enam buah pensil.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ろくぼん</strong> : salah ejaan</li>
  <li><strong>2．ろくぽん</strong> : salah ejaan</li>
  <li><strong>3．ろっぽん</strong> : enam buah (bacaan hiragana yang tepat untuk benda panjang silinder)</li>
  <li><strong>4．ろっぼん</strong> : salah ejaan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (ろっぽん)</strong>. Kata **六本 (6 batang/buah)** dibaca **ろっぽん (roppon)**.
    <ul>
      <li>Satuan hitung untuk benda berbentuk silinder/panjang (seperti pensil, botol, atau payung) adalah **〜本 (ほん - hon)**.</li>
      <li>Saat digabungkan dengan angka 6 (**六 - ろく - roku**), terjadi asimilasi suara konsonan ganda (sokuon) menjadi **ろっ (ro-)** dan perubahan bunyi satuan menjadi **ぽん (pon)**.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan asimilasi pelafalan pada satuan hitung **本 (hon)** yang sering diujikan:<br />• 1 batang = <strong>いっぽん</strong> (ippon)<br />• 3 batang = <strong>さんぼん</strong> (sanbon)<br />• 6 batang = <strong>ろっぽん</strong> (roppon)<br />• 8 batang = <strong>はっぽん</strong> (happon)<br />• 10 batang = <strong>じゅっぽん</strong> (juppon)</blockquote>`,

  "ltw-373": `<p><strong>【Arti Kalimat】</strong><br />ごはんの 後で はを みがきます。<br /><em>(Setelah makan nasi [makanan], saya menggosok gigi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．うしろで</strong> : di belakang (posisi fisik belakang)</li>
  <li><strong>2．つぎで</strong> : berikutnya / selanjutnya</li>
  <li><strong>3．まえで</strong> : sebelum / di depan</li>
  <li><strong>4．あとで</strong> : setelah / nanti (bacaan hiragana yang tepat untuk kronologi waktu)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (あとで)</strong>. Kanji **後で (setelah / sesudah)** dibaca secara kunyomi waktu sebagai **あとで (ato de)**.</li>
  <li>Pilihan 1 **うしろで (後ろで)** salah karena kata tersebut digunakan khusus untuk menerangkan letak/posisi fisik di belakang suatu objek, bukan urutan waktu aktivitas.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat struktur penyebutan waktu berikut:<br />• <strong>[Kata Benda] の 後で (あとで - ato de)</strong> = Setelah [Kata Benda].<br />• Contoh: ご飯の後で (setelah makan), 授業の後で (setelah pelajaran).</blockquote>`,

  "ltw-374": `<p><strong>【Arti Kalimat】</strong><br />この へんは やまが 少ない です。<br /><em>(Di sekitar sini gunungnya sedikit.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．すこない</strong> : salah ejaan (jebakan dari kata 'sukoshi')</li>
  <li><strong>2．すくない</strong> : sedikit (bacaan hiragana yang tepat)</li>
  <li><strong>3．そこない</strong> : salah ejaan</li>
  <li><strong>4．しょうない</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (すくない)</strong>. Kata sifat-i <strong>少ない (sedikit)</strong> dibaca **すくない (sukunai)**. Kanji **少** dibaca **すく (suku)** dan diikuti oleh okurigana **ない (nai)**.</li>
  <li>Pilihan 1 **すこない** merupakan pengecoh dari kata **少し (すこし - sukoshi - sedikit)** yang memiliki kanji yang sama (少), namun bentuk kata sifatnya dibaca **すくない**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai pasangan kata sifat antonim kuantitas:<br />• 多い = <strong>おおい (ooi)</strong> - banyak.<br />• 少ない = <strong>すくない (sukunai)</strong> - sedikit.</blockquote>`,

  "ltw-375": `<p><strong>【Arti Kalimat】</strong><br />左 がわに としょかんが あります。<br /><em>(Di sebelah kiri ada perpustakaan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ひだり</strong> : kiri (bacaan hiragana yang tepat)</li>
  <li><strong>2．ひたり</strong> : salah ejaan (huruf 'da' kurang dakuten)</li>
  <li><strong>3．みぎ</strong> : kanan (Kanji: 右)</li>
  <li><strong>4．みき</strong> : salah ejaan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (ひだり)</strong>. Kanji <strong>左 (kiri)</strong> dibaca secara kunyomi sebagai **ひだり (hidari)**.</li>
  <li>Pilihan 3 **みぎ (migi)** merupakan arah sebaliknya yaitu **右 (kanan)**.</li>
  <li>Pilihan 2 dan 4 adalah jebakan hilangnya dakuten (titik dua) yang merubah bunyi hiragana menjadi tidak bersuara.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Cara mudah membedakan kanji kiri (左) dan kanan (右):<br />• <strong>左 (hidari - kiri)</strong> memiliki bagian bawah 工 (seperti kata *kerja* - *kou*).<br />• <strong>右 (migi - kanan)</strong> memiliki bagian bawah 口 (seperti *mulut* - *kuchi*, karena kita makan dengan tangan kanan).</blockquote>`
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
