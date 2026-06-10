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
  "ltw-791": `<p><strong>【Arti Kalimat】</strong><br />わたしは ほとんど まいあさ ジョギングを します。<br /><em>(Saya hampir setiap pagi joging.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わたしは きっと まいあさ ジョギングを します。</strong> : Saya pasti joging setiap pagi.</li>
  <li><strong>2．わたしは いつも まいあさ ジョギングを します。</strong> : Saya selalu joging setiap pagi.</li>
  <li><strong>3．わたしは ときどき まいあさ ジョギングを します。</strong> : Saya kadang-kadang joging setiap pagi.</li>
  <li><strong>4．わたしは たいてい まいあさ ジョギングを します。</strong> : Saya biasanya joging setiap pagi.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. Kata kunci soal adalah <strong>ほとんど</strong> yang berarti "hampir selalu / sebagian besar waktu". Maknanya paling dekat dengan <strong>たいてい</strong> (biasanya / pada umumnya).</li>
  <li>Pilihan 1 <strong>きっと</strong> = pasti (menunjukkan keyakinan, bukan frekuensi).</li>
  <li>Pilihan 2 <strong>いつも</strong> = selalu (100%), terlalu absolut dibandingkan ほとんど.</li>
  <li>Pilihan 3 <strong>ときどき</strong> = kadang-kadang (frekuensi rendah), tidak cocok dengan ほとんど.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kata frekuensi dari tertinggi ke terendah:<br />• <strong>いつも</strong> = selalu<br />• <strong>ほとんど / たいてい</strong> = hampir selalu / biasanya<br />• <strong>よく</strong> = sering<br />• <strong>ときどき</strong> = kadang-kadang<br />• <strong>あまり〜ない</strong> = jarang<br />• <strong>ぜんぜん〜ない</strong> = tidak pernah</blockquote>`,

  "ltw-792": `<p><strong>【Arti Kalimat】</strong><br />わたしは うちで よしゅうを します。<br /><em>(Saya belajar pendahuluan/preview di rumah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．学校で べんきょうした ことを もう いちど うちで べんきょうします。</strong> : Saya belajar ulang di rumah apa yang sudah dipelajari di sekolah. (= ふくしゅう / review)</li>
  <li><strong>2．学校で べんきょうする まえに うちで べんきょうします。</strong> : Sebelum belajar di sekolah, saya belajar dulu di rumah. (= よしゅう / preview)</li>
  <li><strong>3．学校で べんきょうしないで うちで べんきょうします。</strong> : Saya tidak belajar di sekolah, hanya di rumah.</li>
  <li><strong>4．学校で べんきょうして うちでは べんきょうしません。</strong> : Saya belajar di sekolah tapi tidak di rumah.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>よしゅう (予習)</strong> artinya belajar materi sebelum diajarkan di sekolah — yaitu preview/persiapan sebelum pelajaran. Pilihan 2 menggambarkan hal ini dengan tepat.</li>
  <li>Pilihan 1 menggambarkan <strong>ふくしゅう (復習)</strong> = review/mengulang pelajaran setelah sekolah, bukan よしゅう.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>予習 (よしゅう)</strong> = belajar sebelum pelajaran (preview)<br />• <strong>復習 (ふくしゅう)</strong> = mengulang setelah pelajaran (review)<br />Dua kata ini sering diujikan berpasangan di JLPT N4!</blockquote>`,

  "ltw-793": `<p><strong>【Arti Kalimat】</strong><br />この こうえんは はいる ときに お金が いります。<br /><em>(Taman ini memerlukan uang untuk masuk.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．この こうえんは はいる ときに お金を はらいません。</strong> : Taman ini tidak perlu membayar untuk masuk.</li>
  <li><strong>2．この こうえんは はいる ときに お金を かばんに いれます。</strong> : Memasukkan uang ke tas saat masuk taman. (tidak masuk akal)</li>
  <li><strong>3．この こうえんは はいる ときに お金が たいせつです。</strong> : Uang itu penting saat masuk taman. (ambigu)</li>
  <li><strong>4．この こうえんは はいる ときに お金が ひつようです。</strong> : Dibutuhkan uang untuk masuk taman.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>お金が いります</strong> artinya "membutuhkan uang". Kata <strong>いる (要る)</strong> di sini bukan "ada" melainkan "membutuhkan/diperlukan", yang bersinonim langsung dengan <strong>ひつようです (必要です)</strong>.</li>
  <li>Pilihan 1 justru berlawanan arti (tidak perlu membayar).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>〜が いる / 〜が ひつようだ</strong> = membutuhkan / diperlukan<br />Contoh: じかんが いります = じかんが ひつようです (Memerlukan waktu)</blockquote>`,

  "ltw-794": `<p><strong>【Arti Kalimat】</strong><br />うちで よしゅうを します。<br /><em>(Saya belajar preview/pendahuluan di rumah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．学校で べんきょうした ことを もう いちど うちで べんきょうします。</strong> : Mengulang di rumah apa yang dipelajari di sekolah.</li>
  <li><strong>2．学校で べんきょうする まえに うちで べんきょうします。</strong> : Belajar di rumah sebelum pelajaran di sekolah.</li>
  <li><strong>3．学校で べんきょうしないで うちで べんきょうします。</strong> : Belajar di rumah tanpa belajar di sekolah.</li>
  <li><strong>4．学校で べんきょうして うちでは べんきょうしません。</strong> : Belajar di sekolah tapi tidak di rumah.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>よしゅう (予習)</strong> adalah belajar materi sebelum diajarkan. Pilihan 2 "belajar di rumah sebelum pelajaran di sekolah" mencerminkan arti よしゅう dengan tepat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>予習 (よしゅう)</strong> = preview (belajar sebelum pelajaran)<br />• <strong>復習 (ふくしゅう)</strong> = review (mengulang setelah pelajaran)</blockquote>`,

  "ltw-795": `<p><strong>【Arti Kalimat】</strong><br />この こうえんは はいる ときに お金が いります。<br /><em>(Taman ini memerlukan uang untuk masuk.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．この こうえんは はいる ときに お金を はらいません。</strong> : Tidak membayar uang saat masuk.</li>
  <li><strong>2．この こうえんは はいる ときに お金を かばんに いれます。</strong> : Memasukkan uang ke tas.</li>
  <li><strong>3．この こうえんは はいる ときに お金が たいせつです。</strong> : Uang itu penting saat masuk.</li>
  <li><strong>4．この こうえんは はいる ときに お金が ひつようです。</strong> : Diperlukan uang untuk masuk.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>お金が いる</strong> = <strong>お金が ひつようだ</strong> (memerlukan uang). Keduanya bermakna sama.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>いる (要る)</strong> = membutuhkan / diperlukan<br />• <strong>ひつよう (必要)</strong> = perlu / diperlukan</blockquote>`,

  "ltw-801": `<p><strong>【Arti Kalimat】</strong><br />よしこさんは かれしと わかれました。<br /><em>(Yoshiko berpisah dengan pacarnya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．よしこさんは かれしと けんかしました。</strong> : Yoshiko bertengkar dengan pacarnya.</li>
  <li><strong>2．よしこさんは かれしと けっこんしました。</strong> : Yoshiko menikah dengan pacarnya.</li>
  <li><strong>3．よしこさんは かれしと あいました。</strong> : Yoshiko bertemu dengan pacarnya.</li>
  <li><strong>4．よしこさんは かれしと わかれました。</strong> : Yoshiko berpisah dengan pacarnya.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>わかれる (別れる)</strong> = berpisah (putus hubungan atau berpisah dengan seseorang). Pilihan 4 merupakan kalimat yang sama persis artinya.</li>
  <li>Pilihan 1 (けんか = bertengkar), 2 (けっこん = menikah), 3 (あう = bertemu) memiliki arti berbeda.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>別れる (わかれる)</strong> = berpisah / putus (dari kekasih atau berpisah jalan)<br />• <strong>離れる (はなれる)</strong> = menjauh / terpisah secara fisik</blockquote>`,

  "ltw-802": `<p><strong>【Arti Kalimat】</strong><br />この 仕事は むずかしすぎて わたしには できません。<br /><em>(Pekerjaan ini terlalu sulit sehingga saya tidak bisa melakukannya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．この 仕事は むずかしくないので わたしには できません。</strong> : Pekerjaan ini tidak sulit, jadi saya tidak bisa.</li>
  <li><strong>2．この 仕事は むずかしすぎて わたしには できません。</strong> : Pekerjaan ini terlalu sulit sehingga saya tidak bisa.</li>
  <li><strong>3．この 仕事は やさしいので わたしには できます。</strong> : Pekerjaan ini mudah sehingga saya bisa.</li>
  <li><strong>4．この 仕事は むずかしいですが わたしには できます。</strong> : Pekerjaan ini sulit tapi saya bisa.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. Kalimat soal menyatakan pekerjaan "terlalu sulit" (むずかしすぎて) dan akibatnya "tidak bisa" (できません). Pilihan 2 identik dengan pernyataan ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• Pola <strong>〜すぎる</strong> = terlalu 〜 (menunjukkan berlebihan)<br />• Contoh: 食べすぎる = makan terlalu banyak, 高すぎる = terlalu mahal</blockquote>`,

  "ltw-803": `<p><strong>【Arti Kalimat】</strong><br />この レストランは いつも こんで います。<br /><em>(Restoran ini selalu ramai/penuh.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．この レストランは いつも すいて います。</strong> : Restoran ini selalu sepi.</li>
  <li><strong>2．この レストランは いつも きれいです。</strong> : Restoran ini selalu bersih.</li>
  <li><strong>3．この レストランは いつも にぎやかです。</strong> : Restoran ini selalu ramai/meriah.</li>
  <li><strong>4．この レストランは いつも しずかです。</strong> : Restoran ini selalu tenang/sepi.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>こんでいる (混んでいる)</strong> artinya "ramai / penuh orang". Kata yang paling mendekati artinya adalah <strong>にぎやか</strong> (ramai / lively).</li>
  <li>Pilihan 1 <strong>すいている</strong> adalah kebalikannya (sepi/kosong).</li>
  <li>Pilihan 2 <strong>きれい</strong> = bersih, dan pilihan 4 <strong>しずか</strong> = tenang/sepi.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>込む / 混む (こむ)</strong> = penuh / ramai (orang)<br />• <strong>すく</strong> = kosong / sepi<br />• <strong>にぎやか</strong> = ramai/meriah (suasana)</blockquote>`,

  "ltw-804": `<p><strong>【Arti Kalimat】</strong><br />この 問題は かんたんです。<br /><em>(Soal ini mudah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．この 問題は むずかしいです。</strong> : Soal ini sulit.</li>
  <li><strong>2．この 問題は やさしいです。</strong> : Soal ini mudah/gampang.</li>
  <li><strong>3．この 問題は おもしろいです。</strong> : Soal ini menarik.</li>
  <li><strong>4．この 問題は たいへんです。</strong> : Soal ini berat/susah.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>かんたん (簡単)</strong> = mudah/sederhana. Sinonimnya adalah <strong>やさしい</strong> yang juga berarti mudah/gampang dalam konteks soal/tugas.</li>
  <li>Pilihan 1 (むずかしい = sulit) dan 4 (たいへん = berat) adalah antonim. Pilihan 3 (おもしろい = menarik) memiliki makna berbeda.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>かんたん (簡単)</strong> = <strong>やさしい</strong> = mudah (konteks soal/pekerjaan)<br />• <strong>やさしい</strong> juga bisa berarti "baik hati" dalam konteks orang</blockquote>`,

  "ltw-805": `<p><strong>【Arti Kalimat】</strong><br />あの 人は ゆうめいです。<br /><em>(Orang itu terkenal.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あの 人は みんなに しられて います。</strong> : Orang itu dikenal oleh semua orang.</li>
  <li><strong>2．あの 人は みんなに すかれて います。</strong> : Orang itu disukai oleh semua orang.</li>
  <li><strong>3．あの 人は みんなに きらわれて います。</strong> : Orang itu dibenci oleh semua orang.</li>
  <li><strong>4．あの 人は みんなに おそれられて います。</strong> : Orang itu ditakuti oleh semua orang.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>ゆうめい (有名)</strong> = terkenal = dikenal oleh banyak orang. Pilihan 1 "dikenal oleh semua orang" adalah arti yang paling tepat.</li>
  <li>Pilihan 2 (disukai), 3 (dibenci), dan 4 (ditakuti) tidak mencerminkan makna "terkenal" secara langsung.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>有名 (ゆうめい)</strong> = terkenal (dikenal oleh banyak orang = みんなに しられている)<br />• <strong>人気 (にんき)</strong> = populer (disukai banyak orang)</blockquote>`,

  "ltw-811": `<p><strong>【Arti Kalimat】</strong><br />よしこさんは しけんに しっぱいしました。<br /><em>(Yoshiko gagal dalam ujian.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．よしこさんは しけんを うけました。</strong> : Yoshiko mengikuti ujian.</li>
  <li><strong>2．よしこさんは しけんに おちました。</strong> : Yoshiko tidak lulus ujian.</li>
  <li><strong>3．よしこさんは しけんを うけませんでした。</strong> : Yoshiko tidak mengikuti ujian.</li>
  <li><strong>4．よしこさんは しけんで よい てんをとりました。</strong> : Yoshiko mendapat nilai baik dalam ujian.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>しっぱいする (失敗する)</strong> = gagal. Dalam konteks ujian, gagal = <strong>おちる (落ちる)</strong> = tidak lulus. Keduanya bersinonim.</li>
  <li>Pilihan 1 (mengikuti ujian) dan 3 (tidak mengikuti) tidak menyatakan hasil ujian. Pilihan 4 justru berlawanan (nilai baik = berhasil).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>失敗する (しっぱいする)</strong> = gagal = <strong>落ちる (おちる)</strong> (untuk ujian/seleksi)<br />• <strong>成功する (せいこうする)</strong> = berhasil = <strong>受かる/合格する (うかる/ごうかくする)</strong> = lulus</blockquote>`,

  "ltw-812": `<p><strong>【Arti Kalimat】</strong><br />わたしは 母に ひさしぶりに 会います。<br /><em>(Saya akan bertemu ibu setelah lama tidak bertemu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．わたしと 母は しばらく 会いませんでした。</strong> : Saya dan ibu tidak bertemu untuk beberapa waktu.</li>
  <li><strong>2．わたしと 母は まいにち 会いました。</strong> : Saya dan ibu bertemu setiap hari.</li>
  <li><strong>3．わたしと 母は おととい 会いました。</strong> : Saya dan ibu bertemu kemarin lusa.</li>
  <li><strong>4．わたしと 母は 会った ことが ありません。</strong> : Saya dan ibu belum pernah bertemu.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>ひさしぶりに 会う</strong> = bertemu setelah lama tidak bertemu. Ini mengimplikasikan sebelumnya sudah ada jarak/waktu yang lama tidak bertemu, yang dinyatakan dalam pilihan 1: <strong>しばらく 会いませんでした</strong>.</li>
  <li>Pilihan 2 (setiap hari) dan 3 (kemarin lusa) bertentangan dengan "lama tidak bertemu". Pilihan 4 (belum pernah bertemu) terlalu ekstrem.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>久しぶり (ひさしぶり)</strong> = setelah lama tidak bertemu / sudah lama<br />• <strong>しばらく</strong> = untuk beberapa saat / sementara waktu</blockquote>`,

  "ltw-813": `<p><strong>【Arti Kalimat】</strong><br />きょねん 大学に はいりました。<br /><em>(Tahun lalu saya masuk universitas.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きょねん 大学を やめました。</strong> : Tahun lalu saya berhenti dari universitas.</li>
  <li><strong>2．きょねん 大学に にゅうがくしました。</strong> : Tahun lalu saya masuk universitas (mendaftar).</li>
  <li><strong>3．きょねん 大学を やすみました。</strong> : Tahun lalu saya libur dari universitas.</li>
  <li><strong>4．きょねん 大学を そつぎょうしました。</strong> : Tahun lalu saya lulus dari universitas.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>大学に はいる</strong> = masuk/mendaftar ke universitas = <strong>大学に にゅうがくする (入学する)</strong>. Keduanya bermakna sama persis.</li>
  <li>Pilihan 1 (やめる = berhenti), 3 (やすむ = libur), 4 (そつぎょう = lulus) memiliki arti yang berbeda.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>入学する (にゅうがくする)</strong> = masuk sekolah/universitas<br />• <strong>卒業する (そつぎょうする)</strong> = lulus<br />• <strong>退学する (たいがくする)</strong> = keluar/berhenti dari sekolah</blockquote>`,

  "ltw-814": `<p><strong>【Arti Kalimat】</strong><br />ここは きけんです。<br /><em>(Tempat ini berbahaya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ここは あぶなくないです。</strong> : Tempat ini tidak berbahaya.</li>
  <li><strong>2．ここは あぶないです。</strong> : Tempat ini berbahaya.</li>
  <li><strong>3．ここは だいじょうぶです。</strong> : Tempat ini aman/tidak apa-apa.</li>
  <li><strong>4．ここは あんぜんです。</strong> : Tempat ini aman.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>きけん (危険)</strong> = berbahaya. Sinonimnya adalah <strong>あぶない (危ない)</strong> yang juga berarti berbahaya/tidak aman.</li>
  <li>Pilihan 1 (tidak berbahaya), 3 (aman), 4 (aman) semuanya berlawanan arti dengan きけん.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>危険 (きけん)</strong> = <strong>危ない (あぶない)</strong> = berbahaya<br />• <strong>安全 (あんぜん)</strong> = <strong>だいじょうぶ</strong> = aman</blockquote>`,

  "ltw-815": `<p><strong>【Arti Kalimat】</strong><br />食べものが たりません。<br /><em>(Makanan tidak cukup / kurang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．食べものが たくさん あります。</strong> : Makanan banyak.</li>
  <li><strong>2．食べものが おおすぎます。</strong> : Makanan terlalu banyak.</li>
  <li><strong>3．食べものが じゅうぶんじゃありません。</strong> : Makanan tidak cukup.</li>
  <li><strong>4．食べものが まったく ありません。</strong> : Makanan tidak ada sama sekali.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>たりない (足りない)</strong> = tidak cukup / kurang. Ini identik dengan <strong>じゅうぶんじゃない (十分じゃない)</strong> = tidak cukup/tidak memadai.</li>
  <li>Pilihan 1 dan 2 menyatakan makanan banyak/berlebih, berlawanan. Pilihan 4 "tidak ada sama sekali" terlalu ekstrem dibanding "tidak cukup".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>足りる (たりる)</strong> = cukup = <strong>じゅうぶん (十分)</strong><br />• <strong>足りない (たりない)</strong> = tidak cukup = <strong>じゅうぶんじゃない</strong></blockquote>`,

  "ltw-821": `<p><strong>【Arti Kalimat】</strong><br />あねは びょういんに つとめて います。<br /><em>(Kakak perempuan saya bekerja di rumah sakit.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あねは びょういんへ おみまいに 行きます。</strong> : Kakak perempuan saya pergi menjenguk ke rumah sakit.</li>
  <li><strong>2．あねは びょういんに にゅういんして います。</strong> : Kakak perempuan saya dirawat di rumah sakit.</li>
  <li><strong>3．あねは びょういんで はたらいて います。</strong> : Kakak perempuan saya bekerja di rumah sakit.</li>
  <li><strong>4．あねはびょういんをたいいんしました。</strong> : Kakak perempuan saya keluar dari rawat inap.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>つとめる (勤める)</strong> = bekerja di suatu tempat (sebagai karyawan). Ini identik dengan <strong>はたらく (働く)</strong> = bekerja. Keduanya menyatakan "bekerja di rumah sakit".</li>
  <li>Pilihan 2 (にゅういん = rawat inap) dan 4 (たいいん = keluar RS) berkaitan dengan pasien, bukan karyawan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>勤める (つとめる)</strong> = <strong>働く (はたらく)</strong> = bekerja di suatu tempat/perusahaan<br />• <strong>入院 (にゅういん)</strong> = rawat inap, <strong>退院 (たいいん)</strong> = keluar RS</blockquote>`,

  "ltw-822": `<p><strong>【Arti Kalimat】</strong><br />あした あさ ７時に しゅっぱつします。<br /><em>(Besok pagi saya berangkat pukul 7.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あした あさ ７時に かえります。</strong> : Besok pagi pukul 7 saya pulang.</li>
  <li><strong>2．あした あさ ７時に でかけます。</strong> : Besok pagi pukul 7 saya pergi keluar.</li>
  <li><strong>3．あした あさ ７時に おくります。</strong> : Besok pagi pukul 7 saya mengantar.</li>
  <li><strong>4．あした あさ ７時に つきます。</strong> : Besok pagi pukul 7 saya tiba.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>しゅっぱつする (出発する)</strong> = berangkat = <strong>でかける (出かける)</strong> = pergi keluar / berangkat. Keduanya menyatakan "meninggalkan tempat asal".</li>
  <li>Pilihan 1 (かえる = pulang) dan 4 (つく = tiba) adalah kebalikan dari berangkat. Pilihan 3 (おくる = mengantar) berbeda makna.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>出発する (しゅっぱつする)</strong> = <strong>出かける (でかける)</strong> = berangkat / pergi<br />• <strong>到着する (とうちゃくする)</strong> = <strong>つく</strong> = tiba</blockquote>`,

  "ltw-823": `<p><strong>【Arti Kalimat】</strong><br />けさ じしんが ありました。<br /><em>(Tadi pagi ada gempa bumi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．きのうの あさ じしんが ありました。</strong> : Kemarin pagi ada gempa bumi.</li>
  <li><strong>2．きのうの ひる じしんが ありました。</strong> : Kemarin siang ada gempa bumi.</li>
  <li><strong>3．きょうの あさ じしんが ありました。</strong> : Pagi ini ada gempa bumi.</li>
  <li><strong>4．きょうの ひる じしんが ありました。</strong> : Siang ini ada gempa bumi.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>けさ (今朝)</strong> = pagi ini (hari ini pagi hari). Ini identik dengan <strong>きょうの あさ</strong>. Jadi pilihan 3 benar.</li>
  <li>Pilihan 1 dan 2 menggunakan "きのう (kemarin)" — waktu yang berbeda. Pilihan 4 "ひる (siang)" juga berbeda dari "けさ (pagi)".</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>今朝 (けさ)</strong> = pagi ini = きょうの あさ<br />• <strong>今夜 (こんや)</strong> = malam ini = きょうの よる<br />• <strong>今日 (きょう)</strong> = hari ini</blockquote>`,

  "ltw-824": `<p><strong>【Arti Kalimat】</strong><br />えいごを べんきょうする 人が ふえて きました。<br /><em>(Orang yang belajar bahasa Inggris semakin bertambah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．えいごを べんきょうする 人が おおきく なって きました。</strong> : Orang yang belajar bahasa Inggris semakin besar.</li>
  <li><strong>2．えいごを べんきょうする 人が すくなく なって きました。</strong> : Orang yang belajar bahasa Inggris semakin berkurang.</li>
  <li><strong>3．えいごを べんきょうする 人が おおく なって きました。</strong> : Orang yang belajar bahasa Inggris semakin banyak.</li>
  <li><strong>4．えいごを べんきょうする 人が おかしく なって きました。</strong> : Orang yang belajar bahasa Inggris menjadi aneh.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>ふえる (増える)</strong> = bertambah/meningkat. Ini identik dengan <strong>おおく なる</strong> = menjadi lebih banyak. Keduanya menyatakan peningkatan jumlah.</li>
  <li>Pilihan 1 (おおきく = semakin besar) tidak tepat karena berbicara tentang ukuran, bukan jumlah. Pilihan 2 (すくなく = berkurang) adalah antonim.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>増える (ふえる)</strong> = bertambah = <strong>多くなる (おおくなる)</strong><br />• <strong>減る (へる)</strong> = berkurang = <strong>少なくなる (すくなくなる)</strong></blockquote>`,

  "ltw-825": `<p><strong>【Arti Kalimat】</strong><br />もうすぐ バスが 来る はずです。<br /><em>(Seharusnya bus akan segera datang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．そろそろ バスが 来る じかんです。</strong> : Sudah waktunya bus datang (sebentar lagi).</li>
  <li><strong>2．もう バスは 行って しまいました。</strong> : Bus sudah pergi.</li>
  <li><strong>3．はやく バスが 来て ほしいです。</strong> : Saya ingin bus cepat datang.</li>
  <li><strong>4．もう バスは 来ないでしょう。</strong> : Bus mungkin tidak akan datang lagi.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>もうすぐ 〜 はずです</strong> = seharusnya segera/hampir (datang). Ini setara dengan <strong>そろそろ 〜 じかん</strong> = sudah waktunya / sebentar lagi.</li>
  <li>Pilihan 2 (sudah pergi) bertentangan. Pilihan 3 (ingin bus datang) adalah keinginan. Pilihan 4 (mungkin tidak datang) bertentangan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>もうすぐ</strong> = sebentar lagi / hampir<br />• <strong>そろそろ</strong> = sudah waktunya / sebentar lagi<br />• <strong>〜はずです</strong> = seharusnya / perkiraan berdasarkan logika</blockquote>`,

  "ltw-831": `<p><strong>【Arti Kalimat】</strong><br />じゅぎょうに まにあいました。<br /><em>(Saya tepat waktu untuk kuliah/pelajaran.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．じゅぎょうに おくれました。</strong> : Saya terlambat ke pelajaran.</li>
  <li><strong>2．じゅぎょうを やすみました。</strong> : Saya tidak masuk pelajaran (absen).</li>
  <li><strong>3．じゅぎょうに おくれませんでした。</strong> : Saya tidak terlambat ke pelajaran.</li>
  <li><strong>4．じゅぎょうが やすみでした。</strong> : Pelajarannya libur.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>まにあう (間に合う)</strong> = tepat waktu / tidak terlambat. Ini identik dengan <strong>おくれなかった = おくれませんでした</strong> (tidak terlambat).</li>
  <li>Pilihan 1 (おくれる = terlambat) adalah antonim langsung. Pilihan 2 dan 4 tidak berkaitan dengan ketepatan waktu.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>間に合う (まにあう)</strong> = tepat waktu = <strong>おくれない</strong><br />• <strong>遅れる (おくれる)</strong> = terlambat</blockquote>`,

  "ltw-832": `<p><strong>【Arti Kalimat】</strong><br />しゅくだいは もう すみました。<br /><em>(PR sudah selesai.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．しゅくだいは もう はじめました。</strong> : PR sudah mulai.</li>
  <li><strong>2．しゅくだいは もう なくなりました。</strong> : PR sudah hilang/tidak ada.</li>
  <li><strong>3．しゅくだいは もう できました。</strong> : PR sudah selesai/jadi.</li>
  <li><strong>4．しゅくだいは もう おわりませんでした。</strong> : PR belum selesai.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>すむ (済む)</strong> = selesai/beres. Ini identik dengan <strong>できる</strong> dalam konteks "sudah selesai dikerjakan". <strong>もう すみました = もう できました</strong>.</li>
  <li>Pilihan 1 (mulai) dan 4 (belum selesai) berlawanan. Pilihan 2 (hilang/tidak ada) memiliki nuansa berbeda.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>済む (すむ)</strong> = selesai / beres<br />• <strong>できる</strong> = bisa / selesai<br />• <strong>終わる (おわる)</strong> = berakhir / selesai<br />Ketiganya bisa digunakan untuk menyatakan sesuatu sudah diselesaikan.</blockquote>`,

  "ltw-833": `<p><strong>【Arti Kalimat】</strong><br />テストで こたえを まちがえました。<br /><em>(Saya salah menjawab dalam tes.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．テストで こたえを かきませんでした。</strong> : Saya tidak menuliskan jawaban dalam tes.</li>
  <li><strong>2．テストで こたえが わかりませんでした。</strong> : Saya tidak tahu jawabannya dalam tes.</li>
  <li><strong>3．テストで こたえが あっていました。</strong> : Jawaban saya benar dalam tes.</li>
  <li><strong>4．テストで こたえが ただしく ありませんでした。</strong> : Jawaban saya tidak benar dalam tes.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>まちがえる (間違える)</strong> = salah/keliru. Ini identik dengan <strong>ただしくない (正しくない)</strong> = tidak benar/salah. Pilihan 4 menyatakan jawaban tidak benar, sama artinya dengan menjawab salah.</li>
  <li>Pilihan 3 (あっていた = benar) adalah antonim. Pilihan 1 dan 2 tidak menyatakan "salah" secara langsung.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>間違える (まちがえる)</strong> = salah / keliru = <strong>正しくない (ただしくない)</strong><br />• <strong>合っている (あっている)</strong> = benar / tepat = <strong>正しい (ただしい)</strong></blockquote>`,

  "ltw-834": `<p><strong>【Arti Kalimat】</strong><br />べつに して ください。<br /><em>(Tolong pisahkan / buat terpisah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いっしょに つつんで ください。</strong> : Tolong bungkus bersama.</li>
  <li><strong>2．いっしょに いれないで ください。</strong> : Tolong jangan masukkan bersama.</li>
  <li><strong>3．いっしょに おくって ください。</strong> : Tolong kirim bersama.</li>
  <li><strong>4．いっしょに いれて ください。</strong> : Tolong masukkan bersama.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>べつに する (別にする)</strong> = memisahkan / tidak dijadikan satu. Ini identik dengan <strong>いっしょに いれないで ください</strong> = tolong jangan masukkan bersama (pisahkan).</li>
  <li>Pilihan 1, 3, 4 semuanya menggunakan <strong>いっしょに</strong> (bersama) yang bertentangan dengan "べつに" (terpisah).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>別々に (べつべつに)</strong> = terpisah / masing-masing<br />• <strong>一緒に (いっしょに)</strong> = bersama<br />Contoh: 会計は べつべつで おねがいします = Tolong dibayar terpisah.</blockquote>`,

  "ltw-835": `<p><strong>【Arti Kalimat】</strong><br />この まちは ふべんな ところです。<br /><em>(Kota ini adalah tempat yang tidak nyaman/kurang fasilitas.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ここは にぎやかではありません。</strong> : Di sini tidak ramai.</li>
  <li><strong>2．ここは あんぜんではありません。</strong> : Di sini tidak aman.</li>
  <li><strong>3．ここは しずかではありません。</strong> : Di sini tidak tenang.</li>
  <li><strong>4．ここは べんりではありません。</strong> : Di sini tidak nyaman/tidak ada fasilitas yang memadai.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>ふべん (不便)</strong> = tidak nyaman / kurang fasilitas (antonim dari べんり = nyaman/praktis). Ini identik langsung dengan <strong>べんりではない</strong>.</li>
  <li>Pilihan 1 (tidak ramai), 2 (tidak aman), 3 (tidak tenang) memiliki arti yang berbeda sama sekali.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>便利 (べんり)</strong> = nyaman / praktis / ada fasilitas<br />• <strong>不便 (ふべん)</strong> = tidak nyaman / kurang fasilitas<br />Awalan <strong>不 (ふ)</strong> = menegasikan kata, mirip dengan "tidak" atau "un-" dalam bahasa Indonesia</blockquote>`,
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
