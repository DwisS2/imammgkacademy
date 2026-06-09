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
  "ltw-315": `<p><strong>【Arti Kalimat】</strong><br />あしたの じゅぎょうは じしょが いります。<br /><em>(Pelajaran besok memerlukan [membutuhkan] kamus.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あしたの じゅぎょうは じしょを かします。</strong> : Pelajaran besok meminjamkan kamus.</li>
  <li><strong>2．あしたの じゅぎょうは じしょを つかいます。</strong> : Pelajaran besok menggunakan kamus.</li>
  <li><strong>3．あしたの じゅぎょうは じしょを かいます。</strong> : Pelajaran besok membeli kamus.</li>
  <li><strong>4．あしたの じゅぎょうは じしょを くれます。</strong> : Pelajaran besok memberikan kamus (kepada saya).</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (あしたの じゅぎょうは じしょを つかいます。)</strong>. Kata kerja <strong>いる (要る - iru)</strong> berarti memerlukan atau membutuhkan. Ketika suatu pelajaran memerlukan kamus (じしょがいります), hal itu menyiratkan bahwa kamus tersebut akan digunakan dalam proses belajar. Kata kerja untuk "menggunakan" adalah <strong>つかう (使う - tsukau)</strong>.</li>
  <li>Pilihan 1 「かします」 (meminjamkan), pilihan 3 「かいます」 (membeli), dan pilihan 4 「くれます」 (memberikan) tidak setara dengan makna memerlukan di kelas.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hubungan logis antara kebutuhan dan tindakan:<br />• <strong>要る (いる - iru)</strong> = Memerlukan / membutuhkan.<br />• Sesuatu yang diperlukan untuk suatu aktivitas biasanya akan <strong>使う (つかう - tsukau / menggunakan)</strong>.</blockquote>`,

  "ltw-321": `<p><strong>【Arti Kalimat】</strong><br />山川 さんは、べんきょうを おしえる ひとです。<br /><em>(Yamakawa-san adalah orang yang mengajarkan pelajaran.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．山川 さんは せんせいです。</strong> : Yamakawa-san adalah seorang guru.</li>
  <li><strong>2．山川 さんは いしゃです。</strong> : Yamakawa-san adalah seorang dokter.</li>
  <li><strong>3．山川 さんは がくせいです。</strong> : Yamakawa-san adalah seorang murid/mahasiswa.</li>
  <li><strong>4．山川 さんは かいしゃいんです。</strong> : Yamakawa-san adalah seorang karyawan perusahaan.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (山川 さんは せんせいです。)</strong>. Kalimat mendeskripsikan peran Yamakawa-san yaitu <strong>べんきょうを おしえる ひと (orang yang mengajar pelajaran)</strong>. Profesi seseorang yang bertugas mengajarkan ilmu pengetahuan/pelajaran di sekolah adalah guru, yaitu <strong>せんせい (先生 - sensei)</strong>.</li>
  <li>Pilihan 2 「いしゃ」 (dokter) bertugas mengobati orang sakit.</li>
  <li>Pilihan 3 「がくせい」 (murid) adalah orang yang belajar (menerima pelajaran), bukan yang mengajarkan.</li>
  <li>Pilihan 4 「かいしゃいん」 (karyawan) bekerja di kantor perusahaan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hubungan kata kerja dengan profesi:<br />• <strong>先生 (せんせい)</strong> ↔ 勉強を教える (おしえる - mengajar)<br />• <strong>学生 (がくせい)</strong> ↔ 勉強をする / 学ぶ (まなぶ - belajar)<br />• <strong>医者 (いしゃ)</strong> ↔ 病気を治す (なおす - mengobati)</blockquote>`,

  "ltw-322": `<p><strong>【Arti Kalimat】</strong><br />ここは コーヒーや こうちゃを のむ ところです。<br /><em>(Di sini adalah tempat untuk minum kopi atau teh.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ここは がっこうです。</strong> : Di sini adalah sekolah.</li>
  <li><strong>2．ここは びよういんです。</strong> : Di sini adalah salon kecantikan.</li>
  <li><strong>3．ここは びょういんです。</strong> : Di sini adalah rumah sakit.</li>
  <li><strong>4．ここは きっさてんです。</strong> : Di sini adalah kedai kopi (kafe).</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (ここは きっさてんです。)</strong>. Kalimat soal mendeskripsikan fungsi tempat: tempat menikmati minuman hangat seperti kopi (コーヒー) atau teh (こうちゃ). Fasilitas umum yang khusus menyediakan menu minuman dan makanan ringan santai adalah kedai kopi, yaitu <strong>きっさてん (喫茶店 - kissaten)</strong>.</li>
  <li>Pilihan lainnya: sekolah (がっこう), salon (びよういん), dan rumah sakit (びょういん) tidak didesain untuk tempat bersantai minum kopi/teh secara komersial.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>喫茶店 (きっさてん - kissaten)</strong> = Kedai kopi / kafe. Identik dengan menu minuman barat seperti コーヒー (kopi) dan 紅茶 (こうちゃ - teh hitam/barat).<br />• Perhatikan perbedaan penulisan: <strong>美容院 (びよういん - salon kecantikan)</strong> vs <strong>病院 (びょういん - rumah sakit)</strong>. Jangan sampai tertukar pengucapan vokal yo pendek/panjangnya.</blockquote>`,

  "ltw-323": `<p><strong>【Arti Kalimat】</strong><br />わたしは りょうりが へたです。<br /><em>(Saya tidak pandai [buruk dalam] memasak.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わたしは りょうりを したことが ありません。</strong> : Saya belum pernah memasak.</li>
  <li><strong>2．わたしは りょうりが すきです。</strong> : Saya suka memasak.</li>
  <li><strong>3．わたしは りょうりが じょうずじゃありません。</strong> : Saya tidak pintar/mahir memasak.</li>
  <li><strong>4．わたしは りょうりが すきじゃありません。</strong> : Saya tidak suka memasak.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (わたしは りょうりが じょうずじゃありません。)</strong>. Kata sifat-na <strong>へた (下手 - tidak pandai/buruk)</strong> merupakan lawan kata langsung dari <strong>じょうず (上手 - mahir/pintar)</strong>. Maka, kalimat menyatakan "tidak pandai memasak" (へたです) memiliki arti yang sama dengan menyatakan "tidak mahir memasak", yaitu <strong>じょうずじゃありません (tidak mahir)</strong>.</li>
  <li>Pilihan 1 menyatakan ketiadaan pengalaman.</li>
  <li>Pilihan 2 dan 4 merujuk pada ketertarikan/suka (すき/すきじゃない), bukan tingkat kemahiran keterampilan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Transformasi sinonim melalui antonim bentuk negatif:<br />• <strong>下手 (へた - tidak mahir)</strong> ＝ <strong>上手ではない (じょうずではない - tidak mahir)</strong>.</li>
  <li>• 得意 (とくい - ahli/jago) ↔ 苦手 (にがて - kurang jago).</blockquote>`,

  "ltw-324": `<p><strong>【Arti Kalimat】</strong><br />ここは たくさんの ひとが でんしゃに のったり、おりたり する ところです。<br /><em>(Di sini adalah tempat di mana banyak orang naik atau turun kereta.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ここは みちです。</strong> : Di sini adalah jalan.</li>
  <li><strong>2．ここは えきです。</strong> : Di sini adalah stasiun.</li>
  <li><strong>3．ここは バスていです。</strong> : Di sini adalah halte bus.</li>
  <li><strong>4．ここは デパートです。</strong> : Di sini adalah departement store.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (ここは えきです。)</strong>. Kata kunci utama dalam deskripsi kalimat adalah kendaraan <strong>でんしゃ (電車 - kereta api)</strong>. Fasilitas umum yang digunakan oleh masyarakat untuk naik (のる) dan turun (おりる) kereta api adalah stasiun kereta, yaitu <strong>えき (駅 - eki)</strong>.</li>
  <li>Pilihan 3 「バスてい」 (halte) digunakan khusus untuk kendaraan bus, bukan kereta.</li>
  <li>Pilihan 1 「みち」 (jalan) dan pilihan 4 「デパート」 (toko swalayan) bukan tempat pemberhentian kereta.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Asosiasi stasiun/pemberhentian:<br />• <strong>でんしゃ (kereta)</strong> ↔ <strong>駅 (えき - stasiun)</strong><br />• <strong>バス (bus)</strong> ↔ <strong>バス停 (バスてい - halte)</strong></blockquote>`,

  "ltw-325": `<p><strong>【Arti Kalimat】</strong><br />ちちは びょういんに つとめて います。<br /><em>(Ayah bekerja di rumah sakit.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ちちは びょういんで べんきょうして います。</strong> : Ayah belajar di rumah sakit.</li>
  <li><strong>2．ちちは びょういんで まって います。</strong> : Ayah sedang menunggu di rumah sakit.</li>
  <li><strong>3．ちちは びょういんで はたらいて います。</strong> : Ayah sedang bekerja di rumah sakit.</li>
  <li><strong>4．ちちは びょういんまで あるいて いきます。</strong> : Ayah berjalan kaki sampai ke rumah sakit.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (ちちは びょういんで はたらいて います。)</strong>. Kata kerja <strong>つとめる (勤める - tsutomeru)</strong> memiliki arti bekerja atau menjadi staf di suatu perusahaan/lembaga (berpasangan dengan partikel <strong>に - ni</strong>). Kata kerja ini bersinonim langsung dengan kata kerja <strong>はたらく (働く - hataraku - bekerja)</strong> yang berpasangan dengan partikel lokasi kegiatan <strong>で - de</strong>.</li>
  <li>Pilihan 1 (belajar), pilihan 2 (menunggu), dan pilihan 4 (berjalan kaki) tidak setara dengan kata kerja bekerja.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Sinonim kata kerja pekerjaan:<br />• <strong>[Instansi] に 勤めている (つとめている)</strong> ≒ <strong>[Instansi] で 働いている (はたらいている)</strong> = Bekerja di...</blockquote>`,

  "ltw-331": `<p><strong>【Arti Kalimat】</strong><br />わたしの りょうしんは ソウルに います。<br /><em>(Orang tua saya berada di Seoul.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わたしの あねと あには ソウルに います。</strong> : Kakak perempuan dan kakak laki-laki saya berada di Seoul.</li>
  <li><strong>2．わたしの そふと そぼは ソウルに います。</strong> : Kakek dan nenek saya berada di Seoul.</li>
  <li><strong>3．わたしの ははと ちちは ソウルに います。</strong> : Ibu dan ayah saya berada di Seoul.</li>
  <li><strong>4．わたしの おばと おじは ソウルに います。</strong> : Bibi dan paman saya berada di Seoul.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (わたしの ははと ちちは ソウルに います。)</strong>. Kata <strong>りょうしん (両親 - ryoushin)</strong> berarti orang tua kandung, yang mencakup ayah (**ちち - 父**) dan ibu (**はは - 母**). Oleh karena itu, kalimat yang mengandung kata 「ははと ちち」 memiliki kesamaan arti yang sempurna.</li>
  <li>Pilihan 1 「あね (kakak pr) と あに (kakak lk)」 adalah saudara kandung (きょうだい).</li>
  <li>Pilihan 2 「そふ (kakek) と そぼ (nenek)」.</li>
  <li>Pilihan 4 「おば (bibi) と おじ (paman)」.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kosakata kekerabatan inti:<br />• <strong>両親 (りょうしん)</strong> = Orang tua (ayah & ibu / ちちと はは).<br />• 兄弟 (きょうだい) = Saudara kandung.</blockquote>`,

  "ltw-332": `<p><strong>【Arti Kalimat】</strong><br />さらいねん けっこんします。<br /><em>(Dua tahun lagi [tahun setelah tahun depan] saya akan menikah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ことし けっこんします。</strong> : Tahun ini saya akan menikah.</li>
  <li><strong>2．らいねんの ２ねんあとに けっこんします。</strong> : Dua tahun setelah tahun depan saya akan menikah (Salah hitung waktu).</li>
  <li><strong>3．らいねんの つぎの としに けっこんします。</strong> : Tahun berikutnya setelah tahun depan saya akan menikah.</li>
  <li><strong>4．まいとし けっこんします。</strong> : Setiap tahun saya menikah (Tidak logis).</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (らいねんの つぎの としに けっこんします。)</strong>. Kata keterangan <strong>さらいねん (再来年 - sarainen)</strong> berarti dua tahun mendatang. Secara bahasa deskriptif, tahun depan disebut <strong>らいねん (来年)</strong>, sehingga tahun setelah tahun depan dapat diungkapkan dengan frasa <strong>らいねんの つぎの とし (来年の次の年 - tahun berikutnya setelah tahun depan)</strong>.</li>
  <li>Pilihan 2 「らいねんの 2ねんあと」 secara harfiah berarti 3 tahun dari sekarang, bukan 2 tahun.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Keterangan tahun:<br />• 今年 (ことし) = Tahun ini<br />• 来年 (らいねん) = Tahun depan (1 tahun lagi)<br />• <strong>再来年 (さらいねん)</strong> = Dua tahun lagi ≒ 来年の次の年 (tahun berikutnya setelah tahun depan)</blockquote>`,

  "ltw-333": `<p><strong>【Arti Kalimat】</strong><br />まいばん しんぶんを よみます。<br /><em>(Setiap malam saya membaca koran.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．まいにち、あさ しんぶんを よみます。</strong> : Setiap hari, pada pagi hari saya membaca koran.</li>
  <li><strong>2．まいにち、よる しんぶんを よみます。</strong> : Setiap hari, pada malam hari saya membaca koran.</li>
  <li><strong>3．まいにち、ゆうがた しんぶんを よみます。</strong> : Setiap hari, pada sore hari saya membaca koran.</li>
  <li><strong>4．まいにち、ひる しんぶんを よみます。</strong> : Setiap hari, pada siang hari saya membaca koran.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (まいにち、よる しんぶんを よみます。)</strong>. Kata keterangan waktu <strong>まいばん (毎晩 - maiban - setiap malam)</strong> tersusun dari unsur "setiap" dan "malam". Ini memiliki kesamaan arti dengan frasa <strong>まいにち (毎日 - setiap hari)</strong> pada waktu <strong>よる (夜 - malam hari)</strong>.</li>
  <li>Pilihan 1 (pagi), pilihan 3 (sore), dan pilihan 4 (siang) salah karena perbedaan penunjuk waktu dalam hari.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Penggabungan kata waktu dasar:<br />• <strong>毎晩 (まいばん)</strong> ＝ 毎日 (まいにち) ＋ 夜 (よる)<br />• <strong>毎朝 (まいあさ)</strong> ＝ 毎日 (まいにち) ＋ 朝 (あさ)</blockquote>`,

  "ltw-334": `<p><strong>【Arti Kalimat】</strong><br />ちちは いつも いそがしいです。<br /><em>(Ayah selalu sibuk.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ちちは いつも つまらないです。</strong> : Ayah selalu membosankan.</li>
  <li><strong>2．ちちは いつも じかんが ありません。</strong> : Ayah selalu tidak mempunyai waktu.</li>
  <li><strong>3．ちちは いつも おかねが ありません。</strong> : Ayah selalu tidak mempunyai uang.</li>
  <li><strong>4．ちちは いつも ひまです。</strong> : Ayah selalu senggang (luang).</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (ちちは いつも じかんが ありません。)</strong>. Kondisi seseorang yang <strong>いそがしい (忙しい - sibuk)</strong> dicirikan oleh banyaknya pekerjaan atau padatnya aktivitas sehingga ia <strong>じかんが ありません (時間がない - tidak punya waktu luang)</strong>.</li>
  <li>Pilihan 4 「ひま」 (senggang) merupakan lawan kata langsung dari sibuk, bukan sinonim.</li>
  <li>Pilihan 1 dan 3 tidak berkaitan langsung dengan kondisi sibuk secara logika bahasa.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Logika keadaan waktu:<br />• <strong>忙しい (いそがしい)</strong> ≒ <strong>時間がない (じかんがない)</strong> = Sibuk / tidak ada waktu.<br />• 暇 (ひま) ≒ 時間がある (じかんがある) = Senggang / ada waktu.</blockquote>`,

  "ltw-335": `<p><strong>【Arti Kalimat】</strong><br />ふつかまえに ともだちに あいました。<br /><em>(Dua hari yang lalu saya bertemu dengan teman.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きのう ともだちに あいました。</strong> : Kemarin saya bertemu teman.</li>
  <li><strong>2．おととい ともだちに あいました。</strong> : Kemarin lusa saya bertemu teman.</li>
  <li><strong>3．あさって ともだちに あいました。</strong> : Lusa saya bertemu teman (Salah secara penunjuk waktu lampau).</li>
  <li><strong>4．けさ ともだちに あいました。</strong> : Tadi pagi saya bertemu teman.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (おととい ともだちに あいました。)</strong>. Kata keterangan waktu <strong>ふつかまえ (二日前 - dua hari yang lalu)</strong> memiliki istilah khusus tersendiri dalam kosakata bahasa Jepang, yaitu <strong>おととい (一昨日 - kemarin lusa)</strong>.</li>
  <li>Pilihan 1 「きのう」 (kemarin) adalah satu hari yang lalu (いちにちまえ).</li>
  <li>Pilihan 3 「あさって」 (lusa) merujuk pada masa depan dan bertentangan dengan kata kerja lampau 「あいました」.</li>
  <li>Pilihan 4 「けさ」 (tadi pagi) merujuk pada hari yang sama.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Runutan hari ke belakang (masa lampau):<br />• 今日 (きょう - hari ini)<br />• 昨日 (きのう - kemarin / 1 hari lalu)<br />• <strong>一昨日 (おととい - kemarin lusa / 2 hari lalu ＝ 二日前)</strong></blockquote>`,

  "ltw-341": `<p><strong>【Arti Kalimat】</strong><br />コーヒーに さとうを いれます。<br /><em>(Memasukkan gula ke dalam kopi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．コーヒーが あまく なります。</strong> : Kopi menjadi manis.</li>
  <li><strong>2．コーヒーが あつく なります。</strong> : Kopi menjadi panas.</li>
  <li><strong>3．コーヒーが からく なります。</strong> : Kopi menjadi pedas/asin.</li>
  <li><strong>4．コーヒーが つめたく なります。</strong> : Kopi menjadi dingin.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (コーヒーが あまく なります。)</strong>. Bahan pemanis makanan <strong>さとう (砂糖 - gula)</strong> memiliki karakteristik rasa manis. Jika gula dimasukkan ke dalam kopi (さとうを いれる), maka secara logika rasa kopi tersebut akan berubah menjadi manis, yang dinyatakan dengan kata <strong>あまく なります (甘くなります - menjadi manis)</strong>.</li>
  <li>Pilihan lainnya: 「あつく」 (panas), 「からく」 (pedas/asin), dan 「つめたく」 (dingin) tidak dipengaruhi oleh gula secara normal.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Asosiasi rasa bumbu dapur:<br />• <strong>砂糖 (さとう - gula)</strong> ↔ <strong>甘い (あまい - manis)</strong><br />• 塩 (しお - garam) ↔ 辛い (からい - asin/pedas) / しょっぱい (asin)<br />• 唐辛子 (とうがらし - cabai) ↔ 辛い (からい - pedas)</blockquote>`,

  "ltw-342": `<p><strong>【Arti Kalimat】</strong><br />えきの まえは みせが たくさん あります。<br /><em>(Di depan stasiun ada banyak toko.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．えきの まえは みせが おおいです。</strong> : Di depan stasiun, tokonya banyak.</li>
  <li><strong>2．えきの まえは みせが とても すくないです。</strong> : Di depan stasiun, tokonya sangat sedikit.</li>
  <li><strong>3．えきの まえは みせが あまり ありません。</strong> : Di depan stasiun, tidak begitu banyak toko.</li>
  <li><strong>4．えきの まえは みせが すこし あります。</strong> : Di depan stasiun, ada sedikit toko.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (えきの まえは みせが おおいです。)</strong>. Pola kalimat <strong>「〜が たくさん あります」 (ada banyak...)</strong> memiliki kesamaan makna dengan kata sifat-i <strong>「〜が おおいです (多いです - banyak)」</strong>.</li>
  <li>Pilihan 2 「すくない」 (sedikit), pilihan 3 「あまりありません」 (tidak begitu banyak), dan pilihan 4 「すこしあります」 (ada sedikit) bertentangan dengan intensitas jumlah "banyak".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Sinonim kuantitas barang/orang:<br />• <strong>たくさんある</strong> ≒ <strong>多い (おおい)</strong> = Banyak.<br />• 少しある (すこしある) ≒ 少ない (すくない) = Sedikit.</blockquote>`,

  "ltw-343": `<p><strong>【Arti Kalimat】</strong><br />せんせいの しつもんを わすれました。<br /><em>(Saya melupakan [lupa] pertanyaan guru.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．せんせいの しつもんを ききました。</strong> : Saya mendengar pertanyaan guru.</li>
  <li><strong>2．せんせいの しつもんを おぼえて いません。</strong> : Saya tidak mengingat pertanyaan guru.</li>
  <li><strong>3．せんせいの しつもんを おしえました。</strong> : Saya mengajarkan pertanyaan guru.</li>
  <li><strong>4．せんせいの しつもんを よみました。</strong> : Saya membaca pertanyaan guru.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (せんせいの しつもんを おぼえて いません。)</strong>. Kata kerja <strong>わすれる (忘れる - lupa/melupakan)</strong> memiliki nilai makna logis yang setara dengan kondisi "tidak sedang mengingat", yaitu bentuk negatif te-iru dari kata おぼえる yaitu <strong>おぼえて いません (tidak mengingat / tidak hafal)</strong>.</li>
  <li>Pilihan 1 (mendengar), pilihan 3 (mengajar), dan pilihan 4 (membaca) tidak merepresentasikan kondisi memori ingatan yang hilang/lupa.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Persamaan kata memori/ingatan:<br />• <strong>忘れる (わすれる - lupa)</strong> ＝ <strong>覚えていない (おぼえていない - tidak ingat)</strong>.<br />• 覚えている (おぼえている - ingat) ＝ 忘れていない (tidak lupa).</blockquote>`,

  "ltw-344": `<p><strong>【Arti Kalimat】</strong><br />この くるまは はやくないです。<br /><em>(Mobil ini tidak cepat.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．この くるまは ほそいです。</strong> : Mobil ini ramping.</li>
  <li><strong>2．この くるまは おそいです。</strong> : Mobil ini lambat (pelan).</li>
  <li><strong>3．この くるまは ながいです。</strong> : Mobil ini panjang.</li>
  <li><strong>4．この くるまは みじかいです。</strong> : Mobil ini pendek.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (この くるまは おそいです。)</strong>. Kata sifat-i <strong>はやい (速い - cepat)</strong> memiliki lawan kata antonim yaitu <strong>おそい (遅い - lambat/pelan)</strong>. Kalimat yang menyatakan mobil tersebut "tidak cepat" (はやくないです) secara logika menunjukkan bahwa mobil tersebut lambat, yaitu <strong>おそいです (pilihan 2)</strong>.</li>
  <li>Pilihan lainnya: ramping (ほそい), panjang (ながい), dan pendek (みじかい) tidak berhubungan dengan laju kecepatan kendaraan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Lawan kata kecepatan:<br />• <strong>速い (はやい - cepat)</strong> ↔ <strong>遅い (おそい - lambat)</strong>.<br />• Maka: 速くない (tidak cepat) ＝ <strong>遅い (lambat)</strong>.</blockquote>`,

  "ltw-345": `<p><strong>【Arti Kalimat】</strong><br />この たてものは あたらしいです。<br /><em>(Bangunan ini baru.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．この ビルは あたらしいです。</strong> : Gedung ini baru.</li>
  <li><strong>2．この バスは あたらしいです。</strong> : Bus ini baru.</li>
  <li><strong>3．この でんしゃは あたらしいです。</strong> : Kereta ini baru.</li>
  <li><strong>4．この ひこうきは あたらしいです。</strong> : Pesawat ini baru.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (この ビルは あたらしいです。)</strong>. Kata <strong>たてもの (建物 - bangunan)</strong> adalah istilah umum yang merujuk pada konstruksi fisik tempat bernaung. Di antara pilihan alat transportasi (バス, でんしゃ, ひこうき) dan gedung bertingkat (**ビル - gedung/building**), kata <strong>ビル</strong> adalah sub-kategori dari 建物. Oleh karena itu, kalimat pilihan 1 memiliki makna sinonim terdekat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>建物 (たてもの - bangunan)</strong> merupakan kata induk (hypernym) dari <strong>ビル (gedung bertingkat)</strong>, 家 (いえ - rumah), dan sejenisnya.<br />• Hati-hati: kata <strong>ビル (bi-ru)</strong> diserap dari bahasa Inggris "building", jangan tertukar pengucapan vokalnya dengan ビール (bi-ru dengan vokal panjang) yang berarti minuman bir.</blockquote>`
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
