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
  "ltw-842": `<p><strong>【Arti Kalimat】</strong><br />わたしの しゅみは ピアノです。<br /><em>(Hobi saya adalah piano.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．子どもの ころから ピアノを 習って います。</strong> : Saya belajar piano sejak kecil.</li>
  <li><strong>2．子どもの ころから ピアノの れんしゅうを まいにち して います。</strong> : Saya berlatih piano setiap hari sejak kecil.</li>
  <li><strong>3．子どもの ころから ピアノを きいて います。</strong> : Saya mendengarkan piano sejak kecil.</li>
  <li><strong>4．子どもの ころから ピアノが すきです。</strong> : Saya suka piano sejak kecil.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>しゅみ (趣味)</strong> = hobi. Jika piano adalah hobi, maka yang paling tepat adalah berlatih piano secara rutin. "まいにち れんしゅうをしています" mencerminkan dedikasi pada hobi tersebut.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>趣味 (しゅみ)</strong> = hobi<br />• <strong>練習する (れんしゅうする)</strong> = berlatih<br />• <strong>習う (ならう)</strong> = belajar dari guru</blockquote>`,

  "ltw-843": `<p><strong>【Arti Kalimat】</strong><br />わたしの しゅみは ピアノです。<br /><em>(Hobi saya adalah piano.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>Jawaban: 子どもの ころから ピアノの れんしゅうを まいにち して います。</strong></li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Piano sebagai hobi berarti dilakukan secara rutin dengan penuh semangat. Berlatih setiap hari sejak kecil adalah ekspresi paling tepat untuk menggambarkan piano sebagai hobi.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>趣味 (しゅみ)</strong> = hobi — sesuatu yang dilakukan secara sukarela dan rutin<br />• <strong>子どもの頃 (こどものころ)</strong> = sewaktu kecil / masa kecil</blockquote>`,

  "ltw-844": `<p><strong>【Arti Kalimat】</strong><br />しやくしょは 日よう日は あいて いません。<br /><em>(Balai kota tidak buka pada hari Minggu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しやくしょは 日よう日は るすです。</strong> : Balai kota tidak ada orang (rumah kosong) hari Minggu.</li>
  <li><strong>2．しやくしょは 日よう日は やすみです。</strong> : Balai kota libur hari Minggu.</li>
  <li><strong>3．しやくしょは 日よう日は まんなかです。</strong> : Balai kota berada di tengah hari Minggu. (tidak masuk akal)</li>
  <li><strong>4．しやくしょは 日よう日は ひらいて います。</strong> : Balai kota buka hari Minggu.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. "あいていない" = tidak buka. Untuk instansi/toko, tidak buka = <strong>やすみ (休み)</strong> = libur/tutup. Pilihan 2 "libur hari Minggu" adalah ekspresi yang paling alami.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>開いている (あいている)</strong> = buka / sedang terbuka<br />• <strong>休み (やすみ)</strong> = libur / tutup (untuk toko/instansi)<br />• <strong>市役所 (しやくしょ)</strong> = balai kota</blockquote>`,

  "ltw-845": `<p><strong>【Arti Kalimat】</strong><br />びじゅつかんで さわいでは いけません。<br /><em>(Dilarang ribut/berisik di museum seni.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．びじゅつかんで 話を しても いいです。</strong> : Boleh berbicara di museum.</li>
  <li><strong>2．びじゅつかんで しゃしんを とっては いけません。</strong> : Dilarang foto di museum.</li>
  <li><strong>3．びじゅつかんで 大きな こえで はなしては いけません。</strong> : Dilarang berbicara dengan suara keras di museum.</li>
  <li><strong>4．びじゅつかんで しずかに しては いけません。</strong> : Dilarang diam di museum. (tidak masuk akal)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>さわぐ (騒ぐ)</strong> = ribut / berisik. Dilarang ribut = dilarang berbicara dengan suara keras (<strong>大きなこえではなしてはいけない</strong>).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>騒ぐ (さわぐ)</strong> = ribut / berisik<br />• <strong>〜てはいけません</strong> = dilarang ~ / tidak boleh ~<br />• <strong>静かにする (しずかにする)</strong> = diam / tenang</blockquote>`,

  "ltw-992": `<p><strong>【Arti Kalimat】</strong><br />わたしは （コンビニ）で 一日 ３時間 はたらきます。<br /><em>(Saya bekerja di minimarket selama 3 jam sehari.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．コンビニ</strong> : minimarket / convenience store</li>
  <li><strong>2．アパート</strong> : apartemen</li>
  <li><strong>3．アクセサリー</strong> : aksesori</li>
  <li><strong>4．カレンダー</strong> : kalender</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Konteks "bekerja di ~ selama 3 jam sehari" — tempat yang bisa bekerja adalah <strong>コンビニ</strong> = minimarket. Paruh waktu (アルバイト) di minimarket sangat umum di Jepang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>コンビニ</strong> = convenience store / minimarket (singkatan dari コンビニエンスストア)<br />• Bekerja di コンビニ = kerja paruh waktu (アルバイト) yang sangat umum di Jepang</blockquote>`,

  "ltw-993": `<p><strong>【Arti Kalimat】</strong><br />びょういんで （ちゅうしゃ）を されました。<br /><em>(Saya disuntik di rumah sakit.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．くすり</strong> : obat (薬)</li>
  <li><strong>2．ちゅうしゃ</strong> : suntikan (注射)</li>
  <li><strong>3．びょうき</strong> : penyakit (病気)</li>
  <li><strong>4．ぐあい</strong> : kondisi (具合)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>ちゅうしゃを する (注射をする)</strong> = menyuntik. "ちゅうしゃをされた" = disuntik (bentuk pasif). Di rumah sakit, disuntik adalah tindakan medis yang sangat umum.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>注射 (ちゅうしゃ)</strong> = suntikan / injeksi<br />• <strong>注射をする</strong> = menyuntik<br />• <strong>〜をされる</strong> = di~ (bentuk pasif, sering bernuansa tidak menyenangkan)</blockquote>`,

  "ltw-994": `<p><strong>【Arti Kalimat】</strong><br />わからない ことばが あれば じしょを （ひき）ます。<br /><em>(Jika ada kata yang tidak dimengerti, saya akan mencari di kamus.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かんがえ</strong> : berpikir</li>
  <li><strong>2．はなし</strong> : berbicara</li>
  <li><strong>3．やり</strong> : melakukan</li>
  <li><strong>4．ひき</strong> : mencari (di kamus) (引き)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>じしょをひく (辞書を引く)</strong> adalah ungkapan tetap yang berarti "mencari kata di kamus". Kata "ひく" di sini khusus digunakan untuk kamus.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>辞書を引く (じしょをひく)</strong> = mencari di kamus — ungkapan tetap!<br />• <strong>〜があれば</strong> = jika ada ~ / kalau ada ~<br />• <strong>言葉 (ことば)</strong> = kata / bahasa</blockquote>`,

  "ltw-995": `<p><strong>【Arti Kalimat】</strong><br />かぜが つよいので、まどを （しめても） いいですか。<br /><em>(Karena angin kencang, bolehkah saya menutup jendela?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あけても</strong> : bolehkah membuka</li>
  <li><strong>2．あいても</strong> : bolehkah terbuka</li>
  <li><strong>3．しめても</strong> : bolehkah menutup (閉めても)</li>
  <li><strong>4．しまっても</strong> : bolehkah tertutup (bentuk tidak tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. Saat angin kencang, yang logis adalah meminta izin menutup jendela. <strong>しめる (閉める)</strong> = menutup (transitif). "しめてもいいですか" = bolehkah saya tutup?</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>〜てもいいですか</strong> = bolehkah saya ~?<br />• <strong>閉める (しめる)</strong> = menutup (transitif)<br />• <strong>閉まる (しまる)</strong> = tertutup (intransitif)</blockquote>`,

  "ltw-1001": `<p><strong>【Arti Kalimat】</strong><br />父の カメラを こわして、（しかられ）ました。<br /><em>(Saya merusak kamera ayah dan dimarahi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しかられ</strong> : dimarahi (叱られ)</li>
  <li><strong>2．おこり</strong> : marah (怒り)</li>
  <li><strong>3．たおれ</strong> : jatuh/rebah</li>
  <li><strong>4．いわれ</strong> : dikatakan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Merusak barang ayah → akibatnya <strong>しかられる (叱られる)</strong> = dimarahi. Bentuk pasif dari しかる (memarahi).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>叱る (しかる)</strong> = memarahi<br />• <strong>叱られる (しかられる)</strong> = dimarahi (pasif)<br />• <strong>壊す (こわす)</strong> = merusak</blockquote>`,

  "ltw-1002": `<p><strong>【Arti Kalimat】</strong><br />はやく おふろに はいって ください。おゆが （さめます） よ。<br /><em>(Cepat masuk mandi. Air akan dingin/tidak panas lagi nanti.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．つめたいです</strong> : dingin (sudah)</li>
  <li><strong>2．さむいです</strong> : dingin (udara/suasana)</li>
  <li><strong>3．すずしいです</strong> : sejuk</li>
  <li><strong>4．さめます</strong> : akan mendingin / akan menjadi tidak panas (冷めます)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>さめる (冷める)</strong> = mendingin (air panas menjadi tidak panas). Ini adalah peringatan bahwa air bath akan mendingin jika tidak segera masuk.</li>
  <li>Pilihan 1 (つめたい = sudah dingin) tidak tepat karena ini adalah prediksi masa depan (akan mendingin).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>冷める (さめる)</strong> = mendingin (makanan/minuman panas yang kehilangan panas)<br />• <strong>冷たい (つめたい)</strong> = sudah dingin (kondisi saat ini)<br />• <strong>お湯 (おゆ)</strong> = air panas</blockquote>`,

  "ltw-1003": `<p><strong>【Arti Kalimat】</strong><br />くすりを 飲んだので、もう ねつが （さがり）ました。<br /><em>(Karena sudah minum obat, demamnya sudah turun.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あがり</strong> : naik (上がり)</li>
  <li><strong>2．さがり</strong> : turun (下がり)</li>
  <li><strong>3．おり</strong> : turun (降り — untuk tangga/kendaraan)</li>
  <li><strong>4．おち</strong> : jatuh/turun drastis</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>ねつが さがる (熱が下がる)</strong> = demam turun. Setelah minum obat, demam yang diharapkan adalah <strong>turun (さがる)</strong>.</li>
  <li>Pilihan 1 (あがる = naik) adalah kebalikan — demam naik tidak diinginkan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>熱が下がる (ねつがさがる)</strong> = demam turun<br />• <strong>熱が上がる (ねつがあがる)</strong> = demam naik<br />• <strong>熱がある (ねつがある)</strong> = demam</blockquote>`,

  "ltw-1004": `<p><strong>【Arti Kalimat】</strong><br />じしょを つかったら、本だなに （もどして） おいて ください。<br /><em>(Setelah menggunakan kamus, tolong kembalikan ke rak buku.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かえって</strong> : pulang / kembali (intransitif)</li>
  <li><strong>2．もどって</strong> : kembali (intransitif)</li>
  <li><strong>3．かかって</strong> : tergantung / membutuhkan</li>
  <li><strong>4．もどして</strong> : mengembalikan (戻して — transitif)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>もどす (戻す)</strong> = mengembalikan (transitif). "本だなに もどす" = mengembalikan ke rak buku. Ini adalah bentuk transitif — subjek mengembalikan objek ke tempat asalnya.</li>
  <li>Pilihan 2 (もどる) adalah intransitif (dirinya yang kembali, bukan mengembalikan benda).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>戻す (もどす)</strong> = mengembalikan (transitif)<br />• <strong>戻る (もどる)</strong> = kembali (intransitif)<br />• <strong>〜ておく</strong> = melakukan sesuatu untuk persiapan/kebiasaan</blockquote>`,

  "ltw-1005": `<p><strong>【Arti Kalimat】</strong><br />きゅうに 雨に ふられて、ふくが （ぬれて） しまいました。<br /><em>(Tiba-tiba kehujanan, pakaian jadi basah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ぬれて</strong> : basah (濡れて)</li>
  <li><strong>2．かわいて</strong> : kering</li>
  <li><strong>3．ほして</strong> : menjemur</li>
  <li><strong>4．ぬいで</strong> : melepas</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Kehujanan (雨にふられる) → pakaian menjadi <strong>ぬれる (濡れる)</strong> = basah. Ini adalah akibat logis dari kehujanan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>濡れる (ぬれる)</strong> = basah<br />• <strong>雨にふられる</strong> = kehujanan (pasif — merasa dirugikan oleh hujan)<br />• <strong>〜てしまう</strong> = terlanjur ~ / sudah terjadi</blockquote>`,

  "ltw-1029": `<p><strong>【Arti Kalimat】</strong><br />たいふうで りょこうが ちゅうしに なって とても （ざんねんです）。<br /><em>(Perjalanan dibatalkan karena topan, sangat disayangkan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かまいません</strong> : tidak masalah / tidak apa-apa</li>
  <li><strong>2．ざんねんです</strong> : disayangkan / kecewa (残念です)</li>
  <li><strong>3．おかげさまです</strong> : berkat ~ / terima kasih atas pertolongan</li>
  <li><strong>4．こちらこそ</strong> : saya yang harus berterima kasih</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. Perjalanan dibatalkan karena topan → perasaan yang tepat adalah <strong>ざんねん (残念)</strong> = kecewa / disayangkan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>残念 (ざんねん)</strong> = kecewa / disayangkan<br />• <strong>台風 (たいふう)</strong> = topan / angin topan<br />• <strong>中止になる (ちゅうしになる)</strong> = dibatalkan / dihentikan</blockquote>`,

  "ltw-1082": `<p><strong>【Arti Kalimat】</strong><br />びょうきの 人を なおす ために くすりの （けんきゅう）を しています。<br /><em>(Saya melakukan penelitian obat untuk menyembuhkan orang sakit.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．けんしゅう</strong> : pelatihan (研修)</li>
  <li><strong>2．せつめい</strong> : penjelasan (説明)</li>
  <li><strong>3．ほうそう</strong> : siaran / kemasan (放送/包装)</li>
  <li><strong>4．けんきゅう</strong> : penelitian (研究)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>けんきゅう (研究)</strong> = penelitian / riset. Mengembangkan obat untuk menyembuhkan penyakit adalah aktivitas <strong>研究</strong> (penelitian ilmiah).</li>
  <li>Pilihan 1 (けんしゅう = pelatihan/training) berbeda makna.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>研究 (けんきゅう)</strong> = penelitian / riset<br />• <strong>研修 (けんしゅう)</strong> = pelatihan / training<br />• Jangan tertukar: けんきゅう vs けんしゅう!</blockquote>`,

  "ltw-1105": `<p><strong>【Arti Kalimat】</strong><br />なつまでに ３キロ （やせたい）です。<br /><em>(Saya ingin menurunkan berat badan 3 kg sebelum musim panas.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．やせたい</strong> : ingin kurus / ingin turun berat badan (痩せたい)</li>
  <li><strong>2．たべたい</strong> : ingin makan</li>
  <li><strong>3．へりたい</strong> : ingin berkurang (bukan kata umum)</li>
  <li><strong>4．あがりたい</strong> : ingin naik</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>やせる (痩せる)</strong> = kurus / turun berat badan. "３キロ やせたい" = ingin turun 3 kg berat badan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>痩せる (やせる)</strong> = kurus / turun berat badan<br />• <strong>太る (ふとる)</strong> = gemuk / naik berat badan<br />• <strong>〜までに</strong> = sebelum ~ (deadline)</blockquote>`,

  "ltw-1109": `<p><strong>【Arti Kalimat】</strong><br />けしょうを かえると （きぶん）も かわります。<br /><em>(Jika mengubah riasan, suasana hati pun berubah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きぶん</strong> : suasana hati / perasaan (気分)</li>
  <li><strong>2．きかい</strong> : kesempatan / mesin (機会/機械)</li>
  <li><strong>3．しかた</strong> : cara melakukan (仕方)</li>
  <li><strong>4．きそく</strong> : peraturan (規則)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Mengubah riasan/makeup (けしょう) mempengaruhi <strong>きぶん (気分)</strong> = suasana hati. Ini adalah pernyataan yang sangat alami: tampilan yang berubah → suasana hati ikut berubah.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>気分 (きぶん)</strong> = suasana hati / perasaan saat itu<br />• <strong>化粧 (けしょう)</strong> = riasan / makeup<br />• <strong>変わる (かわる)</strong> = berubah (intransitif)</blockquote>`,

  "ltw-26152": `<p><strong>【Penggunaan Kata】</strong><br />すばらしい<br /><em>(Luar biasa / menakjubkan / gemilang)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わたしが うそを ついたとき、父は すばらしく おこりました。</strong> : Salah — すばらしく tidak digunakan untuk kemarahan.</li>
  <li><strong>2．かのじょの スピーチは すばらしかったです。</strong> : Pidatonya luar biasa. ✓</li>
  <li><strong>3．この りょうりは すばらしい においが するので…</strong> : Salah — すばらしい tidak digunakan untuk bau yang tidak menyenangkan.</li>
  <li><strong>4．すばらしい びょうきではないので…</strong> : Salah — penyakit tidak dideskripsikan sebagai すばらしい.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>すばらしい (素晴らしい)</strong> = luar biasa / menakjubkan — digunakan untuk hal-hal positif yang mengagumkan. Pidato, pertunjukan, pemandangan, dll. Pilihan 2 "pidatonya luar biasa" adalah penggunaan yang paling tepat dan alami.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>素晴らしい (すばらしい)</strong> = luar biasa / menakjubkan (untuk hal positif)<br />• Contoh: すばらしい 景色 = pemandangan yang menakjubkan<br />• Jangan digunakan untuk hal negatif (kemarahan, bau busuk, penyakit)</blockquote>`,

  "ltw-1011": `<p><strong>【Arti Kalimat】</strong><br />そつぎょうしきには ３００人（いじょう）の 人が さんかしました。<br /><em>(Lebih dari 300 orang berpartisipasi dalam upacara wisuda.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おおく</strong> : banyak (bukan penghitung spesifik)</li>
  <li><strong>2．たくさん</strong> : banyak</li>
  <li><strong>3．いじょう</strong> : atau lebih / ke atas (以上)</li>
  <li><strong>4．いぜん</strong> : sebelumnya / dahulu (以前)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>〜以上 (いじょう)</strong> = lebih dari / atau lebih. "300人いじょう" = 300 orang atau lebih. Ini adalah ekspresi matematis yang tepat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>以上 (いじょう)</strong> = atau lebih / ke atas (≥)<br />• <strong>以下 (いか)</strong> = atau kurang / ke bawah (≤)<br />• <strong>以前 (いぜん)</strong> = sebelumnya / dahulu (waktu)</blockquote>`,

  "ltw-1012": `<p><strong>【Arti Kalimat】</strong><br />きょう テレビで サッカーの （しあい）を 見ます。<br /><em>(Hari ini saya akan menonton pertandingan sepak bola di TV.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．したく</strong> : persiapan (支度)</li>
  <li><strong>2．しかた</strong> : cara / metode (仕方)</li>
  <li><strong>3．ようい</strong> : persiapan (用意)</li>
  <li><strong>4．しあい</strong> : pertandingan (試合)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>しあい (試合)</strong> = pertandingan / match. "サッカーのしあい" = pertandingan sepak bola. Menonton pertandingan di TV adalah aktivitas yang sangat umum.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>試合 (しあい)</strong> = pertandingan<br />• <strong>試合を見る (しあいをみる)</strong> = menonton pertandingan<br />• <strong>試合に出る (しあいにでる)</strong> = mengikuti pertandingan</blockquote>`,

  "ltw-1013": `<p><strong>【Arti Kalimat】</strong><br />電車が こしょうした （げんいん）は まだ わかりません。<br /><em>(Penyebab kerusakan kereta api belum diketahui.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．げんいん</strong> : penyebab (原因)</li>
  <li><strong>2．ふくざつ</strong> : kompleks / rumit</li>
  <li><strong>3．きかい</strong> : kesempatan / mesin</li>
  <li><strong>4．ようす</strong> : kondisi / situasi (様子)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>げんいん (原因)</strong> = penyebab / sebab. "こしょうしたげんいん" = penyebab kerusakan. Ini adalah penggunaan yang sangat alami dalam konteks masalah/gangguan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>原因 (げんいん)</strong> = penyebab<br />• <strong>結果 (けっか)</strong> = hasil / akibat<br />• <strong>故障する (こしょうする)</strong> = rusak / mengalami gangguan</blockquote>`,

  "ltw-1014": `<p><strong>【Arti Kalimat】</strong><br />先生に おせわに なった （おれい）を したいです。<br /><em>(Saya ingin menyampaikan ucapan terima kasih kepada guru yang sudah menolong saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おにわ</strong> : taman / halaman (お庭)</li>
  <li><strong>2．おれい</strong> : ucapan terima kasih / membalas budi (お礼)</li>
  <li><strong>3．おかげ</strong> : berkat / karena (お陰)</li>
  <li><strong>4．きぶん</strong> : suasana hati (気分)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>おれいをする (お礼をする)</strong> = menyampaikan ucapan terima kasih / membalas kebaikan. "おせわになった" = sudah ditolong/dibimbing → ingin berterima kasih = おれいをする.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>お礼をする (おれいをする)</strong> = menyampaikan terima kasih<br />• <strong>お世話になる (おせわになる)</strong> = ditolong / dibimbing / diurus<br />• <strong>お世話になりました</strong> = terima kasih atas segala bantuan (frasa perpisahan)</blockquote>`,

  "ltw-1015": `<p><strong>【Arti Kalimat】</strong><br />（えんりょ）しないで、たくさん 食べて くださいね。<br /><em>(Jangan sungkan/malu-malu, tolong makan banyak ya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いっぱい</strong> : penuh / banyak</li>
  <li><strong>2．けいけん</strong> : pengalaman (経験)</li>
  <li><strong>3．つまらない</strong> : membosankan</li>
  <li><strong>4．えんりょ</strong> : rasa sungkan / menahan diri (遠慮)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>えんりょ (遠慮)</strong> = rasa sungkan / menahan diri karena sopan santun. "えんりょしないで" = jangan sungkan = silakan bebas. Ini adalah cara sopan Jepang untuk mempersilakan tamu makan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>遠慮する (えんりょする)</strong> = menahan diri / berlaku sungkan<br />• <strong>遠慮しないで</strong> = jangan sungkan / tidak perlu malu-malu<br />• Konsep 遠慮 sangat penting dalam budaya Jepang (formalitas)</blockquote>`,

  "ltw-1021": `<p><strong>【Arti Kalimat】</strong><br />ここから 見る けしきは とても （すばらしい）です。<br /><em>(Pemandangan yang terlihat dari sini sangat menakjubkan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あんぜん</strong> : aman (安全)</li>
  <li><strong>2．やさしい</strong> : mudah / baik hati</li>
  <li><strong>3．しんせつ</strong> : baik hati (親切)</li>
  <li><strong>4．すばらしい</strong> : luar biasa / menakjubkan (素晴らしい)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>すばらしい (素晴らしい)</strong> = luar biasa / menakjubkan. Mendeskripsikan pemandangan (けしき) yang "sangat menakjubkan" — ini adalah penggunaan yang paling tepat dan alami untuk すばらしい.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>素晴らしい (すばらしい)</strong> = luar biasa / menakjubkan<br />• <strong>景色 (けしき)</strong> = pemandangan<br />• <strong>〜から見る</strong> = yang terlihat dari ~</blockquote>`,

  "ltw-1022": `<p><strong>【Arti Kalimat】</strong><br />じしんは いつ おこるか わからないので、（こわい）ですね。<br /><em>(Gempa bumi tidak diketahui kapan terjadi, jadi menakutkan ya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．たのしい</strong> : menyenangkan</li>
  <li><strong>2．おおきい</strong> : besar</li>
  <li><strong>3．こわい</strong> : menakutkan / berbahaya (怖い)</li>
  <li><strong>4．きけんな</strong> : berbahaya (な形容詞)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. Ketidakpastian kapan gempa akan terjadi menimbulkan rasa takut. <strong>こわい (怖い)</strong> = menakutkan / membuat takut. Ini adalah perasaan alami terhadap gempa bumi yang tidak bisa diprediksi.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>怖い (こわい)</strong> = menakutkan / seram<br />• <strong>地震 (じしん)</strong> = gempa bumi<br />• <strong>〜かわからない</strong> = tidak tahu kapan/apakah ~</blockquote>`,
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
