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
  "ltw-561": `<p><strong>【Arti Kalimat】</strong><br />兄 は 朝 ８ 時 に いえ を 出 ます。<br /><em>(Kakak laki-laki saya keluar rumah setiap pagi jam 8.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．へ</strong> : ke (penanda arah masuk / kedatangan)</li>
  <li><strong>2．に</strong> : di / ke / pada (penanda target masuk)</li>
  <li><strong>3．を</strong> : meninggalkan / penanda titik keberangkatan (partikel yang tepat)</li>
  <li><strong>4．が</strong> : penanda subjek</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (を)</strong>. Kata kerja <strong>出る (でる - deru / keluar)</strong> ketika menerangkan tempat asal yang ditinggalkan wajib menggunakan partikel <strong>を (o)</strong> sebagai penanda titik keberangkatan.
    <ul>
      <li>いえ (rumah) + <strong>を (meninggalkan)</strong> + 出ます (keluar).</li>
    </ul>
  </li>
  <li>Partikel **に (ni)** atau **へ (he)** hanya digunakan untuk kata kerja perpindahan masuk (seperti *hairu* - masuk, *iku* - pergi), bukan perpindahan keluar.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat pasangan partikel arah spasial keluar-masuk berikut:<br />• Masuk ke tempat = [Tempat] <strong>に</strong> 入る (hairu).<br />• Keluar dari tempat = [Tempat] <strong>を</strong> 出る (deru).</blockquote>`,

  "ltw-562": `<p><strong>【Arti Kalimat】</strong><br />パンを ナイフ で きりました。<br /><em>(Saya telah memotong roti dengan [menggunakan] pisau.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．の</strong> : kepunyaan / penghubung kata benda</li>
  <li><strong>2．と</strong> : dan / dengan (teman/penyerta)</li>
  <li><strong>3．に</strong> : pada / kepada</li>
  <li><strong>4．で</strong> : dengan / menggunakan [sarana/alat] (partikel yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (で)</strong>. Partikel <strong>で (de)</strong> digunakan untuk menunjukkan alat, sarana, bahan, atau instrumen yang digunakan untuk melakukan sebuah tindakan aktivitas.
    <ul>
      <li>ナイフ (pisau) + <strong>で (dengan/menggunakan)</strong> + 切りました (telah memotong).</li>
    </ul>
  </li>
  <li>Pilihan 2 **と (to)** salah karena partikel **と** untuk pelaku penyerta hanya digunakan untuk mahluk hidup (orang/hewan), bukan benda mati seperti alat potong.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan rumus penggunaan alat berikut:<br />• <strong>[Alat/Sarana] + で + [Kata Kerja]</strong> = Melakukan tindakan dengan menggunakan [Alat].<br />• Contoh: はしで食べる (makan dengan sumpit), 日本語で話す (berbicara dengan bahasa Jepang).</blockquote>`,

  "ltw-563": `<p><strong>【Arti Kalimat】</strong><br />わたしは おととい １８さい に なりました。<br /><em>(Saya lusa kemarin [dua hari lalu] telah berusia 18 tahun.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．が</strong> : penanda subjek</li>
  <li><strong>2．を</strong> : penanda objek langsung</li>
  <li><strong>3．で</strong> : di / dengan</li>
  <li><strong>4．に</strong> : menjadi (partikel yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (に)</strong>. Pola tata bahasa untuk menyatakan perubahan status atau kondisi suatu benda/usia adalah **[Kata Benda / Kata Sifat-na] + に + なる (naru / menjadi)**.
    <ul>
      <li>18さい (usia 18 tahun) + <strong>に (menjadi)</strong> + なりました (telah menjadi).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perubahan kondisi dasar N5:<br />• Kata Benda/Kata Sifat-na: <strong>[KB/KS-na] + になる</strong>.<br />• Kata Sifat-i: [KS-i] dicoret 'i' -> <strong>〜くなる</strong>.<br />• Contoh: 先生になる (menjadi guru), 熱くなる (menjadi panas).</blockquote>`,

  "ltw-564": `<p><strong>【Arti Kalimat】</strong><br />田中 さんは きのう かぜ で 学校 へ 来 ませんでした。<br /><em>(Sdr. Tanaka kemarin tidak datang ke sekolah karena [sakit] flu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．で</strong> : karena / sebab-akibat (partikel yang tepat)</li>
  <li><strong>2．へ</strong> : ke arah [tujuan perpindahan]</li>
  <li><strong>3．に</strong> : di / pada / kepada</li>
  <li><strong>4．を</strong> : penanda objek langsung</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (で)</strong>. Partikel <strong>で (de)</strong> memiliki salah satu fungsi penting untuk mengekspresikan **sebab, alasan, atau kendala** yang mengakibatkan terjadinya suatu kondisi (biasanya negatif).
    <ul>
      <li>かぜ (flu/masuk angin) + <strong>で (karena/akibat)</strong> + 来ませんでした (tidak datang).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan partikel **で** untuk menjelaskan alasan sakit atau bencana alam:<br />• <strong>[Penyakit/Bencana] + で + [Akibat]</strong>.<br />• Contoh: 病気で休む (absen karena sakit), 地震で遅れる (terlambat karena gempa bumi).</blockquote>`,

  "ltw-565": `<p><strong>【Arti Kalimat】</strong><br />ごはんの あとで、は を みがきます。<br /><em>(Setelah makan, saya menggosok gigi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．が</strong> : penanda subjek</li>
  <li><strong>2．を</strong> : penanda objek penderita (partikel yang tepat)</li>
  <li><strong>3．に</strong> : di / pada / kepada</li>
  <li><strong>4．は</strong> : penanda topik utama</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (を)</strong>. Tindakan aktif menggosok/membersihkan menggunakan kata kerja transitif **みがく (migaku)** memerlukan partikel **を (o)** untuk menandai objek sasarannya.
    <ul>
      <li>は (gigi) + <strong>を (objek)</strong> + みがきます (menggosok).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Seputar frasa perawatan tubuh harian:<br />• <strong>歯を磨く (はをみがく - ha o migaku)</strong> = menggosok gigi.<br />• 顔を洗う (かおをあらう - kao o arau) = mencuci wajah.</blockquote>`,

  "ltw-571": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Tadi pagi makan apa?"</em><br />B: <em>"Saya makan roti dan telur."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．を</strong> : penanda objek</li>
  <li><strong>2．は</strong> : penanda topik</li>
  <li><strong>3．も</strong> : juga</li>
  <li><strong>4．と</strong> : dan [penghubung kata benda setara] (partikel yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (と)</strong>. Di antara daftar dua benda makanan yang dikonsumsi, partikel penyambung setara **と (to - dan)** paling tepat untuk menyambungkan kedua kata benda tersebut secara terbatas.
    <ul>
      <li>パン (roti) + <strong>と (dan)</strong> + たまご (telur).</li>
    </ul>
  </li>
  <li>Partikel objek **を** diletakkan di akhir setelah kata 'たまご' untuk mengikat seluruh frasa [roti dan telur] sebagai objek yang dimakan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dalam pola susunan kalimat objek ganda:<br />• Susunan: <strong>[Kata Benda 1] + と + [Kata Benda 2] + を + Kata Kerja Transitif</strong>.<br />• Contoh: お茶とコーヒーを飲みます (minum teh dan kopi).</blockquote>`,

  "ltw-572": `<p><strong>【Arti Kalimat】</strong><br />はじめまして。アメリカ から 来 ました。どうぞ よろしく。<br /><em>(Perkenalkan. Saya datang dari Amerika. Mohon bantuannya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．や</strong> : dan [tidak lengkap]</li>
  <li><strong>2．から</strong> : dari [asal titik awal] (partikel yang tepat)</li>
  <li><strong>3．ぐらい</strong> : sekitar / kira-kira</li>
  <li><strong>4．など</strong> : dan lain-lain</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (から)</strong>. Partikel <strong>から (kara)</strong> berfungsi menunjukkan titik tolak awal mula pergerakan spasial, asal-usul negara, atau titik waktu awal mula suatu aktivitas.
    <ul>
      <li>アメリカ (Amerika) + <strong>から (dari)</strong> + 来ました (telah datang).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Frasa wajib saat memperkenalkan asal daerah/negara Anda di hadapan orang Jepang:<br />• <strong>[Negara/Kota Asal] + から来ました (kara kimashita)</strong> = Saya datang dari... / Saya berasal dari...</blockquote>`,

  "ltw-573": `<p><strong>【Arti Kalimat】</strong><br />つくえの 上 に 本 や えんぴつ など が あります。<br /><em>(Di atas meja ada barang-barang seperti buku, pensil, dan lain-lain.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．など</strong> : dan lain-lain / sejenisnya (partikel yang tepat)</li>
  <li><strong>2．を</strong> : penanda objek langsung (tidak cocok untuk keberadaan *arimasu*)</li>
  <li><strong>3．と</strong> : dan [pembatas mutlak]</li>
  <li><strong>4．や</strong> : dan [penghubung non-exhaustif] (tidak diletakkan di akhir daftar)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (など)</strong>. Pola tata bahasa **[KB 1] や [KB 2] + など** digunakan untuk menyebutkan beberapa contoh benda representatif, yang diakhiri dengan arti "dan lain-lain" atau "sejenisnya".
    <ul>
      <li>本 (buku) + や (dan...) + えんぴつ (pensil) + <strong>など (dan lain-lain)</strong>.</li>
    </ul>
  </li>
  <li>Pilihan 4 **や** salah karena partikel **や** diletakkan di antara dua kata benda sebagai jembatan tengah, tidak diletakkan setelah kata benda terakhir di depan partikel subjek **が**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan rumus penyebutan contoh benda berkelompok berikut:<br />• <strong>[KB 1] や [KB 2] など + があります</strong> = Ada [KB 1], [KB 2], dan lain-lain.</blockquote>`,

  "ltw-574": `<p><strong>【Arti Kalimat】</strong><br />テーブルの 上 に 本 を おきました。<br /><em>(Saya telah meletakkan buku di atas meja.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．を</strong> : penanda objek</li>
  <li><strong>2．が</strong> : penanda subjek</li>
  <li><strong>3．で</strong> : di (tempat terjadinya suatu aksi/aktivitas aktif)</li>
  <li><strong>4．に</strong> : di / pada [tujuan letak akhir objek] (partikel yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (に)</strong>. Kata kerja <strong>置く (おく - oku / meletakkan)</strong> membutuhkan partikel <strong>に (ni)</strong> untuk menandai titik tujuan akhir di mana objek tersebut ditaruh dan menetap setelah tindakan selesai.
    <ul>
      <li>テーブルの上 (atas meja) + <strong>に (di/pada)</strong> + 本を置きました (menaruh buku).</li>
    </ul>
  </li>
  <li>Partikel **で (de)** tidak digunakan di sini karena **で** fokus pada area tempat pelaku bergerak aktif saat beraktivitas, bukan tempat menempelnya objek yang diletakkan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan kata kerja yang selalu mengarah pada target letak/posisi diam menggunakan partikel <strong>に</strong>:<br />• 置く (おく - meletakkan) -> 〜に置く.<br />• 乗る (のる - naik kendaraan) -> 〜に乗る.<br />• 住む (すむ - tinggal) -> 〜に住む.</blockquote>`,

  "ltw-575": `<p><strong>【Arti Kalimat】</strong><br />一日中 休まないで はたらきましたから、つかれました。<br /><em>(Karena telah bekerja seharian tanpa istirahat, saya lelah.)</em></p>
<p><strong>•【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．休んだり</strong> : beristirahat (menyebutkan contoh aktivitas acak)</li>
  <li><strong>2．休んだ</strong> : telah beristirahat (Bentuk Lampau)</li>
  <li><strong>3．休まないで</strong> : tanpa beristirahat (pola kalimat yang tepat)</li>
  <li><strong>4．休んで</strong> : beristirahat (Bentuk Te)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (休まないで)</strong>. Pola tata bahasa **[Kata Kerja Bentuk Nai] + で (nai de)** memiliki makna "tanpa melakukan [tindakan tersebut]".
    <ul>
      <li>休む (istirahat) -> 休まない (tidak istirahat) + <strong>で (tanpa)</strong> = tanpa beristirahat.</li>
    </ul>
  </li>
  <li>Kombinasi makna: "bekerja tanpa beristirahat seharian, sehingga lelah" adalah relasi sebab-akibat yang paling logis secara semantis.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola tata bahasa untuk melakukan aksi B tanpa melakukan aksi A:<br />• <strong>[Kata Kerja A bentuk-nai] + で + [Kata Kerja B]</strong> = Melakukan B tanpa melakukan A.<br />• Contoh: 傘を持たないで出かける (pergi keluar tanpa membawa payung).</blockquote>`,

  "ltw-581": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Supermarket ada di sebelah mana?"</em><br />B: <em>"Tolong seberangi jalan ini, lalu belok kanan. Anda akan segera menemukannya."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．を</strong> : penanda ruang yang dilewati (partikel yang tepat)</li>
  <li><strong>2．で</strong> : di / dengan</li>
  <li><strong>3．へ</strong> : ke arah</li>
  <li><strong>4．に</strong> : di / pada</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (を)</strong>. Kata kerja gerakan perpindahan melintasi ruang seperti <strong>渡る (わたる - wataru / menyeberang)</strong>, **歩く (あるく - aruku / berjalan)**, atau **飛ぶ (とぶ - tobu / terbang)** menggunakan partikel <strong>を (o)</strong> untuk menandai area spasial yang dilintasi atau dilewati.
    <ul>
      <li>この道 (jalan ini) + <strong>を (penanda ruang lintas)</strong> + わたって (menyeberang).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat fungsi khusus partikel **を** selain penanda objek benda: sebagai penanda area ruang yang dilalui oleh gerakan dinamis, contohnya:<br />• <strong>道を渡る (みちをわたる)</strong> = menyeberangi jalan.<br />• 空を飛ぶ (そらをとぶ) = terbang di langit.<br />• 公園を散歩する (こうえんをさんぽする) = jalan-jalan di taman.</blockquote>`,

  "ltw-582": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Apakah Anda sudah membeli susu?"</em><br />B: <em>"Ya. Saya sudah memasukkannya ke dalam kulkas lho."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．を</strong> : penanda objek</li>
  <li><strong>2．に</strong> : ke dalam / penanda tujuan masuk (partikel yang tepat)</li>
  <li><strong>3．で</strong> : di (tempat beraktivitas aktif)</li>
  <li><strong>4．から</strong> : dari</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (に)</strong>. Kata kerja <strong>入れる (いれる - ireru / memasukkan)</strong> menunjukkan aksi menaruh sesuatu ke dalam wadah atau tempat tertentu. Tempat tujuan masuk benda tersebut ditandai dengan partikel <strong>に (ni)</strong>.
    <ul>
      <li>れいぞうこ (kulkas) + <strong>に (ke dalam)</strong> + 入れました (telah memasukkan).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus umum memasukkan objek ke suatu wadah:<br />• <strong>[Wadah] + に + [Benda] + を入れる</strong> = Memasukkan [Benda] ke dalam [Wadah].<br />• Contoh: カバンに本を入れる (memasukkan buku ke dalam tas).</blockquote>`,

  "ltw-583": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Kapan Yoshiko akan datang?"</em><br />B: <em>"Mungkin dia akan datang siang/sore nanti."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．来ました</strong> : telah datang (Bentuk Lampau - bertentangan dengan kata 'tabun')</li>
  <li><strong>2．来るでしょう</strong> : mungkin / tampaknya akan datang (bentuk dugaan sopan - yang tepat)</li>
  <li><strong>3．来ませんでした</strong> : tidak datang (Bentuk Lampau Negatif)</li>
  <li><strong>4．来ないでください</strong> : tolong jangan datang</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (来るでしょう)</strong>. Kehadiran kata keterangan dugaan/probabilitas <strong>たぶん (tabun - mungkin)</strong> mensyaratkan kalimat diakhiri dengan bentuk dugaan atau ketidakpastian predikat, yaitu <strong>〜でしょう (deshou - mungkin/tampaknya)</strong>.
    <ul>
      <li>たぶん (mungkin) + <strong>来るでしょう (tampaknya akan datang)</strong>.</li>
    </ul>
  </li>
  <li>Pilihan bentuk lampau tidak logis disandingkan dengan kata "mungkin" yang mengarah ke perkiraan aktivitas di masa mendatang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan pasangan tata bahasa perkiraan/dugaan masa depan berikut:<br />• <strong>たぶん + [KK Bentuk Biasa/Kamus] + でしょう</strong> = Mungkin akan...<br />• Contoh: たぶん明日は雨が降るでしょう (mungkin besok akan turun hujan).</blockquote>`,

  "ltw-584": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Saya pernah melihat orang yang ada di sana itu di suatu tempat lho."</em><br />B: <em>"Ah, dia adalah guru saya."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．どこかに</strong> : ke suatu tempat (tujuan perpindahan)</li>
  <li><strong>2．どこかの</strong> : milik suatu tempat / dari suatu daerah</li>
  <li><strong>3．どこかを</strong> : area suatu tempat yang dilewati</li>
  <li><strong>4．どこかで</strong> : di suatu tempat [adanya suatu aktivitas aktif] (partikel yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (どこかで)</strong>. Kalimat ini menyatakan aktivitas melihat (**見ました - mimashita**) yang merupakan tindakan aktif pelaku. Tempat berlangsungnya aktivitas aktif di masa lampau tersebut ditandai dengan partikel **で (de)**.
    <ul>
      <li><strong>どこか (suatu tempat) + で (di)</strong> + 見ました (telah melihat) = melihat di suatu tempat.</li>
    </ul>
  </li>
  <li>Pilihan 1 **どこかに** salah karena partikel **に** dalam keberadaan spasial hanya disandingkan dengan kata kerja statis/diam (seperti *iru/aru* - ada) atau perpindahan (*iku* - pergi).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan partikel penunjuk lokasi berikut:<br />• Aktivitas aktif: <strong>どこかで + Kata Kerja Aksi</strong> (contoh: どこかで食べる - makan di suatu tempat).<br />• Keberadaan diam: どこかに + いる / ある (contoh: どこかにいる - ada di suatu tempat).</blockquote>`,

  "ltw-585": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Maukah besok menonton film bersama?"</em><br />B: <em>"Maaf. Karena sibuk, saya tidak ada waktu luang sampai minggu depan."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．を</strong> : penanda objek</li>
  <li><strong>2．で</strong> : di / dengan</li>
  <li><strong>3．や</strong> : dan</li>
  <li><strong>4．まで</strong> : sampai / hingga batas waktu (partikel yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (まで)</strong>. Partikel <strong>まで (made)</strong> menunjukkan batas akhir rentang waktu atau lokasi ("sampai/hingga").
    <ul>
      <li>来週 (minggu depan) + <strong>まで (sampai)</strong> + 時間がありません (tidak ada waktu).</li>
    </ul>
  </li>
  <li>Hubungan makna kalimat menyatakan ketidakadaan waktu luang yang terus berlanjut hingga mencapai titik minggu depan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan batas waktu dengan partikel **まで**:<br />• <strong>[Batas Waktu] + まで + [Kondisi Negatif/Berlanjut]</strong> = ... sampai [Batas Waktu].<br />• Contoh: 5時まで待ちます (menunggu sampai jam 5).</blockquote>`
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
