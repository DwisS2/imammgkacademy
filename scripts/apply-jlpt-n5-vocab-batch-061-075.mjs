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
  "ltw-165": `<p><strong>【Arti Kalimat】</strong><br />いもうとは とても （ <strong>まじめ</strong> ）です。がっこうを やすみません。<br /><em>(Adik perempuan saya sangat [rajin/serius]. Dia tidak pernah bolos sekolah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いそがしい (isogashii)</strong> : sibuk</li>
  <li><strong>2．しんせつ (shinsetsu)</strong> : ramah / baik hati</li>
  <li><strong>3．まじめ (majime)</strong> : rajin / serius / jujur (kata sifat-na)</li>
  <li><strong>4．にぎやか (nigiyaka)</strong> : ramai / bising</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (まじめ)</strong>. Di kalimat kedua dijelaskan tindakan pendukungnya: <strong>がっこうを やすみません (tidak pernah libur/bolos sekolah)</strong>. Sifat seseorang yang rajin hadir di sekolah dan tidak pernah membolos digambarkan oleh kata sifat-na <strong>まじめ (真面目 - majime)</strong>.</li>
  <li>Pilihan 1 「いそがしい」 (sibuk) tidak secara langsung menjadi alasan tidak membolos sekolah.</li>
  <li>Pilihan 2 「しんせつ」 (baik hati) menggambarkan hubungan sosial antar manusia, bukan tingkat kerajinan bersekolah.</li>
  <li>Pilihan 4 「にぎやか」 (ramai) digunakan untuk menerangkan suasana tempat yang ramai atau karakter orang yang aktif berbicara/heboh.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kosakata sifat kepribadian yang penting untuk N5:<br />• <strong>真面目 (まじめ - majime)</strong>: rajin, jujur, berdedikasi<br />• <strong>親切 (しんせつ - shinsetsu)</strong>: baik hati, suka menolong<br />• <strong>にぎやか (nigiyaka)</strong>: ramai, ceria</blockquote>`,

  "ltw-171": `<p><strong>【Arti Kalimat】</strong><br />あ、（ <strong>あぶない</strong> ）ですよ。くるまが きますよ。<br /><em>(Ah, [bahaya]! Ada mobil datang lho!)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．くらい (kurai)</strong> : gelap</li>
  <li><strong>2．きたない (kitanai)</strong> : kotor</li>
  <li><strong>3．あぶない (abunai)</strong> : bahaya / rawan</li>
  <li><strong>4．うるさい (urusai)</strong> : bising / berisik</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (あぶない)</strong>. Soal ini menunjukkan situasi darurat di mana ada mobil yang datang mendekat (<strong>くるまが きますよ</strong>). Peringatan yang tepat untuk mengingatkan seseorang agar berhati-hati dari potensi tertabrak mobil adalah kata sifat <strong>あぶない (危ない - abunai)</strong> yang berarti bahaya.</li>
  <li>Pilihan lainnya: 「くらい」 (gelap), 「きたない」 (kotor), dan 「うるさい」 (berisik) tidak digunakan sebagai kata seru peringatan keselamatan lalu lintas secara langsung.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dalam percakapan sehari-hari, kata <strong>あぶない (abunai)</strong> sering diserukan sendirian dengan arti "Awas!" atau "Bahaya!" untuk memperingatkan orang dari bahaya fisik mendadak.</blockquote>`,

  "ltw-172": `<p><strong>【Arti Kalimat】</strong><br />あさから ずっと はたらいて いますから、（ <strong>つかれました</strong> ）。<br /><em>(Karena bekerja terus-menerus sejak pagi, [saya lelah].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．たちました (tachimashita)</strong> : berdiri / berlalu (waktu - dari たつ)</li>
  <li><strong>2．つかれました (tsukaremashita)</strong> : merasa lelah / capek (dari つかれる)</li>
  <li><strong>3．でかけました (dekakemashita)</strong> : pergi keluar rumah (dari でかける)</li>
  <li><strong>4．だしました (dashimashita)</strong> : mengeluarkan / mengirimkan (dari だす)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (つかれました)</strong>. Kalimat pertama memberikan sebab: <strong>あさから ずっと はたらいています (bekerja terus-menerus sejak pagi)</strong>. Akibat fisik langsung yang pasti terjadi setelah bekerja seharian tanpa henti adalah merasa lelah, yaitu <strong>つかれました</strong>.</li>
  <li>Pilihan lainnya: 「たちました」 (berdiri), 「でかけました」 (pergi keluar), dan 「だしました」 (mengeluarkan) tidak berkaitan secara akibat logis langsung dari kelelahan bekerja seharian.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan frasa penunjuk kondisi tubuh yang sering diujikan di N5:<br />• <strong>疲れました (つかれました - tsukaremashita)</strong> = merasa lelah/capek<br />• <strong>お腹が空きました (おなかがすきました - onaka ga sukimashita)</strong> = lapar<br />• <strong>喉が渇きました (のどがかわきました - nodo ga kawakimashita)</strong> = haus</blockquote>`,

  "ltw-173": `<p><strong>【Arti Kalimat】</strong><br />この かばんは （ <strong>あまり</strong> ） たかく ないです。<br /><em>(Tas ini [tidak begitu] mahal.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ほとんど (hotondo)</strong> : hampir seluruhnya / sebagian besar</li>
  <li><strong>2．だいたい (daitai)</strong> : kira-kira / pada umumnya</li>
  <li><strong>3．たいてい (taitei)</strong> : biasanya</li>
  <li><strong>4．あまり (amari)</strong> : tidak begitu / jarang (harus diikuti kata kerja/sifat negatif)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (あまり)</strong>. Predikat di akhir kalimat berbentuk negatif, yaitu <strong>たかく ないです (tidak mahal)</strong>. Di antara semua pilihan adverbia, kata keterangan <strong>あまり (amari)</strong> adalah satu-satunya yang berpasangan dengan bentuk negatif untuk menyatakan makna derajat "tidak begitu...".</li>
  <li>Pilihan 1 「ほとんど」 (hampir) dan Pilihan 2 「だいたい」 (umumnya) biasanya dipasangkan dengan kalimat positif.</li>
  <li>Pilihan 3 「たいてい」 adalah kata keterangan frekuensi kebiasaan (contoh: biasanya bangun jam 6).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pahami rumus korelasi adverbia penyangkalan parsial di N5:<br />• <strong>あまり ＋ Kata Sifat bentuk Negatif (〜ない / 〜くない)</strong> = tidak begitu...<br />• Contoh: あまり 寒くないです (tidak begitu dingin).</blockquote>`,

  "ltw-174": `<p><strong>【Arti Kalimat】</strong><br />あそこに しんごうが （ <strong>みえます</strong> ）か。そこに ゆうびんきょくが あります。<br /><em>(Apakah lampu lalu lintas di sebelah sana [terlihat]? Di situ ada kantor pos.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おきます (okimasu)</strong> : menaruh / bangun tidur (dari おく/おきる)</li>
  <li><strong>2．たちます (tachimasu)</strong> : berdiri / berlalu (dari たつ)</li>
  <li><strong>3．みえます (miemasu)</strong> : terlihat / tampak (dari みえる)</li>
  <li><strong>4．できます (dekimasu)</strong> : bisa / dapat (dari できる)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (みえます)</strong>. Subjek kalimat adalah benda mati <strong>しんごう (lampu lalu lintas)</strong> diikuti partikel subjek <strong>が (ga)</strong>. Kata kerja yang tepat untuk menyatakan bahwa suatu objek fisik tertangkap oleh mata/indera penglihatan secara pasif/alami adalah <strong>みえる (見える - mieru - terlihat)</strong>. Bentuk sopan tanyanya adalah <strong>みえますか</strong>.</li>
  <li>Pilihan 1 「おきます」 dan Pilihan 2 「たちます」 tidak sesuai secara makna kalimat.</li>
  <li>Pilihan 4 「できます」 (bisa) digunakan untuk kemampuan keahlian atau penyelesaian tugas, tidak digunakan untuk kemampuan melihat visual secara pasif.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan penggunaan kata kerja visual:<br />• <strong>見える (みえる - mieru) + partikel が</strong>: terlihat secara alami di mata (contoh: 富士山が見えます - Gunung Fuji terlihat).<br />• <strong>見る (みる - miru) + partikel を</strong>: melihat/menonton secara aktif/sengaja (contoh: テレビを見ます - menonton TV).</blockquote>`,

  "ltw-175": `<p><strong>【Arti Kalimat】</strong><br />おにくを きりたいです。（ <strong>ナイフ</strong> ）が ありますか。<br /><em>(Saya ingin memotong daging. Apakah ada [pisau]?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．スプーン (supuun)</strong> : sendok (spoon)</li>
  <li><strong>2．ナイフ (naifu)</strong> : pisau (knife)</li>
  <li><strong>3．グラス (gurasu)</strong> : gelas kaca (glass)</li>
  <li><strong>4．フォーク (fooku)</strong> : garpu (fork)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (ナイフ)</strong>. Keinginan pembicara adalah <strong>おにくを きりたい (ingin memotong daging)</strong>. Alat potong meja makan barat yang digunakan untuk mengiris daging adalah pisau, yaitu <strong>ナイフ (naifu)</strong>.</li>
  <li>Pilihan 1 「スプーン」 (sendok) digunakan untuk sup atau cairan.</li>
  <li>Pilihan 3 「グラス」 (gelas) digunakan untuk wadah minuman dingin.</li>
  <li>Pilihan 4 「フォーク」 (garpu) digunakan untuk menusuk makanan padat, bukan untuk memotong.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Berikut adalah kosakata katakana peralatan makan dasar yang wajib diingat:<br />• <strong>ナイフ (naifu)</strong> = pisau<br />• <strong>スプーン (supuun)</strong> = sendok<br />• <strong>フォーク (fooku)</strong> = garpu<br />• <strong>コップ (koppu)</strong> = gelas plastik/kaca kecil biasa</blockquote>`,

  "ltw-181": `<p><strong>【Arti Kalimat】</strong><br />もう ねますから、でんきを （ <strong>けして</strong> ） ください。<br /><em>(Karena saya sudah mau tidur, tolong [matikan] lampunya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しめて (shimete)</strong> : menutup (pintu/jendela - dari しめる)</li>
  <li><strong>2．あけて (akete)</strong> : membuka (pintu/jendela - dari あける)</li>
  <li><strong>3．けして (keshite)</strong> : mematikan (lampu/api/listrik - dari けす)</li>
  <li><strong>4．とめて (tomete)</strong> : menghentikan / memarkir (dari とめる)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (けして)</strong>. Alasan di kalimat pertama tertulis <strong>もう ねますから (karena sudah mau tidur)</strong>. Sebelum tidur, tindakan yang biasa dilakukan terhadap lampu/listrik (<strong>でんき</strong> - denki) adalah memadamkannya. Kata kerja untuk memadamkan lampu, listrik, atau api adalah <strong>けす (消す - kesu)</strong>, yang bentuk te-kudasa-nya adalah <strong>けして ください</strong>.</li>
  <li>Pilihan 1 「しめて」 (menutup) dan Pilihan 2 「あけて」 (membuka) hanya digunakan untuk pintu, jendela, atau laci, bukan untuk aliran listrik/lampu.</li>
  <li>Pilihan 4 「とめて」 (menghentikan) digunakan untuk memarkir mobil atau mematikan keran air.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat pasangan kata kerja mematikan/menyalakan lampu/listrik:<br />• <strong>電気をつける (denki wo tsukeru)</strong> = menyalakan lampu<br />• <strong>電気を消す (denki wo kesu)</strong> = mematikan lampu</blockquote>`,

  "ltw-182": `<p><strong>【Arti Kalimat】</strong><br />あなたの くつは （ <strong>どれ</strong> ）ですか。<br /><em>(Sepatu Anda yang [mana]?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．どれ (dore)</strong> : yang mana (untuk memilih benda mati/hewan)</li>
  <li><strong>2．どなた (donata)</strong> : siapa (bentuk sopan untuk orang)</li>
  <li><strong>3．なん (nan)</strong> : apa</li>
  <li><strong>4．だれ (dare)</strong> : siapa (bentuk kasual untuk orang)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (どれ)</strong>. Kalimat ini menanyakan pilihan sepatu (<strong>くつ</strong> - kutsu) milik lawan bicara di antara banyak sepatu yang tersedia. Kata tanya yang tepat untuk menanyakan "yang mana" untuk benda mati adalah <strong>どれ (dore)</strong>.</li>
  <li>Pilihan 2 「どなた」 dan Pilihan 4 「だれ」 salah karena hanya digunakan khusus untuk menanyakan manusia (siapa), bukan benda mati seperti sepatu.</li>
  <li>Pilihan 3 「なん」 (apa) tidak cocok dipadukan langsung dengan pola penunjuk pilihan spesifik di kalimat ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Grup kata ganti tanya (Interrogative pronoun) dasar:<br />• <strong>どれ (dore)</strong>: Yang mana? (memilih dari 3 benda atau lebih)<br />• <strong>どこ (doko)</strong>: Di mana?<br />• <strong>だれ (dare) / どなた (donata)</strong>: Siapa?</blockquote>`,

  "ltw-183": `<p><strong>【Arti Kalimat】</strong><br />じゅぎょうは ９じに （ <strong>はじまります</strong> ）。<br /><em>(Pelajaran [dimulai] jam 9.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おこります (okorimasu)</strong> : terjadi / marah (dari おこる)</li>
  <li><strong>2．はじまります (hajimarimasu)</strong> : dimulai (dari はじまる)</li>
  <li><strong>3．まちます (machimasu)</strong> : menunggu (dari まつ)</li>
  <li><strong>4．とまります (tomarimasu)</strong> : berhenti / menginap (dari とまる)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (はじまります)</strong>. Subjek kalimat adalah <strong>じゅぎょう (pelajaran / kelas)</strong>. Hubungan jam 9 dengan aktivitas pelajaran yang paling umum dan logis adalah waktu dimulainya kelas tersebut. Kata kerja intransitif untuk menyatakan sesuatu dimulai adalah <strong>はじまる (始まる - hajimaru)</strong>. Bentuk sopannya adalah <strong>はじまります (hajimarimasu)</strong>.</li>
  <li>Pilihan 1 「おこります」 (terjadi) tidak digunakan untuk jam mulai kelas sekolah.</li>
  <li>Pilihan 3 「まちます」 (menunggu) adalah tindakan aktif orang, pelajaran tidak bisa "menunggu" secara pasif di kalimat ini.</li>
  <li>Pilihan 4 「とまります」 (berhenti/bermalam) kurang tepat dibanding dimulainya kelas di pagi hari.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan pasangan kata kerja transitif-intransitif berikut:<br />• <strong>始まる (はじまる - hajimaru)</strong>: dimulai (intransitif, subjek benda: 授業が始まる)<br />• <strong>始める (はじめる - hajimeru)</strong>: memulai (transitif, subjek orang: 授業を始める)</blockquote>`,

  "ltw-184": `<p><strong>【Arti Kalimat】</strong><br />おとが ちいさくて きこえません。（ <strong>もっと</strong> ） おおきくして ください。<br /><em>(Suaranya kecil sehingga tidak terdengar. Tolong perbesar [lagi/lebih keras].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あまり (amari)</strong> : tidak begitu (harus diikuti kalimat negatif)</li>
  <li><strong>2．よく (yoku)</strong> : dengan baik / sering</li>
  <li><strong>3．もっと (motto)</strong> : lebih / lagi (meningkatkan intensitas)</li>
  <li><strong>4．もう (mou)</strong> : sudah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (もっと)</strong>. Masalah yang dihadapi adalah <strong>おとが ちいさくて きこえません (suaranya kecil tidak terdengar)</strong>. Maka permintaan tindakannya adalah memperbesar suara lebih keras dari tingkat sekarang. Kata keterangan untuk menunjukkan penambahan kadar intensitas atau derajat perbandingan ("lebih...") adalah <strong>もっと (motto)</strong>.</li>
  <li>Pilihan 1 「あまり」 salah karena predikatnya bermakna positif/perintah 「大きくしてください」.</li>
  <li>Pilihan 2 「よく」 kurang tepat secara idiom dalam mengekspresikan permohonan peningkatan volume suara dari kecil ke keras.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan kata <strong>もっと (motto)</strong> sebelum kata sifat/kerja untuk meminta peningkatan kondisi:<br />• <strong>もっと 大きくしてください</strong> = tolong perbesar lagi suaranya<br />• <strong>もっと ゆっくり話してください (motto yukkuri hanashite kudasai)</strong> = tolong bicara lebih lambat lagi</blockquote>`,

  "ltw-185": `<p><strong>【Arti Kalimat】</strong><br />よるは （ <strong>さむく</strong> ） なりますよ。コートを もって いきましょう。<br /><em>(Malam hari akan menjadi [dingin] lho. Ayo bawa mantel.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あたたかく (atatakaku)</strong> : hangat (dari あたたかい)</li>
  <li><strong>2．よわく (yowaku)</strong> : lemah (dari よわい)</li>
  <li><strong>3．つよく (tsuyoku)</strong> : kuat (dari つよい)</li>
  <li><strong>4．さむく (samuku)</strong> : dingin (suhu udara - dari さむい)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (さむく)</strong>. Saran di akhir kalimat adalah <strong>コートを もって いきましょう (ayo bawa mantel)</strong>. Alasan logis mengapa kta harus membawa mantel luar di malam hari (よるは) adalah karena suhu udara malam hari akan berubah menjadi dingin, yaitu kata sifat-i <strong>さむい (寒い - samui)</strong> yang diubah menjadi bentuk perubahan keadaan <strong>さむく なります (menjadi dingin)</strong>.</li>
  <li>Pilihan 1 「あたたかく」 (hangat) bertentangan secara logika membawa mantel.</li>
  <li>Pilihan 2 「よわく」 (lemah) dan Pilihan 3 「つよく」 (kuat) tidak digunakan untuk mendeskripsikan suhu udara lingkungan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola perubahan keadaan menggunakan kata kerja <strong>なる (naru - menjadi)</strong>:<br />• Untuk Kata Sifat-i, ubah akhiran い menjadi <strong>く</strong> + なる. Contoh: 寒い (samui) -> 寒くなります (menjadi dingin).<br />• Untuk Kata Sifat-na / Kata Benda, tambahkan <strong>に</strong> + なる. Contoh: 元気 (genki) -> 元気になります (menjadi sehat/segar).</blockquote>`,

  "ltw-191": `<p><strong>【Arti Kalimat】</strong><br />あつい ひは （ <strong>ぼうし</strong> ）を かぶって でかけます。<br /><em>(Pada hari yang panas, saya pergi keluar dengan memakai [topi].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かさ (kasa)</strong> : payung</li>
  <li><strong>2．ぼうし (boushi)</strong> : topi</li>
  <li><strong>3．シャツ (shatsu)</strong> : kaos / kemeja (shirt)</li>
  <li><strong>4．ベルト (beruto)</strong> : ikat pinggang / sabuk (belt)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (ぼうし)</strong>. Kata kerja pemakaian yang digunakan di kalimat adalah <strong>かぶって (kabutte)</strong>, bentuk te dari <strong>かぶる (kaburu)</strong> yang dikhususkan untuk mengenakan pelindung/aksesoris di atas kepala. Di antara pilihan pakaian yang ada, benda yang dikenakan di kepala adalah <strong>ぼうし (topi)</strong>.</li>
  <li>Pilihan 1 「かさ」 (payung) dipasangkan dengan kata kerja <strong>さす (sasu)</strong>.</li>
  <li>Pilihan 3 「シャツ」 (kaos) dipasangkan dengan kata kerja <strong>きる (kiru)</strong>.</li>
  <li>Pilihan 4 「ベルト」 (sabuk) dipasangkan dengan kata kerja <strong>する (shiru)</strong> atau <strong>しめる (shimeru)</strong>.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat baik-baik kolokasi kata kerja "memakai" aksesoris kepala berikut:<br />• <strong>帽子を かぶる (boushi wo kaburu)</strong> = memakai topi<br />• <strong>傘を さす (kasa wo sasu)</strong> = menggunakan/mengembangkan payung</blockquote>`,

  "ltw-192": `<p><strong>【Arti Kalimat】</strong><br />この コートには （ <strong>ポケット</strong> ）が ないので、ふべんです。<br /><em>(Karena mantel ini tidak ada [saku]nya, jadi tidak praktis.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．カレンダー (karenderu)</strong> : kalender (calendar)</li>
  <li><strong>2．ポケット (poketto)</strong> : saku / kantong baju (pocket)</li>
  <li><strong>3．バッグ (baggu)</strong> : tas tangan (bag)</li>
  <li><strong>4．ふくろ (fukuro)</strong> : kantong plastik / kantong kresek / karung</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (ポケット)</strong>. Kalimat tersebut mengeluhkan kondisi mantel (コート): <strong>〜がないので、ふべんです (karena tidak ada 〜, jadi tidak praktis/menyulitkan)</strong>. Bagian integral dari sebuah mantel yang berfungsi menyimpan barang kecil sehingga praktis digunakan adalah saku baju, yaitu <strong>ポケット (poketto)</strong>.</li>
  <li>Pilihan 1 「カレンダー」 (kalender) tidak ditempelkan pada mantel.</li>
  <li>Pilihan 3 「バッグ」 (tas) dan Pilihan 4 「ふくろ」 (kantong) adalah wadah barang terpisah secara fisik, bukan bagian bawaan baju.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kosakata serapan katakana bagian pakaian dasar:<br />• <strong>ポケット (poketto)</strong> = saku / kantong pakaian<br />• <strong>ボタン (botan)</strong> = kancing baju<br />• <strong>ファスナー (fasunaa)</strong> = ritsleting</blockquote>`,

  "ltw-193": `<p><strong>【Arti Kalimat】</strong><br />この ほんは ぜんぶで １００（ <strong>ページ</strong> ）ぐらいです。<br /><em>(Buku ini semuanya sekitar 100 [halaman].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．グラム (guramu)</strong> : gram (satuan berat)</li>
  <li><strong>2．リットル (rittoru)</strong> : liter (satuan volume cairan)</li>
  <li><strong>3．ページ (peeji)</strong> : halaman (satuan lembar buku)</li>
  <li><strong>4．メートル (meetoru)</strong> : meter (satuan panjang/jarak)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (ページ)</strong>. Subjek utama kalimat adalah <strong>この ほん (buku ini)</strong>. Satuan hitung (counter word) yang lazim digunakan untuk mendeskripsikan tebal/isi lembar dari sebuah buku adalah halaman, yaitu <strong>ページ (peeji)</strong>. Maka 「１００ページぐらい」 berarti "sekitar 100 halaman".</li>
  <li>Pilihan 1 「グラム」 (gram), Pilihan 2 「リットル」 (liter), dan Pilihan 4 「メートル」 (meter) tidak digunakan untuk mengukur jumlah isi lembar suatu buku.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan kata satuan ukuran asing (katakana) dasar:<br />• <strong>ページ (peeji)</strong> = halaman buku<br />• <strong>グラム (guramu)</strong> = gram<br />• <strong>メートル (meetoru)</strong> = meter<br />• <strong>リットル (rittoru)</strong> = liter</blockquote>`,

  "ltw-194": `<p><strong>【Arti Kalimat】</strong><br />そふは めがねを（ <strong>かけて</strong> ）、しんぶんを よみます。<br /><em>(Kakek saya membaca koran dengan memakai [kacamata].)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．もって (motte)</strong> : membawa / memegang (dari もつ)</li>
  <li><strong>2．やって (yatte)</strong> : melakukan / memberi (dari やる)</li>
  <li><strong>3．かけて (kakete)</strong> : memakai (kacamata) / menggantung (dari かける)</li>
  <li><strong>4．さして (sashite)</strong> : menggunakan (payung) / menunjuk (dari さす)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (かけて)</strong>. Kata benda yang ditunjuk adalah <strong>めがね (kacamata)</strong>. Kata kerja khusus yang digunakan untuk menyatakan tindakan memakai kacamata di wajah adalah <strong>かける (kakeru)</strong>. Bentuk sambung te-nya adalah <strong>かけて</strong>.</li>
  <li>Pilihan 1 「もって」 (memegang) kacamata tidak secara otomatis membantu aktivitas membaca koran jika tidak dikenakan di wajah.</li>
  <li>Pilihan 4 「さして」 digunakan untuk memakai payung (かさをさす), bukan kacamata.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat idiom mutlak untuk kacamata ini:<br />• <strong>眼鏡をかける (megane wo kakeru)</strong> = memakai kacamata.<br />• Lawan katanya (melepas kacamata): <strong>眼鏡を外す (megane wo hazusu)</strong>.</blockquote>`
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
