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
  "ltw-1073": `<p><strong>【Arti Kalimat】</strong><br />びょういんに 行ったら、まず （うけつけ）へ 行って ください。<br /><em>(Jika pergi ke rumah sakit, pertama-tama pergi ke resepsionis dulu.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>Jawaban: うけつけ (受付) = resepsionis / loket pendaftaran</strong></li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li><strong>うけつけ (受付)</strong> = resepsionis / loket penerimaan. Di rumah sakit, langkah pertama adalah mendaftar di loket resepsionis sebelum bertemu dokter.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>受付 (うけつけ)</strong> = resepsionis / loket pendaftaran<br />• <strong>受付係 (うけつけがかり)</strong> = petugas resepsionis<br />• <strong>まず</strong> = pertama-tama / langkah pertama</blockquote>`,

  "ltw-1075": `<p><strong>【Arti Kalimat】</strong><br />あねは びょういんで （かんごし）を しています。<br /><em>(Kakak perempuan saya bekerja sebagai perawat di rumah sakit.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かんじゃ</strong> : pasien (患者)</li>
  <li><strong>2．かんごし</strong> : perawat (看護師)</li>
  <li><strong>3．びょうき</strong> : penyakit (病気)</li>
  <li><strong>4．てんいん</strong> : pelayan toko (店員)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>かんごし (看護師)</strong> = perawat. Bekerja di rumah sakit (びょういんで 〜を している) → profesi yang tepat adalah perawat.</li>
  <li>Pilihan 1 (かんじゃ = pasien) bukan profesi/pekerjaan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>看護師 (かんごし)</strong> = perawat (umum, pria/wanita)<br />• <strong>看護婦 (かんごふ)</strong> = perawat wanita (lama/informal)<br />• <strong>医者 (いしゃ)</strong> = dokter</blockquote>`,

  "ltw-1081": `<p><strong>【Arti Kalimat】</strong><br />テストを 出す 前に もういちど （チェックして） ください。<br /><em>(Sebelum mengumpulkan tes, tolong cek sekali lagi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．チェックして</strong> : cek / periksa (check)</li>
  <li><strong>2．かいて</strong> : menulis</li>
  <li><strong>3．えらんで</strong> : memilih</li>
  <li><strong>4．なおって</strong> : sembuh / menjadi benar (intransitif)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>チェックする</strong> = memeriksa / mengecek. Sebelum mengumpulkan lembar tes, memeriksa kembali jawaban adalah tindakan yang paling logis.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>チェックする</strong> = mengecek / memeriksa<br />• <strong>もう一度 (もういちど)</strong> = sekali lagi<br />• <strong>提出する (ていしゅつする)</strong> = mengumpulkan / menyerahkan</blockquote>`,

  "ltw-1083": `<p><strong>【Arti Kalimat】</strong><br />しゅくだいが （すんだら）、あそんでも いいですよ。<br /><em>(Jika PR sudah selesai, boleh bermain.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．すんだら</strong> : jika sudah selesai (済んだら)</li>
  <li><strong>2．みたら</strong> : jika sudah melihat</li>
  <li><strong>3．あったら</strong> : jika ada</li>
  <li><strong>4．しまったら</strong> : jika sudah terlanjur / jika sudah menyimpan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>すむ (済む)</strong> = selesai / beres. "しゅくだいが すんだら" = jika PR sudah selesai. Ini adalah kondisi untuk diperbolehkan bermain.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>済む (すむ)</strong> = selesai / beres (intransitif)<br />• <strong>〜たら</strong> = jika sudah ~ / setelah ~ (kondisional)<br />• <strong>〜てもいい</strong> = boleh ~</blockquote>`,

  "ltw-1084": `<p><strong>【Arti Kalimat】</strong><br />バスを （りようして）、学校へ かよって います。<br /><em>(Saya menggunakan bus untuk pergi ke sekolah setiap hari.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．おりて</strong> : turun dari</li>
  <li><strong>2．のって</strong> : naik</li>
  <li><strong>3．りようして</strong> : menggunakan (利用して)</li>
  <li><strong>4．かえて</strong> : mengganti</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>りようする (利用する)</strong> = menggunakan / memanfaatkan. "バスをりようする" = menggunakan bus (sebagai sarana transportasi). Pilihan 2 (のる = naik) juga bisa, tapi "りようする" lebih formal dan alami dalam konteks ini.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>利用する (りようする)</strong> = menggunakan / memanfaatkan<br />• <strong>通う (かよう)</strong> = pergi rutin / pulang-pergi ke<br />• <strong>バスに乗る (バスにのる)</strong> = naik bus</blockquote>`,

  "ltw-1085": `<p><strong>【Arti Kalimat】</strong><br />パーティーは どこで （おこなわれ）ますか。<br /><em>(Di mana pesta/acara itu akan diadakan?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あられ</strong> : bukan kata yang tepat</li>
  <li><strong>2．おこなわれ</strong> : diadakan / diselenggarakan (行われ — pasif dari 行う)</li>
  <li><strong>3．いかれ</strong> : pergi (bentuk pasif/honorifik)</li>
  <li><strong>4．やれ</strong> : melakukan (bentuk imperatif)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>おこなわれる (行われる)</strong> = diadakan / diselenggarakan (bentuk pasif dari おこなう = menyelenggarakan). "パーティーがおこなわれる" = pesta diadakan/diselenggarakan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>行う (おこなう)</strong> = menyelenggarakan / mengadakan<br />• <strong>行われる (おこなわれる)</strong> = diadakan / diselenggarakan (pasif)<br />• <strong>〜はどこで</strong> = di mana ~</blockquote>`,

  "ltw-1091": `<p><strong>【Arti Kalimat】</strong><br />デパートへ プレゼントを （さがし）に 行って きます。<br /><em>(Saya akan pergi ke department store untuk mencari hadiah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あつめ</strong> : mengumpulkan</li>
  <li><strong>2．うつし</strong> : memindahkan / menyalin</li>
  <li><strong>3．さがし</strong> : mencari (探し)</li>
  <li><strong>4．みつかり</strong> : ditemukan (intransitif)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>さがす (探す)</strong> = mencari. "プレゼントをさがしに行く" = pergi untuk mencari hadiah. Pola 〜に行く = pergi untuk tujuan ~.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>探す (さがす)</strong> = mencari<br />• <strong>〜に行く</strong> = pergi untuk ~ (tujuan)<br />• <strong>見つかる (みつかる)</strong> = ditemukan (intransitif) vs <strong>見つける (みつける)</strong> = menemukan (transitif)</blockquote>`,

  "ltw-1092": `<p><strong>【Arti Kalimat】</strong><br />日本語 （いがい）に えいごが 話せます。<br /><em>(Selain bahasa Jepang, saya bisa berbicara bahasa Inggris.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．いがい</strong> : selain ~ / kecuali ~ (以外)</li>
  <li><strong>2．みまん</strong> : kurang dari ~ (未満)</li>
  <li><strong>3．いない</strong> : dalam ~ / tidak lebih dari ~</li>
  <li><strong>4．いか</strong> : ke bawah / atau kurang (以下)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>いがい (以外)</strong> = selain ~ / kecuali ~. "日本語いがいに" = selain bahasa Jepang. Menyatakan bahwa ada kemampuan lain di luar Jepang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>以外 (いがい)</strong> = selain ~ / kecuali ~<br />• <strong>以上 (いじょう)</strong> = lebih dari / ke atas<br />• <strong>以下 (いか)</strong> = ke bawah / atau kurang<br />• <strong>未満 (みまん)</strong> = kurang dari (tidak termasuk angka tersebut)</blockquote>`,

  "ltw-1093": `<p><strong>【Arti Kalimat】</strong><br />なつやすみは 友だちと かいがいりょこうを （けいかく）しています。<br /><em>(Saya sedang merencanakan perjalanan ke luar negeri bersama teman untuk liburan musim panas.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．けんきゅう</strong> : penelitian (研究)</li>
  <li><strong>2．しょうかい</strong> : memperkenalkan (紹介)</li>
  <li><strong>3．けいかく</strong> : rencana / perencanaan (計画)</li>
  <li><strong>4．けんがく</strong> : kunjungan studi (見学)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>けいかく (計画)</strong> = rencana / merencanakan. "りょこうをけいかくする" = merencanakan perjalanan. Ini adalah penggunaan yang sangat umum.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>計画する (けいかくする)</strong> = merencanakan<br />• <strong>計画 (けいかく)</strong> = rencana / perencanaan<br />• <strong>海外旅行 (かいがいりょこう)</strong> = perjalanan ke luar negeri</blockquote>`,

  "ltw-1094": `<p><strong>【Arti Kalimat】</strong><br />今日は たくさん うんどうしたので、こんばん よく （ねむれる）でしょう。<br /><em>(Hari ini saya banyak berolahraga, jadi malam ini mungkin bisa tidur nyenyak.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．うごける</strong> : bisa bergerak</li>
  <li><strong>2．ねむれる</strong> : bisa tidur (眠れる — potensial dari 眠る)</li>
  <li><strong>3．おきれる</strong> : bisa bangun</li>
  <li><strong>4．つくれる</strong> : bisa membuat</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. Setelah banyak berolahraga (うんどうした), akibatnya adalah bisa tidur nyenyak. <strong>ねむれる (眠れる)</strong> = bisa tidur (bentuk potensial dari ねむる).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>眠れる (ねむれる)</strong> = bisa tidur (bentuk potensial)<br />• <strong>よく眠れる (よくねむれる)</strong> = bisa tidur nyenyak<br />• <strong>運動する (うんどうする)</strong> = berolahraga</blockquote>`,

  "ltw-1095": `<p><strong>【Arti Kalimat】</strong><br />しゅうまつは いつも 電車が （こんで いて）、すわれません。<br /><em>(Di akhir pekan kereta selalu penuh sesak, tidak bisa duduk.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．こんで いて</strong> : karena penuh sesak (込んでいて)</li>
  <li><strong>2．かいて いて</strong> : karena terbuka (tidak masuk akal)</li>
  <li><strong>3．かんで いて</strong> : karena menggigit (tidak masuk akal)</li>
  <li><strong>4．すいて いて</strong> : karena sepi/kosong</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>こむ (込む)</strong> = penuh sesak / padat. Karena kereta padat (こんでいて) → tidak bisa duduk (すわれない). Hubungan sebab-akibat yang logis.</li>
  <li>Pilihan 4 (すいている = sepi/kosong) adalah kebalikannya — jika sepi, malah bisa duduk.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>込む (こむ)</strong> = penuh sesak / padat<br />• <strong>空く (すく)</strong> = sepi / kosong<br />• <strong>〜て、〜</strong> = karena ~ (sebab-akibat)</blockquote>`,

  "ltw-1101": `<p><strong>【Arti Kalimat】</strong><br />にげた どろぼうを けいさつが （つかまえ）ました。<br /><em>(Polisi menangkap pencuri yang melarikan diri.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．みつかり</strong> : ditemukan (intransitif)</li>
  <li><strong>2．つかまえ</strong> : menangkap (捕まえ)</li>
  <li><strong>3．のこり</strong> : tersisa</li>
  <li><strong>4．あつめ</strong> : mengumpulkan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>つかまえる (捕まえる)</strong> = menangkap. Polisi menangkap pencuri yang melarikan diri adalah penggunaan yang paling tepat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>捕まえる (つかまえる)</strong> = menangkap (hewan, penjahat)<br />• <strong>逃げる (にげる)</strong> = melarikan diri<br />• <strong>警察 (けいさつ)</strong> = polisi<br />• <strong>泥棒 (どろぼう)</strong> = pencuri</blockquote>`,

  "ltw-1102": `<p><strong>【Arti Kalimat】</strong><br />今も、せかいの どこかで （せんそう）が おきて いるのは かなしい ことです。<br /><em>(Masih ada perang yang terjadi di suatu tempat di dunia ini, itu adalah hal yang menyedihkan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．けいけん</strong> : pengalaman (経験)</li>
  <li><strong>2．けんぶつ</strong> : melihat-lihat / menonton (見物)</li>
  <li><strong>3．りょこう</strong> : perjalanan (旅行)</li>
  <li><strong>4．せんそう</strong> : perang (戦争)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>せんそう (戦争)</strong> = perang. Konteks "menyedihkan (かなしい)" dan "terjadi di suatu tempat di dunia" menunjukkan hal yang negatif dan serius → perang.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>戦争 (せんそう)</strong> = perang<br />• <strong>平和 (へいわ)</strong> = damai / perdamaian<br />• <strong>起きる (おきる)</strong> = terjadi (untuk kejadian/peristiwa)</blockquote>`,

  "ltw-1103": `<p><strong>【Arti Kalimat】</strong><br />あさから、ずっと じしんの ニュースを （ほうそう） しています。<br /><em>(Sejak pagi, berita gempa terus-menerus disiarkan.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ちゅうい</strong> : perhatian / peringatan (注意)</li>
  <li><strong>2．こしょう</strong> : kerusakan / masalah (故障)</li>
  <li><strong>3．ほうそう</strong> : siaran / penyiaran (放送)</li>
  <li><strong>4．きょうそう</strong> : kompetisi (競争)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>ほうそうする (放送する)</strong> = menyiarkan / broadcast. Berita di TV/radio "disiarkan" (ほうそう). "ニュースをほうそうしている" = sedang menyiarkan berita.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>放送する (ほうそうする)</strong> = menyiarkan<br />• <strong>放送 (ほうそう)</strong> = siaran / penyiaran<br />• <strong>地震 (じしん)</strong> = gempa bumi</blockquote>`,

  "ltw-1104": `<p><strong>【Arti Kalimat】</strong><br />そこの こうさてんで 車と じてんしゃの （じこ）が ありました。<br /><em>(Di persimpangan itu terjadi kecelakaan antara mobil dan sepeda.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ようじ</strong> : urusan / keperluan (用事)</li>
  <li><strong>2．じこ</strong> : kecelakaan (事故)</li>
  <li><strong>3．こと</strong> : hal / kejadian</li>
  <li><strong>4．つごう</strong> : keadaan / jadwal (都合)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>じこ (事故)</strong> = kecelakaan. Tabrakan antara mobil dan sepeda di persimpangan = kecelakaan lalu lintas.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>事故 (じこ)</strong> = kecelakaan<br />• <strong>交通事故 (こうつうじこ)</strong> = kecelakaan lalu lintas<br />• <strong>交差点 (こうさてん)</strong> = persimpangan jalan</blockquote>`,

  "ltw-1111": `<p><strong>【Arti Kalimat】</strong><br />わたしは （ショッピング）が すきで、よく デパートへ 行きます。<br /><em>(Saya suka berbelanja, jadi sering pergi ke department store.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ショッピング</strong> : berbelanja (shopping)</li>
  <li><strong>2．タイプ</strong> : tipe / mengetik</li>
  <li><strong>3．ホーム</strong> : peron / rumah (home/platform)</li>
  <li><strong>4．マラソン</strong> : maraton</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>ショッピング</strong> = belanja. Suka belanja → sering ke department store (デパート). Hubungan yang sangat logis dan alami.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>ショッピング</strong> = belanja / shopping<br />• <strong>ショッピングをする / ショッピングに行く</strong> = berbelanja<br />• <strong>デパート</strong> = department store</blockquote>`,

  "ltw-1112": `<p><strong>【Arti Kalimat】</strong><br />さむい 日は （てぶくろ）や マフラーを つかいます。<br /><em>(Hari yang dingin, saya menggunakan sarung tangan dan syal.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．かさ</strong> : payung (傘)</li>
  <li><strong>2．どうぐ</strong> : alat / peralatan (道具)</li>
  <li><strong>3．てぶくろ</strong> : sarung tangan (手袋)</li>
  <li><strong>4．こおり</strong> : es batu (氷)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>てぶくろ (手袋)</strong> = sarung tangan. Digunakan bersama マフラー (syal/muffler) pada hari dingin — keduanya adalah aksesori musim dingin yang sangat umum.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>手袋 (てぶくろ)</strong> = sarung tangan<br />• <strong>マフラー</strong> = syal / muffler<br />• <strong>コート</strong> = mantel / jaket musim dingin</blockquote>`,

  "ltw-1113": `<p><strong>【Arti Kalimat】</strong><br />この コートは （うら）も きれいな いろですよ。<br /><em>(Mantel ini bahkan bagian dalamnya pun berwarna cantik.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．うら</strong> : bagian dalam / sisi belakang (裏)</li>
  <li><strong>2．おく</strong> : bagian dalam yang jauh (奥)</li>
  <li><strong>3．うえ</strong> : bagian atas (上)</li>
  <li><strong>4．そと</strong> : bagian luar (外)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1</strong>. <strong>うら (裏)</strong> = bagian dalam / sisi balik. "コートのうら" = bagian dalam mantel (lining/pelapis). Pujian bahwa bahkan bagian dalam pun cantik.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>裏 (うら)</strong> = bagian dalam / sisi balik<br />• <strong>表 (おもて)</strong> = bagian luar / sisi depan<br />• Untuk pakaian: うら = lapisan dalam</blockquote>`,

  "ltw-1114": `<p><strong>【Arti Kalimat】</strong><br />なつに うみで つかう （サンダル）が ほしいです。<br /><em>(Saya ingin sandal untuk digunakan di pantai saat musim panas.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．セーター</strong> : sweater</li>
  <li><strong>2．サンダル</strong> : sandal</li>
  <li><strong>3．ボタン</strong> : kancing</li>
  <li><strong>4．ベルト</strong> : ikat pinggang / belt</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>サンダル</strong> = sandal. Untuk digunakan di pantai (うみ) saat musim panas (なつ) → sandal adalah pilihan yang paling tepat dan alami.</li>
  <li>Pilihan 1 (セーター = sweater) digunakan saat dingin, bukan panas.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>サンダル</strong> = sandal<br />• <strong>海 (うみ)</strong> = laut / pantai<br />• <strong>夏 (なつ)</strong> = musim panas</blockquote>`,

  "ltw-1115": `<p><strong>【Arti Kalimat】</strong><br />毎年 びょういんで からだを （しらべて） もらって います。<br /><em>(Setiap tahun saya memeriksakan kondisi fisik di rumah sakit.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．みせて</strong> : memperlihatkan</li>
  <li><strong>2．おしえて</strong> : memberitahu / mengajarkan</li>
  <li><strong>3．しらべて</strong> : memeriksa / menyelidiki (調べて)</li>
  <li><strong>4．なおって</strong> : sembuh / menjadi baik (intransitif)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>しらべる (調べる)</strong> = memeriksa / menyelidiki. "からだをしらべてもらう" = memeriksakan tubuh (ke dokter). Ini adalah ungkapan untuk medical check-up tahunan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>調べる (しらべる)</strong> = memeriksa / menyelidiki<br />• <strong>〜てもらう</strong> = meminta orang lain melakukan ~ untuk kita<br />• <strong>健康診断 (けんこうしんだん)</strong> = pemeriksaan kesehatan</blockquote>`,

  "ltw-26149": `<p><strong>【Penggunaan Kata】</strong><br />たいせつ (大切)<br /><em>(Penting / berharga / menjaga dengan baik)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．雨が たくさん ふって、たいせつでした。</strong> : Salah — たいせつ tidak digunakan untuk cuaca.</li>
  <li><strong>2．母に もらった ネックレスを たいせつ に して います。</strong> : Saya menjaga kalung pemberian ibu dengan baik. ✓</li>
  <li><strong>3．この きかいの つかいかたを たいせつ して ください。</strong> : Salah — pola yang tidak tepat.</li>
  <li><strong>4．たいせつ で ファッションの べんきょうを したいです。</strong> : Salah — bukan penggunaan yang tepat.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2</strong>. <strong>たいせつにする (大切にする)</strong> = menjaga dengan baik / menghargai. "ネックレスをたいせつにする" = menjaga kalung dengan baik. Pola ini sangat umum untuk menyatakan rasa menghargai benda berharga.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>大切にする (たいせつにする)</strong> = menjaga dengan baik / menghargai<br />• <strong>大切な (たいせつな)</strong> = penting / berharga (な形容詞)<br />• Sinonim: <strong>大事にする (だいじにする)</strong></blockquote>`,

  "ltw-26150": `<p><strong>【Penggunaan Kata】</strong><br />しんぱい (心配)<br /><em>(Khawatir / rasa cemas)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．パーティーが はじまる前に しんぱい を して おさけを 飲みました。</strong> : Salah — tidak alami minum alkohol karena khawatir sebelum pesta.</li>
  <li><strong>2．しけんに しんぱい して、大学に 行けませんでした。</strong> : Salah — logika tidak tepat.</li>
  <li><strong>3．子どもから れんらくが なくて しんぱい です。</strong> : Tidak ada kabar dari anak, saya khawatir. ✓</li>
  <li><strong>4．おなかが すいて いたので、ラーメンを しんぱい も 食べました。</strong> : Salah — しんぱい tidak digunakan seperti ini.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>しんぱいです</strong> = (saya) khawatir. Tidak ada kabar dari anak → merasa khawatir. Ini adalah penggunaan yang paling alami dan tepat.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>心配する (しんぱいする)</strong> = khawatir<br />• <strong>心配です (しんぱいです)</strong> = saya khawatir<br />• Konteks: ketidakpastian/ketidaktahuan → menimbulkan kekhawatiran</blockquote>`,

  "ltw-26151": `<p><strong>【Penggunaan Kata】</strong><br />もちろん<br /><em>(Tentu saja / sudah pasti)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．「ありがとうございます。」「もちろん！」</strong> : Salah — "もちろん" tidak digunakan sebagai respons terima kasih.</li>
  <li><strong>2．「ぜんぶで 二千五百円で ございます。」「もちろん、五千円 出します。」</strong> : Salah — "もちろん" tidak tepat di sini.</li>
  <li><strong>3．「この本、買った？」「もちろん！このさっか、大すきなんだ！」</strong> : Tentu saja beli! Saya sangat suka penulis ini! ✓</li>
  <li><strong>4．「そろそろ しつれいします。」「気を つけて、もちろん。」</strong> : Salah — tidak alami.</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3</strong>. <strong>もちろん</strong> = tentu saja / sudah pasti. Digunakan sebagai respons afirmatif yang kuat: "Tentu saja sudah beli — saya suka penulis ini!" Nuansanya adalah sesuatu yang sudah jelas / tidak perlu dipertanyakan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>もちろん</strong> = tentu saja / sudah pasti<br />• Digunakan untuk menegaskan sesuatu yang sudah jelas<br />• Juga dipakai sebagai jawaban afirmatif kuat: "Tentu saja!"</blockquote>`,

  "ltw-26153": `<p><strong>【Penggunaan Kata】</strong><br />かならず (必ず)<br /><em>(Pasti / selalu / tanpa gagal)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．あの人は、かならず いしゃには なれない でしょう。</strong> : Salah — かならず + negatif = "pasti tidak bisa" tapi konteks tidak tepat.</li>
  <li><strong>2．バスが なかなか 来ません。かならず みちが こんで いる かもしれません。</strong> : Salah — かならず tidak cocok dengan "mungkin".</li>
  <li><strong>3．おいしいですよ。かならず 食べて みてください。</strong> : Salah — agak tidak alami.</li>
  <li><strong>4．あしたは かならず きょうかしょを もって きて ください。</strong> : Besok pasti bawa buku teks ya. ✓</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4</strong>. <strong>かならず (必ず)</strong> = pasti / selalu / tanpa gagal. Digunakan untuk instruksi yang harus dilakukan tanpa pengecualian: "Besok PASTI bawa buku teks." Cocok untuk kalimat perintah/instruksi tegas.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />• <strong>必ず (かならず)</strong> = pasti / selalu / tanpa gagal<br />• Digunakan untuk instruksi/perintah yang wajib: "かならず〜してください"<br />• Bedakan: <strong>きっと</strong> = pasti (prediksi) vs <strong>かならず</strong> = pasti (instruksi/kebiasaan)</blockquote>`,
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
