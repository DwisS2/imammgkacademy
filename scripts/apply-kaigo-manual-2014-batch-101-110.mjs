import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2014-101', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. パーキンソン病では小刻み歩行がみられる</strong></p>
  <p>パーキンソン病 memiliki ciri gerakan melambat dan langkah kecil-kecil. Pola berjalan ini disebut <strong>小刻み歩行</strong>.</p>
  <p>Pilihan 2 salah karena失調性歩行 adalah berjalan seperti sempoyongan, sering dikaitkan dengan gangguan koordinasi, bukan ciri ALS.</p>
  <p>Pilihan 3 salah karena小振り歩行 bukan ciriアルツハイマー型認知症. Istilah ini juga tidak tepat sebagai gejala khas demensia.</p>
  <p>Pilihan 4 salah karena間欠性跛行 lebih khas pada penyakit pembuluh darah perifer atau脊柱管狭窄症, bukan変形性膝関節症.</p>
  <p>Pilihan 5 salah karena動揺性歩行 atau gaya berjalan seperti bebek bukan ciri khas脊柱管狭窄症.</p>
  <p>Jadi, hubungan penyakit dan pola berjalan yang benar adalahパーキンソン病 dengan小刻み歩行.</p>
</section>`],

  ['2014-102', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 脂質はホルモンの原料となる</strong></p>
  <p>脂質 bukan hanya sumber energi. Beberapa hormon, terutama hormon steroid, dibuat dari bahan dasar lipid seperti kolesterol.</p>
  <p>Pilihan 1 salah karena komponen utama細胞質 adalah air dan protein, bukan糖質.</p>
  <p>Pilihan 3 salah karenaカリウム cenderung membantu menurunkan tekanan darah dengan menyeimbangkan natrium, bukan menaikkannya.</p>
  <p>Pilihan 4 salah karenaビタミンA adalah vitamin larut lemak, bukan水溶性.</p>
  <p>Pilihan 5 salah karena yang membantu penyerapan kalsium dari usus adalahビタミンD, bukanビタミンE.</p>
  <p>Jadi, pernyataan yang benar adalah脂質 menjadi bahan pembentuk hormon.</p>
</section>`],

  ['2014-103', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 食事の直後</strong></p>
  <p>Mandi segera setelah makan sebaiknya dihindari. Setelah makan, darah banyak mengalir ke saluran pencernaan. Jika langsung mandi, pencernaan dapat terganggu dan risiko mual atau muntah meningkat.</p>
  <p>Biasanya perlu memberi jeda, misalnya sekitar 30 menit atau lebih sesuai kondisi pengguna.</p>
  <p>Pilihan 1,胃ろうカテーテル留置, tidak otomatis melarang mandi. Perlu perhatian dan instruksi medis, tetapi menjaga kebersihan tetap penting.</p>
  <p>Pilihan 2,全介助, bukan alasan untuk menghindari mandi. Justru介助 dapat diberikan agar mandi aman.</p>
  <p>Pilihan 3,褥瘡, tidak selalu berarti mandi dilarang. Perlu perlindungan luka dan koordinasi dengan perawat.</p>
  <p>Pilihan 5,尿道カテーテル留置, juga tidak otomatis melarang mandi. Perlu pencegahan infeksi dan pengelolaan kateter yang benar.</p>
  <p>Jadi, kondisi yang paling tepat untuk menghindari入浴 adalah segera setelah makan.</p>
</section>`],

  ['2014-104', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 機能性尿失禁</strong></p>
  <p><strong>機能性尿失禁</strong> adalah inkontinensia yang terjadi bukan karena fungsi kandung kemihnya rusak, tetapi karena hambatan lain. Contohnya tidak sempat ke toilet, tidak tahu lokasi toilet, atau tidak bisa melepas pakaian tepat waktu.</p>
  <p>Pada認知症, orang bisa lupa tempat toilet, tidak memahami prosedur排泄, atau sulit mengatur pakaian. Karena itu,機能性尿失禁 sering terlihat.</p>
  <p>Pilihan 1,溢流性尿失禁, terjadi ketika urin meluap sedikit-sedikit karena kandung kemih tidak bisa dikosongkan.</p>
  <p>Pilihan 2,腹圧性尿失禁, terjadi saat batuk, bersin, atau mengangkat benda karena tekanan perut meningkat.</p>
  <p>Pilihan 3,心因性頻尿, adalah sering ingin buang air kecil karena faktor psikologis seperti tegang.</p>
  <p>Pilihan 4,切迫性尿失禁, adalah tiba-tiba ingin buang air kecil dan tidak sempat menahan.</p>
  <p>Jadi,排尿障害 yang sering terkait認知症 adalah機能性尿失禁.</p>
</section>`],

  ['2014-105', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 中途覚醒が多くなる</strong></p>
  <p>Pada lansia, tidur sering menjadi lebih dangkal dan mudah terbangun di tengah malam. Kondisi ini disebut <strong>中途覚醒</strong>.</p>
  <p>Pilihan 1 salah karena tidur malam lansia tidak selalu lebih panjang. Banyak lansia justru tidur malam lebih pendek atau terpecah.</p>
  <p>Pilihan 2 salah karenaノンレム睡眠 dalam fase tidur dalam cenderung berkurang, bukan bertambah.</p>
  <p>Pilihan 4 salah karena tidur lansia cenderung lebih dangkal, bukan makin dalam.</p>
  <p>Pilihan 5 salah karena早朝覚醒 justru lebih sering terjadi pada lansia.</p>
  <p>Jadi, ciri tidur lansia yang tepat adalah sering terbangun di tengah tidur.</p>
</section>`],

  ['2014-106', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 尿量の減少</strong></p>
  <p>Menjelang kematian, fungsi tubuh secara bertahap menurun. Salah satu perubahan yang dapat terlihat sebelum kematian adalah <strong>尿量の減少</strong>, yaitu jumlah urin berkurang.</p>
  <p>Hal ini terjadi karena fungsi sirkulasi dan ginjal melemah, serta asupan cairan menurun.</p>
  <p>Pilihan 1,筋肉の硬直, adalah perubahan setelah kematian.</p>
  <p>Pilihan 2,皮膚の死斑, juga muncul setelah kematian.</p>
  <p>Pilihan 4,関節の硬直, termasuk perubahan postmortem.</p>
  <p>Pilihan 5,角膜の混濁, juga terjadi setelah kematian.</p>
  <p>Jadi, perubahan tubuh yang terlihat sebelum kematian adalah berkurangnya urin.</p>
</section>`],

  ['2014-107', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 探索行動</strong></p>
  <p>Hさん kehilangan istrinya. Setelah itu ia duduk di depan lemari yang biasa dipakai istrinya dan mengeluarkan peralatan makan kesukaan istrinya di dapur. Ini tampak seperti sedang mencari keberadaan istrinya melalui benda-benda yang berhubungan dengannya.</p>
  <p>Dalam reaksi berduka, perilaku seperti mencari orang yang telah meninggal disebut <strong>探索行動</strong>.</p>
  <p>Pilihan 2,否認, adalah tidak menerima kenyataan kematian.</p>
  <p>Pilihan 3,敵意, adalah rasa marah atau permusuhan.</p>
  <p>Pilihan 4,無関心, adalah tidak tertarik atau tidak peduli.</p>
  <p>Pilihan 5,恐怖, adalah rasa takut.</p>
  <p>Karena perilaku Hさん menunjukkan pencarian terhadap istri yang telah meninggal, jawaban yang tepat adalah探索行動.</p>
</section>`],

  ['2014-108', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Jさんが着られなくなると，そのたびに支援をする</strong></p>
  <p>Jさん selama ini terlalu banyak dibantu orang tua, termasuk saat berpakaian. Pada hari pertama masuk施設, staf belum tahu bagian mana yang bisa ia lakukan sendiri dan bagian mana yang membutuhkan bantuan.</p>
  <p>Karena itu, cara terbaik adalah membiarkan Jさん mencoba terlebih dahulu, lalu memberi bantuan saat ia berhenti atau tidak bisa melanjutkan. Dari situ staf dapat menilai kebutuhan bantuan sebenarnya.</p>
  <p>Pilihan 1 salah karena menunggu sampai bisa sendiri tanpa bantuan dapat membuat Jさん bingung atau frustrasi.</p>
  <p>Pilihan 2, memberi tanda depan-belakang atau luar-dalam, mungkin berguna jika masalahnya di situ. Tetapi pada hari pertama, staf perlu melihat dulu kesulitannya.</p>
  <p>Pilihan 3, menyusun pakaian sesuai urutan, juga bisa berguna jika masalahnya urutan. Namun perlu asesmen dulu.</p>
  <p>Pilihan 4 salah karena membiarkan salah lalu memperbaiki setelahnya bisa membuatnya gagal dan tidak percaya diri.</p>
  <p>Jadi, dukungan awal yang tepat adalah memberi bantuan setiap kali Jさん mengalami kesulitan, sambil menilai kemampuannya.</p>
</section>`],

  ['2014-109', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 生活介護</strong></p>
  <p>Dalam layanan untuk penyandang disabilitas, <strong>生活介護</strong> berarti dukungan harian seperti makan,排泄, mandi, aktivitas siang hari, dan bantuan kehidupan. Artinya berbeda dari istilah生活援助 pada介護保険 lansia.</p>
  <p>Jさん berada di障害者支援施設 dan membutuhkan指示 serta見守り dalam kehidupan umum. Layanan siang hari yang sesuai adalah生活介護.</p>
  <p>Pilihan 1,同行援護, adalah pendampingan keluar rumah untuk orang dengan gangguan penglihatan.</p>
  <p>Pilihan 3,療養介護, adalah介護 di bawah pengelolaan medis, biasanya di rumah sakit atau fasilitas medis.</p>
  <p>Pilihan 4,居宅介護, adalah bantuan di rumah, sedangkan Jさん sudah masuk施設.</p>
  <p>Pilihan 5,短期入所, adalah tinggal sementara di施設, bukan layanan siang hari yang sedang digunakan.</p>
  <p>Jadi, layanan日中 yang tepat untuk Jさん adalah生活介護.</p>
</section>`],

  ['2014-110', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 少人数のレクリエーションを行う</strong></p>
  <p>Jさん sulit membangun hubungan dengan orang lain dan dapat melakukan自傷行為 saat berada di antara orang yang belum dikenal. Karena itu, dukungan sosial harus dimulai secara bertahap dan aman.</p>
  <p>少人数のレクリエーション memberi kesempatan untuk berinteraksi dengan orang lain dalam kelompok kecil. Ini lebih mudah diterima daripada langsung masuk ke kelompok besar.</p>
  <p>Pilihan 1 salah karena membatasi ruang aktivitas hanya di kamar akan mengurangi kesempatan belajar dan partisipasi.</p>
  <p>Pilihan 3 salah karena kerja bersama banyak penghuni sekaligus bisa membuat Jさん kewalahan dan memicu自傷.</p>
  <p>Pilihan 4 salah karena obat psikotropika bukan usulan pertama dari介護職 hanya karena自傷行為. Perlu asesmen dan keputusan medis.</p>
  <p>Pilihan 5 salah karena tugas kompleks dapat menambah kebingungan. Saat ini Jさん mulai stabil dengan dukungan langkah demi langkah.</p>
  <p>Jadi, usulan paling tepat adalahレクリエーション dalam kelompok kecil.</p>
</section>`],
]);

let updated = 0;
for (const question of data) {
  const explanation = explanations.get(question.id);
  if (!explanation) continue;
  question.explanationHtml = explanation;
  updated += 1;
}

if (updated !== explanations.size) {
  throw new Error(`Expected ${explanations.size} updates, got ${updated}`);
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2014 batch 101-110.`);
