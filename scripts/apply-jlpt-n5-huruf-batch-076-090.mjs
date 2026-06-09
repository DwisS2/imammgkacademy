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
  "ltw-491": `<p><strong>【Arti Kalimat】</strong><br />らいしゅう くに へ かえります。<br /><em>(Minggu depan saya akan pulang ke negara [tanah air] saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．口</strong> : mulut / gerbang (Kanji: 口 - *kuchi*)</li>
  <li><strong>2．四</strong> : empat (Kanji: 四 - *yon/shi*)</li>
  <li><strong>3．国</strong> : negara (kanji yang tepat)</li>
  <li><strong>4．西</strong> : barat (Kanji: 西 - *nishi*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (国)</strong>. Kata benda <strong>くに (kuni - negara)</strong> ditulis dengan kanji <strong>国</strong>.</li>
  <li>Pilihan lainnya menggunakan bentuk komponen radikal bingkai luar kotak persegi (囗 - kunigamae) yang mirip namun berisi karakter bagian dalam yang berbeda.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>国 (negara)</strong> melambangkan sebuah wilayah kekuasaan (玉 - permata/raja) yang dikelilingi oleh batas negara berupa benteng/kotak pelindung (囗).</blockquote>`,

  "ltw-492": `<p><strong>【Arti Kalimat】</strong><br />おひるに パンを たべました。<br /><em>(Saya sudah makan roti pada siang hari.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．食べました</strong> : makan (kanji yang tepat)</li>
  <li><strong>2．倉べました</strong> : salah (Kanji 倉 berarti gudang - *kura*)</li>
  <li><strong>3．良べました</strong> : salah (Kanji 良 berarti baik - *yoi*)</li>
  <li><strong>4．飲べました</strong> : salah (Kanji 飲 berarti minum - *nomu*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (食べました)</strong>. Kata kerja <strong>たべる (taberu - makan)</strong> ditulis dengan kanji <strong>食</strong>.</li>
  <li>Kanji **食 (makan)** menggambarkan wadah makanan yang ditutup rapat di atas meja makan.</li>
  <li>Pilihan 2 **倉 (gudang)** dan pilihan 3 **良 (baik)** sering menjadi pengecoh karena memiliki struktur penulisan bagian atas yang hampir serupa.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan bentuk radikal wicara, makanan, dan minuman yang sekeluarga:<br />• Makan = <strong>食べる (たべる)</strong>.<br />• Minum = <strong>飲む (のむ)</strong>.</blockquote>`,

  "ltw-493": `<p><strong>【Arti Kalimat】</strong><br />デパートで シャツを かいました。<br /><em>(Saya membeli kemeja di departemen store.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．音いました</strong> : salah (Kanji 音 berarti suara - *oto*)</li>
  <li><strong>2．員いました</strong> : salah (Kanji 員 berarti anggota - *in*)</li>
  <li><strong>3．買いました</strong> : membeli (kanji yang tepat)</li>
  <li><strong>4．貝いました</strong> : salah (Kanji 貝 berarti kerang - *kai*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (買いました)</strong>. Kata kerja <strong>かう (kau - membeli)</strong> ditulis menggunakan kanji <strong>買</strong>.</li>
  <li>Kanji **買 (membeli)** memiliki komponen berupa **貝 (kerang/mata uang kuno)** di bagian bawah dan jaring/alat tukar di bagian atas, menandakan transaksi jual beli barang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dalam aksara kanji kuno, gambar **貝 (kerang)** melambangkan alat tukar berharga (uang kuno). Oleh karena itu, kanji yang bertema keuangan atau perdagangan hampir selalu memuat komponen <strong>貝</strong>.</blockquote>`,

  "ltw-494": `<p><strong>【Arti Kalimat】</strong><br />まっち を とって ください。<br /><em>(Tolong ambilkan korek api.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．マッチ</strong> : korek api (bacaan katakana yang tepat)</li>
  <li><strong>2．マッテ</strong> : salah (jebakan huruf kecil ッ menjadi ッ biasa dengan huruf テ 'te')</li>
  <li><strong>3．アッチ</strong> : arah sana (Katakana: アッチ - *acchi*)</li>
  <li><strong>4．アッテ</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (マッチ)</strong>. Kata serapan asing **"Match"** (korek api) ditulis dalam Katakana menjadi <strong>マッチ (macchi)</strong> dengan sokuon kecil **ッ**.</li>
  <li>Pengecoh menguji ketelitian membedakan huruf Katakana **マ (ma)** dengan **ア (a)**, serta huruf **チ (chi)** dengan **テ (te)**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan visual katakana yang mirip berikut:<br />• <strong>マ (ma)</strong> memiliki sudut melengkung tajam ke bawah.<br />• ア (a) memiliki garis horisontal pendek di atasnya.</blockquote>`,

  "ltw-495": `<p><strong>【Arti Kalimat】</strong><br />いっしょに コーヒーを のみませんか。<br /><em>(Maukah minum kopi bersama?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．食みませんか</strong> : salah (Kanji 食 berarti makan - *taberu*)</li>
  <li><strong>2．飲みませんか</strong> : minum (kanji yang tepat)</li>
  <li><strong>3．飯みませんか</strong> : salah</li>
  <li><strong>4．飼みませんか</strong> : salah (Kanji 飼 berarti memelihara hewan - *kau*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (飲みませんか)</strong>. Kata kerja bentuk ajakan negatif sopan **のむ (nomu - minum)** ditulis menggunakan kanji <strong>飲</strong>.</li>
  <li>Pengecoh **飼** dilafalkan secara kunyomi sebagai *kau* (memelihara), namun tidak sesuai dengan konteks meminum kopi.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ajakan sopan dalam bahasa Jepang selalu dibentuk menggunakan akhiran <strong>〜ませんか (-masen ka)</strong> yang berarti "maukah kita...".</blockquote>`,

  "ltw-501": `<p><strong>【Arti Kalimat】</strong><br />きた の そらが くらいです。<br /><em>(Langit di sebelah utara gelap.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．南</strong> : selatan (Kanji: 南 - *minami*)</li>
  <li><strong>2．東</strong> : timur (Kanji: 東 - *higashi*)</li>
  <li><strong>3．北</strong> : utara (kanji yang tepat)</li>
  <li><strong>4．西</strong> : barat (Kanji: 西 - *nishi*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (北)</strong>. Arah mata angin <strong>きた (kita - utara)</strong> ditulis dengan kanji <strong>北</strong>.</li>
  <li>Kanji ini menggambarkan bentuk visual dua orang yang duduk membelakangi satu sama lain untuk mencari kehangatan dari arah dingin (utara).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Arah mata angin dalam JLPT N5 adalah landasan dasar yang wajib dihafalkan baik cara baca maupun penulisan kanjinya. Ingatlah <strong>北 (kita - utara)</strong>.</blockquote>`,

  "ltw-502": `<p><strong>【Arti Kalimat】</strong><br />そうじの あとで でかけます。<br /><em>(Setelah bersih-bersih, saya pergi keluar.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．行かけます</strong> : salah</li>
  <li><strong>2．出かけます</strong> : pergi keluar (kanji yang tepat)</li>
  <li><strong>3．外かけます</strong> : salah</li>
  <li><strong>4．手かけます</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (出かけます)</strong>. Kata kerja <strong>でかける (dekakeru - pergi keluar rumah)</strong> ditulis menggunakan kanji <strong>出</strong>.</li>
  <li>Kanji **出 (keluar)** tersusun atas dua gambar gunung (山) bertumpuk yang melambangkan keluar dari daerah lembah/pegunungan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata kerja <strong>出かける (でかける - dekakeru)</strong> memiliki fokus makna meninggalkan rumah untuk tujuan beraktivitas di luar, berbeda dengan 出る (でる - deru) yang berarti keluar secara umum.</blockquote>`,

  "ltw-503": `<p><strong>【Arti Kalimat】</strong><br />あしたの ごご １じに あいましょう。<br /><em>(Besok sore jam 1 mari kita bertemu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．牛後</strong> : salah (jebakan kanji 牛 'sapi/ushi' yang mirip dengan 午 'tengah hari')</li>
  <li><strong>2．牛行</strong> : salah</li>
  <li><strong>3．午後</strong> : sore / P.M. (kanji yang tepat)</li>
  <li><strong>4．牛役</strong> : salah</li>
</ul>
<p><strong>•【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (午後)</strong>. Kata keterangan waktu **ごご (gogo - sore/P.M.)** ditulis dengan kanji **午後**.</li>
  <li>Kanji **午 (tengah hari)** tidak memiliki garis vertikal yang menembus ke atas, sedangkan kanji **牛 (sapi)** memiliki garis vertikal lurus menembus bagian atas horizontalnya.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan kedua kanji yang sangat mirip ini:<br />• <strong>午 (go - tengah hari)</strong> = garis atas polos / tidak menembus.<br />• 牛 (ushi - sapi) = garis vertikal menembus ke atas (menyerupai tanduk sapi).</blockquote>`,

  "ltw-504": `<p><strong>【Arti Kalimat】</strong><br />すみません えあこん を つけて ください。<br /><em>(Permisi, tolong nyalakan AC [pendingin ruangan].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．エアコソ</strong> : salah (jebakan Katakana ン 'n' menjadi ソ 'so')</li>
  <li><strong>2．ヱアコン</strong> : salah</li>
  <li><strong>3．エアコン</strong> : AC / Air Conditioner (bacaan katakana yang tepat)</li>
  <li><strong>4．ヰアコン</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (エアコン)</strong>. Kata serapan **"Air conditioner"** disingkat secara populer menjadi **エアコン (airakon)** dalam katakana.</li>
  <li>Pengecoh menguji kemampuan membedakan ejaan Katakana akhir antara **ン (n)** dan **ソ (so)**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Trik penulisan Katakana ン (n) vs ソ (so):<br />• <strong>ン (n)</strong>: goresan dimulai dari bawah mengarah ke atas (landai).<br />• ソ (so): goresan dimulai dari atas mengarah ke bawah (curam).</blockquote>`,

  "ltw-505": `<p><strong>【Arti Kalimat】</strong><br />にほんごを はんとし べんきょうしました。<br /><em>(Saya sudah belajar bahasa Jepang selama setengah tahun.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．半年</strong> : setengah tahun (kanji yang tepat)</li>
  <li><strong>2．半午</strong> : salah</li>
  <li><strong>3．羊年</strong> : salah (jebakan kanji 羊 'domba' yang mirip dengan 半 'setengah')</li>
  <li><strong>4．羊午</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (半年)</strong>. Kata keterangan durasi **はんとし (hantoshi - setengah tahun)** ditulis dengan kanji **半年**.
    <ul>
      <li><strong>半 (setengah)</strong> = はん (han).</li>
      <li><strong>年 (tahun)</strong> = とし (toshi - kunyomi).</li>
    </ul>
  </li>
  <li>Perpaduan kanji ini dibaca secara kunyomi-onyomi gabungan yaitu **はんとし (hantoshi)**, merujuk pada durasi waktu enam bulan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Durasi setengah tahun selain disebut <strong>半年 (はんとし - hantoshi)</strong> dapat juga dinyatakan secara matematis yaitu 六ヶ月 (ろっかげつ - rokkagetsu) yang berarti 6 bulan.</blockquote>`,

  "ltw-511": `<p><strong>【Arti Kalimat】</strong><br />にほんの かいしゃ に はいりたいです。<br /><em>(Saya ingin masuk [bekerja] ke perusahaan Jepang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．会社</strong> : perusahaan (kanji yang tepat)</li>
  <li><strong>2．全社</strong> : seluruh perusahaan (Kanji: 全社 - *zensha*)</li>
  <li><strong>3．会杜</strong> : salah (jebakan penulisan radikal tanah 土 menjadi kayu 木)</li>
  <li><strong>4．全杜</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (会社)</strong>. Kosakata **かいしゃ (kaisha - perusahaan)** ditulis dengan kanji **会社**.</li>
  <li>Pilihan 3 **会杜** salah karena bagian kanan kanji **社** ditulis menggunakan kanji **杜 (hutan kecil)** yang menggunakan radikal kayu (木) di bagian kirinya, sedangkan kanji **社** yang tepat menggunakan radikal altar (礻) dan tanah (土).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perhatikan komponen detail kanji <strong>社 (sha)</strong>:<br />• Sisi kiri menggunakan radikal altar/tunjukkan (礻).<br />• Sisi kanan menggunakan elemen tanah (土 - tsuchi).</blockquote>`,

  "ltw-512": `<p><strong>【Arti Kalimat】</strong><br />らいしゅうの かようび は がっこうが やすみです。<br /><em>(Hari Selasa minggu depan sekolah libur.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．木よう日</strong> : hari Kamis (Kanji: 木曜日 - *mokuyoubi*)</li>
  <li><strong>2．火よう日</strong> : hari Selasa (kanji yang tepat)</li>
  <li><strong>3．木よう口</strong> : salah</li>
  <li><strong>4．火よう口</strong> : salah (jebakan kanji 日 'hari' menjadi 口 'mulut')</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (火よう日)</strong>. Penyebutan hari Selasa **かようび (kayoubi)** ditulis dengan kanji **火よう日**.</li>
  <li>Pengecoh **火よう口** salah karena mengganti akhiran kanji **日 (hari)** menjadi **口 (mulut)**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hari Selasa dihubungkan dengan elemen api (火 - hi) sehingga ditulis <strong>火曜日 (かようび - kayoubi)</strong>. Tetap cermat membaca karakter penutupnya.</blockquote>`,

  "ltw-513": `<p><strong>【Arti Kalimat】</strong><br />みなさん、かおを あげて ください。<br /><em>(Semuanya, tolong angkat wajah [kepala] kalian.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．土げて</strong> : salah (Kanji 土 berarti tanah - *tsuchi*)</li>
  <li><strong>2．上げて</strong> : angkat / naikkan (kanji yang tepat)</li>
  <li><strong>3．下げて</strong> : turunkan (Kanji: 下げる - *sageru*)</li>
  <li><strong>4．七げて</strong> : salah (Kanji 七 berarti tujuh - *nana*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (上げて)</strong>. Kata kerja **あげる (ageru - menaikkan/mengangkat)** ditulis dengan kanji **上**. Bentuk sopan perintahnya menjadi **上げてくだい (agete kudasai)**.</li>
  <li>Pilihan 3 **下げて (さげて - sagete)** adalah antonim dari mengangkat yaitu "menurunkan".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai pasangan kata kerja arah vertikal berikut:<br />• <strong>上げる (あげる - ageru)</strong> = mengangkat / menaikkan.<br />• 下げる (さげる - sageru) = menurunkan.</blockquote>`,

  "ltw-514": `<p><strong>【Arti Kalimat】</strong><br />この どあ は あけないで ください。<br /><em>(Tolong jangan buka pintu ini.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ドワ</strong> : salah</li>
  <li><strong>2．ドマ</strong> : salah</li>
  <li><strong>3．ドア</strong> : pintu (bacaan katakana yang tepat)</li>
  <li><strong>4．ドァ</strong> : salah (jebakan penulisan huruf kecil 'a')</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (ドア)</strong>. Kata benda **どあ (doa - pintu)** yang diserap dari bahasa Inggris **"Door"** ditulis dalam Katakana standar menjadi **ドア**.</li>
  <li>Pilihan 4 **ドァ** dengan huruf kecil 'a' salah karena ejaan standar bahasa Jepang menuliskan huruf **ア (a)** dalam ukuran penuh reguler.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bahasa Jepang menyerap kata "door" menjadi <strong>ドア (doa)</strong>. Ejaan ini ditulis menggunakan dua suku kata katakana reguler berukuran penuh.</blockquote>`,

  "ltw-515": `<p><strong>【Arti Kalimat】</strong><br />おんな の ひとが あるいて います。<br /><em>(Seorang wanita sedang berjalan kaki.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．父</strong> : ayah (Kanji: 父 - *chichi*)</li>
  <li><strong>2．男</strong> : pria (Kanji: 男 - *otoko*)</li>
  <li><strong>3．不</strong> : tidak (Kanji: 不 - *fu*)</li>
  <li><strong>4．女</strong> : wanita / perempuan (kanji yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (女)</strong>. Kata **おんな (onna - wanita)** ditulis dengan kanji dasar <strong>女</strong>.</li>
  <li>Kanji **女** melambangkan sosok perempuan yang digambar secara elegan dari samping dengan posisi berlutut sopan.</li>
  <li>Pilihan 2 **男 (otoko - pria)** merupakan lawan jenisnya.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pasangan jenis kelamin dasar tingkat N5:<br />• <strong>女 (おんな - onna)</strong> = wanita / perempuan.<br />• 男 (おとこ - otoko) = pria / laki-laki.</blockquote>`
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
