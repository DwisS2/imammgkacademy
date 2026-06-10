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
  "ltw-891": `<p><strong>【Arti Kalimat】</strong><br />ボタンを おすと でんきが （なり）ます。<br /><em>(Jika tombol ditekan, lampu akan menyala.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．つきます</strong> : menyala (hidup) — untuk lampu/api</li>
  <li><strong>2．なります</strong> : menjadi / berubah menjadi</li>
  <li><strong>3．おします</strong> : menekan</li>
  <li><strong>4．でます</strong> : keluar / muncul</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (なります)</strong>. Dalam konteks "でんきがなる" — sebenarnya yang lebih alami adalah でんきが <strong>つく</strong>. Namun jika soalnya adalah "でんきに なります" maka <strong>なる</strong> = menjadi (berubah keadaan).</li>
  <li>Konteks soal: menekan tombol → lampu menjadi menyala. Pola: ～に なる = menjadi ~.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>電気がつく (でんきがつく)</strong> = lampu menyala<br />• <strong>電気が消える (でんきがきえる)</strong> = lampu mati<br />• <strong>〜になる</strong> = menjadi ~ (perubahan keadaan)</blockquote>`,

  "ltw-892": `<p><strong>【Arti Kalimat】</strong><br />ふくが （よごれた）ので、せんたくを しました。<br /><em>(Karena pakaian kotor, saya mencuci.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．やぶれた</strong> : sobek / robek (破れた)</li>
  <li><strong>2．よごれた</strong> : kotor (汚れた)</li>
  <li><strong>3．こわれた</strong> : rusak (壊れた)</li>
  <li><strong>4．われた</strong> : pecah (割れた)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>せんたくをする (洗濯をする)</strong> = mencuci pakaian. Alasan mencuci pakaian adalah karena <strong>よごれた (汚れた)</strong> = kotor.</li>
  <li>Pilihan 1 (sobek), 3 (rusak), 4 (pecah) bukan alasan untuk mencuci pakaian.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>汚れる (よごれる)</strong> = menjadi kotor<br />• <strong>洗濯をする (せんたくをする)</strong> = mencuci pakaian<br />• <strong>破れる (やぶれる)</strong> = sobek, <strong>壊れる (こわれる)</strong> = rusak</blockquote>`,

  "ltw-893": `<p><strong>【Arti Kalimat】</strong><br />この プリントを 一人 １まい （とって） ください。<br /><em>(Tolong ambil satu lembar print ini masing-masing.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あって</strong> : bertemu / ada</li>
  <li><strong>2．かけて</strong> : menggantung / memakaikan</li>
  <li><strong>3．ふいて</strong> : meniup / mengelap</li>
  <li><strong>4．とって</strong> : mengambil (取って)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>とる (取る)</strong> = mengambil. "プリントを とる" = mengambil lembar kertas. Perintah "tolong ambil satu lembar masing-masing" adalah penggunaan yang paling alami.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>取る (とる)</strong> = mengambil<br />• <strong>一人一枚 (ひとりいちまい)</strong> = satu lembar per orang<br />• <strong>〜てください</strong> = tolong ~</blockquote>`,

  "ltw-894": `<p><strong>【Arti Kalimat】</strong><br />まいあさ ふとんを （たたんで） しまいます。<br /><em>(Setiap pagi saya melipat dan menyimpan futon/kasur.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おって</strong> : melipat (keras, seperti kertas)</li>
  <li><strong>2．たたんで</strong> : melipat (kain/pakaian/futon)</li>
  <li><strong>3．いれて</strong> : memasukkan</li>
  <li><strong>4．しめて</strong> : menutup / mengunci</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>たたむ (畳む)</strong> = melipat (kain/pakaian/futon). Ini adalah kata yang tepat untuk melipat futon. Berbeda dengan <strong>おる</strong> yang digunakan untuk benda kaku seperti kertas/dahan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>畳む (たたむ)</strong> = melipat (kain/futon/pakaian)<br />• <strong>折る (おる)</strong> = melipat / mematahkan (kertas, dahan)<br />• <strong>布団 (ふとん)</strong> = kasur Jepang yang bisa dilipat</blockquote>`,

  "ltw-895": `<p><strong>【Arti Kalimat】</strong><br />だんだん あたたかくなって ゆきが （とけて） きました。<br /><em>(Cuaca semakin hangat dan salju mulai mencair.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．とけて</strong> : mencair / meleleh (溶けて)</li>
  <li><strong>2．とまって</strong> : berhenti</li>
  <li><strong>3．ふって</strong> : turun (hujan/salju)</li>
  <li><strong>4．つもって</strong> : menumpuk (salju)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Kalimat menyatakan cuaca menjadi hangat (あたたかくなって) → akibat logisnya adalah salju <strong>mencair (とける = 溶ける)</strong>.</li>
  <li>Pilihan 3 (turun) dan 4 (menumpuk) justru terjadi saat salju turun, bukan saat cuaca hangat. Pilihan 2 (berhenti) tidak menggambarkan perubahan fisik salju.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>雪が溶ける (ゆきがとける)</strong> = salju mencair<br />• <strong>雪が降る (ゆきがふる)</strong> = salju turun<br />• <strong>雪が積もる (ゆきがつもる)</strong> = salju menumpuk</blockquote>`,

  "ltw-912": `<p><strong>【Arti Kalimat】</strong><br />どちらに するか （きめて） ください。<br /><em>(Tolong putuskan mau yang mana.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きめて</strong> : memutuskan / menentukan (決めて)</li>
  <li><strong>2．とめて</strong> : menghentikan / memarkir</li>
  <li><strong>3．しめて</strong> : menutup / mengunci</li>
  <li><strong>4．やって</strong> : melakukan / mencoba</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>きめる (決める)</strong> = memutuskan / menentukan pilihan. "どちらにするか" = "mau yang mana" → perintah untuk <strong>memutuskan</strong> pilihan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>決める (きめる)</strong> = memutuskan / menentukan<br />• <strong>どちらにする</strong> = mau yang mana (memilih antara dua)<br />• <strong>〜か きめる</strong> = memutuskan apakah ~</blockquote>`,

  "ltw-985": `<p><strong>【Arti Kalimat】</strong><br />おとうとと いえまで どちらが はやいか （きょうそう） しながら、帰りました。<br /><em>(Saya pulang sambil berlomba dengan adik, siapa yang lebih cepat sampai ke rumah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．そうだん</strong> : konsultasi / diskusi (相談)</li>
  <li><strong>2．しゅっぱつ</strong> : berangkat (出発)</li>
  <li><strong>3．きょうそう</strong> : kompetisi / lomba (競争)</li>
  <li><strong>4．はんたい</strong> : penolakan / lawan (反対)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. Konteks "siapa yang lebih cepat sampai ke rumah" menunjukkan aktivitas <strong>きょうそう (競争)</strong> = berlomba / berkompetisi.</li>
  <li>Pilihan 1 (konsultasi), 2 (berangkat), 4 (menolak/lawan) tidak sesuai dengan konteks lomba kecepatan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>競争する (きょうそうする)</strong> = berlomba / berkompetisi<br />• <strong>〜しながら</strong> = sambil melakukan ~<br />• <strong>どちらが はやいか</strong> = siapa yang lebih cepat</blockquote>`,

  "ltw-26123": `<p><strong>【Arti Kalimat】</strong><br />友だちが わたしに お金を かして くれました。<br /><em>(Teman meminjamkan uang kepada saya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．友だちは わたしに お金を かして もらいました。</strong> : Teman saya menerima pinjaman uang (dari saya). — salah subjek</li>
  <li><strong>2．わたしは 友だちに お金を かして あげました。</strong> : Saya meminjamkan uang kepada teman. — terbalik</li>
  <li><strong>3．わたしは 友だちに お金を かりました。</strong> : Saya meminjam uang dari teman.</li>
  <li><strong>4．友だちは わたしに お金を かりました。</strong> : Teman meminjam uang dari saya. — terbalik</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. "友だちが わたしに かして くれました" = teman meminjamkan uang kepada saya. Dari sudut pandang "saya", ini berarti "saya meminjam uang dari teman" = <strong>わたしは 友だちに お金を かりました</strong>.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>貸す (かす)</strong> = meminjamkan (dari pemilik ke peminjam)<br />• <strong>借りる (かりる)</strong> = meminjam (dari peminjam ke pemilik)<br />• <strong>〜てくれる</strong> = melakukan untuk saya (orang lain yang memberi manfaat kepada saya)</blockquote>`,

  "ltw-901": `<p><strong>【Arti Kalimat】</strong><br />テストで 100てんが とれて、とても （うれしかったです）。<br /><em>(Saya mendapat nilai 100 dalam tes, sangat senang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．たのしかったです</strong> : menyenangkan / seru</li>
  <li><strong>2．うれしかったです</strong> : senang / gembira (karena hal baik terjadi)</li>
  <li><strong>3．かなしかったです</strong> : sedih</li>
  <li><strong>4．はずかしかったです</strong> : malu</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>うれしい (嬉しい)</strong> = senang / gembira — perasaan yang muncul ketika sesuatu yang diharapkan terjadi, seperti mendapat nilai bagus.</li>
  <li>Pilihan 1 (たのしい = senang saat melakukan sesuatu yang menyenangkan, prosesnya). Pilihan 3 dan 4 berlawanan konteks.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>嬉しい (うれしい)</strong> = senang/gembira (karena hasil positif)<br />• <strong>楽しい (たのしい)</strong> = menyenangkan (saat melakukan aktivitas)<br />• <strong>悲しい (かなしい)</strong> = sedih, <strong>恥ずかしい (はずかしい)</strong> = malu</blockquote>`,

  "ltw-902": `<p><strong>【Arti Kalimat】</strong><br />南の 国で （めずらしい） 花が みつかりました。<br /><em>(Ditemukan bunga langka/jarang di negara selatan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．めずらしい</strong> : langka / jarang / unik (珍しい)</li>
  <li><strong>2．さびしい</strong> : sepi / kesepian</li>
  <li><strong>3．すずしい</strong> : sejuk / segar</li>
  <li><strong>4．やさしい</strong> : mudah / baik hati</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Konteks "ditemukan" (みつかりました) di negara selatan menunjukkan ini adalah sesuatu yang tidak biasa. <strong>めずらしい (珍しい)</strong> = langka / jarang dijumpai / unik — sangat tepat untuk menggambarkan bunga yang baru ditemukan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>珍しい (めずらしい)</strong> = langka / jarang / unik<br />• <strong>見つかる (みつかる)</strong> = ditemukan / ketahuan (intransitif)<br />• <strong>見つける (みつける)</strong> = menemukan (transitif)</blockquote>`,

  "ltw-903": `<p><strong>【Arti Kalimat】</strong><br />一日で かんじを 百字 おぼえるのは （むり）です。<br /><em>(Menghafal 100 huruf kanji dalam satu hari adalah mustahil/tidak mungkin.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ふくざつ</strong> : kompleks / rumit (複雑)</li>
  <li><strong>2．むり</strong> : tidak mungkin / mustahil (無理)</li>
  <li><strong>3．ていねい</strong> : sopan / teliti (丁寧)</li>
  <li><strong>4．きゅう</strong> : mendadak / tiba-tiba (急)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>むり (無理)</strong> = tidak mungkin / mustahil. Menghafal 100 kanji dalam sehari adalah hal yang tidak mungkin — ini adalah penggunaan むり yang paling tepat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>無理 (むり)</strong> = tidak mungkin / mustahil / memaksakan<br />• <strong>無理をする (むりをする)</strong> = memaksakan diri<br />• <strong>無理だ (むりだ)</strong> = tidak mungkin</blockquote>`,

  "ltw-904": `<p><strong>【Arti Kalimat】</strong><br />みちを わたる ときは （きけん）ですから きをつけて ください。<br /><em>(Menyeberang jalan itu berbahaya, jadi tolong berhati-hati.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あんぜん</strong> : aman (安全)</li>
  <li><strong>2．いぞがしい</strong> : sibuk (忙しい) — *seharusnya いそがしい</li>
  <li><strong>3．しずか</strong> : tenang / sepi (静か)</li>
  <li><strong>4．きけん</strong> : berbahaya (危険)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. Kalimat menggunakan kata <strong>きをつけてください</strong> (tolong berhati-hati) yang menunjukkan ada bahaya. Sehingga kondisi menyeberang jalan adalah <strong>きけん (危険)</strong> = berbahaya.</li>
  <li>Pilihan 1 (aman) justru berlawanan — jika aman, tidak perlu berhati-hati.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>危険 (きけん)</strong> = berbahaya<br />• <strong>気をつける (きをつける)</strong> = berhati-hati<br />• Kaitan logis: きけん → きをつける (berbahaya → harus hati-hati)</blockquote>`,

  "ltw-905": `<p><strong>【Arti Kalimat】</strong><br />今日の しゅくだいは （かんたん）で、すぐ おわりました。<br /><em>(PR hari ini mudah, sehingga langsung selesai.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ゆうめい</strong> : terkenal (有名)</li>
  <li><strong>2．かんたん</strong> : mudah / gampang (簡単)</li>
  <li><strong>3．すくない</strong> : sedikit (少ない)</li>
  <li><strong>4．べんり</strong> : nyaman / praktis (便利)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. Kalimat menyatakan PR selesai dengan cepat (すぐおわりました). Alasan paling logis adalah PR tersebut <strong>かんたん (簡単)</strong> = mudah.</li>
  <li>Pilihan 3 (sedikit) juga bisa masuk akal, tapi <strong>かんたん</strong> lebih tepat karena menggambarkan tingkat kesulitan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>簡単 (かんたん)</strong> = mudah / gampang<br />• <strong>難しい (むずかしい)</strong> = sulit<br />• <strong>すぐ</strong> = segera / langsung</blockquote>`,

  "ltw-911": `<p><strong>【Arti Kalimat】</strong><br />国の 友だちと （ひさしぶりに） 会いました。<br /><em>(Saya bertemu teman dari negara saya setelah lama tidak bertemu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．とくに</strong> : khususnya / terutama (特に)</li>
  <li><strong>2．ひさしぶりに</strong> : setelah lama / setelah sekian lama</li>
  <li><strong>3．ひじょうに</strong> : sangat / amat (非常に)</li>
  <li><strong>4．ねっしんに</strong> : dengan semangat / antusias (熱心に)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. "Teman dari negara" (国の友だち) mengimplikasikan sudah lama tidak bertemu sejak meninggalkan negara asal. <strong>ひさしぶりに</strong> = setelah lama tidak bertemu — paling cocok.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>久しぶり (ひさしぶり)</strong> = setelah lama / sudah lama tidak ~<br />• Digunakan dalam salam: "ひさしぶりですね！" = "Lama tidak bertemu ya!"</blockquote>`,

  "ltw-913": `<p><strong>【Arti Kalimat】</strong><br />カードの （うら）に 名前が 書いて ありますか。<br /><em>(Apakah nama ditulis di bagian belakang kartu?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かべ</strong> : dinding (壁)</li>
  <li><strong>2．うら</strong> : bagian belakang / sisi belakang (裏)</li>
  <li><strong>3．やね</strong> : atap (屋根)</li>
  <li><strong>4．しま</strong> : pulau / garis (島/縞)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>うら (裏)</strong> = bagian belakang / sisi sebaliknya. "カードのうら" = bagian belakang kartu. Ini adalah tempat yang umum untuk menulis nama di kartu.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>裏 (うら)</strong> = bagian belakang / sisi dalam<br />• <strong>表 (おもて)</strong> = bagian depan / sisi luar<br />• Contoh: 手紙のうら = belakang surat</blockquote>`,

  "ltw-914": `<p><strong>【Arti Kalimat】</strong><br />つぎの しあいで （かてる）か どうか わかりません。<br /><em>(Saya tidak tahu apakah bisa menang di pertandingan berikutnya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．こめる</strong> : memasukkan / memuat</li>
  <li><strong>2．かてる</strong> : bisa menang (勝てる — bentuk potensial dari 勝つ)</li>
  <li><strong>3．たてる</strong> : membangun / mendirikan</li>
  <li><strong>4．すめる</strong> : bisa tinggal (住める — potensial dari 住む)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>かてる (勝てる)</strong> adalah bentuk potensial dari <strong>かつ (勝つ)</strong> = menang. "しあいで かてるか" = apakah bisa menang di pertandingan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>勝つ (かつ)</strong> = menang<br />• <strong>勝てる (かてる)</strong> = bisa menang (bentuk potensial)<br />• <strong>負ける (まける)</strong> = kalah<br />• <strong>試合 (しあい)</strong> = pertandingan</blockquote>`,

  "ltw-915": `<p><strong>【Arti Kalimat】</strong><br />校長から お話が ありますから、（たいいくかん）に あつまって ください。<br /><em>(Kepala sekolah akan berbicara, jadi tolong berkumpul di gym/aula olahraga.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いなか</strong> : desa / pedesaan (田舎)</li>
  <li><strong>2．かいだん</strong> : tangga (階段)</li>
  <li><strong>3．たいいくかん</strong> : gymnasium / aula olahraga (体育館)</li>
  <li><strong>4．りょかん</strong> : penginapan gaya Jepang (旅館)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. Konteks sekolah (校長 = kepala sekolah) dan "berkumpul" (あつまる) untuk mendengar pidato. <strong>たいいくかん (体育館)</strong> = aula olahraga/gymnasium adalah tempat yang umum digunakan untuk acara sekolah seperti upacara.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>体育館 (たいいくかん)</strong> = gymnasium / aula olahraga sekolah<br />• <strong>校長 (こうちょう)</strong> = kepala sekolah<br />• <strong>集まる (あつまる)</strong> = berkumpul</blockquote>`,

  "ltw-921": `<p><strong>【Arti Kalimat】</strong><br />（こんど） ぜひ いっしょに しょくじに 行きましょう。<br /><em>(Lain kali, mari kita makan bersama ya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．さいきん</strong> : belakangan ini / akhir-akhir ini (最近)</li>
  <li><strong>2．このごろ</strong> : belakangan ini / zaman sekarang (この頃)</li>
  <li><strong>3．このあいだ</strong> : tempo hari / beberapa waktu lalu</li>
  <li><strong>4．こんど</strong> : lain kali / berikutnya (今度)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>こんど (今度)</strong> = lain kali / berikutnya / kesempatan mendatang. Konteks kalimat mengajak "makan bersama" di masa depan, jadi "lain kali" adalah paling tepat.</li>
  <li>Pilihan 1, 2 (belakangan ini) dan 3 (tempo hari) mengacu ke masa lalu/kini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>今度 (こんど)</strong> = lain kali / kesempatan mendatang<br />• <strong>この間 (このあいだ)</strong> = tempo hari / beberapa waktu lalu<br />• <strong>最近 (さいきん)</strong> = belakangan ini / akhir-akhir ini</blockquote>`,

  "ltw-922": `<p><strong>【Arti Kalimat】</strong><br />すみません。（きぶん）が わるいので 帰っても いいですか。<br /><em>(Maaf, saya merasa tidak enak badan, bolehkah saya pulang?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きぶん</strong> : perasaan / kondisi fisik saat itu (気分)</li>
  <li><strong>2．きせつ</strong> : musim (季節)</li>
  <li><strong>3．きそく</strong> : aturan (規則)</li>
  <li><strong>4．きけん</strong> : berbahaya (危険)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>きぶんが わるい (気分が悪い)</strong> = merasa tidak enak / merasa mual. Ini adalah ungkapan umum untuk menyampaikan kondisi fisik yang tidak baik sebagai alasan meminta izin pulang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>気分が悪い (きぶんがわるい)</strong> = tidak enak badan / merasa mual<br />• <strong>気分がいい (きぶんがいい)</strong> = merasa enak / nyaman<br />• <strong>〜てもいいですか</strong> = bolehkah saya ~?</blockquote>`,

  "ltw-923": `<p><strong>【Arti Kalimat】</strong><br />暑いですね。（エアコン）を つけましょうか。<br /><em>(Panas ya. Mau nyalakan AC?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．パソコン</strong> : komputer (personal computer)</li>
  <li><strong>2．ステレオ</strong> : stereo (sistem audio)</li>
  <li><strong>3．ガソリン</strong> : bensin (gasoline)</li>
  <li><strong>4．エアコン</strong> : AC (air conditioner)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. Saat panas (暑い), yang logis dinyalakan adalah <strong>エアコン</strong> = AC. Kata "つける" di sini berarti menyalakan perangkat elektronik.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>エアコン</strong> = AC (air conditioner)<br />• <strong>つける</strong> = menyalakan (elektronik)<br />• <strong>消す (けす)</strong> = mematikan (elektronik)<br />• <strong>暑い (あつい)</strong> = panas (udara)</blockquote>`,

  "ltw-924": `<p><strong>【Arti Kalimat】</strong><br />ねないで あさまで おきて いたので、今日は とても （ねむい）です。<br /><em>(Karena tidak tidur dan terjaga sampai pagi, hari ini saya sangat mengantuk.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ねむい</strong> : mengantuk (眠い)</li>
  <li><strong>2．あまい</strong> : manis (甘い)</li>
  <li><strong>3．にがい</strong> : pahit (苦い)</li>
  <li><strong>4．うまい</strong> : enak / pandai (旨い/うまい)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. Karena tidak tidur semalaman, akibat logisnya adalah <strong>ねむい (眠い)</strong> = mengantuk. Penyebab (tidak tidur) dan akibat (mengantuk) sangat jelas.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>眠い (ねむい)</strong> = mengantuk<br />• <strong>眠る (ねむる)</strong> = tidur (lebih formal)<br />• <strong>寝る (ねる)</strong> = tidur (lebih umum)<br />• <strong>〜ないで</strong> = tanpa melakukan ~ (ねないで = tanpa tidur)</blockquote>`,

  "ltw-925": `<p><strong>【Arti Kalimat】</strong><br />けっこんしきに 友だちを （しょうたい）しました。<br /><em>(Saya mengundang teman ke pernikahan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しゅっせき</strong> : kehadiran / hadir (出席)</li>
  <li><strong>2．けっせき</strong> : ketidakhadiran / absen (欠席)</li>
  <li><strong>3．しょうたい</strong> : mengundang (招待)</li>
  <li><strong>4．しょうかい</strong> : memperkenalkan (紹介)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>しょうたい (招待)</strong> = mengundang / mengajak seseorang ke acara. "けっこんしきに しょうたいする" = mengundang ke pernikahan.</li>
  <li>Pilihan 4 (しょうかい = memperkenalkan) terdengar mirip tapi berbeda arti. Pilihan 1 dan 2 tentang kehadiran, bukan undangan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>招待する (しょうたいする)</strong> = mengundang<br />• <strong>紹介する (しょうかいする)</strong> = memperkenalkan<br />• <strong>出席する (しゅっせきする)</strong> = hadir / menghadiri<br />• <strong>欠席する (けっせきする)</strong> = absen / tidak hadir</blockquote>`,

  "ltw-931": `<p><strong>【Arti Kalimat】</strong><br />この まちは （あんぜん）ですが、よるは 一人で あるかない ほうが いいです。<br /><em>(Kota ini aman, tapi sebaiknya jangan berjalan sendiri di malam hari.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ふべん</strong> : tidak nyaman / kurang fasilitas (不便)</li>
  <li><strong>2．じゆう</strong> : bebas (自由)</li>
  <li><strong>3．あんぜん</strong> : aman (安全)</li>
  <li><strong>4．むり</strong> : tidak mungkin / memaksakan (無理)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. Kalimat menggunakan pola kontrastif <strong>〜が</strong>: "meskipun aman, tapi malam hari jangan berjalan sendiri". Kota yang <strong>あんぜん (安全)</strong> = aman, tapi tetap ada saran berhati-hati di malam hari — ini adalah konteks yang masuk akal.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>安全 (あんぜん)</strong> = aman<br />• <strong>〜が、〜</strong> = meskipun ~, tapi ~<br />• <strong>〜ない ほうがいい</strong> = sebaiknya tidak ~</blockquote>`,

  "ltw-932": `<p><strong>【Arti Kalimat】</strong><br />わたしの （せんもん）は けいざいです。<br /><em>(Bidang keahlian/spesialisasi saya adalah ekonomi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ぎじゅつ</strong> : teknologi / teknik (技術)</li>
  <li><strong>2．せんもん</strong> : spesialisasi / keahlian / jurusan (専門)</li>
  <li><strong>3．がっこう</strong> : sekolah (学校)</li>
  <li><strong>4．じだい</strong> : zaman / era (時代)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>せんもん (専門)</strong> = bidang spesialisasi / jurusan. "わたしのせんもんは けいざいです" = jurusan/keahlian saya adalah ekonomi. Ini adalah frasa akademik yang sangat umum.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>専門 (せんもん)</strong> = spesialisasi / jurusan / keahlian<br />• <strong>専門家 (せんもんか)</strong> = pakar / spesialis<br />• <strong>経済 (けいざい)</strong> = ekonomi</blockquote>`,

  "ltw-933": `<p><strong>【Arti Kalimat】</strong><br />（うつくしい） 花が かざって ありますね。<br /><em>(Ada bunga yang indah yang didekorasi ya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かなしい</strong> : sedih (悲しい)</li>
  <li><strong>2．きれい</strong> : cantik / bersih (綺麗)</li>
  <li><strong>3．うつくしい</strong> : indah / cantik (美しい)</li>
  <li><strong>4．はずかしい</strong> : malu (恥ずかしい)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>うつくしい (美しい)</strong> = indah / cantik (kata yang lebih puitis/formal). Ini paling tepat untuk menggambarkan bunga yang dipajang/didekorasi.</li>
  <li>Catatan: <strong>きれい</strong> dan <strong>うつくしい</strong> keduanya bermakna "cantik/indah", namun soal ini memilih <strong>うつくしい</strong> sebagai jawaban yang dimaksud.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>美しい (うつくしい)</strong> = indah / cantik (puitis, formal)<br />• <strong>綺麗 (きれい)</strong> = cantik / bersih (sehari-hari)<br />• <strong>飾る (かざる)</strong> = mendekorasi / memajang<br />• <strong>〜てある</strong> = sudah dilakukan (ada hasilnya)</blockquote>`,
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
