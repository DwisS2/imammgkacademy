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
  "ltw-673": `<p><strong>【Arti Kalimat】</strong><br />あの かみが 長い 人 は わたしの 姉 です。<br /><em>(Orang yang berambut panjang itu adalah kakak perempuan saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．が</strong> : penanda subjek klausa relatif</li>
  <li><strong>2．人</strong> : orang [kata benda utama]</li>
  <li><strong>3．かみ</strong> : rambut</li>
  <li><strong>4．長 い</strong> : panjang [kata sifat-i] (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (長い)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Ano <strong>kami (3)</strong> <strong>ga (1)</strong> <strong>nagai (4)</strong> <strong>hito (2)</strong> wa watashi no ane desu.</em> (あの かみ が 長い 人 は わたしの 姉 です。)</li>
      <li>Frasa relatif yang menerangkan **人 (orang)** adalah **かみが長い (rambutnya panjang)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>長い (nagai)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Struktur menerangkan ciri fisik seseorang dengan klausa relatif:<br />• <strong>[Bagian Tubuh] + が + [Kata Sifat] + 人</strong>.<br />• Contoh: 目が大きい人 (orang yang matanya besar), 背が高い人 (orang yang berpostur tinggi).</blockquote>`,

  "ltw-674": `<p><strong>【Arti Kalimat】</strong><br />としょかんで かりた 本 を 読 みます。<br /><em>(Saya membaca buku yang saya pinjam di perpustakaan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．で</strong> : di [lokasi aktivitas]</li>
  <li><strong>2．本</strong> : buku [kata benda]</li>
  <li><strong>3．かりた</strong> : telah meminjam [kata kerja lampau] (kata yang tepat)</li>
  <li><strong>4．としょかん</strong> : perpustakaan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (かりた)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em><strong>Toshokan (4)</strong> <strong>de (1)</strong> <strong>karita (3)</strong> <strong>hon (2)</strong> o yomimasu.</em> (としょかん で かりた 本 を 読 みます。)</li>
      <li>Pola klausa relatif: Kata kerja bentuk lampau biasa (**かりた - karita / yang dipinjam**) diletakkan sebelum kata benda **本 (buku)** untuk menjelaskan buku tersebut.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>かりた (karita)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Klausa relatif kata kerja dalam bahasa Jepang tidak membutuhkan kata hubung "yang":<br />• <strong>[Kata Kerja bentuk biasa (Kamus/Ta/Nai)] + [Kata Benda]</strong>.<br />• Contoh: 日本で買ったカメラ (kamera yang dibeli di Jepang).</blockquote>`,

  "ltw-675": `<p><strong>【Arti Kalimat】</strong><br />きのう 父 の 好きな りょうり を 作 りました。<br /><em>(Kemarin saya membuat masakan kesukaan ayah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．好 きな</strong> : suka [menerangkan kata benda] (kata yang tepat)</li>
  <li><strong>2．りょうり</strong> : masakan / kuliner</li>
  <li><strong>3．の</strong> : penghubung kepemilikan / subjek</li>
  <li><strong>4．父</strong> : ayah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (好きな)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Kinō <strong>chichi (4)</strong> <strong>no (3)</strong> <strong>sukina (1)</strong> <strong>ryōri (2)</strong> o tsukurimashita.</em> (きのう 父 の 好きな りょうり を 作 りました。)</li>
      <li>Untuk menerangkan masakan kesukaan orang lain, gunakan pola **[Orang] + の + 好きな + [Makanan/Masakan]**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>好きな (sukina)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola menyatakan kesukaan orang lain:<br />• <strong>[Orang] + の + 好きな + [Kata Benda]</strong>.<br />• Contoh: 母の好きな花 (Bunga kesukaan ibu).</blockquote>`,

  "ltw-681": `<p><strong>【Arti Kalimat】</strong><br />わたし は りょうり が きらい です。<br /><em>(Saya tidak suka [benci] memasak.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．りょうり</strong> : masakan / memasak</li>
  <li><strong>2．は</strong> : penanda topik utama</li>
  <li><strong>3．きらい</strong> : benci / tidak suka [kata sifat-na]</li>
  <li><strong>4．が</strong> : penanda objek kesukaan/kebencian (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (が)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Watashi <strong>wa (2)</strong> <strong>ryōri (1)</strong> <strong>ga (4)</strong> <strong>kirai (3)</strong> desu.</em> (わたし は りょうり が きらい です。)</li>
      <li>Kata sifat **嫌い (きらい - kirai / benci)** memerlukan partikel **が (ga)** untuk menandai target kebencian atau ketidaksukaan tersebut.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>が (ga)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola menyatakan suka/tidak suka/mahir/tidak mahir:<br />• <strong>[Subjek] + は + [Objek] + が + [好き/嫌い/上手/下手] desu</strong>.<br />• Contoh: 私は日本語が上手です (Saya mahir bahasa Jepang).</blockquote>`,

  "ltw-682": `<p><strong>【Arti Kalimat】</strong><br />学校 は ぎんこう の となり に あります。<br /><em>(Sekolah ada di sebelah bank.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ぎんこう</strong> : bank</li>
  <li><strong>2．となり</strong> : sebelah / samping (kata yang tepat)</li>
  <li><strong>3．に</strong> : pada / di [penanda letak keberadaan]</li>
  <li><strong>4．の</strong> : penghubung kata benda</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (となり)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Gakkō wa <strong>ginkō (1)</strong> <strong>no (4)</strong> <strong>tonari (2)</strong> <strong>ni (3)</strong> arimasu.</em> (学校 は ぎんこう の となり に あります。)</li>
      <li>Pola letak posisi keberadaan benda mati: **[KB 1] + の + [Hubungan Posisi/Arah] + にあります**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>となり (tonari)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus dasar posisi keberadaan benda spasial:<br />• <strong>[Benda Acuan] + の + [Posisi (うえ/した/なか/となり)] + にある/いる</strong>.<br />• Contoh: 机の上の本 (buku di atas meja), 猫は箱の中にいます (kucing ada di dalam kotak).</blockquote>`,

  "ltw-683": `<p><strong>【Arti Kalimat】</strong><br />この 道 を まっすぐ 行 くと 左 がわ に スーパーが あります。<br /><em>(Kalau berjalan lurus di jalan ini, ada supermarket di sebelah kiri.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．行 くと</strong> : kalau pergi / berjalan [pola pengandaian syarat alamiah 'to']</li>
  <li><strong>2．に</strong> : pada / di [penanda letak posisi]</li>
  <li><strong>3．まっすぐ</strong> : lurus</li>
  <li><strong>4．左 がわ</strong> : sebelah kiri (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (左がわ)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Kono michi o <strong>massugu (3)</strong> <strong>iku to (1)</strong> <strong>hidarigawa (4)</strong> <strong>ni (2)</strong> sūpā ga arimasu.</em> (この 道 を まっすぐ 行 くと 左 がわ に スーパーが あります。)</li>
      <li>Pola syarat alamiah/petunjuk arah **〜と (to - kalau/begitu...)** menyambung kata kerja bentuk kamus: **行く (pergi/berjalan)** + **と** = **行くと**.</li>
      <li>Lokasi keberadaan supermarket berada di sebelah kiri ditandai partikel **に** -> **左がわに (di sebelah kiri)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>左がわ (hidarigawa)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola **[Bentuk Kamus] + と** untuk instruksi navigasi/petunjuk jalan:<br />• 右に曲がると交番があります (Kalau belok kanan, ada pos polisi).<br />• まっすぐ行くと橋があります (Kalau jalan lurus, ada jembatan).</blockquote>`,

  "ltw-684": `<p><strong>【Arti Kalimat】</strong><br />これは 先週 父 が デパート で 買 った ネクタイです。<br /><em>(Ini adalah dasi yang dibeli ayah di department store minggu lalu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．で</strong> : di [lokasi aktivitas aktif] (kata yang tepat)</li>
  <li><strong>2．が</strong> : penanda subjek anak kalimat</li>
  <li><strong>3．買 った</strong> : telah membeli [bentuk lampau biasa]</li>
  <li><strong>4．デパート</strong> : department store / mal</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (で)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Kore wa senshū chichi <strong>ga (2)</strong> <strong>depāto (4)</strong> <strong>de (1)</strong> <strong>katta (3)</strong> nekutai desu.</em> (これは 先週 父 が デパート で 買 った ネクタイです。)</li>
      <li>Anak kalimat relatifnya adalah: **父がデパートで買った (yang dibeli ayah di department store)** untuk menerangkan kata benda **ネクタイ (dasi)**.</li>
      <li>Tempat aktivitas berbelanja (de-paato) ditandai dengan partikel **で (de)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>で (de)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan partikel lokasi **で** dan **に** dalam klausa relatif:<br />• **[Tempat] + で + [Aksi Aktif]**. Contoh: 図書館で勉強した本 (buku yang saya pelajari di perpustakaan).<br />• **[Tempat] + に + [Aksi Menetap/Ada]**. Contoh: 教室に置いてある本 (buku yang diletakkan di kelas).</blockquote>`,

  "ltw-685": `<p><strong>【Arti Kalimat】</strong><br />朝 、さんぽ の あとで ごはんを 食 べます。<br /><em>(Pagi hari, setelah jalan-jalan, saya makan nasi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あとで</strong> : setelah</li>
  <li><strong>2．ごはんを</strong> : nasi [diikuti partikel objek] (kata yang tepat)</li>
  <li><strong>3．食 べます</strong> : makan</li>
  <li><strong>4．の</strong> : penghubung kata benda</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (ごはんを)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Asa, sanpo <strong>no (4)</strong> <strong>ato de (1)</strong> <strong>gohan o (2)</strong> <strong>tabemasu (3)</strong>.</em> (朝 、さんぽ の あとで ごはんを 食 べます。)</li>
      <li>Pola tata bahasa untuk menyatakan setelah suatu kegiatan (kata benda): **[Kata Benda] + の + あとで (no ato de)**. Jadi: **さんぽ の あとで**.</li>
      <li>Tindakan selanjutnya setelah jalan-jalan adalah makan nasi (**ごはんを食べます**).</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>ごはんを (gohan o)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola "Setelah..." dalam N5:<br />• Untuk Kata Benda: <strong>[Kata Benda] + のあとで</strong>. Contoh: 仕事のあとで (setelah pekerjaan).<br />• Untuk Kata Kerja: <strong>[KK bentuk-Ta] + あとで</strong>. Contoh: 食べたあとで (setelah makan).</blockquote>`,

  "ltw-691": `<p><strong>【Arti Kalimat】</strong><br />日 よう 日 に へや の そうじ を したい です。<br /><em>(Pada hari Minggu, saya ingin membersihkan kamar.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．の</strong> : penghubung kata benda</li>
  <li><strong>2．を</strong> : penanda objek langsung (kata yang tepat)</li>
  <li><strong>3．したい</strong> : ingin melakukan [dari kata suru]</li>
  <li><strong>4．そうじ</strong> : bersih-bersih</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (を)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Nichiyōbi ni heya <strong>no (1)</strong> <strong>sōji (4)</strong> <strong>o (2)</strong> <strong>shitai (3)</strong> desu.</em> (日 よう 日 に へや の そうじ を したい です。)</li>
      <li>Kata benda **へや (kamar)** dan **そうじ (bersih-bersih)** dihubungkan dengan partikel **の (no)**.</li>
      <li>Keinginan melakukan aktivitas (bersih-bersih kamar) dinyatakan dengan pola **[KB] + を + したいです (ingin melakukan [KB])**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>を (o)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola menyatakan keinginan melakukan kegiatan bermakna "melakukan...":<br />• <strong>[Kata Benda Kegiatan] + を + したいです</strong>.<br />• Contoh: 旅行をしたいです (ingin berwisata), 勉強をしたいです (ingin belajar).</blockquote>`,

  "ltw-692": `<p><strong>【Arti Kalimat】</strong><br />わたしは いつも 出 かける とき ハンカチ を 持 って 行 きます。<br /><em>(Saya selalu membawa saputangan ketika pergi keluar.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．持 って</strong> : membawa [bentuk Te dari motsu]</li>
  <li><strong>2．とき</strong> : ketika / waktu</li>
  <li><strong>3．ハンカチ</strong> : saputangan</li>
  <li><strong>4．を</strong> : penanda objek langsung (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (を)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Watashi wa itsumo dekakeru <strong>toki (2)</strong> <strong>hankachi (3)</strong> <strong>o (4)</strong> <strong>motte (1)</strong> ikimasu.</em> (わたしは いつも 出 かける とき ハンカチ を 持 って 行 きます。)</li>
      <li>Pola tata bahasa untuk menyatakan "ketika/saat": **[KK bentuk kamus] + とき (toki)** -> **出かけるとき (saat pergi keluar)**.</li>
      <li>Aktivitas membawa saputangan pergi: **ハンカチ を 持って行きます (membawa pergi saputangan)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>を (o)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola membawa barang pergi/datang:<br />• Membawa pergi = <strong>[Benda] + を持って行く (motte iku)</strong>.<br />• Membawa datang = <strong>[Benda] + を持って来る (motte kuru)</strong>.</blockquote>`,

  "ltw-693": `<p><strong>【Arti Kalimat】</strong><br />妹 が 作 った ケーキ を 食 べました。<br /><em>(Saya telah makan kue yang dibuat oleh adik perempuan saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．を</strong> : penanda objek langsung</li>
  <li><strong>2．が</strong> : penanda subjek anak kalimat</li>
  <li><strong>3．作 った</strong> : telah membuat [bentuk lampau biasa]</li>
  <li><strong>4．ケーキ</strong> : kue (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (ケーキ)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Imōto <strong>ga (2)</strong> <strong>tsukutta (3)</strong> <strong>kēki (4)</strong> <strong>o (1)</strong> tabemashita.</em> (妹 が 作 った ケーキ を 食 べました。)</li>
      <li>Frasa relatif yang menerangkan kue adalah **妹が作った (yang dibuat adik perempuan)**. Kata benda yang diterangkan (**ケーキ - kue**) diletakkan langsung di belakang kata kerja bentuk biasa (**作った**).</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>ケーキ (kēki)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Modifikasi kata benda menggunakan klausa kata kerja lampau:<br />• <strong>[Subjek] + が + [KK bentuk-Ta] + [Kata Benda Utama]</strong>.<br />• Contoh: 友達が書いた手紙 (Surat yang ditulis oleh teman).</blockquote>`,

  "ltw-694": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Tas seperti apa yang sudah Anda beli?"</em><br />B: <em>"Saya membeli yang kecil dan ringan."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．を</strong> : penanda objek langsung</li>
  <li><strong>2．かるい</strong> : ringan [kata sifat-i]</li>
  <li><strong>3．小 さくて</strong> : kecil dan... [bentuk sambung kata sifat-i]</li>
  <li><strong>4．の</strong> : yang [nominalisasi kata sifat] (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (の)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em><strong>Chīsakute (3)</strong> <strong>karui (2)</strong> <strong>no (4)</strong> <strong>o (1)</strong> kaimashita.</em> (小 さくて かるい の を 買 いました。)</li>
      <li>Menyambung dua kata sifat-i: **小さい (kecil)** dirubah menjadi bentuk-te penyambung yaitu **小さくて (chīsakute - kecil dan...)**.</li>
      <li>Kata ganti benda **の (no - yang)** digunakan untuk merujuk pada kata benda "かばん" (tas) yang sudah ditanyakan oleh pembicara A.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>の (no)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan nominalisasi **の** untuk mempersingkat ucapan agar tidak mengulang kata benda yang sama:<br />• <strong>[Kata Sifat] + の</strong> = yang [Kata Sifat]. Contoh: 白いの (yang putih), 高いの (yang mahal).</blockquote>`,

  "ltw-695": `<p><strong>【Arti Kalimat】</strong><br />ヤンさん の くつ は どれ ですか。<br /><em>(Sepatu milik sdr. Yang yang mana?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．くつ</strong> : sepatu</li>
  <li><strong>2．は</strong> : penanda topik utama (kata yang tepat)</li>
  <li><strong>3．の</strong> : penghubung kepemilikan</li>
  <li><strong>4．どれ</strong> : yang mana</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (は)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Yan-san <strong>no (3)</strong> <strong>kutsu (1)</strong> <strong>wa (2)</strong> <strong>dore (4)</strong> desu ka.</em> (ヤンさん の くつ は どれ ですか。)</li>
      <li>Kepemilikan sepatu ditandai partikel **の** -> **ヤンさんのくつ (sepatu sdr. Yang)**.</li>
      <li>Frasa kepemilikan tersebut dijadikan topik utama kalimat tanya dengan partikel **は (wa)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>は (wa)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus bertanya pilihan barang di antara beberapa benda:<br />• <strong>[Kata Benda Topik] + はどれですか？</strong> = Yang manakah [Kata Benda Topik]?<br />• Contoh: あなたのかばんはどれですか？ (Tas Anda yang mana?).</blockquote>`,

  "ltw-701": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Tadi pagi Anda bangun jam berapa?"</em><br />B: <em>"Saya bangun jam 6."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おきました</strong> : telah bangun tidur [bentuk lampau dari okiru] (kata yang tepat)</li>
  <li><strong>2．何時</strong> : jam berapa</li>
  <li><strong>3．に</strong> : pada [penanda waktu]</li>
  <li><strong>4．けさ</strong> : tadi pagi</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (おきました)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>A: "Kesa <strong>nanji (2)</strong> <strong>ni (3)</strong> <strong>okimashita (1)</strong> ka."</em> (けさ 何時 に おきました か。)</li>
      <li>Karena kegiatannya sudah terjadi tadi pagi (**けさ**), maka kata kerja wajib dalam bentuk lampau sopan yaitu <strong>おきました (okimashita - telah bangun)</strong>.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>おきました (okimashita)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Susunan kalimat tanya waktu spesifik:<br />• <strong>[Waktu umum] + 何時に + [Kata Kerja Lampau] + か</strong>.<br />• Contoh: 昨日何時に寝ましたか？ (Kemarin tidur jam berapa?).</blockquote>`,

  "ltw-702": `<p><strong>【Arti Kalimat】</strong><br />わたし は 友 だち に CDを あげました。<br /><em>(Saya memberikan CD kepada teman saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わたし</strong> : saya</li>
  <li><strong>2．友 だち</strong> : teman (kata yang tepat)</li>
  <li><strong>3．に</strong> : kepada / untuk [penanda penerima pemberian]</li>
  <li><strong>4．は</strong> : penanda topik utama</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (友だち)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Watashi <strong>wa (4)</strong> <strong>tomodachi (2)</strong> <strong>ni (3)</strong> CD o agemashita.</em> (わたし は 友 だち に CDを あげました。)</li>
      <li>Pola kalimat memberikan sesuatu kepada orang lain: **[Pemberi (Subjek)] + は + [Penerima] + に + [Benda] + を + あげる (memberi)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>友だち (tomodachi)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat arah pemberian benda dengan kata kerja **あげる**:<br />• <strong>[Pemberi/Saya] + は + [Penerima] + に + [Benda] + をあげる</strong> = Memberi kepada orang lain.<br />• Catatan: Untuk menerima dari orang lain, gunakan kata kerja **もらう** (morau) atau **くれる** (kureru).</blockquote>`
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
