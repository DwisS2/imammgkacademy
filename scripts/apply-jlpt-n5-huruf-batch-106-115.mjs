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
  "ltw-27179": `<p><strong>【Arti Kalimat】</strong><br />あの 人 は せんせいです。<br /><em>(Orang itu adalah guru.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ひと</strong> : orang (bacaan hiragana yang tepat)</li>
  <li><strong>2．もの</strong> : barang / benda / orang (Kanji: 物 / 者 - *mono*)</li>
  <li><strong>3．かた</strong> : orang [bentuk hormat] (Kanji: 方 - *kata*)</li>
  <li><strong>4．だれ</strong> : siapa (Kanji: 誰 - *dare*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (ひと)</strong>. Kanji tunggal <strong>人 (orang)</strong> dibaca secara kunyomi sebagai <strong>ひと (hito)</strong>.</li>
  <li>Pilihan 3 **かた (kata)** juga berarti orang (bentuk honorifik/sopan), namun kanjinya ditulis **方**, bukan **人**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai perbedaan sebutan "orang" berdasarkan tingkat kesopanan:<br />• Biasa: <strong>人 (ひと - hito)</strong>.<br />• Sopan: 方 (かた - kata).</blockquote>`,

  "ltw-27180": `<p><strong>【Arti Kalimat】</strong><br />ほんは つくえの 上 に あります。<br /><em>(Buku ada di atas meja.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．なか</strong> : dalam (Kanji: 中)</li>
  <li><strong>2．うえ</strong> : atas (bacaan hiragana yang tepat)</li>
  <li><strong>3．そと</strong> : luar (Kanji: 外)</li>
  <li><strong>4．した</strong> : bawah (Kanji: 下)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (うえ)</strong>. Kanji penunjuk posisi <strong>上 (atas)</strong> dibaca secara kunyomi sebagai <strong>うえ (ue)</strong>.</li>
  <li>Pilihan lainnya merupakan kosakata arah ruang dasar yang sering membingungkan pembelajar awal.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat struktur posisi arah:<br />• <strong>[Kata Benda] の 上 (うえ - ue)</strong> = Di atas [Kata Benda].<br />• Contoh: 机の上 (di atas meja).</blockquote>`,

  "ltw-27181": `<p><strong>【Arti Kalimat】</strong><br />この シャツは 白い です。<br /><em>(Kemeja ini berwarna putih.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あおい</strong> : biru (Kanji: 青い)</li>
  <li><strong>2．あかい</strong> : merah (Kanji: 赤い)</li>
  <li><strong>3．しろい</strong> : putih (bacaan hiragana yang tepat)</li>
  <li><strong>4．くろい</strong> : hitam (Kanji: 黒い)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (しろい)</strong>. Kanji warna <strong>白い (putih)</strong> dibaca secara kunyomi sebagai <strong>しろい (shiroi)</strong> dengan okurigana **い (i)**.</li>
  <li>Pilihan lainnya merupakan rumpun kosakata warna dasar adjektiva-i dalam tingkat N5.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai perubahan bentuk dari kata benda warna ke kata sifat warna:<br />• Benda: 白 (しろ - shiro - warna putih).<br />• Sifat: <strong>白い (しろい - shiroi - yang putih)</strong>.</blockquote>`,

  "ltw-27182": `<p><strong>【Arti Kalimat】</strong><br />かばんは いすの 下 に あります。<br /><em>(Tas ada di bawah kursi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．うえ</strong> : atas (Kanji: 上)</li>
  <li><strong>2．なか</strong> : dalam (Kanji: 中)</li>
  <li><strong>3．そと</strong> : luar (Kanji: 外)</li>
  <li><strong>4．した</strong> : bawah (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (した)</strong>. Kanji penunjuk posisi <strong>下 (bawah)</strong> dibaca secara kunyomi sebagai <strong>した (shita)</strong>.</li>
  <li>Kata ini merupakan antonim mutlak dari kanji **上 (うえ - ue - atas)**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kombinasikan ingatan antonim arah vertikal dasar ini:<br />• 上 (うえ - ue) = atas.<br />• <strong>下 (した - shita)</strong> = bawah.</blockquote>`,

  "ltw-27183": `<p><strong>【Arti Kalimat】</strong><br />来年 にほんに いきます。<br /><em>(Tahun depan saya akan pergi ke Jepang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きょねん</strong> : tahun lalu (Kanji: 去年)</li>
  <li><strong>2．らいねん</strong> : tahun depan (bacaan hiragana yang tepat)</li>
  <li><strong>3．まいとし</strong> : setiap tahun (Kanji: 毎年)</li>
  <li><strong>4．らいげつ</strong> : bulan depan (Kanji: 来月)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (らいねん)</strong>. Kanji keterangan waktu <strong>来年 (tahun depan)</strong> dibaca:
    <ul>
      <li><strong>来 (datang/berikutnya)</strong> = らい (rai).</li>
      <li><strong>年 (tahun)</strong> = ねん (nen - onyomi).</li>
    </ul>
  </li>
  <li>Pengecoh **きょねん (去年)** berarti tahun lalu.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Urutan kronologi tahun dasar N5 yang harus dihafal:<br />• 去年 (きょねん - kyonen) = tahun lalu.<br />• 今年 (ことし - kotoshi) = tahun ini [bacaan khusus].<br />• <strong>来年 (らいねん - rainen)</strong> = tahun depan.</blockquote>`,

  "ltw-27189": `<p><strong>【Arti Kalimat】</strong><br />きょうは 十日 です。<br /><em>(Hari ini adalah tanggal sepuluh.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．じゅっか</strong> : salah</li>
  <li><strong>2．とおか</strong> : tanggal sepuluh / sepuluh hari (bacaan hiragana yang tepat)</li>
  <li><strong>3．じゅうにち</strong> : salah (cara baca harfiah angka yang tidak tepat untuk tanggal ini)</li>
  <li><strong>4．とにち</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (とおか)</strong>. Kanji <strong>十日 (tanggal 10)</strong> wajib dibaca secara penanggalan kunyomi khusus yaitu <strong>とおか (tooka)</strong> dengan vokal panjang 'oo'.</li>
  <li>Ejaan **じゅうにち** merupakan terjemahan literal angka 10 (じゅう) + hari (にち), namun tidak berterima dalam tata bahasa Jepang untuk menunjukkan hari ke-10 atau tanggal 10.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hati-hati, jangan sampai tertukar antara tanggal 9 dan tanggal 10:<br />• Tanggal 9 = 九日 (ここのか - kokonoka).<br />• <strong>Tanggal 10 = 十日 (とおか - tooka)</strong>.</blockquote>`,

  "ltw-27190": `<p><strong>【Arti Kalimat】</strong><br />あの 山 は たかいです。<br /><em>(Gunung itu tinggi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かわ</strong> : sungai (Kanji: 川)</li>
  <li><strong>2．もり</strong> : hutan lebat (Kanji: 森)</li>
  <li><strong>3．うみ</strong> : laut (Kanji: 海)</li>
  <li><strong>4．やま</strong> : gunung (bacaan hiragana yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (やま)</strong>. Kanji <strong>山 (gunung)</strong> dibaca secara kunyomi sebagai <strong>やま (yama)</strong>.</li>
  <li>Bentuk piktograf kanji 山 mewakili visualisasi tiga puncak gunung yang berjajar berdampingan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>山 (yama - gunung)</strong> sangat mudah diingat karena menyerupai lambang trisula atau puncak bukit terjal.</blockquote>`,

  "ltw-27191": `<p><strong>【Arti Kalimat】</strong><br />わたしは 五年 にほんに います。<br /><em>(Saya berada di Jepang selama lima tahun.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いつねん</strong> : salah</li>
  <li><strong>2．ごとし</strong> : salah</li>
  <li><strong>3．ごねん</strong> : lima tahun (bacaan hiragana yang tepat)</li>
  <li><strong>4．いつとし</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (ごねん)</strong>. Gabungan kanji **五年 (lima tahun)** dibaca:
    <ul>
      <li><strong>五 (lima)</strong> dibaca onyomi **ご (go)**.</li>
      <li><strong>年 (tahun - durasi)</strong> dibaca onyomi **ねん (nen)**.</li>
    </ul>
  </li>
  <li>Gabungan keduanya dibaca **ごねん (gonen)** tanpa asimilasi pelafalan khusus.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Satuan hitung tahun menggunakan kata <strong>〜年 (ねん - nen)</strong>. Cukup gabungkan angka dengan akhiran **ねん**, kecuali angka 4 yang mengalami perubahan menjadi よねん (yonen).</blockquote>`,

  "ltw-27192": `<p><strong>【Arti Kalimat】</strong><br />ここで 少し まって ください。<br /><em>(Tolong tunggu sebentar di sini.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．すこし</strong> : sedikit / sebentar (bacaan hiragana yang tepat)</li>
  <li><strong>2．しょうし</strong> : salah</li>
  <li><strong>3．すこい</strong> : salah</li>
  <li><strong>4．すうし</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (すこし)</strong>. Kanji <strong>少し (sedikit/sebentar)</strong> dibaca secara kunyomi sebagai <strong>すこし (sukoshi)</strong> dengan okurigana **し (shi)**.</li>
  <li>Pilihan lainnya merupakan jebakan ejaan kunyomi yang salah sasaran dari kata sifat *sukunai*.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan cara baca kanji 少 berdasarkan tata bahasa:<br />• Adverbia: <strong>少し (すこし - sukoshi)</strong> = sedikit/sebentar.<br />• Kata Sifat: 少ない (すくない - sukunai) = sedikit (kuantitas).</blockquote>`,

  "ltw-27193": `<p><strong>【Arti Kalimat】</strong><br />きょうは 九時 に ねます。<br /><em>(Hari ini saya tidur pada jam sembilan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ここにじ</strong> : salah</li>
  <li><strong>2．くとき</strong> : salah</li>
  <li><strong>3．くじ</strong> : jam sembilan (bacaan hiragana yang tepat)</li>
  <li><strong>4．きゅうじ</strong> : salah (pelafalan onyomi angka 9 reguler, tidak berlaku untuk waktu jam)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (くじ)</strong>. Angka <strong>九 (sembilan)</strong> ketika digabung dengan satuan jam dinding <strong>時 (じ - ji)</strong> wajib dibaca secara pendek sebagai <strong>く (ku)</strong>, sehingga menghasilkan pelafalan <strong>くじ (kuji)</strong>.</li>
  <li>Membaca *きゅうじ (kyuuji)* adalah kesalahan ejaan yang sangat fatal dan sering diujikan sebagai pengecoh utama.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat tiga angka penunjuk jam dengan pelafalan unik:<br />• Jam 4 = よじ (yoji).<br />• Jam 7 = しちじ (shichiji).<br />• <strong>Jam 9 = くじ (kuji)</strong>.</blockquote>`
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
