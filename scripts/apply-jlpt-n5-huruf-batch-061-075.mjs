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
  "ltw-461": `<p><strong>【Arti Kalimat】</strong><br />佐藤 さんは せが たかい ですね。<br /><em>(Sdr. Sato memiliki tinggi badan yang tinggi ya.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．高い</strong> : tinggi / mahal (kanji yang tepat)</li>
  <li><strong>2．長い</strong> : panjang (Kanji: 長い - *nagai*)</li>
  <li><strong>3．低い</strong> : rendah (Kanji: 低い - *hikui*)</li>
  <li><strong>4．黒い</strong> : hitam (Kanji: 黒い - *kuroi*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (高い)</strong>. Kata sifat-i <strong>たかい (takai)</strong> dalam konteks **背が高い (se ga takai - tinggi badan)** ditulis dengan kanji <strong>高</strong>.</li>
  <li>Pilihan 3 **低い (低い - hikui)** adalah antonimnya (pendek/rendah), namun soal meminta pencocokan kanji untuk bunyi pembacaan **たかい (takai)**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Dalam bahasa Jepang, frasa "tinggi badan" dibentuk oleh:<br />• 背 (せ - se) = punggung / tinggi badan.<br />• <strong>背が高い (せがたかい - se ga takai)</strong> = tinggi badan yang tinggi (jangkung).</blockquote>`,

  "ltw-462": `<p><strong>【Arti Kalimat】</strong><br />かぎは いりぐち の ひだりに あります。<br /><em>(Kunci ada di sebelah kiri pintu masuk.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．人口</strong> : populasi penduduk (Kanji: 人口 - *jinkou*)</li>
  <li><strong>2．出口</strong> : pintu keluar (Kanji: 出口 - *deguchi*)</li>
  <li><strong>3．前口</strong> : salah</li>
  <li><strong>4．入口</strong> : pintu masuk (kanji yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (入口)</strong>. Kata <strong>いりぐち (iriguchi - pintu masuk)</strong> ditulis dengan gabungan kanji:
    <ul>
      <li><strong>入 (masuk)</strong> dibaca secara kunyomi sebagai <strong>いり (iri)</strong>.</li>
      <li><strong>口 (mulut/lubang)</strong> dibaca secara kunyomi ber-rendaku (bunyi tebal) sebagai <strong>ぐち (guchi)</strong>.</li>
    </ul>
  </li>
  <li>Pilihan 2 **出口 (でぐち - deguchi)** adalah pintu keluar (lawan kata dari pintu masuk).</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kuasai sepasang pintu navigasi tempat umum berikut:<br />• <strong>入口 (いりぐち - iriguchi)</strong> = pintu masuk.<br />• 出口 (でぐち - deguchi) = pintu keluar.</blockquote>`,

  "ltw-463": `<p><strong>【Arti Kalimat】</strong><br />山田 さんは あし が ながいです。<br /><em>(Sdr. Yamada memiliki kaki yang panjang.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．手</strong> : tangan (Kanji: 手 - *te*)</li>
  <li><strong>2．足</strong> : kaki (kanji yang tepat)</li>
  <li><strong>3．目</strong> : mata (Kanji: 目 - *me*)</li>
  <li><strong>4．耳</strong> : telinga (Kanji: 耳 - *mimi*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (足)</strong>. Kosakata bagian tubuh <strong>あし (ashi - kaki)</strong> ditulis dengan kanji <strong>足</strong>.</li>
  <li>Pilihan lainnya merupakan kanji piktograf organ tubuh dasar N5 yang sangat sering diujikan.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>足 (kaki)</strong> menggambarkan bentuk lutut (bagian atas 口) dan kaki bagian bawah yang melangkah lurus ke bawah.</blockquote>`,

  "ltw-464": `<p><strong>【Arti Kalimat】</strong><br />あの おんなのひと は だれですか。<br /><em>(Siapakah wanita itu?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．女の人</strong> : wanita / perempuan dewasa (kanji yang tepat)</li>
  <li><strong>2．女の子</strong> : anak perempuan (Kanji: 女の子)</li>
  <li><strong>3．男の人</strong> : pria / laki-laki dewasa (Kanji: 男の人)</li>
  <li><strong>4．男の子</strong> : anak laki-laki (Kanji: 男の子)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (女の人)</strong>. Kata <strong>おんなのひと (onnanohito - wanita dewasa)</strong> terdiri atas:
    <ul>
      <li><strong>女 (wanita)</strong> = おんな (onna).</li>
      <li>Partikel **の (no)**.</li>
      <li><strong>人 (orang)</strong> = ひと (hito).</li>
    </ul>
  </li>
  <li>Pilihan 3 **男の人 (おとこのひと - otokonohito)** berarti pria dewasa.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perhatikan padanan gender dan tingkatan usia dalam bahasa Jepang:<br />• Dewasa: <strong>女の人 (onnanohito)</strong> / 男の人 (otokonohito)<br />• Anak-anak: 女の子 (onnanoko) / 男の子 (otokonoko)</blockquote>`,

  "ltw-465": `<p><strong>【Arti Kalimat】</strong><br />わたしの すんで いる まちは みせ が すくないです。<br /><em>(Kota tempat tinggal saya tokonya sedikit.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．居</strong> : tinggal / ada (Kanji: 居る - *iru*)</li>
  <li><strong>2．庁</strong> : kantor dinas / badan (Kanji: 庁 - *chou*)</li>
  <li><strong>3．店</strong> : toko (kanji yang tepat)</li>
  <li><strong>4．病</strong> : sakit (Kanji: 病 - *byou*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (店)</strong>. Kata benda <strong>みせ (mise - toko)</strong> ditulis menggunakan kanji <strong>店</strong>.</li>
  <li>Semua pilihan memiliki radikal penutup atap sisi luar (广 - madare) yang mirip. Perlu kejelian visual melihat komponen bagian dalam kanji untuk membedakan artinya.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>店 (toko)</strong> memiliki komponen luar 广 (atap bangunan) dan bagian dalam berupa 占 (meramal/menempati ruang), yang mengindikasikan tempat/toko untuk berniaga.</blockquote>`,

  "ltw-471": `<p><strong>【Arti Kalimat】</strong><br />わたしは すぽーつ が すきです。<br /><em>(Saya suka olahraga.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．スポーシ</strong> : salah (jebakan huruf Katakana シ 'shi' yang mirip dengan ツ 'tsu')</li>
  <li><strong>2．スポーツ</strong> : olahraga (bacaan katakana yang tepat)</li>
  <li><strong>3．ヌポーシ</strong> : salah</li>
  <li><strong>4．ヌポーツ</strong> : salah (jebakan huruf Katakana ヌ 'nu' yang mirip dengan ス 'su')</li>
  <li><strong>5．スポーツ</strong> : (duplikasi pilihan di atas)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (スポーツ)</strong>. Kata serapan bahasa Inggris **"Sports"** ditulis dalam Katakana sebagai <strong>スポーツ (supootsu)</strong>.</li>
  <li>Pengecoh menguji perbedaan visual katakana yang sangat mirip:
    <ul>
      <li><strong>ス (su)</strong> vs ヌ (nu)</li>
      <li><strong>ツ (tsu - garis goresan menyamping/ke bawah)</strong> vs シ (shi - garis goresan tegak ke atas)</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Trik membedakan Katakana シ (shi) dan ツ (tsu):<br />• <strong>シ (shi)</strong>: digambar dari bawah ke atas (kemiringan landai).<br />• <strong>ツ (tsu)</strong>: digambar dari atas ke bawah (kemiringan lebih curam).</blockquote>`,

  "ltw-472": `<p><strong>【Arti Kalimat】</strong><br />ともだちと でんわで はなしました。<br /><em>(Saya sudah berbicara dengan teman melalui telepon.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．話しました</strong> : berbicara (kanji yang tepat)</li>
  <li><strong>2．読しました</strong> : salah (Kanji 読 berarti membaca - *yomu*)</li>
  <li><strong>3．言しました</strong> : salah (Kanji 言 berarti berkata - *iu*)</li>
  <li><strong>4．語しました</strong> : salah (Kanji 語 berarti bahasa - *go/kataru*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (話しました)</strong>. Kata kerja bentuk lampau <strong>はなしました (hanashimashita - berbicara)</strong> berasal dari kata dasar **話す (はなす - hanasu)** yang ditulis dengan kanji <strong>話</strong>.</li>
  <li>Seluruh pilihan jawaban menggunakan radikal wicara (言 - gonben) di sebelah kiri, sehingga Anda harus mengenali komponen sisi kanannya secara teliti.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Sisi kanan kanji <strong>話 (berbicara)</strong> adalah 舌 yang berarti **lidah**, mengindikasikan aktivitas menggerakkan lidah untuk bercakap-cakap.</blockquote>`,

  "ltw-473": `<p><strong>【Arti Kalimat】</strong><br />すーぱー で やさいを かいました。<br /><em>(Saya membeli sayur di supermarket.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．スーポー</strong> : salah</li>
  <li><strong>2．スーハー</strong> : salah</li>
  <li><strong>3．スーパー</strong> : supermarket (bacaan katakana yang tepat)</li>
  <li><strong>4．ヌーパー</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (スーパー)</strong>. Kata serapan bahasa Inggris **"Super"** ditulis menggunakan katakana <strong>スーパー (suupaa)</strong>.</li>
  <li>Pilihan lainnya menggunakan modifikasi suku kata katakana untuk membingungkan pembelajar pemula, misalnya mengganti huruf **ス (su)** dengan **ヌ (nu)** atau **パ (pa)** dengan **ハ (ha) / ポ (po)**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Tanda strip panjang **ー (chouonpu)** dalam penulisan katakana berfungsi memperpanjang bunyi vokal sebelumnya. Penulisan yang benar adalah <strong>スーパー</strong>, bukan スパ.</blockquote>`,

  "ltw-474": `<p><strong>【Arti Kalimat】</strong><br />まいにち がっこうへ いきます。<br /><em>(Setiap hari saya pergi ke sekolah.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．母日</strong> : salah (jebakan kanji 母 'haha' yang mirip dengan 毎 'mai')</li>
  <li><strong>2．毎日</strong> : setiap hari (kanji yang tepat)</li>
  <li><strong>3．毎目</strong> : salah (jebakan kanji 目 'me' yang mirip dengan 日 'nichi')</li>
  <li><strong>4．母目</strong> : salah</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (毎日)</strong>. Kata **まいにち (mainichi - setiap hari)** ditulis menggunakan kanji <strong>毎日</strong>.
    <ul>
      <li><strong>毎 (setiap)</strong> = まい (mai).</li>
      <li><strong>日 (hari)</strong> = にち (nichi).</li>
    </ul>
  </li>
  <li>Pengecoh menggunakan kemiripan coretan antara **毎** dan **母 (ibu)**, serta **日 (hari/matahari)** dan **目 (mata)**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Perhatikan perbedaan detail coretan kanji berikut:<br />• <strong>日 (nichi/hari)</strong> memiliki 1 garis horizontal di dalam kotak.<br />• 目 (me/mata) memiliki 2 garis horizontal di dalam kotak.</blockquote>`,

  "ltw-475": `<p><strong>【Arti Kalimat】</strong><br />にほんから わたしの くにまで ひこうきで ４じかん です。<br /><em>(Dari Jepang sampai negara saya naik pesawat memakan waktu 4 jam.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．４寺問</strong> : salah</li>
  <li><strong>2．４寺間</strong> : salah (jebakan kanji 寺 'kuil' yang mirip dengan 時 'jam')</li>
  <li><strong>3．４時問</strong> : salah (jebakan kanji 問 'pertanyaan' yang mirip dengan 間 'durasi')</li>
  <li><strong>4．４時間</strong> : 4 jam (kanji yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (４時間)</strong>. Kata **よじかん (yojikan - durasi 4 jam)** ditulis dengan kanji <strong>時間</strong>.
    <ul>
      <li><strong>時 (waktu/jam)</strong> = じ (ji).</li>
      <li><strong>間 (jangka/antara)</strong> = かん (kan).</li>
    </ul>
  </li>
  <li>Pilihan lainnya menggunakan kanji berpenampilan sangat mirip (homolog visual) seperti **寺 (kuil)** dan **問 (soal/pertanyaan)**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Untuk menyatakan **durasi/jangka waktu jam**, wajib menggunakan gabungan kanji <strong>時間 (じかん - jikan)</strong>, bukan hanya 時 (じ - ji) saja.</blockquote>`,

  "ltw-481": `<p><strong>【Arti Kalimat】</strong><br />まいばん ラジオを ききます。<br /><em>(Setiap malam saya mendengarkan radio.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．話きます</strong> : salah</li>
  <li><strong>2．語きます</strong> : salah</li>
  <li><strong>3．言きます</strong> : salah</li>
  <li><strong>4．聞きます</strong> : mendengar / mendengarkan (kanji yang tepat)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>4 (聞きます)</strong>. Kata kerja <strong>ききます (kikimasu - mendengar)</strong> ditulis dengan kanji <strong>聞</strong>.</li>
  <li>Pilihan lainnya menggunakan kanji ber-radikal wicara (言) yang tidak berpasangan dengan okurigana **きます**.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Meskipun kata kerja <strong>聞く (きく - kiku)</strong> dan **効く (きく - berkhasiat/manjur)** dilafalkan sama, untuk aktivitas sensorik mendengar mutlak memakai kanji <strong>聞</strong>.</blockquote>`,

  "ltw-482": `<p><strong>【Arti Kalimat】</strong><br />えきまで たくしー で いきましょう。<br /><em>(Mari kita pergi ke stasiun naik taksi.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．クタツー</strong> : salah</li>
  <li><strong>2．クタシー</strong> : salah</li>
  <li><strong>3．タクシー</strong> : taksi (bacaan katakana yang tepat)</li>
  <li><strong>4．タクツー</strong> : salah (jebakan huruf シ 'shi' menjadi ツ 'tsu')</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>3 (タクシー)</strong>. Kata serapan **"Taxi"** ditulis menggunakan katakana <strong>タクシー (takushii)</strong>.</li>
  <li>Pengecoh didominasi oleh penukaran katakana yang mirip secara penulisan:
    <ul>
      <li><strong>タ (ta)</strong> vs ク (ku) [goresan bawah]</li>
      <li><strong>シ (shi)</strong> vs ツ (tsu)</li>
    </ul>
  </li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Bedakan cara penulisan Katakana **タ (ta)** dan **ク (ku)**:<br />• <strong>タ (ta)</strong> memiliki goresan melintang di dalam kotak di sisi tengah.<br />• ク (ku) bersih tanpa goresan di dalam kotaknya.</blockquote>`,

  "ltw-483": `<p><strong>【Arti Kalimat】</strong><br />そこに くるまを とめないで ください。<br /><em>(Tolong jangan memarkir [menghentikan] mobil di sebelah sana.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．上めないで</strong> : salah (Kanji 上 berarti atas - *ue/agaru*)</li>
  <li><strong>2．止めないで</strong> : jangan hentikan / parkir (kanji yang tepat)</li>
  <li><strong>3．正めないで</strong> : salah (Kanji 正 berarti benar - *tadashii*)</li>
  <li><strong>4．下ないで</strong> : salah (Kanji 下 berarti bawah - *shita/sageru*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (止めないで)</strong>. Kata kerja <strong>とめる (tomeru - menghentikan/memarkir)</strong> ditulis dengan kanji <strong>止</strong>.</li>
  <li>Kanji **止** melambangkan bekas tapak kaki yang berhenti melangkah.</li>
  <li>Pilihan lainnya menggunakan kanji berarah atau berkarakter garis lurus mendatar yang menyerupai bentuk kanji 止.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Pahami bahwa kata kerja <strong>止める (とめる - tomeru)</strong> digunakan secara luas untuk:<br />• Menghentikan mesin / kendaraan (memarkir).<br />• Menghentikan aktivitas / tindakan.</blockquote>`,

  "ltw-484": `<p><strong>【Arti Kalimat】</strong><br />かいぎは なんじ までですか。<br /><em>(Rapatnya sampai jam berapa?)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．何時</strong> : jam berapa (kanji yang tepat)</li>
  <li><strong>2．何寺</strong> : salah (Kanji 寺 berarti kuil Buddha - *tera*)</li>
  <li><strong>3．何町</strong> : salah (Kanji 町 berarti kota - *machi*)</li>
  <li><strong>4．何事</strong> : urusan apa / hal apa (Kanji: 何事 - *nanigoto*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>1 (何時)</strong>. Kata tanya **なんじ (nanji - jam berapa)** ditulis dengan gabungan kanji <strong>何時</strong>.
    <ul>
      <li><strong>何 (apa)</strong> = なん (nan).</li>
      <li><strong>時 (jam/waktu)</strong> = じ (ji).</li>
    </ul>
  </li>
  <li>Kanji **時 (jam/waktu)** memiliki komponen matahari (日 - hi) di sebelah kiri, sedangkan kanji **寺 (kuil)** tidak memilikinya.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Kanji <strong>時 (waktu)</strong> tersusun atas radikal matahari (日) dan kuil (寺). Ingatlah bahwa penunjuk waktu matahari sangat berkaitan erat dengan siklus hari di kuil zaman dahulu.</blockquote>`,

  "ltw-485": `<p><strong>【Arti Kalimat】</strong><br />きょう しごとは やすみ です。<br /><em>(Hari ini pekerjaan [kantor] libur.)</em></p>
<p><strong>【Pilihan Jawaban】</strong></p>
<ul>
  <li><strong>1．体み</strong> : salah (jebakan kanji 体 'tubuh/karada' yang sangat mirip dengan 休 'istirahat')</li>
  <li><strong>2．休み</strong> : libur / istirahat (kanji yang tepat)</li>
  <li><strong>3．朴み</strong> : salah</li>
  <li><strong>4．安み</strong> : salah (Kanji 安 berarti murah/aman - *yasui*)</li>
</ul>
<p><strong>【Penjelasan Detail】</strong></p>
<ul>
  <li>Jawaban yang benar adalah <strong>2 (休み)</strong>. Kata benda **やすみ (yasumi - libur/istirahat)** berasal dari kata dasar kata kerja **休む (やすむ - yasumu)** yang menggunakan kanji <strong>休</strong>.</li>
  <li>Kanji **休 (istirahat)** menggambarkan radikal orang (亻) yang sedang bersandar di bawah sebatang pohon (木).</li>
  <li>Pilihan 1 **体 (tubuh)** memiliki goresan vertikal menyerupai huruf '本' di sebelah kanan radikal orang, bukan '木'.</li>
</ul>
<blockquote><strong>Tips Belajar:</strong><br />Ingat visual piktografnya untuk membedakan kanji ini:<br />• <strong>休 (istirahat)</strong> = Orang (亻) + Pohon (木) -> istirahat di bawah pohon.<br />• 体 (tubuh) = Orang (亻) + Buku/Asal (本) -> tubuh manusia.</blockquote>`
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
