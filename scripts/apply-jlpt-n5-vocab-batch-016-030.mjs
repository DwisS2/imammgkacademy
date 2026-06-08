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
  "ltw-81": `<p><strong>【Arti Kalimat】</strong><br />あおい （ <strong>かばん</strong> ）を かたに かけている ひとが たなかさんです。<br /><em>(Orang yang menyandang [tas] biru di pundaknya adalah Tanaka-san.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かばん (kaban)</strong> : tas</li>
  <li><strong>2．ソックス (sokkus)</strong> : kaus kaki (socks)</li>
  <li><strong>3．ぼうし (boushi)</strong> : topi</li>
  <li><strong>4．ズボン (zubon)</strong> : celana</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (かばん)</strong>. Kata kerja penunjuk aktivitas pakaian/aksesoris di kalimat ini adalah 「かたに かけている」 yang berarti "sedang menyandang di pundak" (dari kata kerja <strong>かたにかける</strong> - kata ni kakeru). Di antara semua pilihan jawaban, barang yang lazim disandang di pundak adalah <strong>かばん (tas)</strong>.</li>
  <li>Pilihan 2 「ソックス」 (kaus kaki) dan Pilihan 4 「ズボン」 (celana) dipadukan dengan kata kerja <strong>はく</strong> (memakai pakaian bagian bawah).</li>
  <li>Pilihan 3 「ぼうし」 (topi) dipadukan dengan kata kerja <strong>かぶる</strong> (memakai di kepala).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan pasangan kata kerja memakai/membawa aksesoris berikut:<br />• <strong>かばんを 肩にかける (kata ni kakeru)</strong> = menyandang tas di pundak<br />• <strong>かばんを もつ (motsu)</strong> = membawa/memegang tas</blockquote>`,

  "ltw-82": `<p><strong>【Arti Kalimat】</strong><br />ゆうびんきょくで はがきと （ <strong>きって</strong> ）を かいました。<br /><em>(Di kantor pos, saya membeli kartu pos dan [perangko].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きっぷ (kippu)</strong> : tiket (kereta/bus/pesawat)</li>
  <li><strong>2．かびん (kabin)</strong> : vas bunga</li>
  <li><strong>3．きって (kitte)</strong> : perangko</li>
  <li><strong>4．しんぶん (shinbun)</strong> : koran</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (きって)</strong>. Kalimat ini menjelaskan aktivitas pembelian barang di kantor pos (<strong>ゆうびんきょく</strong> - yuubinkyoku). Barang yang paling lazim dijual dan dibeli bersama kartu pos (<strong>はがき</strong> - hagaki) di kantor pos adalah perangko, yaitu <strong>きって (kitte)</strong>.</li>
  <li>Pilihan 1 「きっぷ」 salah karena tiket kendaraan dibeli di stasiun (えき) atau loket tiket.</li>
  <li>Pilihan 2 「かびん」 (vas bunga) tidak dijual di kantor pos.</li>
  <li>Pilihan 4 「しんぶん」 (koran) biasanya dibeli di kios koran, minimarket, atau berlangganan rumah.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hati-hati karena pelafalan kedua kata ini sangat mirip dan sering mengecoh ujian tingkat dasar:<br />• <strong>きって (kitte - ada double 't')</strong> = Perangko (beli di kantor pos)<br />• <strong>きっぷ (kippu - ada double 'p')</strong> = Tiket perjalanan (beli di stasiun)</blockquote>`,

  "ltw-83": `<p><strong>【Arti Kalimat】</strong><br />つよい （ <strong>かぜ</strong> ）が ふいて います。<br /><em>([Angin] kencang sedang berhembus.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．くもり (kumori)</strong> : mendung / berawan</li>
  <li><strong>2．あめ (ame)</strong> : hujan</li>
  <li><strong>3．ゆき (yuki)</strong> : salju</li>
  <li><strong>4．かぜ (kaze)</strong> : angin</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (かぜ)</strong>. Kata kerja di akhir kalimat adalah <strong>ふいて います (fuite imasu)</strong>, bentuk sedang berlangsung dari kata kerja <strong>ふく (fuku - bertiup/berhembus)</strong>. Fenomena alam/cuaca yang bertiup atau berhembus adalah angin, yaitu <strong>かぜ (kaze)</strong>. Kalimat 「つよい かぜが ふいています」 berarti "Angin kencang sedang bertiup".</li>
  <li>Pilihan 1 「くもり」 (mendung) menggunakan kata kerja くもる (mendung) atau bentuk keadaan くもりです.</li>
  <li>Pilihan 2 「あめ」 (hujan) dan Pilihan 3 「ゆき」 (salju) berpasangan dengan kata kerja <strong>ふる (furu - turun)</strong>.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat baik-baik pasangan kata kerja (colocation) cuaca berikut ini:<br />• <strong>かぜgあ ふく (kaze ga fuku)</strong> = angin bertiup<br />• <strong>あめが ふる (ame ga furu)</strong> = hujan turun<br />• <strong>ゆきが ふる (yuki ga furu)</strong> = salju turun</blockquote>`,

  "ltw-84": `<p><strong>【Arti Kalimat】</strong><br />きのうから （ <strong>ゆき</strong> ）が ふって います。<br /><em>(Sejak kemarin [salju] turun.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．くもり (kumori)</strong> : mendung</li>
  <li><strong>2．かぜ (kaze)</strong> : angin</li>
  <li><strong>3．ゆき (yuki)</strong> : salju</li>
  <li><strong>4．はれ (hare)</strong> : cerah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (ゆき)</strong>. Kata kerja yang digunakan adalah <strong>ふって います (futte imasu)</strong>, bentuk sedang berlangsung dari kata kerja <strong>ふる (furu - turun)</strong>. Di antara semua pilihan, fenomena cuaca yang turun dari langit dengan kata kerja 「ふる」 adalah hujan (あめ) atau salju, yaitu <strong>ゆき (yuki)</strong>.</li>
  <li>Pilihan 1 「くもり」 (mendung) dan Pilihan 4 「はれ」 (cerah) adalah kata benda keadaan cuaca, tidak mengalami proses "turun" dari langit.</li>
  <li>Pilihan 2 「かぜ」 (angin) menggunakan kata kerja <strong>ふく (fuku - bertiup)</strong>, bukan 「ふる」.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata kerja <strong>降る (ふる - furu)</strong> hanya digunakan untuk pengendapan cuaca dari langit:<br />• <strong>あめがふる</strong> = hujan turun<br />• <strong>ゆきがふる</strong> = salju turun</blockquote>`,

  "ltw-85": `<p><strong>【Arti Kalimat】</strong><br />まいあさ （ <strong>くすり</strong> ）を のみます。<br /><em>(Setiap pagi saya minum [obat].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おさら (osara)</strong> : piring</li>
  <li><strong>2．くすり (kusuri)</strong> : obat</li>
  <li><strong>3．はし (hashi)</strong> : sumpit</li>
  <li><strong>4．すし (sushi)</strong> : sushi</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (くすり)</strong>. Kata kerja yang melengkapi kalimat ini adalah <strong>のみます (nomimasu)</strong> yang berarti "minum". Dalam budaya dan bahasa Jepang, mengonsumsi obat (baik tablet, kapsul, puyer, maupun sirup) selalu menggunakan kata kerja <strong>のむ (nomu - minum)</strong>, bukan たべる (makan). Sehingga frasa yang benar adalah 「くすりを のむ」.</li>
  <li>Pilihan 1 「おさら」 (piring) dan Pilihan 3 「はし」 (sumpit) adalah alat makan, bukan barang yang dikonsumsi.</li>
  <li>Pilihan 4 「すし」 (sushi) adalah makanan padat, sehingga menggunakan kata kerja <strong>たbeます (tabemasu)</strong>.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Meskipun dalam bahasa Indonesia kita sering menyebutnya "makan obat", dalam bahasa Jepang Anda **wajib** menggunakan kata kerja <strong>のむ (nomu)</strong>:<br />• <strong>薬を飲む (kusuri wo nomu)</strong> = Minum obat.</blockquote>`,

  "ltw-91": `<p><strong>【Arti Kalimat】</strong><br />ロンさんは いつも ぼうしを （ <strong>かぶって</strong> ） います。<br /><em>(Ron-san selalu memakai [topi].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かけて (kakete)</strong> : memakai (untuk kacamata)</li>
  <li><strong>2．かぶって (kabutte)</strong> : memakai (untuk penutup kepala/topi)</li>
  <li><strong>3．して (shite)</strong> : memakai (untuk aksesoris kecil seperti dasi, jam tangan, cincin)</li>
  <li><strong>4．きて (kite)</strong> : memakai (untuk baju bagian atas seperti kemeja, kaos, jaket)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (かぶって)</strong>. Kata kerja untuk mengenakan topi (<strong>ぼうし</strong> - boushi) atau segala sesuatu yang menutupi bagian atas kepala adalah <strong>かぶる (kaburu)</strong>. Bentuk te-iru dari かぶる adalah <strong>かぶっています (kabutte imasu)</strong> yang menyatakan keadaan memakai topi saat ini.</li>
  <li>Pilihan 1 「かけて」 (dari <strong>かける</strong>) digunakan untuk memakai kacamata (めがねをかける).</li>
  <li>Pilihan 3 「して」 (dari <strong>する</strong>) digunakan untuk aksesoris seperti jam tangan, dasi, atau cincin.</li>
  <li>Pilihan 4 「きて」 (dari <strong>きる</strong>) digunakan untuk memakai pakaian bagian atas/seluruh tubuh (シャツをきる, セーターをきる).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat pengelompokan kata kerja "memakai" dalam bahasa Jepang:<br />• <strong>かぶる (kaburu)</strong>: Aksesoris kepala (topi)<br />• <strong>きる (kiru)</strong>: Pakaian atasan (baju, jaket)<br />• <strong>はく (haku)</strong>: Pakaian bawahan/kaki (celana, rok, sepatu, kaos kaki)<br />• <strong>かける (kakeru)</strong>: Kacamata</blockquote>`,

  "ltw-92": `<p><strong>【Arti Kalimat】</strong><br />６じかん べんきょうしましたから、（ <strong>つかれました</strong> ）。<br /><em>(Karena saya sudah belajar selama 6 jam, [saya lelah].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．つかれました (tsukaremashita)</strong> : lelah / capek</li>
  <li><strong>2．はしりました (hashirimashita)</strong> : berlari</li>
  <li><strong>3．はじまりました (hajimarimashita)</strong> : dimulai</li>
  <li><strong>4．まちがいました (machigaimashita)</strong> : melakukan kesalahan / salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (つかれました)</strong>. Kata sambung <strong>から (kara)</strong> di tengah kalimat menyatakan alasan/sebab ("karena"). Setelah belajar selama 6 jam (６じかん べんきょうしました), akibat yang paling logis dan alami dialami seseorang adalah merasa lelah, yaitu <strong>つかれました (tsukaremashita)</strong>.</li>
  <li>Pilihan 2 「はしりました」 (berlari) tidak relevan dengan aktivitas belajar.</li>
  <li>Pilihan 3 「はじまりました」 (dimulai) adalah kata kerja intransitif untuk acara/kegiatan.</li>
  <li>Pilihan 4 「まちがいました」 (salah/keliru) kurang tepat karena bukan akibat logis langsung dari lamanya durasi belajar.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Struktur menyatakan sebab-akibat:<br />• <strong>[Alasan/Sebab] から、[Akibat]</strong>.<br />Contoh: 宿題がたくさんありますから、忙しいです (Kenyataannya: Karena ada banyak PR, saya sibuk).</blockquote>`,

  "ltw-93": `<p><strong>【Arti Kalimat】</strong><br />えきで せんせいに （ <strong>あいました</strong> ）。<br /><em>(Saya [bertemu] dengan guru di stasiun.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あそびました (asobimashita)</strong> : bermain</li>
  <li><strong>2．あいました (aimashita)</strong> : bertemu (bentuk lampau dari あう)</li>
  <li><strong>3．みました (mimashita)</strong> : melihat / menonton</li>
  <li><strong>4．あるきました (arukimashita)</strong> : berjalan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (あいました)</strong>. Partikel sebelum tanda kurung adalah <strong>に (ni)</strong>, yang merupakan partikel penanda target orang yang ditemui. Kata kerja <strong>あう (au - bertemu)</strong> selalu menggunakan pola <strong>「[Orang] に あう」</strong>. Oleh karena itu, 「せんせいに あいました」 adalah pasangan yang tepat.</li>
  <li>Pilihan 1 「あそびました」 (bermain) menggunakan partikel と jika bermain bersama seseorang (contoh: 友達と遊ぶ - bermain dengan teman).</li>
  <li>Pilihan 3 「みました」 (melihat) adalah kata kerja transitif yang memerlukan partikel <strong>を (wo)</strong> untuk menandai objeknya (contoh: 先生を見ました - melihat guru).</li>
  <li>Pilihan 4 「あるきました」 (berjalan) tidak membutuhkan objek orang berpartikel 「に」.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perhatikan partikel pasangan kata kerja berikut:<br />• <strong>〜に 会う (ni au)</strong> = bertemu dengan...<br />• <strong>〜を 見る (wo miru)</strong> = melihat...<br />• <strong>〜と 遊ぶ (to asobu)</strong> = bermain bersama...</blockquote>`,

  "ltw-94": `<p><strong>【Arti Kalimat】</strong><br />わたしは うみの ちかくに （ <strong>すんで</strong> ） います。<br /><em>(Saya [tinggal] di dekat laut.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．およいで (oyoide)</strong> : berenang (dari およぐ)</li>
  <li><strong>2．すんで (sunde)</strong> : tinggal / bertempat tinggal (dari すむ)</li>
  <li><strong>3．とんで (tonde)</strong> : terbang / melompat (dari とぶ)</li>
  <li><strong>4．あそんで (asonde)</strong> : bermain (dari あそぶ)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (すんで)</strong>. Pola kalimat <strong>「[Tempat] に すんで います」</strong> digunakan untuk menyatakan status tempat tinggal saat ini. Karena partikel sebelum tanda kurung adalah <strong>に (ni)</strong>, kata kerja yang tepat dipasangkan untuk menunjukkan keberadaan statis/tempat tinggal adalah <strong>すんで (sunde - tinggal)</strong>.</li>
  <li>Pilihan 1 「およいde」 (berenang) dan Pilihan 4 「あそんで」 (bermain) adalah aktivitas dinamis, sehingga jika dilakukan di dekat laut harus menggunakan partikel tempat <strong>de (de)</strong>, bukan 「に」 (contoh: うみのちかくで あそんでいます).</li>
  <li>Pilihan 3 「とんで」 (terbang) secara logika tidak sesuai untuk subjek manusia ("saya").</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pahami perbedaan partikel tempat <strong>に</strong> dan <strong>で</strong>:<br />• <strong>に (ni)</strong>: Untuk tempat tinggal/keberadaan statis. Kata kerja khas: 住む (tinggal), ある/いる (ada).<br />• <strong>で (de)</strong>: Untuk lokasi terjadinya suatu aksi aktif/kegiatan. Kata kerja khas: 食べる (makan), 勉強する (belajar), 泳ぐ (berenang).</blockquote>`,

  "ltw-95": `<p><strong>【Arti Kalimat】</strong><br />つぎの かどを ひだりに （ <strong>まがって</strong> ） ください。<br /><em>(Tolong [berbelok] ke kiri di tikungan berikutnya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．まって (matte)</strong> : menunggu</li>
  <li><strong>2．あげて (agete)</strong> : memberikan / menaikkan</li>
  <li><strong>3．まがって (magatte)</strong> : berbelok (dari まがる)</li>
  <li><strong>4．まわって (mawatte)</strong> : berputar / berkeliling</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (まがって)</strong>. Kalimat ini memberikan petunjuk arah jalan. Ungkapan <strong>「ひだりに （ ） ください」</strong> berarti "tolong ( ) ke kiri". Kata kerja yang tepat untuk mengubah arah perjalanan adalah <strong>まがる (magaru - berbelok)</strong>. Bentuk te-kudasai untuk meminta belok adalah <strong>まgaってください (magatte kudasai)</strong>.</li>
  <li>Pilihan 1 「まって」 (menunggu) tidak dipasangkan dengan arah 「ひだりに」.</li>
  <li>Pilihan 2 「あげて」 (memberikan) tidak cocok dalam konteks petunjuk arah jalan.</li>
  <li>Pilihan 4 「まわって」 (berputar) biasanya digunakan untuk putaran fisik (seperti kipas angin berputar, berkeliling kota), bukan berbelok di persimpangan jalan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat partikel dalam navigasi jalan:<br />• <strong>[Jalan/Tikungan] を (wo)</strong>: Menunjukkan area yang dilewati/ditembus. Contoh: かどを (di tikungan), はしを (melewati jembatan).<br />• <strong>[Arah] に (ni)</strong>: Menunjukkan tujuan arah belokan. Contoh: みぎに (ke kanan), ひだりに (ke kiri).</blockquote>`,

  "ltw-101": `<p><strong>【Arti Kalimat】</strong><br />この まちは あさは さむいですが、ひるは （ <strong>あたたかく</strong> ） なります。<br /><em>(Kota ini pada pagi hari dingin, tetapi pada siang hari menjadi [hangat].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．にぎやかに (nigiyaka ni)</strong> : ramai / meriah</li>
  <li><strong>2．うるさく (urusaku)</strong> : bising / berisik</li>
  <li><strong>3．あたたかく (atatakaku)</strong> : hangat</li>
  <li><strong>4．べんりに (benri ni)</strong> : praktis / mudah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (あたたかく)</strong>. Kata sambung <strong>dgあさ (desuga)</strong> menunjukkan pertentangan ("tetapi"). Kalimat pertama menyebutkan suhu pagi hari dingin (さむい). Maka bagian kedua harus menyatakan lawan dari suhu dingin tersebut di siang hari, yaitu menjadi hangat: <strong>あたたかくなります (atatakaku narimasu)</strong>.</li>
  <li>Pilihan 1 「にぎやかに」, Pilihan 2 「うるさく」, dan Pilihan 4 「べんりに」 adalah kata sifat yang menerangkan kondisi sosial/kenyamanan kota, bukan suhu cuaca yang bertentangan dengan kata "dingin" (saむい).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perubahan keadaan menggunakan kata kerja <strong>なる (naru - menjadi)</strong>:<br />• <strong>Kata Sifat-i (i-adjective)</strong>: Ubah akhiran い menjadi <strong>く</strong> + naru. Contoh: あたたかい -> あたたかく なります.<br />• <strong>Kata Sifat-na (na-adjective) / Kata Benda</strong>: Tambahkan <strong>に</strong> + naru. Contoh: にぎやか -> にぎやかに なります.</blockquote>`,

  "ltw-102": `<p><strong>【Arti Kalimat】</strong><br />この こうえんは （ <strong>しずか</strong> ）です。<br /><em>(Taman ini [tenang].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ひま (hima)</strong> : senggang (tidak sibuk, untuk waktu/manusia)</li>
  <li><strong>2．しずか (shizuka)</strong> : tenang / sunyi</li>
  <li><strong>3．いそがしい (isogashii)</strong> : sibuk (untuk manusia)</li>
  <li><strong>4．わかい (wakai)</strong> : muda (untuk usia makhluk hidup)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (しずか)</strong>. Subjek kalimat adalah <strong>この こうえん (taman ini)</strong>. Kata sifat yang cocok dan lazim untuk menerangkan kondisi fisik dari sebuah taman adalah <strong>しずか (shizuka - tenang/sunyi)</strong>.</li>
  <li>Pilihan 1 「ひま」 (senggang) dan Pilihan 3 「いそがしい」 (sibuk) digunakan untuk menggambarkan kesibukan waktu seseorang (subjek harus berupa manusia/jadwal), bukan tempat.</li>
  <li>Pilihan 4 「わかい」 (muda) digunakan untuk mendeskripsikan usia orang atau hewan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kelompokkan kata sifat berdasarkan subjek yang diterangkan:<br />• <strong>Untuk Tempat</strong>: しずか (tenang/sepi), にぎやか (ramai), 広い (luas).<br />• <strong>Untuk Manusia</strong>: 忙しい (sibuk), ひま (senggang), 若い (muda).</blockquote>`,

  "ltw-103": `<p><strong>【Arti Kalimat】</strong><br />わたしは （ <strong>あまり</strong> ） ゲームを しません。<br /><em>(Saya [jarang] bermain game.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あまり (amari)</strong> : tidak begitu / jarang (harus diikuti kalimat negatif)</li>
  <li><strong>2．ときどき (tokidoki)</strong> : kadang-kadang (diikuti kalimat positif)</li>
  <li><strong>3．とても (totemo)</strong> : sangat (diikuti kalimat positif)</li>
  <li><strong>4．よく (yoku)</strong> : sering / dengan baik (diikuti kalimat positif)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (あまり)</strong>. Predikat di akhir kalimat berbentuk negatif, yaitu <strong>しません (shimasen - tidak melakukan)</strong>. Dalam bahasa Jepang, kata keterangan <strong>あまり (amari)</strong> wajib berpasangan dengan bentuk negatif (<strong>〜ない / 〜ません</strong>) untuk menyatakan arti "tidak begitu..." atau "jarang...".</li>
  <li>Pilihan lainnya: 「ときどき」, 「とても」, dan 「よく」 harus dipasangkan dengan kata kerja berbentuk positif (contoh: よく ゲームを します - sering bermain game).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan korelasi adverbia negatif (adverbia yang harus berpasangan dengan kata kerja negatif) berikut:<br />• <strong>あまり + Negatif</strong> = jarang / tidak begitu...<br />• <strong>ぜんぜん + Negatif</strong> = sama sekali tidak...</blockquote>`,

  "ltw-104": `<p><strong>【Arti Kalimat】</strong><br />わたしは （ <strong>もう</strong> ） ひるごはんを たべました。<br /><em>(Saya [sudah] makan siang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．たぶん (tabun)</strong> : mungkin</li>
  <li><strong>2．もう (mou)</strong> : sudah</li>
  <li><strong>3．だんだん (dandan)</strong> : berangsur-angsur / perlahan-lahan</li>
  <li><strong>4．まだ (mada)</strong> : belum</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (もう)</strong>. Kata kerja di akhir kalimat menggunakan bentuk lampau positif yaitu <strong>たべました (tabemashita - telah makan)</strong>. Kata keterangan yang paling tepat berpasangan dengan bentuk lampau untuk menunjukkan tindakan yang telah selesai dikerjakan adalah <strong>mおう (sudah)</strong>.</li>
  <li>Pilihan 1 「たぶん」 (mungkin) biasanya dipadukan dengan perkiraan (〜でしょう / 〜と思います).</li>
  <li>Pilihan 3 「だんだん」 (berangsur-angsur) digunakan untuk proses perubahan bertahap (contoh: だんだん 寒くなります - perlahan menjadi dingin).</li>
  <li>Pilihan 4 「まだ」 (belum) wajib berpasangan dengan bentuk negatif sedang berlangsung <strong>〜ていません</strong> (contoh: まだ たべていません - belum makan).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pasangan kata keterangan waktu yang krusial untuk ujian:<br />• <strong>もう (mou) + Bentuk Lampau</strong> = Sudah... (contoh: もう食べました)<br />• <strong>まだ (mada) + Bentuk ていません</strong> = Belum... (contoh: まだ食べていません)</blockquote>`,

  "ltw-105": `<p><strong>【Arti Kalimat】</strong><br />（ <strong>どちら</strong> ）からの てがみですか。<br /><em>(Surat dari [mana/siapa] kah ini?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．どんな (donna)</strong> : yang bagaimana (harus diikuti kata benda langsung)</li>
  <li><strong>2．どう (dou)</strong> : bagaimana</li>
  <li><strong>3．どちら (dochira)</strong> : mana / dari mana / siapa (bentuk sopan)</li>
  <li><strong>4．どれ (dore)</strong> : yang mana (untuk memilih benda dari 3 pilihan atau lebih)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (どちら)</strong>. Setelah tanda kurung terdapat partikel <strong>から (kara - dari)</strong>. Kata tanya <strong>どちら (dochira)</strong> merupakan bentuk sopan dari doko (mana) atau dare (siapa). Gabungan 「どちらから」 (dari mana / dari siapa) sangat umum digunakan secara sopan untuk menanyakan asal surat, paket, atau panggilan telepon.</li>
  <li>Pilihan 1 「どんな」 salah karena harus langsung diikuti oleh kata benda (contoh: どんな てがみですか - surat yang bagaimana?).</li>
  <li>Pilihan 2 「どう」 (bagaimana) digunakan untuk menanyakan cara atau kondisi (contoh: どうですか).</li>
  <li>Pilihan 4 「どれ」 (yang mana) digunakan untuk memilih di antara benda konkret di hadapan pembicara, tidak berpasangan dengan partikel 「から」 dalam konteks asal surat seperti ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan bentuk tanya sopan dalam situasi formal:<br />• <strong>どちら (dochira)</strong>: bentuk sopan dari <strong>dおこ (doko)</strong> atau <strong>だれ (dare)</strong>.<br />• Kalimat <strong>どちらからの手紙ですか</strong> merupakan cara yang sopan untuk menanyakan asal instansi/pengirim surat.</blockquote>`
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
