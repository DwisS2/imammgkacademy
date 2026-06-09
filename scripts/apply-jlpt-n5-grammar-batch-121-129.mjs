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
  "ltw-761": `<p><strong>【Arti Kalimat】</strong><br />フランスへ りょうり を ならい に 行 きます。<br /><em>(Saya pergi ke Prancis untuk belajar memasak.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ならい</strong> : belajar [bentuk masu tanpa masu dari narau] (kata yang tepat)</li>
  <li><strong>2．に</strong> : untuk [penanda tujuan pergi]</li>
  <li><strong>3．りょうり</strong> : masakan / memasak</li>
  <li><strong>4．を</strong> : penanda objek langsung</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (ならい)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Furansu he ryōri <strong>o (4)</strong> <strong>narai (1)</strong> <strong>ni (2)</strong> ikimasu.</em> (フランスへ りょうり を ならい に 行 きます。)</li>
      <li>Pola tata bahasa menyatakan tujuan pergi: <strong>[Kata Kerja bentuk masu (buang masu)] + に + 行く</strong>.</li>
      <li>習う (ならう - narau / belajar) -> **ならい** + **に** + **行きます**.</li>
      <li>Mempelajari masakan: **りょうりを 習う (belajar memasak)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>ならい (narai)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Rumus menyatakan tujuan perpindahan gerakan:<br />• <strong>[Kata Benda Kegiatan] + に + 行く</strong>. Contoh: 旅行に行きます (Pergi berlibur).<br />• <strong>[Kata Kerja bentuk masu (buang masu)] + に + 行く</strong>. Contoh: 買いに行きます (Pergi untuk membeli).</blockquote>`,

  "ltw-762": `<p><strong>【Arti Kalimat】</strong><br />この 漢字 の 読 み 方 を おしえて ください。<br /><em>(Tolong ajarkan cara membaca kanji ini.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．の</strong> : penghubung kata benda</li>
  <li><strong>2．読 み</strong> : membaca [bentuk masu tanpa masu]</li>
  <li><strong>3．を</strong> : penanda objek langsung</li>
  <li><strong>4．方</strong> : cara (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (方)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Kono kanji <strong>no (1)</strong> <strong>yomi (2)</strong> <strong>kata (4)</strong> <strong>o (3)</strong> oshiete kudasai.</em> (この 漢字 の 読 み 方 を おしえて ください。)</li>
      <li>Pola tata bahasa menyatakan cara melakukan sesuatu: <strong>[Kata Kerja bentuk masu (buang masu)] + 方 (かた - kata)</strong> yang berarti "cara...".</li>
      <li>読む (membaca) -> **読み** + **方** = **読み方 (cara membaca)**.</li>
      <li>Menghubungkan kata benda: **漢字の読み方 (cara membaca kanji)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>方 (kata)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola menyatakan "cara melakukan" N5:<br />• <strong>[KK bentuk masu (buang masu)] + 方 (かた)</strong>.<br />• Contoh: 食べ方 (cara makan), 書き方 (cara menulis), 作り方 (cara membuat).</li>
</ul>`,

  "ltw-763": `<p><strong>【Arti Kalimat】</strong><br />日本 へ 来 て 日本語 の べんきょう を はじめました。<br /><em>(Setelah datang ke Jepang, saya mulai belajar bahasa Jepang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．日本語</strong> : bahasa Jepang</li>
  <li><strong>2．べんきょう</strong> : belajar</li>
  <li><strong>3．の</strong> : penghubung kata benda (kata yang tepat)</li>
  <li><strong>4．来 て</strong> : datang [bentuk Te dari kuru]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (の)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Nihon he <strong>kite (4)</strong> <strong>nihongo (1)</strong> <strong>no (3)</strong> <strong>benkyō (2)</strong> o hajimemashita.</em> (日本 へ 来 て 日本語 の べんきょう を はじめました。)</li>
      <li>Menyatakan urutan peristiwa kronologis: **日本へ来て (datang ke Jepang, lalu...)**.</li>
      <li>Menghubungkan dua kata benda: **日本語 (bahasa Jepang)** dan **べんきょう (belajar)** menggunakan partikel **の (no)** -> **日本語のべんきょう (belajar bahasa Jepang)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>の (no)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Menggabungkan kata benda subjek pelajaran/keahlian:<br />• <strong>[Nama Subjek] + の + 勉強 / 練習 / 授業</strong>.<br />• Contoh: 英語の授業 (Pelajaran bahasa Inggris), ピアノの練習 (Latihan piano).</blockquote>`,

  "ltw-764": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Apa yang Anda lakukan di Osaka?"</em><br />B: <em>"Saya bertemu teman, makan bersama, lalu setelah itu pergi ke taman bermain."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ゆうえんち</strong> : taman bermain</li>
  <li><strong>2．しょくじして</strong> : makan bersama [bentuk Te dari shokuji suru]</li>
  <li><strong>3．会 って</strong> : bertemu [bentuk Te dari au]</li>
  <li><strong>4．それから</strong> : setelah itu / lalu (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (それから)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Tomodachi ni <strong>atte (3)</strong> <strong>shokujishite (2)</strong> <strong>sorekara (4)</strong> <strong>yūenchi (1)</strong> he ikimashita.</em> (友 だちに 、 会 って しょくじして それから ゆうえんち へ 行 きました。)</li>
      <li>Rangkaian tindakan berturut-turut dihubungkan dengan kata kerja bentuk-Te: **会って (bertemu, lalu...)** -> **しょくじして (makan, lalu...)**.</li>
      <li>Kata penghubung antar-kalimat selanjutnya untuk menunjukkan urutan kronologi adalah <strong>それから (sore kara - setelah itu/lalu)</strong>.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>それから (sore kara)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Penggunaan kata hubung urutan **それから**:<br />• Digunakan untuk menambahkan aktivitas baru setelah serangkaian aktivitas sebelumnya selesai dilakukan secara berurutan.</blockquote>`,

  "ltw-765": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Masakan seperti apa yang bisa Anda buat?"</em><br />B: <em>"Tempura."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．こと</strong> : hal / nominalisasi klausa (kata yang tepat)</li>
  <li><strong>2．りょうりを</strong> : masakan [diikuti partikel objek]</li>
  <li><strong>3．作 る</strong> : membuat / memasak [bentuk kamus]</li>
  <li><strong>4．が</strong> : penanda subjek kemampuan</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (こと)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>A: "Denna <strong>ryōri o (2)</strong> <strong>tsukuru (3)</strong> <strong>koto (1)</strong> <strong>ga (4)</strong> dekimasu ka."</em> (どんな りょうりを 作 る こと が できますか。)</li>
      <li>Pola menyatakan kemampuan melakukan aktivitas kata kerja: <strong>[Kata Kerja bentuk Kamus] + ことが できます</strong>.</li>
      <li>Membuat masakan: **りょうりを作る (ryōri o tsukuru)**. Bentuk nominalisasinya adalah **りょうりを作ること (hal membuat masakan)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>こと (koto)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Struktur kalimat kemampuan yang berobjek kata benda:<br />• Benda biasa: [Kata Benda] + ができます. Contoh: 運転ができます (Bisa menyetir).<br />• Klausa kerja: <strong>[KK bentuk Kamus] + ことが できます</strong>. Contoh: 車を運転することができます (Bisa menyetir mobil).</blockquote>`,

  "ltw-771": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Kue yang diberikan oleh sdr. Tanaka ada di mana?"</em><br />B: <em>"Ada di atas meja itu lho."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．に</strong> : kepada / oleh [penanda pemberi]</li>
  <li><strong>2．ケーキ</strong> : kue (kata yang tepat)</li>
  <li><strong>3．は</strong> : penanda topik utama</li>
  <li><strong>4．もらった</strong> : telah menerima / diberi</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (ケーキ)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>A: "Tanaka-san <strong>ni (1)</strong> <strong>moratta (4)</strong> <strong>kēki (2)</strong> <strong>wa (3)</strong> doko ni arimasu ka."</em> (田中 さん に もらった ケーキ は どこに ありますか。)</li>
      <li>Pola menerima barang dari orang lain: **[Orang] + に / から + もらう (menerima dari [Orang])**. Jadi: **田中さんにもらった (yang diterima dari sdr. Tanaka)**.</li>
      <li>Frasa tersebut menerangkan kata benda **ケーキ (kue)** -> **田中さんにもらったケーキ (kue yang diterima dari sdr. Tanaka)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>ケーキ (kēki)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pola relatif menerima pemberian:<br />• <strong>[Pemberi] + に / から + もらった + [Kata Benda]</strong> = [KB] yang saya dapatkan/terima dari [Pemberi].<br />• Contoh: 先生にもらった本 (Buku yang diberikan oleh guru).</blockquote>`,

  "ltw-772": `<p><strong>【Arti Kalimat】</strong><br />Yamashita: <em>"Min, pekerjaan seperti apa yang ingin Anda lakukan?"</em><br />Min: <em>"Saya ingin melakukan pekerjaan yang menggunakan bahasa Jepang."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．日本語</strong> : bahasa Jepang</li>
  <li><strong>2．しごと</strong> : pekerjaan</li>
  <li><strong>3．つかう</strong> : menggunakan [bentuk kamus] (kata yang tepat)</li>
  <li><strong>4．を</strong> : penanda objek langsung</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (つかう)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Watashi wa nihongo <strong>o (4)</strong> <strong>tsukau (3)</strong> <strong>shigoto (2)</strong> o shitai desu.</em> (わたしは 日本語 を つかう しごと を したいです。)</li>
      <li>Anak kalimat relatif menerangkan kata benda pekerjaan (**しごと**): **日本語を使う (menggunakan bahasa Jepang)**.</li>
      <li>Kata kerja bentuk biasa non-lampau **使う (つかう - tsukau)** diletakkan langsung sebelum kata benda yang diterangkan.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>つかう (tsukau)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Modifikasi kata benda dengan klausa kata kerja biasa:<br />• <strong>[Objek] + を + [KK Kamus] + [Kata Benda Utama]</strong>.<br />• Contoh: 英語を話す人 (Orang yang berbicara bahasa Inggris).</blockquote>`,

  "ltw-773": `<p><strong>【Arti Kalimat】</strong><br />A: <em>"Apakah Anda sudah makan siang?"</em><br />B: <em>"Tidak. Tadi tidak ada waktu untuk makan."</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．ありません</strong> : tidak ada</li>
  <li><strong>2．時間</strong> : waktu</li>
  <li><strong>3．食 べる</strong> : makan [bentuk kamus]</li>
  <li><strong>4．が</strong> : penanda subjek keberadaan (kata yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (が)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Iie, <strong>taberu (3)</strong> <strong>jikan (2)</strong> <strong>ga (4)</strong> <strong>arimasen (1)</strong> deshita.</em> (いいえ。 食 べる 時間 が ありません でした。)</li>
      <li>Menerangkan waktu makan: **食べる 時間 (waktu untuk makan)**.</li>
      <li>Menyatakan kepemilikan/keberadaan waktu: **時間があります (ada waktu)** / **時間がありません (tidak ada waktu)**. Partikel penanda subjek yang digunakan adalah **が (ga)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>が (ga)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Menyatakan "waktu untuk [melakukan aktivitas]":<br />• <strong>[KK bentuk Kamus] + 時間</strong>. Contoh: 勉強する時間 (Waktu untuk belajar), 寝る時間 (Waktu untuk tidur).</li>
</ul>`,

  "ltw-775": `<p><strong>【Arti Kalimat】</strong><br />国 へ 帰 った とき 友 だち と りょこうを します。<br /><em>(Saat pulang ke negara asal, saya berwisata dengan teman.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．帰 った</strong> : telah pulang [bentuk lampau biasa]</li>
  <li><strong>2．とき</strong> : saat / ketika (kata yang tepat)</li>
  <li><strong>3．友 だち</strong> : teman</li>
  <li><strong>4．へ</strong> : ke arah [penanda tujuan perpindahan]</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (とき)</strong>.
    <ul>
      <li>Susunan kalimat yang tepat adalah: <em>Kuni <strong>he (4)</strong> <strong>kaetta (1)</strong> <strong>toki (2)</strong> <strong>tomodachi (3)</strong> to ryokō o shimasu.</em> (国 へ 帰 った とき 友 だち と りょこうを します。)</li>
      <li>Pola tata bahasa menyatakan waktu: **[KK bentuk lampau-Ta] + とき (saat...)** -> **帰ったとき (saat sudah pulang)**.</li>
      <li>Melakukan aktivitas bersama teman: **友だち と (bersama teman)**.</li>
      <li>Letak tanda bintang berada di posisi kata ketiga, yaitu <strong>とき (とき)</strong>.</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perbedaan partikel penyerta **と** dan **に**:<br />• <strong>[Orang] + と + KK</strong> = Melakukan tindakan bersama [Orang]. Contoh: 友達と旅行する (Wisata bersama teman).<br />• <strong>[Orang] + に + 会う/電話する</strong> = Melakukan tindakan tertuju pada [Orang]. Contoh: 友達に会う (Bertemu teman).</blockquote>`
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
