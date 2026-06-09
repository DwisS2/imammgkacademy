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
  "ltw-535": `<p><strong>【Arti Kalimat】</strong><br />日本人 は ごはんの 前 に 「いただきます」と 言 います。それから 食 べます。<br /><em>(Orang Jepang berkata "Itadakimasu" sebelum makan. Setelah itu, mereka makan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．でも</strong> : tetapi (menyatakan pertentangan)</li>
  <li><strong>2．しかし</strong> : namun / tetapi (menyatakan pertentangan formal)</li>
  <li><strong>3．それでは</strong> : kalau begitu / jika demikian</li>
  <li><strong>4．それから</strong> : setelah itu / kemudian (kata penghubung yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (それから)</strong>. Kata penghubung <strong>それから (sorekara)</strong> digunakan untuk menghubungkan dua tindakan yang terjadi secara berurutan kronologis (A terjadi, kemudian B terjadi).</li>
  <li>Pilihan 1 **temu (demo)** dan 2 **shikashi** tidak cocok karena kedua kalimat tidak bertentangan.</li>
  <li>Pilihan 3 **soredewa** digunakan untuk merangkum situasi atau memulai percakapan baru, bukan menghubungkan dua aktivitas fisik yang runtut.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai kata hubung urutan kronologis aktivitas berikut:<br />• <strong>それから (sorekara)</strong> = setelah itu / lalu.<br />• そのあとで (sono ato de) = setelah itu.</blockquote>`,

  "ltw-533": `<p><strong>【Arti Kalimat】</strong><br />きょうしつに だれ も いません。<br /><em>(Tidak ada siapa pun di dalam kelas.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．か</strong> : partikel tanya / ketidakpastian (だれか - seseorang)</li>
  <li><strong>2．も</strong> : partikel penekanan "pun" (penjelas pola negatif - yang tepat)</li>
  <li><strong>3．は</strong> : partikel penanda topik</li>
  <li><strong>4．が</strong> : partikel penanda subjek</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (も)</strong>. Pola tata bahasa <strong>[Kata Tanya] + も + [Kata Kerja Negatif]</strong> digunakan untuk menyatakan peniadaan total (total negation).
    <ul>
      <li>だれ (siapa) + <strong>も (pun)</strong> + いません (tidak ada) = tidak ada siapa pun.</li>
    </ul>
  </li>
  <li>Pilihan 1 **か (ka)** membentuk kata **だれか (dareka - seseorang)**, namun biasanya berpasangan dengan kata kerja positif (misalnya: *dareka imasu ka* - apakah ada seseorang?). Karena kata kerjanya negatif (*imasen*), partikel yang tepat untuk peniadaan total adalah **も**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan pola peniadaan total (negasi total) dasar berikut:<br />• <strong>だれも + negatif</strong> = tidak ada siapa pun.<br />• 何も (なにも) + negatif = tidak ada apa pun.<br />• どこも + negatif = tidak ke mana pun / tidak di mana pun.</blockquote>`,

  "ltw-532": `<p><strong>【Arti Kalimat】</strong><br />時間 が ありませんから、タクシー で 行 きましょう。<br /><em>(Karena tidak ada waktu, mari kita pergi dengan naik taksi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．が</strong> : penanda subjek</li>
  <li><strong>2．で</strong> : dengan / menggunakan [alat/sarana transportasi] (partikel yang tepat)</li>
  <li><strong>3．へ</strong> : ke arah [tujuan spasial]</li>
  <li><strong>4．と</strong> : dengan [penghubung setara/teman penyerta]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (で)</strong>. Partikel <strong>で (de)</strong> memiliki fungsi untuk menunjukkan alat, metode, cara, atau sarana transportasi yang digunakan untuk melakukan suatu aktivitas wira-wiri.
    <ul>
      <li>タクシー (taksi) + <strong>で (dengan/naik)</strong> + 行きましょう (mari pergi).</li>
    </ul>
  </li>
  <li>Pilihan 4 **と (to)** digunakan untuk menyatakan pergi "bersama" (contoh: *tomodachi to iku* - pergi dengan teman), bukan naik kendaraan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan rumus sarana transportasi berikut:<br />• <strong>[Kendaraan] + で + 行く / 来る / 帰る</strong> = Pergi/Datang/Pulang naik [Kendaraan].<br />• Contoh: 電車で行く (pergi naik kereta), 車で来る (datang naik mobil).</blockquote>`,

  "ltw-534": `<p><strong>【Arti Kalimat】</strong><br />スーパーで りんご と パンを 買 いました。<br /><em>(Saya telah membeli apel dan roti di supermarket.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．か</strong> : atau (menyatakan pilihan alternatif)</li>
  <li><strong>2．へ</strong> : ke (penanda arah tujuan)</li>
  <li><strong>3．と</strong> : dan (partikel penghubung kata benda setara - yang tepat)</li>
  <li><strong>4．が</strong> : penanda subjek</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (と)</strong>. Partikel <strong>と (to)</strong> berfungsi untuk menghubungkan kata benda secara setara dan bermakna penggabungan menyeluruh ("dan").
    <ul>
      <li>りんご (apel) + <strong>と (dan)</strong> + パン (roti).</li>
    </ul>
  </li>
  <li>Pilihan 1 **か (ka)** berarti "atau" (hanya membeli salah satu), tetapi konteks kalimat menunjukkan pembelian kedua barang tersebut dibatasi oleh partikel objek **を**. Partikel **と** paling alami untuk menyebut daftar barang konkret yang dibeli bersamaan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perbedaan partikel penyambung kata benda dasar N5:<br />• <strong>[KB 1] と [KB 2]</strong> = KB 1 dan KB 2 (menyebutkan semua benda secara terbatas).<br />• [KB 1] や [KB 2] = KB 1 dan KB 2 (menyebutkan contoh benda dari kelompok besar).</blockquote>`,

  "ltw-531": `<p><strong>【Arti Kalimat】</strong><br />これは 鈴木 さん の かさ です。<br /><em>(Ini adalah payung milik Sdr. Suzuki.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．の</strong> : penanda kepemilikan / modifikasi kata benda (partikel yang tepat)</li>
  <li><strong>2．を</strong> : penanda objek langsung</li>
  <li><strong>3．も</strong> : juga / pun</li>
  <li><strong>4．に</strong> : di / ke / pada / kepada</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (の)</strong>. Partikel <strong>の (no)</strong> digunakan untuk menghubungkan dua kata benda (Kata Benda 1 + の + Kata Benda 2) untuk menyatakan kepemilikan, asal-usul, atau penjelasan detail sifat objek.
    <ul>
      <li>鈴木さん (Sdr. Suzuki) + <strong>の (milik)</strong> + かさ (payung) = Payung milik Sdr. Suzuki.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat struktur modifikasi dasar kata benda Jepang:<br />• <strong>[Pemilik] + の + [Benda]</strong> = Benda milik [Pemilik].<br />• Contoh: わたしの本 (buku saya), 先生の車 (mobil guru).</blockquote>`,

  "ltw-541": `<p><strong>【Arti Kalimat】</strong><br />きのうの えいがは あまり おもしろくなかった ですね。<br /><em>(Film kemarin tidak begitu menarik ya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おもしろい</strong> : menarik (Bentuk Kamus / Positif Kini-Nanti)</li>
  <li><strong>2．おもしろかった</strong> : menarik (Bentuk Lampau Positif)</li>
  <li><strong>3．おもしろくない</strong> : tidak menarik (Bentuk Negatif Kini-Nanti)</li>
  <li><strong>4．おもしろくなかった</strong> : tidak menarik (Bentuk Lampau Negatif - yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (おもしろくなかった)</strong>. Kalimat ini memiliki dua kata kunci tata bahasa penting:
    <ul>
      <li>Keterangan waktu <strong>きのう (kemarin)</strong> yang mewajibkan konjugasi predikat bentuk lampau (*past tense*).</li>
      <li>Keterangan tingkat peniadaan <strong>あまり (tidak begitu / kurang)</strong> yang mewajibkan konjugasi predikat bentuk negatif.</li>
    </ul>
  </li>
  <li>Menggabungkan keduanya: Kata sifat-i おもしろい (menarik) diubah ke bentuk negatif lampau yaitu **おもしろくなかった (omoshirokunatta - tidak begitu menarik [di waktu lampau])**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Keterangan <strong>あまり (amari)</strong> selalu wajib berpasangan dengan bentuk kalimat **negatif**. Konjugasi kata sifat-i lampau negatif:<br />• [Sifat-i] akhiran "-i" dicoret -> ganti dengan <strong>〜くなかった</strong>.<br />• Contoh: おもしろい -> おもしろくなかった (tidak menarik [lampau]).</blockquote>`,

  "ltw-542": `<p><strong>【Arti Kalimat】</strong><br />食べる まえに 手 を あらいましょう。<br /><em>(Sebelum makan mari kita cuci tangan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．食べる まえに</strong> : sebelum makan (pola tata bahasa yang tepat)</li>
  <li><strong>2．食べる ながら</strong> : salah (tata bahasa tidak selaras)</li>
  <li><strong>3．食べた まえに</strong> : salah (menggunakan bentuk lampau yang salah)</li>
  <li><strong>4．食べた ながら</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (食べる まえに)</strong>. Pola tata bahasa untuk menyatakan aktivitas sebelum aktivitas lainnya adalah **[Kata Kerja Bentuk Kamus/Kini] + まえに (mae ni)**.
    <ul>
      <li><strong>食べる (makan - bentuk kamus) + まえに (sebelum)</strong> = Sebelum makan.</li>
    </ul>
  </li>
  <li>Pilihan bentuk lampau *食べた* salah karena pola **〜まえに** secara mutlak menuntut bentuk dasar wacana/kini (dictionary form), bukan bentuk lampau ta-form.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Aturan pembentukan tata bahasa sebelum aktivitas:<br />• <strong>[Kata Kerja Bentuk Kamus] + まえに</strong> = Sebelum melakukan...<br />• Contoh: 寝る前に (sebelum tidur), 日本に行く前に (sebelum pergi ke Jepang).</blockquote>`,

  "ltw-543": `<p><strong>【Arti Kalimat】</strong><br />今日 の 昼 に 食べた ラーメンは とても おいしかったです。<br /><em>(Ramen yang saya makan siang tadi sangat enak.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．食べる</strong> : makan (Bentuk Kamus / Kini-Nanti)</li>
  <li><strong>2．食 べた</strong> : telah makan / dimakan (Bentuk Lampau Biasa - yang tepat)</li>
  <li><strong>3．食べて</strong> : makan (Bentuk Te / penyambung wacana)</li>
  <li><strong>4．食べ</strong> : bentuk stem / penghubung</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (食べた)</strong>. Kalimat ini menggunakan anak kalimat relasi kata sifat (relative clause) untuk menerangkan kata benda **Ramen**.
    <ul>
      <li>Karena aktivitas makan dilakukan pada **今日の昼 (siang tadi - waktu lampau)**, maka kata kerja harus dikonjugasikan ke bentuk lampau kasual (plain past) yaitu <strong>食べた (tabeta)</strong>.</li>
      <li>[今日 の 昼 に 食べた] + ラーメン = Ramen [yang telah dimakan siang hari ini].</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dalam bahasa Jepang, untuk memodifikasi kata benda menggunakan klausa kata kerja lampau, ubah kata kerja ke bentuk biasa lampau (**た-form**) lalu letakkan langsung di depan kata benda tersebut.</blockquote>`,

  "ltw-544": `<p><strong>【Arti Kalimat】</strong><br />わたしの うちは 大きく ありません。<br /><em>(Rumah saya tidak besar.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．大きい</strong> : besar (bentuk kamus / tidak bisa diikuti langsung oleh *arimasen*)</li>
  <li><strong>2．大きな</strong> : besar (bentuk modifikasi nomina khusus)</li>
  <li><strong>3．大きく</strong> : besar [konjugasi negatif] (bentuk yang tepat)</li>
  <li><strong>4．大きいでは</strong> : salah tatabahasa</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (大きく)</strong>. Untuk mengubah kata sifat-i ke bentuk negatif sopan (tidak...), akhiran **〜い (i)** diubah menjadi **〜く (ku)** lalu diikuti oleh kata **ありません (arimasen)** atau **ないです (nai desu)**.
    <ul>
      <li>大い［い］ -> <strong>大きく + ありません</strong> = tidak besar.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus negatif kata sifat-i dasar N5:<br />• Coret huruf **い** terakhir -> gantikan dengan <strong>〜くないです / 〜くありません</strong>.<br />• Contoh: 安い (murah) -> 安くないです (tidak murah).</blockquote>`,

  "ltw-545": `<p><strong>【Arti Kalimat】</strong><br />妹 は 毎朝 ７ 時 に いえ を 出 ます。<br /><em>(Adik perempuan saya keluar rumah setiap pagi jam 7.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．は</strong> : penanda topik</li>
  <li><strong>2．に</strong> : penanda titik waktu / arah tujuan masuk</li>
  <li><strong>3．で</strong> : penanda tempat melakukan aktivitas</li>
  <li><strong>4．を</strong> : penanda titik awal keberangkatan/meninggalkan tempat (partikel yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (を)</strong>. Kata kerja <strong>出る (でる - deru / keluar)</strong> ketika menerangkan tempat asal yang ditinggalkan menggunakan partikel <strong>を (o)</strong> sebagai penanda titik keberangkatan / objek spasial yang dilewati keluar.
    <ul>
      <li>いえ (rumah) + <strong>を (meninggalkan)</strong> + 出ます (keluar).</li>
    </ul>
  </li>
  <li>Pilihan 2 **に (ni)** adalah salah karena partikel **に** berpasangan dengan kata kerja masuk seperti 入る (はいる - hairu) atau mendatangi tempat, bukan keluar dari tempat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai perbedaan partikel gerakan spasial arah vertikal/horisontal berikut:<br />• Masuk ke ruangan = 部屋 <strong>に</strong> 入る (heya ni hairu).<br />• Keluar dari ruangan = 部屋 <strong>を</strong> 出る (heya o deru).</blockquote>`,

  "ltw-551": `<p><strong>【Arti Kalimat】</strong><br />これは 友 だちに もらった とけいです。<br /><em>(Ini adalah jam tangan yang saya dapatkan dari teman.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．もらう</strong> : menerima (Bentuk Kamus - menerangkan kejadian kini/nanti)</li>
  <li><strong>2．もらった</strong> : telah menerima (Bentuk Lampau Biasa - yang tepat)</li>
  <li><strong>3．もらって</strong> : menerima (Bentuk Te)</li>
  <li><strong>4．もらったの</strong> : nominalisasi yang berlebihan di depan kata benda</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (もらった)</strong>. Kalimat ini menggunakan klausa modifikasi kata benda **とけい (jam tangan)**.
    <ul>
      <li>Karena jam tangan tersebut sudah berwujud nyata dan diterima di masa lampau, kata kerja penerimaan harus menggunakan konjugasi lampau biasa (*plain past*) yaitu <strong>もらった (moratta)</strong>.</li>
      <li>[友達に もらった] + 時計 = Jam tangan [yang telah diterima dari teman].</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola hubungan memberi-menerima dasar N5:<br />• <strong>[Pemberi] に + もらう / もらった</strong> = Menerima dari [Pemberi].<br />• Contoh: 先生に本をもらった (menerima buku dari guru).</blockquote>`,

  "ltw-552": `<p><strong>【Arti Kalimat】</strong><br />あの せ の 高 い 人 は わたしの 弟 です。<br /><em>(Orang yang tinggi badannya itu adalah adik laki-laki saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．も</strong> : juga</li>
  <li><strong>2．の</strong> : pengganti partikel subjek 'ga' pada anak kalimat (partikel yang tepat)</li>
  <li><strong>3．と</strong> : dan / dengan</li>
  <li><strong>4．は</strong> : penanda topik</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (の)</strong>. Dalam tata bahasa Jepang, di dalam sebuah **anak kalimat / klausa modifikasi** (relative clause seperti: *se ga takai hito*), partikel subjek **が (ga)** dapat digantikan secara opsional dan alami oleh partikel <strong>の (no)</strong> tanpa merubah arti dasar kalimat.
    <ul>
      <li>Bentuk standar: 背 <strong>が</strong> 高い人 (orang yang tinggi badannya).</li>
      <li>Bentuk modifikasi: 背 <strong>の</strong> 高い人 (orang yang tinggi badannya - lebih kasual/alami).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Aturan substitusi partikel dalam anak kalimat:<br />• Rumus: <strong>[Kata Benda] + が + Kata Sifat/Kata Kerja + [Kata Benda Utama]</strong> dapat diubah menjadi <strong>[Kata Benda] + の + Kata Sifat/Kata Kerja + [Kata Benda Utama]</strong>.<br />• Contoh: 目の青い人 (orang yang matanya biru).</blockquote>`,

  "ltw-553": `<p><strong>【Arti Kalimat】</strong><br />きのうは 雨 でしたが、 今日 は 天気 が よく なりました。<br /><em>(Kemarin hujan, tetapi hari ini cuacanya menjadi cerah/baik.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いい</strong> : baik (Bentuk Kamus - tidak dapat melekat langsung ke *narimashita*)</li>
  <li><strong>2．いいに</strong> : salah</li>
  <li><strong>3．よいに</strong> : salah</li>
  <li><strong>4．よく</strong> : baik [konjugasi adverbial] (bentuk yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (よく)</strong>. Pola perubahan kondisi/sifat menyatakan "menjadi..." adalah **[Kata Sifat-i] berubah akhiran menjadi 〜く (ku) + なる (naru / menjadi)**.
    <ul>
      <li>Kata sifat **いい / よい (ii/yoi - baik)** ketika mengalami konjugasi tata bahasa selalu menggunakan basis kata **よい (yoi)**.</li>
      <li>よ［い］ -> <strong>よく + なりました (menjadi baik/cerah)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hati-hati dengan kata sifat pengecualian <strong>いい (ii)</strong>. Untuk semua jenis konjugasi tatabahasa (negatif, lampau, perubahan kondisi), pakailah bentuk dasarnya yaitu <strong>よい (yoi)</strong>:<br />• Negatif: よくない.<br />• Lampau: よかった.<br />• Menjadi...: <strong>よくなる</strong>.</blockquote>`,

  "ltw-554": `<p><strong>【Arti Kalimat】</strong><br />日本 では ごはんを 食 べる 前 に、 なんと 言 いますか。<br /><em>(Di Jepang, sebelum makan mengucapkan apa?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．なにが</strong> : apa (penanda subjek)</li>
  <li><strong>2．なんで</strong> : mengapa / dengan apa</li>
  <li><strong>3．などか</strong> : salah</li>
  <li><strong>4．なんと</strong> : mengucapkan apa / sebagai apa (pola kalimat yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (なんと)</strong>. Pola tata bahasa untuk kutipan ucapan langsung/tidak langsung adalah **[Ucapan] + と + 言う (to iu / berkata)**.
    <ul>
      <li>Ketika menanyakan isi ucapan tersebut ("berkata apa?"), kata tanya yang digunakan adalah <strong>なんと (nan to - berkata apa / bagaimana mengucapkannya)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat struktur interogatif isi ucapan berikut:<br />• <strong>なんと + 言いますか / 言いましたか</strong> = Mengatakan apa? / Berkata bagaimana?</li>
• Contoh: これは日本語で何と言いますか (ini dalam bahasa Jepang dibilang apa?).</blockquote>`,

  "ltw-555": `<p><strong>【Arti Kalimat】</strong><br />くだものの 中 で なに が いちばん 好 きですか。<br /><em>(Di antara buah-buahan, apa yang paling kamu sukai?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．なん</strong> : apa (bacaan ringkas, biasanya sebelum bunyi d, t, n)</li>
  <li><strong>2．なに</strong> : apa (bacaan lengkap, tepat diletakkan sebelum partikel 'ga')</li>
  <li><strong>3．どっち</strong> : yang mana [di antara dua pilihan] (Kosa kata informal)</li>
  <li><strong>4．どちら</strong> : yang mana [di antara dua pilihan / sopan]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (なに)</strong>. Kata tanya "apa" dibaca <strong>なに (nani)</strong> jika langsung diikuti oleh partikel subjek <strong>が (ga)</strong>.
    <ul>
      <li><strong>なに + が + いちばん好きですか</strong> = apa yang paling disukai?</li>
    </ul>
  </li>
  <li>Pilihan 1 **なん (nan)** dibaca jika berhadapan dengan bunyi huruf t, d, n (contoh: *nan desu ka*), atau counter penggolong.</li>
  <li>Pilihan 3 **どっち** dan 4 **どちら** salah karena pola "di antara kelompok buah-buahan (lebih dari dua pilihan)" menanyakan kategori benda secara umum ("apa"), bukan memilih satu dari dua benda spesifik ("yang mana").</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pahami aturan pemilihan kata tanya "apa":<br />• Diikuti partikel **が (ga)** / **を (o)** = wajib dibaca <strong>なに (nani)</strong>.<br />• Diikuti kosa kata copula **です (desu)** = wajib dibaca <strong>なん (nan)</strong>.</blockquote>`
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
