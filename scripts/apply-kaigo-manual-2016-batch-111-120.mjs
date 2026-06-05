import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2016-111', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Membuat pemicu agar gerakan mengganti pakaian dapat dimulai.</strong></p>
  <p>Jさん memiliki higher brain dysfunction setelah stroke.</p>
  <p>Pada kondisi seperti ini, orang bisa tiba-tiba bingung dengan tindakan yang sebenarnya biasa dilakukan.</p>
  <p>Dalam soal, Jさん memegang jaket, tetapi tidak tahu harus bagaimana untuk mulai mengganti pakaian.</p>
  <p>Respons yang tepat adalah memberi cue atau pemicu gerakan, misalnya menunjukkan bagian lengan baju atau memberi contoh langkah awal.</p>
  <p>Pilihan 1 salah karena menegur hanya membuatnya malu atau bingung, bukan membantu tindakan dimulai.</p>
  <p>Pilihan 2 kurang tepat karena hanya menunggu bisa membuat ia tetap berhenti tanpa tahu langkah berikutnya.</p>
  <p>Pilihan 3 kurang tepat karena menanyakan alasan dapat terasa seperti menekan, padahal masalahnya adalah kesulitan memulai tindakan.</p>
  <p>Pilihan 5 kurang tepat karena instruksi terlalu rinci bisa membuat semakin bingung. Bantuan awal yang sederhana lebih sesuai.</p>
</section>`],
  ['2016-112', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Kursi roda reclining-tilt.</strong></p>
  <p>K君 memiliki cerebral palsy tipe athetosis atau 不随意運動型.</p>
  <p>Ciri utamanya adalah gerakan tidak sadar, misalnya leher dan badan memutar, badan melengkung, atau lengan tiba-tiba ekstensi.</p>
  <p>Kadang ketegangan ototnya meningkat, sehingga gerakan tidak sadar menjadi lebih besar.</p>
  <p>Karena itu, kursi roda yang sesuai harus membantu menjaga postur dan memudahkan perubahan posisi.</p>
  <p>Reclining-tilt wheelchair dapat mengatur sudut sandaran dan posisi duduk, sehingga cocok untuk anak yang sulit mempertahankan posisi duduk stabil.</p>
  <p>Kursi roda biasa atau elektrik biasa tidak cukup membantu masalah postur dan gerakan tidak sadar.</p>
  <p>Kursi roda penggerak satu tangan lebih cocok untuk orang yang hanya dapat memakai satu sisi tubuh.</p>
  <p>Kursi roda manual lift lebih berfokus pada naik-turun posisi, bukan stabilisasi postur untuk cerebral palsy tipe athetosis.</p>
</section>`],
  ['2016-113', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 放課後等デイサービス.</strong></p>
  <p>Ibu K君 mencari tempat agar K君 dapat berinteraksi dengan orang lain selama libur musim panas.</p>
  <p>K君 adalah anak usia sekolah dengan disabilitas, sehingga layanan yang sesuai adalah 放課後等デイサービス.</p>
  <p>Layanan ini digunakan oleh anak dengan disabilitas setelah sekolah, pada hari libur, atau saat liburan panjang seperti summer vacation.</p>
  <p>Tujuannya bukan hanya menjaga anak, tetapi juga memberi tempat aktivitas, latihan sosial, dan interaksi.</p>
  <p>移動支援事業 membantu mobilitas atau keluar rumah, tetapi bukan tempat kegiatan rutin selama libur.</p>
  <p>福祉型障害児入所施設 dan 医療型障害児入所施設 adalah layanan入所 atau tinggal di fasilitas, tidak sesuai karena yang dicari adalah tempat beraktivitas saat liburan.</p>
  <p>保育所等訪問支援 adalah layanan profesional yang datang ke sekolah atau tempat anak berada untuk membantu adaptasi, bukan layanan kegiatan liburan.</p>
</section>`],
  ['2016-114', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Membuat lingkungan yang membuatnya rileks agar ia dapat makan sendiri.</strong></p>
  <p>K君 mengalami cerebral palsy tipe athetosis, dan gerakan tidak sadar dapat membesar saat ia tegang.</p>
  <p>Setelah pergantian kelas, banyak teman baru tidak memahami ucapannya.</p>
  <p>Hubungan dengan teman menjadi tidak lancar, ketegangan otot meningkat, dan gerakan tidak sadar saat makan juga membesar.</p>
  <p>Karena penyebab utama masalah makan adalah ketegangan, dukungan pertama adalah menciptakan lingkungan yang membuatnya rileks.</p>
  <p>Tujuannya agar K君 tetap bisa makan sendiri sebisa mungkin.</p>
  <p>Pilihan 1 bisa membuatnya makin tegang karena komunikasi dengan teman baru sedang sulit.</p>
  <p>Pilihan 2 tidak cukup, karena alat bantu makan tidak menyelesaikan masalah utama jika ketegangan dan gerakan tidak sadar sedang besar.</p>
  <p>Pilihan 4 kurang tepat jika langsung membiasakan bantuan setelah separuh makan, karena fokusnya tetap perlu mendukung kemandirian.</p>
  <p>Pilihan 5 tidak tepat karena meminta teman melakukan介助 dapat membebani teman dan tidak menjadi solusi utama untuk lingkungan sekolah.</p>
</section>`],
  ['2016-115', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 認知症カフェ.</strong></p>
  <p>Mさん didiagnosis Alzheimer type dementia dan mulai jarang berinteraksi dengan orang selain anak dan home helper.</p>
  <p>Anaknya ingin Mさん punya kesempatan keluar rumah dan berbicara dengan orang lain.</p>
  <p>Namun Mさん masih cemas jika harus pergi sendiri ke day service.</p>
  <p>認知症カフェ adalah tempat yang dapat diikuti oleh orang dengan demensia, keluarga, dan warga sekitar.</p>
  <p>Di sana mereka bisa berbicara santai, bertukar informasi, berkonsultasi tentang demensia dan perawatan, serta membangun hubungan sosial.</p>
  <p>Karena anaknya juga bisa ikut bersama Mさん, pilihan ini paling sesuai.</p>
  <p>生活支援ハウス adalah fasilitas untuk lansia yang merasa tidak aman tinggal sendiri, bukan tempat interaksi santai bersama keluarga.</p>
  <p>地域活動支援センター terutama untuk penyandang disabilitas agar dapat beraktivitas dan berinteraksi sosial.</p>
  <p>通所リハビリテーション berfokus pada rehabilitasi, bukan tempat yang bisa digunakan bersama anak untuk mulai berinteraksi secara santai.</p>
  <p>就労継続支援B型 adalah layanan dukungan kerja untuk penyandang disabilitas, sehingga tidak sesuai.</p>
</section>`],
  ['2016-116', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memberi hint gerakan memasak dengan gesture.</strong></p>
  <p>Pada demensia, seseorang kadang berhenti di tengah aktivitas karena lupa langkah berikutnya atau tidak bisa memulai kembali tindakan.</p>
  <p>Dalam kasus Mさん, ia sedang memasak bersama home helper, tetapi gerakannya berhenti di tengah proses.</p>
  <p>Bantuan yang tepat adalah memberi petunjuk sederhana agar ia dapat mengingat dan melanjutkan gerakan sendiri.</p>
  <p>Gesture, seperti menunjuk bahan, memperagakan gerakan mengaduk, atau menunjukkan alat yang perlu dipakai, dapat menjadi hint yang mudah dipahami.</p>
  <p>Pilihan 1 kurang tepat karena hanya menunggu belum tentu membantu Mさん mengingat langkah berikutnya.</p>
  <p>Pilihan 2 salah karena langsung menggantikan pekerjaan akan mengurangi kesempatan Mさん memakai kemampuan yang masih ada.</p>
  <p>Pilihan 4 tidak paling sesuai karena masalahnya bukan alat yang sulit digunakan, tetapi berhenti di tengah urutan tindakan.</p>
  <p>Pilihan 5 kurang tepat karena meminta menghafal prosedur tertulis tidak sesuai dengan kesulitan memori pada demensia.</p>
</section>`],
  ['2016-117', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mencari hal yang masih bisa dilakukan Mさん dan melakukannya bersama.</strong></p>
  <p>Dukungan untuk orang dengan demensia sebaiknya tidak hanya melihat hal yang sudah tidak bisa dilakukan.</p>
  <p>Yang penting adalah menemukan kemampuan yang masih tersisa dan membuat orang tetap ikut beraktivitas.</p>
  <p>Dengan melakukan kegiatan bersama, Mさん dapat merasa aman, tetap punya peran, dan kesempatan aktivitasnya bertambah.</p>
  <p>Pilihan 1 tidak tepat karena belum ada kebutuhan atau keinginan dari Mさん dan keluarga untuk masuk group home.</p>
  <p>Pilihan 2 tidak tepat karena belanja adalah aktivitas sosial yang penting. Jika masih memungkinkan, lebih baik didukung agar aman, bukan langsung dilarang.</p>
  <p>Pilihan 3 kurang cukup karena hanya menonton TV bersama tidak banyak mengubah isolasi dan kurang menstimulasi aktivitas.</p>
  <p>Pilihan 4 salah karena terus menunjukkan kesalahan dapat melukai harga diri dan memperburuk kecemasan.</p>
  <p>Jadi, pendekatan yang paling baik adalah mendukung apa yang Mさん masih bisa lakukan bersama orang terdekat.</p>
</section>`],
  ['2016-118', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Larutan sodium hypochlorite atau 次亜塩素酸ナトリウム溶液.</strong></p>
  <p>Aさん muntah, diare, sakit perut, dan demam setelah makan kerang mentah, sehingga dicurigai infeksi Norovirus.</p>
  <p>Norovirus sangat mudah menyebar melalui muntahan dan feses.</p>
  <p>Untuk membersihkan muntahan yang dicurigai mengandung Norovirus, disinfektan yang efektif adalah larutan sodium hypochlorite.</p>
  <p>Di rumah tangga, bahan ini dikenal sebagai komponen pemutih berbasis klorin, tetapi penggunaannya harus diencerkan dengan konsentrasi yang tepat.</p>
  <p>Air hangat saja tidak cukup membunuh virus.</p>
  <p>Alkohol disinfektan tidak cukup efektif untuk Norovirus.</p>
  <p>Benzalkonium chloride dan chlorhexidine juga bukan pilihan utama untuk muntahan akibat dugaan Norovirus.</p>
  <p>Selain larutan yang benar, petugas juga perlu memakai sarung tangan, masker, dan membuang bahan pembersih dengan aman agar infeksi tidak menyebar.</p>
</section>`],
  ['2016-119', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Tidak melakukan injeksi insulin dan tidak makan pagi dulu.</strong></p>
  <p>Aさん biasanya mengukur gula darah dan menyuntik insulin sendiri sebelum sarapan dengan pengawasan介護福祉職.</p>
  <p>Namun pagi ini ia masih mual, sakit perut, dan tidak nafsu makan.</p>
  <p>Nilai gula darahnya 130 mg/dl dan tidak ada tanda hipoglikemia seperti keringat dingin, berdebar, atau pusing.</p>
  <p>介護福祉職 tidak boleh memutuskan menaikkan atau menurunkan dosis insulin.</p>
  <p>Jika insulin disuntik tetapi pasien tidak makan, risiko gula darah turun terlalu rendah dapat meningkat.</p>
  <p>Karena itu, sambil menunggu laporan kepada perawat, penjelasan paling tepat adalah tidak menyuntik insulin dulu dan tidak memaksakan sarapan.</p>
  <p>Pilihan 1 dan 2 salah karena perubahan dosis insulin adalah keputusan medis.</p>
  <p>Pilihan 3 berbahaya karena menyuntik insulin lalu memaksa makan saat mual dan sakit perut tidak tepat.</p>
  <p>Pilihan 4 juga kurang tepat karena tetap menyuruh makan walaupun Aさん mual dan tidak nafsu makan.</p>
</section>`],
  ['2016-120', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. "Sampai ingin mati, berarti Ibu sangat menderita ya."</strong></p>
  <p>Setelah sakit, Aさん sering terlihat melamun, tidak bersemangat, dan mengatakan "karena berat sekali, saya ingin mati".</p>
  <p>Ini menunjukkan kemungkinan keadaan depresi atau tekanan psikologis yang serius.</p>
  <p>Saat seseorang mengatakan ingin mati, respons pertama bukan menasihati, menyalahkan, atau mengalihkan pembicaraan.</p>
  <p>介護福祉職 perlu menerima dan mencerminkan perasaan orang tersebut, agar ia merasa didengar.</p>
  <p>Pilihan 2 tepat karena menunjukkan pemahaman terhadap rasa sakit batin Aさん.</p>
  <p>Pilihan 1 dan 5 salah karena menghindari pembicaraan tentang penderitaan. Ini bisa membuat Aさん merasa tidak dipahami.</p>
  <p>Pilihan 3 salah karena dapat terdengar seperti melarang mengungkapkan perasaan.</p>
  <p>Pilihan 4 salah karena membuat Aさん merasa bersalah karena membuat orang sekitar ikut susah.</p>
  <p>Dalam kondisi seperti ini, setelah mendengarkan dengan empati,介護福祉職 juga perlu melaporkan kepada perawat atau tenaga profesional terkait.</p>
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
console.log(`Updated ${updated} explanations for 2016 batch 111-120.`);
