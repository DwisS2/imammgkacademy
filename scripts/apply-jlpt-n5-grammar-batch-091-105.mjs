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
  "ltw-703": `<p><strong>【Arti Kalimat】</strong><br />日本語 で てがみ を 書 きます。<br /><em>(Saya menulis surat dengan [menggunakan] bahasa Jepang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．てがみ</strong> : surat [kata benda]</li>
  <li><strong>2．書 きます</strong> : menulis</li>
  <li><strong>3．で</strong> : dengan / menggunakan [partikel penanda sarana/alat]</li>
  <li><strong>4．を</strong> : penanda objek langsung (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (を)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Nihongo <strong>de (3)</strong> <strong>tegami (1)</strong> <strong>o (4)</strong> <strong>kakimasu (2)</strong>.</em> (日本語 で てがみ を 書 きます。)</li>
      <li>Bahasa Jepang digunakan sebagai alat/sarana penulisan surat, sehingga ditandai dengan partikel **で (de)**.</li>
      <li>Surat (**てがみ**) berkedudukan sebagai objek langsung dari kata kerja transitif **書きます (menulis)**, sehingga ditandai partikel **を (o)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>を (o)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan sarana bahasa dan objek tulisan:<br />• <strong>[Bahasa] + で + [KB] + を書く</strong> = menulis [KB] dengan bahasa [Bahasa].<br />• Contoh: 英語で日記を書きます (menulis buku harian dalam bahasa Inggris).</blockquote>`,

  "ltw-704": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Apakah Anda sudah mengerjakan pekerjaan rumah?"</em><br />B: <em>"Tidak, belum."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しました</strong> : telah melakukan (kata yang tepat)</li>
  <li><strong>2．を</strong> : penanda objek langsung</li>
  <li><strong>3．か</strong> : partikel tanya</li>
  <li><strong>4．もう</strong> : sudah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (しました)</strong>.
    <ul>
      <li>Susunan kalimat tanya yang tepat adalah: <em>A: "Shukudai <strong>o (2)</strong> <strong>mō (4)</strong> <strong>shimashita (1)</strong> <strong>ka (3)</strong>?"</em> (しゅくだい を もう しました か。)</li>
      <li>Pola menanyakan penyelesaian suatu aktivitas menggunakan kata keterangan <strong>もう (mō - sudah)</strong> diikuti dengan kata kerja bentuk lampau positif <strong>しました (shimashita - telah melakukan)</strong>.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>しました (shimashita)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola tanya jawab "sudah/belum":<br />• Tanya: <strong>もう + [KK bentuk lampau-Ta] + か？</strong> (Apakah sudah...?).<br />• Jawab Positif: はい、もう [KK bentuk lampau-Ta] です.<br />• Jawab Negatif: <strong>いいえ、まだです</strong> (Belum).</blockquote>`,

  "ltw-705": `<p><strong>【Arti Kalimat】</strong><br />まいばん わたし は ９ 時 に ねます。<br /><em>(Setiap malam saya tidur jam 9.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．９ 時</strong> : jam 9</li>
  <li><strong>2．に</strong> : pada [penanda titik waktu spesifik] (kata yang tepat)</li>
  <li><strong>3．は</strong> : penanda topik utama</li>
  <li><strong>4．ねます</strong> : tidur</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (に)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Maiban watashi <strong>wa (3)</strong> <strong>kuji (1)</strong> <strong>ni (2)</strong> <strong>nemasu (4)</strong>.</em> (まいばん わたし は ９ 時 に ねます。)</li>
      <li>Topik kalimat adalah saya (**わたしは**).</li>
      <li>Titik waktu spesifik jam 9 (**９時**) wajib diikuti partikel penanda waktu <strong>に (ni)</strong> sebelum kata kerja **ねます (tidur)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>に (ni)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat rumus susunan waktu harian:<br />• <strong>[Waktu Rutin/Relatif] + [Subjek] + は + [Waktu Spesifik] + に + [KK]</strong>.<br />• Contoh: 毎朝私は7時に起きます (Setiap pagi saya bangun jam 7).</blockquote>`,

  "ltw-711": `<p><strong>【Arti Kalimat】</strong><br />学校 は スーパー と ゆうびんきょく の あいだ に あります。<br /><em>(Sekolah ada di antara supermarket dan kantor pos.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．の</strong> : penghubung kata benda (kata yang tepat)</li>
  <li><strong>2．あいだ</strong> : antara</li>
  <li><strong>3．と</strong> : dan [penghubung setara]</li>
  <li><strong>4．ゆうびんきょく</strong> : kantor pos</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (の)</strong>.
    <ul>
      <li>Susunan kalimat posisi yang tepat adalah: <em>Gakkō wa sūpā <strong>to (3)</strong> <strong>yūbinkyoku (4)</strong> <strong>no (1)</strong> <strong>aida (2)</strong> ni arimasu.</em> (学校 は スーパー と ゆうびんきょく の あいだ に あります。)</li>
      <li>Pola menunjukkan letak di antara dua benda: <strong>[Benda A] + と + [Benda B] + の + あいだ (antara)</strong>.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>の (no)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Struktur "di antara dua objek":<br />• <strong>[KB A] + と + [KB B] + の間（あいだ）</strong> = Di antara A dan B.<br />• Contoh: AさんとBさんの間にCさんがいます (Di antara Sdr. A dan Sdr. B ada Sdr. C).</blockquote>`,

  "ltw-712": `<p><strong>【Arti Kalimat】</strong><br />わたしは １か 月 に ３ 回 スーパー へ 行 きます。<br /><em>(Saya pergi ke supermarket 3 kali dalam sebulan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．スーパー</strong> : supermarket (kata yang tepat)</li>
  <li><strong>2．に</strong> : per / dalam [penanda rentang frekuensi]</li>
  <li><strong>3．へ</strong> : ke arah [penanda tujuan perpindahan]</li>
  <li><strong>4．３ 回</strong> : 3 kali [jumlah frekuensi]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (スーパー)</strong>.
    <ul>
      <li>Susunan kalimat frekuensi tujuan yang tepat: <em>Watashi wa ikkagetsu <strong>ni (2)</strong> <strong>sankai (4)</strong> <strong>sūpā (1)</strong> <strong>he (3)</strong> ikimasu.</em> (わたしは １か 月 に ３ 回 スーパー へ 行 きます。)</li>
      <li>Pola dasar frekuensi tindakan: **[Rentang Waktu] + に + [Frekuensi] + [Aktivitas]**. Jadi: **１か月に３回 (3 kali sebulan)**.</li>
      <li>Tujuan gerakan pergi ditandai partikel **へ (he)** setelah kata benda tempat -> **スーパーへ 行きます (pergi ke supermarket)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>スーパー (sūpā)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Susunan kalimat frekuensi dengan arah perpindahan:<br />• <strong>[Rentang Waktu] + に + [Frekuensi] + [Tempat] + へ/に + 行く</strong>.<br />• Contoh: 一年に一回日本へ行きます (Pergi ke Jepang sekali dalam setahun).</blockquote>`,

  "ltw-713": `<p><strong>【Arti Kalimat】</strong><br />パソコン は テレビ より かるい です。<br /><em>(Laptop lebih ringan daripada televisi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かるい</strong> : ringan [kata sifat-i] (kata yang tepat)</li>
  <li><strong>2．より</strong> : daripada [penanda perbandingan]</li>
  <li><strong>3．です</strong> : kopula penegas sopan</li>
  <li><strong>4．テレビ</strong> : televisi</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (かるい)</strong>.
    <ul>
      <li>Susunan kalimat perbandingan yang tepat adalah: <em>Pasokon wa terebi <strong>yori (2)</strong> <strong>karui (1)</strong> <strong>desu (3)</strong>.</em> (パソコン は テレビ より かるい です。)</li>
      <li>Pola tata bahasa perbandingan benda: <strong>[KB A] + は + [KB B] + より + [Kata Sifat] desu</strong> (A lebih [Kata Sifat] daripada B).</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>かるい (karui)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus perbandingan dasar bahasa Jepang:<br />• <strong>[Benda A] は [Benda B] より [Kata Sifat] desu</strong> = Benda A lebih... daripada Benda B.<br />• Contoh: 日本語は英語より難しいです (Bahasa Jepang lebih sulit daripada bahasa Inggris).</blockquote>`,

  "ltw-715": `<p><strong>【Arti Kalimat】</strong><br />海 へ およぎ に 行 きます。<br /><em>(Saya pergi ke laut untuk berenang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．行 き</strong> : pergi [bentuk masu]</li>
  <li><strong>2．およぎ</strong> : berenang [bentuk masu tanpa masu]</li>
  <li><strong>3．に</strong> : untuk [penanda tujuan aktivitas] (kata yang tepat)</li>
  <li><strong>4．へ</strong> : ke arah [penanda tujuan tempat]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (に)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Umi <strong>he (4)</strong> <strong>oyogi (2)</strong> <strong>ni (3)</strong> <strong>iki (1)</strong> masu.</em> (海 へ およぎ に 行 きます。)</li>
      <li>Arah perpindahan laut ditandai partikel **へ** -> **海へ (ke laut)**.</li>
      <li>Pola menyatakan tujuan pergi: <strong>[KK bentuk masu (buang masu)] + に + 行く</strong>.</li>
      <li>およぐ (berenang) -> **およぎ** + **に (untuk)** + **行きます (pergi)** = pergi untuk berenang.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>に (ni)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus tujuan pergi/datang/pulang:<br />• <strong>[Kata Kerja bentuk masu (buang masu)] + に + 行く / 来る / 帰る</strong> = Pergi / datang / pulang untuk melakukan...<br />• Contoh: 買い物をしに行きます (Pergi untuk berbelanja).</blockquote>`,

  "ltw-721": `<p><strong>【Arti Kalimat】</strong><br />うちから 駅 まで バスで 行 って ちかてつに のりかえ ます。<br /><em>(Dari rumah sampai stasiun, saya pergi menggunakan bus lalu transit ke kereta bawah tanah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．のりかえ</strong> : transit / transfer kendaraan [kata kerja]</li>
  <li><strong>2．行 って</strong> : pergi [bentuk Te dari iku]</li>
  <li><strong>3．ちかてつに</strong> : ke kereta bawah tanah [KB + partikel] (kata yang tepat)</li>
  <li><strong>4．バスで</strong> : dengan bus</li>
</ul>
<p><strong>•【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (ちかてつに)</strong>.
    <ul>
      <li>Susunan kalimat urutan kegiatan yang tepat: <em>Uchi kara eki made basu <strong>de (4)</strong> <strong>itte (2)</strong> <strong>chikatetsu ni (3)</strong> <strong>norikae (1)</strong> masu.</em> (うちから 駅 まで バスで 行 って ちかてつに のりかえ ます。)</li>
      <li>Aksi transit ke kereta bawah tanah memerlukan partikel target naik **に (ni)** -> **ちかてつに のりかえます (transit ke kereta bawah tanah)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>ちかてつに (chikatetsu ni)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pemberhentian/transit kendaraan menggunakan kata kerja **乗り換える (のりかえる)**:<br />• <strong>[Kendaraan baru] + に乗り換える</strong> = Transit/pindah naik ke [Kendaraan baru].<br />• Contoh: 新宿駅でJR線に乗り換えます (Transit ke jalur JR di stasiun Shinjuku).</blockquote>`,

  "ltw-722": `<p><strong>【Arti Kalimat】</strong><br />この 駅 から しんかんせん に のります。<br /><em>(Saya naik shinkansen dari stasiun ini.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．に</strong> : pada / di [penanda target masuk naik] (kata yang tepat)</li>
  <li><strong>2．から</strong> : dari [titik tolak mula]</li>
  <li><strong>3．しんかんせん</strong> : shinkansen / kereta cepat</li>
  <li><strong>4．のります</strong> : naik kendaraan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (に)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Kono eki <strong>kara (2)</strong> <strong>shinkansen (3)</strong> <strong>ni (1)</strong> <strong>norimasu (4)</strong>.</em> (この 駅 から しんかんせん に のります。)</li>
      <li>Titik awal naik shinkansen adalah stasiun ini ditandai partikel **から (dari)**.</li>
      <li>Kata kerja <strong>乗る (のる - noru / naik kendaraan)</strong> wajib mengambil partikel target masuk <strong>に (ni)</strong> setelah nama kendaraannya.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>に (ni)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan pasangan kata kerja naik kendaraan:<br />• <strong>[Kendaraan] + に乗る (ni noru)</strong> = naik [Kendaraan]. Contoh: バスに乗る (naik bus).<br />• <strong>[Kendaraan] + を降りる (o oriru)</strong> = turun dari [Kendaraan]. Contoh: 電車を降りる (turun dari kereta).</blockquote>`,

  "ltw-723": `<p><strong>【Arti Kalimat】</strong><br />テスト の まえ に、 友 だちに ノートを かります。<br /><em>(Sebelum ujian, saya meminjam buku catatan kepada teman.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．まえ</strong> : sebelum (kata yang tepat)</li>
  <li><strong>2．に</strong> : pada [penanda waktu]</li>
  <li><strong>3．の</strong> : penghubung kata benda</li>
  <li><strong>4．テスト</strong> : ujian / tes</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (まえ)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Tesuto <strong>no (3)</strong> <strong>mae (1)</strong> <strong>ni (2)</strong>, tomodachi ni nōto o karimasu.</em> (テスト の まえ に、 友 だちに ノートを かります。)</li>
      <li>Pola tata bahasa untuk menyatakan "sebelum" menggunakan kata benda: <strong>[Kata Benda] + の + まえに (mae ni)</strong>. Jadi: **テスト の まえ に**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>まえ (mae)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Menyatakan "sebelum" berdasarkan kelas kata:<br />• Kata Benda: <strong>[KB] + の前に</strong>. Contoh: 食事の前に (Sebelum makan).<br />• Kata Kerja: <strong>[KK bentuk Kamus] + 前に</strong>. Contoh: 食べる前に (Sebelum makan).</blockquote>`,

  "ltw-724": `<p><strong>【Arti Kalimat】</strong><br />この 店は げんきん で はらって ください。<br /><em>(Di toko ini, silakan membayar dengan uang tunai.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ください</strong> : tolong / silakan</li>
  <li><strong>2．げんきん</strong> : uang tunai</li>
  <li><strong>3．はらって</strong> : membayar [bentuk Te dari harau] (kata yang tepat)</li>
  <li><strong>4．で</strong> : dengan [sarana/cara]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (はらって)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Kono mise wa genkin <strong>de (4)</strong> <strong>haratte (3)</strong> <strong>kudasai (1)</strong>.</em> (この 店は げんきん で はらって ください。)</li>
      <li>Alat pembayaran berupa uang tunai ditandai partikel **で (de)** -> **げんきんで (dengan uang tunai)**.</li>
      <li>Permintaan tolong secara sopan dibentuk dari <strong>[Kata Kerja bentuk Te] + ください (kudasai)</strong>.</li>
      <li>払う (membayar) -> **はらって** + **ください** = silakan bayar.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>はらって (haratte)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Frasa berguna saat bertransaksi kasir di Jepang:<br />• <strong>カードで払います (kādo de haraimasu)</strong> = Membayar dengan kartu.<br />• <strong>現金で払います (genkin de haraimasu)</strong> = Membayar dengan uang tunai.</blockquote>`,

  "ltw-725": `<p><strong>【Arti Kalimat】</strong><br />わたしの しゅみは ピアノ を ひku こと です。<br /><em>(Hobi saya adalah bermain [memetik/menekan tuts] piano.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．を</strong> : penanda objek langsung</li>
  <li><strong>2．ひく</strong> : bermain [instrumen petik/tuts] (kata yang tepat)</li>
  <li><strong>3．こと</strong> : hal / nominalisasi klausa</li>
  <li><strong>4．ピアノ</strong> : piano</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (ひく)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Watashi no shumi wa piano <strong>o (1)</strong> <strong>hiku (2)</strong> <strong>koto (3)</strong> desu.</em> (わたしの しゅみは ピアノ を ひく こと です。)</li>
      <li>Aksi memainkan piano: **ピアノをひく (piano o hiku)**.</li>
      <li>Menyatakan hobi berupa aktivitas kata kerja, klausa kerja tersebut harus dirubah menjadi kata benda (nominalisasi) dengan pola: <strong>[Kata Kerja bentuk Kamus] + こと (koto)</strong>.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>ひく (hiku)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus menyatakan hobi secara spesifik:<br />• <strong>私の趣味は + [KK Kamus] + ことです</strong> = Hobi saya adalah [melakukan KK].<br />• Contoh: 私の趣味は映画を見ることです (Hobi saya adalah menonton film).</blockquote>`,

  "ltw-766": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Apakah Anda bisa membaca kanji?"</em><br />B: <em>"Tidak, saya tidak bisa."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．が</strong> : penanda subjek kemampuan</li>
  <li><strong>2．こと</strong> : hal / nominalisasi (kata yang tepat)</li>
  <li><strong>3．読 む</strong> : membaca [bentuk kamus]</li>
  <li><strong>4．を</strong> : penanda objek langsung</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (こと)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>A: "Kanji <strong>o (4)</strong> <strong>yomu (3)</strong> <strong>koto (2)</strong> <strong>ga (1)</strong> dekimasu ka."</em> (漢字 を 読 む こと が できますか。)</li>
      <li>Pola menyatakan kemampuan melakukan aktivitas kata kerja: <strong>[Kata Kerja bentuk Kamus] + ことが できます (bisa melakukan...)</strong>.</li>
      <li>Membaca kanji: **漢字を 読む (kanji o yomu)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>こと (koto)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola menyatakan kemampuan dasar N5:<br />• <strong>[KK bentuk Kamus] + ことが できます</strong> = Bisa melakukan [KK].<br />• Contoh: 日本語を話すことができます (Bisa berbicara bahasa Jepang).</blockquote>`,

  "ltw-774": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Saat menghafalkan kanji baru, apa yang Anda lakukan?"</em><br />B: <em>"Saya berlatih dengan menulisnya berkali-kali."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．漢字 を</strong> : kanji [diikuti partikel objek]</li>
  <li><strong>2．あたらしい</strong> : baru [kata sifat-i]</li>
  <li><strong>3．おぼえる</strong> : menghafal (kata yang tepat)</li>
  <li><strong>4．とき</strong> : ketika / saat</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (おぼえる)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>A: "Atarashii <strong>kanji o (1)</strong> <strong>oboeru (3)</strong> <strong>toki (4)</strong> dō shimasu ka."</em> (あたらしい 漢字 を おぼえる とき どうしますか。)</li>
      <li>Pola menyatakan keterangan waktu peristiwa: <strong>[Kata Kerja bentuk Kamus] + とき (toki)</strong> -> **おぼえるとき (saat menghafalkan)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>おぼえる (oboeru)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hubungan kata sifat, kata benda, dan kata kerja dalam klausa waktu:<br />• <strong>[KS] + [KB] + を + [KK bentuk kamus] + とき</strong> = Saat [KK] [KB] yang [KS].<br />• Contoh: 美味しい料理を食べるとき (Saat makan hidangan yang enak).</blockquote>`,

  "ltw-777": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Apa yang Anda lakukan saat hari Minggu hujan?"</em><br />B: <em>"Hmm, saya menonton film di kamar."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．雨</strong> : hujan</li>
  <li><strong>2．何</strong> : apa</li>
  <li><strong>3．の</strong> : penghubung kata benda</li>
  <li><strong>4．ときは</strong> : waktu / saat [berpartikel penanda topik] (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (ときは)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>A: "Nichiyōbi ame <strong>no (3)</strong> <strong>toki wa (4)</strong> <strong>nani (2)</strong> o shimasu ka."</em> (日よう日 雨 の ときは 何 を しますか。)</li>
      <li>Menggabungkan kondisi cuaca (kata benda **雨**) dengan kata keterangan waktu **とき**: <strong>[Kata Benda] + の + とき (saat...)</strong> -> **雨のとき (saat hujan)**.</li>
      <li>Partikel **は** ditambahkan untuk menegaskan topik batasan situasi "pada saat..." -> **雨のときは**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>ときは (toki wa)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Penyambungan kata **とき** berdasarkan kelas kata:<br />• Kata Kerja: [KK Kamus/Ta] + とき. Contoh: 行くとき (saat pergi).<br />• Kata Sifat-i: [KS-i] + とき. Contoh: 忙しいとき (saat sibuk).<br />• Kata Sifat-na: [KS-na] + な + とき. Contoh: 暇なとき (saat senggang).<br />• Kata Benda: <strong>[KB] + の + とき</strong>. Contoh: 子どものとき (saat anak-anak).</blockquote>`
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
