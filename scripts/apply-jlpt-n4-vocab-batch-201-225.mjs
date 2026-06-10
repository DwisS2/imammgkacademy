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
  "ltw-26154": `<p><strong>【Penggunaan Kata】</strong><br />うんどう (運動)<br /><em>(Olahraga / gerak badan)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>Jawaban: まいにち ３０ぷん うんどう して います。</strong> : Saya berolahraga 30 menit setiap hari. ✓</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li><strong>うんどうする (運動する)</strong> = berolahraga / bergerak. Penggunaan paling alami adalah untuk aktivitas fisik rutin seperti joging, gym, dll. "うんどうする" biasanya digunakan untuk kegiatan fisik yang disengaja untuk kesehatan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>運動する (うんどうする)</strong> = berolahraga<br />• <strong>運動不足 (うんどうぶそく)</strong> = kurang olahraga<br />• <strong>〜分 (ぷん/ふん)</strong> = ~ menit</blockquote>`,

  "ltw-26160": `<p><strong>【Penggunaan Kata】</strong><br />けっして (決して)<br /><em>(Tidak akan pernah / dalam kondisi apapun tidak)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>Jawaban: みなさんの ことを けっして わすれません。</strong> : Saya tidak akan pernah melupakan kalian semua. ✓</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li><strong>けっして〜ない (決して〜ない)</strong> = tidak akan pernah ~ / tidak dalam kondisi apapun. Selalu digunakan dengan bentuk negatif. Ini adalah pernyataan yang sangat kuat dan tegas.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>決して〜ない (けっして〜ない)</strong> = tidak akan pernah ~<br />• Selalu berpasangan dengan bentuk negatif<br />• Lebih kuat dari ぜんぜん atau まったく</blockquote>`,

  "ltw-26173": `<p><strong>【Penggunaan Kata】</strong><br />けんぶつ (見物)<br /><em>(Melihat-lihat / wisata / menonton)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．友だちと ひろしまの まちを けんぶつ しました。</strong> : Saya melihat-lihat kota Hiroshima bersama teman. ✓</li>
  <li><strong>2．あねと 大きい 花を けんぶつ しました。</strong> : Salah — bunga tidak cocok dengan けんぶつ.</li>
  <li><strong>3．インターネットで 日本の ニュースを けんぶつ しました。</strong> : Salah — berita tidak "dilihat-lihat" dengan けんぶつ.</li>
  <li><strong>4．パソコンの こうじょうを けんぶつ しました。</strong> : Mungkin bisa, tapi pilihan 1 lebih tepat.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>けんぶつ (見物)</strong> = melihat-lihat tempat wisata / menyaksikan. "まちをけんぶつする" = melihat-lihat kota adalah penggunaan yang paling alami.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>見物する (けんぶつする)</strong> = melihat-lihat / berwisata<br />• Digunakan untuk melihat-lihat kota, festival, pertunjukan<br />• Bedakan: <strong>見る (みる)</strong> = melihat (umum) vs <strong>見物する</strong> = berwisata/melihat-lihat</blockquote>`,

  "ltw-26179": `<p><strong>【Penggunaan Kata】</strong><br />あつまる (集まる)<br /><em>(Berkumpul — intransitif)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．古い きってを あつまって います。</strong> : Salah — perangko "dikumpulkan" dengan あつめる (transitif).</li>
  <li><strong>2．としょかんの 本は もう あつまりました。</strong> : Salah — buku tidak "berkumpul".</li>
  <li><strong>3．じしょを あつまりました から、かしましょう。</strong> : Salah — kamus tidak "berkumpul".</li>
  <li><strong>4．みんなが こうえんに あつまりました。</strong> : Semua orang berkumpul di taman. ✓</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>あつまる (集まる)</strong> = berkumpul (intransitif — subjek yang berkumpul sendiri). "みんなが こうえんに あつまる" = semua orang berkumpul di taman.</li>
  <li>Pilihan 1 salah karena harus menggunakan <strong>あつめる (集める)</strong> = mengumpulkan (transitif) untuk koleksi perangko.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>集まる (あつまる)</strong> = berkumpul (intransitif — benda/orang berkumpul sendiri)<br />• <strong>集める (あつめる)</strong> = mengumpulkan (transitif — seseorang mengumpulkan)<br />• Ingat pasangan transitif-intransitif ini!</blockquote>`,

  "ltw-26180": `<p><strong>【Penggunaan Kata】</strong><br />しずか (静か)<br /><em>(Tenang / sepi — な形容詞)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．子どもが ねて いるので しずかに して ください。</strong> : Anak sedang tidur, tolong tenang. ✓</li>
  <li><strong>2．時間が ないので、しずかに しましょう。</strong> : Salah — tidak ada hubungan logis antara waktu dan ketenangan.</li>
  <li><strong>3．しずかな ふくを きて 来て ください。</strong> : Salah — pakaian tidak dideskripsikan sebagai "tenang".</li>
  <li><strong>4．そこは 人が おおくて とても しずかでした。</strong> : Salah — banyak orang = ramai, bukan tenang.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. "しずかにする" = menjadi tenang / diam. Karena anak sedang tidur → tolong tenang. Ini adalah penggunaan yang paling alami dan tepat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>静かにする (しずかにする)</strong> = menjadi tenang / diam<br />• <strong>静かな場所 (しずかなばしょ)</strong> = tempat yang tenang<br />• Antonim: <strong>賑やか (にぎやか)</strong> = ramai</blockquote>`,

  "ltw-26181": `<p><strong>【Penggunaan Kata】</strong><br />ちゅうし (中止)<br /><em>(Pembatalan / penghentian acara)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．みちが ちゅうし して 学校に おくれました。</strong> : Salah — jalan tidak "dibatalkan".</li>
  <li><strong>2．からだの ために タバコを ちゅうし しました。</strong> : Salah — biasanya menggunakan やめる untuk berhenti merokok.</li>
  <li><strong>3．雨で しあいは ちゅうし に なりました。</strong> : Pertandingan dibatalkan karena hujan. ✓</li>
  <li><strong>4．かぜが ちゅうし しました。</strong> : Salah — angin tidak "dibatalkan".</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>ちゅうし (中止)</strong> = pembatalan / penghentian. "しあいが ちゅうしになる" = pertandingan dibatalkan. Kata ini digunakan untuk acara/kegiatan yang dibatalkan karena cuaca buruk atau kondisi lain.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>中止 (ちゅうし)</strong> = pembatalan / penghentian kegiatan<br />• <strong>中止になる</strong> = menjadi dibatalkan<br />• <strong>中止する</strong> = membatalkan (kegiatan)</blockquote>`,

  "ltw-26182": `<p><strong>【Penggunaan Kata】</strong><br />こうじ (工事)<br /><em>(Konstruksi / pembangunan / pekerjaan teknik)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．はいしゃで こうじ を して もらいました。</strong> : Salah — dokter gigi melakukan perawatan, bukan "konstruksi".</li>
  <li><strong>2．この みちは こうじ を して いるので、とおれません。</strong> : Jalan ini sedang dalam konstruksi, tidak bisa dilewati. ✓</li>
  <li><strong>3．このズボンは こうじ を して ずっと はいています。</strong> : Salah — celana tidak di-"konstruksi".</li>
  <li><strong>4．パソコンが こわれて こうじ を しました。</strong> : Salah — komputer rusak = diperbaiki (修理 = しゅうり), bukan こうじ.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>こうじ (工事)</strong> = konstruksi / pembangunan (jalan, gedung, dll). "みちが こうじをしている" = jalan sedang dalam proses pembangunan/perbaikan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>工事 (こうじ)</strong> = konstruksi / pekerjaan bangunan/jalan<br />• <strong>工事中 (こうじちゅう)</strong> = sedang dalam konstruksi<br />• <strong>修理 (しゅうり)</strong> = perbaikan (untuk barang/peralatan)</blockquote>`,

  "ltw-26183": `<p><strong>【Penggunaan Kata】</strong><br />かざる (飾る)<br /><em>(Mendekorasi / memajang)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．やまだ先生は ポスターを きょうしつに かざりました。</strong> : Mungkin bisa, tapi nuansa berbeda.</li>
  <li><strong>2．せんたくものを うちの 中に かざります。</strong> : Salah — jemuran tidak "didekorasi".</li>
  <li><strong>3．テーブルに 花を かざりましょう。</strong> : Mari menghias meja dengan bunga. ✓</li>
  <li><strong>4．エアコンを かべに かざって ください。</strong> : Salah — AC dipasang, bukan "didekorasi".</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>かざる (飾る)</strong> = mendekorasi / menghias. "テーブルに 花を かざる" = menghias meja dengan bunga. Konteks tamu datang → menghias dengan bunga adalah sangat alami.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>飾る (かざる)</strong> = mendekorasi / menghias / memajang<br />• <strong>飾り (かざり)</strong> = dekorasi / hiasan<br />• <strong>〜に 〜を かざる</strong> = menghias ~ dengan ~</blockquote>`,

  "ltw-1122": `<p><strong>【Penggunaan Kata】</strong><br />よてい (予定)<br /><em>(Rencana / jadwal / diperkirakan)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ひこうきは １７じに とうちゃくする よてい です。</strong> : Pesawat dijadwalkan tiba pukul 17.00. ✓</li>
  <li><strong>2．あしたは ゆきが ふる よてい です。</strong> : Salah — cuaca tidak menggunakan よてい (cuaca tidak "direncanakan").</li>
  <li><strong>3．とうきょうだいがくに ごうかくする よてい です。</strong> : Salah — lulus ujian tidak menggunakan よてい.</li>
  <li><strong>4．だれが ゆうしょうするか よてい しましょう。</strong> : Salah — よてい tidak digunakan untuk prediksi siapa pemenang.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>よてい (予定)</strong> = rencana / jadwal / diperkirakan. Digunakan untuk jadwal yang sudah ditetapkan. "〜する よてい です" = dijadwalkan / direncanakan untuk ~.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>予定 (よてい)</strong> = jadwal / rencana<br />• <strong>〜する よていです</strong> = dijadwalkan / direncanakan ~<br />• <strong>予定が ある</strong> = ada jadwal/rencana</blockquote>`,

  "ltw-1121": `<p><strong>【Penggunaan Kata】</strong><br />じんこう (人口)<br /><em>(Jumlah penduduk / populasi)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あなたの まちの じんこう は どのくらいですか。</strong> : Berapa jumlah penduduk kotamu? ✓</li>
  <li><strong>2．この がっこうの じんこう は やく１００人です。</strong> : Salah — jumlah siswa sekolah disebut 生徒数, bukan じんこう.</li>
  <li><strong>3．けっこんしない じんこう が ふえて います。</strong> : Salah — orang yang tidak menikah disebut 独身者数, bukan じんこう.</li>
  <li><strong>4．インフルエンザに なった じんこう は おおいです。</strong> : Salah — penderita flu bukan じんこう.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>じんこう (人口)</strong> = populasi / jumlah penduduk. Digunakan untuk menggambarkan total jumlah penduduk suatu wilayah (kota, negara, dll).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>人口 (じんこう)</strong> = populasi / jumlah penduduk<br />• <strong>人口が 増える (じんこうがふえる)</strong> = jumlah penduduk bertambah<br />• <strong>人口が 減る (じんこうがへる)</strong> = jumlah penduduk berkurang</blockquote>`,

  "ltw-1123": `<p><strong>【Penggunaan Kata】</strong><br />ずっと<br /><em>(Terus-menerus / sepanjang waktu)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．一年間 日本で せいかつして ずっと アルバイトを はじめました。</strong> : Salah — ずっと tidak cocok dengan "mulai".</li>
  <li><strong>2．一年間 かいて いた えが ずっと できました。</strong> : Salah — ずっと tidak cocok dengan "selesai".</li>
  <li><strong>3．ずっと まどを あけたら むしが はいって きた。</strong> : Salah — ini seharusnya "ずっとまどをあけていたら".</li>
  <li><strong>4．休みの 日は あさから よるまで ずっと べんきょうします。</strong> : Di hari libur saya belajar terus dari pagi sampai malam. ✓</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>ずっと</strong> = terus-menerus / sepanjang waktu. "あさから よるまで ずっと べんきょうする" = belajar terus-menerus dari pagi sampai malam. Ini adalah penggunaan yang paling tepat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>ずっと</strong> = terus-menerus / sepanjang waktu<br />• Sering berpasangan dengan durasi: あさからよるまでずっと<br />• <strong>ずっと〜ている</strong> = terus-menerus ~ (aksi yang berlanjut)</blockquote>`,

  "ltw-1124": `<p><strong>【Penggunaan Kata】</strong><br />だいじょうぶ (大丈夫)<br /><em>(Tidak apa-apa / aman / baik-baik saja)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かれは だいじょうぶ で、かぜを ひきません。</strong> : Salah — tidak alami.</li>
  <li><strong>2．「コーヒーを おねがいします。」「はい、だいじょうぶ です。」</strong> : Salah — respons yang tidak alami untuk pesanan kopi.</li>
  <li><strong>3．だいじょうぶ な じこが おきました。</strong> : Salah — kecelakaan tidak "tidak apa-apa".</li>
  <li><strong>4．かおいろが よくないですが、だいじょうぶ ですか。</strong> : Muka kamu tidak baik, apakah kamu baik-baik saja? ✓</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>だいじょうぶ (大丈夫)</strong> = baik-baik saja / tidak apa-apa. Menanyakan kondisi seseorang yang terlihat tidak sehat dengan "だいじょうぶですか" = apakah kamu baik-baik saja? adalah penggunaan yang paling alami.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>大丈夫 (だいじょうぶ)</strong> = baik-baik saja / tidak apa-apa<br />• <strong>大丈夫ですか</strong> = apakah kamu/ini baik-baik saja?<br />• <strong>大丈夫です</strong> = saya baik-baik saja / tidak apa-apa</blockquote>`,

  "ltw-1125": `<p><strong>【Penggunaan Kata】</strong><br />かける (掛ける)<br /><em>(Menggantungkan / memakaikan / menelepon — banyak makna)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．たなかさんは 友だちと 電話を かけて います。</strong> : Salah — harusnya 友だちに 電話を かける (bukan と).</li>
  <li><strong>2．かたから かばんを かけて いる 人は やまかわさんです。</strong> : Orang yang menggantungkan tas di bahu adalah Yamakawa-san. ✓</li>
  <li><strong>3．まどに 白い カーテンが かけて います。</strong> : Salah — gorden yang digantung lebih alami dengan つける atau かかっている.</li>
  <li><strong>4．みぎてに うでどけいを かけて います。</strong> : Salah — jam tangan dipakai dengan はめる atau している, bukan かける.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>かける (掛ける)</strong> = menggantungkan / memakaikan. "かたに かばんを かける" = menggantungkan tas di bahu. Ini adalah penggunaan yang tepat dari かける untuk aksesori yang digantung.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>掛ける (かける)</strong> = menggantungkan (tas di bahu, baju di gantungan)<br />• <strong>電話をかける (でんわをかける)</strong> = menelepon<br />• かける memiliki banyak makna — perhatikan konteksnya!</blockquote>`,

  "ltw-1131": `<p><strong>【Penggunaan Kata】</strong><br />おりる (降りる)<br /><em>(Turun — dari tangga, kendaraan, dll)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．今日 じゅぎょうが おりたら、ごはんを 食べましょう。</strong> : Salah — pelajaran tidak "diturunkan".</li>
  <li><strong>2．かいだんを おりた ところに トイレが あります。</strong> : Di tempat setelah turun tangga ada toilet. ✓</li>
  <li><strong>3．はやく かいしゃを おりて ください。</strong> : Salah — perusahaan tidak "diturunkan".</li>
  <li><strong>4．ここで すこし おりて おいて ください。</strong> : Salah — tidak alami.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>おりる (降りる)</strong> = turun (dari tangga, kendaraan). "かいだんをおりる" = turun dari tangga. Ini adalah penggunaan yang paling alami dan tepat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>降りる (おりる)</strong> = turun (dari tangga, bus, kereta)<br />• <strong>乗る (のる)</strong> = naik (kendaraan)<br />• <strong>階段 (かいだん)</strong> = tangga</blockquote>`,

  "ltw-1132": `<p><strong>【Penggunaan Kata】</strong><br />かむ (噛む)<br /><em>(Mengunyah / menggigit)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ケーキを おとして、かんで しまいました。</strong> : Salah — menjatuhkan kue ≠ mengunyah.</li>
  <li><strong>2．ごはんは よく かんで 食べましょう。</strong> : Mari makan nasi dengan mengunyah baik-baik. ✓</li>
  <li><strong>3．あしを ドアに かんで しまいました。</strong> : Salah — kaki tidak "digigit" oleh pintu.</li>
  <li><strong>4．パンに チーズと トマトを かんで ください。</strong> : Salah — menambahkan bahan ke roti menggunakan はさむ atau のせる.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>かむ (噛む)</strong> = mengunyah / menggigit. "よくかんで 食べる" = makan dengan mengunyah baik-baik. Ini adalah nasihat kesehatan yang sangat umum.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>噛む (かむ)</strong> = mengunyah / menggigit<br />• <strong>よく噛む (よくかむ)</strong> = mengunyah dengan baik<br />• Nasihat kesehatan: "よくかんで 食べましょう"</blockquote>`,

  "ltw-1133": `<p><strong>【Penggunaan Kata】</strong><br />しらせる (知らせる)<br /><em>(Memberitahu / menginformasikan)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．みちが わからないので、ちずで しらせて みましょう。</strong> : Salah — menunjukkan peta menggunakan みせる, bukan しらせる.</li>
  <li><strong>2．しけんの けっかを しらせます。</strong> : Saya akan memberitahu hasil ujian. ✓</li>
  <li><strong>3．いもうとと せを しらせました。</strong> : Salah — membandingkan tinggi badan menggunakan くらべる.</li>
  <li><strong>4．あたらしい ことばを しらせる のが すきです。</strong> : Salah — mengajarkan kata baru menggunakan おしえる.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>しらせる (知らせる)</strong> = memberitahu / menginformasikan. "けっかをしらせる" = memberitahu hasil. Digunakan untuk menyampaikan informasi/berita kepada seseorang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>知らせる (しらせる)</strong> = memberitahu / menginformasikan<br />• <strong>知らせ (しらせ)</strong> = berita / kabar<br />• Sinonim: <strong>伝える (つたえる)</strong> = menyampaikan</blockquote>`,

  "ltw-1134": `<p><strong>【Penggunaan Kata】</strong><br />きびしい (厳しい)<br /><em>(Keras / ketat / tegas / disiplin)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．今日は 母が いないので、きびしい です。</strong> : Salah — ibu tidak ada = tidak "keras".</li>
  <li><strong>2．わたしの 父は とても きびしい 人です。</strong> : Ayah saya adalah orang yang sangat tegas/keras. ✓</li>
  <li><strong>3．この しゃしんを 見ると きびしく なります。</strong> : Salah — tidak alami.</li>
  <li><strong>4．タンさんは じてんしゃに きびしい です。</strong> : Salah — tidak alami.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>きびしい (厳しい)</strong> = keras / tegas / disiplin. Mendeskripsikan seseorang (ayah) yang "sangat tegas/keras" adalah penggunaan yang paling alami dan tepat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>厳しい (きびしい)</strong> = keras / tegas / ketat<br />• Biasanya digunakan untuk orang: 厳しい先生 = guru yang tegas<br />• Atau untuk kondisi: 厳しい条件 = kondisi yang ketat</blockquote>`,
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
