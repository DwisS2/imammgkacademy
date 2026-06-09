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
  "ltw-195": `<p><strong>【Arti Kalimat】</strong><br />げんかんで くつを （ <strong>ぬいで</strong> ） あがって ください。<br /><em>(Tolong lepas sepatu di pintu masuk [genkan], lalu silakan masuk.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ぬいで (nuide)</strong> : melepas (pakaian / sepatu - dari ぬぐ)</li>
  <li><strong>2．はいて (haite)</strong> : memakai (celana / sepatu - dari はく)</li>
  <li><strong>3．きて (kite)</strong> : memakai (baju atasan) / datang</li>
  <li><strong>4．はしって (hashitte)</strong> : berlari</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (ぬいで)</strong>. Kalimat ini menggambarkan etika bertamu di Jepang. Di area pintu masuk rumah Jepang (<strong>げんかん</strong> - genkan), seseorang harus melepas sepatu (くつ) sebelum dipersilakan melangkah naik masuk ke area dalam rumah (あがる - agaru). Kata kerja untuk "melepas pakaian/sepatu" adalah <strong>脱ぐ (ぬぐ - nugu)</strong>, yang bentuk sambung te-nya adalah <strong>ぬいで</strong>.</li>
  <li>Pilihan 2 「はいて」 (memakai sepatu) kontradiktif dengan etika melepas sepatu di genkan.</li>
  <li>Pilihan 3 「きて」 (memakai baju) tidak digunakan untuk alas kaki.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat dua area penting rumah Jepang:<br />• <strong>玄関 (げんかん - genkan)</strong>: area batas luar tempat melepas sepatu.<br />• <strong>上がる (あがる - agaru)</strong>: naik ke lantai kayu bagian dalam rumah.<br />• <strong>靴を脱ぐ (くつをぬぐ)</strong> = melepas sepatu.</blockquote>`,

  "ltw-201": `<p><strong>【Arti Kalimat】</strong><br />えいがかんの まえで ともだちを （ <strong>まちます</strong> ）。<br /><em>(Saya menunggu teman di depan bioskop.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．まちます (machimasu)</strong> : menunggu (dari まつ)</li>
  <li><strong>2．あいます (aimasu)</strong> : bertemu (dari あう)</li>
  <li><strong>3．おもいます (omoimasu)</strong> : berpikir / berpendapat (dari おもう)</li>
  <li><strong>4．はなします (hanashimasu)</strong> : berbicara (dari はなす)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (まちます)</strong>. Sebelum tanda kurung terdapat partikel objek langsung <strong>を (wo)</strong> yaitu 「ともだちを」. Di antara semua pilihan kata kerja, kata kerja <strong>まつ (matsu - menunggu)</strong> merupakan kata kerja transitif yang berpasangan dengan partikel <strong>を</strong> untuk menandai orang yang ditunggu (<strong>[Orang] を まつ</strong>).</li>
  <li>Pilihan 2 「あいます」 (bertemu) salah karena wajib berpasangan dengan partikel <strong>に (ni)</strong> (contoh: 友達に 会います - bertemu dengan teman).</li>
  <li>Pilihan 3 「おもいます」 (berpendapat) dipadukan dengan partikel <strong>と (to)</strong>.</li>
  <li>Pilihan 4 「はなします」 (berbicara) biasanya menggunakan partikel <strong>と (to)</strong> (berbicara dengan) atau <strong>に (ni)</strong> (berbicara kepada).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perhatikan partikel pasangan kata kerja sosial berikut:<br />• <strong>〜を 待つ (matsu)</strong> = menunggu...<br />• <strong>〜に 会う (au)</strong> = bertemu dengan...<br />• <strong>〜と 話す (hanasu)</strong> = berbicara dengan...</blockquote>`,

  "ltw-202": `<p><strong>【Arti Kalimat】</strong><br />コーヒーと こうちゃと （ <strong>どちら</strong> ）が いいですか。<br /><em>(Kopi dan teh hitam, yang mana yang Anda inginkan?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．どれ (dore)</strong> : yang mana (untuk 3 pilihan benda atau lebih)</li>
  <li><strong>2．どちら (dochira)</strong> : yang mana (khusus untuk membandingkan 2 pilihan benda)</li>
  <li><strong>3．だれ (dare)</strong> : siapa</li>
  <li><strong>4．どこ (doko)</strong> : di mana</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (どちら)</strong>. Kalimat ini membandingkan **dua pilihan menu minuman** yang spesifik yaitu kopi (コーヒー) dan teh hitam (こうちゃ). Dalam tata bahasa Jepang, kata tanya untuk menanyakan pilihan di antara dua objek adalah <strong>どちら (dochira)</strong>.</li>
  <li>Pilihan 1 「どれ」 salah karena dore hanya digunakan untuk menanyakan pilihan di antara tiga benda atau lebih.</li>
  <li>Pilihan 3 「だれ」 (siapa) dan Pilihan 4 「どこ」 (di mana) tidak sesuai secara fungsi kata tanya benda.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pembeda penunjuk pilihan benda:<br />• **2 Pilihan**: gunakan <strong>どちら (dochira)</strong> atau bentuk kasualnya <strong>どっち (docchi)</strong>.<br />• **3 Pilihan atau lebih**: gunakan <strong>どれ (dore)</strong>.</blockquote>`,

  "ltw-203": `<p><strong>【Arti Kalimat】</strong><br />きょうの テストは クラスで １（ <strong>ばん</strong> ）でした。<br /><em>(Ujian hari ini [saya mendapat peringkat] nomor 1 di kelas.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ばん (ban)</strong> : nomor / urutan / peringkat (番)</li>
  <li><strong>2．ぼん (bon)</strong> : batang / buah (satuan benda panjang - 本)</li>
  <li><strong>3．まい (mai)</strong> : lembar (satuan benda tipis - 枚)</li>
  <li><strong>4．だい (dai)</strong> : unit (satuan mesin/kendaraan - 台)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (ばん)</strong>. Konteks kalimat membicarakan hasil prestasi ujian di kelas (<strong>クラスで １...</strong>). Akhiran bilangan yang menunjukkan nomor urut atau peringkat hasil peringkat kelas adalah <strong>〜ばん (番 - ban)</strong>. Penggabungan kata 「１ばん」 (ichiban) berarti "nomor satu / peringkat pertama".</li>
  <li>Pilihan lainnya: 「ぼん」, 「まい」, dan 「だい」 adalah kata penggolong fisik benda, tidak digunakan untuk menghitung peringkat atau nomor urutan ujian.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata <strong>一番 (いちばん - ichiban)</strong> memiliki dua fungsi penting:<br />• Sebagai nomor urut: Nomor 1 / Peringkat pertama (seperti pada soal ini).<br />• Sebagai kata keterangan: Paling (superlatif). Contoh: 一番 好きです (Paling suka).</blockquote>`,

  "ltw-204": `<p><strong>【Arti Kalimat】</strong><br />むかしの かぞく（ <strong>しゃしん</strong> ）を みて います。<br /><em>(Saya sedang melihat [foto] keluarga zaman dulu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．どうぶつ (doubutsu)</strong> : hewan</li>
  <li><strong>2．しゃしん (shashin)</strong> : foto</li>
  <li><strong>3．ちず (chizu)</strong> : peta</li>
  <li><strong>4．でんわ (denwa)</strong> : telepon</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (しゃしん)</strong>. Kata kerja di akhir kalimat adalah <strong>みて います (sedang melihat)</strong>. Di antara semua pilihan, objek visual masa lalu (むかし) dari anggota keluarga (かぞく) yang paling umum disimpan dan dilihat/dikenang adalah foto, yaitu <strong>しゃしん (写真 - shashin)</strong>.</li>
  <li>Pilihan 1 「どうぶつ」 (hewan), Pilihan 3 「ちず」 (peta), dan Pilihan 4 「でんわ」 (telepon) tidak logis dipasangkan langsung dengan kata "keluarga" untuk dilihat secara visual dalam konteks ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat kata kerja tindakan terkait foto:<br />• <strong>写真を 撮る (shashin wo toru)</strong> = Mengambil/memotret foto.<br />• <strong>写真を 見る (shashin wo miru)</strong> = Melihat foto.</blockquote>`,

  "ltw-205": `<p><strong>【Arti Kalimat】</strong><br />やさいを かいに （ <strong>やおや</strong> ）へ いきます。<br /><em>(Saya pergi ke [toko sayur] untuk membeli sayur.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．やおや (yaoya)</strong> : toko sayur / penjual sayur</li>
  <li><strong>2．ほんや (hon-ya)</strong> : toko buku</li>
  <li><strong>3．くるまや (kuruma-ya)</strong> : toko/bengkel mobil</li>
  <li><strong>4．はなや (hana-ya)</strong> : toko bunga</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (やおや)</strong>. Kalimat tersebut menjelaskan tujuan kepergian untuk membeli sayur (<strong>やさいを かいに</strong>). Tempat yang khusus menjual sayur-sayuran dan buah-buahan segar dalam kosakata bahasa Jepang adalah toko sayur, yaitu <strong>やおや (八百屋 - yaoya)</strong>.</li>
  <li>Pilihan 2 「ほんや」 menjual buku.</li>
  <li>Pilihan 3 「くるまや」 menjual/menyediakan jasa mobil.</li>
  <li>Pilihan 4 「はなや」 menjual tanaman bunga.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Sebagian besar nama toko ritel tradisional di Jepang menggunakan akhiran <strong>〜屋 (や - ya)</strong>:<br />• <strong>本屋 (ほんや - hon-ya)</strong> = toko buku<br />• <strong>花屋 (はなや - hana-ya)</strong> = toko bunga<br />• <strong>八百屋 (やおや - yaoya)</strong> = toko sayur (bacaan khusus, dari kata kuno yang berarti menjual 800 jenis barang)</blockquote>`,

  "ltw-211": `<p><strong>【Arti Kalimat】</strong><br />ともだちが あそびに きて、へやが （ <strong>にぎやか</strong> ）です。<br /><em>(Karena teman-teman datang bermain, kamurnya menjadi [ramai].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しずか (shizuka)</strong> : sepi / tenang (kata sifat-na)</li>
  <li><strong>2．にぎやか (nigiyaka)</strong> : ramai / meriah (kata sifat-na)</li>
  <li><strong>3．すくない (sukunai)</strong> : sedikit (kata sifat-i kuantitas)</li>
  <li><strong>4．おおぜい (oozei)</strong> : banyak orang (kata keterangan jumlah)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (にぎやか)</strong>. Sebab yang diberikan adalah teman-teman datang berkunjung untuk bermain (<strong>ともだちが あそびに きて</strong>). Kehadiran berkumpulnya teman-teman akan mengubah kondisi suasana ruangan kamar menjadi heboh, hidup, atau ramai, yaitu <strong>にぎやか (賑やか - nigiyaka)</strong>.</li>
  <li>Pilihan 1 「しずか」 (sepi) bertentangan secara logika akibat kedatangan teman bertamu.</li>
  <li>Pilihan 3 「すくない」 dan Pilihan 4 「おおぜい」 adalah penunjuk kuantitas nominal manusia/benda, bukan kata sifat penjelas suasana ruangan kamar di depan kopula 「です」 secara langsung di sini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan suasana tempat yang bertolak belakang:<br />• <strong>にぎやか (nigiyaka)</strong> = ramai / meriah (karena dipenuhi orang/suara).<br />• <strong>静か (しずか - shizuka)</strong> = sepi / tenang (sunyi).</blockquote>`,

  "ltw-212": `<p><strong>【Arti Kalimat】</strong><br />わたしは ダイエットをして、３（ <strong>キロ</strong> ） やすめました。<br /><em>(Saya melakukan diet dan turun/kurus 3 [kilogram].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．メートル (meetoru)</strong> : meter</li>
  <li><strong>2．リットル (rittoru)</strong> : liter</li>
  <li><strong>3．キロ (kiro)</strong> : kilo (bisa kilogram atau kilometer)</li>
  <li><strong>4．センチ (senchi)</strong> : sentimeter</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (キロ)</strong>. Pembicara menjelaskan program diet (<strong>ダイエットをして</strong>) dan dampak penurunan berat badan (<strong>やせました</strong> - yasemashita - menjadi kurus). Satuan ukuran berat badan manusia yang susut adalah kilogram, yang dalam bahasa percakapan sehari-hari disingkat menjadi <strong>キロ (kiro)</strong>.</li>
  <li>Pilihan 1 「メートル」 dan Pilihan 4 「センチ」 adalah ukuran panjang/tinggi, bukan berat.</li>
  <li>Pilihan 2 「リットル」 adalah ukuran volume zat cair.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata <strong>「キロ」(kiro)</strong> memiliki dua fungsi unit tergantung kata kerja/topiknya:<br />• Untuk berat badan / belanjaan: singkaran dari <strong>キログラム (kilogram)</strong>.<br />• Untuk jarak perjalanan / kecepatan: singkatan dari <strong>キロメートル (kilometer)</strong>.</blockquote>`,

  "ltw-213": `<p><strong>【Arti Kalimat】</strong><br />きょうしつに つくえを （ <strong>ならべました</strong> ）。<br /><em>(Menyusun/menjajarkan meja di dalam kelas.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おちました (ochimashita)</strong> : jatuh (dari おちる)</li>
  <li><strong>2．ならびました (narabimashita)</strong> : berbaris / sejajar (dari ならぶ)</li>
  <li><strong>3．おしました (oshimashita)</strong> : menekan / mendorong (dari おす)</li>
  <li><strong>4．ならべました (narabemashita)</strong> : menyusun / menjajarkan (dari ならべる)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (ならべました)</strong>. Kalimat memiliki objek bertanda partikel <strong>を (wo)</strong> yaitu 「つくえを (meja)」. Tindakan menata atau menyusun barisan meja di kelas membutuhkan kata kerja transitif <strong>並べる (ならべる - naraberu - menyusun/menata)</strong>. Bentuk lampau sopannya adalah <strong>ならべました</strong>.</li>
  <li>Pilihan 1 「おちました」 (jatuh) dan Pilihan 2 「ならびました」 (berjejer) salah karena merupakan kata kerja intransitif yang tidak menggunakan objek berpartikel を.</li>
  <li>Pilihan 3 「おしました」 (mendorong) kurang umum digunakan untuk penataan tata letak kelas dibanding menyusun meja.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pasangan kata kerja transitif dan intransitif yang penting:<br />• <strong>並ぶ (ならぶ - narabu) [Intransitif]</strong>: berbaris / berjejer. Contoh: 机が 並びました.<br />• <strong>並べる (ならべる - naraberu) [Transitif]</strong>: menyusun / menjajarkan. Contoh: 机を 並べました.</blockquote>`,

  "ltw-214": `<p><strong>【Arti Kalimat】</strong><br />じゅぎょうは ４じに（ <strong>おわります</strong> ）。<br /><em>(Pelajaran selesai pada jam 4.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おわります (owarimasu)</strong> : selesai / berakhir (dari おわる)</li>
  <li><strong>2．あきます (akimasu)</strong> : terbuka / lowong (dari あく)</li>
  <li><strong>3．かかります (kakarimasu)</strong> : memakan (waktu/biaya)</li>
  <li><strong>4．はたらきます (hatarakimasu)</strong> : bekerja (dari はたらく)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (おわります)</strong>. Subjek kalimat adalah <strong>じゅぎょう (pelajaran / kelas)</strong>. Waktu yang ditunjukkan adalah tepat jam 4 sore. Selesainya suatu sesi pembelajaran sekolah secara natural menggunakan kata kerja intransitif <strong>終わる (おわる - owaru)</strong>. Bentuk sopannya adalah <strong>おわります</strong>.</li>
  <li>Pilihan 2 「あきます」 (terbuka) tidak cocok dengan subjek pelajaran.</li>
  <li>Pilihan 3 「かかります」 salah karena menuntut penunjuk durasi lamanya waktu (contoh: 4 jam), bukan titik waktu tertentu 「４じに」 (pada jam 4).</li>
  <li>Pilihan 4 「はたらきます」 (bekerja) dilakukan oleh subjek manusia, bukan sesi kelas.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dua kata kerja penanda siklus kelas:<br />• <strong>授業が 始まる (じゅぎょうが はじまる)</strong> = Pelajaran dimulai.<br />• <strong>授業が 終わる (じゅぎょうが おわる)</strong> = Pelajaran selesai.</blockquote>`,

  "ltw-215": `<p><strong>【Arti Kalimat】</strong><br />１ねんに ３（ <strong>かい</strong> ）、おおさかへ いきました。<br /><em>(Dalam 1 tahun, saya pergi ke Osaka sebanyak 3 [kali].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．さい (sai)</strong> : tahun / umur (satuan usia)</li>
  <li><strong>2．まい (mai)</strong> : lembar (satuan benda tipis)</li>
  <li><strong>3．かい (kai)</strong> : kali (satuan frekuensi/jumlah kejadian - 回)</li>
  <li><strong>4．だい (dai)</strong> : unit (satuan mesin/kendaraan)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (かい)</strong>. Kalimat menyatakan jumlah perulangan/frekuensi pergi ke Osaka (おおさかへ いきました) dalam rentang satu tahun (<strong>１ねんに</strong>). Satuan hitung khusus frekuensi/kali adalah <strong>〜かい (回 - kai)</strong>.</li>
  <li>Pilihan 1 「さい」 untuk menghitung usia.</li>
  <li>Pilihan 2 「まい」 untuk benda tipis seperti kertas/baju.</li>
  <li>Pilihan 4 「だい」 untuk kendaraan/barang elektronik.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Cara menerangkan frekuensi kejadian dalam jangka waktu:<br />• **Rumus**: [Jangka Waktu] に [Jumlah Frekuensi] 回 (かい).<br />• Contoh: １週間に ２回 (isshuukan ni ni-kai) = 2 kali dalam seminggu.</blockquote>`,

  "ltw-221": `<p><strong>【Arti Kalimat】</strong><br />ズボンを （ <strong>あらって</strong> ） ください。<br /><em>(Tolong [cuci] celananya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．はって (hatte)</strong> : menempelkan (dari はる)</li>
  <li><strong>2．はいって (haitte)</strong> : masuk (dari はいる)</li>
  <li><strong>3．あって (atte)</strong> : bertemu / ada</li>
  <li><strong>4．あらって (aratte)</strong> : mencuci (dari あらう)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (あらって)</strong>. Objek kalimat adalah pakaian yaitu <strong>ズボン (celana)</strong>. Aktivitas membersihkan pakaian kotor menggunakan air disebut mencuci, yaitu kata kerja <strong>洗う (あらう - arau)</strong>. Bentuk te-kudasai untuk meminta tolong mencucinya adalah <strong>あらってください</strong>.</li>
  <li>Pilihan 1 「はって」 (menempelkan) tidak digunakan untuk celana.</li>
  <li>Pilihan 2 「はいって」 (masuk) tidak logis dengan objek pakaian berpartikel を di sini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata kerja dasar perawatan pakaian:<br />• <strong>服を 洗う (ふくを あらう)</strong> = mencuci pakaian.<br />• <strong>服を 洗濯する (せんたくする - sentaku suru)</strong> = mencuci/melaundry baju.</blockquote>`,

  "ltw-222": `<p><strong>【Arti Kalimat】</strong><br />つかれました。きっさてんで （ <strong>なにか</strong> ） のみましょう。<br /><em>(Saya lelah. Mari minum [sesuatu] di kedai kopi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．だれか (dareka)</strong> : seseorang</li>
  <li><strong>2．いつか (itsuka)</strong> : suatu hari / kapan-kapan</li>
  <li><strong>3．どこか (dokoka)</strong> : suatu tempat / di mana saja</li>
  <li><strong>4．なにか (nanika)</strong> : sesuatu</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (なにか)</strong>. Tempat yang dituju adalah kafe/kedai kopi (きっさてん) dan kata kerjanya adalah mari minum (<strong>のみましょう</strong>). Objek minuman yang tidak ditentukan secara spesifik dinyatakan dengan kata ganti benda tak tentu yaitu <strong>なにか (何か - nanika - sesuatu)</strong>.</li>
  <li>Pilihan 1 「だれか」 (seseorang) menunjuk subjek orang, tidak bisa dikonsumsi/diminum.</li>
  <li>Pilihan 2 「いつか」 menunjuk waktu masa depan, dan Pilihan 3 「どこか」 menunjuk lokasi geografis.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan bentuk tak tentu dasar berakhiran 〜か berikut:<br />• <strong>何か (なにか)</strong> = Sesuatu (benda)<br />• <strong>誰か (だれか)</strong> = Seseorang (orang)<br />• <strong>どこか (dokoka)</strong> = Suatu tempat (lokasi)<br />• <strong>いつか (itsuka)</strong> = Suatu hari (waktu)</blockquote>`,

  "ltw-223": `<p><strong>【Arti Kalimat】</strong><br />わたしは （ <strong>biょういん</strong> ）が きらいです。そこへ いきたくないです。<br /><em>(Saya benci [rumah sakit]. Saya tidak ingin pergi ke sana.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．びょういん (byouin)</strong> : rumah sakit</li>
  <li><strong>2．びょうき (byouki)</strong> : penyakit / sakit</li>
  <li><strong>3．くすり (kusuri)</strong> : obat</li>
  <li><strong>4．ちゅうしゃ (chuusha)</strong> : suntikan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (びょういん)</strong>. Di kalimat kedua tertulis alasan spasial: <strong>そこへ いきたくないです (saya tidak ingin pergi ke sana)</strong>. Kata ganti petunjuk tempat <strong>そこ (sana)</strong> mengindikasikan bahwa objek yang dibenci di kalimat pertama harus berupa lokasi/bangunan fisik. Di antara pilihan, satu-satunya tempat adalah <strong>びょういん (病院 - byouin - rumah sakit)</strong>.</li>
  <li>Pilihan lainnya: 「びょうき」 (penyakit), 「くすり」 (obat), dan 「ちゅうしゃ」 (suntikan) adalah kondisi/barang medis, bukan lokasi fisik tempat untuk pergi.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hati-hati dalam membedakan dua kosakata berbunyi mirip berikut:<br />• <strong>病院 (びょういん - byouin)</strong> = Rumah sakit.<br />• <strong>美容院 (びよういん - biyouin)</strong> = Salon kecantikan / pangkas rambut.</blockquote>`,

  "ltw-224": `<p><strong>【Arti Kalimat】</strong><br />スーパーで たまごを １（ <strong>パック</strong> ） かいました。<br /><em>(Saya membeli 1 [pak/kemasan kotak] telur di supermarket.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．メートル (meetoru)</strong> : meter</li>
  <li><strong>2．センチ (senchi)</strong> : sentimeter</li>
  <li><strong>3．パック (pakku)</strong> : pak / kemasan kotak (pack/carton)</li>
  <li><strong>4．リットル (rittoru)</strong> : liter</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (パック)</strong>. Objek yang dibeli di supermarket (スーパー) adalah <strong>たまご (telur)</strong>. Wadah karton/plastik yang berisi gabungan beberapa telur di toko dihitung dengan satuan pak, yaitu <strong>パック (pakku)</strong>. Maka 「１パック」 berarti "satu pak".</li>
  <li>Pilihan lainnya: 「メートル」 dan 「センチ」 adalah ukuran panjang, sedangkan 「リットル」 adalah ukuran volume cairan, tidak digunakan untuk menghitung kemasan telur.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Berikut adalah kemasan barang belanjaan katakana yang umum di Jepang:<br />• <strong>パック (pakku)</strong> = kemasan pak (contoh: telur, irisan daging, tahu)<br />• <strong>缶 (かん - kan)</strong> = kaleng (contoh: cola, teh kaleng)<br />• <strong>袋 (ふくろ - fukuro)</strong> = kantong plastik/tas belanja</blockquote>`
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
