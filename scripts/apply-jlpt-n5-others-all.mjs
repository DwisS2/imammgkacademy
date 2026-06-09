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
  // === TANTANGAN ===
  "ltw-68": `<p><strong>【Arti Kalimat】</strong><br />ここで くつを ぬいで ください。<br /><em>(Tolong lepas sepatu di sini.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きて</strong> : pakailah (pakaian luar) / datanglah</li>
  <li><strong>2．はって</strong> : menempelkan</li>
  <li><strong>3．あるいて</strong> : berjalan kaki</li>
  <li><strong>4．ぬいで</strong> : melepas (alas kaki / pakaian) (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (ぬいで)</strong>. Kata kerja <strong>脱ぐ (ぬぐ - nugu / melepas)</strong> bentuk-Te nya adalah **ぬいで**. Digunakan untuk melepas pakaian, sepatu, kaos kaki, atau topi.
    <ul>
      <li>くつ (sepatu) + <strong>を ぬいでください (tolong lepas)</strong>.</li>
    </ul>
  </li>
  <li>Di Jepang, melepaskan sepatu sebelum masuk ke dalam rumah atau area dalam ruangan tertentu adalah kebiasaan yang wajib.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat antonim kata kerja memakai-melepas berikut:<br />• Memakai sepatu/celana = <strong>履く (はく - haku)</strong>.<br />• Melepas sepatu/pakaian = <strong>脱ぐ (ぬぐ - nugu)</strong>.</blockquote>`,

  "ltw-161": `<p><strong>【Arti Kalimat】</strong><br />わたしは こどもの ころ、あまり べんきょうしませんでした。<br /><em>(Saat saya masih anak-anak, saya tidak begitu sering belajar.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．たいへん</strong> : sangat / berat (untuk kalimat positif)</li>
  <li><strong>2．とても</strong> : sangat (untuk kalimat positif)</li>
  <li><strong>3．あまり</strong> : tidak begitu / jarang (pasangan negatif) (kata yang tepat)</li>
  <li><strong>4．すこし</strong> : sedikit</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (あまり)</strong>. Predikat di akhir kalimat berbentuk negatif lampau: **べんきょうしませんでした (tidak belajar)**.
    <ul>
      <li>Kata keterangan <strong>あまり (amari)</strong> wajib berpasangan dengan bentuk kalimat negatif untuk menyatakan makna derajat "jarang / tidak begitu sering".</li>
    </ul>
  </li>
  <li>Pilihan 1 **たいへん** dan pilihan 2 **とても** hanya boleh berpasangan dengan kalimat berbentuk positif (contoh: とても勉強しました = sangat giat belajar).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola penyangkalan sebagian (partial negation) N5:<br />• <strong>あまり ＋ [Kata Kerja / Kata Sifat bentuk Negatif]</strong> = Tidak begitu... / Jarang...</li>
</ul>`,

  "ltw-579": `<p><strong>【Arti Kalimat】</strong><br />わたしの しごとは 休 みが 少 し しか ありません。<br /><em>(Pekerjaan saya liburnya hanya sedikit saja.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．は</strong> : penanda topik utama</li>
  <li><strong>2．しか</strong> : hanya (selalu diikuti bentuk negatif) (partikel yang tepat)</li>
  <li><strong>3．まで</strong> : sampai / hingga</li>
  <li><strong>4．より</strong> : daripada (perbandingan)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (しか)</strong>. Predikat di akhir kalimat berbentuk negatif yaitu <strong>ありません (tidak ada)</strong>.
    <ul>
      <li>Partikel pembantu <strong>しか (shika - hanya)</strong> wajib diikuti oleh kata kerja bentuk negatif untuk menegaskan keterbatasan mutlak (tidak ada hal lain selain yang disebutkan).</li>
      <li>少し (sedikit) + <strong>しか (hanya)</strong> + ありません (tidak ada) = hanya sedikit saja.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan partikel pembatas "hanya" berikut:<br />• <strong>[KB] + だけ + Positif</strong>. Contoh: ３つだけあります (Ada 3 saja).<br />• <strong>[KB] + しか + Negatif</strong>. Contoh: ３つしかありません (Hanya ada 3).</blockquote>`,

  "ltw-342": `<p><strong>【Arti Kalimat】</strong><br />えきの まえは みせが たくさん あります。<br /><em>(Di depan stasiun ada banyak toko.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．えきの まえは みせが おおいです。</strong> : Di depan stasiun, tokonya banyak. (pilihan yang tepat)</li>
  <li><strong>2．えきの まえは みせが とても すくないです。</strong> : Di depan stasiun, tokonya sangat sedikit.</li>
  <li><strong>3．えきの まえは みせが あまり ありません。</strong> : Di depan stasiun, tidak begitu banyak toko.</li>
  <li><strong>4．えきの まえは みせが すこし あります。</strong> : Di depan stasiun, ada sedikit toko.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (えきの まえは みせが おおいです。)</strong>.
    <ul>
      <li>Soal ini meminta mencari kalimat dengan makna setara (sinonim).</li>
      <li>Ungkapan <strong>「〜がたくさんあります」 (ada banyak...)</strong> sepadan dengan kata sifat-i <strong>「〜が多いです (おおいです - banyak)」</strong> yang menerangkan kuantitas subjek.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Persamaan kata kuantitas N5:<br />• <strong>たくさんある (ada banyak)</strong> ≒ <strong>多い (おおい - banyak)</strong>.<br />• 少しある (ada sedikit) ≒ 少ない (すくない - sedikit).</blockquote>`,

  "ltw-27180": `<p><strong>【Arti Kalimat】</strong><br />ほんは つくえの 上 に あります。<br /><em>(Buku ada di atas meja.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．なか</strong> : dalam (Kanji: 中)</li>
  <li><strong>2．うえ</strong> : atas (bacaan hiragana yang tepat)</li>
  <li><strong>3．そと</strong> : luar (Kanji: 外)</li>
  <li><strong>4．した</strong> : bawah (Kanji: 下)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (うえ)</strong>.
    <ul>
      <li>Kanji posisi <strong>上 (atas)</strong> dibaca secara kunyomi sebagai <strong>うえ (ue)</strong>.</li>
      <li>Buku berada di atas meja -> つくえの <strong>上 (うえ)</strong> に あります.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan kanji posisi dasar N5:<br />• <strong>上 (うえ - atas)</strong>, <strong>下 (した - bawah)</strong>.<br />• <strong>中 (なか - dalam)</strong>, <strong>外 (そと - luar)</strong>.</blockquote>`,


  // === PEMAHAMAN MENDENGAR ===
  "ltw-26009": `<p><strong>【Kosakata Penting】</strong></p>
<ul>
  <li><strong>1．フォーク</strong> : garpu</li>
  <li><strong>2．ナイフ</strong> : pisau</li>
  <li><strong>3．スプーン</strong> : sendok (jawaban yang benar)</li>
  <li><strong>4．おはし</strong> : sumpit</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (スプーン - supūn)</strong>.
    <ul>
      <li>Kosakata ini diserap dari bahasa Inggris <em>"spoon"</em> dan ditulis menggunakan katakana.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan alat makan barat dalam katakana:<br />• フォーク (fōku) = garpu.<br />• ナイフ (naifu) = pisau.<br />• スプーン (supūn) = sendok.</blockquote>`,

  "ltw-26011": `<p><strong>【Kosakata Penting】</strong></p>
<ul>
  <li><strong>1．はし</strong> : sumpit (jawaban yang benar)</li>
  <li><strong>2．スプーン</strong> : sendok</li>
  <li><strong>3．フォーク</strong> : garpu</li>
  <li><strong>4．ナイフ</strong> : pisau</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (はし - hashi)</strong>.
    <ul>
      <li>Kosakata asli Jepang untuk sumpit ditulis dengan hiragana **はし** atau kanji **箸**.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hati-hati homonim kata **はし (hashi)**:<br />• 箸 (sumpit) -> intonasi turun di suku kata kedua.<br />• 橋 (jembatan) -> intonasi naik di suku kata kedua.</blockquote>`,

  "ltw-26010": `<p><strong>【Kosakata Penting】</strong></p>
<ul>
  <li><strong>1．フォーク</strong> : garpu</li>
  <li><strong>2．スプーン</strong> : sendok</li>
  <li><strong>3．ナイフ</strong> : pisau</li>
  <li><strong>4．コップ</strong> : gelas / cangkir (jawaban yang benar)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (コップ - koppu)</strong>.
    <ul>
      <li>Kata **コップ** diserap dari bahasa Belanda <em>"kop"</em> yang berarti cangkir atau gelas kaca/plastik tanpa pegangan.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan wadah minum dalam bahasa Jepang:<br />• <strong>コップ (koppu)</strong> = gelas biasa.<br />• <strong>カップ (kappu)</strong> = cangkir teh/kopi yang bertelinga (pegangan).</blockquote>`,

  "ltw-26012": `<p><strong>【Kosakata Penting】</strong></p>
<ul>
  <li><strong>1．フォーク</strong> : garpu (jawaban yang benar)</li>
  <li><strong>2．スプーン</strong> : sendok</li>
  <li><strong>3．ナイフ</strong> : pisau</li>
  <li><strong>4．はし</strong> : sumpit</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (フォーク - fōku)</strong>.
    <ul>
      <li>Kosakata katakana diserap dari bahasa Inggris <em>"fork"</em>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Katakana vokal panjang:<br />• Huruf **ー** menunjukkan pemanjangan vokal. **フォーク** dibaca dengan vokal 'o' panjang.</blockquote>`,

  "ltw-26013": `<p><strong>【Kosakata Penting】</strong></p>
<ul>
  <li><strong>1．フライパン</strong> : wajan / penggorengan</li>
  <li><strong>2．なべ</strong> : panci (jawaban yang benar)</li>
  <li><strong>3．炊飯器 (すいはんき)</strong> : rice cooker / penanak nasi</li>
  <li><strong>4．冷蔵庫 (れいぞうこ)</strong> : kulkas / lemari es</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (なべ - nabe)</strong>.
    <ul>
      <li>**なべ (鍋)** merujuk pada panci masak tradisional atau modern Jepang yang biasa dipakai untuk memasak sup atau hidangan rebusan (hotpot/nabemono).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kosakata peralatan dapur penting N5:<br />• 鍋 (なべ) = panci.<br />• 冷蔵庫 (れいぞうこ) = kulkas.<br />• 炊飯器 (すいはんき) = penanak nasi.</blockquote>`,


  // === PEMAHAMAN MEMBACA ===
  "ltw-26064": `<p><strong>【Arti Teks】</strong><br />Karena hari ini cuacanya bagus, saya tidak lewat jalan seperti biasanya, melainkan pergi ke sekolah sambil jalan-jalan di taman. Dari rumah saya sampai sekolah biasanya jalan kaki memakan waktu 15 menit, tetapi hari ini memakan waktu 30 menit. Tetapi rasanya sangat menyenangkan.<br /><strong>Pertanyaan:</strong> Apa yang dilakukan "saya" hari ini?</p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．こうえんを とおって 学校へ 行きました。</strong> : Pergi ke sekolah dengan melewati taman. (pilihan yang tepat)</li>
  <li><strong>2．学校へ 行かないで こうえんを さんぽしました。</strong> : Tidak pergi ke sekolah dan jalan-jalan di taman saja.</li>
  <li><strong>3．いつもの 道を ゆっくり あるいて 学校へ 行きました。</strong> : Jalan santai lewat jalan biasa menuju sekolah.</li>
  <li><strong>4．学校から いつもの 道で こうえんへ 行きました。</strong> : Dari sekolah pergi ke taman lewat jalan biasa.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (こうえんを とおって 学校へ 行きました。)</strong>.
    <ul>
      <li>Di teks tertulis: <em>"いつもの道をとおらないで、こうえんをさんぽしながら学校へ行きました" (tidak lewat jalan biasa, pergi ke sekolah sambil jalan-jalan di taman)</em>.</li>
      <li>Ini berarti subjek tetap pergi ke sekolah dengan rute memotong melewati taman (**こうえんをとおって**).</li>
    </ul>
  </li>
  <li>Pilihan 2 salah karena subjek tetap pergi ke sekolah (tidak membolos). Pilihan 3 salah karena subjek sengaja menghindari jalan biasa (**いつもの道を通らないで**).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola **[Kata Kerja bentuk-Te] + 行く** bisa menunjukkan metode atau rute perpindahan:<br />• 公園を通って学校へ行く = pergi ke sekolah lewat/melalui taman.</blockquote>`,

  "ltw-26068": `<p><strong>【Arti Teks】</strong><br />Saya selalu langsung mandi setelah pulang sekolah. Setelah itu makan nasi. Saya makan nasi sambil mengobrol banyak hal dengan keluarga. Setelah makan, mencuci piring, lalu belajar di kamar sendiri. Saya selalu belajar sambil mendengarkan musik yang disukai. Saat mengantuk, saya minum kopi pahit. Di malam hari biasanya tidur jam 11, tetapi saat ujian saya belajar sampai jam 2 baru tidur.<br /><strong>Pertanyaan:</strong> Pernyataan manakah yang benar sesuai teks?</p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いつも ごはんを 食べた あとで、おふろに 入ります。</strong> : Selalu mandi setelah makan nasi.</li>
  <li><strong>2．まいばん 12まで べんきょうして います。</strong> : Setiap malam belajar sampai jam 12.</li>
  <li><strong>3．べんきょうするとき、すきな おんがくを きいて います。</strong> : Saat belajar, mendengarkan musik yang disukai. (pilihan yang tepat)</li>
  <li><strong>4．ごはんを 食べて、 すぐに じぶんの へやへ 行って、べんきょうします。</strong> : Setelah makan nasi, langsung pergi ke kamar sendiri untuk belajar.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (べんきょうするとき、すきな おんがくを きいて います。)</strong>.
    <ul>
      <li>Di teks tertulis: <em>"いつも すきな おんがくを きながら べんきょうして います" (selalu belajar sambil mendengarkan musik yang disukai)</em>.</li>
      <li>Hal ini selaras dengan kalimat pilihan 3: **勉強するとき、好きな音楽を聴いています**.</li>
    </ul>
  </li>
  <li>Pilihan 1 salah karena mandi dilakukan sebelum makan (**すぐに おふろに入ります。それから ごはんを食べます**). Pilihan 4 salah karena setelah makan, subjek mencuci piring dulu baru masuk kamar (**おさらをあらって、じぶんのへやで...**).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dalam soal membaca JLPT, perhatikan urutan kronologis kejadian (A -> B) dan aktivitas simultan yang menggunakan pola **〜ながら** untuk mencocokkan kebenaran opsi jawaban.</blockquote>`,

  "ltw-26049": `<p><strong>【Arti Teks】</strong><br />Ibu saya bekerja di sekolah yang mengajarkan bahasa Jepang kepada orang asing.<br /><strong>Pertanyaan:</strong> Siapa yang mengajar bahasa Jepang?</p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わたし</strong> : saya</li>
  <li><strong>2．母</strong> : ibu (pilihan yang tepat)</li>
  <li><strong>3．外国人</strong> : orang asing</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (母 - haha / ibu)</strong>.
    <ul>
      <li>Subjek utama kalimat adalah **わたしの母は (ibu saya)**.</li>
      <li>Predikat keterangannya menjelaskan tempat kerjanya: *di sekolah yang mengajarkan bahasa Jepang kepada orang asing*. Maka yang bertugas mengajar adalah sang **Ibu**.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Analisis struktur kalimat bertingkat:<br />• <strong>[Subjek] は + [Anak kalimat relatif + Tempat] で働いています</strong>.<br />• Pekerjaan di sekolah pengajaran bahasa Jepang menunjukkan profesi guru bagi subjek tersebut.</blockquote>`,

  "ltw-26050": `<p><strong>【Arti Teks】</strong><br />Tolong lepas selop (slipper) ketika masuk ke ruangan ini.<br /><strong>Pertanyaan:</strong> Kapan selop dilepas?</p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．部屋に 入る 前</strong> : Sebelum masuk ruangan. (pilihan yang tepat)</li>
  <li><strong>2．部屋に 入った 後</strong> : Setelah masuk ruangan.</li>
  <li><strong>3．ぬがなくてもいい</strong> : Tidak perlu dilepas.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (部屋に入る前)</strong>.
    <ul>
      <li>Kalimat menyatakan: <em>"入るときに (pada saat masuk)"</em> untuk melakukan pelepasan sandal.</li>
      <li>Secara logis dan budaya di Jepang, pelepasan alas kaki luar/selop dilakukan di area genkan **sebelum** menginjakkan kaki di lantai bagian dalam ruangan (**入る前**).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Budaya Jepang mengharuskan melepas alas kaki luar di batas lantai genkan sebelum benar-benar melangkah masuk ke dalam ruangan bersih.</blockquote>`,

  "ltw-26051": `<p><strong>【Arti Teks】</strong><br />Saya menonton televisi sambil makan nasi.<br /><strong>Pertanyaan:</strong> Kapan menonton televisi?</p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．食事の前</strong> : Sebelum makan.</li>
  <li><strong>2．食事のあと</strong> : Setelah makan.</li>
  <li><strong>3．食事中</strong> : Saat makan. (pilihan yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (食事中 - shokujichū / saat makan)</strong>.
    <ul>
      <li>Teks menggunakan pola simultan **〜ながら (nagara - sambil)**: <em>"ごはんを食べながら (sambil makan nasi)"</em>.</li>
      <li>Aktivitas makan disebut **食事 (shokuji)**. Akhiran **〜中 (chū /じゅう)** yang menempel pada kata benda berarti "sedang dalam proses..." atau "selama...".</li>
      <li>Maka menonton TV dilakukan saat makan (**食事中**).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Arti akhiran **〜中 (chū)** setelah kata benda:<br />• <strong>食事中 (shokujichū)</strong> = sedang makan.<br />• <strong>授業中 (jugyōchū)</strong> = sedang pelajaran.<br />• <strong>電話中 (denwachū)</strong> = sedang telepon.</blockquote>`,

  "ltw-26052": `<p><strong>【Arti Teks】</strong><br />A: <em>"Tolong hubungi saya jika tidak bisa datang."</em><br />B: <em>"Baik, saya akan melakukan hal tersebut."</em><br /><strong>Pertanyaan:</strong> Kata apa yang tepat mengisi bagian kosong?</p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．こう</strong> : begini</li>
  <li><strong>2．そう</strong> : begitu / hal tersebut (kata yang tepat)</li>
  <li><strong>3．ああ</strong> : begitu (jauh)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (そう)</strong>.
    <ul>
      <li>Jawaban B bermaksud mengiyakan permintaan A untuk memberi kabar.</li>
      <li>Ungkapan <strong>「そうします」 (sō shimasu)</strong> berarti "saya akan melakukan hal tersebut/begitu" (merujuk pada instruksi yang baru saja dikatakan lawan bicara).</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan kata tunjuk tindakan ko-so-a berikut:<br />• <strong>そうします (sō shimasu)</strong> = Saya akan melakukan seperti yang Anda katakan.<br />• <strong>こうします (kō shimasu)</strong> = Saya akan melakukannya seperti ini (mencontohkan aksi).</blockquote>`,

  "ltw-26053": `<p><strong>【Arti Teks】</strong><br />Bel interkom berbunyi, tetapi tepat pada saat itu, karena sedang menelepon, saya tidak bisa membukanya.<br /><strong>Pertanyaan:</strong> Kata apa yang tepat mengisi bagian kosong?</p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．この</strong> : ini</li>
  <li><strong>2．その</strong> : itu / tersebut (kata yang tepat)</li>
  <li><strong>3．あの</strong> : itu (jauh)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (その)</strong>.
    <ul>
      <li>Kalimat menceritakan kejadian masa lampau yang sudah selesai.</li>
      <li>Untuk merujuk waktu spesifik dari kejadian yang baru saja diceritakan di klausa sebelumnya (bel berbunyi), digunakan kata tunjuk <strong>その (sono - itu/tersebut)</strong> -> **そのとき (pada saat itu)**.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Penggunaan kelompok kata tunjuk dalam narasi masa lalu:<br />• <strong>その時 (そのとき - sono toki)</strong> = Pada saat itu (digunakan untuk merujuk titik waktu dalam cerita masa lalu).</blockquote>`,

  "ltw-26059": `<p><strong>【Arti Teks】</strong><br />Yamanaka menulis email kepada Tanaka:<br /><em>"Sdr. Tanaka, minggu ini ada banyak pekerjaan. Hari Sabtu dan Minggu juga sibuk. Minggu depan hari Senin juga sibuk. Tolong datang hari Selasa minggu depan. - Yamanaka"</em><br /><strong>Pertanyaan:</strong> Kapan Yamanaka-sensei memiliki waktu luang?</p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．土曜日</strong> : Sabtu (sibuk)</li>
  <li><strong>2．日曜日</strong> : Minggu (sibuk)</li>
  <li><strong>3．月曜日</strong> : Senin minggu depan (sibuk)</li>
  <li><strong>4．火曜日</strong> : Selasa minggu depan (hari luang / jawaban yang benar)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (火曜日 - kayōbi / Selasa)</strong>.
    <ul>
      <li>Yamanaka menerangkan bahwa dia sibuk pada hari Sabtu, Minggu, dan Senin depan.</li>
      <li>Dia meminta Tanaka datang pada hari Selasa minggu depan (**来週の火曜日に来てください**). Ini secara implisit menyatakan bahwa dia memiliki waktu luang untuk bertemu pada hari Selasa tersebut.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Hafalkan nama-nama hari dalam bahasa Jepang:<br />• 月曜日 (Senin), 火曜日 (Selasa), 水曜日 (Rabu), 木曜日 (Kamis), 金曜日 (Jumat), 土曜日 (Sabtu), 日曜日 (Minggu).</blockquote>`,

  "ltw-26060": `<p><strong>【Arti Teks】</strong><br />Rumah Lee berada di tempat yang praktis di dekat stasiun. Di sebelahnya ada toko roti. Di depannya ada toko ikan, dan di sebelah toko ikan ada apotek. Ada juga rumah sakit dan supermarket.<br /><strong>Pertanyaan:</strong> Di antara toko berikut, manakah toko yang paling dekat dari rumah Lee?</p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．やっきょく</strong> : apotek (di samping toko ikan)</li>
  <li><strong>2．パン屋</strong> : toko roti (di sebelah rumah Lee) (jawaban yang benar)</li>
  <li><strong>3．さかな屋</strong> : toko ikan (di depan rumah Lee)</li>
  <li><strong>4．スーパー</strong> : supermarket</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (パン屋 - pan-ya / toko roti)</strong>.
    <ul>
      <li>Teks menyebutkan secara spesifik: <em>"となり にパン屋が あります" (Di sebelahnya [rumah Lee] ada toko roti)</em>.</li>
      <li>Posisi **となり (tonari - sebelah/samping)** menunjukkan jarak terdekat yang menempel langsung pada bangunan rumah, dibandingkan dengan posisi **前 (mae - depan)** yang terpisah oleh jalan.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Gunakan logika spasial posisi bangunan dalam bahasa Jepang:<br />• <strong>隣 (となり - tonari)</strong> = tetangga sebelah/samping yang menempel langsung (paling dekat).<br />• <strong>前 (まえ - mae)</strong> = depan.</blockquote>`,

  "ltw-26061": `<p><strong>【Arti Teks】</strong><br />Hari Minggu depan saya akan pergi ke gunung jeruk (Mikan-yama). Pergi menggunakan kereta dari stasiun Tokyo sampai stasiun Nakayama, lalu jalan kaki dari stasiun Nakayama sampai gunung jeruk. Saya ingin sampai di stasiun Nakayama sekitar jam 10 pagi. Lebih baik kereta yang murah harganya.<br /><strong>Tabel Informasi Kereta (Tokyo -> Nakayama):</strong><br />• Momo 1: 9:00 - 9:50 (Harga: 3.000 yen)<br />• Tsubame 1: 8:45 - 10:05 (Harga: 2.000 yen)<br />• Momo 2: 9:30 - 10:20 (Harga: 3.000 yen)<br />• Tsubame 2: 9:15 - 10:35 (Harga: 2.000 yen)<br /><strong>Pertanyaan:</strong> Kereta manakah yang sebaiknya dinaiki?</p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．もも１</strong> : Momo 1 (Waktu pas, tetapi mahal)</li>
  <li><strong>2．つばめ１</strong> : Tsubame 1 (Waktu pas dan murah) (jawaban yang benar)</li>
  <li><strong>3．もも２</strong> : Momo 2 (Terlambat dan mahal)</li>
  <li><strong>4．つばめ２</strong> : Tsubame 2 (Terlalu lambat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (つばめ１)</strong>.
    <ul>
      <li>Syarat 1: Sampai stasiun Nakayama sekitar jam 10 pagi (**午前10時ごろ**). Kereta yang memenuhi syarat ini adalah **Momo 1** (sampai 9:50) dan **Tsubame 1** (sampai 10:05). Kereta Momo 2 (10:20) dan Tsubame 2 (10:35) terlalu siang.</li>
      <li>Syarat 2: Tarif murah (**安いのがいい**). Berdasarkan catatan harga, jenis kereta **Tsubame (2.000 yen)** lebih murah daripada kereta **Momo (3.000 yen)**.</li>
      <li>Maka kereta yang memenuhi kedua kriteria adalah **Tsubame 1**.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Soal pencarian informasi membaca (dokkai) membutuhkan eliminasi opsi berdasarkan semua kondisi batas yang disebutkan di teks utama. Pastikan mencatat tarif dan waktu kedatangan.</blockquote>`,

  "ltw-26062": `<p><strong>【Arti Teks】</strong><br />Bulan lalu, saya dan adik perempuan pergi berlibur. Saya pergi ke Shikoku dan melihat museum seni. Adik perempuan pergi ke Hokkaido dan melihat bunga-bunga yang indah. Saya memberikan kartu pos bergambar sebagai oleh-oleh, dan menerima kue yang enak dari adik perempuan.<br /><strong>Pertanyaan:</strong> Apa yang diberikan "saya" kepada adik perempuan?</p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．旅行</strong> : liburan</li>
  <li><strong>2．花</strong> : bunga</li>
  <li><strong>3．おかし</strong> : kue / camilan</li>
  <li><strong>4．絵はがき</strong> : kartu pos bergambar (jawaban yang benar)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (絵はがき - e-hagaki)</strong>.
    <ul>
      <li>Di teks tertulis: <em>"わたしは おみやげに 絵はがきを あげ、妹から おいしい おかしを もらいました" (Saya memberikan kartu pos bergambar sebagai oleh-oleh, dan menerima kue yang enak dari adik perempuan)</em>.</li>
      <li>Tindakan memberi (**あげる**) berobjek **絵はがき (kartu pos bergambar)**.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pahami arah memberi/menerima barang:<br />• <strong>[Subjek] が/は + あげる</strong> = Subjek memberi kepada orang lain.<br />• <strong>[Subjek] が/は + もらう</strong> = Subjek menerima dari orang lain.</blockquote>`,

  "ltw-26063": `<p><strong>【Arti Teks】</strong><br />Memo dari roommate, Min:<br /><em>"Al, saya pergi ke sekolah duluan ya. Mari bertemu di kelas. Tolong matikan lampu baru pergi keluar. Jangan lupa bawa buku yang dipinjam dari guru ya! - Min"</em><br /><strong>Pertanyaan:</strong> Apa yang dilakukan Al sebelum pergi keluar rumah?</p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．学校へ 行きます。</strong> : Pergi ke sekolah.</li>
  <li><strong>2．ミンさんと 会います。</strong> : Bertemu dengan Min.</li>
  <li><strong>3．電気を けします。</strong> : Matikan lampu. (pilihan yang tepat)</li>
  <li><strong>4．先生に かりた 本を 読みます。</strong> : Membaca buku yang dipinjam dari guru.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (電気を けします。)</strong>.
    <ul>
      <li>Di memo tertulis instruksi Min kepada Al: <em>"電気を けして 出かけて ください" (Tolong matikan lampu baru pergi keluar)</em>.</li>
      <li>Maka tindakan yang wajib dilakukan Al sebelum keluar (**出かける前に**) adalah mematikan lampu (**電気を消す**).</li>
    </ul>
  </li>
  <li>Min menyuruh Al untuk tidak melupakan buku pinjaman guru (**わすれないでください**), bukan menyuruh membacanya sebelum pergi.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola **[Kata Kerja bentuk-Te] + 出かける** berarti melakukan tindakan Te terlebih dahulu sebagai syarat sebelum pergi melangkah keluar.</blockquote>`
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
