import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2016-091', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Jika ada perubahan jadwal, beri tahu sebelumnya memakai memo atau gambar.</strong></p>
  <p>Autism spectrum disorder sering disertai kesulitan komunikasi, perilaku berulang, dan keterikatan kuat pada pola tertentu.</p>
  <p>Perubahan mendadak dapat membuat orang dengan ASD bingung atau panik.</p>
  <p>Karena itu, perubahan jadwal sebaiknya diberitahukan sebelumnya dengan cara yang mudah dipahami, misalnya memo, gambar, atau visual schedule.</p>
  <p>Pilihan 1 salah karena perilaku terpaku tidak boleh dibiarkan begitu saja; perlu intervensi yang sesuai agar kehidupan lebih mudah.</p>
  <p>Pilihan 2 salah karena menghentikan dengan keras dapat memperburuk kecemasan atau panik.</p>
  <p>Pilihan 4 salah karena banyak informasi sekaligus membuat bingung. Informasi perlu diberikan satu per satu.</p>
  <p>Pilihan 5 salah karena yang utama bukan memaksa mengatasi pemicu panik, tetapi membuat lingkungan dan rutinitas yang mencegah panik.</p>
</section>`],
  ['2016-092', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. ALS.</strong></p>
  <p>ALS adalah penyakit saraf motorik yang membuat otot tubuh melemah secara bertahap.</p>
  <p>Jika otot tenggorokan dan otot yang berhubungan dengan menelan melemah, muncul嚥下障害 atau gangguan menelan.</p>
  <p>Ulcerative colitis adalah penyakit saluran cerna, bukan penyebab utama gangguan menelan.</p>
  <p>Malignant rheumatoid arthritis dapat menimbulkan vaskulitis atau gangguan organ, tetapi bukan pilihan khas untuk gangguan menelan.</p>
  <p>Crohn disease menyebabkan peradangan dan ulkus pada saluran cerna, bukan gangguan menelan sebagai gejala utama.</p>
  <p>Extended spinal stenosis menekan saraf di tulang belakang dan terutama menyebabkan nyeri, kesemutan, atau kelemahan tungkai, bukan嚥下障害.</p>
</section>`],
  ['2016-093', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Parkinson disease.</strong></p>
  <p>すくみ足 adalah gejala khas Parkinson.</p>
  <p>Orang sulit memulai langkah pertama, kaki terasa seperti menempel di lantai, dan kadang tungkai bergetar.</p>
  <p>Gejala ini berkaitan dengan gangguan pada basal ganglia.</p>
  <p>Spinocerebellar degeneration terutama menyebabkan ataksia atau gangguan koordinasi.</p>
  <p>Duchenne muscular dystrophy menyebabkan gangguan berjalan karena kelemahan otot.</p>
  <p>Cerebral palsy memiliki pola berjalan khas akibat gangguan motorik atau gerakan involunter.</p>
  <p>Spinal cord injury menyebabkan kelumpuhan sesuai lokasi dan tingkat kerusakan, bukan freezing gait khas Parkinson.</p>
</section>`],
  ['2016-094', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menggunakan toilet duduk gaya Barat.</strong></p>
  <p>Orang dengan gangguan fungsi napas perlu mengurangi aktivitas yang membuat napas berat.</p>
  <p>Toilet jongkok atau和式便器 membutuhkan banyak tenaga untuk berdiri, jongkok, dan menjaga posisi.</p>
  <p>Toilet duduk gaya Barat membuat pengguna dapat duduk lebih stabil dan buang air dengan lebih tenang.</p>
  <p>Pilihan 1 salah karena memakai baju yang harus ditarik melewati kepala dapat mengganggu napas.</p>
  <p>Pilihan 2 salah karena berendam sampai bahu meningkatkan beban metabolik dan membebani pernapasan.</p>
  <p>Pilihan 3 salah karena sebaiknya porsi makan dibuat lebih kecil dan frekuensi bisa dibagi agar beban napas saat makan berkurang.</p>
  <p>Pilihan 5 salah karena berjalan cepat membebani pernapasan. Sebaiknya berjalan perlahan sambil memperhatikan napas.</p>
</section>`],
  ['2016-095', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mendukung mobilitas agar dapat keluar rumah dengan lancar.</strong></p>
  <p>地域生活支援事業 adalah program yang dijalankan sesuai kondisi daerah untuk mendukung kehidupan penyandang disabilitas di masyarakat.</p>
  <p>Salah satu isinya adalah <strong>移動支援事業</strong>, yaitu dukungan mobilitas agar orang dapat keluar rumah dengan lancar.</p>
  <p>Pilihan 1 lebih dekat dengan行動援護.</p>
  <p>Pilihan 2 lebih dekat dengan layanan yang memberi kesempatan aktivitas kreatif seperti地域活動支援センター atau生活介護 tergantung konteks.</p>
  <p>Pilihan 3 adalah dukungan latihan untuk orang yang ingin bekerja, seperti就労移行支援.</p>
  <p>Pilihan 5 adalah latihan untuk kehidupan mandiri, seperti自立訓練.</p>
  <p>Karena yang termasuk地域生活支援事業 pada pilihan ini adalah移動支援, jawaban benar adalah 4.</p>
</section>`],
  ['2016-096', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 行動援護.</strong></p>
  <p>Fさん memiliki disabilitas intelektual berat dan akan pergi ke rumah sakit bersama介護福祉職.</p>
  <p>行動援護 adalah layanan untuk membantu orang yang membutuhkan dukungan saat bergerak karena risiko dalam perilaku atau pemahaman situasi.</p>
  <p>Layanan ini mencakup bantuan saat keluar rumah, menghindari bahaya, toileting, makan, dan kebutuhan lain selama aktivitas.</p>
  <p>同行援護 adalah layanan untuk orang dengan gangguan penglihatan.</p>
  <p>生活介護 adalah layanan siang untuk orang yang membutuhkan介護 dalam kehidupan sehari-hari.</p>
  <p>療養介護 diberikan kepada orang yang membutuhkan medical care dan介護 secara bersamaan.</p>
  <p>自立訓練 tidak paling sesuai karena Fさん memiliki disabilitas intelektual berat dan kebutuhan utamanya adalah pendampingan aman saat keluar.</p>
</section>`],
  ['2016-097', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Posttraumatic stress disorder atau PTSD.</strong></p>
  <p>Gさん mengalami pengalaman sangat mengejutkan: rumahnya tertimbun tanah longsor akibat hujan lebat.</p>
  <p>Setelah itu ia menjadi mudah marah, sulit tidur, tiba-tiba terbangun malam hari, dan sering berteriak memanggil petugas.</p>
  <p>PTSD adalah kondisi psikologis yang muncul setelah pengalaman traumatis kuat atau stres mental berat.</p>
  <p>Regression berarti kembali menunjukkan perilaku seperti anak kecil sebagai mekanisme pertahanan.</p>
  <p>Disorientation berarti tidak tahu waktu, tempat, atau situasi.</p>
  <p>Frustration berarti rasa kecewa atau tidak puas karena keinginan terhalang.</p>
  <p>Alzheimer adalah penyakit akibat perubahan organik otak, dan tidak paling sesuai jika gejala muncul setelah trauma besar seperti kasus ini.</p>
</section>`],
  ['2016-098', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. “Saya ingin menciptakan masyarakat yang damai.”</strong></p>
  <p>Menurut Maslow, kebutuhan manusia tersusun bertingkat.</p>
  <p>Urutannya adalah kebutuhan fisiologis, rasa aman, sosial atau cinta dan rasa memiliki, penghargaan, lalu aktualisasi diri.</p>
  <p>Lapisan tertinggi adalah self-actualization atau自己実現欲求.</p>
  <p>Keinginan menciptakan masyarakat damai menunjukkan tujuan hidup dan realisasi nilai diri, sehingga termasuk aktualisasi diri.</p>
  <p>Pilihan 1 adalah kebutuhan fisiologis karena berkaitan dengan lapar dan makan.</p>
  <p>Pilihan 2 adalah kebutuhan penghargaan karena ingin diakui atasan.</p>
  <p>Pilihan 3 dan 5 adalah kebutuhan sosial atau rasa memiliki.</p>
</section>`],
  ['2016-099', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Stomatitis atau口内炎.</strong></p>
  <p>口内炎 menyebabkan nyeri di mulut.</p>
  <p>Jika mulut sakit, pengguna sulit berkumur atau menyikat gigi dengan baik.</p>
  <p>Akibatnya bakteri mudah berkembang dan kebersihan rongga mulut menurun.</p>
  <p>Pilihan 1 tidak tepat karena makan dapat merangsang produksi saliva, dan overeating sendiri bukan penyebab langsung mulut tidak bersih.</p>
  <p>Pilihan 3 salah karena saliva membantu membersihkan mulut.</p>
  <p>Pilihan 4 salah karena menghilangkan plak justru menjaga kebersihan mulut.</p>
  <p>Pilihan 5 salah karena refleks batuk membantu mencegah aspirasi, bukan menyebabkan mulut kotor.</p>
</section>`],
  ['2016-100', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mandi.</strong></p>
  <p>ADL atau Activities of Daily Living adalah aktivitas dasar kehidupan sehari-hari.</p>
  <p>Contohnya adalah makan, berpakaian, berpindah, toileting, grooming, dan mandi.</p>
  <p>Dari pilihan yang ada, mandi termasuk ADL.</p>
  <p>Belanja, memasak, mencuci, dan menggunakan transportasi termasuk IADL atau aktivitas kehidupan terkait, karena lebih kompleks dan berkaitan dengan kehidupan bermasyarakat.</p>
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
console.log(`Updated ${updated} explanations for 2016 batch 091-100.`);
