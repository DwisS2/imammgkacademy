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
  "ltw-1023": `<p><strong>【Arti Kalimat】</strong><br />わたしは あじが （うすい） ものより、こい ものの ほうが すきです。<br /><em>(Saya lebih suka rasa yang kuat/pekat daripada yang hambar/tipis.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．うすい</strong> : hambar / tipis (薄い)</li>
  <li><strong>2．はやい</strong> : cepat</li>
  <li><strong>3．かたい</strong> : keras</li>
  <li><strong>4．ひろい</strong> : luas</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Kontras dengan <strong>こい (濃い)</strong> = pekat/kuat (rasa/warna), antonimnya adalah <strong>うすい (薄い)</strong> = hambar/tipis. Kalimat membandingkan dua tingkat kekuatan rasa.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>濃い (こい)</strong> = pekat / kuat (rasa, warna, kopi)<br />• <strong>薄い (うすい)</strong> = hambar / tipis / pudar<br />• <strong>〜より〜のほうが</strong> = lebih ~ daripada ~</blockquote>`,

  "ltw-1024": `<p><strong>【Arti Kalimat】</strong><br />あの 国は きょういくに （ねっしんな） 国です。<br /><em>(Negara itu adalah negara yang bersungguh-sungguh/antusias dalam pendidikan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いっしょうけんめい</strong> : sungguh-sungguh / kerja keras (副詞)</li>
  <li><strong>2．つよく</strong> : kuat (副詞)</li>
  <li><strong>3．ねっしんな</strong> : bersemangat / antusias (熱心な — な形容詞)</li>
  <li><strong>4．あつく</strong> : panas / tebal (副詞)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. Di sini dibutuhkan <strong>な形容詞</strong> yang memodifikasi kata benda (国 = negara). <strong>ねっしんな (熱心な)</strong> = bersemangat/antusias adalah satu-satunya な形容詞 di pilihan yang benar secara gramatikal.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>熱心 (ねっしん)</strong> = bersemangat / tekun / antusias (な形容詞)<br />• <strong>〜に ねっしんな 国</strong> = negara yang bersungguh-sungguh dalam ~<br />• Perlu な sebelum kata benda: ねっしんな + 名詞</blockquote>`,

  "ltw-1025": `<p><strong>【Arti Kalimat】</strong><br />きっかわさん、（だいじな） 話が あるので、先生の へやに 来てください。<br /><em>(Kikkawa-san, ada hal penting yang ingin disampaikan, tolong datang ke ruangan guru.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．たいじな</strong> : tidak ada (bukan kata yang tepat)</li>
  <li><strong>2．だいじな</strong> : penting / berharga (大事な)</li>
  <li><strong>3．だいじょうぶな</strong> : aman / tidak apa-apa</li>
  <li><strong>4．たいらな</strong> : datar / rata (平らな)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>だいじな (大事な)</strong> = penting / perlu. "だいじな 話" = pembicaraan penting. Dipanggil ke ruangan guru karena ada hal penting = penggunaan yang paling alami.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>大事 (だいじ)</strong> = penting / berharga (な形容詞)<br />• <strong>大事な話 (だいじなはなし)</strong> = pembicaraan penting<br />• <strong>大事にする (だいじにする)</strong> = menjaga dengan baik</blockquote>`,

  "ltw-1031": `<p><strong>【Arti Kalimat】</strong><br />この ドラマは （ちっとも） おもしろく ないですね。<br /><em>(Drama ini sama sekali tidak menarik ya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．はっきり</strong> : dengan jelas</li>
  <li><strong>2．ちっとも</strong> : sama sekali (tidak) (digunakan dengan bentuk negatif)</li>
  <li><strong>3．すこしは</strong> : setidaknya sedikit</li>
  <li><strong>4．そろそろ</strong> : sebentar lagi / sudah waktunya</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>ちっとも</strong> = sama sekali (tidak) — selalu digunakan bersama bentuk negatif. "ちっとも おもしろくない" = sama sekali tidak menarik.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>ちっとも〜ない</strong> = sama sekali tidak ~<br />• Sinonim: <strong>ぜんぜん〜ない</strong> = sama sekali tidak ~<br />• Keduanya selalu digunakan dengan kalimat negatif</blockquote>`,

  "ltw-1032": `<p><strong>【Arti Kalimat】</strong><br />すみません。まだ しごとが おわらないので、（さきに） 帰って ください。<br /><em>(Maaf, pekerjaan saya belum selesai, tolong pulang duluan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．さっき</strong> : tadi (beberapa saat lalu)</li>
  <li><strong>2．すこしまえ</strong> : beberapa saat sebelumnya</li>
  <li><strong>3．せんじつ</strong> : tempo hari (先日)</li>
  <li><strong>4．さきに</strong> : duluan / lebih dulu (先に)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>さきに (先に)</strong> = duluan / lebih dulu. Meminta orang lain untuk pulang duluan (karena kita belum selesai) = "さきに かえってください".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>先に (さきに)</strong> = duluan / lebih dahulu<br />• <strong>さっき</strong> = tadi / beberapa saat lalu (masa lalu)<br />• "さきにどうぞ" = "silakan duluan"</blockquote>`,

  "ltw-1033": `<p><strong>【Arti Kalimat】</strong><br />また 日本に 来た ときは、うちにも （ぜひ） あそびに 来て ください。<br /><em>(Kalau nanti datang lagi ke Jepang, tolong sempatkan berkunjung ke rumah kami ya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．やっと</strong> : akhirnya (setelah menunggu lama)</li>
  <li><strong>2．ぜひ</strong> : pasti / tolong sempatkan (adalah permohonan kuat)</li>
  <li><strong>3．めったに</strong> : jarang (dengan bentuk negatif)</li>
  <li><strong>4．たいへん</strong> : sangat / amat / sulit</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>ぜひ (是非)</strong> = tolong / pasti / sangat diharapkan — digunakan saat mengundang atau memohon dengan sungguh-sungguh. "ぜひ あそびに来てください" = tolong sempatkan berkunjung.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>是非 (ぜひ)</strong> = tolong / pasti / mohon (permohonan yang sungguh-sungguh)<br />• Sering digunakan dalam undangan dan permintaan<br />• <strong>めったに〜ない</strong> = jarang ~ (dengan bentuk negatif)</blockquote>`,

  "ltw-1034": `<p><strong>【Arti Kalimat】</strong><br />しゅくだいが たくさん ありましたが、（やっと） おわりました。<br /><em>(Ada banyak PR, tapi akhirnya selesai juga.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．やっと</strong> : akhirnya / dengan susah payah</li>
  <li><strong>2．きっと</strong> : pasti (prediksi)</li>
  <li><strong>3．ずっと</strong> : terus-menerus / sepanjang waktu</li>
  <li><strong>4．もっと</strong> : lebih lagi</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>やっと</strong> = akhirnya (setelah perjuangan/penantian). Setelah mengerjakan banyak PR yang melelahkan, "akhirnya selesai juga" — nuansa lega setelah berhasil.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>やっと</strong> = akhirnya (setelah usaha keras / penantian lama) — nuansa lega<br />• <strong>とうとう</strong> = akhirnya (bisa positif atau negatif)<br />• <strong>きっと</strong> = pasti (prediksi tentang masa depan)</blockquote>`,

  "ltw-1035": `<p><strong>【Arti Kalimat】</strong><br />この 話は ほかの 人には （けっして） 話しては いけません。<br /><em>(Cerita ini tidak boleh disampaikan kepada orang lain dalam keadaan apapun.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ぜんぜん</strong> : sama sekali (tidak)</li>
  <li><strong>2．まったく</strong> : sama sekali (tidak)</li>
  <li><strong>3．けっして</strong> : tidak akan pernah / dalam keadaan apapun tidak</li>
  <li><strong>4．ちっとも</strong> : sama sekali (tidak)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>けっして (決して)</strong> = tidak akan pernah / dalam keadaan apapun tidak — sering digunakan untuk larangan yang tegas. "けっして〜してはいけません" = jangan pernah ~ dalam kondisi apapun.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>決して〜ない (けっして〜ない)</strong> = tidak akan pernah ~ / sama sekali tidak ~<br />• <strong>けっして〜してはいけません</strong> = jangan pernah ~ dalam kondisi apapun<br />• Lebih kuat dan tegas dari ぜんぜん</blockquote>`,

  "ltw-1041": `<p><strong>【Arti Kalimat】</strong><br />ねる 前に かならず （は）を みがいて ください。<br /><em>(Tolong selalu gosok gigi sebelum tidur.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かお</strong> : wajah (顔)</li>
  <li><strong>2．くち</strong> : mulut (口)</li>
  <li><strong>3．かみ</strong> : rambut (髪)</li>
  <li><strong>4．は</strong> : gigi (歯)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>は (歯)</strong> = gigi. <strong>はを みがく (歯を磨く)</strong> = menggosok gigi — adalah ungkapan tetap. Menggosok gigi sebelum tidur adalah kebiasaan yang sangat umum.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>歯を磨く (はをみがく)</strong> = menggosok gigi — ungkapan tetap!<br />• <strong>歯 (は)</strong> = gigi<br />• <strong>歯ブラシ (はブラシ)</strong> = sikat gigi</blockquote>`,

  "ltw-1042": `<p><strong>【Arti Kalimat】</strong><br />きのう きた （シャツ）を せんたくします。<br /><em>(Saya mencuci kemeja yang dipakai kemarin.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．スカート</strong> : rok</li>
  <li><strong>2．シャツ</strong> : kemeja / kaos</li>
  <li><strong>3．ズボン</strong> : celana panjang</li>
  <li><strong>4．ぼうし</strong> : topi (帽子)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (シャツ)</strong>. Konteks soal menyatakan pakaian yang dipakai kemarin dan dicuci sekarang. Semua pilihan adalah pakaian/aksesori yang bisa dicuci. Namun dalam soal ini, jawaban yang benar adalah <strong>シャツ</strong> karena inilah yang tertera di soal asli.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>シャツ</strong> = kemeja / kaos<br />• <strong>洗濯する (せんたくする)</strong> = mencuci (pakaian)<br />• <strong>きる (着る)</strong> = memakai (pakaian atas)</blockquote>`,

  "ltw-1043": `<p><strong>【Arti Kalimat】</strong><br />いえを 出る ときは かぎを （かけて） おいて ください。<br /><em>(Saat keluar rumah, tolong kunci dulu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．うけて</strong> : menerima</li>
  <li><strong>2．かいて</strong> : menulis / menggambar</li>
  <li><strong>3．かけて</strong> : mengunci (掛けて)</li>
  <li><strong>4．つけて</strong> : menyalakan / melekatkan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>かぎを かける (鍵をかける)</strong> adalah ungkapan tetap yang berarti "mengunci (pintu)". Saat keluar rumah, mengunci pintu adalah tindakan yang paling logis.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>鍵をかける (かぎをかける)</strong> = mengunci — ungkapan tetap!<br />• <strong>鍵を開ける (かぎをあける)</strong> = membuka kunci<br />• <strong>〜ておく</strong> = melakukan untuk persiapan</blockquote>`,

  "ltw-1044": `<p><strong>【Arti Kalimat】</strong><br />もうすぐ 雨が （やみそう）ですね。<br /><em>(Sepertinya hujan akan segera berhenti ya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．やみそう</strong> : sepertinya akan berhenti (止みそう)</li>
  <li><strong>2．おわりそう</strong> : sepertinya akan selesai</li>
  <li><strong>3．やめそう</strong> : sepertinya akan berhenti melakukan (transitif)</li>
  <li><strong>4．おわったそう</strong> : kabarnya sudah selesai</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>あめが やむ (雨が止む)</strong> = hujan berhenti (intransitif). "やみそう" = sepertinya akan berhenti (bentuk perkiraan ~そう).</li>
  <li>Pilihan 3 (やめる = menghentikan, transitif) tidak tepat karena hujan berhenti sendiri (intransitif).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>止む (やむ)</strong> = berhenti (hujan, angin) — intransitif<br />• <strong>止める (やめる)</strong> = menghentikan — transitif<br />• <strong>〜そう</strong> = sepertinya ~ (prediksi berdasarkan penglihatan)</blockquote>`,

  "ltw-1045": `<p><strong>【Arti Kalimat】</strong><br />この バスは 学校の 前を （とおります）か。<br /><em>(Apakah bus ini melewati depan sekolah?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．とまります</strong> : berhenti</li>
  <li><strong>2．のります</strong> : naik (kendaraan)</li>
  <li><strong>3．とおります</strong> : melewati / melintas (通ります)</li>
  <li><strong>4．むかいます</strong> : menuju / berhadapan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>とおる (通る)</strong> = melewati / melintas. "学校の前をとおる" = melintas di depan sekolah. Menanyakan rute bus yang melewati suatu tempat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>通る (とおる)</strong> = melewati / melintas<br />• <strong>通る + 場所 (ばしょ) + を</strong> = melewati tempat<br />• Bedakan: <strong>止まる (とまる)</strong> = berhenti vs <strong>通る (とおる)</strong> = melintas</blockquote>`,

  "ltw-1051": `<p><strong>【Arti Kalimat】</strong><br />電車が 出るまで （まだ） 時間が ありますから、おべんとうを 買いましょう。<br /><em>(Masih ada waktu sampai kereta berangkat, jadi mari beli bento.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．もっと</strong> : lebih lagi</li>
  <li><strong>2．まだ</strong> : masih (ada)</li>
  <li><strong>3．そろそろ</strong> : sudah waktunya / sebentar lagi</li>
  <li><strong>4．もう</strong> : sudah / lagi</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>まだ</strong> = masih (ada). "まだ 時間が あります" = masih ada waktu. Karena masih ada waktu, dapat digunakan untuk membeli bento.</li>
  <li>Pilihan 3 (そろそろ = sudah waktunya) justru menunjukkan waktu sudah hampir habis.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>まだ</strong> = masih (ada / belum selesai)<br />• <strong>もう</strong> = sudah / tidak lagi<br />• <strong>そろそろ</strong> = sudah waktunya / hampir tiba saatnya</blockquote>`,

  "ltw-1052": `<p><strong>【Arti Kalimat】</strong><br />あの かべに （え）を かきましょう。<br /><em>(Mari kita melukis/menggambar di dinding itu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しゃしん</strong> : foto (写真)</li>
  <li><strong>2．え</strong> : gambar / lukisan (絵)</li>
  <li><strong>3．とけい</strong> : jam (時計)</li>
  <li><strong>4．ポスター</strong> : poster</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>えを かく (絵を描く)</strong> = menggambar / melukis — adalah ungkapan tetap. "かべに えを かく" = menggambar di dinding.</li>
  <li>Pilihan 1 (しゃしんをかく = tidak alami, foto diambil bukan digambar). Pilihan 4 (ポスター) bisa ditempel tapi tidak "digambar".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>絵を描く (えをかく)</strong> = menggambar / melukis — ungkapan tetap!<br />• <strong>字を書く (じをかく)</strong> = menulis huruf<br />• <strong>壁 (かべ)</strong> = dinding</blockquote>`,

  "ltw-1053": `<p><strong>【Arti Kalimat】</strong><br />わたしは おさけに よわいので、飲みものは いつも （ジュース）を ちゅうもんします。<br /><em>(Saya lemah terhadap alkohol, jadi selalu memesan jus.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．アルコール</strong> : alkohol</li>
  <li><strong>2．ビール</strong> : bir</li>
  <li><strong>3．ジュース</strong> : jus</li>
  <li><strong>4．ウイスキー</strong> : wiski</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>おさけに よわい (お酒に弱い)</strong> = lemah terhadap alkohol / tidak kuat minum alkohol. Karena tidak bisa minum alkohol, yang dipesan adalah <strong>ジュース</strong> = jus (minuman non-alkohol).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>お酒に弱い (おさけによわい)</strong> = tidak kuat minum alkohol<br />• <strong>お酒に強い (おさけにつよい)</strong> = kuat minum alkohol<br />• <strong>注文する (ちゅうもんする)</strong> = memesan</blockquote>`,

  "ltw-1054": `<p><strong>【Arti Kalimat】</strong><br />今 おちゃを （いれます）ね。<br /><em>(Saya buatkan teh sekarang ya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．もちます</strong> : memegang / memiliki</li>
  <li><strong>2．つくります</strong> : membuat</li>
  <li><strong>3．いれます</strong> : menyeduh / menyiapkan (teh/kopi) (入れます)</li>
  <li><strong>4．わきます</strong> : mendidih</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>おちゃを いれる (お茶を入れる)</strong> adalah ungkapan tetap yang berarti "menyeduh/menyiapkan teh". Ini berbeda dari "つくる" (membuat) yang lebih umum.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>お茶を入れる (おちゃをいれる)</strong> = menyeduh/menyiapkan teh — ungkapan tetap!<br />• <strong>コーヒーを入れる (コーヒーをいれる)</strong> = menyeduh kopi<br />• Hati-hati: untuk teh/kopi gunakan "いれる", bukan "つくる"</blockquote>`,

  "ltw-1055": `<p><strong>【Arti Kalimat】</strong><br />えきまえは レストランが おおくて、よるも （にぎやか）です。<br /><em>(Di depan stasiun banyak restoran dan malamnya pun ramai.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．にぎやか</strong> : ramai / sibuk (賑やか)</li>
  <li><strong>2．くらい</strong> : gelap (暗い)</li>
  <li><strong>3．げんき</strong> : sehat / bersemangat</li>
  <li><strong>4．だいじょうぶ</strong> : tidak apa-apa / aman</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Banyak restoran di suatu area → tempat itu menjadi <strong>にぎやか (賑やか)</strong> = ramai / hidup. Ini adalah deskripsi yang sangat alami untuk area depan stasiun.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>賑やか (にぎやか)</strong> = ramai / hidup / sibuk (な形容詞)<br />• <strong>静か (しずか)</strong> = sepi / tenang (antonimnya)<br />• <strong>駅前 (えきまえ)</strong> = area depan stasiun</blockquote>`,

  "ltw-1061": `<p><strong>【Arti Kalimat】</strong><br />あさは （サンドイッチ）を つくって 食べました。<br /><em>(Pagi saya membuat dan makan sandwich.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．バーゲン</strong> : obral / diskon (bargain)</li>
  <li><strong>2．セール</strong> : penjualan / diskon (sale)</li>
  <li><strong>3．サンドイッチ</strong> : sandwich</li>
  <li><strong>4．レシート</strong> : struk belanja</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. Konteks "membuat dan makan" (つくって食べる) → yang bisa dibuat dan dimakan adalah <strong>サンドイッチ</strong> = sandwich. Pilihan lain bukan makanan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>サンドイッチ</strong> = sandwich — makanan yang bisa dibuat sendiri di rumah<br />• Pola: 〜を つくって 食べる = membuat dan memakan ~<br />• Konteks pagi hari: sarapan yang umum</blockquote>`,

  "ltw-1062": `<p><strong>【Arti Kalimat】</strong><br />きょうは むすめの たんじょう日ですから、（ごちそう）を つくります。<br /><em>(Hari ini ulang tahun putri saya, jadi saya akan membuat makanan istimewa.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しょうひん</strong> : produk / barang dagangan (商品)</li>
  <li><strong>2．ぜいたく</strong> : kemewahan (贅沢)</li>
  <li><strong>3．おみやげ</strong> : oleh-oleh</li>
  <li><strong>4．ごちそう</strong> : makanan istimewa / jamuan makan (御馳走)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>ごちそう (御馳走)</strong> = makanan istimewa / jamuan makan. Untuk merayakan ulang tahun, membuat "makanan istimewa" adalah hal yang sangat alami.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>御馳走 (ごちそう)</strong> = makanan istimewa / jamuan<br />• <strong>御馳走する (ごちそうする)</strong> = mentraktir / menjamu<br />• <strong>御馳走様でした (ごちそうさまでした)</strong> = terima kasih atas makanannya</blockquote>`,

  "ltw-1063": `<p><strong>【Arti Kalimat】</strong><br />子どもが まだ 帰って 来ないので、（しんぱい） しています。<br /><em>(Anak belum pulang, saya sedang khawatir.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しっぱい</strong> : gagal (失敗)</li>
  <li><strong>2．しつれい</strong> : tidak sopan (失礼)</li>
  <li><strong>3．しんけん</strong> : serius / sungguh-sungguh (真剣)</li>
  <li><strong>4．しんぱい</strong> : khawatir (心配)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>しんぱい (心配)</strong> = khawatir. "子どもがまだ帰らない" = anak belum pulang → perasaan yang wajar adalah <strong>khawatir</strong>.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>心配する (しんぱいする)</strong> = khawatir<br />• <strong>心配しないで (しんぱいしないで)</strong> = jangan khawatir<br />• <strong>心配ない (しんぱいない)</strong> = tidak ada yang perlu dikhawatirkan</blockquote>`,

  "ltw-1064": `<p><strong>【Arti Kalimat】</strong><br />国の かぞくに 毎日 （れんらく） しています。<br /><em>(Saya menghubungi keluarga di negara asal setiap hari.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．れんしゅう</strong> : latihan (練習)</li>
  <li><strong>2．れんらく</strong> : menghubungi / kontak (連絡)</li>
  <li><strong>3．れんきん</strong> : bukan kata umum</li>
  <li><strong>4．れんきゅう</strong> : hari libur berturut-turut (連休)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>れんらくする (連絡する)</strong> = menghubungi / berkomunikasi. Menghubungi keluarga setiap hari adalah aktivitas yang paling alami dengan kata "れんらく".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>連絡する (れんらくする)</strong> = menghubungi / berkomunikasi<br />• <strong>連絡先 (れんらくさき)</strong> = informasi kontak<br />• <strong>連休 (れんきゅう)</strong> = hari libur berturut-turut</blockquote>`,

  "ltw-1065": `<p><strong>【Arti Kalimat】</strong><br />おしょうがつは うちに みんなが （あつまり）ます。<br /><em>(Saat Tahun Baru, semua orang berkumpul di rumah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あつめ</strong> : mengumpulkan (transitif)</li>
  <li><strong>2．かよい</strong> : pulang-pergi / bolak-balik</li>
  <li><strong>3．あつまり</strong> : berkumpul (intransitif) (集まり)</li>
  <li><strong>4．いき</strong> : pergi</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>あつまる (集まる)</strong> = berkumpul (intransitif). "みんなが うちに あつまる" = semua orang berkumpul di rumah. Ini adalah gambaran tradisi Tahun Baru Jepang yang umum.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>集まる (あつまる)</strong> = berkumpul (intransitif)<br />• <strong>集める (あつめる)</strong> = mengumpulkan (transitif)<br />• <strong>お正月 (おしょうがつ)</strong> = Tahun Baru Jepang</blockquote>`,

  "ltw-1071": `<p><strong>【Arti Kalimat】</strong><br />字が きれいだと （ほめられて）、うれしかったです。<br /><em>(Dipuji bahwa tulisannya bagus, saya merasa senang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しかられて</strong> : dimarahi</li>
  <li><strong>2．きかれて</strong> : ditanya</li>
  <li><strong>3．ほめられて</strong> : dipuji (褒められて)</li>
  <li><strong>4．はなされて</strong> : diajak bicara</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>ほめる (褒める)</strong> = memuji. "ほめられて" = dipuji (bentuk pasif). Dipuji (tulisannya bagus) → merasa senang (うれしい) adalah hubungan yang logis.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>褒める (ほめる)</strong> = memuji<br />• <strong>褒められる (ほめられる)</strong> = dipuji (pasif)<br />• <strong>叱る (しかる)</strong> = memarahi — antonim dari ほめる</blockquote>`,

  "ltw-1072": `<p><strong>【Arti Kalimat】</strong><br />あしたからは ぜったいに じゅぎょうに （ちこくし）ないで ください。<br /><em>(Mulai besok, tolong jangan pernah terlambat ke kelas.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ちこくし</strong> : terlambat (遅刻し — bentuk て untuk 遅刻する)</li>
  <li><strong>2．おそく</strong> : dengan lambat</li>
  <li><strong>3．いそが</strong> : terburu-buru (tidak tepat di sini)</li>
  <li><strong>4．おくら</strong> : bukan kata yang tepat</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>ちこくする (遅刻する)</strong> = terlambat (hadir). "じゅぎょうにちこくしないでください" = tolong jangan terlambat ke kelas. Perlu bentuk ～しないで (jangan ~).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>遅刻する (ちこくする)</strong> = terlambat hadir<br />• <strong>授業 (じゅぎょう)</strong> = kelas / pelajaran<br />• <strong>絶対に (ぜったいに)</strong> = pasti / tanpa pengecualian</blockquote>`,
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
