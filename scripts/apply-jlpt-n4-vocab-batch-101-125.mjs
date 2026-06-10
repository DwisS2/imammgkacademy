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
  "ltw-984": `<p><strong>【Arti Kalimat】</strong><br />そとは さむいので、まどを （しめて） ください。<br /><em>(Di luar dingin, tolong tutup jendelanya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しめて</strong> : menutup (閉めて)</li>
  <li><strong>2．あけて</strong> : membuka (開けて)</li>
  <li><strong>3．こわして</strong> : merusak</li>
  <li><strong>4．とって</strong> : mengambil</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Saat di luar dingin, yang masuk akal adalah menutup jendela agar udara dingin tidak masuk. <strong>しめる (閉める)</strong> = menutup.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>閉める (しめる)</strong> = menutup (transitif)<br />• <strong>閉まる (しまる)</strong> = tertutup (intransitif)<br />• <strong>開ける (あける)</strong> = membuka (transitif)</blockquote>`,

  "ltw-991": `<p><strong>【Arti Kalimat】</strong><br />あめが ふって、みちが （ぬれて） います。<br /><em>(Hujan turun dan jalanan menjadi basah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ぬれて</strong> : basah (濡れて)</li>
  <li><strong>2．かわいて</strong> : kering</li>
  <li><strong>3．ほして</strong> : menjemur</li>
  <li><strong>4．ぬいで</strong> : melepas (pakaian)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Hujan (あめがふる) menyebabkan jalanan <strong>ぬれる (濡れる)</strong> = basah. Ini adalah hubungan sebab-akibat yang logis.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>濡れる (ぬれる)</strong> = basah / menjadi basah<br />• <strong>乾く (かわく)</strong> = kering / menjadi kering<br />• <strong>〜て、〜</strong> = ~, kemudian ~ (sebab-akibat)</blockquote>`,

  "ltw-26119": `<p><strong>【Arti Kalimat】</strong><br />電話ばんごうを しらせて ください。<br /><em>(Tolong beritahukan nomor teleponnya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．電話ばんごうを うつして ください。</strong> : Tolong salin nomor telepon.</li>
  <li><strong>2．電話ばんごうを なおして ください。</strong> : Tolong perbaiki nomor telepon.</li>
  <li><strong>3．電話ばんごうを つくって ください。</strong> : Tolong buat nomor telepon.</li>
  <li><strong>4．電話ばんごうを おしえて ください。</strong> : Tolong beritahu/ajarkan nomor telepon.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>しらせる (知らせる)</strong> = memberitahu / menginformasikan. Dalam konteks nomor telepon, ini identik dengan <strong>おしえる (教える)</strong> = memberitahu / mengajarkan (nomor telepon).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>知らせる (しらせる)</strong> = memberitahu / menginformasikan<br />• <strong>教える (おしえる)</strong> = mengajarkan / memberitahu<br />• Keduanya dapat berarti "menyampaikan informasi" kepada orang lain</blockquote>`,

  "ltw-26120": `<p><strong>【Arti Kalimat】</strong><br />きょねんの ふゆに くらべて、今年の ふゆは さむいです。<br /><em>(Dibandingkan dengan musim dingin tahun lalu, musim dingin tahun ini lebih dingin.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きょねんの ふゆより ことしの ほうが さむいです。</strong> : Tahun ini lebih dingin dari tahun lalu.</li>
  <li><strong>2．今年の ふゆより きょねんの ほうが さむいです。</strong> : Tahun lalu lebih dingin dari tahun ini.</li>
  <li><strong>3．きょねんも 今年も おなじぐらい さむいです。</strong> : Tahun lalu dan ini sama dinginnya.</li>
  <li><strong>4．今年の ふゆは きょねんと おなじ ように さむいです。</strong> : Tahun ini sama dinginnya dengan tahun lalu.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Pola <strong>AにくらべてBは〜</strong> = dibandingkan A, B lebih ~. Kalimat soal: "dibandingkan musim dingin tahun lalu, tahun ini lebih dingin" = "きょねんより ことしのほうが さむい".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>〜に くらべて</strong> = dibandingkan dengan ~<br />• <strong>AよりBのほうが〜</strong> = B lebih ~ dari A<br />• Keduanya menyatakan perbandingan (比較)</blockquote>`,

  "ltw-26121": `<p><strong>【Arti Kalimat】</strong><br />かのじょは お母さんに そっくりです。<br /><em>(Dia sangat mirip dengan ibunya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かのじょは お母さんに すこし にて います。</strong> : Dia sedikit mirip ibunya.</li>
  <li><strong>2．かのじょは お母さんに よく にて います。</strong> : Dia sangat mirip ibunya.</li>
  <li><strong>3．かのじょは お母さんに あまり にて いません。</strong> : Dia tidak terlalu mirip ibunya.</li>
  <li><strong>4．かのじょは お母さんに ぜんぜん にて いません。</strong> : Dia tidak mirip ibunya sama sekali.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>そっくり</strong> = sangat mirip (kemiripan yang sangat tinggi). Ini identik dengan <strong>よく にている</strong> = sangat mirip / mirip sekali.</li>
  <li>Pilihan 1 (sedikit mirip) melemahkan maknanya. Pilihan 3 dan 4 berlawanan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>そっくり</strong> = sangat mirip (terutama untuk kemiripan wajah/fisik)<br />• <strong>よく似ている (よくにている)</strong> = sangat mirip<br />• <strong>似る (にる)</strong> = mirip / menyerupai</blockquote>`,

  "ltw-26122": `<p><strong>【Arti Kalimat】</strong><br />今日 テストが あるので、きのう よふかしを しました。<br /><em>(Karena ada tes hari ini, kemarin saya begadang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きのうは はやく ねました。</strong> : Kemarin tidur cepat.</li>
  <li><strong>2．きのうは ぜんぜん ねませんでした。</strong> : Kemarin tidak tidur sama sekali.</li>
  <li><strong>3．きのうは ねられませんでした。</strong> : Kemarin tidak bisa tidur.</li>
  <li><strong>4．きのうは おそく ねました。</strong> : Kemarin tidur terlambat/larut.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>よふかしをする (夜更かしをする)</strong> = begadang = tidur larut malam. Ini identik dengan <strong>おそく ねました</strong> = tidur terlambat/larut.</li>
  <li>Pilihan 2 (tidak tidur sama sekali) terlalu ekstrem — よふかし = tidur larut, bukan tidak tidur sama sekali.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>夜更かしする (よふかしする)</strong> = begadang = <strong>おそく ねる</strong><br />• <strong>早起きする (はやおきする)</strong> = bangun pagi<br />• Bedakan: よふかし (tidur larut) vs ねられない (tidak bisa tidur)</blockquote>`,

  "ltw-26129": `<p><strong>【Arti Kalimat】</strong><br />わたしは 母に りょうりさせられました。<br /><em>(Saya terpaksa/disuruh memasak oleh ibu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．母に 言われて、いやでしたが、りょうりを しました。</strong> : Diperintah ibu, meski tidak mau, saya memasak.</li>
  <li><strong>2．母に 言われて、よろこんで りょうりを しました。</strong> : Diperintah ibu, dengan senang hati saya memasak.</li>
  <li><strong>3．母に 言って、りょうりを させました。</strong> : Saya menyuruh ibu memasak.</li>
  <li><strong>4．母に たのんで、りょうりを して もらいました。</strong> : Saya meminta ibu untuk memasak.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>〜させられる</strong> = kausatif pasif = "terpaksa disuruh melakukan ~". Nuansanya adalah melakukan sesuatu secara tidak sukarela karena diperintah orang lain. Pilihan 1 menyatakan: "meski tidak mau (いやでしたが), tetap melakukan karena diperintah".</li>
  <li>Pilihan 2 (dengan senang hati) bertentangan dengan nuansa "terpaksa".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>〜させられる</strong> = kausatif pasif = terpaksa disuruh melakukan ~<br />• <strong>〜させる</strong> = menyuruh/membuat ~ (kausatif biasa)<br />• Nuansa: させられる mengandung ketidaksukarelaan</blockquote>`,

  "ltw-26130": `<p><strong>【Arti Kalimat】</strong><br />しんぶんを 読んで、おどろきました。<br /><em>(Saya terkejut setelah membaca koran.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しんぶんを 読んで、なつかしかったです。</strong> : Setelah membaca koran, merasa nostalgia.</li>
  <li><strong>2．しんぶんを 読んで、びっくりしました。</strong> : Setelah membaca koran, terkejut.</li>
  <li><strong>3．しんぶんを 読んで、気になりました。</strong> : Setelah membaca koran, menjadi penasaran.</li>
  <li><strong>4．しんぶんを 読んで、うれしかったです。</strong> : Setelah membaca koran, merasa senang.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>おどろく (驚く)</strong> = terkejut/kaget. Bersinonim langsung dengan <strong>びっくりする</strong> = terkejut/kaget. Keduanya adalah ekspresi keterkejutan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>驚く (おどろく)</strong> = <strong>びっくりする</strong> = terkejut / kaget<br />• おどろく lebih formal, びっくりする lebih sehari-hari<br />• <strong>〜て、〜</strong> = setelah ~, ~ (urutan kejadian)</blockquote>`,

  "ltw-26131": `<p><strong>【Arti Kalimat】</strong><br />わたしの あねは どくしんです。<br /><em>(Kakak perempuan saya masih lajang/belum menikah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わたしの あねは けっこんして いません。</strong> : Kakak perempuan saya belum menikah.</li>
  <li><strong>2．わたしの あねは しごとを して いません。</strong> : Kakak perempuan saya tidak bekerja.</li>
  <li><strong>3．わたしの あねは うんてんが できません。</strong> : Kakak perempuan saya tidak bisa mengemudi.</li>
  <li><strong>4．わたしの あねは けっこんして います。</strong> : Kakak perempuan saya sudah menikah.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>どくしん (独身)</strong> = lajang / belum menikah. Ini identik langsung dengan <strong>けっこんしていない</strong> = belum menikah.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>独身 (どくしん)</strong> = lajang / belum menikah<br />• <strong>既婚 (きこん)</strong> = sudah menikah<br />• <strong>結婚している (けっこんしている)</strong> = (sedang/sudah) menikah</blockquote>`,

  "ltw-26132": `<p><strong>【Arti Kalimat】</strong><br />５年ぶりに 国へ 帰りました。<br /><em>(Saya pulang ke negara asal setelah 5 tahun.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．この ５年間 いちども 国へ 帰りませんでした。</strong> : Selama 5 tahun ini, tidak sekalipun pulang ke negara asal.</li>
  <li><strong>2．５年に いちど 国へ 帰ります。</strong> : Saya pulang ke negara asal sekali setiap 5 tahun.</li>
  <li><strong>3．５年 したら、国へ 帰ります。</strong> : Setelah 5 tahun, saya akan pulang.</li>
  <li><strong>4．５年前に、国から 出て きました。</strong> : 5 tahun lalu, saya pergi dari negara asal.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>〜ぶりに</strong> = setelah selang waktu ~ (baru pertama kali setelah sekian lama). "５年ぶりに帰った" berarti selama 5 tahun tidak pulang, baru sekarang pulang lagi = pilihan 1.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>〜ぶりに</strong> = setelah selang waktu ~ / baru kali ini setelah ~<br />• Contoh: 3年ぶりに会いました = Bertemu setelah 3 tahun tidak bertemu<br />• Mengimplikasikan: selama waktu tersebut tidak melakukan hal itu</blockquote>`,

  "ltw-26133": `<p><strong>【Arti Kalimat】</strong><br />父に にっきを 見られて しまいました。<br /><em>(Diari saya terlanjur dibaca oleh ayah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わたしは 父の にっきを 見て しまいました。</strong> : Saya terlanjur membaca diari ayah. — terbalik</li>
  <li><strong>2．父が わたしの にっきを 見ました。</strong> : Ayah membaca diari saya.</li>
  <li><strong>3．父が わたしに にっきを 見せて くれました。</strong> : Ayah memperlihatkan diari kepada saya.</li>
  <li><strong>4．わたしは 父に にっきを 見せました。</strong> : Saya memperlihatkan diari kepada ayah.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. Kalimat soal adalah bentuk pasif: "saya dibaca diarinya oleh ayah" = ayah membaca diari saya. Pilihan 2 menyatakan hal yang sama dengan kalimat aktif.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>〜に〜られる</strong> = pasif (dikenai tindakan oleh ~)<br />• 父に見られた = ayah melihat (dari sudut pandang "saya yang dirugikan")<br />• <strong>〜てしまった</strong> = terlanjur ~ / sudah terjadi (sering bernuansa penyesalan)</blockquote>`,

  "ltw-26139": `<p><strong>【Arti Kalimat】</strong><br />お母さんは 子どもに えいごを べんきょうさせます。<br /><em>(Ibu menyuruh anak belajar bahasa Inggris.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．子どもは お母さんと いっしょに えいごを べんきょうします。</strong> : Anak belajar Inggris bersama ibu.</li>
  <li><strong>2．お母さんは 子どもに 「えいごを べんきょうしなさい」と 言います。</strong> : Ibu menyuruh anak "belajar bahasa Inggris".</li>
  <li><strong>3．お母さんは 子どもに えいごを おしえます。</strong> : Ibu mengajarkan bahasa Inggris kepada anak.</li>
  <li><strong>4．子どもは えいごを べんきょうしたくありません。</strong> : Anak tidak ingin belajar bahasa Inggris.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>〜させる</strong> = kausatif = menyuruh/membuat seseorang melakukan sesuatu. "べんきょうさせます" = menyuruh belajar. Pilihan 2 mengungkapkan hal yang sama dengan kalimat langsung.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>〜させる</strong> = kausatif = menyuruh ~ / membuat ~ melakukan<br />• 子どもにべんきょうさせる = menyuruh anak belajar<br />• Pola: [orang] に [動詞] させる</blockquote>`,

  "ltw-26140": `<p><strong>【Arti Kalimat】</strong><br />ヨウさんは クラスで もっとも かみが 長いです。<br /><em>(Rambut You-san paling panjang di kelas.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ヨウさんは クラスで わりあいに かみが 長いです。</strong> : Rambut You-san relatif panjang di kelas.</li>
  <li><strong>2．ヨウさんは クラスで じゅうぶんに かみが 長いです。</strong> : Rambut You-san cukup panjang di kelas.</li>
  <li><strong>3．ヨウさんは クラスで いちばん かみが 長いです。</strong> : Rambut You-san paling panjang di kelas.</li>
  <li><strong>4．ヨウさんは クラスで 一人だけ かみが 長いです。</strong> : Hanya You-san yang rambutnya panjang di kelas.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>もっとも (最も)</strong> = paling ~ (superlati). Ini identik langsung dengan <strong>いちばん</strong> = paling / nomor satu.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>最も (もっとも)</strong> = <strong>一番 (いちばん)</strong> = paling ~ (superlati)<br />• もっとも lebih formal, いちばん lebih sehari-hari<br />• Digunakan dengan: 〜の中で もっとも/いちばん〜</blockquote>`,

  "ltw-26141": `<p><strong>【Arti Kalimat】</strong><br />この 時間は みちが すいて います。<br /><em>(Pada jam ini jalanan sepi/tidak macet.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．この 時間は、車が おおいです。</strong> : Pada jam ini, banyak mobil.</li>
  <li><strong>2．この 時間は、車が すくないです。</strong> : Pada jam ini, mobil sedikit.</li>
  <li><strong>3．この 時間は、人が おおいです。</strong> : Pada jam ini, banyak orang.</li>
  <li><strong>4．この 時間は、人が すくないです。</strong> : Pada jam ini, orang sedikit.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>みちが すく (道が空く)</strong> = jalanan sepi / tidak macet. Konteks "jalan" — yang sepi di jalan adalah <strong>車が すくない</strong> = mobil sedikit (bukan macet).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>道が空く (みちがすく)</strong> = jalanan sepi / tidak macet<br />• <strong>道が込む (みちがこむ)</strong> = jalanan macet / padat<br />• <strong>空く (すく)</strong> = menjadi sepi / kosong (intransitif)</blockquote>`,

  "ltw-26142": `<p><strong>【Arti Kalimat】</strong><br />この シャープペンは 日本せいです。<br /><em>(Pensil mekanik ini buatan Jepang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．このシャープペンは 日本で 買いました。</strong> : Pensil ini dibeli di Jepang.</li>
  <li><strong>2．この シャープペンは 日本で うって います。</strong> : Pensil ini dijual di Jepang.</li>
  <li><strong>3．この シャープペンは 日本の おみやげです。</strong> : Pensil ini adalah oleh-oleh dari Jepang.</li>
  <li><strong>4．この シャープペンは 日本で つくられました。</strong> : Pensil ini dibuat di Jepang.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>〜せい (〜製)</strong> = buatan ~ / made in ~. "日本製" = buatan Jepang = <strong>日本で つくられました</strong> (dibuat di Jepang — bentuk pasif).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>〜製 (せい)</strong> = buatan ~ / made in ~<br />• 日本製 = Made in Japan = 日本で つくられた<br />• <strong>つくられる</strong> = dibuat (bentuk pasif dari つくる)</blockquote>`,

  "ltw-26143": `<p><strong>【Arti Kalimat】</strong><br />日本の うたに きょうみが あります。<br /><em>(Saya tertarik/berminat pada lagu Jepang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．日本の うたを べんきょうして います。</strong> : Saya sedang belajar lagu Jepang.</li>
  <li><strong>2．日本の うたを 聞いた ことが あります。</strong> : Saya pernah mendengar lagu Jepang.</li>
  <li><strong>3．日本の うたの ことを しりたいです。</strong> : Saya ingin tahu tentang lagu Jepang.</li>
  <li><strong>4．日本の うたは ぎじゅつが 高いです。</strong> : Teknik lagu Jepang itu tinggi.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>きょうみが ある (興味がある)</strong> = tertarik / berminat. Rasa tertarik terhadap sesuatu berarti ingin mengetahuinya lebih lanjut → <strong>しりたい</strong> = ingin tahu. Pilihan 3 menyatakan ekuivalen dari "berminat/tertarik".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>興味がある (きょうみがある)</strong> = tertarik / berminat<br />• <strong>〜のことを知りたい (しりたい)</strong> = ingin tahu tentang ~<br />• Rasa tertarik sering diekspresikan sebagai keinginan untuk mengetahui lebih dalam</blockquote>`,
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
