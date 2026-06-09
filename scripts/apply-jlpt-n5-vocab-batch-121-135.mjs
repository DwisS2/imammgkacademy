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
  "ltw-255": `<p><strong>【Arti Kalimat】</strong><br />この ほんは ほんだなの いちばん （ <strong>した</strong> ）に おいて ください。<br /><em>(Buku ini tolong taruh di bagian paling [bawah] rak buku.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．した</strong> : bawah</li>
  <li><strong>2．よこ</strong> : samping / sebelah</li>
  <li><strong>3．なか</strong> : dalam</li>
  <li><strong>4．となり</strong> : sebelah (yang bersebelahan erat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (した)</strong>. Kalimat ini memberikan instruksi tentang tempat meletakkan buku (このほん) pada rak buku (ほんだな). Kata keterangan pengubah <strong>いちばん (paling)</strong> dipadukan dengan kata arah posisi vertikal <strong>した (下 - bawah)</strong> membentuk frasa <strong>いちばん した (paling bawah/dasar rak)</strong> yang sangat logis untuk pembagian sekat rak buku.</li>
  <li>Pilihan 2 「よこ」 dan pilihan 4 「となり」 kurang cocok digabungkan dengan kata 「いちばん」 untuk menentukan sekat dalam rak buku secara alami.</li>
  <li>Pilihan 3 「なか」 (dalam) biasanya diungkapkan dengan kata 奥 (おく - bagian dalam/pojok) jika merujuk pada kedalaman rak buku.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kombinasi kata posisi dengan **いちばん (paling)**:<br />• いちばん上 (いちばんうえ) = Paling atas<br />• いちばん下 (いちばんした) = Paling bawah<br />• いちばん奥 (いちばんおく) = Paling dalam / pojok belakang</blockquote>`,

  "ltw-261": `<p><strong>【Arti Kalimat】</strong><br />A「たろうさんは （ <strong>なんさい</strong> ）ですか。」 B「１８さいです。」<br /><em>(A: "Tarou-san berumur [berapa]?" B: "18 tahun.")</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．どなた</strong> : siapa (bentuk sopan)</li>
  <li><strong>2．なんさい</strong> : umur/usia berapa</li>
  <li><strong>3．なん</strong> : apa</li>
  <li><strong>4．だれ</strong> : siapa</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (なんさい)</strong>. Pembicara B menjawab pertanyaan A dengan nominal usia yaitu <strong>「１８さいです」 (18 tahun)</strong>. Oleh karena itu, kata tanya yang diajukan oleh A harus berupa pertanyaan usia yaitu <strong>なんさい (何歳 - umur berapa)</strong>.</li>
  <li>Pilihan 1 「どなた」 dan pilihan 4 「だれ」 digunakan untuk menanyakan identitas orang ("siapa").</li>
  <li>Pilihan 3 「なん」 (apa) tidak digunakan untuk menanyakan angka usia secara langsung.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata tanya untuk usia:<br />• <strong>なんさい (何歳 - nansai)</strong>: bentuk standar/netral.<br />• <strong>おいくつ (oikutsu)</strong>: bentuk sopan (hormat) untuk menanyakan umur lawan bicara atau keluarga orang lain yang dihormati.</blockquote>`,

  "ltw-262": `<p><strong>【Arti Kalimat】</strong><br />A「サラさんの おくには （ <strong>どちら</strong> ）ですか。」 B「アメリカです。」<br /><em>(A: "Negara asal Sara-san di [mana]?" B: "Amerika.")</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．なん</strong> : apa</li>
  <li><strong>2．どれ</strong> : yang mana (untuk memilih di antara benda konkret)</li>
  <li><strong>3．どちら</strong> : mana / sebelah mana (sopan)</li>
  <li><strong>4．どんな</strong> : yang bagaimana (menanyakan sifat/karakteristik)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (どちら)</strong>. Pembicara A bertanya tentang negara asal (お国 - o-kuni) Sara-san, dan B menjawab nama negara yaitu 「アメリカです」. Untuk menanyakan tempat asal, lokasi negara, atau organisasi asal secara sopan dalam bahasa Jepang, digunakan kata tanya arah <strong>どちら (dochira - mana/sebelah mana)</strong>.</li>
  <li>Pilihan 1 「なん」 (apa) kurang tepat karena menanyakan nama negara biasanya menggunakan pola formal どちら.</li>
  <li>Pilihan 2 「どれ」 digunakan untuk memilih benda konkret di depan mata.</li>
  <li>Pilihan 4 「どんな」 menanyakan deskripsi sifat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola standar sopan untuk menanyakan negara asal seseorang:<br />• <strong>お国は どちらですか。 (O-kuni wa dochira desu ka?)</strong> = Negara Anda di mana? (Sangat santun).</blockquote>`,

  "ltw-263": `<p><strong>【Arti Kalimat】</strong><br />A「くにで にほんごの べんきょうを しましたか。」 B「いいえ、（ <strong>ぜんぜん</strong> ）しませんでした。」<br /><em>(A: "Apakah kamu belajar bahasa Jepang di negaramu?" B: "Tidak, saya [sama sekali] tidak belajar.")</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ぜんぜん</strong> : sama sekali tidak (berpasangan dengan negatif)</li>
  <li><strong>2．すこし</strong> : sedikit</li>
  <li><strong>3．みんな</strong> : semua / semuanya</li>
  <li><strong>4．たくさん</strong> : banyak</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (ぜんぜん)</strong>. Pembicara B menyangkal dengan kata <strong>いいえ (tidak)</strong> dan diakhiri dengan bentuk kata kerja negatif lampau <strong>しませんでした (tidak melakukan belajar)</strong>. Kata keterangan yang wajib berpasangan dengan bentuk kata kerja negatif untuk menegaskan penolakan mutlak ("sama sekali tidak") adalah <strong>ぜんぜん (全然 - zenzen)</strong>.</li>
  <li>Pilihan 2 「すこし」 (sedikit) dan pilihan 4 「たくさん」 (banyak) hanya berpasangan dengan kalimat positif (misal: 少し勉強しました).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat struktur negatif mutlak:<br />• <strong>全然 (ぜんぜん - zenzen) + Bentuk Negatif (〜ない / 〜ません)</strong> = Sama sekali tidak...</blockquote>`,

  "ltw-264": `<p><strong>【Arti Kalimat】</strong><br />わたしは じてんしゃに （ <strong>のる</strong> ） ことが できません。<br /><em>(Saya tidak bisa [naik] sepeda.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．のぼる</strong> : mendaki / memanjat</li>
  <li><strong>2．あがる</strong> : naik ke atas / naik (tangga)</li>
  <li><strong>3．のる</strong> : naik / menaiki (kendaraan)</li>
  <li><strong>4．はしる</strong> : berlari</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (のる)</strong>. Sebelum tanda kurung terdapat kata benda <strong>じてんしゃ (自転車 - sepeda)</strong> diikuti partikel arah tujuan <strong>に (ni)</strong>. Kata kerja yang tepat untuk menyatakan aktivitas menaiki alat transportasi atau kendaraan adalah <strong>のる (乗る - noru)</strong>.</li>
  <li>Pilihan 1 「のぼる」 digunakan untuk mendaki gunung atau memanjat pohon.</li>
  <li>Pilihan 2 「あがる」 digunakan untuk naik ke lantai atas atau masuk ke dalam rumah.</li>
  <li>Pilihan 4 「はしる」 (berlari) tidak berpasangan dengan partikel に untuk objek sepeda di struktur ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kolokasi penting kendaraan:<br />• <strong>[Kendaraan] に 乗る (のる)</strong> = Naik kendaraan.<br />• <strong>[Kendaraan] を 降りる (おりる)</strong> = Turun dari kendaraan.</blockquote>`,

  "ltw-265": `<p><strong>【Arti Kalimat】</strong><br />いりぐちで チケットを （ <strong>みせなければ</strong> ） なりません。<br /><em>(Di pintu masuk, tiketnya [harus diperlihatkan].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．みなければ</strong> : jika tidak melihat (dari みる)</li>
  <li><strong>2．あげなければ</strong> : jika tidak memberikan (dari あげる)</li>
  <li><strong>3．とらなければ</strong> : jika tidak mengambil (dari とる)</li>
  <li><strong>4．みせなければ</strong> : jika tidak memperlihatkan/menunjukkan (dari みせる)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (みせなければ)</strong>. Kalimat ini menggunakan pola tata bahasa keharusan <strong>「〜なければ なりません」 (harus...)</strong>. Di area <strong>いりぐち (pintu masuk)</strong>, tindakan yang wajib dilakukan terhadap <strong>チケット (tiket/karcis)</strong> agar dapat masuk adalah memperlihatkan atau menunjukkannya kepada petugas, yaitu <strong>みせる (見せる - memperlihatkan/menunjukkan)</strong>.</li>
  <li>Pilihan 1 「みなければ」 (harus melihat) kurang tepat secara makna sosial.</li>
  <li>Pilihan 2 「あげなければ」 (harus memberikan) tidak tepat karena tiket biasanya hanya diperlihatkan untuk diperiksa/disobek sedikit oleh petugas, bukan diserahkan secara total.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata kerja <strong>見せる (みせる - miseru)</strong> artinya "memperlihatkan" atau "menunjukkan". Bedakan dengan kata <strong>見る (みる - miru)</strong> yang berarti "melihat". Ditunjukkan kepada siapa menggunakan partikel **に** (contoh: 先生に見せる - menunjukkan kepada guru).</blockquote>`,

  "ltw-271": `<p><strong>【Arti Kalimat】</strong><br />（ <strong>さいきん</strong> ） パソコンの ちょうしが わるいんです。<br /><em>([Akhir-akhir ini] kondisi komputer saya buruk.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．これから</strong> : mulai sekarang / setelah ini</li>
  <li><strong>2．つぎに</strong> : selanjutnya / urutan berikutnya</li>
  <li><strong>3．それから</strong> : setelah itu / lalu</li>
  <li><strong>4．さいきん</strong> : akhir-akhir ini / belakangan ini</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (さいきん)</strong>. Kalimat berakhiran <strong>わるいんです (sedang buruk kondisinya)</strong> yang menunjukkan status keadaan saat ini. Kata keterangan waktu yang tepat untuk menyatakan keadaan atau kebiasaan baru yang terjadi di masa-masa sekarang adalah <strong>さいきん (最近 - saikin - akhir-akhir ini)</strong>.</li>
  <li>Pilihan 1 「これから」 merujuk pada rencana masa depan.</li>
  <li>Pilihan 2 「つぎに」 dan pilihan 3 「それから」 digunakan untuk menyambung proses instruksi bertahap, bukan kalimat tunggal seperti ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata <strong>最近 (さいきん - saikin)</strong> menerangkan rentang waktu yang dekat dengan masa sekarang (bisa sedikit di masa lampau atau kondisi yang masih terus berlangsung hingga kini).</blockquote>`,

  "ltw-272": `<p><strong>【Arti Kalimat】</strong><br />だいがくを でたら、（ <strong>すぐ</strong> ） はたらきます。<br /><em>(Setelah lulus dari universitas, saya akan [segera] bekerja.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．すぐ</strong> : segera / langsung (tanpa jeda waktu)</li>
  <li><strong>2．つぎに</strong> : selanjutnya / berikutnya</li>
  <li><strong>3．もう</strong> : sudah / lagi</li>
  <li><strong>4．これから</strong> : mulai sekarang</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (すぐ)</strong>. Kalimat menggunakan pengandaian/urutan waktu <strong>だいがくを でたら (setelah lulus kuliah - dari kata 出る - deru)</strong>. Keinginan untuk langsung memulai pekerjaan sesegera mungkin diungkapkan dengan kata keterangan <strong>すぐ (sugu - segera/langsung)</strong>.</li>
  <li>Pilihan 2 「つぎに」 kurang tepat karena biasanya digunakan dalam teks instruksi langkah demi langkah.</li>
  <li>Pilihan 3 「もう」 (sudah) tidak logis dengan kata kerja bentuk akan datang 「はたらきます」.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata keterangan <strong>すぐ (sugu)</strong> menunjukkan jarak waktu yang sangat singkat atau instan antara satu kejadian dengan kejadian berikutnya.</blockquote>`,

  "ltw-273": `<p><strong>【Arti Kalimat】</strong><br />だいがくに はいったら、りょうしんと （ <strong>べつべつに</strong> ） すみます。<br /><em>(Setelah masuk universitas, saya akan tinggal [secara terpisah] dari orang tua.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．じぶんで</strong> : oleh diri sendiri / secara mandiri (melakukan aksi/tugas)</li>
  <li><strong>2．ひとりで</strong> : sendirian (jumlah pelaku satu orang)</li>
  <li><strong>3．べつべつに</strong> : secara terpisah / masing-masing</li>
  <li><strong>4．ふたりで</strong> : berdua</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (べつべつに)</strong>. Kalimat memiliki komponen penyerta <strong>りょうしんと (dengan orang tua)</strong>. Jika seseorang berkuliah dan tidak lagi tinggal bersama orang tuanya, situasi ini dinyatakan sebagai "tinggal terpisah dengan orang tua", yaitu <strong>べつべつに (別々に - terpisah/masing-masing)</strong>.</li>
  <li>Pilihan 2 「ひとりで」 (sendirian) salah secara tata bahasa karena bertentangan dengan partikel penyerta 「りょうしんと」.</li>
  <li>Pilihan 4 「ふたりで」 (berdua) juga tidak cocok dengan struktur 「りょうしんと」.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>別々に (べつべつに - betsubetsu ni)</strong> = terpisah / sendiri-sendiri.<br />• Lawan katanya adalah <strong>一緒に (いっしょに - issho ni)</strong> = bersama-sama / bersanding.</blockquote>`,

  "ltw-274": `<p><strong>【Arti Kalimat】</strong><br />よく くにの ことを おもいだします。（ <strong>とくに</strong> ） ははの ことを おもいだします。<br /><em>(Saya sering teringat tentang negara asal saya. [Khususnya], saya teringat tentang ibu saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．とくに</strong> : khususnya / terutama</li>
  <li><strong>2．ほかに</strong> : selain itu / yang lainnya</li>
  <li><strong>3．あとで</strong> : nanti / kemudian</li>
  <li><strong>4．いちど</strong> : satu kali / pernah sekali</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (とくに)</strong>. Kalimat pertama menyebutkan hal umum: teringat tentang negara asal (くにのこと). Kalimat kedua menyebutkan satu objek spesifik dan mendalam dari ingatan tersebut yaitu ibu (ははのこと). Kata keterangan yang tepat untuk menekankan objek paling utama/spesifik dari kelompok umum adalah <strong>とくに (特に - tokuni - khususnya/terutama)</strong>.</li>
  <li>Pilihan 2 「ほかに」 (selain itu) digunakan untuk menunjukkan hal tambahan di luar yang dibicarakan.</li>
  <li>Pilihan 3 「あとで」 (nanti) dan pilihan 4 「いちど」 (sekali) tidak cocok secara logika kalimat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan <strong>特に (とくに)</strong> untuk mempersempit fokus dari kategori umum ke contoh yang paling menonjol:<br />• 日本料理が好きです。<strong>特に</strong>お寿司が好きです。<br />(Saya suka masakan Jepang. <strong>Khususnya</strong>, saya suka sushi.)</blockquote>`,

  "ltw-275": `<p><strong>【Arti Kalimat】</strong><br />かべに きれいな えが （ <strong>かけて</strong> ） あります。<br /><em>(Di dinding, terpajang [tergantung] lukisan yang indah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．はいて</strong> : memakai (celana/sepatu - dari はく)</li>
  <li><strong>2．かぶって</strong> : memakai (topi - dari かぶる)</li>
  <li><strong>3．かけて</strong> : menggantungkan/memajang (dari かける)</li>
  <li><strong>4．とって</strong> : mengambil (dari とる)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (かけて)</strong>. Lokasi yang diterangkan adalah <strong>かべに (di dinding)</strong> dan objeknya adalah <strong>えが (lukisan/gambar)</strong>. Kata kerja yang tepat untuk memajang gambar atau lukisan dengan cara digantung di dinding adalah <strong>かける (掛ける - menggantungkan)</strong>.</li>
  <li>Pola tata bahasa <strong>「[Kata Kerja bentuk Te] + あります」</strong> menyatakan keadaan/status hasil dari tindakan yang dilakukan dengan sengaja oleh seseorang. Bentuk Te dari かける adalah <strong>かけて</strong>.</li>
  <li>Pilihan 1 「はく」 dan pilihan 2 「かぶる」 adalah kata kerja untuk mengenakan pakaian/aksesoris tubuh.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pasangan kata penting di dinding:<br />• <strong>壁に 絵を 掛ける (かべに えを かける)</strong> = Menggantung lukisan di dinding.<br />• <strong>壁に 絵が 掛けてある (かべに えが かけてある)</strong> = Lukisan tergantung/terpajang di dinding (status).</blockquote>`,

  "ltw-281": `<p><strong>【Arti Kalimat】</strong><br />せんげつ とうきょうへ いきました。<br /><em>(Bulan lalu saya pergi ke Tokyo.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あさって、とうきょうへ いきました。</strong> : Lusa, saya pergi ke Tokyo (Salah secara tata bahasa).</li>
  <li><strong>2．いっかげつまえ、とうきょうへ いきました。</strong> : Satu bulan yang lalu, saya pergi ke Tokyo.</li>
  <li><strong>3．にかげつまえ、とうきょうへ いきました。</strong> : Dua bulan yang lalu, saya pergi to Tokyo.</li>
  <li><strong>4．いちねんまえ、とうきょうへ いきました。</strong> : Satu tahun yang lalu, saya pergi ke Tokyo.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. Kalimat asli menggunakan kata keterangan waktu <strong>せんげつ (先月 - bulan lalu)</strong>. Konsep "bulan lalu" memiliki arti yang setara dengan <strong>いっかげつまえ (一ヶ月前 - satu bulan yang lalu)</strong>.</li>
  <li>Pilihan 1 「あさって」 (lusa) menyatakan masa depan dan tidak cocok dipadukan dengan kata kerja lampau 「いきました」.</li>
  <li>Pilihan 3 (2 bulan lalu) dan pilihan 4 (1 tahun lalu) salah secara kalkulasi waktu.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Persamaan keterangan waktu:<br />• <strong>先月 (せんげつ)</strong> = Bulan lalu.<br />• <strong>一ヶ月前 (いっかげつまえ)</strong> = Satu bulan yang lalu.</li>
  <li>• <strong>先週 (せんしゅう)</strong> = Minggu lalu ＝ 一週間前 (いっしゅうかんまえ) = Satu minggu yang lalu.</blockquote>`,

  "ltw-282": `<p><strong>【Arti Kalimat】</strong><br />パンを やっつ かいました。<br /><em>(Saya membeli roti sebanyak delapan buah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．パンを ３つ かいました。</strong> : Saya membeli roti sebanyak 3 buah.</li>
  <li><strong>2．パンを ４つ かいました。</strong> : Saya membeli roti sebanyak 4 buah.</li>
  <li><strong>3．パンを ６つ かいました。</strong> : Saya membeli roti sebanyak 6 buah.</li>
  <li><strong>4．パンを ８つ かいました。</strong> : Saya membeli roti sebanyak 8 buah.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. Kata bilangan asli Jepang untuk menyebut 8 buah barang adalah <strong>やっつ (八つ - yattsu)</strong>. Kalimat pada pilihan 4 yang tertulis <strong>８つ (yattsu / hattsu)</strong> memiliki arti yang sama persis.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan seri bilangan benda asli Jepang (1 s.d. 10):<br />1つ (ひとつ), 2つ (ふたつ), 3つ (みっつ), 4つ (よっつ), 5つ (いつつ), 6つ (むっつ), 7つ (ななつ), 8つ (やっつ), 9つ (ここのつ), 10 (とお).</blockquote>`,

  "ltw-283": `<p><strong>【Arti Kalimat】</strong><br />あの ひとは わたしの ははの おとうとです。<br /><em>(Orang itu adalah adik laki-laki dari ibu saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あの ひとは わたしの きょうだいです。</strong> : Orang itu adalah saudara kandung saya.</li>
  <li><strong>2．あの ひときは わたしの おじさんです。</strong> : Orang itu adalah paman saya.</li>
  <li><strong>3．あの ひとは わたしの おじいさんです。</strong> : Orang itu adalah kakek saya.</li>
  <li><strong>4．あの ひとは わたしの むすこです。</strong> : Orang itu adalah anak laki-laki saya.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. Kalimat soal menyatakan orang tersebut adalah <strong>ははの おとうと (adik laki-laki ibu)</strong>. Sebutan untuk saudara laki-laki dari orang tua (ayah/ibu) adalah paman, yang dalam bahasa Jepang disebut <strong>おじ / おじさん (oji/ojisan)</strong>.</li>
  <li>Pilihan 1 「きょうだい」 (saudara kandung), pilihan 3 「おじいさん」 (kakek), dan pilihan 4 「むすこ」 (anak laki-laki) salah secara kekerabatan keluarga.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Sebutan kerabat keluarga dalam bahasa Jepang (untuk orang lain):<br />• Paman = <strong>おじさん</strong><br />• Bibi = <strong>おばさん</strong><br />• Kakek = <strong>おじいさん</strong> (perhatikan vokal panjang)<br />• Nenek = <strong>おばあさん</strong> (perhatikan vokal panjang)</blockquote>`,

  "ltw-284": `<p><strong>【Arti Kalimat】</strong><br />ははは りょうりを つくって います。<br /><em>(Ibu sedang membuat masakan [memasak].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ははは げんかんに います。</strong> : Ibu berada di pintu masuk rumah (genkan).</li>
  <li><strong>2．ははは おてあらいに います。</strong> : Ibu berada di toilet.</li>
  <li><strong>3．ははは おふろに います。</strong> : Ibu berada di kamar mandi (bath/ofuro).</li>
  <li><strong>4．ははは だいどころに います。</strong> : Ibu berada di dapur.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. Kalimat asli menyebutkan ibu sedang melakukan kegiatan <strong>りょうりを つくる (membuat masakan/memasak)</strong>. Area di dalam rumah yang diperuntukkan khusus untuk aktivitas memasak adalah dapur, yang dalam bahasa Jepang disebut <strong>だいどころ (台所 - daidokoro)</strong>.</li>
  <li>Pilihan 1, 2, dan 3 adalah ruangan lain yang tidak umum digunakan untuk memasak makanan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Nama-nama ruangan di dalam rumah:<br />• <strong>台所 (だいどころ - daidokoro)</strong> = Dapur<br />• <strong>寝室 (しんしつ - shinshitsu)</strong> = Kamar tidur<br />• <strong>玄関 (げんかん - genkan)</strong> = Pintu masuk<br />• <strong>お手洗い (おてあらい - o-tearai)</strong> = Toilet/W.C.</blockquote>`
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
