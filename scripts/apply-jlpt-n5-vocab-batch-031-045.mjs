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
  "ltw-111": `<p><strong>【Arti Kalimat】</strong><br />へやの （ <strong>ドア</strong> ）を しめて ください。<br /><em>(Tolong tutup [pintu] kamar.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．アパート (apaato)</strong> : apartemen</li>
  <li><strong>2．ドア (doa)</strong> : pintu</li>
  <li><strong>3．テーブル (teeburu)</strong> : meja</li>
  <li><strong>4．ベッド (beddo)</strong> : tempat tidur</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (ドア)</strong>. Kata kerja di akhir kalimat adalah <strong>しめて ください (shimete kudasai)</strong> yang berarti "tolong tutup" (dari kata kerja <strong>しめる</strong> - shimeru). Di antara semua pilihan perabot katakana di atas, benda yang bisa dibuka atau ditutup adalah <strong>ドア (pintu)</strong>.</li>
  <li>Pilihan 1 「アパート」 (apartemen) adalah bangunan tempat tinggal, tidak ditutup menggunakan kata kerja ini.</li>
  <li>Pilihan 3 「テーブル」 (meja) dan Pilihan 4 「ベッド」 (tempat tidur) adalah perabotan rumah tangga biasa yang tidak memiliki daun pintu untuk ditutup.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan pasangan kata kerja membuka/menutup benda berikut:<br />• <strong>ドアを しめる</strong> (menutup pintu) / <strong>ドアを あける</strong> (membuka pintu)<br />• <strong>窓を しめる (mado wo shimeru)</strong> = menutup jendela / <strong>窓を あける</strong> = membuka jendela</blockquote>`,

  "ltw-112": `<p><strong>【Arti Kalimat】</strong><br />そこで スリッパを （ <strong>はいて</strong> ） ください。<br /><em>(Tolong pakai [selop/sandal rumah] di sana.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．はいて (haite)</strong> : memakai (untuk alas kaki / pakaian bagian bawah)</li>
  <li><strong>2．きて (kite)</strong> : memakai (baju atasan) / datang (tergantung kanji)</li>
  <li><strong>3．もって (motte)</strong> : membawa / memegang</li>
  <li><strong>4．かぶって (kabutte)</strong> : memakai (di kepala/topi)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (はいて)</strong>. Kata benda yang ingin dipakai adalah <strong>スリッパ (sandal rumah/selop)</strong>. Kata kerja khusus untuk memakai pakaian bagian bawah tubuh atau alas kaki adalah <strong>はく (haku)</strong>. Bentuk te-kudasai untuk menyuruh mengenakannya adalah <strong>はいて ください (haite kudasai)</strong>.</li>
  <li>Pilihan 2 「きて」 (dari <strong>きる</strong>) digunakan untuk baju atasan seperti kaos atau kemeja.</li>
  <li>Pilihan 3 「もって」 (dari <strong>もつ</strong>) berarti memegang atau membawa di tangan.</li>
  <li>Pilihan 4 「かぶって」 (dari <strong>かぶる</strong>) digunakan untuk aksesoris kepala (topi).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Penggunaan kata kerja <strong>はく (haku)</strong> meliputi segala sesuatu yang dipakai dengan cara dimasukkan lewat kaki:<br />• <strong>靴をはく (kutsu wo haku)</strong> = memakai sepatu<br />• <strong>靴下をはく (kutsushita wo haku)</strong> = memakai kaus kaki<br />• <strong>ズボンをはく (zubon wo haku)</strong> = memakai celana<br />• <strong>スリッパをはく</strong> = memakai selop/sandal rumah</blockquote>`,

  "ltw-113": `<p><strong>【Arti Kalimat】</strong><br />すみません。さいふを わすれました。おかねを （ <strong>かして</strong> ） ください。<br /><em>(Maaf. Saya lupa membawa dompet. Tolong [pinjamkan] saya uang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あげて (agete)</strong> : memberikan (kepada orang lain)</li>
  <li><strong>2．くれて (kureru)</strong> : memberikan (kepada saya - kurang tepat dalam bentuk ini)</li>
  <li><strong>3．買って (katte)</strong> : membeli / mencintai (tergantung kanji)</li>
  <li><strong>4．かして (kashite)</strong> : meminjamkan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (かして)</strong>. Konteks kalimat ini adalah pembicara lupa membawa dompet (<strong>さいふを わすれました</strong>). Oleh karena itu, tindakan logis yang dimintanya kepada lawan bicara adalah meminjamkan uang. Kata kerja untuk "meminjamkan" adalah <strong>かす (kasu)</strong>, yang jika diubah menjadi bentuk permintaan sopan menjadi <strong>かして ください (kashite kudasai)</strong>.</li>
  <li>Pilihan 1 「あげて」 (dari <strong>あげる</strong>) berarti memberi (ke orang lain), tidak sesuai karena dia meminta uang untuk dirinya sendiri.</li>
  <li>Pilihan 2 「くれて」 (dari <strong>くれる</strong>) berarti memberi ke pembicara, namun pola tata bahasa 「〜てください」 tidak lazim digabung langsung dengan kureru menjadi 「くれてください」 untuk meminta pemberian uang secara sopan.</li>
  <li>Pilihan 3 「買って」 (dari <strong>かう</strong>) berarti membeli, tidak nyambung dengan kalimat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pahami perbedaan arah tindakan meminjam dalam bahasa Jepang:<br />• <strong>貸す (かす - kasu)</strong> = meminjamkan (ke orang lain). Maka 「貸してください」 berarti "tolong pinjamkan saya".<br />• <strong>借りる (かりる - kariru)</strong> = meminjam (dari orang lain).</blockquote>`,

  "ltw-114": `<p><strong>【Arti Kalimat】</strong><br />この じしょは （ <strong>あつい</strong> ）ですね。<br /><em>(Kamus ini [tebal] ya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あつい (atsui)</strong> : tebal</li>
  <li><strong>2．さむい (samui)</strong> : dingin (untuk cuaca/suhu udara)</li>
  <li><strong>3．おそい (osoi)</strong> : lambat / telat</li>
  <li><strong>4．はやい (hayai)</strong> : cepat</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (あつい)</strong>. Kata benda yang diterangkan di awal kalimat adalah <strong>じしょ (kamus)</strong>. Karakteristik fisik kamus yang umumnya tebal diungkapkan dengan kata sifat-i yaitu <strong>あつい (厚い - atsui)</strong>.</li>
  <li>Pilihan 2 「さむい」 (dingin) hanya digunakan untuk suhu udara lingkungan, bukan suhu benda atau ketebalan buku.</li>
  <li>Pilihan 3 「おそい」 (lambat) dan Pilihan 4 「はやい」 (cepat) berhubungan dengan kecepatan gerak atau waktu, tidak relevan untuk mendeskripsikan kondisi buku/kamus.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata <strong>あつい (atsui)</strong> adalah salah satu homofon paling terkenal dalam bahasa Jepang karena memiliki 3 kanji berbeda:<br />• <strong>厚い (atsui)</strong>: tebal (untuk benda konkret seperti buku, pakaian, tembok)<br />• <strong>暑い (atsui)</strong>: panas (untuk suhu cuaca / udara lingkungan)<br />• <strong>熱い (atsui)</strong>: panas (untuk suhu benda/cairan saat disentuh, contoh: teh panas)</blockquote>`,

  "ltw-115": `<p><strong>【Arti Kalimat】</strong><br />きのうは がっこうで （ <strong>おべんとう</strong> ）を たべました。<br /><em>(Kemarin saya makan [bekal makanan/bento] di sekolah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しょくどう (shokudou)</strong> : kantin / ruang makan</li>
  <li><strong>2．はし (hashi)</strong> : sumpit / jembatan</li>
  <li><strong>3．さら (sara)</strong> : piring</li>
  <li><strong>4．おべんとう (obentou)</strong> : bekal makanan / bento</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (おべんとう)</strong>. Kata kerja di akhir kalimat adalah <strong>たべました (tabemashita - telah makan)</strong>. Dari semua pilihan kata yang tersedia, satu-satunya benda yang dapat dimakan adalah <strong>おべんとう (bento)</strong>.</li>
  <li>Pilihan 1 「しょくどう」 adalah nama tempat (kantin). Jika ingin menyatakan makan di kantin, partikel yang digunakan haruslah partikel lokasi <strong>で (de)</strong>, menjadi 「食堂で 食べました」.</li>
  <li>Pilihan 2 「はし」 (sumpit) dan Pilihan 3 「さら」 (piring) adalah alat makan, bukan objek makanan yang bisa dikonsumsi.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perhatikan fungsi partikel <strong>を (wo)</strong> sebagai penanda objek langsung dari suatu tindakan. Karena kata kerjanya adalah <strong>食べる (taberu - makan)</strong>, maka objeknya wajib berupa makanan yang bisa ditelan.</blockquote>`,

  "ltw-121": `<p><strong>【Arti Kalimat】</strong><br />あついから、（ <strong>ストーブ</strong> ）を きりました。<br /><em>(Karena panas, saya mematikan [pemanas ruangan/stove].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ストーブ (sutoobu)</strong> : pemanas ruangan (stove/heater)</li>
  <li><strong>2．ガソリン (gasorin)</strong> : bensin (gasoline)</li>
  <li><strong>3．ガス (gasu)</strong> : gas</li>
  <li><strong>4．テーブル (teeburu)</strong> : meja</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (ストーブ)</strong>. Di awal kalimat terdapat alasan <strong>あついから (karena panas/gerah)</strong>. Tindakan yang logis dilakukan ketika ruangan terasa panas adalah mematikan alat pemanas ruangan, yaitu <strong>ストーブ</strong>. Kata kerja <strong>きる (kiru - mematikan)</strong> dalam bentuk lampau <strong>きりました (kirimashita)</strong> digunakan untuk mematikan aliran listrik/alat pemanas.</li>
  <li>Pilihan 2 「ガソリン」 (bensin) dan Pilihan 3 「ガス」 (gas) adalah bahan bakar, tidak logis dipasangkan sebagai alat elektronik yang langsung dimatikan karena alasan suhu gerah.</li>
  <li>Pilihan 4 「テーブル」 (meja) adalah perabot kayu statis, tidak memiliki tombol daya untuk dinyalakan atau dimatikan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Di Jepang, <strong>ストーブ (sutoobu)</strong> bukan berarti kompor masak (cooker), melainkan alat pemanas ruangan elektrik atau minyak tanah yang wajib ada saat musim dingin. Mematikan peralatan listrik/elektronik menggunakan kata kerja <strong>切る (きる - kiru)</strong> atau <strong>消す (けす - kesu)</strong>.</blockquote>`,

  "ltw-122": `<p><strong>【Arti Kalimat】</strong><br />でんきを つけたら、へやが （ <strong>あかるく</strong> ） なりました。<br /><em>(Begitu menyalakan lampu, kamurnya menjadi [terang].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ひろく (hiroku)</strong> : luas (dari ひろい)</li>
  <li><strong>2．あかるく (akaraku)</strong> : terang (dari あかるい)</li>
  <li><strong>3．おもしろく (omoshiroku)</strong> : menarik / lucu (dari おもしろい)</li>
  <li><strong>4．たのしく (tanoshiku)</strong> : menyenangkan (dari たのしい)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (あかるく)</strong>. Kalimat pertama menggunakan pola pengandaian/sebab-akibat <strong>「〜たら」</strong> yaitu <strong>でんきを つけたら (ketika/begitu menyalakan lampu)</strong>. Akibat langsung yang nyata dan masuk akal dari menyalakan lampu adalah ruangan menjadi terang, yaitu <strong>あかるく (akarluk)</strong>.</li>
  <li>Pilihan lainnya seperti 「ひろく」 (luas), 「おもしろく」 (menarik), dan 「たのしく」 (menyenangkan) tidak memiliki hubungan sebab-akibat langsung dengan tindakan menyalakan lampu ruangan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat pasangan kata sifat penanda cahaya ruangan berikut:<br />• <strong>明るい (あかるい - akarui)</strong> = terang<br />• <strong>暗い (くらい - kurai)</strong> = gelap<br />Menyalakan lampu menggunakan ungkapan <strong>電気をつける (denki wo tsukeru)</strong>, sedangkan mematikan lampu adalah <strong>電気を消す (denki wo kesu)</strong>.</blockquote>`,

  "ltw-123": `<p><strong>【Arti Kalimat】</strong><br />ばんごはんの あとで くすりを （ <strong>のみ</strong> ）ます。<br /><em>(Setelah makan malam, saya [minum] obat.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かみ (kami)</strong> : menggigit / mengunyah (dari かむ)</li>
  <li><strong>2．たべ (tabe)</strong> : makan (dari たべる)</li>
  <li><strong>3．のみ (nomi)</strong> : minum (dari のむ)</li>
  <li><strong>4．いれ (ire)</strong> : memasukkan (dari いれる)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (のみ)</strong>. Objek yang ditunjuk pada kalimat ini adalah <strong>くすり (obat)</strong>. Sesuai aturan tata bahasa dan kebiasaan berbahasa Jepang, tindakan mengonsumsi obat wajib menggunakan kata kerja <strong>のむ (nomu - minum)</strong>. Bentuk sopannya adalah <strong>のみます (nomimasu)</strong>, sehingga bagian kosong diisi oleh kata <strong>のみ</strong>.</li>
  <li>Pilihan 2 「たべ」 (makan) adalah terjemahan literal yang salah dari bahasa Indonesia "makan obat".</li>
  <li>Pilihan 1 「かみ」 (mengunyah) dan Pilihan 4 「いれ」 (memasukkan) tidak digunakan untuk mengekspresikan konsumsi obat secara standar.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ini adalah salah satu jebakan paling umum bagi pembelajar bahasa Jepang asal Indonesia. Ingat selamanya pasangan kata ini:<br />• <strong>薬を飲む (kusuri wo nomu)</strong> = Minum/mengonsumsi obat (baik berupa pil, kapsul, puyer, maupun cairan). Jangan sekali-kali menggunakan kata kerja <em>taberu</em>!</blockquote>`,

  "ltw-124": `<p><strong>【Arti Kalimat】</strong><br />じかんが ありません。（ <strong>すぐに</strong> ） でかけましょう。<br /><em>(Tidak ada waktu. Ayo [segera] berangkat.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．もっと (motto)</strong> : lebih</li>
  <li><strong>2．すぐに (sugu ni)</strong> : segera / langsung</li>
  <li><strong>3．たぶん (tabun)</strong> : mungkin</li>
  <li><strong>4．まだ (mada)</strong> : belum / masih</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (すぐに)</strong>. Kalimat pertama menegaskan kondisi darurat: <strong>じかんが ありません (tidak ada waktu)</strong>. Maka ajakan untuk berangkat (でかけましょう) harus dilakukan dengan cepat atau sesegera mungkin. Kata keterangan yang mengekspresikan "segera/seketika" adalah <strong>すぐに (sugu ni)</strong>.</li>
  <li>Pilihan 1 「もっと」 (lebih) biasanya diikuti kata sifat atau kata kerja untuk meningkatkan kadar/intensitas (contoh: もっと 勉強します).</li>
  <li>Pilihan 3 「たぶん」 (mungkin) menunjukkan keragu-raguan, tidak cocok digabung dengan ajakan mendesak 「でかけましょう」.</li>
  <li>Pilihan 4 「まだ」 (belum/masih) tidak sesuai secara logika kalimat ajakan aktif di sini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata <strong>すぐに (sugu ni)</strong> digunakan untuk menunjukkan tindakan yang terjadi seketika tanpa ada jeda waktu lama. Sangat cocok digunakan saat terburu-buru atau memberi perintah mendesak.</blockquote>`,

  "ltw-125": `<p><strong>【Arti Kalimat】</strong><br />ノートを ２（ <strong>さつ</strong> ） かいました。<br /><em>(Saya membeli 2 [buah/eksemplar] buku catatan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．まい (mai)</strong> : lembar (untuk benda tipis/kertas)</li>
  <li><strong>2．だい (dai)</strong> : unit (untuk mesin / kendaraan / alat elektronik)</li>
  <li><strong>3．ほん (hon)</strong> : batang / buah (untuk benda berbentuk panjang silinder)</li>
  <li><strong>4．さつ (satsu)</strong> : buah / eksemplar (untuk buku / dokumen berjilid)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (さつ)</strong>. Benda yang dihitung dalam kalimat adalah <strong>ノート (buku catatan)</strong>. Satuan hitung khusus (counter word) untuk mengukur jumlah buku, dokumen berjilid, majalah, atau kamus adalah <strong>〜さつ (冊 - satsu)</strong>.</li>
  <li>Pilihan 1 「まい」 salah karena hanya digunakan untuk lembaran kertas tipis yang terpisah, bukan buku catatan utuh yang dijilid.</li>
  <li>Pilihan 2 「だい」 digunakan untuk menghitung mobil atau komputer.</li>
  <li>Pilihan 3 「ほん」 digunakan untuk menghitung pensil, botol, atau payung.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Buku catatan (ノート), Kamus (辞書 - じしょ), dan Majalah (雑誌 - ざっし) semuanya dihitung menggunakan satuan <strong>冊 (さつ - satsu)</strong>. Jangan sampai tertukar dengan satuan kertas lembaran (枚 - まい).</blockquote>`,

  "ltw-131": `<p><strong>【Arti Kalimat】</strong><br />わたしは やさいが （ <strong>きらい</strong> ）です。<br /><em>(Saya [benci/tidak suka] sayur.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きらい (kirai)</strong> : tidak suka / benci</li>
  <li><strong>2．うすい (usui)</strong> : tipis / hambar (makanan)</li>
  <li><strong>3．ゆうめい (yuumei)</strong> : terkenal / populer</li>
  <li><strong>4．あつい (atsui)</strong> : panas / tebal</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (きらい)</strong>. Pola kalimat kesukaan dasar adalah <strong>「[Kata Benda] が [すき / きらい] です」</strong> (suka / tidak suka pada [Kata Benda]). Di antara semua pilihan kata sifat yang disediakan, hanya <strong>きらい (benci/tidak suka)</strong> yang paling tepat untuk menggambarkan perasaan subjek "saya" terhadap sayuran (やさい).</li>
  <li>Pilihan 2 「うすい」 (tipis/hambar) tidak lazim digunakan langsung untuk mengekspresikan perasaan manusia menggunakan partikel 「が」 dalam pola ini.</li>
  <li>Pilihan 3 「ゆうめい」 (terkenal) dan Pilihan 4 「あつい」 (panas) tidak memiliki kecocokan makna yang logis dalam struktur kalimat tersebut.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola menyatakan suka/benci dalam bahasa Jepang menggunakan partikel <strong>が (ga)</strong> sebelum kata sifat kesukaannya:<br />• <strong>〜が 好きです (ga suki desu)</strong> = suka dengan...<br />• <strong>〜が 嫌いです (ga kirai desu)</strong> = benci/tidak suka dengan...</blockquote>`,

  "ltw-132": `<p><strong>【Arti Kalimat】</strong><br />えきに いきます。６（ <strong>ばん</strong> ）の バスに のります。<br /><em>(Saya pergi ke stasiun. Saya naik bus nomor 6.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．まい (mai)</strong> : lembar (satuan benda tipis)</li>
  <li><strong>2．にん (nin)</strong> : orang (satuan jumlah manusia)</li>
  <li><strong>3．ばん (ban)</strong> : nomor / urutan</li>
  <li><strong>4．ひき (hiki)</strong> : ekor (satuan hewan kecil)</li>
  <li><strong>5．しんぶん (shinbun)</strong> : koran</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (ばん)</strong>. Kalimat ini menunjukkan bahwa pembicara akan menaiki bus dengan nomor trayek atau nomor urut 6. Satuan hitung (counter suffix) yang digunakan untuk menunjuk nomor kode atau urutan angka adalah <strong>〜ばん (番 - ban)</strong>. Maka 「６ばんのバス」 berarti "bus nomor 6".</li>
  <li>Pilihan 1 「まい」 salah karena bus bukan benda tipis berlembar-lembar.</li>
  <li>Pilihan 2 「にn」 salah karena kalimat ini tidak membicarakan "6 orang penumpang".</li>
  <li>Pilihan 4 「ひき」 digunakan khusus untuk menghitung hewan seperti kucing atau ikan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan satuan akhiran angka berikut untuk transportasi dan lokasi:<br />• <strong>〜番 (ばん - ban)</strong>: penunjuk nomor urut (contoh: １番 - nomor 1).<br />• <strong>〜番線 (ばんせん - bansen)</strong>: penunjuk nomor peron/jalur kereta api di stasiun.</blockquote>`,

  "ltw-133": `<p><strong>【Arti Kalimat】</strong><br />せんしゅう、ともだちに おかねを かりました。きょう （ <strong>かえし</strong> ）ます。<br /><em>(Minggu lalu saya meminjam uang kepada teman. Hari ini saya [mengembalikan]nya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あげ (age)</strong> : memberi (hadiah / ke orang lain - dari あげる)</li>
  <li><strong>2．かえし (kaeshi)</strong> : mengembalikan (dari かえす)</li>
  <li><strong>3．やり (yari)</strong> : memberi (ke hewan/tanaman atau kasar - dari やる)</li>
  <li><strong>4．おし (oshi)</strong> : menekan / mendorong (dari おす)</li>
</ul>
<p><strong>&lt;Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (かえし)</strong>. Di kalimat pertama tertulis <strong>おかねを かりました (meminjam uang)</strong>. Secara logis, kelanjutan dari meminjam uang di masa lampau adalah mengembalikannya hari ini. Kata kerja untuk mengembalikan barang atau uang pinjaman adalah <strong>かえす (kaesu)</strong>. Bentuk sopan (masu-form) dari かえす adalah <strong>かえします (kaeshimasu)</strong>, sehingga diisi oleh potongan kata <strong>かえし</strong>.</li>
  <li>Pilihan 1 「あげ」 (dari あげる) salah karena uang pinjaman harus "dikembalikan", bukan diberikan begitu saja sebagai hadiah.</li>
  <li>Pilihan 3 「やり」 (memberi) dan Pilihan 4 「おし」 (menekan) tidak tepat secara makna.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pasangan kata kerja penting terkait transaksi pinjam-meminjam:<br />• <strong>借りる (かりる - kariru)</strong> = meminjam (menerima pinjaman)<br />• <strong>返す (かえす - kaesu)</strong> = mengembalikan (apa yang dipinjam)</blockquote>`,

  "ltw-134": `<p><strong>【Arti Kalimat】</strong><br />いま、（ <strong>ちょうど</strong> ） １２じです。ごはんを たべましょう。<br /><em>(Sekarang [tepat] jam 12. Mari makan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ときどき (tokidoki)</strong> : kadang-kadang</li>
  <li><strong>2．ちょっと (chotto)</strong> : sedikit / sebentar</li>
  <li><strong>3．たいてい (taitei)</strong> : biasanya</li>
  <li><strong>4．ちょうど (choudo)</strong> : tepat / pas</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (ちょうど)</strong>. Predikat kalimat menunjukkan penunjuk waktu jam yang sangat spesifik, yaitu <strong>１２じです (jam 12)</strong>. Kata keterangan (adverb) yang digunakan di depan penunjuk waktu untuk menegaskan ketepatan waktu tersebut adalah <strong>ちょうど (choudo - tepat/pas)</strong>.</li>
  <li>Pilihan 1 「ときどき」 dan Pilihan 3 「たいてい」 adalah kata keterangan frekuensi kegiatan, tidak dapat ditaruh langsung di depan penunjuk jam statis 「いま 〜 １２じです」.</li>
  <li>Pilihan 2 「ちょっと」 (sedikit) tidak masuk akal ditaruh di depan jam untuk menyatakan ketepatan waktu makan siang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata <strong>ちょうど (choudo)</strong> sangat berguna dalam percakapan sehari-hari untuk menyatakan waktu yang pas/genap:<br />• <strong>ちょうど ３時です (choudo sanji desu)</strong> = Tepat jam 3.</blockquote>`,

  "ltw-135": `<p><strong>【Arti Kalimat】</strong><br />この みちを （ <strong>まっすぐ</strong> ） いって ください。<br /><em>(Tolong jalan [lurus] lewat jalan ini.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．まっすぐ (massugu)</strong> : lurus / terus</li>
  <li><strong>2．じょうずに (jouzu ni)</strong> : dengan mahir / dengan pintar</li>
  <li><strong>3．だんだん (dandan)</strong> : berangsur-angsur / perlahan-lahan</li>
  <li><strong>4．いろいろ (iroiro)</strong> : bermacam-macam</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (まっすぐ)</strong>. Kalimat ini memberikan petunjuk arah jalan: <strong>この みちを （ ） いって ください (Tolong pergi/jalan lewat jalan ini dengan...)</strong>. Kata keterangan arah yang paling tepat untuk mendeskripsikan menelusuri jalan secara lurus adalah <strong>まっすぐ (lurus/terus)</strong>.</li>
  <li>Pilihan 2 「じょうずに」 (dengan mahir) digunakan untuk menggambarkan kemahiran kemampuan (contoh: じょうずに 歌います - menyanyi dengan merdu/mahir).</li>
  <li>Pilihan 3 「だんだん」 (perlahan) digunakan untuk proses perubahan keadaan.</li>
  <li>Pilihan 4 「いろいろ」 (bermacam-macam) tidak cocok secara tata bahasa untuk ditaruh langsung menerangkan pergerakan jalan lurus di kalimat ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata <strong>まっすぐ (massugu)</strong> dapat berfungsi sebagai kata keterangan (adverb) maupun kata sifat-na (na-adjective):<br />• <strong>まっすぐ 行く</strong> = jalan lurus (fungsi adverbia)<br />• <strong>まっすぐな 道 (massugu na michi)</strong> = jalan yang lurus (fungsi kata sifat)</blockquote>`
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
