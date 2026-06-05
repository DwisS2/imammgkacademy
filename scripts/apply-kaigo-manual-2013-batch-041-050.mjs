import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2013-041', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menghias kamar dengan benda kecil atau foto kenangan.</strong></p>
  <p>Jさん memiliki認知症 dan harus pindah ke rumah anaknya setelah istrinya meninggal. Bagi orang dengan認知症, perubahan lingkungan dapat menimbulkan kebingungan dan memperburuk gejala.</p>
  <p>Pilihan 3 benar karena benda kenangan dan foto dapat membuat lingkungan baru terasa lebih familiar. Ini membantu mengurangi rasa cemas.</p>
  <p>Pilihan 1 salah karena melepas pintu kamar mengabaikan privasi Jさん.</p>
  <p>Pilihan 2 salah karena dari soal tidak ada informasi bahwa Jさん membutuhkanポータブルトイレ atau memiliki masalah排泄.</p>
  <p>Pilihan 4 salah karena mengelilingi tempat tidur dengan pagar dapat menjadi身体拘束.</p>
  <p>Pilihan 5 salah karena memasang kamera juga bermasalah dari sisi privasi.</p>
  <p>Prinsipnya: untuk認知症, buat lingkungan baru terasa dekat dengan kehidupan lama, bukan membuatnya semakin dibatasi.</p>
</section>`],
  ['2013-042', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mengganti toilet jongkok Jepang（和式便器）menjadi toilet duduk（洋式便器）.</strong></p>
  <p>介護保険の住宅改修 adalah bantuan untuk memperbaiki rumah agar pengguna lebih aman dan mudah bergerak dalam kehidupan sehari-hari.</p>
  <p>Pilihan 5 benar karena mengganti和式便器 menjadi洋式便器 termasuk対象住宅改修.</p>
  <p>Pilihan 1 salah karena memasang alarm kebakaran rumah bukan対象住宅改修 dalam介護保険.</p>
  <p>Pilihan 2 salah karena memasang alat panggilan darurat juga bukan住宅改修対象.</p>
  <p>Pilihan 3 salah karena mengganti kompor gas menjadi電磁調理器 bukan対象住宅改修.</p>
  <p>Pilihan 4 salah karena pegangan yang dapat dilepas dianggap福祉用具, bukan改修. Pegangan tetap di toilet, koridor, atau pintu masuk dapat menjadi対象.</p>
  <p>Jadi, yang termasuk住宅改修 adalah perubahan fisik rumah yang menetap dan membantu aktivitas介護.</p>
</section>`],
  ['2013-043', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Tirai harus berupa防炎物品.</strong></p>
  <p>認知症対応型共同生活介護 atauグループホーム adalah layanan地域密着型 untuk orang dengan認知症. Lingkungannya harus aman, tetapi tetap terasa seperti kehidupan rumah.</p>
  <p>Pilihan 4 benar karena tirai di fasilitas perlu memenuhi standar keselamatan kebakaran, yaitu防炎物品.</p>
  <p>Pilihan 1 salah karenaグループホーム sebaiknya berada di住宅地 atau tempat yang memungkinkan交流 dengan keluarga dan warga sekitar.</p>
  <p>Pilihan 2 salah karena kapasitas unit adalah 5 sampai 9 orang, bukan 10 sampai 15 orang.</p>
  <p>Pilihan 3 salah karena kamar pada prinsipnya untuk 1 orang. Dua orang hanya bila diperlukan dari sisi処遇.</p>
  <p>Pilihan 5 salah karena bagi orang dengan認知症, perubahan lingkungan mendadak dapat meningkatkan kecemasan. Lebih baik membawa perabot yang sudah akrab bila memungkinkan.</p>
  <p>Jadi, lingkunganグループホーム harus aman, kecil, familiar, dan tetap terhubung dengan地域.</p>
</section>`],
  ['2013-044', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Saat menyikat義歯, jangan memakai pasta gigi biasa.</strong></p>
  <p>義歯 atau gigi palsu perlu dirawat dengan benar agar tidak rusak dan tetap bersih. Pasta gigi biasa dapat menggores permukaan義歯.</p>
  <p>Pilihan 2 benar karena saat membersihkan義歯 sebaiknya tidak memakai歯磨き粉 biasa. Gunakan sikat dan pembersih khusus sesuai kebutuhan.</p>
  <p>Pilihan 1 salah karena義歯 pada prinsipnya dipakai selain saat tidur. Jika terlalu sering dilepas, sisa gigi dapat bergeser, rahang menjadi tidak stabil, dan bicara atau tampilan terganggu.</p>
  <p>Pilihan 3 salah karena air panas dapat membuat義歯 berubah bentuk, sebab bahannya mengandung plastik.</p>
  <p>Pilihan 4 salah karena総義歯 lebih mudah dilepas dari bawah dulu, lalu bagian atas.</p>
  <p>Pilihan 5 salah karena義歯 yang dilepas tidak dikeringkan. Simpan dalam larutan pembersih atau air sesuai petunjuk agar tidak berubah bentuk dan mengurangi pertumbuhan kuman.</p>
  <p>Intinya: jangan digosok dengan bahan abrasif, jangan pakai air panas, dan jangan dibiarkan kering.</p>
</section>`],
  ['2013-045', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. ロフストランドクラッチ cocok untuk orang dengan genggaman tangan lemah.</strong></p>
  <p>ロフストランドクラッチ memiliki penopang lengan. Saat berat badan ditumpukan, penopang ini membantu kestabilan sehingga pengguna tidak hanya bergantung pada kekuatan genggaman.</p>
  <p>Pilihan 1 benar karena alat ini relatif cocok untuk orang yang握力-nya lemah.</p>
  <p>Pilihan 2 salah karenaスクーター型電動三輪車 membutuhkan kemampuan memegang setang, mempertahankan posisi duduk, dan naik turun sendiri. Orang dengan頸髄損傷 biasanya sulit mempertahankan posisi mengemudi.</p>
  <p>Pilihan 3 kurang tepat karena失調性歩行 membutuhkan alat yang memberi stabilitas lebih besar. Pilihan tongkat harus disesuaikan, misalnya T字杖,ロフストランドクラッチ, atau四点杖.</p>
  <p>Pilihan 4 salah karena四輪歩行車 cocok untuk orang yang berjalan dengan tongkat masih tidak stabil, bukan yang sudah stabil.</p>
  <p>Pilihan 5 salah karena交互型四脚歩行器 harus digerakkan dengan kedua tangan, sehingga tidak cocok untuk片麻痺.</p>
  <p>Jadi, pilih移動補助具 berdasarkan kekuatan tangan, keseimbangan, dan jenis gangguan gerak.</p>
</section>`],
  ['2013-046', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Saat naik bus,介護者 naik lebih dulu.</strong></p>
  <p>Dalam pendampingan orang dengan視力障害,介護者 biasanya berada setengah langkah di depan dan pengguna memegang bagian atas siku介護者.</p>
  <p>Pilihan 2 benar karena saat naik turun bus,介護者 lebih dulu agar dapat memberi informasi tentang pijakan, tinggi anak tangga, dan kondisi lantai.</p>
  <p>Pilihan 1 salah karena介護者 tidak memegang pergelangan tangan pengguna. Pengguna yang memegang lengan介護者.</p>
  <p>Pilihan 3 salah karena padaエスカレーター, bila cukup lebar, naik turun dilakukan dengan timing yang sama. Bila sempit,介護者先に乗降 dan harus memberi penjelasan lisan.</p>
  <p>Pilihan 4 salah karena meskipun pengguna memakai白杖,介護者 tetap berdiri setengah langkah di depan, bukan di belakang.</p>
  <p>Pilihan 5 salah karena saat menunggu kereta, pengguna diarahkan ke belakang点字ブロック, bukan berdiri di atasnya.</p>
  <p>Intinya: beri informasi lisan, jangan menarik tubuh pengguna, dan selalu jaga posisi aman.</p>
</section>`],
  ['2013-047', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memasangクッション untuk mempertahankan postur.</strong></p>
  <p>Kさん memiliki左片麻痺 tetapi kuat keinginan untuk makan sendiri. Ia bisa menyendok makanan, karena sisa makanan tidak tercecer di sekitar piring. Namun makanan banyak jatuh di apron dan tubuhnya miring ke kiri.</p>
  <p>Ini menunjukkan masalah utama bukan pada bentuk makanan atau alat makan, tetapi pada <strong>姿勢保持</strong>. Pilihan 4 benar karenaクッション dapat membantu postur tetap stabil saat makan.</p>
  <p>Pilihan 1 salah karena全介助 menghilangkan kesempatan Kさん menggunakan kemampuan yang masih ada.</p>
  <p>Pilihan 2 salah karena makanan sudah bisa disendok. Mengubah ke極刻み belum diperlukan.</p>
  <p>Pilihan 3 salah karena piring bukan masalah utama, sebab makanan di sekitar piring tidak tercecer.</p>
  <p>Pilihan 5 salah karena makan dalam posisi臥位 meningkatkan risiko誤嚥. Jika masih bisa座位, pertahankan座位 dengan bantuan postur.</p>
  <p>Prinsipnya: dukung kemampuan yang masih ada, jangan langsung mengambil alih.</p>
</section>`],
  ['2013-048', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Sebelum menyiram air bilasan, buang dulu busa sampo.</strong></p>
  <p>洗髪 di atas tempat tidur perlu dilakukan efisien agar pengguna tidak lelah dan tempat tidur tidak terlalu basah.</p>
  <p>Pilihan 4 benar karena mengangkat busa sampo sebelumすすぎ membuat waktu bilas lebih singkat dan air yang dibutuhkan lebih sedikit.</p>
  <p>Pilihan 1 salah karenaブラッシング sebelum洗髪 membantu mengurangi rambut kusut dan mengangkat kotoran di kulit kepala.</p>
  <p>Pilihan 2 salah karena sampo tidak langsung ditempelkan ke kulit kepala. Sampo sebaiknya dibusakan dulu agar tidak terlalu merangsang kulit kepala.</p>
  <p>Pilihan 3 salah karena mencuci dengan kuku dapat melukai kulit kepala. Gunakan ujung jari bagian腹 sambil memijat lembut.</p>
  <p>Pilihan 5 salah karenaドライヤー berjarak 5 cm terlalu dekat dan bisa menyebabkan panas berlebih atau luka bakar. Periksa panas dengan tangan dan gunakan jarak yang aman, sekitar 20 cm sebagai patokan.</p>
  <p>Jadi,洗髪 yang baik adalah nyaman, tidak melukai kulit kepala, dan mencegah kedinginan.</p>
</section>`],
  ['2013-049', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Saat mengelap punggung, sisi sehat（健側）diletakkan di bawah.</strong></p>
  <p>Dalam全身清拭, posisi tubuh harus aman. Jika sisi麻痺 diletakkan di bawah, pengguna mungkin tidak merasakan tekanan atau nyeri sehingga risiko cedera meningkat.</p>
  <p>Pilihan 1 benar karena saat membersihkan背部,健側 diletakkan di bawah agar sisi麻痺 tidak menerima tekanan yang tidak disadari.</p>
  <p>Pilihan 2 salah karena air 40℃ akan cepat dingin saat dipakai pada handuk. Untuk清拭 biasanya disiapkan air sekitar 55℃ agar saat digunakan tetap hangat.</p>
  <p>Pilihan 3 salah karena mata dibersihkan dari目頭 ke目尻, agar kotoran tidak menyumbat涙管.</p>
  <p>Pilihan 4 salah karena menopang hanya di pergelangan tangan tidak stabil. Lengan perlu ditopang dari bawah siku atau lengan bawah.</p>
  <p>Pilihan 5 salah karena air di kulit harus sering dikeringkan, bukan menunggu akhir. Air yang menguap mengambil panas tubuh dan membuat pengguna kedinginan.</p>
  <p>Jadi,清拭 harus memperhatikan arah, suhu, posisi, dan pencegahan dingin.</p>
</section>`],
  ['2013-050', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Ketinggian air dalam bak harus di bawah jantung.</strong></p>
  <p>Lさん memiliki高血圧症 dan心疾患. Saat masuk bak mandi, tekanan air dapat menambah beban pada jantung. Karena itu, ketinggian air perlu diatur.</p>
  <p>Pilihan 2 benar karena air di bawah jantung membantu mengurangi beban jantung.</p>
  <p>Pilihan 1 salah karena saat mandi tubuh berkeringat dan kehilangan cairan. Minum sebelum dan sesudah mandi penting.</p>
  <p>Pilihan 3 salah karena perbedaan suhu antara浴室 dan脱衣室 dapat memicuヒートショック. Keduanya harus dibuat tidak terlalu berbeda.</p>
  <p>Pilihan 4 salah karena berendam 20 menit terlalu lama dan membebani tubuh. Patokan lebih aman sekitar 5 sampai 10 menit.</p>
  <p>Pilihan 5 salah karena suhu air 43℃ atau lebih terlalu panas dan dapat membebani jantung.</p>
  <p>Untuk pengguna dengan penyakit jantung atau hipertensi: air tidak terlalu tinggi, tidak terlalu panas, tidak terlalu lama, dan cegah perubahan suhu mendadak.</p>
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
console.log(`Updated ${updated} explanations for 2013 batch 041-050.`);
