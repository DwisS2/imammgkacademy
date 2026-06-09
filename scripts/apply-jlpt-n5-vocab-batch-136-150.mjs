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
  "ltw-285": `<p><strong>【Arti Kalimat】</strong><br />まいにち がっこうまで あるきます。<br /><em>(Setiap hari saya berjalan kaki sampai ke sekolah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ゆっくり がっこうまで あるきます。</strong> : Perlahan-lahan saya berjalan kaki sampai ke sekolah.</li>
  <li><strong>2．ちょっと がっこうまで あるきます。</strong> : Sebentar/sedikit saya berjalan kaki sampai ke sekolah.</li>
  <li><strong>3．いつも がっこうまで あるきます。</strong> : Selalu saya berjalan kaki sampai ke sekolah.</li>
  <li><strong>4．たくさん がっこうまで あるきます。</strong> : Banyak saya berjalan kaki sampai ke sekolah.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (いつも)</strong>. Kalimat soal menggunakan kata keterangan waktu frekuensi <strong>まいにち (毎日 - setiap hari)</strong>. Kebiasaan yang dilakukan setiap hari menunjukkan kontinuitas yang konsisten, yang artinya sangat dekat dengan kata keterangan frekuensi <strong>いつも (selalu/tiap waktu)</strong>.</li>
  <li>Pilihan 1 「ゆっくり」 (perlahan), pilihan 2 「ちょっと」 (sedikit), dan pilihan 4 「たくさん」 (banyak) merupakan kata keterangan cara atau kuantitas, bukan frekuensi.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Persamaan kata keterangan frekuensi:<br />• <strong>毎日 (まいにち - setiap hari)</strong> ≒ <strong>いつも (selalu)</strong>.</blockquote>`,

  "ltw-291": `<p><strong>【Arti Kalimat】</strong><br />がっこうは ９じ からです。<br /><em>(Sekolah dimulai dari jam 9.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．がっこうは ９じまで あきます。</strong> : Sekolah buka sampai jam 9.</li>
  <li><strong>2．がっこうは ９じまで おわります。</strong> : Sekolah berakhir sampai jam 9.</li>
  <li><strong>3．がっこうは ９じから はじまります。</strong> : Sekolah dimulai dari jam 9.</li>
  <li><strong>4．がっこうは ９じから いきます。</strong> : Sekolah pergi dari jam 9.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (がっこうは ９じから はじまります。)</strong>. Kalimat asli menyatakan <strong>９じ からです (dari jam 9)</strong>. Kata depan <strong>から (dari)</strong> menandakan titik awal waktu dimulainya sekolah. Kata kerja intransitif yang berarti "dimulai" adalah <strong>はじまる (始まる - hajimaru)</strong>.</li>
  <li>Pilihan 1 dan 2 salah karena menggunakan kata depan batas akhir <strong>まで (sampai/hingga)</strong>.</li>
  <li>Pilihan 4 salah secara makna dan tidak alami secara tata bahasa.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>始まる (はじまる - hajimaru)</strong> = dimulai (kata kerja intransitif).<br />• <strong>から (kara)</strong> = dari (titik awal).<br />• Pasangan kalimat: [Acara/Kegiatan] は [Waktu] から 始まります。</blockquote>`,

  "ltw-292": `<p><strong>【Arti Kalimat】</strong><br />かれは ２１さいです。わたしは １９さいです。<br /><em>(Dia berumur 21 tahun. Saya berumur 19 tahun.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わたしは かれより わかいです。</strong> : Saya lebih muda daripada dia.</li>
  <li><strong>2．わたしは かれより はやいです。</strong> : Saya lebih cepat daripada dia.</li>
  <li><strong>3．わたしは かれより ながいです。</strong> : Saya lebih panjang/lama daripada dia.</li>
  <li><strong>4．わたしは かれより ふるいです。</strong> : Saya lebih lama/kuno daripada dia.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (わたしは かれより わかいです。)</strong>. Berdasarkan kalimat soal, usia dia adalah 21 tahun dan saya adalah 19 tahun. Berarti saya berumur lebih muda. Pola perbandingan <strong>「Aは Bより [Kata Sifat] です」 (A lebih [sifat] daripada B)</strong> dipadukan dengan kata sifat <strong>わかい (若い - muda)</strong> menghasilkan kesimpulan yang tepat.</li>
  <li>Pilihan 2 「はやi (cepat)」, pilihan 3 「ながい (panjang)」, dan pilihan 4 「ふるい (kuno)」 tidak tepat untuk membandingkan rentang umur manusia.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• Kata sifat <strong>若い (わかい - muda)</strong> digunakan khusus untuk menerangkan umur manusia atau makhluk hidup.<br />• Hati-hati dengan kata <strong>古い (ふるi - tua/lama/kuno)</strong>, kata ini hanya dipakai untuk menerangkan benda mati (misal: barang kuno), bukan usia manusia. Untuk manusia berumur menggunakan kata 年をとっている (toshi wo totte iru).</blockquote>`,

  "ltw-293": `<p><strong>【Arti Kalimat】</strong><br />ここは ほんを よんだり かりたりする ところです。<br /><em>(Di sini adalah tempat untuk membaca dan meminjam buku.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ここは ぎんこうです。</strong> : Di sini adalah bank.</li>
  <li><strong>2．ここは がっこうです。</strong> : Di sini adalah sekolah.</li>
  <li><strong>3．ここは としょかんです。</strong> : Di sini adalah perpustakaan.</li>
  <li><strong>4．ここは びょういんです。</strong> : Di sini adalah rumah sakit.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (ここは としょかんです。)</strong>. Kalimat soal mendeskripsikan fungsi suatu tempat: tempat membaca (よむ) dan meminjam (かりる) buku (ほん). Fasilitas umum yang menyediakan layanan tersebut adalah perpustakaan, yaitu <strong>としょかん (図書館 - toshokan)</strong>.</li>
  <li>Pilihan 1 「ぎんこう」 (bank) untuk urusan keuangan.</li>
  <li>Pilihan 2 「がっこう」 (sekolah) untuk belajar mengajar kelas.</li>
  <li>Pilihan 4 「びょういん」 (rumah sakit) untuk merawat orang sakit.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kosakata tempat fasilitas umum (公共施設 - こうきょうしせつ):<br />• <strong>図書館 (としょかん)</strong> = Perpustakaan (fungsi: ほんをよむ/かりる)<br />• <strong>郵便局 (ゆうびんきょく)</strong> = Kantor pos (fungsi: てがみ/きって/おくる)<br />• <strong>銀行 (ぎんこう)</strong> = Bank (fungsi: おかね)</blockquote>`,

  "ltw-294": `<p><strong>【Arti Kalimat】</strong><br />わたしの がっこうには いろいろな くにの ひとが います。<br /><em>(Di sekolah saya ada orang-orang dari berbagai negara.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わたしの がっこうには たくさん ひとが います。</strong> : Di sekolah saya ada banyak orang.</li>
  <li><strong>2．わたしの がっこうには あまり ひとが いません。</strong> : Di sekolah saya tidak begitu banyak orang.</li>
  <li><strong>3．わたしの がっこうには はじめての くにの ひとが います。</strong> : Di sekolah saya ada orang dari negara yang baru pertama kali.</li>
  <li><strong>4．わたしの がっこうには さまざまな くにの ひとが います。</strong> : Di sekolah saya ada orang dari beraneka ragam negara.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (わたしの がっこうには さまざまな くにの ひとが います。)</strong>. (Catatan: teks opsi tertulis sedikit salah ketik "さなざまな", maksud aslinya adalah さまざまな). Kata keterangan/sifat-na <strong>いろいろな (bermacam-macam / warna-warni)</strong> memiliki arti yang setara dengan kata <strong>さまざまな (様々な - samazama na - beraneka ragam / berbagai macam)</strong>.</li>
  <li>Pilihan 1 「たくさん」 (banyak) hanya menyatakan jumlah kuantitas, bukan keragaman jenis/asal negara.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Sinonim keragaman sifat:<br />• <strong>いろいろ（な）</strong> ≒ <strong>さまざま（な）</strong> = bermacam-macam / beraneka ragam / bervariasi.</blockquote>`,

  "ltw-295": `<p><strong>【Arti Kalimat】</strong><br />マリアさんは さきに かえりました。<br /><em>(Maria-san pulang terlebih dahulu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．マリアさんは わたしと いっしょに かえりました。</strong> : Maria-san pulang bersama-sama dengan saya.</li>
  <li><strong>2．マリアさんは わたしの あとで かえりました。</strong> : Maria-san pulang setelah saya (setelah kepulangan saya).</li>
  <li><strong>3．マリアさんは わたしが おくって かえりました。</strong> : Maria-san pulang diantar oleh saya.</li>
  <li><strong>4．マリアさんは わたしの まえに かえりました。</strong> : Maria-san pulang sebelum saya (mendahului saya).</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (マリアさんは わたしの まえに かえりました。)</strong>. Kata <strong>さきに (先に - saki ni)</strong> berarti "terlebih dahulu" atau "duluan". Jika Maria-san pulang terlebih dahulu daripada pembicara (saya), maka urutan waktunya adalah ia pulang sebelum saya, yang setara dengan frasa <strong>わたしの まえに (di depan/sebelum saya secara waktu)</strong>.</li>
  <li>Pilihan 1 「いっしょに」 (bersama) dan pilihan 2 「あとで」 (setelah) bertentangan secara urutan kronologis.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Penggunaan kata <strong>前 (まえ - mae)</strong> dan <strong>後 (あと - ato)</strong> untuk urutan waktu:<br />• <strong>[Orang] の前に</strong> = Mendahului / sebelum orang tersebut melakukan aksi.<br />• <strong>[Orang] のあとに</strong> = Setelah orang tersebut melakukan aksi.</blockquote>`,

  "ltw-301": `<p><strong>【Arti Kalimat】</strong><br />さらいねん くにへ かえります。<br /><em>(Dua tahun lagi [tahun setelah tahun depan] saya akan pulang ke negara asal.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いちねん あとで くにへ かえります。</strong> : Satu tahun kemudian saya pulang ke negara asal.</li>
  <li><strong>2．にねん あとで くにへ かえります。</strong> : Dua tahun kemudian saya pulang ke negara asal.</li>
  <li><strong>3．さんねん あとで くにへ かえります。</strong> : Tiga tahun kemudian saya pulang ke negara asal.</li>
  <li><strong>4．よねん あとで くにへ かえります。</strong> : Empat tahun kemudian saya pulang ke negara asal.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (にねん あとで くにへ かえります。)</strong>. Kata keterangan waktu <strong>さらいねん (再来年 - sarainen)</strong> memiliki makna "dua tahun yang akan datang" (tahun setelah tahun depan). Ini setara secara hitungan waktu dengan frasa <strong>にねん あとで (二年後 - 2 tahun kemudian)</strong>.</li>
  <li>Pilihan 1 「いちねん あとで」 adalah tahun depan (らいねん - 来年).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan urutan tahun dalam bahasa Jepang:<br />• 去年 (きょねん) = Tahun lalu<br />• 今年 (ことし) = Tahun ini<br />• 来年 (らいねん) = Tahun depan (1 tahun lagi)<br />• <strong>再来年 (さらいねん)</strong> = Dua tahun lagi (2 tahun kemudian)</blockquote>`,

  "ltw-302": `<p><strong>【Arti Kalimat】</strong><br />あそこは だいどころです。<br /><em>(Di sebelah sana adalah dapur.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あそこから そとに でます。</strong> : Keluar ke luar rumah dari sebelah sana.</li>
  <li><strong>2．あそこで からだを あらいます。</strong> : Membasuh tubuh/mandi di sebelah sana.</li>
  <li><strong>3．あそこで りょうりを します。</strong> : Memasak makanan di sebelah sana.</li>
  <li><strong>4．あそこで おきゃくさんと あいます。</strong> : Menemui tamu di sebelah sana.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (あそこで りょうりを します。)</strong>. Kata <strong>だいどころ (台所 - daidokoro)</strong> berarti dapur. Aktivitas khas dan utama yang dilakukan di dapur adalah memasak makanan, yaitu <strong>りょうりをする (料理をする - memasak/membuat hidangan)</strong>.</li>
  <li>Pilihan 1 merujuk pada pintu keluar/masuk.</li>
  <li>Pilihan 2 merujuk pada kamar mandi/bathtub (おふろ).</li>
  <li>Pilihan 4 merujuk pada ruang tamu (おうせつしつ).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Asosiasi ruangan rumah dengan aktivitasnya:<br />• <strong>台所 (だいどころ)</strong> ↔ 料理を作る (りょうりをつくる - memasak)<br />• <strong>お風呂 (おふろ)</strong> ↔ 体を洗う (からだをあらう - mandi)<br />• <strong>寝室 (しんしつ)</strong> ↔ 寝る (ねる - tidur)</blockquote>`,

  "ltw-303": `<p><strong>【Arti Kalimat】</strong><br />あねは けっこんして います。<br /><em>(Kakak perempuan saya sudah menikah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あねには おじが います。</strong> : Kakak perempuan saya mempunyai paman.</li>
  <li><strong>2．あねには おっとが います。</strong> : Kakak perempuan saya mempunyai suami.</li>
  <li><strong>3．あねには かないが います。</strong> : Kakak perempuan saya mempunyai istri (saya) - Salah konsep gender.</li>
  <li><strong>4．あねには おくさんが います。</strong> : Kakak perempuan saya mempunyai istri (orang lain) - Salah konsep gender.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (あねには おっとが います。)</strong>. Subjek adalah <strong>あね (kakak perempuan - wanita)</strong> yang berstatus <strong>けっこんしています (sudah menikah)</strong>. Seseorang bergender wanita yang sudah menikah otomatis memiliki pasangan hidup berupa suami, yaitu <strong>おっと (夫 - otto)</strong>.</li>
  <li>Pilihan 3 「かない」 (istri sendiri) dan pilihan 4 「おくさん」 (istri orang lain) adalah sebutan untuk pasangan hidup bergender wanita (istri).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan istilah pasangan hidup dalam bahasa Jepang:<br />• Suami sendiri = <strong>夫 (おっと - otto)</strong> / <strong>主人 (しゅじん - shujin)</strong><br />• Suami orang lain = <strong>ご主人 (ごしゅじん - go-shujin)</strong><br />• Istri sendiri = <strong>妻 (つま - tsuma)</strong> / <strong>家内 (かない - kanai)</strong><br />• Istri orang lain = <strong>奥さん (おくさん - okusan)</strong></blockquote>`,

  "ltw-304": `<p><strong>【Arti Kalimat】</strong><br />この かばんは かるいです。<br /><em>(Tas ini ringan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．この かばんは べんりです。</strong> : Tas ini praktis.</li>
  <li><strong>2．この かばんは きれいじゃないです。</strong> : Tas ini tidak indah/bersih.</li>
  <li><strong>3．この かばんは おもくないです。</strong> : Tas ini tidak berat.</li>
  <li><strong>4．この かばんは ふるくないです。</strong> : Tas ini tidak kuno/lama.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (この かばんは おもくないです。)</strong>. Kata sifat-i <strong>かるい (軽い - ringan)</strong> adalah lawan kata langsung dari <strong>おもい (重い - berat)</strong>. Menyatakan tas itu ringan memiliki makna logis yang sama dengan menyatakan tas tersebut "tidak berat", yaitu <strong>おもくないです (重くないです)</strong>.</li>
  <li>Pilihan 1, 2, dan 4 tidak memiliki kaitan makna langsung dengan timbangan/berat tas.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Sinonim kalimat melalui pengubahan ke antonim bentuk negatif:<br />• <strong>軽い (かるい - ringan)</strong> ＝ <strong>重くない (おもくない - tidak berat)</strong>.<br />• 安い (やすい - murah) ＝ 高くない (たかくない - tidak mahal).</blockquote>`,

  "ltw-305": `<p><strong>【Arti Kalimat】</strong><br />しゅくだいを すこし しました。<br /><em>(Saya mengerjakan PR sedikit.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しゅくだいが おわりました。</strong> : PR saya sudah selesai.</li>
  <li><strong>2．しゅくだいが あまり わかりませんでした。</strong> : Saya tidak begitu mengerti PR-nya.</li>
  <li><strong>3．しゅくだいを はんぶん しました。</strong> : Saya mengerjakan setengah dari PR.</li>
  <li><strong>4．しゅくだいを ちょっと しました。</strong> : Saya mengerjakan PR sedikit.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (しゅくだいを ちょっと しました。)</strong>. Kata keterangan jumlah <strong>すこし (少し - sedikit)</strong> bersinonim langsung dengan kata <strong>ちょっと (chotto - sedikit/sebentar)</strong>. Oleh karena itu, kalimat pilihan 4 memiliki makna yang paling setara.</li>
  <li>Pilihan 1 「おわりました」 menyatakan rampung sepenuhnya.</li>
  <li>Pilihan 3 「はんぶん」 menyatakan porsi setengah bagian (50%).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Persamaan kata keterangan kuantitas:<br />• <strong>少し (すこし)</strong> ≒ <strong>ちょっと</strong> = sedikit / sebentar.</blockquote>`,

  "ltw-311": `<p><strong>【Arti Kalimat】</strong><br />あさっては すいようびです。<br /><em>(Lusa adalah hari Rabu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きょうは げつようびです。</strong> : Hari ini adalah hari Senin.</li>
  <li><strong>2．きょうは きんようびです。</strong> : Hari ini adalah hari Jumat.</li>
  <li><strong>3．きょうは かようびです。</strong> : Hari ini adalah hari Selasa.</li>
  <li><strong>4．きょうは もくようびです。</strong> : Hari ini adalah hari Kamis.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (きょうは げつようびです。)</strong>. Kronologi waktu hari: <strong>今日 (hari ini)</strong> → <strong>明日 (besok)</strong> → <strong>明後日 (lusa)</strong>. Jika lusa (あさって) adalah hari Rabu (すいようび), maka besok (あした) adalah hari Selasa (かようび), dan hari ini (きょう) adalah hari Senin (げつようび).</li>
  <li>Pilihan 1 mencerminkan perhitungan kronologis hari tersebut dengan tepat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat runutan keterangan hari dalam bahasa Jepang:<br />• 昨日 (きのう - kemarin)<br />• <strong>今日 (きょう - hari ini)</strong><br />• 明日 (あした - besok)<br />• <strong>明後日 (あさって - lusa)</strong></blockquote>`,

  "ltw-312": `<p><strong>【Arti Kalimat】</strong><br />きょうは とても あつかったです。<br /><em>(Hari ini sangat panas.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きょうは あまり さむくなかったです。</strong> : Hari ini tidak begitu dingin.</li>
  <li><strong>2．きょうは たいへん あつかったです。</strong> : Hari ini sangat/luar biasa panas.</li>
  <li><strong>3．きょうは すこし あつかったです。</strong> : Hari ini sedikit panas.</li>
  <li><strong>4．きょうは あまり あつくなかったです。</strong> : Hari ini tidak begitu panas.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (きょうは たいへん あつかったです。)</strong>. Kata keterangan penguat/derajat <strong>とても (totemo - sangat)</strong> memiliki makna yang sama dengan kata <strong>たいへん (tsuren/taihen - luar biasa/sangat)</strong>.</li>
  <li>Pilihan 3 「すこし」 (sedikit) dan pilihan 4 「あまり〜ない」 (tidak begitu) menunjukkan tingkatan derajat yang kontradiktif dengan "sangat".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Sinonim kata keterangan derajat penguat (intensifier):<br />• <strong>とても</strong> ≒ <strong>たいへん</strong> ≒ <strong>すごく</strong> = sangat / amat / luar biasa.</blockquote>`,

  "ltw-313": `<p><strong>【Arti Kalimat】</strong><br />きょうは はれて います。<br /><em>(Hari ini [cuacanya] cerah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きょうは あめが フっています。</strong> : Hari ini sedang turun hujan.</li>
  <li><strong>2．きょうは そらが くらいです。</strong> : Hari ini langitnya gelap.</li>
  <li><strong>3．きょうは とても さむいです。</strong> : Hari ini sangat dingin.</li>
  <li><strong>4．きょうは よい てんきです。</strong> : Hari ini cuacanya bagus.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (きょうは よい てんきです。)</strong>. Kata kerja <strong>晴れる (はれる - hareru - cerah)</strong> mengindikasikan bahwa langit cerah bersih tanpa awan mendung atau hujan. Kondisi cerah ini setara maknanya dengan <strong>よい てんき (良い天気 - cuaca bagus/baik)</strong>.</li>
  <li>Pilihan 1 「あめ」 (hujan) dan pilihan 2 「くらい」 (gelap/mendung) merupakan ciri-ciri cuaca buruk (わるい てんき).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pasangan sinonim cuaca:<br />• <strong>晴れる (はれる)</strong> / <strong>晴れ</strong> ＝ <strong>よい天気 (よいてんき - cuaca bagus)</strong>.<br />• 雨 (あめ) / 曇り (くもり) ＝ 悪い天気 (わるいてんき - cuaca buruk).</blockquote>`,

  "ltw-314": `<p><strong>【Arti Kalimat】</strong><br />あそこが げんかんです。<br /><em>(Di sebelah sana adalah genkan [area pintu masuk tempat melepas/memakai sepatu].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あそこで くつを はきます。</strong> : Memakai sepatu di sebelah sana.</li>
  <li><strong>2．あそこで シャワーを あびます。</strong> : Mandi shower di sebelah sana.</li>
  <li><strong>3．あそこから ２かいへ あがります。</strong> : Naik ke lantai dua dari sebelah sana.</li>
  <li><strong>4．あそこで べんきょうを します。</strong> : Belajar di sebelah sana.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (あそこで くつを はきます。)</strong>. Kata <strong>げんかん (玄関 - genkan)</strong> adalah area pintu masuk rumah di Jepang. Aktivitas yang paling erat kaitannya dengan area genkan adalah mengenakan/memakai sepatu (**くつを はく**) saat hendak pergi keluar, atau melepaskan sepatu (**くつを ぬぐ**) saat baru tiba di rumah.</li>
  <li>Pilihan 2 (shower) dilakukan di おふろ (kamar mandi).</li>
  <li>Pilihan 3 (naik ke lantai 2) dilakukan melalui かいだん (tangga).</li>
  <li>Pilihan 4 (belajar) dilakukan di へや (kamar) atau しょさい (ruang kerja).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>くつを 履く (はく - haku)</strong> = memakai sepatu/alas kaki.<br />• <strong>くつを 脱ぐ (ぬぐ - nugu)</strong> = melepas sepatu/alas kaki. Area aktivitas ini selalu berada di <strong>玄関 (げんかん)</strong>.</blockquote>`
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
