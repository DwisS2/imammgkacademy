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
  "ltw-225": `<p><strong>【Arti Kalimat】</strong><br />あそこに ねこが （ <strong>いっぴき</strong> ） います。<br /><em>(Di sebelah sana ada seekor kucing.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いちまい (ichimai)</strong> : lembar (satuan benda tipis/kertas)</li>
  <li><strong>2．いっさつ (issatsu)</strong> : buah / eksemplar (satuan buku/dokumen berjilid)</li>
  <li><strong>3．いっこ (ikko)</strong> : buah / biji (satuan benda kecil bulat/kotak umum)</li>
  <li><strong>4．いっぴき (ippiki)</strong> : ekor (satuan hewan kecil)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (いっぴき)</strong>. Subjek kalimat yang dihitung adalah <strong>ねこ (kucing - hewan kecil)</strong>. Satuan hitung khusus (counter word) untuk hewan kecil seperti kucing, anjing, ikan, atau serangga dalam bahasa Jepang adalah <strong>〜ひき / 〜びき / 〜ぴき (匹 - hiki/biki/piki)</strong>. Penggabungan dengan angka 1 dibaca secara khusus yaitu <strong>いっぴき (ippiki - 1 ekor)</strong>.</li>
  <li>Pilihan lainnya salah secara penggolongan jenis benda/makhluk hidup yang dihitung.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan perubahan bunyi pada hitungan satuan hewan kecil (匹 - hiki):<br />• 1 ekor = <strong>いっぴき</strong> (ippiki)<br />• 2 ekor = <strong>にひき</strong> (nihiki)<br />• 3 ekor = <strong>さんびき</strong> (sanbiki) (mengalami modifikasi bunyi bersuara)<br />• 4 ekor = <strong>よんひき</strong> (yonhiki)</blockquote>`,

  "ltw-231": `<p><strong>【Arti Kalimat】</strong><br />でんしゃの （ <strong>きっぷ</strong> ）を かいましょう。<br /><em>(Mari membeli tiket kereta.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．てがみ (tegami)</strong> : surat</li>
  <li><strong>2．きって (kitte)</strong> : perangko</li>
  <li><strong>3．ふうとう (fuutou)</strong> : amplop</li>
  <li><strong>4．きっぷ (kippu)</strong> : tiket (kereta / bus)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (きっぷ)</strong>. Kata penunjuk kendaraan di awal kalimat adalah <strong>でんしゃ (kereta)</strong>. Dokumen wajib yang dibeli untuk menaiki transportasi umum kereta api adalah tiket perjalanan, yaitu <strong>きっぷ (切符 - kippu)</strong>.</li>
  <li>Pilihan 1 「てがみ」 (surat) dan Pilihan 3 「ふうとう」 (amplop) digunakan untuk komunikasi pos.</li>
  <li>Pilihan 2 「きって」 (perangko) dibeli khusus untuk ditempel di amplop surat, bukan untuk naik kereta.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dua kata ini sangat sering mengecoh di tingkat N5 karena bunyinya yang hampir mirip:<br />• <strong>きっぷ (kippu)</strong> = Tiket perjalanan (kereta/bus/pesawat)<br />• <strong>きって (kitte)</strong> = Perangko (surat pos)</blockquote>`,

  "ltw-232": `<p><strong>【Arti Kalimat】</strong><br />わたしの うちは こうえんの （ <strong>となり</strong> ）です。<br /><em>(Rumah saya di [sebelah] taman.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．となり (tonari)</strong> : sebelah / samping (bersebelahan langsung)</li>
  <li><strong>2．つぎ (tsugi)</strong> : berikutnya / urutan selanjutnya</li>
  <li><strong>3．した (shita)</strong> : bawah</li>
  <li><strong>4．うえ (ue)</strong> : atas</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (となり)</strong>. Kalimat ini menerangkan letak posisi rumah pembicara (わたしのうち) relatif terhadap taman (こうえん). Kata penunjuk posisi horizontal yang bersebelahan erat/langsung di samping adalah <strong>となり (隣 - tonari)</strong>.</li>
  <li>Pilihan 2 「つぎ」 menyatakan urutan logis (berikutnya), bukan posisi spasial rumah tinggal terhadap taman.</li>
  <li>Pilihan 3 「した」 (bawah) dan Pilihan 4 「うえ」 (atas) tidak logis untuk menjelaskan posisi rumah tinggal terhadap taman terbuka.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perbedaan kata letak posisi samping:<br />• <strong>となり (tonari - sebelah)</strong>: Digunakan untuk benda yang bersebelahan langsung dan sejenis/memiliki hubungan erat (contoh: rumah tetangga sebelah).<br />• <strong>よこ (yoko - samping)</strong>: Menunjukkan arah samping secara horizontal umum tanpa batas kedekatan khusus.</blockquote>`,

  "ltw-233": `<p><strong>【Arti Kalimat】</strong><br />なつやすみに ふじさんに （ <strong>のぼりました</strong> ）。<br /><em>(Pada liburan musim panas, saya [mendaki] Gunung Fuji.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．みました (mimashita)</strong> : melihat (dari みる)</li>
  <li><strong>2．あいました (aimashita)</strong> : bertemu (dari あう)</li>
  <li><strong>3．のりました (norimashita)</strong> : naik kendaraan (dari のる)</li>
  <li><strong>4．のぼりました (noborimashita)</strong> : mendaki / memanjat (dari のぼる)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (のぼりました)</strong>. Sebelum tanda kurung terdapat partikel tujuan arah <strong>に (ni)</strong> yang dipadukan dengan objek gunung yaitu 「ふじさんに」. Kata kerja khusus untuk naik dengan cara mendaki gunung adalah <strong>のぼる (登る - noboru)</strong>. Bentuk lampau sopannya adalah <strong>のぼりました</strong>.</li>
  <li>Pilihan 1 「みました」 (melihat) salah karena wajib dipadukan dengan partikel objek <strong>を (wo)</strong> (contoh: 富士山を 見ました).</li>
  <li>Pilihan 2 「あいました」 digunakan untuk bertemu orang.</li>
  <li>Pilihan 3 「のりました」 digunakan khusus untuk menaiki kendaraan (seperti kereta/sepeda) dengan partikel に.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat kolokasi (pasangan kata) tetap mendaki gunung:<br />• <strong>山に 登る (やまに のぼる - yama ni noboru)</strong> = mendaki gunung.</blockquote>`,

  "ltw-234": `<p><strong>【Arti Kalimat】</strong><br />うちの となりに おばあさんが （ <strong>すんで</strong> ） います。<br /><em>(Di sebelah rumah saya, seorang nenek [tinggal].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いって (itte)</strong> : pergi (dari いく)</li>
  <li><strong>2．すんで (sunde)</strong> : tinggal / menetap (dari すむ)</li>
  <li><strong>3．あるいて (aruite)</strong> : berjalan kaki (dari あるく)</li>
  <li><strong>4．だして (dashite)</strong> : mengeluarkan / mengirimkan (dari だす)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (すんで)</strong>. Kalimat tersebut menerangkan keberadaan tetangga sebelah rumah (うちのとなり) yaitu seorang nenek (おばあさん). Pola kalimat untuk menyatakan menetap atau tinggal di suatu tempat adalah <strong>「[Tempat] に 住んでいます (sunde imasu)」</strong>.</li>
  <li>Pilihan 1 「いって います」 (sedang pergi) kurang tepat untuk mendeskripsikan tetangga sebelah rumah secara menetap.</li>
  <li>Pilihan 3 「あるいて」 (berjalan kaki) tidak cocok dengan struktur tata bahasa keberadaan statis di kalimat ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata kerja <strong>住む (すむ - sumu)</strong> hampir selalu digunakan dalam bentuk sedang berlangsung <strong>住んでいます (sunde imasu)</strong> untuk menunjukkan keadaan tinggal saat ini.</blockquote>`,

  "ltw-241": `<p><strong>【Arti Kalimat】</strong><br />（ <strong>まず</strong> ） ここを おして ください。それから おかねを いれます。<br /><em>([Pertama-tama], tolong tekan di sini. Setelah itu masukkan uangnya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．そして (soshite)</strong> : lalu / kemudian (menghubungkan kalimat)</li>
  <li><strong>2．それから (sore kara)</strong> : setelah itu / lalu</li>
  <li><strong>3．まず (mazu)</strong> : pertama-tama / terlebih dahulu</li>
  <li><strong>4．つぎに (tsugi ni)</strong> : berikutnya / selanjutnya</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (まず)</strong>. Kalimat kedua diawali dengan kata <strong>それから (setelah itu)</strong> yang menyatakan langkah kelanjutan. Oleh karena itu, bagian awal kalimat pertama harus menyatakan langkah awal/pembuka instruksi, yaitu kata keterangan <strong>まず (mazu - pertama-tama)</strong>.</li>
  <li>Pilihan lainnya: 「그리고 / そして」, 「それから」, dan 「つぎに」 adalah kata sambung kelanjutan, tidak ditaruh di awal instruksi paling pertama.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan kata keterangan urutan proses (Sequential adverbs) berikut untuk menjelaskan panduan langkah:<br />• <strong>まず (mazu)</strong>: Pertama-tama / Terlebih dahulu.<br />• <strong>次に (つぎに - tsugi ni)</strong>: Selanjutnya.<br />• <strong>それから (sore kara)</strong>: Setelah itu.</blockquote>`,

  "ltw-242": `<p><strong>【Arti Kalimat】</strong><br />じかんが ありますから、（ <strong>ゆっくり</strong> ） たべましょう。<br /><em>(Karena ada waktu, mari makan [dengan santai/perlahan].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．まっすぐ (massugu)</strong> : lurus (arah jalan)</li>
  <li><strong>2．すぐに (sugu ni)</strong> : segera / langsung</li>
  <li><strong>3．いそいで (isoide)</strong> : dengan cepat / terburu-buru</li>
  <li><strong>4．ゆっくり (yukkuri)</strong> : perlahan-lahan / dengan santai</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (ゆっくり)</strong>. Alasan di awal kalimat adalah <strong>じかんが ありますから (karena masih ada waktu)</strong>. Sikap melakukan aktivitas yang paling cocok ketika tidak dikejar waktu adalah dengan perlahan, santai, dan tidak tergesa-gesa, yaitu <strong>ゆっくり (yukkuri)</strong>.</li>
  <li>Pilihan 2 「すぐに」 (segera) dan Pilihan 3 「いそいで」 (terburu-buru) kontradiktif dengan kepemilikan waktu luang yang lapang.</li>
  <li>Pilihan 1 「まっすぐ」 adalah kata keterangan arah berjalan, tidak nyambung dengan cara makan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata keterangan <strong>ゆっくり (yukkuri)</strong> sangat umum digunakan untuk mempersilakan orang lain menikmati aktivitasnya tanpa beban:<br />• <strong>ゆっくり 話してください</strong> = Tolong bicara perlahan.<br />• <strong>ゆっくり 休んでください</strong> = Silakan beristirahat dengan santai.</blockquote>`,

  "ltw-243": `<p><strong>【Arti Kalimat】</strong><br />あねと（ <strong>よく</strong> ） デパートへ かいものに いきます。<br /><em>(Saya [sering] pergi berbelanja ke departement store bersama kakak perempuan saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．もっと (motto)</strong> : lebih / lagi (tingkat derajat)</li>
  <li><strong>2．まだ (mada)</strong> : belum / masih (keterangan waktu)</li>
  <li><strong>3．もうすこし (mou sukoshi)</strong> : sedikit lagi</li>
  <li><strong>4．よく (yoku)</strong> : sering / dengan baik (keterangan frekuensi)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (よく)</strong>. Kalimat ini mengekspresikan rutinitas kebiasaan pergi berbelanja ke toko swalayan (デパートへ かいものに いきます). Kata keterangan yang tepat untuk menerangkan frekuensi intensitas "sering" adalah <strong>よく (yoku)</strong>.</li>
  <li>Pilihan lainnya: 「もっと」, 「まだ」, dan 「もうすこし」 tidak digunakan untuk menerangkan frekuensi kebiasaan positif seperti ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan skala tingkatan kata keterangan frekuensi (Adverbs of frequency) N5:<br />• <strong>よく (yoku)</strong>: sering / selalu<br />• <strong>ときどき (tokidoki)</strong>: kadang-kadang<br />• <strong>あまり (amari) + Negatif</strong>: tidak begitu sering / jarang<br />• <strong>全然 (ぜんぜん - zenzen) + Negatif</strong>: sama sekali tidak pernah</blockquote>`,

  "ltw-244": `<p><strong>【Arti Kalimat】</strong><br />にほんの カメラは （ <strong>たかい</strong> ）です。<br /><em>(Kamera Jepang [mahal].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．にぎやか (nigiyaka)</strong> : ramai / meriah (kata sifat-na)</li>
  <li><strong>2．たかい (takai)</strong> : mahal / tinggi (kata sifat-i)</li>
  <li><strong>3．ながい (nagai)</strong> : panjang (kata sifat-i)</li>
  <li><strong>4．おおぜい (oozei)</strong> : banyak orang (kata keterangan jumlah manusia)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (たかい)</strong>. Subjek kalimat adalah produk barang dagangan yaitu <strong>カメラ (kamera)</strong>. Dari semua pilihan kata sifat, sifat komersial kamera yang paling lazim dinyatakan adalah mahal, yaitu <strong>たかい (高い - takai)</strong>.</li>
  <li>Pilihan 1 「にぎやか」 hanya untuk suasana tempat ramai.</li>
  <li>Pilihan 3 「ながい」 menggambarkan ukuran fisik panjang, kurang tepat mendeskripsikan kamera secara umum.</li>
  <li>Pilihan 4 「おおぜい」 khusus untuk jumlah manusia.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat homofon dari kata <strong>高い (たかい - takai)</strong>:<br />• Berhubungan dengan uang: **mahal** (lawan kata: 安い - やすい - murah).<br />• Berhubungan dengan ukuran fisik: **tinggi** (lawan kata: 低い - ひくい - rendah).</blockquote>`,

  "ltw-245": `<p><strong>【Arti Kalimat】</strong><br />ワンさんに ちゅうごくごを （ <strong>ならいました</strong> ）。<br /><em>(Saya [belajar] bahasa Mandarin dari Wang-san.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．べんきょうしました (benkyou shimashitai)</strong> : belajar (secara mandiri / umum)</li>
  <li><strong>2．ならいました (naraimashita)</strong> : belajar / diajar (dari seseorang - dari ならう)</li>
  <li><strong>3．もらいました (moraimashita)</strong> : menerima (barang konkret)</li>
  <li><strong>4．かりました (karimashita)</strong> : meminjam (barang mati)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (ならいました)</strong>. Kalimat ini menggunakan partikel <strong>に (ni - dari)</strong> setelah nama orang yaitu 「ワンさんに」 yang menunjukkan sumber pemberi ilmu. Kata kerja untuk "belajar dari bimbingan seseorang" adalah <strong>習う (ならう - narau)</strong>. Bentuk lampau sopannya adalah <strong>ならいました</strong>.</li>
  <li>Pilihan 1 「べんきょうしました」 kurang tepat di sini karena tidak berpasangan langsung dengan pola 「[Orang] に」 untuk menunjukkan guru/sumber pemberi pelajaran secara pasif di kalimat ini.</li>
  <li>Pilihan 3 「もらいました」 untuk benda fisik, bukan bahasa.</li>
  <li>Pilihan 4 「かりました」 untuk meminjam barang pinjaman.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perbedaan cara belajar:<br />• <strong>勉強する (benkyou suru)</strong>: belajar secara mandiri, lewat buku, atau proses belajar umum.<br />• <strong>習う (ならう - narau)</strong>: belajar dari orang lain yang mengajari (seperti les, guru, atau teman).</blockquote>`,

  "ltw-26069": `<p><strong>【Arti Kalimat】</strong><br />ちちは いま でかけて います。<br /><em>(Ayah sekarang sedang pergi keluar rumah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ちちは いま いえを でます。</strong> : Ayah sekarang akan keluar dari rumah.</li>
  <li><strong>2．ちちは いま いえに います。</strong> : Ayah sekarang ada di dalam rumah.</li>
  <li><strong>3．ちちは いま いえに つきます。</strong> : Ayah sekarang tiba di rumah.</li>
  <li><strong>4．ちちは いま いえに いません。</strong> : Ayah sekarang tidak ada di rumah.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (ちちは いま いえに いません。)</strong>. Kalimat soal menyatakan <strong>でかけて います (sedang pergi keluar/bepergian)</strong>. Akibat langsung dari seseorang yang statusnya sedang pergi keluar rumah adalah orang tersebut saat ini **tidak ada di rumah**, yang setara dengan kalimat <strong>いえに いません (tidak ada di rumah)</strong>.</li>
  <li>Pilihan 1 「いえを でます」 (akan keluar rumah) menunjukkan aksi yang baru akan dimulai, bukan status keberadaan saat ini.</li>
  <li>Pilihan 2 「いえに います」 (ada di rumah) adalah lawan arti kata.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Materi ini menguji kemampuan parafrasa (paraphrasing) atau sinonim logis:<br />• <strong>でかけている (sedang pergi keluar)</strong> = <strong>家にいない (tidak berada di rumah)</strong>.</blockquote>`,

  "ltw-26070": `<p><strong>【Arti Kalimat】</strong><br />にちようびは しょくどうが やすみです。<br /><em>(Hari Minggu kantin libur.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．にちようびは しょくどうが あいて います。</strong> : Hari Minggu kantin sedang buka.</li>
  <li><strong>2．にちようびは しょくどうが しまって います。</strong> : Hari Minggu kantin sedang tutup.</li>
  <li><strong>3．にちようびは しょくどうが こんで います。</strong> : Hari Minggu kantin sedang ramai/padat.</li>
  <li><strong>4．にちようびは しょくどうが やって います。</strong> : Hari Minggu kantin sedang buka/beroperasi.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (にちようびは しょくどうが しまって います。)</strong>. Soal menyatakan kantin tersebut <strong>やすみです (libur / tutup)</strong> pada hari Minggu. Toko atau kantin yang sedang libur/tutup diungkapkan dengan kata kerja <strong>閉まる (しまる - shimaru)</strong> bentuk sedang berlangsung pasif yaitu <strong>しまって います (sedang tutup)</strong>.</li>
  <li>Pilihan 1 「あいて います」 (buka) dan Pilihan 4 「やって います」 (beroperasi/buka) merupakan lawan kata.</li>
  <li>Pilihan 3 「こんで います」 berarti ramai penuh pembeli.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat antonim operasional tempat usaha:<br />• <strong>休み (やすみ) / 閉まっている (しまっている)</strong> = Libur / Sedang tutup.<br />• <strong>開いている (あいている) / やっている</strong> = Sedang buka / Beroperasi.</blockquote>`,

  "ltw-26071": `<p><strong>【Arti Kalimat】</strong><br />あしたは たぶん いい てんきでしょう。<br /><em>(Besok mungkin cuacanya bagus.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あしたは たぶん あめが ふるでしょう。</strong> : Besok mungkin akan turun hujan.</li>
  <li><strong>2．あしたは たぶん ゆきが ふるでしょう。</strong> : Besok mungkin akan turun salju.</li>
  <li><strong>3．あしたは たぶん はれるでしょう。</strong> : Besok mungkin akan cerah.</li>
  <li><strong>4．あしたは たぶん くもるでしょう。</strong> : Besok mungkin akan mendung.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (あしたは たぶん はれるでしょう。)</strong>. Frasa <strong>いい てんき (cuaca bagus/baik)</strong> dalam konteks prakiraan cuaca bermakna hari tersebut cerah tidak hujan/mendung. Kondisi cuaca cerah diungkapkan dengan kata kerja <strong>晴れる (はれる - hareru - menjadi cerah)</strong>.</li>
  <li>Pilihan lainnya: 「あめがふる」 (hujan), 「ゆきがふる」 (salju), dan 「くもる」 (mendung) merujuk pada kondisi cuaca buruk/kurang baik.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Persamaan kata cuaca:<br />• <strong>いい天気 (ii tenki) = 晴れ (はれ - hare) / 晴れる (hareru)</strong>.</li>
  <li>• <strong>悪い天気 (warui tenki) = 雨 (あめ - ame) / 曇り (くもり - kumori)</strong>.</blockquote>`,

  "ltw-26072": `<p><strong>【Arti Kalimat】</strong><br />おばあさんは この まちを でたことは いちども ありません。<br /><em>(Nenek belum pernah sekalipun meninggalkan kota ini.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おばあさんは ずっと この まちに いました。</strong> : Nenek selalu berada di kota ini.</li>
  <li><strong>2．おばあさんは ほかの まちへ いきました。</strong> : Nenek telah pergi ke kota lain.</li>
  <li><strong>3．おばあさんは このまちを でたことは いちどしか ありません。</strong> : Nenek hanya pernah meninggalkan kota ini sekali.</li>
  <li><strong>4．おばあさんは これからも ずっと この まちに います。</strong> : Nenek kedepannya juga akan selalu berada di kota ini.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (おばあさんは ずっと この まちに いました。)</strong>. Kalimat soal menyatakan nenek belum pernah sekalipun keluar/meninggalkan kota ini (<strong>でたことは いちども ありません</strong>). Logika kalimat yang setara adalah nenek selalu tinggal menetap di kota tersebut sepanjang waktunya di masa lalu, yaitu <strong>ずっと この まちに いました (selalu berada di kota ini)</strong>.</li>
  <li>Pilihan 2 dan 3 bertentangan dengan informasi soal.</li>
  <li>Pilihan 4 menggunakan pola masa depan (これからも), sedangkan soal membicarakan riwayat hidup masa lalu.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pahami transformasi logika penolakan mutlak:<br />• <strong>一度も 〜ない (belum pernah sekalipun...)</strong> = <strong>ずっと 〜ていた (selalu dalam keadaan...)</strong>.</blockquote>`,

  "ltw-26073": `<p><strong>【Arti Kalimat】</strong><br />まいあさ ６じに おきますが、 きょうは ３0ぷん はやく おきました。<br /><em>(Setiap pagi saya bangun jam 6, tetapi hari ini saya bangun 30 menit lebih cepat.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きょうは ６じに おきました。</strong> : Hari ini saya bangun jam 6.</li>
  <li><strong>2．きょうは ６じはんに おきました。</strong> : Hari ini saya bangun jam 6:30.</li>
  <li><strong>3．きょうは ６じ３０ぷんに おきました。</strong> : Hari ini saya bangun jam 6 lewat 30 menit.</li>
  <li><strong>4．きょうは ５じ３０ぷんに おしました。</strong> : Hari ini saya bangun jam 5:30.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (きょうは ５じ３０ぷんに おきました。)</strong>. Waktu bangun harian adalah jam 6:00 (６じ). Pada hari ini bangun 30 menit lebih cepat (<strong>３０ぷん はやく</strong>). Melakukan pengurangan waktu: Jam 6:00 pagi dikurangi 30 menit adalah jam 5:30 pagi, yang dibaca <strong>５じ３０ぷん (五時三十分)</strong> atau <strong>５じはん</strong>.</li>
  <li>Pilihan 2 dan 3 salah karena jam 6:30 berarti bangun lebih lambat/terlambat (おそく) 30 menit.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Konsep pergeseran waktu dasar:<br />• <strong>早い (はやい - hayai)</strong> = Lebih cepat / lebih awal (dikurangi dari waktu normal).<br />• <strong>遅い (おそい - osoi)</strong> = Lebih lambat / terlambat (ditambah dari waktu normal).</blockquote>`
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
