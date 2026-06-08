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
  "ltw-55": `<p><strong>【Arti Kalimat】</strong><br />わたしは いつも ６じはん（ <strong>ごろ</strong> ）おきます。<br /><em>(Saya selalu bangun [sekitar] jam 6 setengah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．とき (toki)</strong> : ketika / saat</li>
  <li><strong>2．ごろ (goro)</strong> : sekitar (untuk titik waktu spesifik/jam)</li>
  <li><strong>3．ちゅう (chuu)</strong> : sedang / selama</li>
  <li><strong>4．ずつ (zutsu)</strong> : masing-masing / setiap</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (ごろ)</strong>. Partikel 「ごろ」 digunakan langsung setelah penunjuk titik waktu spesifik (seperti jam) untuk menunjukkan waktu perkiraan ("sekitar" / "kira-kira"). ６じはんごろ berarti "sekitar jam 6:30".</li>
  <li>Pilihan 1 「とき」 salah karena とき digunakan untuk menyatakan "ketika/saat" kejadian berlangsung dan biasanya didahului oleh kata kerja/sifat bentuk biasa (contoh: 子どものとき - saat masih anak-anak).</li>
  <li>Pilihan 3 「ちゅう」 salah karena ちゅう digunakan untuk menyatakan sedang di tengah-tengah suatu aktivitas (contoh: 会議中 - sedang rapat).</li>
  <li>Pilihan 4 「ずつ」 salah karena ずつ digunakan untuk pembagian jumlah secara merata (contoh: １人２つずつ - masing-masing orang mendapat 2 buah).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan antara 「ごろ」(goro) dan 「ぐらい」(gurai):<br />• <strong>ごろ (goro)</strong>: Untuk titik waktu spesifik (seperti jam atau tanggal). Contoh: ３じごろ (sekitar jam 3).<br />• <strong>ぐらい/くらい (gurai/kurai)</strong>: Untuk durasi/rentang waktu. Contoh: ３じかんぐらい (sekitar 3 jam).</blockquote>`,

  "ltw-53": `<p><strong>【Arti Kalimat】</strong><br />わたしは テニスが （ <strong>すきです</strong> ）。<br /><em>(Saya [suka] tenis.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しずかです (shizuka desu)</strong> : tenang / sepi</li>
  <li><strong>2．しんせつです (shinsetsu desu)</strong> : baik hati / ramah</li>
  <li><strong>3．すきです (suki desu)</strong> : suka</li>
  <li><strong>4．じょうぶです (joubu desu)</strong> : kuat / sehat / kokoh</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (すきです)</strong>. Kalimat ini menggunakan pola tata bahasa 「[Kata Benda] が すきです」 yang berarti "Suka [Kata Benda]". Dalam konteks ini, 「テニスが すきです」 berarti "Suka tenis".</li>
  <li>Pilihan 1 「しずかです」, Pilihan 2 「しんせつです」, dan Pilihan 4 「じょうぶです」 adalah kata sifat-na, namun artinya sama sekali tidak cocok dipasangkan dengan olahraga "tenis" dalam struktur kalimat ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dalam bahasa Jepang, tingkat kesukaan biasanya diungkapkan dengan:<br />• <strong>すきです</strong> (suki desu) = suka<br />• <strong>だいすきです</strong> (daisuki desu) = sangat suka<br />Jangan lupa bahwa partikel yang digunakan sebelum kata "suki" adalah <strong>が (ga)</strong>, bukan を (wo).</blockquote>`,

  "ltw-51": `<p><strong>【Arti Kalimat】</strong><br />田中さんは いま （ <strong>シャワー</strong> ）を あびて います。<br /><em>(Tanaka-san sekarang sedang mandi [shower].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．シャワー (shawaa)</strong> : shower / mandi pancuran</li>
  <li><strong>2．セーター (seetaa)</strong> : sweater</li>
  <li><strong>3．スーツ (suutsu)</strong> : setelan jas</li>
  <li><strong>4．スーパー (suupaa)</strong> : supermarket</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (シャワー)</strong>. Kata kerja 「あびる」(abiru/abite imasu) berarti "menyiramkan air ke tubuh" atau "mandi". Gabungan kata yang paling alami dan umum digunakan adalah 「シャワーをあびる」 yang berarti "mandi menggunakan shower".</li>
  <li>Pilihan 2 「セーター」(sweater) dan Pilihan 3 「スーツ」(jas) menggunakan kata kerja 「きる」(memakai pakaian).</li>
  <li>Pilihan 4 「スーパー」(supermarket) adalah tempat, kata kerja yang cocok adalah 「いく」(pergi) atau 「かいものをする」(berbelanja).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat pasangan kata kerja (colocation) yang penting:<br />• <strong>シャワーをあびる</strong> (shawaa wo abiru) = mandi pancuran (shower)<br />• <strong>おふろにはいる</strong> (ofuro ni hairu) = mandi berendam (bathtub)</blockquote>`,

  "ltw-54": `<p><strong>【Arti Kalimat】</strong><br />スポーツは （ <strong>たのしい</strong> ）です。<br /><em>(Olahraga itu [menyenangkan].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．たのしい (tanoshii)</strong> : menyenangkan</li>
  <li><strong>2．あたらしい (atarashii)</strong> : baru</li>
  <li><strong>3．せまい (semai)</strong> : sempit</li>
  <li><strong>4．ちかい (chikai)</strong> : dekat</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (たのしい)</strong>. Kata sifat yang paling cocok untuk mendeskripsikan "olahraga" (スポーツ) secara umum adalah 「たのしい」(menyenangkan).</li>
  <li>Pilihan 2 「あたらしい」(baru) kurang tepat karena olahraga bukanlah barang baru yang baru dibeli.</li>
  <li>Pilihan 3 「せまい」(sempit) biasanya digunakan untuk ruangan/tempat (contoh: へやがせまい - kamarnya sempit).</li>
  <li>Pilihan 4 「ちかい」(dekat) digunakan untuk jarak (contoh: えきがちかい - stasiunnya dekat).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perhatikan golongan kata sifat: Semua pilihan kata sifat di atas termasuk <strong>Kata Sifat-i (i-adjective)</strong> karena semuanya berakhiran dengan huruf い (i).</blockquote>`,

  "ltw-52": `<p><strong>【Arti Kalimat】</strong><br />これは きのう としょかんで （ <strong>かりた</strong> ） ざっしです。<br /><em>(Ini adalah majalah yang saya [pinjam] di perpustakaan kemarin.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かいた (kaita)</strong> : menulis / menggambar (bentuk lampau dari かく)</li>
  <li><strong>2．かえった (kaetta)</strong> : pulang (bentuk lampau dari かえる)</li>
  <li><strong>3．かした (kashita)</strong> : meminjamkan (bentuk lampau dari かす)</li>
  <li><strong>4．かりた (karita)</strong> : meminjam (bentuk lampau dari かりる)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (かりた)</strong>. Di perpustakaan (としょかん), aktivitas yang paling umum dan tepat dilakukan terhadap majalah (ざっし) adalah "meminjam", yaitu 「かりる」(bentuk lampau: かりた).</li>
  <li>Pilihan 1 「かいた」(menulis/menggambar) tidak tepat karena majalah di perpustakaan biasanya dibaca atau dipinjam, bukan ditulis.</li>
  <li>Pilihan 2 「かえった」(pulang) adalah kata kerja intransitif, tidak bisa menggunakan objek 「ざっし」(majalah) dengan partikel を.</li>
  <li>Pilihan 3 「かした」(meminjamkan) salah arah tindakan. Perpustakaanlah yang meminjamkan kepada kita, sedangkan kita "meminjam" (かりる) dari perpustakaan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Arah tindakan meminjam/meminjamkan sering membingungkan:<br />• <strong>かりる (kariru)</strong> = meminjam (dari orang lain/tempat lain).<br />• <strong>かす (kasu)</strong> = meminjamkan (kepada orang lain).</blockquote>`,

  "ltw-61": `<p><strong>【Arti Kalimat】</strong><br />うちに かさが ４（ <strong>ほん</strong> ） あります。<br /><em>(Di rumah ada 4 [buah] payung.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．つ (tsu)</strong> : counter/satuan umum benda</li>
  <li><strong>2．ほん (hon)</strong> : counter/satuan untuk benda panjang/silinder (seperti payung, botol, pensil)</li>
  <li><strong>3．だい (dai)</strong> : counter/satuan untuk mesin/kendaraan/alat elektronik</li>
  <li><strong>4．さつ (satsu)</strong> : counter/satuan untuk buku, majalah, atau dokumen jilidan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (ほん)</strong>. Payung (かさ - kasa) adalah benda yang berbentuk panjang dan ramping. Satuan hitung (counter word) yang tepat untuk benda-benda panjang adalah 「～ほん / ～ぼん / ～ぽん」(本).</li>
  <li>Pilihan 1 「つ」 adalah satuan umum. Meski secara tata bahasa masih bisa dipahami, JLPT menguji pengetahuan satuan yang lebih spesifik. Karena ada satuan khusus 「ほん」 untuk benda panjang, maka 「ほん」 adalah jawaban terbaik.</li>
  <li>Pilihan 3 「だい」 digunakan untuk kendaraan (mobil, sepeda) atau barang elektronik (TV, komputer).</li>
  <li>Pilihan 4 「さつ」 digunakan untuk buku.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Cara hitung benda panjang (本 - hon):<br />• 1 buah = <strong>いっぽん</strong> (ippon)<br />• 2 buah = <strong>にほん</strong> (nihon)<br />• 3 buah = <strong>さんぼん</strong> (sanbon)<br />• 4 buah = <strong>よんほん</strong> (yonhon)</blockquote>`,

  "ltw-62": `<p><strong>【Arti Kalimat】</strong><br />まいあさ （ <strong>みず</strong> ）を のみます。<br /><em>(Setiap pagi saya minum [air].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．にく (niku)</strong> : daging</li>
  <li><strong>2．みず (mizu)</strong> : air (air putih)</li>
  <li><strong>3．おかし (okashi)</strong> : kue / camilan / makanan ringan</li>
  <li><strong>4．やさい (yasai)</strong> : sayur</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (みず)</strong>. Kata kerja yang digunakan di akhir kalimat adalah 「のみます」(nomimasu) yang berarti "minum". Dari semua pilihan, satu-satunya benda cair yang bisa diminum adalah 「みず」(air).</li>
  <li>Pilihan 1 「にく」(daging), Pilihan 3 「おかし」(camilan), dan Pilihan 4 「やさい」(sayur) adalah makanan padat yang dimakan dengan kata kerja 「たべます」(makan).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perhatikan kata kerja konsumsi:<br />• <strong>のむ (nomu)</strong> = minum (untuk cairan/obat kapsul/tablet)<br />• <strong>たべる (taberu)</strong> = makan (untuk makanan padat)</blockquote>`,

  "ltw-63": `<p><strong>【Arti Kalimat】</strong><br />（ <strong>ぼうし</strong> ）を かぶります。<br /><em>(Memakai [topi].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．うわぎ (uwagi)</strong> : jaket / mantel / pakaian luar</li>
  <li><strong>2．ズボン (zubon)</strong> : celana</li>
  <li><strong>3．ぼうし (boushi)</strong> : topi</li>
  <li><strong>4．くつした (kutsushita)</strong> : kaus kaki</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (ぼうし)</strong>. Kata kerja 「かぶる」(kaburu) khusus digunakan untuk tindakan memakai aksesoris atau penutup di atas kepala. Oleh karena itu, kata benda yang paling tepat dipasangkan dengan 「かぶる」 adalah 「ぼうし」(topi).</li>
  <li>Pilihan 1 「うわぎ」(jaket/pakaian bagian atas) dipadukan dengan kata kerja 「きる」(memakai baju).</li>
  <li>Pilihan 2 「ズボン」(celana) dan Pilihan 4 「くつした」(kaus kaki) dipadukan dengan kata kerja 「はく」(memakai pakaian bagian bawah).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata kerja "memakai" (wear) dalam bahasa Jepang berbeda-beda tergantung letak benda di tubuh:<br />• <strong>かぶる (kaburu)</strong> = di kepala (topi)<br />• <strong>きる (kiru)</strong> = tubuh bagian atas (kaus, kemeja, jaket)<br />• <strong>はく (haku)</strong> = tubuh bagian bawah (celana, rok, sepatu, kaos kaki)<br />• <strong>かける (kakeru)</strong> = kacamata</blockquote>`,

  "ltw-64": `<p><strong>【Arti Kalimat】</strong><br />この ふくには （ <strong>ポケット</strong> ）が ありません。<br /><em>(Di baju ini tidak ada [saku].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．アパート (apaato)</strong> : apartemen</li>
  <li><strong>2．コート (kooto)</strong> : mantel / overcoat</li>
  <li><strong>3．ネクタイ (nekutai)</strong> : dasi</li>
  <li><strong>4．ポケット (poketto)</strong> : saku / kantong baju</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (ポケット)</strong>. Kata penunjuk tempat di awal kalimat adalah 「この ふく」(baju ini). Bagian dari baju yang umumnya menempel langsung adalah 「ポケット」(saku/kantong). Sehingga kalimat "baju ini tidak memiliki saku" adalah kalimat yang paling logis.</li>
  <li>Pilihan 1 「アパート」(apartemen) tidak memiliki hubungan logis dengan baju.</li>
  <li>Pilihan 2 「コート」(mantel) dan Pilihan 3 「ネクタイ」(dasi) adalah pakaian/aksesoris terpisah, bukan bagian bawaan dari suatu 「ふく」(baju).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kosakata katakana sering keluar di JLPT N5. Hafalkan pelafalannya dengan baik agar mudah menebak artinya yang diserap dari bahasa Inggris:<br />• <strong>ポケット</strong> (Pocket) -> Saku<br />• <strong>アパート</strong> (Apartment) -> Apartemen<br />• <strong>コート</strong> (Coat) -> Mantel<br />• <strong>ネクタイ</strong> (Necktie) -> Dasi</blockquote>`,

  "ltw-65": `<p><strong>【Arti Kalimat】</strong><br />わたしの いえは えきから １００（ <strong>メートル</strong> ）くらいです。<br /><em>(Rumah saya sekitar 100 [meter] dari stasiun.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．メートル (meetoru)</strong> : meter</li>
  <li><strong>2．ページ (peeji)</strong> : halaman (buku)</li>
  <li><strong>3．グラム (guramu)</strong> : gram</li>
  <li><strong>4．クラス (kurasu)</strong> : kelas</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (メートル)</strong>. Kalimat ini menunjukkan jarak antara stasiun (えき) ke rumah (いえ). Satuan yang menunjukkan jarak/panjang adalah 「メートル」(meter).</li>
  <li>Pilihan 2 「ページ」(halaman) digunakan untuk menghitung buku/lembar bacaan.</li>
  <li>Pilihan 3 「グラム」(gram) adalah satuan berat.</li>
  <li>Pilihan 4 「クラス」(kelas) digunakan untuk mengelompokkan siswa/ruang kelas.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Satuan ukuran (katakana) yang sering diujikan di tingkat dasar:<br />• <strong>メートル</strong> (meetoru) = meter<br />• <strong>キロ/キロメートル</strong> (kiro/kiromeetoru) = kilometer / kilogram<br />• <strong>グラム</strong> (guramu) = gram<br />• <strong>リットル</strong> (rittoru) = liter</blockquote>`,

  "ltw-71": `<p><strong>【Arti Kalimat】</strong><br />きょうは すいようびですから、あさっては （ <strong>きんようび</strong> ）です。<br /><em>(Karena hari ini hari Rabu, maka lusa adalah hari [Jumat].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かようび (kayoubi)</strong> : Selasa</li>
  <li><strong>2．もくようび (mokuyoubi)</strong> : Kamis</li>
  <li><strong>3．きんようび (kinyoubi)</strong> : Jumat</li>
  <li><strong>4．げつようび (getsuyoubi)</strong> : Senin</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (きんようび)</strong>. Kalimat tersebut menyatakan hari ini adalah 「すいようび」(Rabu) dan menanyakan hari untuk 「あさって」(lusa / dua hari lagi). Dua hari setelah hari Rabu adalah hari Jumat, yaitu 「きんようび」.</li>
  <li>Urutan hari: Rabu (きょう: すいようび) -> Kamis (あした: もくようび) -> Jumat (あさって: きんようび).</li>
  <li>Pilihan lainnya: Pilihan 1 (Selasa), Pilihan 2 (Kamis), Pilihan 4 (Senin) salah secara logika hari.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan nama-nama hari dalam bahasa Jepang (sering disingkat berdasarkan unsur alam):<br />• <strong>月曜日 (getsuyoubi)</strong>: Senin (Bulan)<br />• <strong>火曜日 (kayoubi)</strong>: Selasa (Api)<br />• <strong>水曜日 (suiyoubi)</strong>: Rabu (Air)<br />• <strong>木曜日 (mokuyoubi)</strong>: Kamis (Pohon)<br />• <strong>金曜日 (kinyoubi)</strong>: Jumat (Logam/Emas)<br />• <strong>土曜日 (doyoubi)</strong>: Sabtu (Tanah)<br />• <strong>日曜日 (nichiyoubi)</strong>: Minggu (Matahari)</blockquote>`,

  "ltw-72": `<p><strong>【Arti Kalimat】</strong><br />４がつの さいしょの ひは しがつ （ <strong>ついたち</strong> ）です。<br /><em>(Hari pertama di bulan April adalah tanggal [satu] April.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ついたち (tsuitachi)</strong> : tanggal 1</li>
  <li><strong>2．いつ (itsu)</strong> : kapan (kata tanya)</li>
  <li><strong>3．とおか (tooka)</strong> : tanggal 10</li>
  <li><strong>4．むいか (muika)</strong> : tanggal 6</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (ついたち)</strong>. Soal ini menanyakan tanggal untuk "hari pertama" (さいしょの ひ) di bulan April. Hari pertama dalam setiap bulan adalah tanggal 1, yang dalam bahasa Jepang dibaca secara khusus yaitu 「ついたち」.</li>
  <li>Pilihan 2 「いつ」 berarti "kapan", tidak cocok untuk melengkapi penanggalan.</li>
  <li>Pilihan 3 「とおか」 berarti tanggal 10.</li>
  <li>Pilihan 4 「むいか」 berarti tanggal 6.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Penyebutan tanggal 1 sampai 10 dalam bahasa Jepang memiliki bacaan khusus (kunyomi) yang wajib dihafalkan untuk ujian N5:<br />• Tanggal 1: <strong>ついたち</strong> (tsuitachi)<br />• Tanggal 2: <strong>ふつか</strong> (futsuka)<br />• Tanggal 3: <strong>みっか</strong> (mikka)<br />• Tanggal 4: <strong>よっか</strong> (yokka)<br />• Tanggal 5: <strong>いつか</strong> (itsuka)<br />• Tanggal 6: <strong>むいか</strong> (muika)<br />• Tanggal 7: <strong>なのか</strong> (nanoka)<br />• Tanggal 8: <strong>ようか</strong> (youka)<br />• Tanggal 9: <strong>ここのか</strong> (kokonoka)<br />• Tanggal 10: <strong>とおか</strong> (tooka)</blockquote>`,

  "ltw-73": `<p><strong>【Arti Kalimat】</strong><br />テーブルの うえに ほんが ２（ <strong>さつ</strong> ） あります。<br /><em>(Di atas meja ada 2 [eksemplar/buah] buku.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．まい (mai)</strong> : counter/satuan untuk benda tipis/lembaran (kertas, baju, piring)</li>
  <li><strong>2．だい (dai)</strong> : counter/satuan untuk mesin/kendaraan/alat elektronik</li>
  <li><strong>3．ほん (hon)</strong> : counter/satuan untuk benda panjang/silinder</li>
  <li><strong>4．さつ (satsu)</strong> : counter/satuan untuk buku, majalah, komik, atau jilidan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (さつ)</strong>. Benda yang dihitung pada kalimat ini adalah 「ほん」(buku). Satuan hitung khusus untuk buku atau dokumen berjilid adalah 「～さつ」(冊).</li>
  <li>Pilihan 1 「まい」 salah karena digunakan untuk kertas atau baju.</li>
  <li>Pilihan 2 「だい」 salah karena digunakan untuk mobil, TV, laptop.</li>
  <li>Pilihan 3 「ほん」 salah karena digunakan untuk benda panjang (pensil, payung).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan counter word (satuan hitung) dasar untuk N5:<br />• <strong>冊 (satsu)</strong>: buku, majalah<br />• <strong>枚 (mai)</strong>: kertas, kaos, piring<br />• <strong>台 (dai)</strong>: mesin, mobil, komputer<br />• <strong>本 (hon)</strong>: payung, botol, pensil</blockquote>`,

  "ltw-74": `<p><strong>【Arti Kalimat】</strong><br />とうきょうから おおさかまで ５００（ <strong>キロ</strong> ）ぐらいです。<br /><em>(Dari Tokyo sampai Osaka jaraknya sekitar 500 [kilometer].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．グラム (guramu)</strong> : gram</li>
  <li><strong>2．メートル (meetoru)</strong> : meter</li>
  <li><strong>3．キロ (kiro)</strong> : kilo (bisa kilometer atau kilogram)</li>
  <li><strong>4．リットル (rittoru)</strong> : liter</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (キロ)</strong>. Kalimat ini menanyakan satuan jarak yang masuk akal antara dua kota besar di Jepang, yaitu Tokyo (とうきょう) dan Osaka (おおさか). Jarak antar kota ini sangat jauh, sehingga satuan yang tepat adalah 「キロ」(kilometer). Jarak Tokyo-Osaka memang sekitar 500 km.</li>
  <li>Pilihan 1 「グラム」(gram) adalah satuan berat.</li>
  <li>Pilihan 2 「メートル」(meter) terlalu kecil untuk jarak antarkota (500 meter = hanya setengah kilo).</li>
  <li>Pilihan 4 「リットル」(liter) adalah satuan volume cairan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dalam percakapan sehari-hari bahasa Jepang, singkatan <strong>「キロ」(kiro)</strong> umum digunakan baik untuk 「キロメートル」(kilometer) maupun 「キログラム」(kilogram) tergantung konteks kalimatnya.</blockquote>`,

  "ltw-75": `<p><strong>【Arti Kalimat】</strong><br />（ <strong>じこしょうかい</strong> ）を して ください。<br /><em>(Tolong lakukan [perkenalan diri].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．なまえ (namae)</strong> : nama</li>
  <li><strong>2．ともだち (tomodachi)</strong> : teman</li>
  <li><strong>3．かぞく (kazoku)</strong> : keluarga</li>
  <li><strong>4．じこしょうかい (jikoshoukai)</strong> : perkenalan diri</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (じこしょうかい)</strong>. Ungkapan 「～をして ください」 berarti "Tolong lakukan [aktivitas]". Di antara pilihan, kata yang dapat dijadikan kata kerja aktivitas golongan 3 dengan ditambahkan 「する」 adalah 「じこしょうかい」(perkenalan diri -> じこしょうかいをする = memperkenalkan diri).</li>
  <li>Pilihan 1 「なまえ」 tidak lazim dipasangkan langsung dengan 「をする」(menjadi "melakukan nama"). Untuk meminta nama, kalimatnya adalah 「お名前を教えてください」(Tolong beri tahu nama Anda).</li>
  <li>Pilihan 2 「ともだち」 dan Pilihan 3 「かぞく」 adalah subjek/orang, tidak lazim digunakan dengan 「～をしてください」.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata benda golongan 3 (Suru-verb) adalah kata benda tindakan yang bisa diubah menjadi kata kerja dengan menambahkan "suru":<br />• <strong>じこしょうかい</strong> (perkenalan diri) -> じこしょうかいする (memperkenalkan diri)<br />• <strong>べんきょう</strong> (belajar) -> べんきょうする (belajar)<br />• <strong>さんぽ</strong> (jalan-jalan) -> さんぽする (berjalan-jalan)</blockquote>`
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
