import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2013-111', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Karena Hさん sedang berolahraga,介護職 memberi dukungan/semangat.</strong></p>
  <p>Hさん berkata ingin sebisa mungkin mengelola kesehatannya sendiri dan tetap tinggal di施設. Dukungan介護職 harus menghormati niat mandiri ini.</p>
  <p>Pilihan 1 benar karena olahraga membantu kontrol糖尿病 dan sesuai dengan keinginan Hさん untuk mengelola kesehatan sendiri.</p>
  <p>Pilihan 2 salah karena langsung menolak saat diminta membersihkan kamar tidak tepat. Lebih baik確認 situasi, lalu lakukan bersama atau dukung bagian yang bisa dilakukan Hさん.</p>
  <p>Pilihan 3 salah karena menegur soal間食 di depan teman dekat dapat melukai harga diri Hさん. Perlu bicara secara pribadi dan hati-hati.</p>
  <p>Pilihan 4 salah karena見守りインスリン注射 tetap penting untuk kesehatan, seperti waktu suntik dan jumlah insulin.</p>
  <p>Pilihan 5 salah karena dalamグリーフケア, jika Hさん ingin berbicara tentang istrinya,介護職 perlu傾聴.</p>
  <p>Jadi, dukungan yang tepat adalah mendorong usaha sehat Hさん tanpa mengambil alih kemandiriannya.</p>
</section>`],
  ['2013-112', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mendengarkan perasaan Jさん tentang kehidupannya sekarang.</strong></p>
  <p>Jさん sejak awal takut jatuh dan jarang keluar. Setelah masuk施設 yang belum familiar, rasa tidak aman semakin kuat. Ia mulai tidak keluar kamar, tidak bicara dengan orang lain, bahkan makan di tempat tidur.</p>
  <p>Pilihan 3 benar karena langkah pertama adalah memahami pikiran dan kecemasan Jさん. Dari sana baru bisa membuat dukungan yang sesuai.</p>
  <p>Pilihan 1 salah karena hanya menyemangati agar melakukan sendiri tidak menyentuh penyebab kecemasannya.</p>
  <p>Pilihan 2 salah karena berulang kali memaksa keluar kamar dapat menambah tekanan.</p>
  <p>Pilihan 4 salah karena menjelaskan寝食分離 saja belum cukup jika penyebabnya adalah不安.</p>
  <p>Pilihan 5 salah karena mengikuti semua keinginan tanpa asesmen bisa memperkuat isolasi dan menurunkan生活機能.</p>
  <p>Prinsipnya: saat perilaku berubah, dengarkan dulu alasan dan perasaan di balik perilaku itu.</p>
</section>`],
  ['2013-113', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Faktor fisik本人 dan situasi sekitar memengaruhi gejala.</strong></p>
  <p>Jさん memiliki血管性認知症. Gejalanya dapat berfluktuasi, kadang tampak tenang, kadang tidak stabil. Kondisi tubuh, waktu, lingkungan, dan hubungan dengan orang sekitar dapat memengaruhi perilaku.</p>
  <p>Pilihan 3 benar karena tindakan agresif atau穏やかさ pada hari berbeda termasuk行動・心理症状 yang dipengaruhi kondisi tubuh dan lingkungan.</p>
  <p>Pilihan 1 salah karena gejala seperti ini tidak sama pada semua認知症. Jenis認知症 dan個人差 besar.</p>
  <p>Pilihan 2 salah karena ini bukan中核症状. 中核症状 adalah記憶障害,見当識障害,判断力低下, dan sejenisnya.</p>
  <p>Pilihan 4 salah karena gejala dapat berubah seiring perkembangan認知症 dan perubahan lingkungan.</p>
  <p>Pilihan 5 salah karena perilaku ini tidak hanya khas初期. Dapat muncul pada berbagai tahap.</p>
  <p>Jadi, untukBPSD, lihat pemicu: kondisi fisik, kecemasan, waktu, orang yang ditemui, dan lingkungan.</p>
</section>`],
  ['2013-114', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Merencanakanレクリエーション yang memanfaatkan keahlian Jさん.</strong></p>
  <p>Jさん jarang berhubungan dengan sekitar, tetapi ia tampak cerah saat membanggakan pengalaman sebagai instruktur空手. Ini adalah petunjuk penting tentang minat dan identitas dirinya.</p>
  <p>Pilihan 5 benar karena memanfaatkan特技 dapat meningkatkan生きがい, QOL, dan menjadi pintu untuk berinteraksi dengan penghuni lain.</p>
  <p>Pilihan 1ポータブルトイレ tidak berhubungan dengan masalah utama dalam soal.</p>
  <p>Pilihan 2部屋替え dan pilihan 3 mengubah posisi tempat tidur dapat menambah kebingungan karena Jさん sudah cemas di lingkungan baru.</p>
  <p>Pilihan 4 salah karena langsung mendorong program kelompok umum mungkin terlalu berat bagi Jさん yang belum nyaman berinteraksi.</p>
  <p>Jadi, mulai dari hal yang punya makna bagi本人, bukan dari program yang dipaksakan.</p>
</section>`],
  ['2013-115', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 介護保険法.</strong></p>
  <p>Kさん berusia 43 tahun dan memiliki関節リウマチ. Dalam介護保険, orang 40 sampai 64 tahun adalah第2号被保険者 dan dapat menggunakan layanan介護保険 jika memiliki特定疾病 yang ditentukan.</p>
  <p>Pilihan 2 benar karena関節リウマチ termasuk salah satu特定疾病, sehingga layanan yang diprioritaskan adalah berdasarkan介護保険法.</p>
  <p>Pilihan 1障害者自立支援法 dapat terkait dukungan障害, tetapi jika対象 adalah介護保険特定疾病 dan layanan介護保険 dapat digunakan,介護保険が優先.</p>
  <p>Pilihan 3難病対策要綱, pilihan 4障害者基本法, dan pilihan 5生活保護法 bukan制度 prioritas untuk訪問系サービス dalam kasus ini.</p>
  <p>Tips: usia 40-64 + 特定疾病 seperti関節リウマチ atauパーキンソン病 = cek介護保険第2号被保険者.</p>
</section>`],
  ['2013-116', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 大腿骨骨頭の高さ.</strong></p>
  <p>Kさん memiliki関節リウマチ, rentang gerak肩関節 dan肘関節 sempit, serta股関節 sulit menekuk. Lingkungan toilet perlu dibuat agar gerakan sendi yang sakit tidak terlalu banyak.</p>
  <p>Pilihan 1 benar karena posisiトイレットペーパー di kanan depan sekitar tinggi大腿骨骨頭 mudah dijangkau saat duduk di便座, tanpa harus mengangkat lengan terlalu tinggi atau membungkuk terlalu rendah.</p>
  <p>Pilihan 2上腕骨中間部 dan pilihan 4鎖骨 terlalu tinggi bagi kondisi bahu dan siku yang terbatas.</p>
  <p>Pilihan 3脛骨中間部 dan pilihan 5腓骨中間部 terlalu rendah, sehingga perlu membungkuk dan membebani股関節.</p>
  <p>Jadi, prinsipnya adalah menaruh benda di zona jangkauan alami saat duduk, sekitar paha/hip, agar gerakan sendi minimal.</p>
</section>`],
  ['2013-117', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Bagian sendok untuk menyendok dibengkokkan ke kiri.</strong></p>
  <p>Kさん右利き, tetapi rentang gerak肩関節 dan肘関節 sempit, sehingga sulit membawa makanan ke mulut. Masalahnya bukan terutama berat atau pegangan, tetapi jarak dan sudut gerak.</p>
  <p>Pilihan 5 benar karena sendok yang bagian ujungnya bengkok ke kiri membuat makanan lebih mudah dibawa ke mulut dengan gerakan lengan kanan yang lebih sedikit.</p>
  <p>Pilihan 1 salah karena meringankan sendok tidak menyelesaikan keterbatasan rentang gerak.</p>
  <p>Pilihan 2 salah karena memperpendek gagang justru belum tentu membantu membawa makanan ke mulut.</p>
  <p>Pilihan 3 salah karena pegangan tebal membantu saat sulit menggenggam, tetapi soal menekankan bahu dan siku sulit bergerak.</p>
  <p>Pilihan 4 salah karena memperbesar sendok bisa membuat makan lebih sulit dan meningkatkan risiko tumpah.</p>
  <p>Jadi, alat bantu harus disesuaikan dengan masalah utama: keterbatasan gerak bahu/siku.</p>
</section>`],
  ['2013-118', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Sering berbicara tentang dirinya sendiri atau hal yang ia sukai.</strong></p>
  <p>L君 didiagnosisアスペルガー症候群. Ciri umumnya adalah perkembangan bahasa dan kognitif tidak terlambat, tetapi ada kesulitan komunikasi sosial, membaca suasana, dan memahami minat lawan bicara.</p>
  <p>Pilihan 3 benar karena L君 sering bicara panjang tentang hal yang menarik baginya dan kadang mengatakan hal yang tidak sopan tanpa niat buruk.</p>
  <p>Pilihan 1 salah karenaアスペルガー症候群 pada dasarnya tidak ditandai keterlambatan bahasa.</p>
  <p>Pilihan 2 salah karena soal tidak menunjukkan kesulitan berhitung.</p>
  <p>Pilihan 4 salah karena動き回る lebih mengarah ke多動, bukan ciri utama yang ditunjukkan dalam kasus.</p>
  <p>Pilihan 5 salah karena lupa barang berulang tidak menjadi ciri utama kasus ini.</p>
  <p>Jadi, kata kunci kasus ini adalahこだわり,感覚過敏, dan komunikasi satu arah tentang minat sendiri.</p>
</section>`],
  ['2013-119', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memastikan jadwal bersama L君.</strong></p>
  <p>L君 memilikiこだわり kuat dan menjadi gelisah saat pola berubah. Ia juga sensitif terhadap suara besar. Karena itu, dukungan harus membuat kegiatan dapat diprediksi.</p>
  <p>Pilihan 5 benar karena確認予定 bersama setiap hari memberi struktur dan rasa aman bagi L君.</p>
  <p>Pilihan 1 salah karena memberi banyak instruksi sekaligus dapat membingungkan.</p>
  <p>Pilihan 2 salah karena mengganti sepatu setiap hari justru memicu kecemasan karena sepatu adalah objekこだわり.</p>
  <p>Pilihan 3 salah karena suara besar dapat menyakitkan atau membuat tidak nyaman karena感覚過敏.</p>
  <p>Pilihan 4 salah karena memotong pembicaraan secara paksa dapat membuat L君 bingung atau tidak stabil. Perlu cara yang jelas dan tenang.</p>
  <p>Prinsipnya: berikan struktur, prediksi, instruksi singkat, dan kurangi rangsangan yang mengganggu.</p>
</section>`],
  ['2013-120', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 行動援護.</strong></p>
  <p>L君 memilikiアスペルガー症候群 dan membutuhkan dukungan saat pergi ke kolam renang di地域. Untuk orang dengan intellectual/mental disability yang memiliki kesulitan perilaku saat bergerak di luar, layanan yang sesuai adalah行動援護.</p>
  <p>Pilihan 4 benar karena行動援護 ditujukan bagi orang dengan知的障害 atau精神障害 yang memiliki kesulitan besar dalam行動 dan membutuhkan dukungan saat外出.</p>
  <p>Pilihan 1自立訓練 adalah layanan untuk latihan fungsi tubuh atau kehidupan sehari-hari, bukan pendampingan keluar dalam kasus ini.</p>
  <p>Pilihan 2同行援護 salah karena layanan ini terutama untuk orang dengan視覚障害.</p>
  <p>Pilihan 3重度障害者等包括支援 adalah dukungan komprehensif untuk disabilitas sangat berat.</p>
  <p>Pilihan 5コミュニケーション支援 adalah dukungan seperti手話通訳 atau要約筆記 untuk hambatan komunikasi pendengaran/bahasa.</p>
  <p>Tips pembeda: 視覚障害 = 同行援護. 知的・精神障害 dengan kesulitan perilaku saat外出 = 行動援護.</p>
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
console.log(`Updated ${updated} explanations for 2013 batch 111-120.`);
