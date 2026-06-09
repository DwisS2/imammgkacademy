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
  "ltw-521": `<p><strong>【Arti Kalimat】</strong><br />わたしは よく らじお で おんがくを ききます。<br /><em>(Saya sering mendengarkan musik di radio.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．フヅオ</strong> : salah</li>
  <li><strong>2．フジオ</strong> : salah</li>
  <li><strong>3．ラヅオ</strong> : salah (jebakan huruf hiragana じ/ジ menjadi づ/ヅ)</li>
  <li><strong>4．ラジオ</strong> : radio (bacaan katakana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (ラジオ)</strong>. Kata serapan asing **"Radio"** ditulis dalam Katakana menjadi <strong>ラジオ (rajio)</strong>.</li>
  <li>Pengecoh menguji perbedaan dakuten antara **ジ (ji)** dan **ヅ (zu)** serta konsonan awal **ラ (ra)** dan **フ (fu)**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ejaan Katakana **ラジオ (rajio)** ditulis menggunakan huruf **ジ (ji - dari suku kata シ)**, bukan **ヅ (zu - dari suku kata ツ)**.</blockquote>`,

  "ltw-522": `<p><strong>【Arti Kalimat】</strong><br />しゃわー を あびました。<br /><em>(Saya sudah mandi pancuran [shower].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ショワー</strong> : salah (jebakan kombinasi 'sho' bukannya 'sha')</li>
  <li><strong>2．シャワー</strong> : shower (bacaan katakana yang tepat)</li>
  <li><strong>3．ショウー</strong> : salah</li>
  <li><strong>4．シャウー</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (シャワー)</strong>. Kata serapan asing **"Shower"** ditulis dalam Katakana menjadi <strong>シャワー (shawaa)</strong> dengan chouonpu (ー).</li>
  <li>Huruf **ヤ (ya)** ditulis dalam bentuk kecil setelah **シ (shi)** untuk membentuk bunyi gabungan **シャ (sha)**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perhatikan bunyi gabungan (*yoon*) pada katakana. Suku kata **シャ (sha)** dibentuk dari huruf シ (shi) besar + ヤ (ya) kecil. Jangan tertukar dengan suku kata ショ (sho).</blockquote>`,

  "ltw-523": `<p><strong>【Arti Kalimat】</strong><br />ともだちと おなじ がっこうに いく ことに しました。<br /><em>(Saya memutuskan pergi ke sekolah yang sama dengan teman.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．同じ</strong> : sama (kanji yang tepat)</li>
  <li><strong>2．用じ</strong> : salah (Kanji 用 berarti urusan - *you*)</li>
  <li><strong>3．円じ</strong> : salah (Kanji 円 berarti yen - *en*)</li>
  <li><strong>4．固じ</strong> : salah (Kanji 固 berarti keras - *katai*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (同じ)</strong>. Kata sifat-no/adverbia **おなじ (onaji - sama)** ditulis dengan kanji **同じ** dengan okurigana **じ (ji)**.</li>
  <li>Pilihan lainnya menggunakan bentuk kanji pembungkus sisi luar (囗 atau 冂) yang sangat mirip namun memiliki arti yang tidak sesuai.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>同 (sama)</strong> memiliki komponen luar berupa 冂 (bingkai penutup) dan bagian dalam berupa 一 (satu) + 口 (mulut). Arti filosofisnya adalah "banyak mulut menyuarakan satu hal yang sama".</blockquote>`,

  "ltw-524": `<p><strong>【Arti Kalimat】</strong><br />あたらしい くつを かいました。<br /><em>(Saya sudah membeli sepatu baru.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．親しい</strong> : akrab / intim (Kanji: 親しい - *shitashii*)</li>
  <li><strong>2．新しい</strong> : baru (kanji yang tepat)</li>
  <li><strong>3．視しい</strong> : salah (Kanji 視 berarti melihat - *shi*)</li>
  <li><strong>4．祈しい</strong> : salah (Kanji 祈 berarti berdoa - *inoru*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (新しい)</strong>. Kata sifat-i <strong>あたらしい (atarashii - baru)</strong> ditulis menggunakan kanji <strong>新</strong> dengan okurigana <strong>しい (shii)</strong>.</li>
  <li>Pilihan 1 **親しい (したしい - shitashii)** memiliki bagian kiri kanji yang persis sama dengan **新**, namun bagian kanannya berbeda.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan sisi kanan kedua kanji yang sangat mirip ini:<br />• <strong>新 (atarashii - baru)</strong> = bagian kanan adalah 斤 (kapak/berat).<br />• 親 (shitashii/oya - akrab/orang tua) = bagian kanan adalah 見 (melihat).</blockquote>`,

  "ltw-525": `<p><strong>【Arti Kalimat】</strong><br />この こうえんは おおきい ですね。<br /><em>(Taman ini besar ya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．多い</strong> : banyak (Kanji: 多い - *ooi*)</li>
  <li><strong>2．大い</strong> : salah (okurigana 'i' tidak cocok dengan cara baca 'ookii')</li>
  <li><strong>3．多きい</strong> : salah</li>
  <li><strong>4．大きい</strong> : besar (kanji yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (大きい)</strong>. Kata sifat-i <strong>おおきい (ookii - besar)</strong> ditulis menggunakan kanji <strong>大</strong> dengan okurigana <strong>きい (kii)</strong> di luar kanji.</li>
  <li>Ejaan **多い (おおい - ooi)** berarti "banyak" dan tidak menggunakan suku kata "き (ki)" sebagai okurigana.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai perbedaan mendasar kedua kata sifat kuantitas dan dimensi ini:<br />• <strong>大きい (おおきい - ookii)</strong> = besar (dimensi fisik).<br />• 多い (おおい - ooi) = banyak (jumlah benda).</blockquote>`,

  "ltw-26109": `<p><strong>【Arti Kalimat】</strong><br />つくえの うえ に ほんが あります。<br /><em>(Di atas meja ada buku.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．土</strong> : tanah (Kanji: 土 - *tsuchi*)</li>
  <li><strong>2．干</strong> : menjemur (Kanji: 干す - *hosu*)</li>
  <li><strong>3．上</strong> : atas (kanji yang tepat)</li>
  <li><strong>4．下</strong> : bawah (Kanji: 下 - *shita*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (上)</strong>. Kosakata posisi arah <strong>うえ (ue - atas)</strong> ditulis dengan kanji piktograf arah <strong>上</strong>.</li>
  <li>Pilihan 4 **下 (した - shita - bawah)** merupakan lawan katanya.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>上 (atas)</strong> dan 下 (bawah) merupakan kanji piktografis penunjuk arah:<br />• <strong>上</strong> memiliki garis vertikal yang menunjuk ke atas garis horisontal landasan.<br />• 下 memiliki garis vertikal yang menunjuk ke bawah garis horisontal landasan.</blockquote>`,

  "ltw-26110": `<p><strong>【Arti Kalimat】</strong><br />たなかさんは まいあさ しんぶんを よみます。<br /><em>(Sdr. Tanaka membaca koran setiap pagi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．見みます</strong> : salah</li>
  <li><strong>2．話みます</strong> : salah</li>
  <li><strong>3．読みます</strong> : membaca (kanji yang tepat)</li>
  <li><strong>4．言みます</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (読みます)</strong>. Kata kerja <strong>よみます (yomimasu - membaca)</strong> ditulis dengan kanji <strong>読</strong>.</li>
  <li>Pilihan lainnya menggunakan kanji aktivitas wicara atau penglihatan yang sengaja diberi okurigana **みます** yang tidak sinkron secara tatabahasa Jepang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>読 (membeli/membaca)</strong> memiliki radikal wicara (言) di sisi kiri dan bagian kanan (売 - menjual). Ingatlah bahwa "membaca" adalah proses memilah kata-kata yang diucapkan/dijual.</blockquote>`,

  "ltw-26111": `<p><strong>【Arti Kalimat】</strong><br />やまださんは やさい だけ たべます。<br /><em>(Sdr. Yamada hanya makan sayuran.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．疏菜</strong> : salah</li>
  <li><strong>2．疎菜</strong> : salah</li>
  <li><strong>3．蘇菜</strong> : salah</li>
  <li><strong>4．野菜</strong> : sayuran (kanji yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (野菜)</strong>. Kata benda <strong>やさい (yasai - sayuran)</strong> ditulis dengan gabungan kanji:
    <ul>
      <li><strong>野 (ladang/liar)</strong> = や (ya).</li>
      <li><strong>菜 (sayur/tumbuhan)</strong> = さい (sai).</li>
    </ul>
  </li>
  <li>Pengecoh mencoba mengganti kanji **野** dengan kanji yang memiliki kemiripan bunyi onyomi *so/shu* atau kemiripan bentuk radikal kiri.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>野菜 (やさい - yasai)</strong> secara harfiah berarti "tumbuhan dari ladang liar". Ingatlah radikal rumput (艹) pada kanji 菜 yang melambangkan sayur-sayuran.</blockquote>`,

  "ltw-26112": `<p><strong>【Arti Kalimat】</strong><br />あの しろい たてものは としょかん です。<br /><em>(Gedung putih itu adalah perpustakaan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．図所館</strong> : salah</li>
  <li><strong>2．図書館</strong> : perpustakaan (kanji yang tepat)</li>
  <li><strong>3．読所館</strong> : salah</li>
  <li><strong>4．読書館</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (図書館)</strong>. Kata benda <strong>としょかん (toshokan - perpustakaan)</strong> ditulis dengan gabungan kanji:
    <ul>
      <li><strong>図 (gambar/peta)</strong> = と (to - onyomi khusus).</li>
      <li><strong>書 (buku/menulis)</strong> = しょ (sho).</li>
    </ul>
  </li>
  <li>Pilihan lainnya menggunakan pengecoh **読 (membaca)** atau **所 (tempat)** yang terdengar mirip secara fonetis namun salah ejaan penulisan kanji perpustakaan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat struktur kanji perpustakaan:<br />• <strong>図 (peta) + 書 (buku) + 館 (gedung/aula) = 図書館 (としょかん - toshokan)</strong>.</blockquote>`,

  "ltw-26113": `<p><strong>【Arti Kalimat】</strong><br />これは １０ねんまえに スイスで かった かめら です。<br /><em>(Ini adalah kamera yang saya beli di Swiss sepuluh tahun yang lalu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．カメラ</strong> : kamera (bacaan katakana yang tepat)</li>
  <li><strong>2．カノラ</strong> : salah</li>
  <li><strong>3．カノウ</strong> : salah</li>
  <li><strong>4．カメワ</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (カメラ)</strong>. Kata serapan asing **"Camera"** ditulis dalam Katakana menjadi <strong>カメラ (kamera)</strong>.</li>
  <li>Pengecoh dibuat dengan menukar katakana **メ (me)** dengan **ノ (no)** atau **ラ (ra)** dengan **ワ (wa)** yang sering membingungkan pembelajar pemula.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perhatikan perbedaan Katakana **メ (me)** dan **ナ (na) / ヌ (nu)**. Karakter **メ (me)** digambar dengan dua goresan menyilang menyerupai tanda kali miring.</blockquote>`,

  "ltw-27169": `<p><strong>【Arti Kalimat】</strong><br />ねこは はこの 中 に います。<br /><em>(Kucing ada di dalam kotak.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．そば</strong> : di dekat / di samping</li>
  <li><strong>2．なか</strong> : di dalam (bacaan hiragana yang tepat)</li>
  <li><strong>3．よこ</strong> : di sisi / sebelah</li>
  <li><strong>4．そと</strong> : di luar (Kanji: 外)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (なか)</strong>. Kanji <strong>中 (dalam)</strong> dibaca secara kunyomi arah sebagai <strong>なか (naka)</strong>.</li>
  <li>Bentuk piktograf kanji 中 menggambarkan sebuah kotak persegi yang ditusuk garis vertikal lurus tepat di bagian tengahnya.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>中 (naka)</strong> sangat multifungsi di ujian JLPT N5:<br />• Arah letak = 中 (なか - naka - di dalam).<br />• Durasi waktu/proses = 中 (ちゅう - chuu) (contoh: 勉強中 - *sedang belajar*).</blockquote>`,

  "ltw-27170": `<p><strong>【Arti Kalimat】</strong><br />きょうは 火よう日 です。<br /><em>(Hari ini adalah hari Selasa.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かようび</strong> : hari Selasa (bacaan hiragana yang tepat)</li>
  <li><strong>2．すいようび</strong> : hari Rabu (Kanji: 水曜日)</li>
  <li><strong>3．どようび</strong> : hari Sabtu (Kanji: 土曜日)</li>
  <li><strong>4．にちようび</strong> : hari Minggu (Kanji: 日曜日)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (かようび)</strong>. Kanji <strong>火 (api)</strong> pada **火よう日** dibaca secara onyomi sebagai <strong>か (ka)</strong>.</li>
  <li>Suku kata **曜日** dilafalkan **ようび (youbi)**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingatlah bahwa hari Selasa dilambangkan dengan api (火 - *hi*), yang dibaca secara onyomi **か (ka)** untuk membentuk kata <strong>火曜日 (かようび - kayoubi)</strong>.</blockquote>`,

  "ltw-27171": `<p><strong>【Arti Kalimat】</strong><br />この ビルは 高い です。<br /><em>(Gedung ini tinggi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ひくい</strong> : rendah / pendek (Kanji: 低い)</li>
  <li><strong>2．ながい</strong> : panjang (Kanji: 長い)</li>
  <li><strong>3．たかい</strong> : tinggi / mahal (bacaan hiragana yang tepat)</li>
  <li><strong>4．おおい</strong> : banyak (Kanji: 多い)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (たかい)</strong>. Kanji <strong>高い (tinggi/mahal)</strong> dibaca secara kunyomi sebagai <strong>たかい (takai)</strong>.</li>
  <li>Dalam konteks **ビル (biru - gedung)**, kata **高い** mengekspresikan ukuran tinggi vertikal struktur bangunan tersebut.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>高 (takai)</strong> melambangkan bangunan bertingkat tinggi yang memiliki gerbang bawah dan atap atas. Kata ini memiliki makna ganda:<br />• Tinggi (gedung, gunung, tinggi badan).<br />• Mahal (harga barang).</blockquote>`,

  "ltw-27172": `<p><strong>【Arti Kalimat】</strong><br />ひとが とても 多い です。<br /><em>(Orang sangat banyak.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．すくない</strong> : sedikit (Kanji: 少ない - *sukunai*)</li>
  <li><strong>2．おおい</strong> : banyak (bacaan hiragana yang tepat)</li>
  <li><strong>3．おそい</strong> : lambat (Kanji: 遅い - *osoi*)</li>
  <li><strong>4．はやい</strong> : cepat / pagi (Kanji: 早い/速い - *hayai*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (おおい)</strong>. Kanji <strong>多い (banyak)</strong> dibaca secara kunyomi sebagai <strong>おおい (ooi)</strong>.</li>
  <li>Pilihan 1 **少ない (すくない - sukunai)** adalah antonim dari kata **多い**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai sepasang antonim kuantitas jumlah benda/orang berikut:<br />• <strong>多い (おおい - ooi)</strong> = banyak.<br />• 少ない (すくない - sukunai) = sedikit.</blockquote>`,

  "ltw-27173": `<p><strong>【Arti Kalimat】</strong><br />いぬは いえの 外 に います。<br /><em>(Anjing berada di luar rumah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．そと</strong> : luar (bacaan hiragana yang tepat)</li>
  <li><strong>2．なか</strong> : dalam (Kanji: 中 - *naka*)</li>
  <li><strong>3．うえ</strong> : atas (Kanji: 上 - *ue*)</li>
  <li><strong>4．した</strong> : bawah (Kanji: 下 - *shita*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (そと)</strong>. Kanji <strong>外 (luar)</strong> dibaca secara kunyomi arah sebagai <strong>そと (soto)</strong>.</li>
  <li>Pilihan lainnya merupakan kosakata arah ruang dasar tingkat N5 yang mendeskripsikan posisi.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Sepasang antonim arah ruang dasar:<br />• <strong>外 (そと - soto)</strong> = luar.<br />• 中 (なか - naka) = dalam.</blockquote>`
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
