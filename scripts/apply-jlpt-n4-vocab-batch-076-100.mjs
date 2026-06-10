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
  "ltw-934": `<p><strong>【Arti Kalimat】</strong><br />大きい おとで ベルが （なって） います。<br /><em>(Bel berbunyi dengan suara keras.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．なって</strong> : berbunyi / berdering (鳴って)</li>
  <li><strong>2．ないて</strong> : menangis (泣いて)</li>
  <li><strong>3．あいて</strong> : terbuka (開いて)</li>
  <li><strong>4．だいて</strong> : memeluk (抱いて)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>なる (鳴る)</strong> = berbunyi / berdering — digunakan untuk suara bel, alarm, telepon, dll. "ベルがなる" = bel berbunyi.</li>
  <li>Pilihan 2 (泣く = menangis) terdengar mirip tapi berbeda kanji dan arti.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>鳴る (なる)</strong> = berbunyi (untuk bel, alarm, handphone)<br />• <strong>泣く (なく)</strong> = menangis<br />• Jangan tertukar: なる (berbunyi) vs なく (menangis)!</blockquote>`,

  "ltw-935": `<p><strong>【Arti Kalimat】</strong><br />この コップは われにくいので、子どもも （あんぜんに） つかえますよ。<br /><em>(Gelas ini sulit pecah, jadi anak-anak pun bisa menggunakannya dengan aman.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きけんに</strong> : dengan berbahaya</li>
  <li><strong>2．ふくざつに</strong> : dengan kompleks / rumit</li>
  <li><strong>3．あんぜんに</strong> : dengan aman</li>
  <li><strong>4．ふべんに</strong> : dengan tidak nyaman</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. Gelas yang "tidak mudah pecah" (われにくい) berarti aman digunakan. Kata <strong>あんぜんに (安全に)</strong> = dengan aman, adalah kelanjutan logis dari pernyataan tersebut.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>〜にくい</strong> = sulit / susah untuk ~ (割れにくい = susah pecah)<br />• <strong>安全に (あんぜんに)</strong> = dengan aman (な形容詞 + に = menjadi keterangan cara)<br />• <strong>〜でも</strong> = bahkan ~ / pun ~</blockquote>`,

  "ltw-941": `<p><strong>【Arti Kalimat】</strong><br />しあいに まけて、とても （ざんねん）です。<br /><em>(Saya kalah dalam pertandingan, sangat disayangkan/kecewa.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ねっしん</strong> : antusias / bersemangat (熱心)</li>
  <li><strong>2．ざんねん</strong> : disayangkan / kecewa (残念)</li>
  <li><strong>3．うれしい</strong> : senang / gembira</li>
  <li><strong>4．げんき</strong> : sehat / bersemangat (元気)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. Saat kalah (まける) dalam pertandingan, perasaan yang paling tepat adalah <strong>ざんねん (残念)</strong> = kecewa / disayangkan. Ini adalah ekspresi yang sangat umum digunakan setelah kekalahan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>残念 (ざんねん)</strong> = kecewa / sayang sekali / disayangkan<br />• <strong>残念ながら (ざんねんながら)</strong> = sayangnya / dengan menyesal<br />• Frasa umum: "それはざんねんですね" = "Sayang sekali ya"</blockquote>`,

  "ltw-942": `<p><strong>【Arti Kalimat】</strong><br />かいだんから （おちて）、けがを して しまいました。<br /><em>(Jatuh dari tangga sehingga terluka.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あがって</strong> : naik (上がって)</li>
  <li><strong>2．おちて</strong> : jatuh (落ちて)</li>
  <li><strong>3．おりて</strong> : turun (降りて)</li>
  <li><strong>4．さがって</strong> : turun / berkurang (下がって)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>おちる (落ちる)</strong> = jatuh (secara tidak sengaja). "かいだんから おちる" = jatuh dari tangga. Ini yang menyebabkan cedera (けが).</li>
  <li>Pilihan 3 (おりる = turun secara sengaja/terkontrol) berbeda nuansanya. おちる = jatuh tidak sengaja, おりる = turun dengan sengaja.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>落ちる (おちる)</strong> = jatuh (tidak sengaja)<br />• <strong>降りる (おりる)</strong> = turun (sengaja, dari kendaraan/tangga)<br />• <strong>怪我をする (けがをする)</strong> = terluka / cedera</blockquote>`,

  "ltw-943": `<p><strong>【Arti Kalimat】</strong><br />こんかいは （とくべつに）、やすく 買えます。<br /><em>(Kali ini, secara khusus/spesial, bisa dibeli murah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．むりに</strong> : dengan memaksakan</li>
  <li><strong>2．かんたんに</strong> : dengan mudah</li>
  <li><strong>3．ねっしんに</strong> : dengan antusias</li>
  <li><strong>4．とくべつに</strong> : secara khusus / spesial (特別に)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>とくべつに (特別に)</strong> = secara khusus / spesial. Konteks "kali ini bisa dibeli murah" menunjukkan ada promosi/harga khusus, sehingga "secara khusus/spesial" paling tepat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>特別 (とくべつ)</strong> = khusus / spesial / istimewa<br />• <strong>特別に (とくべつに)</strong> = secara khusus<br />• <strong>今回 (こんかい)</strong> = kali ini</blockquote>`,

  "ltw-944": `<p><strong>【Arti Kalimat】</strong><br />学校の （きそく）は ぜったいに まもらなければ なりません。<br /><em>(Peraturan sekolah harus ditaati tanpa pengecualian.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きそく</strong> : peraturan / aturan (規則)</li>
  <li><strong>2．きょうみ</strong> : minat / ketertarikan (興味)</li>
  <li><strong>3．きもち</strong> : perasaan (気持ち)</li>
  <li><strong>4．きぶん</strong> : suasana hati / kondisi (気分)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>きそく (規則)</strong> = peraturan / aturan. "学校のきそく" = peraturan sekolah. Peraturan (規則) yang harus ditaati (まもる) — ini adalah kombinasi yang sangat umum.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>規則 (きそく)</strong> = peraturan / aturan<br />• <strong>規則を守る (きそくをまもる)</strong> = menaati peraturan<br />• <strong>絶対に (ぜったいに)</strong> = pasti / tanpa pengecualian</blockquote>`,

  "ltw-945": `<p><strong>【Arti Kalimat】</strong><br />買いものを したら （レシート）を もらって ください。<br /><em>(Setelah berbelanja, tolong minta struk/kuitansi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．レート</strong> : nilai tukar (rate)</li>
  <li><strong>2．アルバイト</strong> : kerja paruh waktu (part-time job)</li>
  <li><strong>3．レシート</strong> : struk / kuitansi (receipt)</li>
  <li><strong>4．コース</strong> : jalur / kursus (course)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>レシート</strong> = struk / kuitansi belanja. Setelah berbelanja (買いものをする), yang diterima adalah struk.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>レシート</strong> = struk / nota belanja (receipt)<br />• <strong>領収書 (りょうしゅうしょ)</strong> = kuitansi resmi<br />• <strong>〜たら</strong> = setelah ~ / jika sudah ~</blockquote>`,

  "ltw-951": `<p><strong>【Arti Kalimat】</strong><br />そぼの からだの （ぐあい）が よくないので、あした 会いに 行きます。<br /><em>(Kondisi fisik nenek tidak baik, jadi besok saya akan pergi menjenguknya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わりあい</strong> : proporsi / perbandingan / cukup (割合)</li>
  <li><strong>2．ぐあい</strong> : kondisi / keadaan (具合)</li>
  <li><strong>3．ばあい</strong> : kasus / situasi (場合)</li>
  <li><strong>4．あいだ</strong> : selama / sementara (間)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>からだの ぐあい (体の具合)</strong> adalah ungkapan tetap = kondisi kesehatan. "ぐあいがよくない" = kondisi fisik tidak baik = sedang sakit.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>体の具合 (からだのぐあい)</strong> = kondisi kesehatan — ungkapan tetap!<br />• <strong>具合が悪い (ぐあいがわるい)</strong> = kondisi tidak baik / sakit<br />• <strong>お見舞いに行く (おみまいにいく)</strong> = pergi menjenguk orang sakit</blockquote>`,

  "ltw-952": `<p><strong>【Arti Kalimat】</strong><br />ねつが あるので、かいしゃを 休む ことを ぶちょうに （れんらく） しました。<br /><em>(Karena demam, saya menghubungi kepala divisi bahwa saya tidak masuk kerja.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しんぱい</strong> : khawatir (心配)</li>
  <li><strong>2．へんじ</strong> : balasan / jawaban (返事)</li>
  <li><strong>3．れんらく</strong> : menghubungi / memberitahu (連絡)</li>
  <li><strong>4．しょうかい</strong> : memperkenalkan (紹介)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>れんらくする (連絡する)</strong> = menghubungi / memberitahu. Memberitahu atasan bahwa tidak masuk kerja = melakukan "れんらく".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>連絡する (れんらくする)</strong> = menghubungi / memberitahu<br />• <strong>部長 (ぶちょう)</strong> = kepala divisi / manajer<br />• <strong>熱がある (ねつがある)</strong> = demam</blockquote>`,

  "ltw-953": `<p><strong>【Arti Kalimat】</strong><br />たなかさんが 来たら、パーティーを （はじめ）ましょう。<br /><em>(Jika Tanaka-san sudah datang, mari mulai pesta.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．はじめ</strong> : memulai (始め)</li>
  <li><strong>2．しめ</strong> : menutup / mengakhiri</li>
  <li><strong>3．あつめ</strong> : mengumpulkan</li>
  <li><strong>4．きめ</strong> : memutuskan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>はじめる (始める)</strong> = memulai. "パーティーをはじめましょう" = mari kita mulai pesta. Konteks menunggu seseorang datang lalu memulai acara sangat alami.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>始める (はじめる)</strong> = memulai (transitif)<br />• <strong>始まる (はじまる)</strong> = dimulai (intransitif)<br />• <strong>〜たら</strong> = jika sudah ~ / setelah ~</blockquote>`,

  "ltw-954": `<p><strong>【Arti Kalimat】</strong><br />こちらの いすに （かけて） まって ください。<br /><em>(Tolong duduk di kursi ini dan tunggu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あがって</strong> : naik ke atas</li>
  <li><strong>2．いて</strong> : berada</li>
  <li><strong>3．かかって</strong> : membutuhkan waktu / tergantung</li>
  <li><strong>4．かけて</strong> : duduk (di kursi) (掛けて)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>いすに かける (椅子に掛ける)</strong> adalah ungkapan yang berarti "duduk di kursi". Ini adalah cara sopan untuk mempersilakan seseorang duduk.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>椅子に掛ける (いすにかける)</strong> = duduk di kursi — ungkapan tetap!<br />• <strong>お掛けください (おかけください)</strong> = silakan duduk (formal/sopan)<br />• Bedakan: <strong>かける</strong> (duduk) vs <strong>すわる</strong> (duduk, lebih umum)</blockquote>`,

  "ltw-955": `<p><strong>【Arti Kalimat】</strong><br />この カメラは おすだけで、（かんたんに） しゃしんが とれます。<br /><em>(Kamera ini cukup ditekan saja, bisa mengambil foto dengan mudah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かんたんに</strong> : dengan mudah (簡単に)</li>
  <li><strong>2．いそいだ</strong> : tergesa-gesa (tidak bisa digunakan sebagai keterangan cara di sini)</li>
  <li><strong>3．ふくざつに</strong> : dengan kompleks / rumit</li>
  <li><strong>4．きゅうに</strong> : tiba-tiba / mendadak</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. "Hanya dengan menekan" (おすだけで) menunjukkan kemudahan penggunaan. <strong>かんたんに (簡単に)</strong> = dengan mudah — melengkapi makna kamera yang mudah digunakan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>〜だけで</strong> = hanya dengan ~ / cukup dengan ~<br />• <strong>簡単に (かんたんに)</strong> = dengan mudah (な形容詞 + に)<br />• <strong>写真をとる (しゃしんをとる)</strong> = mengambil foto</blockquote>`,

  "ltw-961": `<p><strong>【Arti Kalimat】</strong><br />ここには 花を （うえないで） ください。<br /><em>(Tolong jangan menanam bunga di sini.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．うめないで</strong> : jangan mengubur (埋めないで)</li>
  <li><strong>2．うえないで</strong> : jangan menanam (植えないで)</li>
  <li><strong>3．いさせない</strong> : tidak membiarkan ada (struktur salah)</li>
  <li><strong>4．いれられないで</strong> : tidak bisa dimasukkan (struktur tidak alami)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>うえる (植える)</strong> = menanam (tumbuhan). "花をうえる" = menanam bunga. "うえないでください" = tolong jangan tanam.</li>
  <li>Pilihan 1 (うめる = mengubur) terdengar mirip tapi berbeda arti.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>植える (うえる)</strong> = menanam<br />• <strong>埋める (うめる)</strong> = mengubur / mengisi<br />• <strong>〜ないでください</strong> = tolong jangan ~</blockquote>`,

  "ltw-962": `<p><strong>【Arti Kalimat】</strong><br />まだ もんが （あいて） いるので、先生が いるかも しれません。<br /><em>(Gerbang masih terbuka, jadi mungkin guru masih ada.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しめて</strong> : menutup (閉めて)</li>
  <li><strong>2．あいて</strong> : terbuka (開いて)</li>
  <li><strong>3．たって</strong> : berdiri / berlalu</li>
  <li><strong>4．きいて</strong> : bertanya / mendengar</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>あく (開く)</strong> = terbuka. "もんが あいている" = gerbang (dalam kondisi) terbuka. Kondisi gerbang terbuka menjadi petunjuk bahwa guru mungkin masih ada.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>開く (あく)</strong> = terbuka (intransitif)<br />• <strong>開ける (あける)</strong> = membuka (transitif)<br />• <strong>〜ているので</strong> = karena sedang dalam kondisi ~</blockquote>`,

  "ltw-963": `<p><strong>【Arti Kalimat】</strong><br />ゆうこさんは しゅくだいを わすれて、先生に （しかられ）ました。<br /><em>(Yuko lupa PR dan dimarahi guru.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しかられ</strong> : dimarahi (叱られ — pasif dari 叱る)</li>
  <li><strong>2．たのまれ</strong> : dimintai tolong (頼まれ)</li>
  <li><strong>3．さそわれ</strong> : diajak (誘われ)</li>
  <li><strong>4．ほめられ</strong> : dipuji (褒められ)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Karena lupa PR (しゅくだいをわすれる), akibatnya adalah <strong>しかられる (叱られる)</strong> = dimarahi. Ini adalah bentuk pasif dari しかる (memarahi).</li>
  <li>Pilihan 4 (ほめられる = dipuji) adalah kebalikannya — tidak logis jika lupa PR.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>叱る (しかる)</strong> = memarahi<br />• <strong>叱られる (しかられる)</strong> = dimarahi (bentuk pasif)<br />• <strong>褒める (ほめる)</strong> = memuji<br />• <strong>褒められる (ほめられる)</strong> = dipuji (bentuk pasif)</blockquote>`,

  "ltw-964": `<p><strong>【Arti Kalimat】</strong><br />けいこさんの おねえさんは （こえ）が きれいですね。<br /><em>(Kakak perempuan Keiko memiliki suara yang indah ya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おと</strong> : suara / bunyi (音) — suara benda</li>
  <li><strong>2．じかん</strong> : waktu (時間)</li>
  <li><strong>3．こえ</strong> : suara (manusia) (声)</li>
  <li><strong>4．おんがく</strong> : musik (音楽)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>こえ (声)</strong> = suara manusia. "こえがきれい" = suara indah — digunakan untuk menggambarkan kualitas suara seseorang dalam bernyanyi atau berbicara.</li>
  <li>Pilihan 1 (おと = suara/bunyi untuk benda, bukan manusia) tidak tepat dalam konteks ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>声 (こえ)</strong> = suara manusia<br />• <strong>音 (おと)</strong> = suara / bunyi (untuk benda/lingkungan)<br />• Contoh: こえがきれい (suara indah) vs おとがおおきい (suara keras/berisik)</blockquote>`,

  "ltw-965": `<p><strong>【Arti Kalimat】</strong><br />コーヒーは （にがくて） 飲めません。いつも さとうを たくさん いれます。<br /><em>(Kopi pahit sehingga saya tidak bisa meminumnya. Saya selalu memasukkan banyak gula.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．くろくて</strong> : karena hitam</li>
  <li><strong>2．にがくて</strong> : karena pahit (苦くて)</li>
  <li><strong>3．ふかくて</strong> : karena dalam</li>
  <li><strong>4．からくて</strong> : karena pedas</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. Kalimat menjelaskan bahwa gula ditambahkan untuk memperbaiki rasa. Alasannya adalah kopi <strong>にがい (苦い)</strong> = pahit. Gula ditambahkan untuk mengurangi rasa pahit.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kosakata rasa:<br />• <strong>苦い (にがい)</strong> = pahit<br />• <strong>甘い (あまい)</strong> = manis<br />• <strong>辛い (からい)</strong> = pedas / asin<br />• <strong>酸っぱい (すっぱい)</strong> = asam<br />• <strong>しょっぱい</strong> = asin (untuk makanan)</blockquote>`,

  "ltw-971": `<p><strong>【Arti Kalimat】</strong><br />あたらしい ことばの （はつおん）を れんしゅうしましょう。<br /><em>(Mari berlatih pengucapan kata baru.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．よてい</strong> : rencana / jadwal (予定)</li>
  <li><strong>2．はつおん</strong> : pengucapan (発音)</li>
  <li><strong>3．うんてん</strong> : mengemudi (運転)</li>
  <li><strong>4．さんせい</strong> : setuju (賛成)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>はつおん (発音)</strong> = pengucapan. "ことばのはつおん" = pengucapan kata. Melatih pengucapan adalah hal yang wajar dalam belajar bahasa.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>発音 (はつおん)</strong> = pengucapan<br />• <strong>発音する (はつおんする)</strong> = mengucapkan<br />• <strong>練習する (れんしゅうする)</strong> = berlatih</blockquote>`,

  "ltw-972": `<p><strong>【Arti Kalimat】</strong><br />わたしは はたけで やさいを （そだてて） います。<br /><em>(Saya sedang membudidayakan sayuran di kebun.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．よんで</strong> : memanggil / membaca</li>
  <li><strong>2．うりて</strong> : menjual (bentuk tidak tepat)</li>
  <li><strong>3．かいて</strong> : menulis / menggambar</li>
  <li><strong>4．そだてて</strong> : membudidayakan / membesarkan (育てて)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>そだてる (育てる)</strong> = membudidayakan / membesarkan / merawat agar tumbuh. "やさいをそだてる" = membudidayakan sayuran di kebun.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>育てる (そだてる)</strong> = membudidayakan / membesarkan<br />• <strong>育つ (そだつ)</strong> = tumbuh (intransitif)<br />• <strong>畑 (はたけ)</strong> = kebun sayur</blockquote>`,

  "ltw-973": `<p><strong>【Arti Kalimat】</strong><br />わたしの まちは こうぎょうが （さかん） です。<br /><em>(Kota saya industri/perindustriannya berkembang pesat.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．すばらしい</strong> : luar biasa / menakjubkan</li>
  <li><strong>2．しんせつ</strong> : baik hati (親切)</li>
  <li><strong>3．さかん</strong> : aktif / berkembang pesat / maju (盛ん)</li>
  <li><strong>4．ねっしん</strong> : antusias / bersemangat (熱心)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>さかん (盛ん)</strong> = aktif / berkembang / maju. "こうぎょうがさかん" = perindustrian berkembang pesat. Ini adalah frasa yang sangat umum untuk mendeskripsikan kondisi ekonomi/industri suatu daerah.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>盛ん (さかん)</strong> = aktif / berkembang / maju<br />• <strong>工業 (こうぎょう)</strong> = industri / perindustrian<br />• Frasa umum: 〜がさかんな 地域 = daerah yang industri ~-nya berkembang</blockquote>`,

  "ltw-974": `<p><strong>【Arti Kalimat】</strong><br />なつやすみが （とうとう） あしたで おわります。<br /><em>(Akhirnya liburan musim panas berakhir besok.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．だんだん</strong> : perlahan-lahan / semakin (段々)</li>
  <li><strong>2．いろいろ</strong> : bermacam-macam (色々)</li>
  <li><strong>3．とうとう</strong> : akhirnya / pada akhirnya (とうとう)</li>
  <li><strong>4．どんどん</strong> : semakin cepat / terus-menerus</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>とうとう</strong> = akhirnya / pada akhirnya (setelah menunggu lama). Konteks liburan musim panas yang akan berakhir besok mengandung nuansa "akhirnya tiba saatnya" — cocok dengan とうとう.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>とうとう</strong> = akhirnya (setelah proses panjang, bisa positif/negatif)<br />• <strong>ついに</strong> = akhirnya (hampir sama, sering untuk hal yang ditunggu-tunggu)<br />• <strong>だんだん</strong> = perlahan-lahan / semakin (perubahan bertahap)</blockquote>`,

  "ltw-975": `<p><strong>【Arti Kalimat】</strong><br />たなかさんは かじで いえが （やけて） しまった そうです。<br /><em>(Kabarnya rumah Tanaka-san terbakar habis karena kebakaran.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．われて</strong> : pecah</li>
  <li><strong>2．ゆれて</strong> : bergoyang / berguncang</li>
  <li><strong>3．やけて</strong> : terbakar (焼けて)</li>
  <li><strong>4．もれて</strong> : bocor / merembes</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>かじ (火事)</strong> = kebakaran. Akibat kebakaran adalah <strong>やける (焼ける)</strong> = terbakar. "いえがやけてしまった" = rumah terbakar habis.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>火事 (かじ)</strong> = kebakaran<br />• <strong>焼ける (やける)</strong> = terbakar (intransitif)<br />• <strong>〜てしまった</strong> = sudah terlanjur ~ (nuansa menyesal)</blockquote>`,

  "ltw-981": `<p><strong>【Arti Kalimat】</strong><br />いけの さかなを かってに （つかまえないで） ください。<br /><em>(Tolong jangan sembarangan menangkap ikan di kolam.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．とまらないで</strong> : jangan berhenti</li>
  <li><strong>2．とめないで</strong> : jangan menghentikan</li>
  <li><strong>3．つかまえないで</strong> : jangan menangkap (捕まえないで)</li>
  <li><strong>4．つたえないで</strong> : jangan menyampaikan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>つかまえる (捕まえる)</strong> = menangkap (hewan). "さかなをつかまえる" = menangkap ikan. "つかまえないでください" = tolong jangan tangkap.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>捕まえる (つかまえる)</strong> = menangkap (hewan/orang)<br />• <strong>勝手に (かってに)</strong> = sembarangan / sesuka hati / tanpa izin<br />• <strong>池 (いけ)</strong> = kolam</blockquote>`,

  "ltw-982": `<p><strong>【Arti Kalimat】</strong><br />６時に レストランを （よやく）しました。<br /><em>(Saya membuat reservasi restoran untuk pukul 6.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．よやく</strong> : reservasi / pemesanan (予約)</li>
  <li><strong>2．ごちそう</strong> : jamuan makan (御馳走)</li>
  <li><strong>3．やくそく</strong> : janji (約束)</li>
  <li><strong>4．けいけん</strong> : pengalaman (経験)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>よやく (予約)</strong> = reservasi / pemesanan tempat. "レストランをよやくする" = membuat reservasi di restoran.</li>
  <li>Pilihan 3 (やくそく = janji antar orang) berbeda dengan よやく (reservasi ke tempat/layanan).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>予約する (よやくする)</strong> = membuat reservasi (hotel, restoran, dokter)<br />• <strong>約束する (やくそくする)</strong> = membuat janji (dengan seseorang)<br />• Jangan tertukar: よやく vs やくそく!</blockquote>`,

  "ltw-983": `<p><strong>【Arti Kalimat】</strong><br />父が くれた パソコンを （だいじに） に つかって います。<br /><em>(Saya menggunakan komputer yang diberikan ayah dengan hati-hati/menjaganya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ふくざつに</strong> : dengan kompleks</li>
  <li><strong>2．かんたんに</strong> : dengan mudah</li>
  <li><strong>3．だいじに</strong> : dengan hati-hati / menjaga baik-baik (大事に)</li>
  <li><strong>4．きけんに</strong> : dengan berbahaya</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>だいじに (大事に)</strong> = dengan hati-hati / menjaga dengan baik. Menggunakan barang pemberian ayah "dengan menjaganya baik-baik" adalah respons yang paling logis dan emosional.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>大事にする (だいじにする)</strong> = menjaga dengan baik / menghargai<br />• <strong>大事に使う (だいじにつかう)</strong> = menggunakan dengan menjaganya<br />• <strong>〜がくれた</strong> = ~ yang diberikan oleh (orang lain ke saya)</blockquote>`,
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
