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
  "ltw-643": `<p><strong>【Arti Kalimat】</strong><br />わたしの 好きな スポーツは サッカーです。<br /><em>(Olahraga yang saya sukai adalah sepak bola.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．好 きだ</strong> : suka [bentuk kasual / akhir kalimat]</li>
  <li><strong>2．好 きで</strong> : suka dan... [bentuk sambung]</li>
  <li><strong>3．好 き</strong> : suka [kata dasar / kasual]</li>
  <li><strong>4．好 きな</strong> : suka [kata sifat-na sebelum kata benda] (pilihan yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (好きな)</strong>.
    <ul>
      <li>Kata <strong>好き (suki)</strong> tergolong dalam **Kata Sifat-na (形容動詞)**.</li>
      <li>Untuk menerangkan kata benda setelahnya secara langsung, yaitu **スポーツ (olahraga)**, kata sifat-na harus menggunakan partikel penyambung <strong>な (na)</strong>.</li>
      <li>好きな スポーツ (olahraga yang disukai).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus menerangkan kata benda dengan kata sifat-na:<br />• <strong>[Kata Sifat-na] + な + [Kata Benda]</strong>.<br />• Contoh: 静かな部屋 (kamar yang tenang), 有名な人 (orang terkenal).</blockquote>`,

  "ltw-644": `<p><strong>【Arti Kalimat】</strong><br />Guru: <em>"Apakah sudah menuliskan nama di buku catatan?"</em><br />Murid: <em>"Mohon maaf. Sekarang akan saya tulis."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．で</strong> : di (tempat berlangsungnya kegiatan aktif)</li>
  <li><strong>2．が</strong> : penanda subjek</li>
  <li><strong>3．に</strong> : pada / di [penanda tempat hasil tulisan menetap] (partikel yang tepat)</li>
  <li><strong>4．から</strong> : dari</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (に)</strong>.
    <ul>
      <li>Kata kerja <strong>書く (かく - kaku / menulis)</strong> ketika digunakan untuk menuangkan informasi ke media fisik (seperti kertas, buku, papan tulis) menggunakan partikel <strong>に (ni)</strong> untuk menunjukkan tempat informasi tersebut menempel/menetap.</li>
      <li>ノート (buku catatan) + <strong>に (pada)</strong> + なまえを書く (menulis nama).</li>
    </ul>
  </li>
  <li>Partikel **で (de)** hanya dipakai jika fokusnya adalah tempat fisik ruang tempat pelaku duduk dan menulis (contoh: 教室で書く = menulis di kelas).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat pasangan partikel untuk tindakan menulis:<br />• Target hasil tempel tulisan = <strong>[Buku/Kertas] + に + 書く</strong>.<br />• Lokasi ruangan pelaku menulis = <strong>[Ruangan/Tempat] + で + 書く</strong>.</blockquote>`,

  "ltw-645": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Tas yang bagus ya. Beli di mana?"</em><br />B: <em>"Tas ini saya beli di department store."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．この</strong> : ini [menerangkan kata benda] (pilihan yang tepat)</li>
  <li><strong>2．あの</strong> : itu [jauh, menerangkan kata benda]</li>
  <li><strong>3．これ</strong> : ini [kata ganti benda mandiri]</li>
  <li><strong>4．あれ</strong> : itu [jauh, kata ganti benda mandiri]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (この)</strong>.
    <ul>
      <li>Bagian rumpang diikuti langsung oleh kata benda <strong>かばん (tas)</strong>.</li>
      <li>Kata tunjuk yang wajib nempel langsung sebelum kata benda adalah kelompok Ko-So-A-Do berakhiran <strong>〜の</strong> (この/その/あの/どの).</li>
      <li>Karena tas tersebut dipegang/dimiliki dekat dengan pembicara B, kata yang tepat adalah <strong>この (kono - ini)</strong>.</li>
    </ul>
  </li>
  <li>Pilihan 3 **これ (kore)** salah karena tidak boleh diikuti kata benda secara langsung (tidak ada "これ かばん").</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan jenis kata tunjuk benda N5:<br />• Diikuti kata benda langsung: <strong>この / その / あの + Kata Benda</strong>.<br />• Berdiri mandiri sebagai subjek/objek: <strong>これ / それ / あれ</strong>.</blockquote>`,

  "ltw-651": `<p><strong>【Arti Kalimat】</strong><br />きょうしつに 入る まえに、コートを ぬぎました。<br /><em>(Sebelum masuk ke ruang kelas, saya melepas mantel.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あとで</strong> : setelah (harus diawali kata kerja bentuk lampau -ta)</li>
  <li><strong>2．あとに</strong> : bentuk tata bahasa yang salah</li>
  <li><strong>3．まえに</strong> : sebelum (pilihan yang tepat)</li>
  <li><strong>4．まえで</strong> : di depan [spasial/lokasi]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (まえに)</strong>.
    <ul>
      <li>Kata kerja sebelum bagian kosong berbentuk kamus biasa non-lampau yaitu <strong>入る (はいる - hairu / masuk)</strong>.</li>
      <li>Pola tata bahasa untuk menyatakan kegiatan sebelum kegiatan lain adalah <strong>[Kata Kerja bentuk Kamus] + まえに (mae ni)</strong>.</li>
      <li>入る (masuk) + <strong>まえに (sebelum)</strong> = sebelum masuk.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus urutan kejadian "sebelum":<br />• <strong>[Kata Kerja bentuk kamus] + まえに</strong>. Contoh: 寝る前に歯を磨く (Sebelum tidur, menggosok gigi).</blockquote>`,

  "ltw-652": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Apakah adik perempuan Anda seorang pelajar?"</em><br />B: <em>"Ya, benar."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．そうです</strong> : ya, benar / begitu (pilihan yang tepat)</li>
  <li><strong>2．そこです</strong> : di sebelah sana</li>
  <li><strong>3．そちらです</strong> : di sebelah sana [sopan]</li>
  <li><strong>4．そうですか</strong> : oh begitu ya? [konfirmasi ketidaktahuan]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (そうです)</strong>.
    <ul>
      <li>Untuk mengiyakan atau membenarkan suatu pertanyaan predikat kata benda (seperti "Apakah pelajar?"), jawaban singkat positif yang alami adalah <strong>はい、そうです (Hai, sō desu - Ya, benar)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan pasangan konfirmasi berikut:<br />• Ya, benar = <strong>はい、そうです (Hai, sō desu)</strong>.<br />• Bukan, salah = <strong>いいえ、ちがいます (Iie, chigaimasu)</strong>.</blockquote>`,

  "ltw-653": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Tolong beri apel 3 buah dan jeruk 5 buah."</em><br />B: <em>"Baik. Total semuanya 680 yen."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．が</strong> : penanda subjek</li>
  <li><strong>2．を</strong> : penanda objek</li>
  <li><strong>3．に</strong> : pada / di</li>
  <li><strong>4．で</strong> : dengan / total batas jumlah (partikel yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (で)</strong>.
    <ul>
      <li>Kata <strong>ぜんぶ (zenbu)</strong> berarti "semua" atau "seluruhnya".</li>
      <li>Partikel <strong>で (de)</strong> di sini berfungsi menunjukkan batas total kuantitas, harga, atau jumlah (batasan komparatif).</li>
      <li>ぜんぶ (semua) + <strong>で (untuk total)</strong> = secara keseluruhan / totalnya.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan partikel **で** saat berbelanja atau menghitung total barang:<br />• <strong>全部でいくらですか？ (zenbu de ikura desu ka?)</strong> = Total semuanya berapa?<br />• <strong>三人でいきます (sannin de ikimasu)</strong> = Pergi bertiga (total pelaku 3 orang).</blockquote>`,

  "ltw-654": `<p><strong>【Arti Kalimat】</strong><br />今日 は 雨 ですから、かさを 持 って 出 かけました。<br /><em>(Karena hari ini hujan, saya pergi keluar dengan membawa payung.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．持 つ</strong> : membawa [bentuk kamus]</li>
  <li><strong>2．持 って</strong> : membawa [bentuk Te untuk keadaan penyerta] (kata yang tepat)</li>
  <li><strong>3．持 たないで</strong> : tanpa membawa</li>
  <li><strong>4．持 ちて</strong> : bentukan salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (持って)</strong>.
    <ul>
      <li>Karena kondisi cuaca hujan (**雨ですから**), secara logis payung harus dibawa. Jadi pilihan "持たないで" (tanpa membawa) gugur secara arti kontekstual.</li>
      <li>Bentuk-Te dari kata kerja <strong>持つ (もつ - motsu / membawa)</strong> adalah <strong>持って (motte)</strong>, yang berfungsi menyatakan keadaan penyerta saat melakukan tindakan utama (**出かけました - pergi keluar**).</li>
      <li>かさを持って 出かけました (Pergi keluar dengan membawa payung).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Fungsi Bentuk-Te sebagai kondisi penyerta (manner of action):<br />• <strong>[KB] + を持って + KK Gerakan</strong> = Pergi/datang dengan membawa [KB].<br />• Contoh: 鞄を持って会社に行きます (Pergi ke kantor dengan membawa tas).</blockquote>`,

  "ltw-655": `<p><strong>【Arti Kalimat】</strong><br />(Di sekolah)<br />A: <em>"Apakah sdr. Ou masih ada?"</em><br />B: <em>"Tidak, dia sudah pulang lho."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．います</strong> : ada</li>
  <li><strong>2．いました</strong> : telah ada</li>
  <li><strong>3．帰 ります</strong> : akan pulang</li>
  <li><strong>4．帰 りました</strong> : telah pulang (pilihan yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (帰りました)</strong>.
    <ul>
      <li>Jawaban B diawali kata **いいえ (tidak)**, yang berarti sdr. Ou sudah tidak ada lagi di sekolah.</li>
      <li>Kehadiran kata keterangan <strong>もう (mō - sudah)</strong> mewajibkan predikat berbentuk lampau karena aksi tersebut telah selesai terjadi.</li>
      <li>もう <strong>帰りました</strong> (sudah pulang).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pasangan kata keterangan dan bentuk kalimat lampau:<br />• <strong>もう + [Kata Kerja bentuk-Ta / lampau]</strong> = Sudah... (tindakan selesai dilakukan).<br />• Contoh: もうご飯を食べました (Sudah makan nasi).</blockquote>`,

  "ltw-661": `<p><strong>【Arti Kalimat】</strong><br />かばんの 中 に 本 や えんぴつ などが あります。<br /><em>(Di dalam tas ada barang-barang seperti buku, pensil, dan lain-lain.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．などが</strong> : dan lain-lain [diikuti partikel subjek]</li>
  <li><strong>2．本 や</strong> : buku dan...</li>
  <li><strong>3．中 に</strong> : di dalam</li>
  <li><strong>4．えんぴつ</strong> : pensil (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (えんぴつ)</strong>.
    <ul>
      <li>Susunan kalimat keberadaan barang yang teratur: <em>Kaban no <strong>naka ni (3)</strong> <strong>hon ya (2)</strong> <strong>enpitsu (4)</strong> <strong>nado ga (1)</strong> arimasu.</em> (かばんの 中に 本や えんぴつ などが あります。)</li>
      <li>Pola tata bahasa untuk menyebutkan contoh barang: **[KB 1] や [KB 2] など があります**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu **えんぴつ** (pensil).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Struktur daftar contoh keberadaan benda:<br />• <strong>[Tempat] + に + [KB 1] + や + [KB 2] + などが + あります</strong>.<br />• Contoh: 机の上にノートやペンなどがあります (Di atas meja ada barang seperti buku catatan, pulpen, dll).</blockquote>`,

  "ltw-662": `<p><strong>【Arti Kalimat】</strong><br />テレビを 見 ながら ごはんを 食 べ ないで ください。<br /><em>(Tolong jangan makan nasi sambil menonton televisi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ごはんを</strong> : nasi [diikuti partikel objek] (kata yang tepat)</li>
  <li><strong>2．ながら</strong> : sambil</li>
  <li><strong>3．食 べ</strong> : makan [bentuk masu tanpa masu]</li>
  <li><strong>4．見</strong> : menonton [bentuk masu tanpa masu]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (ごはんを)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Terebi o <strong>mi (4)</strong> <strong>nagara (2)</strong> <strong>gohan o (1)</strong> <strong>tabe (3)</strong> naide kudasai.</em> (テレビを 見 ながら ごはんを 食べ ないで ください。)</li>
      <li>Pola tata bahasa **〜ながら (nagara - sambil)** diletakkan setelah Kata Kerja 1 bentuk-masu (tanpa masu). Jadi: **見 (mi - menonton)** + **ながら (sambil)**.</li>
      <li>Tindakan utama yang dilarang berada di akhir: **ごはんを 食べないでください** (tolong jangan makan nasi).</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu **ごはんを**.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus menyambung aktivitas "sambil":<br />• <strong>[KK 1 bentuk masu (buang masu)] + ながら + [KK 2 (aktivitas utama)]</strong>.<br />• Contoh: 音楽を聞きながら勉強します (Belajar sambil mendengarkan musik).</blockquote>`,

  "ltw-663": `<p><strong>【Arti Kalimat】</strong><br />ギターは ひけますが、ピアノ は じょうず じゃ ない です。<br /><em>(Saya bisa bermain gitar, tetapi tidak mahir bermain piano.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．は</strong> : penanda topik utama</li>
  <li><strong>2．じゃ</strong> : partikel negatif penyambung (kata yang tepat)</li>
  <li><strong>3．ない</strong> : tidak / bukan</li>
  <li><strong>4．じょうず</strong> : mahir / pandai</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (じゃ)</strong>.
    <ul>
      <li>Susunan kalimat perbandingan negatif yang tepat: <em>Gitā wa hikemasu ga, piano <strong>wa (1)</strong> <strong>jōzu (4)</strong> <strong>ja (2)</strong> <strong>nai (3)</strong> desu.</em> (ギターは ひけますが、ピアノ は じょうず じゃ ない です。)</li>
      <li>**上手 (じょうず - jōzu / mahir)** adalah kata sifat-na. Bentuk negatif kasual/sopan darinya adalah **じょうず じゃないです** atau **じょうず じゃありません**.</li>
      <li>Letak bintang berada di posisi kata ketiga, yaitu **じゃ**.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Negasi kata sifat-na dan kata benda:<br />• Positif: [KS-na/KB] です. Contoh: 上手です (mahir).<br />• Negatif: [KS-na/KB] <strong>じゃないです / じゃありません</strong>. Contoh: 上手じゃないです (tidak mahir).</blockquote>`,

  "ltw-664": `<p><strong>【Arti Kalimat】</strong><br />兄 は います が 弟 は いません。<br /><em>(Kakak laki-laki ada, tetapi adik laki-laki tidak ada.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．が</strong> : tetapi / penanda kontras</li>
  <li><strong>2．弟 は</strong> : adik laki-laki [penanda topik kontras] (kata yang tepat)</li>
  <li><strong>3．います</strong> : ada [untuk benda hidup]</li>
  <li><strong>4．いません</strong> : tidak ada [untuk benda hidup]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (弟は)</strong>.
    <ul>
      <li>Kalimat membandingkan keberadaan dua orang saudara secara kontras: kakak laki-laki (**兄**) dan adik laki-laki (**弟**).</li>
      <li>Susunan kalimat: <em>Ani wa <strong>imasu (3)</strong> <strong>ga (1)</strong> <strong>otōto wa (2)</strong> <strong>imasen (4)</strong>.</em> (兄は いますが 弟は いません。)</li>
      <li>Letak bintang berada di posisi kata ketiga, yaitu **弟は**.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan partikel **は (wa)** di kedua subjek untuk membandingkan dua hal yang bertolak belakang:<br />• <strong>[A] は ありますが、 [B] は ありません</strong>.<br />• Contoh: ひらがなは書けますが、漢字は書けません (Bisa menulis hiragana, tetapi tidak bisa menulis kanji).</blockquote>`,

  "ltw-665": `<p><strong>【Arti Kalimat】</strong><br />○○○デパートの となりの ビル が としょかん です。<br /><em>(Gedung di sebelah department store OO adalah perpustakaan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．としょかん</strong> : perpustakaan</li>
  <li><strong>2．ビル</strong> : gedung</li>
  <li><strong>3．となりの</strong> : di sebelah</li>
  <li><strong>4．が</strong> : penanda subjek (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (が)</strong>.
    <ul>
      <li>Susunan subjek panjang yang diterangkan: <em>OO depāto no <strong>tonari no (3)</strong> <strong>biru (2)</strong> <strong>ga (4)</strong> <strong>toshokan (1)</strong> desu.</em> (デパートの となりの ビル が としょかん です。)</li>
      <li>Subjek kalimat utamanya adalah **ビル (gedung)**. Partikel yang menandai subjek di depan predikat penegas kata benda adalah <strong>が (ga)</strong>.</li>
      <li>Letak bintang berada di posisi kata ketiga, yaitu **が**.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Penggunaan partikel **の** beruntun untuk memperjelas kepemilikan ruang:<br />• <strong>[Tempat A] + の + [Hubungan Ruang] + の + [Benda B]</strong> = [Benda B] yang berada di sebelah/dalam/depan [Tempat A].<br />• Contoh: 学校の前の本屋 (Toko buku di depan sekolah).</blockquote>`,

  "ltw-671": `<p><strong>【Arti Kalimat】</strong><br />兄 は 毎日 、 学校 で サッカー の れんしゅう を して います。<br /><em>(Kakak laki-laki saya berlatih sepak bola di sekolah setiap hari.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．を</strong> : penanda objek langsung</li>
  <li><strong>2．れんしゅう</strong> : latihan (kata yang tepat)</li>
  <li><strong>3．の</strong> : penghubung kata benda</li>
  <li><strong>4．サッカー</strong> : sepak bola</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (れんしゅう)</strong>.
    <ul>
      <li>Susunan kalimat objek gabungan yang logis: <em>Ani wa mainichi, gakkō de <strong>sakkā (4)</strong> <strong>no (3)</strong> <strong>renshū (2)</strong> <strong>o (1)</strong> shite imasu.</em> (サッカー の れんしゅう を して います。)</li>
      <li>Kata benda **サッカー (sepak bola)** dan **れんしゅう (latihan)** digabungkan menggunakan partikel **の**, menjadi **サッカーのれんしゅう (latihan sepak bola)**.</li>
      <li>Seluruh frasa tersebut dijadikan objek dari kata kerja **しています** dengan partikel **を**.</li>
      <li>Letak bintang berada di posisi kata ketiga, yaitu **れんしゅう**.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus menyambung topik olahraga dan latihan/pertandingan:<br />• <strong>[Nama Olahraga] + の + 練習/試合 + をする</strong> = berlatih/bertanding [olahraga].<br />• Contoh: テニスの練習をする (latihan tenis), 野球の試合をする (tanding bisbol).</blockquote>`,

  "ltw-672": `<p><strong>【Arti Kalimat】</strong><br />これは 姉 が たんじょう 日 に くれた ワンピースです。<br /><em>(Ini adalah gaun terusan [one-piece] yang diberikan kakak perempuan pada hari ulang tahun.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．たんじょう 日</strong> : hari ulang tahun</li>
  <li><strong>2．が</strong> : penanda subjek</li>
  <li><strong>3．に</strong> : pada [penanda waktu ulang tahun] (kata yang tepat)</li>
  <li><strong>4．くれた</strong> : telah memberi [kepada saya / pihak pembicara]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (に)</strong>.
    <ul>
      <li>Susunan anak kalimat relatif yang tepat: <em>Kore wa ane <strong>ga (2)</strong> <strong>tanjōbi (1)</strong> <strong>ni (3)</strong> <strong>kureta (4)</strong> wanpīsu desu.</em> (これは 姉 が たんじょう日 に くれた ワンピースです。)</li>
      <li>Kakak perempuan (**姉が**) memberi (**くれた**) gaun kepada saya pada hari ulang tahun. Penunjuk titik waktu kejadian tersebut ditandai partikel **に (ni)** -> **たんじょう日に**.</li>
      <li>Letak bintang berada di posisi kata ketiga, yaitu **に**.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata kerja memberi khusus untuk pembicara:<br />• <strong>[Pemberi] + が + [Penerima (saya)] + に + [Benda] + をくれる</strong> = [Pemberi] memberikan [Benda] kepada saya.<br />• Contoh: 友達がプレゼントをくれた (Teman memberi hadiah kepada saya).</blockquote>`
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
