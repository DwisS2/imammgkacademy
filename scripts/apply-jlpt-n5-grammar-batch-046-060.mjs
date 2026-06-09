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
  "ltw-621": `<p><strong>【Arti Kalimat】</strong><br />電車 が はし を わたって います。<br /><em>(Kereta sedang menyeberangi jembatan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．を</strong> : melintasi [penanda area ruang yang dilewati] (partikel yang tepat)</li>
  <li><strong>2．や</strong> : dan [penyebutan contoh non-exhaustif]</li>
  <li><strong>3．も</strong> : juga / pun</li>
  <li><strong>4．と</strong> : dan [penghubung setara] / dengan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (を)</strong>. Kata kerja <strong>渡る (わたる - wataru / menyeberang)</strong> merupakan kata kerja gerakan dinamis melintasi ruang terbuka. Tempat yang diseberangi atau dilewati wajib ditandai dengan partikel <strong>を (o)</strong>.
    <ul>
      <li>はし (jembatan) + <strong>を (penanda ruang lintas)</strong> + わたっています (sedang menyeberang).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Partikel <strong>を</strong> tidak hanya berfungsi menandai objek penderita, melainkan juga menandai area spasial yang dilalui oleh gerakan aktif. Contoh:<br />• 道を歩く (berjalan di jalan), 空を飛ぶ (terbang di langit), 橋を渡る (menyeberangi jembatan).</blockquote>`,

  "ltw-622": `<p><strong>【Arti Kalimat】</strong><br />(Di galeri seni)<br />A: <em>"Tolong jangan mengambil foto di sini."</em><br />B: <em>"Ah, benarkah? Mohon maaf."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．とる</strong> : mengambil (bentuk kamus)</li>
  <li><strong>2．とって</strong> : silakan ambil [pola 〜てください]</li>
  <li><strong>3．とらないで</strong> : jangan ambil [pola 〜ないでください] (pilihan yang tepat)</li>
  <li><strong>4．とった</strong> : telah mengambil (bentuk lampau biasa)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (とらないで)</strong>.
    <ul>
      <li>Aktivitas memotret di dalam galeri seni biasanya dilarang. Tanggapan B yang meminta maaf (**すみませんでした**) menunjukkan bahwa kalimat A berupa larangan halus.</li>
      <li>Pola tata bahasa untuk meminta seseorang tidak melakukan sesuatu secara sopan adalah <strong>[Kata Kerja bentuk Nai] + でください (de kudasai)</strong>.</li>
      <li>撮る (mengambil foto) -> 撮らない (tidak mengambil) + <strong>で (jangan)</strong> + ください.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan instruksi positif dan negatif berikut:<br />• Meminta melakukan: <strong>[KK bentuk-Te] + ください</strong>. Contoh: 写真を撮ってください (tolong ambil foto).<br />• Melarang melakukan: <strong>[KK bentuk-Nai] + でください</strong>. Contoh: 写真を撮らないでください (tolong jangan ambil foto).</blockquote>`,

  "ltw-623": `<p><strong>【Arti Kalimat】</strong><br />(Di perpustakaan)<br />A: <em>"Tolong jangan berbicara dengan suara keras di sini."</em><br />B: <em>"Ah, maaf."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．話 す</strong> : berbicara (bentuk kamus)</li>
  <li><strong>2．話 した</strong> : telah berbicara (bentuk lampau)</li>
  <li><strong>3．話 して</strong> : silakan berbicara [pola 〜てください]</li>
  <li><strong>4．話 さないで</strong> : jangan berbicara [pola 〜ないでください] (pilihan yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (話さないで)</strong>.
    <ul>
      <li>Lokasi pembicaraan adalah di perpustakaan (**としょかんで**), di mana pengunjung dilarang bersuara keras.</li>
      <li>Pola kalimat larangan sopan: <strong>[Kata Kerja bentuk Nai] + でください</strong>.</li>
      <li>話す (berbicara) -> 話さない (tidak berbicara) + <strong>で (jangan)</strong> + ください.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perpustakaan adalah tempat tenang. Gunakan pola larangan <strong>〜ないでください</strong> untuk situasi pembatasan perilaku di tempat umum:<br />• 大声で話さないでください (Mohon jangan berbicara dengan suara keras).<br />• ここで走らないでください (Mohon jangan berlari di sini).</blockquote>`,

  "ltw-624": `<p><strong>【Arti Kalimat】</strong><br />日 よう 日 、３ 時間 ぐらい べんきょうしました。<br /><em>(Hari Minggu, saya belajar kira-kira 3 jam.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しか</strong> : hanya (selalu berpasangan dengan kata kerja bentuk negatif)</li>
  <li><strong>2．から</strong> : dari / karena</li>
  <li><strong>3．ぐらい</strong> : sekitar / kira-kira [durasi/angka] (kata yang tepat)</li>
  <li><strong>4．ごろ</strong> : sekitar [titik waktu spesifik]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (ぐらい)</strong>.
    <ul>
      <li>Kata **３時間 (3 jam)** menunjukkan kuantitas durasi (lamanya belajar), bukan sebuah titik jam di jam dinding.</li>
      <li>Untuk menunjukkan perkiraan jangka waktu atau kuantitas, kita wajib menggunakan partikel pembantu <strong>ぐらい (gurai)</strong>.</li>
    </ul>
  </li>
  <li>Pilihan 4 **ごろ (goro)** salah karena **ごろ** digunakan khusus untuk memperkirakan posisi titik waktu (contoh: ３時ごろ = sekitar pukul 3).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat patokan pembeda durasi dan titik waktu berikut:<br />• <strong>3時間ぐらい (3 jikan gurai)</strong> = belajar selama +/- 3 jam.<br />• <strong>3時ごろ (3 ji goro)</strong> = melakukan kegiatan pada pukul +/- 3 sore/pagi.</blockquote>`,

  "ltw-625": `<p><strong>【Arti Kalimat】</strong><br />この もんだいは むずかしくて、だれも できません。<br /><em>(Masalah ini sulit, siapa pun tidak bisa melakukannya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．だれか</strong> : seseorang</li>
  <li><strong>2．だれも</strong> : siapa pun [diikuti kata kerja negatif] (pilihan yang tepat)</li>
  <li><strong>3．だれに</strong> : kepada siapa</li>
  <li><strong>4．だれが</strong> : siapa (penanda subjek)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (だれも)</strong>.
    <ul>
      <li>Predikat kalimat diakhiri dengan bentuk negatif potensial <strong>できません (tidak bisa)</strong>.</li>
      <li>Pola penyangkalan menyeluruh (total negation) dibentuk dari <strong>[Kata Tanya] + も + [Kata Kerja bentuk Negatif]</strong>. Untuk menunjuk orang, digunakan <strong>だれも (dare mo - tidak ada siapa pun / siapa pun tidak...)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola penyangkalan menyeluruh N5:<br />• Orang: <strong>だれも + Negatif</strong> = Tidak ada siapa pun...<br />• Benda: <strong>何も (nani mo) + Negatif</strong> = Tidak ada apa pun...<br />• Tempat: <strong>どこも (doko mo) + Negatif</strong> = Tidak ke mana pun...</blockquote>`,

  "ltw-677": `<p><strong>【Arti Kalimat】</strong><br />今日 は あまり おさけ を 飲 みたく ありません。<br /><em>(Hari ini saya tidak begitu ingin minum sake.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．飲 みたく</strong> : ingin minum [bentuk keinginan sambung] (kata yang tepat)</li>
  <li><strong>2．ありません</strong> : tidak ada / bentuk negatif copula</li>
  <li><strong>3．を</strong> : penanda objek langsung</li>
  <li><strong>4．おさけ</strong> : minuman keras / sake</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (飲みたく)</strong>.
    <ul>
      <li>Kata keterangan <strong>あまり (amari)</strong> berarti "tidak begitu" dan harus berpasangan dengan bentuk kalimat negatif.</li>
      <li>Menyatakan keinginan negatif: Kata kerja bentuk keinginan **〜たい (tai)** dirubah ke bentuk negatif menjadi <strong>〜たくありません (taku arimasen)</strong>.</li>
      <li>Susunan kalimat utuh yang tepat: <em>Kyō wa amari <strong>osake (4)</strong> <strong>o (3)</strong> <strong>nomitaku (1)</strong> <strong>arimasen (2)</strong>.</em> (今日 は あまり おさけ を 飲みたく ありません。)</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Urutan tata bahasa keinginan negatif:<br />• <strong>[Objek] + を + [KK bentuk masu (tanpa masu)] + たくありません</strong>.<br />• Contoh: ごはんを食べたくありません (Tidak ingin makan nasi).</blockquote>`,

  "ltw-680": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Apakah Anda sudah membeli tiket?"</em><br />B: <em>"Karena saya akan membelinya di stasiun sebelum naik kereta, jadi tidak apa-apa."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．のる</strong> : naik kendaraan</li>
  <li><strong>2．買 う</strong> : membeli</li>
  <li><strong>3．駅 で</strong> : di stasiun (kata yang tepat)</li>
  <li><strong>4．前 に</strong> : sebelum</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (駅で)</strong>.
    <ul>
      <li>Susunan kalimat B secara logis adalah: <em>Densha ni <strong>noru (1)</strong> <strong>mae ni (4)</strong> <strong>eki de (3)</strong> <strong>kau (2)</strong> kara...</em> (電車に のる 前に 駅で 買う から...)</li>
      <li>Pola tata bahasa <strong>[KK bentuk kamus] + 前に (mae ni)</strong> berarti "sebelum melakukan [KK]". Jadi: <em>電車にのる前に (sebelum naik kereta)</em>.</li>
      <li>Aktivitas membeli tiket dilakukan di stasiun. Lokasi aktivitas aktif ditandai dengan partikel <strong>で (de)</strong>, menjadi: <em>駅で買う (membeli di stasiun)</em>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Struktur menyatakan urutan waktu dengan kata kerja:<br />• <strong>[KK bentuk kamus] + 前に + [KK utama]</strong> = Sebelum melakukan..., melakukan...<br />• Contoh: ご飯を食べる前に手を洗います (Sebelum makan nasi, mencuci tangan).</blockquote>`,

  "ltw-714": `<p><strong>【Arti Kalimat】</strong><br />この 店 の 中 で れいぞうこ が いちばん 高 いです。<br /><em>(Di dalam toko ini, kulkas adalah yang paling mahal.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いちばん</strong> : paling / nomor satu</li>
  <li><strong>2．の 中 で</strong> : di dalam / di antara</li>
  <li><strong>3．れいぞうこ</strong> : lemari es / kulkas</li>
  <li><strong>4．が</strong> : penanda subjek (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (が)</strong>.
    <ul>
      <li>Susunan kalimat superlatif (paling) yang tepat adalah: <em>Kono mise <strong>no naka de (2)</strong> <strong>reizōko (3)</strong> <strong>ga (4)</strong> <strong>ichiban (1)</strong> takai desu.</em> (この店 の中で れいぞうこ が いちばん 高いです。)</li>
      <li>Pola kalimat menyatakan hal "paling" dalam satu kelompok: <strong>[Kelompok/Tempat] + の中で + [Subjek] + が + いちばん + [Kata Sifat]</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola kalimat superlatif (Paling/Ter-):<br />• <strong>[Kelompok/Tempat] + の中で + [KB] + が一番 + [Kata Sifat] desu</strong>.<br />• Contoh: クラスの中で彼が一番背が高いです (Di dalam kelas, dia yang paling tinggi).</blockquote>`,

  "ltw-631": `<p><strong>【Arti Kalimat】</strong><br />この としょかんは きれいで 広 いです。<br /><em>(Perpustakaan ini bersih dan luas.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きれくて</strong> : salah kaprah bentuk menyambung (きれい bukan kata sifat-i)</li>
  <li><strong>2．きれいな</strong> : bersih [bentuk untuk menerangkan kata benda secara langsung]</li>
  <li><strong>3．きれいで</strong> : bersih dan... [bentuk sambung kata sifat-na] (pilihan yang tepat)</li>
  <li><strong>4．きれいと</strong> : salah secara tata bahasa (tidak menyambungkan kata sifat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (きれいで)</strong>.
    <ul>
      <li>Kata <strong>きれい (kirei - bersih/indah)</strong> adalah **Kata Sifat-na (形容動詞)** meskipun berakhiran bunyi "i".</li>
      <li>Untuk menyambung dua kata sifat atau kalimat di mana kata sifat pertamanya adalah kata sifat-na, akhiran kata sifat-na tersebut diubah menjadi <strong>〜で (de)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hati-hati dengan kata sifat-na jebakan yang berakhiran bunyi "i":<br />• <strong>きれい (kirei)</strong> -> きれいで (bersih dan...).<br />• <strong>ゆうめい (yūmei)</strong> -> ゆうめいで (terkenal dan...).<br />• <strong>きらい (kirai)</strong> -> きらいで (benci dan...).</blockquote>`,

  "ltw-632": `<p><strong>【Arti Kalimat】</strong><br />この 駅 は あたらしくて きれいです。<br /><em>(Stasiun ini baru dan bersih.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あたらしいと</strong> : salah secara tata bahasa</li>
  <li><strong>2．あたらしいな</strong> : salah (kata sifat-i tidak berakhiran 'na')</li>
  <li><strong>3．あたらしくて</strong> : baru dan... [bentuk sambung kata sifat-i] (pilihan yang tepat)</li>
  <li><strong>4．あたらしいで</strong> : bentuk sambung yang salah untuk kata sifat-i</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (あたらしくて)</strong>.
    <ul>
      <li>Kata <strong>新しい (あたらしい - atarashii / baru)</strong> adalah **Kata Sifat-i (形容詞)**.</li>
      <li>Untuk menggabungkan kata sifat-i dengan kata sifat lainnya, akhiran huruf **い (i)** paling belakang dihilangkan dan diganti dengan <strong>〜くて (kute)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus menyambung kata sifat (dan / yang):<br />• Kata Sifat-i: coret 「い」 ganti <strong>「〜くて」</strong>. Contoh: 安くて美味しい (murah dan enak).<br />• Kata Sifat-na: tambahkan <strong>「〜で」</strong>. Contoh: 静かで広い (tenang dan luas).</blockquote>`,

  "ltw-633": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Setelah datang ke Jepang, apakah Anda bepergian ke suatu tempat?"</em><br />B: <em>"Ya. Saya pergi ke Kyoto."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．まえに</strong> : sebelum (tidak berpasangan dengan kata kerja bentuk-Te)</li>
  <li><strong>2．あとで</strong> : setelah (harus berpasangan dengan bentuk-Ta)</li>
  <li><strong>3．あと</strong> : setelah</li>
  <li><strong>4．から</strong> : setelah / sejak [pola Te + kara] (partikel yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (から)</strong>.
    <ul>
      <li>Kata kerja sebelum bagian rumpang berwujud bentuk-Te, yaitu <strong>来て (きて - kite / datang)</strong>.</li>
      <li>Pola tata bahasa <strong>[Kata Kerja bentuk Te] + から (te kara)</strong> memiliki makna "setelah melakukan [KK]" atau "sejak melakukan [KK]".</li>
      <li>日本へ来てから (setelah datang ke Jepang).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dua cara menyatakan "setelah" dalam tata bahasa Jepang:<br />• <strong>[KK bentuk-Te] + から</strong>. Contoh: 食べてから薬を飲む (Setelah makan, minum obat).<br />• <strong>[KK bentuk-Ta] + あとで</strong>. Contoh: 食べたあとで薬を飲む (Setelah makan, minum obat).</blockquote>`,

  "ltw-634": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Kapan keluarga Anda akan datang ke Jepang?"</em><br />B: <em>"Masih belum tahu."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わかります</strong> : tahu / mengerti</li>
  <li><strong>2．わかりません</strong> : tidak tahu / tidak mengerti (pilihan yang tepat)</li>
  <li><strong>3．わかりました</strong> : telah mengerti (menyatakan pemahaman saat ini)</li>
  <li><strong>4．わかりませんでした</strong> : telah tidak tahu (menyatakan ketidaktahuan di masa lampau)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (わかりません)</strong>.
    <ul>
      <li>Kata keterangan <strong>まだ (mada)</strong> jika berpasangan dengan kata kerja bentuk negatif (**〜ません**) memiliki arti "belum".</li>
      <li>まだ わかりません (belum tahu / masih belum mengerti).</li>
    </ul>
  </li>
  <li>Pilihan 4 salah karena berbentuk lampau, sedangkan ketidaktahuan ini adalah kondisi saat ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola frasa dasar "belum":<br />• <strong>まだ + KK bentuk-Negatif (Masen/Nai)</strong> = Belum melakukan...<br />• Contoh: まだ食べていません (Belum makan), まだ分かりません (Belum tahu).</blockquote>`,

  "ltw-635": `<p><strong>【Arti Kalimat】</strong><br />かばんの 中 を きれいに しました。<br /><em>(Saya telah merapikan bagian dalam tas.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きれいな</strong> : bersih [menerangkan kata benda]</li>
  <li><strong>2．きれいだ</strong> : bersih [bentuk kamus/biasa]</li>
  <li><strong>3．きれいに</strong> : dengan bersih / menjadi bersih (pilihan yang tepat)</li>
  <li><strong>4．きれく</strong> : salah pembentukan perubahan kata</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (きれいに)</strong>.
    <ul>
      <li>Kata kerja yang dipakai di akhir kalimat adalah <strong>しました (telah melakukan/membuat)</strong> dari kata dasar **する (suru)**.</li>
      <li>Pola tata bahasa untuk menyatakan tindakan mengubah kondisi suatu benda secara sengaja menggunakan kata sifat adalah:
        <ul>
          <li>Kata Sifat-na: <strong>[KS-na] + に + する</strong>. (きれい -> きれいに しました = membuat menjadi bersih/rapi).</li>
        </ul>
      </li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus mengubah kondisi atau membuat perubahan status secara sengaja:<br />• Kata Sifat-i: <strong>[KS-i (buang い)] + く + する</strong>. Contoh: 短くする (memperpendek).<br />• Kata Sifat-na: <strong>[KS-na] + に + する</strong>. Contoh: 静かにする (membuat menjadi tenang/diam).</blockquote>`,

  "ltw-641": `<p><strong>【Arti Kalimat】</strong><br />としょかんで 新聞 と ざっしを 読 みました。<br /><em>(Saya membaca koran dan majalah di perpustakaan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．と</strong> : dan [penghubung kata benda terbatas] (partikel yang tepat)</li>
  <li><strong>2．も</strong> : juga / pun</li>
  <li><strong>3．が</strong> : penanda subjek</li>
  <li><strong>4．を</strong> : penanda objek langsung</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (と)</strong>.
    <ul>
      <li>Kalimat menggabungkan dua benda yang dibaca yaitu **新聞 (koran)** dan **ざっし (majalah)** secara lengkap/terbatas.</li>
      <li>Partikel <strong>と (to)</strong> berfungsi menghubungkan kata benda dengan kata benda secara setara yang berarti "dan".</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan partikel penyambung kata benda berikut:<br />• <strong>と (to)</strong> = dan (daftar benda yang disebutkan bersifat mutlak/hanya itu saja).<br />• <strong>や (ya)</strong> = dan... dll (menyebutkan beberapa contoh saja, masih ada benda lain yang tidak disebut).</blockquote>`,

  "ltw-642": `<p><strong>【Arti Kalimat】</strong><br />朝 おきて、ごはんの 前 に、 そうじを しました。<br /><em>(Tadi pagi bangun tidur, lalu sebelum makan, saya telah bersih-bersih.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おきる</strong> : bangun tidur (bentuk kamus)</li>
  <li><strong>2．おきて</strong> : bangun tidur [bentuk Te untuk kronologi tindakan] (kata yang tepat)</li>
  <li><strong>3．おきなくて</strong> : karena tidak bangun / tidak bangun dan...</li>
  <li><strong>4．おきないで</strong> : tanpa bangun tidur</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (おきて)</strong>.
    <ul>
      <li>Kalimat ini menceritakan urutan rangkaian aktivitas yang dilakukan secara beruntun secara kronologis: bangun tidur -> sebelum sarapan -> bersih-bersih.</li>
      <li>Untuk menggabungkan kata kerja yang berurutan secara waktu, kata kerja pertama wajib diubah ke <strong>Bentuk-Te (おきて)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan bentuk-Te untuk menunjukkan urutan aktivitas secara kronologis:<br />• <strong>[KK 1 bentuk-Te] + [KK 2 bentuk-Te] + [KK 3]</strong> = Melakukan KK 1, lalu KK 2, lalu KK 3.<br />• Contoh: 朝起きて、顔を洗って、朝ご飯を食べます (Pagi hari bangun tidur, lalu cuci muka, lalu makan pagi).</blockquote>`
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
