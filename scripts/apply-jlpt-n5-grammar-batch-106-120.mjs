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
  "ltw-733": `<p><strong>【Arti Kalimat】</strong><br />右 に まがる と ぎんこうが あります。<br /><em>(Kalau belok kanan, ada bank.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．と</strong> : jika / begitu... [pola syarat alamiah]</li>
  <li><strong>2．に</strong> : ke / arah [penanda arah belok]</li>
  <li><strong>3．右</strong> : kanan</li>
  <li><strong>4．まがる</strong> : belok [kata kerja] (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (まがる)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Migi <strong>ni (2)</strong> <strong>magaru (4)</strong> <strong>to (1)</strong> ginkō ga arimasu.</em> (右 に まがる と ぎんこうが あります。)</li>
      <li>Arah belokan ditandai partikel **に** -> **右に (ke kanan)**.</li>
      <li>Kata kerja belok adalah **曲がる (まがる - magaru)**. Diikuti partikel syarat alamiah **と (to - kalau/begitu...)** setelah kata kerja bentuk kamus.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>まがる (magaru)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola penunjuk jalan belokan:<br />• <strong>[Arah (右/左)] + に曲がると、[Kondisi]</strong> = Begitu belok ke [Arah], ada [Kondisi].<br />• Contoh: 左に曲がると、公園があります (Kalau belok kiri, ada taman).</blockquote>`,

  "ltw-732": `<p><strong>【Arti Kalimat】</strong><br />国 へ 帰 った とき 友 だちに 会 います。<br /><em>(Saat pulang ke negara asal, saya bertemu teman.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．とき</strong> : saat / ketika (kata yang tepat)</li>
  <li><strong>2．友 だちに</strong> : teman [diikuti partikel sasaran pertemuan]</li>
  <li><strong>3．帰 った</strong> : telah pulang [bentuk lampau biasa]</li>
  <li><strong>4．国 へ</strong> : ke negara asal</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (とき)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Kuni <strong>he (4)</strong> <strong>kaetta (3)</strong> <strong>toki (1)</strong> <strong>tomodachi ni (2)</strong> aimasu.</em> (国 へ 帰 った とき 友 だちに 会 います。)</li>
      <li>Pola menyatakan waktu/saat: <strong>[Kata Kerja bentuk lampau/kamus] + とき (toki)</strong>. Karena kepulangan terjadi sebelum aksi bertemu, digunakan bentuk lampau biasa **帰った**.</li>
      <li>Menemui seseorang menggunakan kata kerja **会う (au)** memerlukan partikel **に (ni)** -> **友だちに会います**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>とき (toki)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perbedaan kata kerja penyerta **とき**:<br />• <strong>[KK bentuk lampau-Ta] + とき</strong> = Saat sudah selesai melakukan... Contoh: 国へ帰ったとき (Saat sudah pulang ke negara asal).<br />• <strong>[KK bentuk Kamus] + とき</strong> = Saat akan melakukan... Contoh: 国へ帰るとき (Saat dalam proses jalan pulang ke negara asal).</blockquote>`,

  "ltw-734": `<p><strong>【Arti Kalimat】</strong><br />この へやは 古 い です が きれい ですから、すみたいです。<br /><em>(Karena kamar ini tua tetapi bersih, saya ingin tinggal di sini.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．古 い</strong> : tua / kuno [kata sifat-i]</li>
  <li><strong>2．きれい</strong> : bersih / indah [kata sifat-na]</li>
  <li><strong>3．が</strong> : tetapi / namun [penghubung kontras] (kata yang tepat)</li>
  <li><strong>4．です</strong> : kopula penegas</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (が)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Kono heya wa furui <strong>desu (4)</strong> <strong>ga (3)</strong> <strong>kirei (2)</strong> desu kara...</em> (この へやは 古 い です が きれい ですから、すみたいです。)</li>
      <li>Kalimat menghubungkan dua sifat yang kontras (tua = negatif, bersih = positif) menggunakan partikel kontras <strong>が (ga - tetapi)</strong> setelah kopula **です**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>が (ga)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola menghubungkan dua klausa yang bertentangan:<br />• <strong>[Klausa A (positif/negatif)] + が / けれど、 + [Klausa B]</strong>.<br />• Contoh: 日本の食べ物は美味しいですが、高いです (Makanan Jepang enak tetapi mahal).</blockquote>`,

  "ltw-735": `<p><strong>【Arti Kalimat】</strong><br />毎日 しごとで いそがしい です が 楽 しい です。<br /><em>(Setiap hari sibuk dengan pekerjaan tetapi menyenangkan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．楽 しい</strong> : menyenangkan [kata sifat-i]</li>
  <li><strong>2．が</strong> : tetapi / namun [penghubung kontras] (kata yang tepat)</li>
  <li><strong>3．いそがしい</strong> : sibuk [kata sifat-i]</li>
  <li><strong>4．です</strong> : kopula penegas</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (が)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Mainichi shigoto de isogashii <strong>desu (4)</strong> <strong>ga (2)</strong> <strong>tanoshii (1)</strong> desu.</em> (毎日 しごとで いそがしい です が 楽 しい です。)</li>
      <li>Menyatakan pertentangan kondisi (sibuk = melelahkan/negatif, menyenangkan = positif) menggunakan partikel kontras <strong>が (ga - tetapi)</strong>.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>が (ga)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan partikel **で (de)** setelah kata benda untuk menyatakan sebab/alasan:<br />• <strong>仕事で忙しい (shigoto de isogashii)</strong> = sibuk karena pekerjaan.<br />• 病気で休む (absen karena sakit).</blockquote>`,

  "ltw-731": `<p><strong>【Arti Kalimat】</strong><br />わたし が 生 まれた ところ は ソウルです。<br /><em>(Tempat saya lahir adalah Seoul.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．生 まれた</strong> : telah lahir [bentuk lampau biasa dari umaru] (kata yang tepat)</li>
  <li><strong>2．ところ</strong> : tempat</li>
  <li><strong>3．わたし</strong> : saya</li>
  <li><strong>4．が</strong> : penanda subjek anak kalimat</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (生まれた)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Watashi <strong>ga (4)</strong> <strong>umareta (1)</strong> <strong>tokoro (2)</strong> wa Souru desu.</em> (わたし が 生 まれた ところ は ソウルです。)</li>
      <li>Pola klausa relatif yang menerangkan kata benda **ところ (tempat)**: **わたしが生まれた (saya telah lahir)**.</li>
      <li>Subjek di dalam anak kalimat wajib menggunakan partikel **が (ga)**, bukan **は (wa)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>生まれた (umareta)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola memodifikasi kata benda tempat lahir/tinggal:<br />• <strong>[Subjek] + が + [KK bentuk biasa] + ところ/場所</strong> = tempat di mana [Subjek] melakukan [KK].<br />• Contoh: 私が住んでいるアパート (Apartemen tempat saya tinggal).</blockquote>`,

  "ltw-741": `<p><strong>【Arti Kalimat】</strong><br />大学 を 出 て から コンピューターの 会社 に 入 りました。<br /><em>(Setelah lulus [keluar dari] universitas, saya masuk ke perusahaan komputer.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．入 り</strong> : masuk [bentuk masu tanpa masu]</li>
  <li><strong>2．出 て</strong> : keluar [bentuk Te dari deru]</li>
  <li><strong>3．大学 を</strong> : universitas [diikuti partikel objek keberangkatan]</li>
  <li><strong>4．から</strong> : setelah / sejak (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (から)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Daigaku <strong>o (3)</strong> <strong>dete (2)</strong> <strong>kara (4)</strong> konpyūta no kaisha ni <strong>hairi (1)</strong> mashita.</em> (大学 を 出 て から コンピューターの 会社 に 入 りました。)</li>
      <li>Pola menyatakan urutan waktu: <strong>[Kata Kerja bentuk Te] + から (te kara - setelah...)</strong>. Jadi: **出て (keluar/lulus)** + **から (setelah)** = setelah keluar/lulus.</li>
      <li>Untuk tempat asal kelulusan, digunakan kata kerja **出る (deru)** dengan partikel **を (o)** -> **大学を出る**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>から (kara)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat makna khusus pola **〜てから**:<br />• Berbeda dengan **から** yang berarti "karena", pola **[KK bentuk-Te] + から** berarti **"setelah melakukan..."** secara kronologis.<br />• Contoh: 手を洗ってからご飯を食べます (Setelah mencuci tangan, makan nasi).</blockquote>`,

  "ltw-742": `<p><strong>【Arti Kalimat】</strong><br />今月 の ３０ 日 までに レポートを 出してください。<br /><em>(Tolong kumpulkan laporan paling lambat tanggal 30 bulan ini.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．３０ 日</strong> : tanggal 30 / 30 hari (kata yang tepat)</li>
  <li><strong>2．まで</strong> : sampai / batas akhir</li>
  <li><strong>3．今月</strong> : bulan ini</li>
  <li><strong>4．の</strong> : penghubung kata benda</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (30日)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Kongetsu <strong>no (4)</strong> <strong>sanjū-nichi (1)</strong> <strong>made (2)</strong> ni repōto o dashite kudasai.</em> (今月 の ３０ 日 までに レポートを 出してください。)</li>
      <li>Pola tenggat waktu batas akhir penyerahan: <strong>[Batas Waktu/Tanggal] + までに (made ni - paling lambat/sebelum)</strong>.</li>
      <li>Menghubungkan keterangan waktu: **今月の３０日 (tanggal 30 bulan ini)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>３０日 (sanjū-nichi)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan batas akhir (deadline) dan durasi berkelanjutan:<br />• <strong>〜までに (made ni)</strong> = paling lambat / sebelum (tindakan satu kali selesai). Contoh: 5時までに来てください (Tolong datang paling lambat jam 5).<br />• <strong>〜まで (made)</strong> = sampai (tindakan berkelanjutan terus menerus). Contoh: 5時まで待ちます (Menunggu sampai jam 5).</blockquote>`,

  "ltw-743": `<p><strong>【Arti Kalimat】</strong><br />けいこさんは かみが くろ くて すてき な 人 です。<br /><em>(Keiko adalah orang yang rambutnya hitam dan menarik.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．くて</strong> : dan... [bentuk sambung kata sifat-i]</li>
  <li><strong>2．くろ</strong> : hitam [warna / kata benda/kata sifat]</li>
  <li><strong>3．すてき</strong> : menawan / menarik [kata sifat-na] (kata yang tepat)</li>
  <li><strong>4．な</strong> : penanda kata sifat-na sebelum kata benda</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (すてき)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Keiko-san wa kami ga kuro <strong>kute (1)</strong> suteki <strong>na (4)</strong> hito desu.</em> (けいこさんは かみが くろ くて すてき な 人 です。)</li>
      <li>Menyambung kata sifat-i **黒い (hitam)**: coret 'i' ganti <strong>くて (kute)</strong> -> **くろくて (hitam dan...)**.</li>
      <li>Menerangkan kata benda **人 (orang)** dengan kata sifat-na **すてき**: gunakan <strong>な (na)</strong> -> **すてきな人 (orang yang menarik)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>すてき (suteki)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Cara menyambung kata sifat campuran (i-adjective & na-adjective):<br />• Kata sifat pertama berkuasa atas aturan sambungnya. Jika pertama adalah kata sifat-i, gunakan **〜くて**. Jika pertama adalah kata sifat-na, gunakan **〜で**.<br />• Contoh: 黒くて (hitam dan...) -> すてきな人.</blockquote>`,

  "ltw-744": `<p><strong>【Arti Kalimat】</strong><br />この 本は すてる まえに もう いちど 読 みたい です。<br /><em>(Buku ini ingin saya baca sekali lagi sebelum dibuang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．読 みたい</strong> : ingin membaca</li>
  <li><strong>2．まえに</strong> : sebelum</li>
  <li><strong>3．もう いちど</strong> : sekali lagi (kata yang tepat)</li>
  <li><strong>4．すてる</strong> : membuang [bentuk kamus]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (もういちど)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Kono hon wa suteru <strong>mae ni (2)</strong> mō ichido <strong>yomitai (1)</strong> desu.</em> (この 本は すてる まえに もう いちど 読 みたい です。)</li>
      <li>Pola tata bahasa "sebelum": <strong>[Kata Kerja bentuk Kamus] + まえに</strong> -> **すてるまえに (قبل membuang / sebelum membuang)**.</li>
      <li>Keinginan membaca: **読みたいです (ingin membaca)**. Keterangan frekuensi diletakkan di depannya: **もういちど (sekali lagi)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>もう いちど (mō ichido)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Struktur "Sebelum [Kata Kerja]":<br />• <strong>[KK bentuk Kamus] + 前に</strong>.<br />• Contoh: 出かける前に窓を閉めます (Sebelum pergi keluar, menutup jendela).</blockquote>`,

  "ltw-745": `<p><strong>【Arti Kalimat】</strong><br />へやを 出 る 前 に 電気 を けして ください。<br /><em>(Tolong matikan lampu sebelum keluar kamar.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．出 る</strong> : keluar [bentuk kamus]</li>
  <li><strong>2．電気 を</strong> : lampu [diikuti partikel objek] (kata yang tepat)</li>
  <li><strong>3．けして</strong> : mematikan [bentuk Te dari kesu]</li>
  <li><strong>4．前 に</strong> : sebelum</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (電気を)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Heya o deru <strong>mae ni (4)</strong> denki <strong>o (2)</strong> keshite <strong>kudasai (3)</strong>.</em> (へやを 出 る 前 に 電気 を けして ください。)</li>
      <li>Pola waktu: **出る 前に (sebelum keluar)**.</li>
      <li>Aktivitas mematikan lampu: **電気を 消してください (tolong matikan lampu)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>電気を (denki o)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kosakata elektronik rumah tangga penting:<br />• <strong>電気を消す (でんきをけす)</strong> = mematikan lampu.<br />• <strong>電気をつける</strong> = menyalakan lampu.</blockquote>`,

  "ltw-751": `<p><strong>【Arti Kalimat】</strong><br />おさけ を 飲 む と あたま が いたく なります。<br /><em>(Kalau minum sake, kepala menjadi sakit.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．飲 む</strong> : minum [bentuk kamus]</li>
  <li><strong>2．を</strong> : penanda objek langsung</li>
  <li><strong>3．と</strong> : jika / kalau / begitu... (kata yang tepat)</li>
  <li><strong>4．あたま</strong> : kepala</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (と)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Osake <strong>o (2)</strong> <strong>nomu (1)</strong> <strong>to (3)</strong> <strong>atama (4)</strong> ga itaku narimasu.</em> (おさけ を 飲 む と あたま が いたく なります。)</li>
      <li>Pola kalimat pengandaian/syarat alamiah: <strong>[Kata Kerja bentuk Kamus] + と (to)</strong> memiliki makna "jika/begitu... maka pasti...".</li>
      <li>飲 (minum) + <strong>と (kalau)</strong> = kalau minum.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>と (to)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Penggunaan partikel **と** untuk hubungan sebab-akibat objektif/alamiah:<br />• Contoh: 冬になると寒くなります (Kalau masuk musim dingin, menjadi dingin).<br />• Tidak boleh digunakan untuk menyatakan keinginan, ajakan, atau perintah pribadi pembicara di klausa kedua.</blockquote>`,

  "ltw-752": `<p><strong>【Arti Kalimat】</strong><br />あぶない です から、これ を さわらないで ください。<br /><em>(Karena berbahaya, tolong jangan menyentuh ini.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．です</strong> : kopula penegas</li>
  <li><strong>2．あぶない</strong> : berbahaya [kata sifat-i]</li>
  <li><strong>3．から</strong> : karena / sebab (kata yang tepat)</li>
  <li><strong>4．を</strong> : penanda objek langsung</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (から)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Abunai <strong>desu (1)</strong> <strong>kara (3)</strong>, kore <strong>o (4)</strong> sawaranaide kudasai.</em> (あぶない です から、これ を さわらないで ください。)</li>
      <li>Menjelaskan alasan di awal kalimat: **あぶないです (berbahaya)** + <strong>から (karena)</strong>.</li>
      <li>Pola melarang melakukan sesuatu secara halus: **[KK bentuk-Nai] + でください (tolong jangan...)** -> **触らないでください (tolong jangan sentuh)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>から (kara)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Menyatakan alasan dengan **から**:<br />• <strong>[Klausa Alasan (Bentuk Sopan/Biasa)] + から、[Klausa Utama]</strong>.<br />• Contoh: 時間がないですから, 急ぎます (Karena tidak ada waktu, saya bergegas).</blockquote>`,

  "ltw-753": `<p><strong>【Arti Kalimat】</strong><br />としょかんで 本 を かりる とき カード が いります。<br /><em>(Saat meminjam buku di perpustakaan, memerlukan kartu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かりる</strong> : meminjam [bentuk kamus]</li>
  <li><strong>2．とき</strong> : ketika / saat</li>
  <li><strong>3．が</strong> : penanda subjek kebutuhan</li>
  <li><strong>4．カード</strong> : kartu (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (カード)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Toshokan de hon o <strong>kariru (1)</strong> <strong>toki (2)</strong> <strong>kādo (4)</strong> <strong>ga (3)</strong> irimasu.</em> (としょかんで 本 を かりる とき カード が いります。)</li>
      <li>Pola waktu: **借りるとき (saat meminjam)**.</li>
      <li>Kata kerja **要る (いる - iru / memerlukan)** membutuhkan partikel **が (ga)** untuk menandai benda yang dibutuhkan -> **カードが要ります (membutuhkan kartu)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>カード (kādo)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan partikel **が** sebelum kata kerja **要る (いる / memerlukan)**:<br />• <strong>[Benda yang dibutuhkan] + が要る</strong>.<br />• Contoh: パスポートが要ります (Memerlukan paspor).</blockquote>`,

  "ltw-754": `<p><strong>【Arti Kalimat】</strong><br />スポーツ は 体 に いいと おもいます。<br /><em>(Saya pikir olahraga itu baik untuk tubuh.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．は</strong> : penanda topik utama</li>
  <li><strong>2．スポーツ</strong> : olahraga</li>
  <li><strong>3．に</strong> : pada / bagi [penanda arah pengaruh]</li>
  <li><strong>4．体</strong> : tubuh (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (体)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Supōtsu <strong>wa (1)</strong> <strong>karada (4)</strong> <strong>ni (3)</strong> ii to omoimasu.</em> (スポーツ は 体 に いいと おもいます。)</li>
      <li>Topik utama kalimat: **スポーツは (olahraga)**.</li>
      <li>Ungkapan "baik bagi tubuh": **体にいい (karada ni ii)**. Partikel **に** di sini menunjukkan sasaran yang dipengaruhi oleh sifat baik tersebut.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>体 (karada)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Menyatakan efek bagi kesehatan:<br />• Baik untuk tubuh = <strong>体にいい (karada ni ii)</strong>.<br />• Buruk untuk tubuh = <strong>体に悪い (karada ni warui)</strong>.</blockquote>`,

  "ltw-755": `<p><strong>【Arti Kalimat】</strong><br />「おはよう」は 英語 で 何 です か。<br /><em>("Ohayou" dalam bahasa Inggris apa?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．で</strong> : dalam / dengan [penanda alat/bahasa]</li>
  <li><strong>2．何</strong> : apa [kata tanya] (kata yang tepat)</li>
  <li><strong>3．です</strong> : kopula penegas</li>
  <li><strong>4．英語</strong> : bahasa Inggris</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (何)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>"Ohayō" wa eigo <strong>de (1)</strong> <strong>nan (2)</strong> <strong>desu (3)</strong> ka.</em> (「おはよう」は 英語 で 何 です か。)</li>
      <li>Bertanya terjemahan kata dalam bahasa asing menggunakan pola: <strong>[Kata/Frasa] + は + [Bahasa] + で何ですか？</strong>.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>何 (nan)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola menanyakan padanan kata dalam bahasa lain:<br />• <strong>[Kata] + は + [Bahasa] + で何と言いますか？ / 何ですか？</strong>.<br />• Contoh: "Terima kasih" は日本語で何と言いますか？ ("Terima kasih" dalam bahasa Jepang disebut apa?).</blockquote>`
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
