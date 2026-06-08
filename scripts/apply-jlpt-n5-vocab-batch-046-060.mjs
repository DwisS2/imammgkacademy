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
  "ltw-141": `<p><strong>【Arti Kalimat】</strong><br />ことしの （ <strong>ふゆ</strong> ）は あたたかかったです。ゆきが あまり ふりませんでした。<br /><em>(Tahun ini [musim dingin] hangat. Salju tidak begitu banyak turun.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．はる (haru)</strong> : musim semi</li>
  <li><strong>2．なつ (natsu)</strong> : musim panas</li>
  <li><strong>3．あき (aki)</strong> : musim gugur</li>
  <li><strong>4．ふゆ (fuyu)</strong> : musim dingin</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (ふゆ)</strong>. Di kalimat kedua disebutkan alasan: <strong>ゆきが あまり ふりませんでした (salju tidak begitu banyak turun)</strong>. Di antara semua empat musim di Jepang, satu-satunya musim yang bersalju adalah musim dingin, yaitu <strong>ふゆ (fuyu)</strong>.</li>
  <li>Pilihan lainnya: 「はる」 (musim semi), 「なつ」 (musim panas), dan 「あき」 (musim gugur) sama sekali tidak memiliki fenomena salju turun secara normal di Jepang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan 4 musim di Jepang (四季 - shiki) beserta suhunya secara umum:<br />• <strong>春 (はる - haru)</strong>: semi (hangat)<br />• <strong>夏 (なつ - natsu)</strong>: panas (terik)<br />• <strong>秋 (あき - aki)</strong>: gugur (sejuk)<br />• <strong>冬 (ふゆ - fuyu)</strong>: dingin (bersalju)</blockquote>`,

  "ltw-142": `<p><strong>【Arti Kalimat】</strong><br />とうきょうまで ３じかんぐらい （ <strong>かかり</strong> ）ます。<br /><em>(Memakan waktu sekitar 3 jam sampai Tokyo.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いき (iki)</strong> : pergi (dari いく)</li>
  <li><strong>2．つき (tsuki)</strong> : tiba (dari つく)</li>
  <li><strong>3．とどき (todoki)</strong> : sampai / terkirim (dari とどく)</li>
  <li><strong>4．かかり (kakari)</strong> : memerlukan / memakan (waktu/biaya - dari かかる)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (かかり)</strong>. Kalimat tersebut memiliki keterangan durasi waktu <strong>３じかんぐらい (sekitar 3 jam)</strong>. Kata kerja yang digunakan untuk menyatakan "memerlukan/memakan" durasi waktu atau biaya adalah <strong>かかる (kakaru)</strong>. Bentuk sopan (masu-form) dari かかる adalah <strong>かかります (kakarimasu)</strong>, sehingga diisi oleh kata <strong>かかり</strong>.</li>
  <li>Pilihan 1 「いき」 (pergi) dan Pilihan 2 「つき」 (tiba) salah karena tidak digunakan untuk menerangkan durasi waktu langsung tanpa partikel penanda arah/tujuan (e.g. ３時間で行きます - pergi dalam waktu 3 jam).</li>
  <li>Pilihan 3 「とどき」 digunakan untuk paket kiriman yang sampai di tujuan, bukan durasi perjalanan orang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Fungsi penting kata kerja <strong>かかる (kakaru)</strong>:<br />• <strong>時間 (じかん) が かかる</strong> = memakan waktu. Contoh: ３時間かかります.<br />• <strong>お金 (おかね) が かかる</strong> = memakan biaya / mahal.</blockquote>`,

  "ltw-143": `<p><strong>【Arti Kalimat】</strong><br />田中 さんは からだが（ <strong>じょうぶ</strong> ）ですから、ぜんぜん かぜを ひきません。<br /><em>(Karena Tanaka-san tubuhnya [kuat/sehat], dia sama sekali tidak masuk angin.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．じょうぶ (joubu)</strong> : kuat / sehat / kokoh (kata sifat-na)</li>
  <li><strong>2．おもしろい (omoshiroi)</strong> : menarik / lucu</li>
  <li><strong>3．じょうず (jouzu)</strong> : mahir / pandai</li>
  <li><strong>4．おmoい (omoi)</strong> : berat</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (じょうぶ)</strong>. Konjungsi <strong>ですから (desukara)</strong> menandai hubungan sebab-akibat ("karena itu"). Akibat yang terjadi adalah <strong>ぜんぜん かぜを ひきません (sama sekali tidak masuk angin/sakit)</strong>. Alasan logis mengapa seseorang tidak mudah terserang flu/masuk angin adalah karena fisiknya kuat/sehat, yaitu <strong>じょうぶ (丈夫 - joubu)</strong>. Frasa 「からだが じょうぶ」 berarti "tubuh sehat/kuat".</li>
  <li>Pilihan 2 「おもしろい」 (menarik) dan Pilihan 3 「じょうず」 (mahir) tidak relevan dengan daya tahan tubuh dari penyakit.</li>
  <li>Pilihan 4 「おもい」 (berat) menggambarkan berat timbangan badan, tidak berkaitan secara medis dengan kekebalan tubuh dari flu.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat idiom kesehatan dasar berikut:<br />• <strong>体が 丈夫 (からだが じょうぶ)</strong> = Fisik sehat / tubuh kuat.<br />• <strong>風邪を ひく (かぜを ひく)</strong> = Masuk angin / sakit flu.</blockquote>`,

  "ltw-144": `<p><strong>【Arti Kalimat】</strong><br />すみません。えきは （ <strong>どっち</strong> ）ですか。<br /><em>(Permisi. Stasiun arah sebelah [mana] ya?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．どっち (docchi)</strong> : sebelah mana / yang mana (arah)</li>
  <li><strong>2．どんな (donna)</strong> : yang bagaimana (harus diikuti kata benda)</li>
  <li><strong>3．どの (dono)</strong> : yang mana (harus diikuti kata benda)</li>
  <li><strong>4．どうぞ (douzo)</strong> : silakan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (どっち)</strong>. Kalimat ini menanyakan arah keberadaan stasiun (えき). Kata tanya <strong>どっち (docchi)</strong> merupakan ragam akrab/santai dari <strong>どちら (dochira)</strong> yang digunakan untuk menanyakan pilihan arah ("sebelah mana / ke arah mana").</li>
  <li>Pilihan 2 「どんな」 dan Pilihan 3 「どの」 salah secara tata bahasa karena wajib diikuti langsung oleh kata benda (contoh: どの 駅 - stasiun yang mana?; どんな 駅 - stasiun yang bagaimana?).</li>
  <li>Pilihan 4 「どうぞ」 bukan kata tanya, melainkan kata seru kesopanan untuk menawarkan sesuatu ("silakan").</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Tingkatan kata tanya arah/lokasi:<br />• <strong>どっち (docchi)</strong>: Ragam kasual (digunakan sesama teman / keluarga).<br />• <strong>どちら (dochira)</strong>: Ragam sopan/formal (digunakan kepada orang asing / atasan).</blockquote>`,

  "ltw-145": `<p><strong>【Arti Kalimat】</strong><br />まいにち がっこうまで （ <strong>あるいて</strong> ） いきます。<br /><em>(Setiap hari saya pergi ke sekolah dengan [berjalan kaki].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かえって (kaette)</strong> : pulang (dari かえる)</li>
  <li><strong>2．きて (kite)</strong> : datang (dari くる)</li>
  <li><strong>3．あるいて (aruite)</strong> : berjalan kaki (dari あるく)</li>
  <li><strong>4．でて (dete)</strong> : keluar / pergi (dari でる)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (あるいて)</strong>. Kata kerja utama di akhir kalimat adalah <strong>いきます (pergi)</strong>. Metode atau cara pergerakan fisik yang logis menuju sekolah (がっこうまで) adalah dengan berjalan kaki, yaitu <strong>あるいて (aruite)</strong> (bentuk te dari kata kerja <strong>あるく - berjalan kaki</strong>).</li>
  <li>Pilihan 1 「かえって」 (pulang) dan Pilihan 2 「きて」 (datang) tidak cocok secara makna jika ditaruh berdampingan membentuk runutan kata kerja pergi 「〜いきます」 dalam konteks ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat cara menyatakan sarana transportasi/metode pergi:<br />• Jika berjalan kaki: <strong>歩いて 行く (aruite iku)</strong> -> tanpa partikel で.<br />• Jika menggunakan kendaraan: <strong>[Kendaraan] で 行く (de iku)</strong>. Contoh: バスで 行く (pergi dengan bus).</blockquote>`,

  "ltw-235": `<p><strong>【Arti Kalimat】</strong><br />テストは ６０（ <strong>ぷん</strong> ）です。<br /><em>(Ujiannya berdurasi 60 [menit].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かい (kai)</strong> : kali (satuan frekuensi)</li>
  <li><strong>2．ぷん (pun)</strong> : menit (satuan waktu)</li>
  <li><strong>3．ぽん (pon)</strong> : batang / buah (satuan benda panjang)</li>
  <li><strong>4．ぴき (piki)</strong> : ekor (satuan hewan kecil)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (ぷん)</strong>. Subjek kalimat adalah <strong>テスト (ujian / tes)</strong>. Dalam konteks ujian sekolah, angka 60 merujuk pada durasi waktu pengerjaan ujian, sehingga satuan hitung yang paling sesuai adalah menit, yaitu <strong>〜ふん / 〜ぷん (分 - fun/pun)</strong>.</li>
  <li>Pilihan 1 「かい」 (kali) kurang lazim karena tes tunggal tidak dihitung frekuensinya di kalimat ini.</li>
  <li>Pilihan 3 「ぽん」 (benda panjang) dan Pilihan 4 「ぴき」 (hewan) salah karena tidak memiliki hubungan makna dengan ujian.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pelafalan satuan menit (分 - fun/pun) setelah angka puluhan (seperti 10, 20, 30, 60) wajib dihafalkan karena dibaca dengan akhiran suara keras <strong>〜ぷん (pun)</strong>:<br />• 10 menit = <strong>じゅっぷん</strong> (juppun)<br />• 30 menit = <strong>さんじゅっぷん</strong> (sanjuppun) / 半 (はん - han)<br />• 60 menit = <strong>ろくじゅっぷん</strong> (rokujuppun)</blockquote>`,

  "ltw-151": `<p><strong>【Arti Kalimat】</strong><br />へやに はいったら、ぼうしを （ <strong>とって</strong> ） ください。<br /><em>(Begitu masuk ke dalam kamar, tolong [lepas] topi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しめ (shime)</strong> : menutup / mengencangkan (dari しめる)</li>
  <li><strong>2．とめ (tome)</strong> : menghentikan / memarkir (dari とめる)</li>
  <li><strong>3．とって (totte)</strong> : melepas / mengambil (dari とる)</li>
  <li><strong>4．きて (kite)</strong> : memakai (atasan) / datang (tergantung kanji)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (とって)</strong>. Kalimat tersebut meminta tindakan setelah memasuki ruangan (<strong>へやに はいったら</strong>). Kebiasaan sopan di Jepang adalah melepas topi (ぼうし) saat masuk ruangan. Kata kerja untuk melepas aksesoris kecil seperti topi, kacamata, atau jam tangan adalah <strong>とる (取る - toru)</strong>, yang bentuk te-kudasa-nya adalah <strong>とって ください</strong>.</li>
  <li>Pilihan 1 「しめ」 dan Pilihan 2 「とめ」 tidak digunakan untuk pakaian/topi.</li>
  <li>Pilihan 4 「きて」 (memakai baju) bertentangan secara logika kebiasaan masuk ruangan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan kata kerja untuk "melepas" barang dari tubuh:<br />• <strong>脱ぐ (ぬぐ - nugu)</strong>: Untuk pakaian utama (kaos, celana, jaket, sepatu, kaos kaki)<br />• <strong>取る (とる - toru)</strong>: Untuk aksesoris (topi, kacamata, jam tangan, sarung tangan)</blockquote>`,

  "ltw-152": `<p><strong>【Arti Kalimat】</strong><br />この （ <strong>まち</strong> ）は しずかです。<br /><em>([Kota] ini tenang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．まち (machi)</strong> : kota / kota kecil</li>
  <li><strong>2．いろ (iro)</strong> : warna</li>
  <li><strong>3．ふく (fuku)</strong> : baju</li>
  <li><strong>4．まど (mado)</strong> : jendela</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (まち)</strong>. Predikat di akhir kalimat adalah kata sifat-na <strong>しずかです (tenang / sepi)</strong>. Di antara semua pilihan kata benda, satu-satunya subjek yang lazim digambarkan memiliki kondisi sosial/lingkungan yang "tenang/sepi" adalah <strong>まち (kota)</strong>.</li>
  <li>Pilihan 2 「いろ」 (warna) diterangkan dengan kata sifat warna/kecerahan.</li>
  <li>Pilihan 3 「ふく」 (baju) dan Pilihan 4 「まど」 (jendela) adalah objek mati kecil, kurang lazim langsung diterangkan sebagai subjek mandiri dengan kata sifat keheningan 「しずか」 dalam konteks N5.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata <strong>静か (しずか - shizuka)</strong> berarti tenang atau sunyi. Sering digunakan untuk mendeskripsikan kondisi tempat/lingkungan:<br />• <strong>静かな 町 (shizuka na machi)</strong> = kota yang tenang.<br />• <strong>静かな 部屋 (shizuka na heya)</strong> = kamar yang sunyi.</blockquote>`,

  "ltw-153": `<p><strong>【Arti Kalimat】</strong><br />アメリカは にほんより （ <strong>ずっと</strong> ） ひろいです。<br /><em>(Amerika [jauh lebih] luas daripada Jepang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．もう (mou)</strong> : sudah</li>
  <li><strong>2．ずっと (zutto)</strong> : jauh lebih / terus-menerus</li>
  <li><strong>3．たくさん (takusan)</strong> : banyak (kuantitas)</li>
  <li><strong>4．まだ (mada)</strong> : belum / masih</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (ずっと)</strong>. Kalimat ini menggunakan pola perbandingan <strong>「A は B より [Kata Sifat] です」</strong> (A lebih [Kata Sifat] daripada B). Kata keterangan yang disisipkan sebelum kata sifat untuk menekankan tingkat perbedaan yang kontras/jauh ("jauh lebih...") adalah <strong>ずっと (zutto)</strong>. Amerika jauh lebih luas dibanding Jepang, sehingga 「ずっと ひろいです」 adalah pasangan tepat.</li>
  <li>Pilihan 1 「もう」 (sudah) dan Pilihan 4 「まだ」 (belum/masih) adalah penunjuk waktu.</li>
  <li>Pilihan 3 「たくさん」 (banyak) digunakan untuk jumlah nominal benda, bukan tingkat penekanan kata sifat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus menekankan perbandingan:<br />• <strong>A は B より ずっと [Kata Sifat] です</strong> = A jauh lebih [Kata Sifat] daripada B.<br />Contoh: 飛行機は 電車より ずっと 早いです (Pesawat terbang jauh lebih cepat daripada kereta).</blockquote>`,

  "ltw-154": `<p><strong>【Arti Kalimat】</strong><br />レジで おかねを （ <strong>はらって</strong> ） ください。<br /><em>(Tolong [bayar] uangnya di kasir.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きいて (kiite)</strong> : bertanya / mendengar (dari きく)</li>
  <li><strong>2．はらって (haratte)</strong> : membayar (dari はらう)</li>
  <li><strong>3．はいって (haitte)</strong> : masuk (dari はいる)</li>
  <li><strong>4．かって (katte)</strong> : membeli (dari かう)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (はらって)</strong>. Kalimat ini menunjukkan lokasi <strong>レジ (kasir)</strong> dan objek <strong>おかね (uang)</strong>. Aktivitas transaksi menyerahkan uang untuk membayar barang belanjaan di kasir disebut <strong>はらう (払う - harau)</strong>. Bentuk permintaan sopannya adalah <strong>はらって ください (haratte kudasai)</strong>.</li>
  <li>Pilihan 1 「きいて」 (bertanya) tidak tepat secara makna konteks kasir.</li>
  <li>Pilihan 4 「かって」 (membeli) salah karena uang adalah alat bayar, bukan barang yang dibeli (kecuali menukar mata uang asing, namun tidak menggunakan kata kerja kau).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kosakata penting terkait belanja di minimarket/supermarket Jepang:<br />• <strong>レジ (reji)</strong>: Kasir / tempat pembayaran.<br />• <strong>お金を払う (okane wo harau)</strong>: Membayar uang belanjaan.</blockquote>`,

  "ltw-155": `<p><strong>【Arti Kalimat】</strong><br />ゆうぎた、（ <strong>こうえん</strong> ）へ さんぽに いきます。<br /><em>(Pada sore hari, saya pergi jalan-jalan ke [taman].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．じむしょ (jimusho)</strong> : kantor / ruang kerja</li>
  <li><strong>2．こうばん (kouban)</strong> : pos polisi</li>
  <li><strong>3．こうえん (kouen)</strong> : taman</li>
  <li><strong>4．びょういん (byouin)</strong> : rumah sakit</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (こうえん)</strong>. Tujuan kepergian pembicara ditandai oleh frasa <strong>さんぽに いきます (pergi untuk berjalan-jalan santai)</strong>. Dari keempat pilihan tempat yang ada, lokasi luar ruangan yang paling tepat dan umum digunakan untuk beraktivitas santai/jalan-jalan sore (さんぽ) adalah <strong>こうえん (taman)</strong>.</li>
  <li>Pilihan 1 「じむしょ」 (kantor) dan Pilihan 2 「こうばん」 (pos polisi) adalah tempat kerja formal.</li>
  <li>Pilihan 4 「びょういん」 (rumah sakit) adalah tempat perawatan medis.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola tata bahasa menyatakan tujuan pergi untuk beraktivitas:<br />• <strong>[Tempat] へ [Kata Benda Tindakan] に 行く (ni iku)</strong> = Pergi ke [Tempat] untuk [Aktivitas].<br />Contoh: 図書館へ 勉強に 行きます (Pergi ke perpustakaan untuk belajar).</blockquote>`,

  "ltw-161": `<p><strong>【Arti Kalimat】</strong><br />わたしは こどもの ころ、（ <strong>あまり</strong> ） べんきょうしませんでした。<br /><em>(Saat masih anak-anak, saya [jarang / tidak begitu sering] belajar.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．たいへん (taihen)</strong> : sangat / berat</li>
  <li><strong>2．とても (totemo)</strong> : sangat</li>
  <li><strong>3．あまり (amari)</strong> : tidak begitu / jarang (harus diikuti kalimat negatif)</li>
  <li><strong>4．すこし (sukoshi)</strong> : sedikit</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (あまり)</strong>. Predikat di akhir kalimat berbentuk negatif lampau yaitu <strong>べんきょうしませんでした (tidak belajar)</strong>. Kata keterangan <strong>あまり (amari)</strong> wajib berpasangan dengan bentuk kalimat negatif untuk menyatakan makna derajat "jarang / tidak begitu sering".</li>
  <li>Pilihan 1 「たいへん」 dan Pilihan 2 「とても」 adalah adverbia penekanan derajat yang hanya boleh berpasangan dengan kalimat berbentuk positif (contoh: とても 勉強しました - sangat giat belajar).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan pola penyangkalan parsial (partial negation) untuk tingkat N5:<br />• <strong>あまり ＋ Negatif</strong> = tidak begitu / jarang.<br />• Contoh: あまり 辛くないです (tidak begitu pedas).</blockquote>`,

  "ltw-162": `<p><strong>【Arti Kalimat】</strong><br />めが わるいですから、まえの （ <strong>せき</strong> ）に すわりたいです。<br /><em>(Karena mata saya rabun, saya ingin duduk di [tempat duduk/kursi] bagian depan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ところ (tokoro)</strong> : tempat (abstrak / umum)</li>
  <li><strong>2．ばしょ (basho)</strong> : lokasi / tempat (geografis)</li>
  <li><strong>3．もの (mono)</strong> : benda / barang</li>
  <li><strong>4．せき (seki)</strong> : kursi / tempat duduk</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (seき)</strong>. Alasan di kalimat pertama menyatakan <strong>めが わるいです (mata saya buruk/rabun)</strong>. Tindakan yang ingin dilakukannya adalah duduk di depan kelas/ruangan. Kata benda yang menunjukkan sarana fisik tempat duduk di dalam ruangan/kendaraan adalah <strong>せき (席 - seki)</strong>. Kata kerja pasangannya adalah <strong>すわる (duduk)</strong>.</li>
  <li>Pilihan 1 「ところ」 dan Pilihan 2 「ばしょ」 terlalu umum dan abstrak untuk dipasangkan langsung dengan kata kerja duduk di depan kelas.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kosakata penting terkait fasilitas ruangan/akomodasi:<br />• <strong>席 (せき - seki)</strong> = Tempat duduk / kursi.<br />• <strong>席に座る (seki ni suwaru)</strong> = Duduk di kursi / mengambil tempat duduk.</blockquote>`,

  "ltw-163": `<p><strong>【Arti Kalimat】</strong><br />A「 （ <strong>なにで</strong> ） びょういんに いきますか。」 B「タクシーで いきます。」<br /><em>(A: "Naik [apa] pergi ke rumah sakit?" B: "Pergi dengan taksi.")</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．どこで (doko de)</strong> : di mana (menanyakan lokasi aktivitas)</li>
  <li><strong>2．なぜ (naze)</strong> : mengapa (menanyakan alasan)</li>
  <li><strong>3．なにで (nani de)</strong> : dengan apa / naik apa (menanyakan sarana/alat)</li>
  <li><strong>4．あそこで (asoko de)</strong> : di sebelah sana (keterangan tempat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (なにで)</strong>. Jawaban dari pembicara B adalah <strong>タクシーで いきます (pergi menggunakan taksi)</strong>. Partikel <strong>で (de)</strong> di sini menunjukkan sarana transportasi. Untuk menanyakan sarana/kendaraan yang digunakan, kata tanya yang tepat adalah <strong>なにで (何で - nani de - naik apa / dengan menggunakan apa)</strong>.</li>
  <li>Pilihan 1 「どこで」 menanyakan tempat terjadinya tindakan (e.g. Di mana membeli tiket?).</li>
  <li>Pilihan 2 「なぜ」 menanyakan sebab/alasan, biasanya dijawab dengan akhiran 〜から.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Fungsi partikel <strong>で (de)</strong> sebagai sarana/alat:<br />• <strong>何で (なにで)</strong> = Dengan apa / naik apa?<br />• Contoh: 何で 日本へ 行きますか。飛行機で 行きます (Naik apa pergi ke Jepang? Pergi naik pesawat terbang).</blockquote>`,

  "ltw-164": `<p><strong>【Arti Kalimat】</strong><br />きょうは てんきが いいですから、そとで サッカーが （ <strong>できます</strong> ）。<br /><em>(Karena hari ini cuacanya bagus, kita [bisa] bermain sepak bola di luar.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．できます (dekimasu)</strong> : bisa / dapat melakukan (kata kerja potensi)</li>
  <li><strong>2．します (shimasu)</strong> : bermain / melakukan</li>
  <li><strong>3．みます (mimasu)</strong> : menonton / melihat</li>
  <li><strong>4．ならいます (naraimasu)</strong> : belajar / berlatih</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (できます)</strong>. Sebelum bagian rumpang terdapat partikel <strong>が (ga)</strong>. Kata kerja potensi/kemampuan <strong>できる (dekiru - bisa)</strong> selalu menggunakan partikel <strong>が</strong> untuk menandai objek kemampuannya: <strong>「[Aktivitas] が できます」</strong>. Kalimat ini menyatakan potensi bermain sepak bola di luar ruangan karena cuaca cerah.</li>
  <li>Pilihan lainnya: 「します」, 「みます」, dan 「ならいます」 adalah kata kerja transitif aktif biasa yang wajib berpasangan dengan partikel objek <strong>を (wo)</strong> (contoh: サッカーを します).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola menyatakan kemampuan/potensi dasar N5:<br />• <strong>[Kata Benda] が できます (ga dekimasu)</strong> = Bisa bermain / bisa melakukan [Kata Benda].<br />Contoh: 日本語が できます (Bisa bahasa Jepang), 運転が できます (Bisa menyetir).</blockquote>`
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
