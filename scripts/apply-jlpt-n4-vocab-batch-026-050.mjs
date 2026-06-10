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
  "ltw-841": `<p><strong>【Arti Kalimat】</strong><br />びじゅつかんで しずかに して ください。<br /><em>(Tolong tenang/diam di museum seni.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．びじゅつかんで 話を しても いいです。</strong> : Boleh berbicara di museum seni.</li>
  <li><strong>2．びじゅつかんで しゃしんを とっては いけません。</strong> : Dilarang foto di museum seni.</li>
  <li><strong>3．びじゅつかんで 大きな こえで はなしては いけません。</strong> : Dilarang berbicara dengan suara keras di museum.</li>
  <li><strong>4．びじゅつかんで しずかに しては いけません。</strong> : Dilarang diam di museum.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. Kalimat soal "tolong tenang di museum" = dilarang ribut/bersuara keras. Pilihan 3 <strong>"dilarang berbicara dengan suara keras"</strong> adalah cara lain menyatakan hal yang sama.</li>
  <li>Pilihan 1 (boleh berbicara) berlawanan. Pilihan 2 (dilarang foto) adalah aturan berbeda. Pilihan 4 (dilarang diam) tidak masuk akal.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>静かにする (しずかにする)</strong> = diam / tenang<br />• <strong>〜てください</strong> = tolong lakukan ~<br />• <strong>〜てはいけません</strong> = dilarang / tidak boleh ~</blockquote>`,

  "ltw-851": `<p><strong>【Arti Kalimat】</strong><br />おとうとの 話は おかしいと おもいます。<br /><em>(Saya pikir cerita adik laki-laki saya aneh/lucu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おとうとの 話は しんじられる。</strong> : Cerita adik bisa dipercaya.</li>
  <li><strong>2．おとうとの 話は へんだ。</strong> : Cerita adik aneh.</li>
  <li><strong>3．おとうとの 話は いつも かわる。</strong> : Cerita adik selalu berubah.</li>
  <li><strong>4．おとうとの 話は こわい。</strong> : Cerita adik menakutkan.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>おかしい</strong> dalam konteks ini berarti "aneh / ganjil" (bukan hanya "lucu"). Sinonimnya adalah <strong>へんだ (変だ)</strong> = aneh.</li>
  <li>Pilihan 1 (dipercaya) berlawanan dengan "aneh". Pilihan 3 (berubah) dan 4 (menakutkan) memiliki nuansa berbeda.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>おかしい</strong> = aneh / ganjil = <strong>変 (へん)</strong><br />• <strong>おかしい</strong> juga bisa berarti lucu/menggemaskan tergantung konteks</blockquote>`,

  "ltw-852": `<p><strong>【Arti Kalimat】</strong><br />今日の テストは やさしかった。<br /><em>(Tes hari ini mudah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．今日の テストは おもしろかった。</strong> : Tes hari ini menarik.</li>
  <li><strong>2．今日の テストは しんせつだった。</strong> : Tes hari ini baik hati. (tidak masuk akal untuk tes)</li>
  <li><strong>3．今日の テストは かんたんだった。</strong> : Tes hari ini mudah/gampang.</li>
  <li><strong>4．今日の テストは じゆうだった。</strong> : Tes hari ini bebas. (tidak lazim)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>やさしい</strong> dalam konteks soal/tes berarti "mudah" — bersinonim langsung dengan <strong>かんたん (簡単)</strong>.</li>
  <li>Catatan: <strong>やさしい</strong> punya dua arti: (1) mudah/gampang, (2) baik hati/lembut. Dalam konteks tes, artinya adalah mudah.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>やさしい</strong> (soal/ujian) = mudah = <strong>かんたん (簡単)</strong><br />• <strong>やさしい</strong> (orang) = baik hati = <strong>しんせつ (親切)</strong></blockquote>`,

  "ltw-853": `<p><strong>【Arti Kalimat】</strong><br />これは とても 高いので、だいじに して ください。<br /><em>(Ini sangat mahal, jadi tolong jaga baik-baik.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．これは とても 高いので、じゅうぶんに して ください。</strong> : Karena sangat mahal, tolong lakukan dengan cukup.</li>
  <li><strong>2．これは とても 高いので、たいせつに して ください。</strong> : Karena sangat mahal, tolong hargai/jaga baik-baik.</li>
  <li><strong>3．これは とても 高いので、ひつように して ください。</strong> : Karena sangat mahal, tolong jadikan perlu. (tidak lazim)</li>
  <li><strong>4．これは とても 高いので、しんせつに して ください。</strong> : Karena sangat mahal, tolong bersikap baik.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>だいじにする (大事にする)</strong> = menjaga/merawat dengan baik. Bersinonim dengan <strong>たいせつにする (大切にする)</strong> = menghargai/menjaga dengan baik.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>大事 (だいじ)</strong> = <strong>大切 (たいせつ)</strong> = penting / berharga<br />• Keduanya sering digunakan dalam frasa 〜にする = memperlakukan dengan baik/menjaga</blockquote>`,

  "ltw-854": `<p><strong>【Arti Kalimat】</strong><br />すずきさんを さっき しょくどうで みかけました。<br /><em>(Tadi saya tidak sengaja melihat Suzuki-san di kafetaria.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．すずきさんは これから しょくどうに 来ます。</strong> : Suzuki-san akan datang ke kafetaria.</li>
  <li><strong>2．すずきさんと いっしょに ごはんを 食べかけました。</strong> : Saya hampir makan bersama Suzuki-san.</li>
  <li><strong>3．すずきさんを すこし 前に しょくどうで 見ました。</strong> : Saya melihat Suzuki-san di kafetaria beberapa saat lalu.</li>
  <li><strong>4．すずきさんと きのう しょくどうで 話しました。</strong> : Kemarin saya berbicara dengan Suzuki-san di kafetaria.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>みかける (見かける)</strong> = melihat seseorang (tidak disengaja) dan <strong>さっき</strong> = tadi (beberapa saat lalu). Pilihan 3 menyatakan "melihat di kafetaria beberapa saat lalu" — maknanya identik.</li>
  <li>Pilihan 1 (akan datang) salah waktu. Pilihan 2 (hampir makan bersama) berbeda kejadian. Pilihan 4 menggunakan "kemarin" bukan "tadi".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>見かける (みかける)</strong> = kebetulan melihat seseorang<br />• <strong>さっき</strong> = tadi / beberapa saat lalu = <strong>すこし 前に</strong></blockquote>`,

  "ltw-855": `<p><strong>【Arti Kalimat】</strong><br />この もんだいの いみは だいたい わかりました。<br /><em>(Saya sudah mengerti kira-kira arti soal ini.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．この もんだいの いみは ぜんぶ わかりました。</strong> : Saya mengerti semuanya.</li>
  <li><strong>2．この もんだいの いみは ほとんど わかりました。</strong> : Saya mengerti hampir semuanya.</li>
  <li><strong>3．この もんだいの いみは ぜんぜん わかりません。</strong> : Saya tidak mengerti sama sekali.</li>
  <li><strong>4．この もんだいの いみは ちっとも わかりません。</strong> : Saya tidak mengerti sama sekali.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>だいたい</strong> = kira-kira / sebagian besar / hampir. Paling dekat dengan <strong>ほとんど</strong> = hampir semua / sebagian besar. Keduanya menyatakan pemahaman yang tidak 100%.</li>
  <li>Pilihan 1 (ぜんぶ = semuanya) terlalu absolut. Pilihan 3 dan 4 (ぜんぜん/ちっとも = sama sekali tidak) adalah antonim.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>だいたい</strong> ≈ <strong>ほとんど</strong> = hampir / sebagian besar<br />• <strong>ぜんぶ</strong> = semuanya (100%)<br />• <strong>ぜんぜん〜ない / ちっとも〜ない</strong> = sama sekali tidak</blockquote>`,

  "ltw-861": `<p><strong>【Arti Kalimat】</strong><br />わたしは いもうと （ふたり）で すんでいます。<br /><em>(Saya tinggal berdua dengan adik perempuan saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ふたつ</strong> : dua buah (untuk benda)</li>
  <li><strong>2．ふつか</strong> : tanggal dua / dua hari</li>
  <li><strong>3．ふつう</strong> : biasa / normal</li>
  <li><strong>4．ふたり</strong> : dua orang</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. Karena menghitung jumlah orang (いもうと = adik perempuan = orang), maka gunakan <strong>ふたり (二人)</strong> = dua orang.</li>
  <li>Pilihan 1 (ふたつ) untuk benda. Pilihan 2 (ふつか) untuk hari/tanggal. Pilihan 3 (ふつう) bukan bilangan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bilangan untuk orang (助数詞):<br />• <strong>ひとり</strong> = 1 orang, <strong>ふたり</strong> = 2 orang<br />• <strong>さんにん、よにん、ごにん...</strong> = 3, 4, 5 orang<br />• Catatan: "ひとり" dan "ふたり" tidak mengikuti pola reguler!</blockquote>`,

  "ltw-862": `<p><strong>【Arti Kalimat】</strong><br />（かぜ）をひいたので 学校を 休んで うちで ねていました。<br /><em>(Karena masuk angin/flu, saya tidak masuk sekolah dan istirahat di rumah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かぜ</strong> : masuk angin / flu (風邪)</li>
  <li><strong>2．せき</strong> : batuk (咳)</li>
  <li><strong>3．けが</strong> : luka / cedera</li>
  <li><strong>4．ねつ</strong> : demam (熱)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Frasa kunci adalah <strong>〜をひく</strong>. Hanya <strong>かぜをひく (風邪をひく)</strong> yang merupakan ungkapan tetap untuk "masuk angin/flu". Kata-kata lain tidak menggunakan pola 「〜をひく」.</li>
  <li>Pilihan 2 (せき = batuk), 3 (けが = cedera), 4 (ねつ = demam) tidak berpasangan dengan kata "ひく".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>風邪をひく (かぜをひく)</strong> = masuk angin / flu — ungkapan tetap!<br />• <strong>熱が出る (ねつがでる)</strong> = demam<br />• <strong>咳が出る (せきがでる)</strong> = batuk</blockquote>`,

  "ltw-863": `<p><strong>【Arti Kalimat】</strong><br />はやく たなかさんに （でんわ）を かけて ください。<br /><em>(Tolong segera telepon Tanaka-san.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．お金</strong> : uang</li>
  <li><strong>2．でんわ</strong> : telepon (電話)</li>
  <li><strong>3．いす</strong> : kursi</li>
  <li><strong>4．めがね</strong> : kacamata</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. Frasa kunci adalah <strong>〜をかける</strong>. Dalam konteks ini, <strong>でんわを かける (電話をかける)</strong> adalah ungkapan tetap yang berarti "menelepon seseorang".</li>
  <li>Kata-kata lain tidak berpasangan dengan "かける" dalam konteks ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>電話をかける (でんわをかける)</strong> = menelepon — ungkapan tetap!<br />• <strong>電話に出る (でんわにでる)</strong> = mengangkat telepon<br />• <strong>電話を切る (でんわをきる)</strong> = menutup telepon</blockquote>`,

  "ltw-864": `<p><strong>【Arti Kalimat】</strong><br />きれいな （ふうとう）の 中に てがみが はいって いました。<br /><em>(Ada surat di dalam amplop yang cantik.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ふうとう</strong> : amplop (封筒)</li>
  <li><strong>2．とうふ</strong> : tahu (豆腐)</li>
  <li><strong>3．はがき</strong> : kartu pos</li>
  <li><strong>4．きって</strong> : perangko (切手)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Kalimat menyatakan surat (てがみ) ada di "dalam" (〜の中に). Yang bisa berisi surat adalah <strong>ふうとう (封筒)</strong> = amplop.</li>
  <li>Pilihan 3 (はがき = kartu pos) dan 4 (きって = perangko) berhubungan dengan surat tapi bukan wadah. Pilihan 2 (tahu) tidak relevan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>封筒 (ふうとう)</strong> = amplop<br />• <strong>手紙 (てがみ)</strong> = surat<br />• <strong>葉書 (はがき)</strong> = kartu pos<br />• <strong>切手 (きって)</strong> = perangko</blockquote>`,

  "ltw-865": `<p><strong>【Arti Kalimat】</strong><br />やまださんは からだの （ぐあい）が わるい そうです。<br /><em>(Kabarnya kondisi fisik Yamada-san kurang baik.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ぐあい</strong> : kondisi / keadaan (具合)</li>
  <li><strong>2．じゅんび</strong> : persiapan (準備)</li>
  <li><strong>3．気分 (きぶん)</strong> : perasaan / suasana hati</li>
  <li><strong>4．気もち (きもち)</strong> : perasaan hati</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>からだの ぐあい (体の具合)</strong> adalah ungkapan tetap yang berarti "kondisi fisik/kesehatan". Frasa ini sangat umum digunakan.</li>
  <li>Pilihan 3 (きぶん) dan 4 (きもち) lebih merujuk pada kondisi mental/emosional, bukan fisik secara umum. Pilihan 2 (じゅんび) berarti persiapan, tidak relevan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>体の具合 (からだのぐあい)</strong> = kondisi kesehatan / kondisi fisik<br />• <strong>具合が悪い (ぐあいがわるい)</strong> = kondisi kurang baik / tidak sehat<br />• <strong>気分が悪い (きぶんがわるい)</strong> = merasa mual / tidak enak badan (lebih spesifik)</blockquote>`,

  "ltw-871": `<p><strong>【Arti Kalimat】</strong><br />きのう やまかわさんと （レストラン）で しょくじを しました。<br /><em>(Kemarin saya makan bersama Yamakawa-san di restoran.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．コート</strong> : jas / mantel / lapangan (court)</li>
  <li><strong>2．カップ</strong> : cangkir</li>
  <li><strong>3．レストラン</strong> : restoran</li>
  <li><strong>4．サンドイッチ</strong> : sandwich</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>しょくじをする (食事をする)</strong> = makan (makan malam/siang formal). Tempat yang tepat untuk kegiatan ini adalah <strong>レストラン</strong>. Partikel <strong>で</strong> menunjukkan tempat kegiatan.</li>
  <li>Pilihan 1 (コート), 2 (カップ), 4 (サンドイッチ) bukan tempat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>食事をする (しょくじをする)</strong> = makan (formal/lengkap)<br />• <strong>〜で</strong> = di ~ (menunjukkan tempat kegiatan)<br />• Bedakan: <strong>ごはんを食べる</strong> (makan nasi/makan sehari-hari) vs <strong>食事をする</strong> (makan — lebih formal)</blockquote>`,

  "ltw-872": `<p><strong>【Arti Kalimat】</strong><br />まどの （ガラス）を きれいに みがいて ください。<br /><em>(Tolong bersihkan/gosok kaca jendela sampai bersih.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ナイフ</strong> : pisau</li>
  <li><strong>2．フォーク</strong> : garpu</li>
  <li><strong>3．カップ</strong> : cangkir</li>
  <li><strong>4．ガラス</strong> : kaca (glass)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>まど (窓)</strong> = jendela. Bagian jendela yang bisa digosok/dibersihkan adalah <strong>ガラス</strong> = kaca. "まどのガラス" = kaca jendela.</li>
  <li>Pilihan 1, 2, 3 adalah peralatan makan, tidak terkait dengan jendela.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>ガラス</strong> = kaca (dari kata Belanda: glas)<br />• <strong>窓 (まど)</strong> = jendela<br />• <strong>磨く (みがく)</strong> = menggosok / membersihkan</blockquote>`,

  "ltw-873": `<p><strong>【Arti Kalimat】</strong><br />ひるごはんの あとで （コーヒー）を １ぱい 飲みます。<br /><em>(Setelah makan siang, saya minum satu cangkir kopi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．バター</strong> : mentega (butter)</li>
  <li><strong>2．コーヒー</strong> : kopi (coffee)</li>
  <li><strong>3．スプーン</strong> : sendok</li>
  <li><strong>4．タバコ</strong> : rokok</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. Kalimat menyebutkan <strong>〜を 飲む</strong> (minum) dan <strong>１ぱい</strong> (satu cangkir/gelas). Dari pilihan yang ada, hanya <strong>コーヒー</strong> yang bisa diminum dalam satuan "ぱい/はい".</li>
  <li>Pilihan 1 (バター = mentega) tidak diminum. Pilihan 3 (スプーン = sendok) bukan minuman. Pilihan 4 (タバコ = rokok) tidak dihitung per "ぱい".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Penghitung untuk minuman:<br />• <strong>〜杯 (はい/ぱい/ばい)</strong> = cangkir / mangkuk / gelas<br />• 1杯 (いっぱい), 2杯 (にはい), 3杯 (さんばい)</blockquote>`,

  "ltw-874": `<p><strong>【Arti Kalimat】</strong><br />しけんが ちかいので、しっかり （ノート）を とって います。<br /><em>(Karena ujian sudah dekat, saya rajin mencatat.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ノート</strong> : catatan / buku catatan (note)</li>
  <li><strong>2．テスト</strong> : tes / ujian</li>
  <li><strong>3．レコード</strong> : rekaman / piringan hitam</li>
  <li><strong>4．パン</strong> : roti</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>ノートをとる</strong> adalah ungkapan tetap yang berarti "mencatat / membuat catatan". Dalam konteks belajar untuk ujian, ini sangat tepat.</li>
  <li>Pilihan 2 (テストをとる = tidak lazim), 3 (レコードをとる = merekam), 4 (パンをとる = mengambil roti) tidak sesuai konteks belajar.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>ノートをとる</strong> = mencatat — ungkapan tetap!<br />• <strong>しっかり</strong> = dengan sungguh-sungguh / rajin<br />• <strong>試験が近い (しけんがちかい)</strong> = ujian sudah dekat</blockquote>`,

  "ltw-875": `<p><strong>【Arti Kalimat】</strong><br />（デパート）で ようふくを かって もらう つもりです。<br /><em>(Saya berencana meminta seseorang membelikan pakaian di department store.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．アパート</strong> : apartemen</li>
  <li><strong>2．デパート</strong> : department store / pusat perbelanjaan</li>
  <li><strong>3．シャツ</strong> : kemeja (shirt)</li>
  <li><strong>4．スカート</strong> : rok (skirt)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. Kalimat menyebutkan tempat untuk membeli <strong>ようふく (洋服)</strong> = pakaian. Tempat belanja pakaian yang tepat adalah <strong>デパート</strong> = department store.</li>
  <li>Pilihan 1 (アパート) adalah tempat tinggal. Pilihan 3 (シャツ) dan 4 (スカート) adalah jenis pakaian, bukan tempat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>デパート</strong> = department store (pusat perbelanjaan besar)<br />• <strong>アパート</strong> = apartemen — jangan tertukar!<br />• <strong>洋服 (ようふく)</strong> = pakaian (gaya Barat)</blockquote>`,

  "ltw-881": `<p><strong>【Arti Kalimat】</strong><br />わたしは ゆうべ おさけを のみすぎて、けさは （きもち）が わるいです。<br /><em>(Semalam saya minum terlalu banyak, pagi ini saya merasa mual/tidak enak.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．てんき</strong> : cuaca (天気)</li>
  <li><strong>2．きもち</strong> : perasaan / rasa (気持ち)</li>
  <li><strong>3．あたま</strong> : kepala (頭)</li>
  <li><strong>4．きせつ</strong> : musim (季節)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>きもちが わるい (気持ちが悪い)</strong> adalah ungkapan untuk menyatakan "merasa mual / tidak enak badan / tidak nyaman secara fisik". Ini sangat tepat setelah minum terlalu banyak.</li>
  <li>Pilihan 3 (あたまが わるい = kurang pintar, bukan sakit kepala — biasanya "あたまが いたい" untuk sakit kepala). Pilihan 1 dan 4 adalah fenomena alam.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>気持ちが悪い (きもちがわるい)</strong> = merasa mual / tidak nyaman<br />• <strong>頭が痛い (あたまがいたい)</strong> = sakit kepala<br />• <strong>飲みすぎる (のみすぎる)</strong> = minum terlalu banyak</blockquote>`,

  "ltw-882": `<p><strong>【Arti Kalimat】</strong><br />日本語の 本を 国の ことばに （ほんやく）したい。<br /><em>(Saya ingin menerjemahkan buku bahasa Jepang ke bahasa negara saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ゆしゅつ</strong> : ekspor (輸出)</li>
  <li><strong>2．つうやく</strong> : interpretasi lisan / juru bahasa (通訳)</li>
  <li><strong>3．ほんやく</strong> : terjemahan/penerjemahan (翻訳)</li>
  <li><strong>4．ゆにゅう</strong> : impor (輸入)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>ほんやく (翻訳)</strong> = menerjemahkan (teks tertulis). Soal menyebutkan "buku" → penerjemahan teks tertulis → ほんやく.</li>
  <li>Pilihan 2 (つうやく = interpretasi lisan/oral, bukan tulisan). Pilihan 1 dan 4 (ekspor/impor) tidak relevan dengan terjemahan bahasa.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>翻訳 (ほんやく)</strong> = menerjemahkan (tulisan)<br />• <strong>通訳 (つうやく)</strong> = menginterpretasikan (lisan / oral)<br />• <strong>輸出 (ゆしゅつ)</strong> = ekspor, <strong>輸入 (ゆにゅう)</strong> = impor</blockquote>`,

  "ltw-883": `<p><strong>【Arti Kalimat】</strong><br />あついので （れいぼう）を つけましょう。<br /><em>(Karena panas, mari nyalakan AC.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ストーブ</strong> : pemanas ruangan (stove/heater)</li>
  <li><strong>2．だんぼう</strong> : pemanas / pemanasan (暖房)</li>
  <li><strong>3．れいぼう</strong> : pendingin ruangan / AC (冷房)</li>
  <li><strong>4．アイスクリーム</strong> : es krim</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. Kata kunci: <strong>あつい</strong> = panas. Saat panas, yang dinyalakan adalah <strong>れいぼう (冷房)</strong> = pendingin ruangan / AC (alat pendingin).</li>
  <li>Pilihan 1 (ストーブ) dan 2 (だんぼう) adalah alat/sistem pemanas — digunakan saat dingin, bukan panas. Pilihan 4 (アイスクリーム) tidak "dinyalakan".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>冷房 (れいぼう)</strong> = AC / pendingin ruangan (saat panas)<br />• <strong>暖房 (だんぼう)</strong> = pemanas ruangan (saat dingin)<br />• <strong>エアコン</strong> = AC (umum digunakan untuk keduanya)</blockquote>`,

  "ltw-884": `<p><strong>【Arti Kalimat】</strong><br />たなかさんの 車は 日本（せい）です。<br /><em>(Mobil Tanaka-san buatan Jepang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．だい</strong> : mesin / unit penghitung alat/kendaraan</li>
  <li><strong>2．がわ</strong> : sisi / pihak</li>
  <li><strong>3．せい</strong> : buatan ~ / produksi ~ (製)</li>
  <li><strong>4．せん</strong> : jalur / garis</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>〜せい (〜製)</strong> = buatan ~ / made in ~. Contoh: 日本製 (にほんせい) = buatan Jepang, アメリカ製 = buatan Amerika.</li>
  <li>Pilihan lainnya tidak membentuk kata yang bermakna dengan pola "日本〜".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>〜製 (せい)</strong> = buatan ~ / made in ~<br />• 日本製 = Made in Japan<br />• 国産 (こくさん) = produksi dalam negeri<br />• 外国製 (がいこくせい) = buatan luar negeri</blockquote>`,

  "ltw-885": `<p><strong>【Arti Kalimat】</strong><br />あすの よるは サッカーの（しあい）が あります。<br /><em>(Besok malam ada pertandingan sepak bola.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しあい</strong> : pertandingan / kompetisi (試合)</li>
  <li><strong>2．にっき</strong> : diari / catatan harian (日記)</li>
  <li><strong>3．おんがく</strong> : musik (音楽)</li>
  <li><strong>4．きょうみ</strong> : minat / ketertarikan (興味)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>しあい (試合)</strong> = pertandingan / match. Ini adalah kata yang paling tepat untuk olahraga seperti sepak bola. "サッカーのしあい" = pertandingan sepak bola.</li>
  <li>Pilihan 2 (にっき = diari), 3 (おんがく = musik), 4 (きょうみ = minat) tidak sesuai dengan konteks olahraga.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>試合 (しあい)</strong> = pertandingan / match<br />• <strong>練習 (れんしゅう)</strong> = latihan<br />• <strong>大会 (たいかい)</strong> = turnamen / kompetisi besar</blockquote>`,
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
