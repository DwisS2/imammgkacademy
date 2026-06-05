import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2013-101', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 骨盤骨折.</strong></p>
  <p>Pada lansia, patah tulang akibat jatuh sering terjadi karena tulang rapuh, terutama karena骨粗しょう症. Namun骨盤骨折 relatif lebih jarang sebagai patah tulang khas akibat jatuh biasa.</p>
  <p>Pilihan 5 benar karena骨盤骨折 biasanya terjadi akibat gaya luar yang besar, seperti kecelakaan lalu lintas atau jatuh dari ketinggian.</p>
  <p>Pilihan 1上腕骨近位端骨折, pilihan 2橈骨遠位端骨折, pilihan 3脊椎圧迫骨折, dan pilihan 4大腿骨頸部骨折 termasuk patah tulang yang sering pada lansia akibat jatuh.</p>
  <p>Contoh mudah: jatuh menumpu tangan dapat menyebabkan橈骨遠位端骨折; jatuh mengenai bahu dapat menyebabkan上腕骨近位端骨折; jatuh terduduk dapat menyebabkan脊椎圧迫骨折 atau大腿骨頸部骨折.</p>
  <p>Jadi, yang paling少ない di antara pilihan adalah骨盤骨折.</p>
</section>`],
  ['2013-102', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Tipeボタン型 sulit tercabut sendiri.</strong></p>
  <p>胃ろう adalah lubang kecil dari perut ke lambung untuk memasukkan nutrisi langsung ke lambung, digunakan ketika makan lewat mulut sulit atau risiko誤嚥 besar.</p>
  <p>Pilihan 3 benar karenaボタン型 memiliki bagian luar tubuh yang pendek, sehingga lebih sulit tersangkut dan lebih sulit tercabut sendiri dibandingチューブ型.</p>
  <p>Pilihan 1 salah karena sekarang胃ろう umumnya dibuat dengan内視鏡, tidak selalu perlu開腹手術.</p>
  <p>Pilihan 2 salah karena胃ろう tidak harus digunakan seumur hidup. Jika fungsi menelan membaik, dapat dilepas dan lubang dapat menutup.</p>
  <p>Pilihan 4 salah karenaバルーン型 mudah diganti tetapi durabilitasnya lebih rendah. バンパー型 lebih kuat.</p>
  <p>Pilihan 5 salah karena orang dengan胃ろう masih bisa latihan atau makan lewat mulut bila kondisi memungkinkan.</p>
  <p>Jadi,胃ろう tidak selalu berarti tidak boleh makan dari mulut; tergantung kondisi dan latihan嚥下.</p>
</section>`],
  ['2013-103', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 慢性腎不全.</strong></p>
  <p>慢性腎不全 menyebabkan fungsi ginjal menurun. Ginjal sulit membuang zat sisa, air, elektrolit, dan mineral tertentu.</p>
  <p>Pilihan 4 benar karena pada慢性腎不全,栄養管理 sangat penting untuk melindungi fungsi ginjal dan mencegah komplikasi. Pengaturan bisa mencakup pembatasan protein, garam,カリウム,リン, dan cairan sesuai kondisi.</p>
  <p>Pilihan 1アルツハイマー型認知症, pilihan 2関節リウマチ, pilihan 3慢性胃炎, dan pilihan 5うつ病 juga bisa membutuhkan perhatian makan, tetapi yang栄養管理-nya sangat必須 dan langsung berhubungan dengan fungsi organ vital adalah慢性腎不全.</p>
  <p>Jadi, jika melihat腎不全, ingat kontrol makanan dan elektrolit adalah bagian penting pengobatan.</p>
</section>`],
  ['2013-104', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 白癬.</strong></p>
  <p>真菌 berarti jamur. Penyakit kulit yang disebabkan jamur pada pilihan ini adalah白癬, yang biasa dikenal sebagai水虫.</p>
  <p>Pilihan 4 benar karena白癬 disebabkan oleh白癬菌, yaitu jamur. Bisa terjadi di kaki, sela jari, kuku, kepala, tangan, dan bagian tubuh lain.</p>
  <p>Pilihan 1疥癬 salah karena disebabkan olehヒゼンダニ, yaitu tungau.</p>
  <p>Pilihan 2帯状疱疹 salah karena disebabkan oleh水痘・帯状疱疹ウイルス.</p>
  <p>Pilihan 3膿痂疹 salah karena disebabkan bakteri seperti黄色ブドウ球菌 atau連鎖球菌.</p>
  <p>Pilihan 5老人性掻痒症 salah karena terutama disebabkan kulit kering pada lansia.</p>
  <p>Tips: 白癬 = jamur; 疥癬 = tungau; 帯状疱疹 = virus; 膿痂疹 = bakteri.</p>
</section>`],
  ['2013-105', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Tetap mandi, tetapi area yang berubah warna dicuci dengan lembut tanpa digosok.</strong></p>
  <p>Gさん memiliki麻痺 dan hidup dengan kursi roda. Kemerahan di仙骨部 sangat mencurigakan sebagai awal褥瘡. Pada tahap awal, menjaga kebersihan kulit tetap penting.</p>
  <p>Pilihan 3 benar karena入浴 boleh dilakukan untuk menjaga kebersihan, tetapi area merah tidak boleh digosok. Cukup dicuci lembut dan dibilas.</p>
  <p>Pilihan 1 salah karena tidak otomatis perlu menghentikan mandi jika tidak adaびらん dan kondisi memungkinkan.</p>
  <p>Pilihan 2 kurang tepat karena masalah utama bukan durasi mandi, tetapi cara menangani area kulit yang berisiko.</p>
  <p>Pilihan 4 salah karena memijat area kemerahan dapat memperburuk kerusakan jaringan.</p>
  <p>Pilihan 5 salah karena menempelkan湿布 bukan perawatan褥瘡 awal dan dapat mengiritasi kulit.</p>
  <p>Catatan: kemerahan yang tidak memutih saat ditekan bisa menjadi tanda褥瘡 awal. Laporkan dan rawat dengan hati-hati.</p>
</section>`],
  ['2013-106', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 麻薬性鎮痛剤.</strong></p>
  <p>麻薬性鎮痛剤 sepertiモルヒネ sering digunakan untuk nyeri berat, misalnya pada kanker terminal. Obat ini dapat memperlambat kerja usus.</p>
  <p>Pilihan 4 benar karena efek samping yang sering adalah便秘.</p>
  <p>Pilihan 1スポーツドリンク tidak menjadi penyebab khas便秘.</p>
  <p>Pilihan 2経管栄養剤 lebih sering terkait diare, tergantung jenis dan kondisi pengguna.</p>
  <p>Pilihan 3レモンジュース tidak menjadi penyebab khas便秘. Kandunganペクチン dapat membantu pencegahan sembelit.</p>
  <p>Pilihan 5インスリン製剤 tidak melalui usus sebagai makanan/obat oral dan tidak menjadi penyebab khas便秘.</p>
  <p>Jadi, jika pengguna memakai opioid atau麻薬性鎮痛剤,介護職 perlu mengamati排便.</p>
</section>`],
  ['2013-107', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Gangguan fungsi menyimpan urine.</strong></p>
  <p>“Tiba-tiba sangat ingin buang air kecil dan tidak bisa menahan” adalah gejala切迫性尿失禁. Ini terjadi karena膀胱 berkontraksi mendadak sehingga urine tidak dapat ditahan.</p>
  <p>Pilihan 2 benar karena masalahnya ada pada尿をためる機能, yaitu fungsi kandung kemih menyimpan urine.</p>
  <p>Pilihan 1 salah karena gangguan mengeluarkan urine lebih berkaitan dengan溢流性尿失禁.</p>
  <p>Pilihan 3 salah karena penurunan kontraksi otot perut berkaitan dengan腹圧性尿失禁.</p>
  <p>Pilihan 4 salah karena penurunan kekuatan kaki menyebabkan機能性尿失禁, misalnya terlambat ke toilet.</p>
  <p>Pilihan 5 salah karena gangguan ginjal lebih berhubungan dengan produksi urine atau kelainan urine seperti蛋白尿 dan血尿.</p>
  <p>Ringkasnya: tiba-tiba ingin kencing dan tidak tahan =切迫性尿失禁 = masalah menyimpan urine.</p>
</section>`],
  ['2013-108', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. カフェイン.</strong></p>
  <p>カフェイン memiliki efek merangsang dan membuat terjaga. Karena itu, minum kopi/teh berkafein terutama sore atau malam dapat menyebabkan不眠.</p>
  <p>Pilihan 2 benar karenaカフェイン adalah penyebab umum sulit tidur.</p>
  <p>Pilihan 1イソフラボン dikenal berkaitan dengan dukungan gejala menopause, diabetes tipe 2, dan pencegahan osteoporosis, bukan penyebab utama不眠.</p>
  <p>Pilihan 3カルシウム penting untuk tulang dan osteoporosis.</p>
  <p>Pilihan 4ビタミンA membantu menjaga kulit, mukosa, dan fungsi penglihatan.</p>
  <p>Pilihan 5メラトニン justru hormon yang membantu mengatur jam biologis dan mendorong tidur.</p>
  <p>Jadi, jika membahas minuman/makanan yang membuat sulit tidur, ingatカフェイン.</p>
</section>`],
  ['2013-109', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Berdiskusi dengan Hさん dan mengumpulkan orang yang bisa berbagi cerita kenangan.</strong></p>
  <p>グリーフケア adalah dukungan untuk orang yang mengalami duka mendalam setelah kehilangan orang penting. Hさん mulai merasa sangat kesepian setelah enam bulan ditinggal istrinya.</p>
  <p>Pilihan 1 benar karena berbicara tentang kenangan membantu Hさん mengekspresikan perasaan dan memproses duka. Yang penting, dilakukan setelah相談 dengan Hさん.</p>
  <p>Pilihan 2 salah karena “membiarkan saja” dapat membuat kondisi mental dan fisik memburuk.</p>
  <p>Pilihan 3 salah karena kesedihan dapat memengaruhi diabetes, misalnya pola makan, aktivitas, dan kontrol gula darah.</p>
  <p>Pilihan 4 salah karena Hさん tidak ingin membuat putrinya khawatir. Menyarankan tinggal/berkunjung ke rumah putri belum tentu sesuai keinginannya.</p>
  <p>Pilihan 5 salah karena Hさん pendiam dan tidak suka tempat ramai, sehingga karaoke大会 tidak cocok.</p>
  <p>Prinsipグリーフケア: dengarkan, bantu ekspresi perasaan, dan sesuaikan dengan kepribadian本人.</p>
</section>`],
  ['2013-110', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Ada atau tidaknya penurunan penglihatan.</strong></p>
  <p>Hさん memiliki糖尿病 dan gula darahnya mulai tinggi. Komplikasi糖尿病 yang perlu diwaspadai antara lain gangguan mata, ginjal, dan saraf.</p>
  <p>Pilihan 2 benar karena penurunan視力 dapat menjadi tanda komplikasi mata akibat糖尿病, seperti糖尿病網膜症.</p>
  <p>Pilihan 1 salah karena小刻み歩行 lebih khas padaパーキンソン病 atau beberapa gangguan saraf/otak.</p>
  <p>Pilihan 3 salah karena不眠 lebih berkaitan dengan depresi, stres, atau gangguan tidur, bukan tanda khas komplikasi diabetes.</p>
  <p>Pilihan 4 salah karena penurunan嗅覚 dapat terjadi pada pilek, rhinitis,アルツハイマー病, atauパーキンソン病.</p>
  <p>Pilihan 5 salah karena penurunan聴力 lebih terkait老人性難聴 atau penyakit telinga sepertiメニエール病.</p>
  <p>Untuk糖尿病, ingat kata kunci:血糖値,インスリン,視力低下,腎臓,しびれ,神経障害.</p>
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
console.log(`Updated ${updated} explanations for 2013 batch 101-110.`);
