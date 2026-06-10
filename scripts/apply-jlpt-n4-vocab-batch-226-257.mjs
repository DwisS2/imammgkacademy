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
  // Note: Some IDs from batch 9 output need to be captured here
  "ltw-1141": `<p><strong>【Penggunaan Kata】</strong><br />さわぐ (騒ぐ)<br /><em>(Ribut / berisik / membuat keributan)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>Jawaban: そんなに さわがないで ください。</strong> : Tolong jangan terlalu ribut. ✓</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li><strong>さわぐ (騒ぐ)</strong> = ribut / berisik / membuat keributan. "さわがないでください" = tolong jangan ribut. Digunakan untuk orang atau situasi yang berisik/ramai/gaduh.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>騒ぐ (さわぐ)</strong> = ribut / berisik<br />• <strong>騒ぐな / さわがないで</strong> = jangan ribut!<br />• <strong>騒ぎ (さわぎ)</strong> = keributan / kegaduhan</blockquote>`,

  "ltw-1142": `<p><strong>【Penggunaan Kata】</strong><br />うかがう (伺う)<br /><em>(Mengunjungi / mendengar / bertanya — bentuk sopan)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．今から 先生の うちに うかがいます。</strong> : Sekarang saya akan mengunjungi rumah guru. ✓</li>
  <li><strong>2．先生、わたしの さくぶんを うかがって いただけませんか。</strong> : Salah — minta guru membaca karangan menggunakan みていただく.</li>
  <li><strong>3．父は よく こうえんを うかがいます。</strong> : Salah — taman tidak "dikunjungi" dengan うかがう.</li>
  <li><strong>4．もう すこし 大きいのを うかがっても いいですか。</strong> : Salah — minta ukuran lebih besar menggunakan みせる.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>うかがう (伺う)</strong> = mengunjungi seseorang yang lebih senior (bentuk sopan dari 行く/訪問する). "先生のうちにうかがう" = mengunjungi rumah guru — sangat sopan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>伺う (うかがう)</strong> = bentuk sopan dari 行く (pergi) atau 訪問する (mengunjungi)<br />• <strong>先生のうちにうかがう</strong> = mengunjungi rumah guru (hormat)<br />• Termasuk keigo (bahasa hormat) penting untuk N4!</blockquote>`,

  "ltw-1153": `<p><strong>【Penggunaan Kata】</strong><br />わりあい (割合)<br /><em>(Proporsi / perbandingan / bagian)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わたしは からい りょうりは わりあい です。</strong> : Salah — tidak alami.</li>
  <li><strong>2．この しゅくだいは あしたまでに わりあい しようと おもっています。</strong> : Salah — tidak alami.</li>
  <li><strong>3．こうえんは この みちの わりあい に あります。</strong> : Salah — posisi tidak menggunakan わりあい.</li>
  <li><strong>4．この もんだいは ３人に １人の わりあい で まちがえます。</strong> : Soal ini 1 dari 3 orang menjawab salah (rasionya). ✓</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>わりあい (割合)</strong> = proporsi / rasio / perbandingan. "3人に1人のわりあい" = 1 dari 3 orang (rasio 1:3). Ini adalah penggunaan matematika/statistik yang tepat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>割合 (わりあい)</strong> = proporsi / rasio / persentase<br />• <strong>〜人に〜人のわりあい</strong> = rasio ~ dari ~ orang<br />• Juga bisa sebagai副詞: わりあい〜 = cukup ~ / agak ~</blockquote>`,

  "ltw-1154": `<p><strong>【Penggunaan Kata】</strong><br />すばらしい (素晴らしい)<br /><em>(Luar biasa / menakjubkan)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ここから 見る けしきは とても すばらしい。</strong> : Pemandangan dari sini sangat menakjubkan. ✓</li>
  <li><strong>2．テストの てんが いつも すばらしくて 母に おこられました。</strong> : Salah — nilai jelek tidak "menakjubkan".</li>
  <li><strong>3．いけの 水が すばらしくて つめたかった。</strong> : Salah — air dingin tidak dideskripsikan sebagai すばらしい.</li>
  <li><strong>4．国の かぞくを おもいだして、すばらしい 気もちに なった。</strong> : Salah — nuansa tidak tepat.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>すばらしい (素晴らしい)</strong> = luar biasa / menakjubkan. Pemandangan yang "sangat menakjubkan" adalah penggunaan yang paling alami.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>素晴らしい (すばらしい)</strong> = luar biasa / menakjubkan<br />• Digunakan untuk hal-hal positif yang mengagumkan<br />• Contoh: すばらしい 演奏 (えんそう) = penampilan yang luar biasa</blockquote>`,

  "ltw-1155": `<p><strong>【Penggunaan Kata】</strong><br />はずかしい (恥ずかしい)<br /><em>(Malu / memalukan)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ここは いつ 来ても はずかしくて たのしいです。</strong> : Salah — senang ≠ malu.</li>
  <li><strong>2．山に のぼると はずかしい です。</strong> : Salah — mendaki gunung tidak menimbulkan rasa malu.</li>
  <li><strong>3．みんなの 前で ほめられると、はずかしい です。</strong> : Dipuji di depan semua orang membuat malu. ✓</li>
  <li><strong>4．はずかしい ときは、いつでも あいに 来て ください。</strong> : Salah — konteks tidak tepat.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>はずかしい (恥ずかしい)</strong> = malu. Dipuji di depan banyak orang bisa membuat malu karena menjadi pusat perhatian — ini adalah nuansa yang sangat umum di budaya Jepang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>恥ずかしい (はずかしい)</strong> = malu<br />• Bisa terjadi saat dipuji (謙遜/けんそん — sikap rendah hati Jepang)<br />• <strong>恥をかく (はじをかく)</strong> = menanggung malu</blockquote>`,

  "ltw-1161": `<p><strong>【Penggunaan Kata】</strong><br />いかが<br /><em>(Bagaimana — bentuk sopan dari どう)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．まだ なれて いないので、いかが たいへんです。</strong> : Salah — tidak alami.</li>
  <li><strong>2．これ、ぜんぶで いかが ですか。千円で たりるでしょうか。</strong> : Salah — terlalu langsung, kurang tepat.</li>
  <li><strong>3．いかが ゆうめいな せんしゅです。</strong> : Salah — tidak alami.</li>
  <li><strong>4．おひさしぶりですね。いかが おすごしですか。</strong> : Lama tidak bertemu. Bagaimana kabar Anda? ✓</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>いかが</strong> = bagaimana (bentuk sopan dari どう). "いかが おすごしですか" = bagaimana kabar Anda? (ungkapan sopan yang sangat umum saat bertemu kembali setelah lama tidak bertemu).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>いかが</strong> = bagaimana (sopan) = bentuk formal dari どう<br />• <strong>いかがですか</strong> = bagaimana? / mau (tidak)? (saat menawarkan sesuatu)<br />• <strong>いかがお過ごしですか</strong> = bagaimana kabar Anda? (salam formal)</blockquote>`,

  "ltw-1162": `<p><strong>【Penggunaan Kata】</strong><br />すると<br /><em>(Lalu / kemudian / tiba-tiba — menunjukkan akibat/kejutan)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．じしょを 買って もらいました。すると、もんだいしゅうも 買って もらいました。</strong> : Salah — すると tidak tepat di sini.</li>
  <li><strong>2．ドアの 前に たちました。すると、ドアが あきました。</strong> : Saya berdiri di depan pintu. Lalu, pintu terbuka. ✓</li>
  <li><strong>3．えきは 人が おおいです。すると、気分が たのしいです。</strong> : Salah — tidak ada hubungan sebab-akibat yang alami.</li>
  <li><strong>4．きのう、ねられませんでした。すると、ねむいです。</strong> : Salah — sebaiknya menggunakan だから atau それで.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>すると</strong> = lalu / kemudian (menunjukkan kejadian berikutnya yang sering mengejutkan atau tidak terduga). "Berdiri di depan pintu → pintu terbuka sendiri" adalah contoh sempurna dari suると.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>すると</strong> = lalu / kemudian (kejadian berikutnya, sering mengejutkan)<br />• Berbeda dari <strong>だから</strong> (oleh karena itu) yang menjelaskan akibat logis<br />• <strong>すると</strong> lebih untuk narasi kejadian berurutan</blockquote>`,

  "ltw-1163": `<p><strong>【Penggunaan Kata】</strong><br />きょうみ (興味)<br /><em>(Minat / ketertarikan)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．古い ものを あつめるのが わたしの きょうみ です。</strong> : Salah — mengumpulkan benda lama = hobi (しゅみ), bukan きょうみ.</li>
  <li><strong>2．日本の れきしに きょうみ が あって、日本へ 来ました。</strong> : Saya tertarik pada sejarah Jepang, sehingga datang ke Jepang. ✓</li>
  <li><strong>3．時間が あるので、きょうみ を はじめる つもりです。</strong> : Salah — pola tidak tepat.</li>
  <li><strong>4．きょうみ して、いただけませんか。</strong> : Salah — pola tidak tepat.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>きょうみが ある (興味がある)</strong> = tertarik / berminat. Pola "〜にきょうみがある" = tertarik pada ~ adalah penggunaan yang paling alami.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>興味がある (きょうみがある)</strong> = tertarik / berminat<br />• <strong>〜に興味がある</strong> = tertarik pada ~<br />• Bedakan: <strong>きょうみ</strong> (minat) vs <strong>しゅみ</strong> (hobi)</blockquote>`,

  "ltw-1164": `<p><strong>【Penggunaan Kata】</strong><br />きんじょ (近所)<br /><em>(Lingkungan sekitar / tetangga / daerah dekat)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．うちの きんじょ には スーパーや ぎんこうが あって べんりです。</strong> : Di sekitar rumah ada supermarket dan bank, nyaman. ✓</li>
  <li><strong>2．ひろしさんが すんで いる きんじょ は どんな 人ですか。</strong> : Salah — "orang yang tinggal di sana" adalah tetangga, kalimatnya tidak tepat.</li>
  <li><strong>3．あした いっしょに きんじょ に 行きませんか。</strong> : Salah — "pergi ke lingkungan" tidak alami.</li>
  <li><strong>4．この みちは えきまでの きんじょ なので はやく 行けます。</strong> : Salah — きんじょ bukan jarak.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>きんじょ (近所)</strong> = lingkungan sekitar / daerah dekat. "うちのきんじょ" = di sekitar rumah saya. Menyebutkan fasilitas di sekitar rumah adalah penggunaan yang sangat alami.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>近所 (きんじょ)</strong> = lingkungan sekitar / daerah dekat<br />• <strong>近所の人 (きんじょのひと)</strong> = orang yang tinggal di sekitar<br />• <strong>近所付き合い (きんじょづきあい)</strong> = hubungan bertetangga</blockquote>`,

  "ltw-1165": `<p><strong>【Penggunaan Kata】</strong><br />さかん (盛ん)<br /><em>(Aktif / maju / berkembang pesat)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．となりの いぬは よく ほえて、とても さかん です。</strong> : Salah — anjing menggonggong tidak dideskripsikan sebagai さかん.</li>
  <li><strong>2．かれは しんせつで さかん なので、人気が あります。</strong> : Salah — さかん tidak cocok untuk karakter seseorang.</li>
  <li><strong>3．わたしの 国は 車の せいさんが さかん です。</strong> : Di negara saya, produksi mobil maju pesat. ✓</li>
  <li><strong>4．パーティーは たくさんの 人が あつまって、とても さかん でした。</strong> : Salah — ini lebih tepat menggunakan にぎやか.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>さかん (盛ん)</strong> = maju / berkembang pesat (untuk industri, aktivitas, dll). "車のせいさんがさかん" = produksi mobil berkembang pesat. Ini adalah penggunaan yang paling tepat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>盛ん (さかん)</strong> = maju / berkembang pesat (industri, kegiatan)<br />• <strong>〜がさかんな地域</strong> = daerah yang ~ nya berkembang<br />• Jangan gunakan untuk orang atau suasana (gunakan にぎやか untuk suasana)</blockquote>`,

  "ltw-1171": `<p><strong>【Penggunaan Kata】</strong><br />とどける (届ける)<br /><em>(Mengirim / mengantarkan sampai tujuan)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ポストに てがみを とどけて きてください。</strong> : Salah — surat dimasukkan ke kotak pos, bukan "diantarkan".</li>
  <li><strong>2．いつでも じしょを とどけて います。</strong> : Salah — membawa kamus menggunakan もつ atau もちあるく.</li>
  <li><strong>3．おもい にもつは いえまで とどけます。</strong> : Barang berat akan diantarkan sampai ke rumah. ✓</li>
  <li><strong>4．あぶない ものを とどけて ひこうきに のっては いけません。</strong> : Salah — membawa barang berbahaya ke pesawat menggunakan もちこむ.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>とどける (届ける)</strong> = mengirim / mengantarkan (ke tujuan). "にもつをいえまでとどける" = mengantarkan barang sampai ke rumah. Ini adalah layanan pengiriman yang umum.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>届ける (とどける)</strong> = mengirim / mengantarkan<br />• <strong>届く (とどく)</strong> = sampai / tiba (intransitif)<br />• Contoh: 荷物が届いた (nimotsu ga todoita) = barang sudah tiba</blockquote>`,

  "ltw-1172": `<p><strong>【Penggunaan Kata】</strong><br />よる (寄る)<br /><em>(Mampir / singgah)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おさけを よって、車を うんてんしないで ください。</strong> : Salah — mabuk = よっぱらう, bukan よる.</li>
  <li><strong>2．びょうきが よるかも しれないので。</strong> : Salah — penyakit tidak "mampir".</li>
  <li><strong>3．コンビニに よって おべんとうを 買って おきましょう。</strong> : Mari mampir ke minimarket untuk beli bento. ✓</li>
  <li><strong>4．バスが 来る 時間が よってきました。</strong> : Salah — waktu yang mendekat menggunakan ちかづく.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>よる (寄る)</strong> = mampir / singgah sejenak dalam perjalanan. "コンビニによる" = mampir ke minimarket. Sangat umum digunakan dalam konteks sehari-hari.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>寄る (よる)</strong> = mampir / singgah<br />• <strong>〜に寄る</strong> = mampir ke ~<br />• <strong>帰りに 寄る (かえりによる)</strong> = mampir saat pulang</blockquote>`,

  "ltw-1173": `<p><strong>【Penggunaan Kata】</strong><br />つごう (都合)<br /><em>(Kondisi / jadwal / kenyamanan seseorang)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．さいきん、からだの つごう が あまり よく ありません。</strong> : Salah — kondisi fisik = ぐあい, bukan つごう.</li>
  <li><strong>2．あしたは つごう が わるいので、よていを かえて いただけませんか。</strong> : Besok saya tidak punya waktu, bisakah kita ubah rencananya? ✓</li>
  <li><strong>3．この パソコンは 古いので、ときどき つごう が わるく なります。</strong> : Salah — komputer rusak = こしょう, bukan つごう.</li>
  <li><strong>4．つごう が わるいなら、びょういんで みて もらって ください。</strong> : Salah — sakit → rumah sakit, tapi つごう bukan untuk kondisi medis.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>つごう (都合)</strong> = kondisi/jadwal seseorang (apakah bisa atau tidak). "つごうがわるい" = tidak ada waktu / jadwal tidak cocok. Digunakan untuk ketersediaan waktu/jadwal seseorang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>都合がいい (つごうがいい)</strong> = waktu/jadwal cocok / tidak masalah<br />• <strong>都合が悪い (つごうがわるい)</strong> = waktu tidak cocok / ada halangan<br />• Sering digunakan saat membuat janji/pertemuan</blockquote>`,

  "ltw-1174": `<p><strong>【Penggunaan Kata】</strong><br />ばかり<br /><em>(Hanya / terus-menerus — menunjukkan eksklusivitas atau pengulangan)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．毎日 おなじ もの ばかり 食べて いるので、ほかの ものが 食べたいです。</strong> : Setiap hari makan yang sama terus, ingin makan yang lain. ✓</li>
  <li><strong>2．この むずかしい もんだいが できるのは ジミーさん ばかり です。</strong> : Salah — seharusnya だけ (hanya Jimmy seorang).</li>
  <li><strong>3．ごはんを 食べてから、７時 ばかり です。</strong> : Salah — waktu tidak menggunakan ばかり seperti ini.</li>
  <li><strong>4．漢字 ばかり ぶんぽうが すきです。</strong> : Salah — tidak alami.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>ばかり</strong> = terus / hanya (menunjukkan hal yang dilakukan berulang atau eksklusif). "おなじものばかり" = hanya hal yang sama terus-menerus. Nuansanya adalah keluhan atau kebosanan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>ばかり</strong> = hanya / terus (nuansa eksklusif atau berulang)<br />• <strong>〜ばかり食べる</strong> = makan ~ terus / hanya makan ~<br />• Bedakan: <strong>だけ</strong> (hanya) vs <strong>ばかり</strong> (hanya/terus — lebih eksklusif)</blockquote>`,

  "ltw-1175": `<p><strong>【Penggunaan Kata】</strong><br />へんじ (返事)<br /><em>(Balasan / jawaban terhadap panggilan)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．じゅぎょうが はじまる とき、みんなで へんじ を して います。</strong> : Salah — membuka pelajaran tidak menggunakan へんじ.</li>
  <li><strong>2．テストの もんだいに へんじ して ください。</strong> : Salah — menjawab soal = こたえる, bukan へんじ.</li>
  <li><strong>3．ここは ボールペンで へんじ しなければ なりません。</strong> : Salah — tidak alami.</li>
  <li><strong>4．名前を よばれたら、大きい こえで へんじ して ください。</strong> : Jika nama dipanggil, jawablah dengan suara keras. ✓</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>へんじをする (返事をする)</strong> = menjawab / merespons panggilan. "名前をよばれたらへんじをする" = menjawab saat nama dipanggil. Ini adalah situasi yang sangat umum di sekolah (absensi) atau acara formal.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>返事をする (へんじをする)</strong> = menjawab / merespons panggilan<br />• <strong>返事がくる (へんじがくる)</strong> = balasan datang (untuk surat/email)<br />• <strong>はい！</strong> = jawaban saat nama dipanggil (absensi)</blockquote>`,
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
