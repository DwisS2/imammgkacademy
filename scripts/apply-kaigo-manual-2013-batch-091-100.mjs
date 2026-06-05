import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2013-091', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. “Tidak bisa merawat anak pasti terasa berat, ya.”</strong></p>
  <p>Dさん mengalamiうつ病, tidak bisa tidur, sulit fokus, dan merasa dirinya gagal sebagai ibu. Pada orang dengan depresi, respons pertama yang penting adalah mendengar dan berempati.</p>
  <p>Pilihan 3 benar karena menerima rasa sakit Dさん tanpa menyalahkan dan tanpa memaksa.</p>
  <p>Pilihan 1 salah karena “cepat sembuh demi keluarga” terdengar seperti tekanan.</p>
  <p>Pilihan 2 salah karena menyarankan旅行 terlalu ringan dan tidak sesuai dengan kondisi Dさん yang sering berbaring dan menarik diri.</p>
  <p>Pilihan 4 salah karena menyuruh頑張る dalam pekerjaan rumah dapat memperberat rasa bersalah.</p>
  <p>Pilihan 5 salah karena menyalahkan ucapan berulang Dさん dan dapat memperburuk depresi.</p>
  <p>Prinsip対応 untukうつ病: jangan menegur atau memaksa semangat; dengarkan, pahami, dan dukung istirahat yang cukup.</p>
</section>`],
  ['2013-092', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 染色体異常.</strong></p>
  <p>ダウン症候群 disebabkan oleh kelainan kromosom. Umumnya, kromosom nomor 21 yang biasanya berpasangan dua menjadi tiga, disebut trisomi 21.</p>
  <p>Pilihan 2 benar karena penyebab utamanya adalah染色体異常.</p>
  <p>Pilihan 1胎内感染, pilihan 3劣性遺伝, pilihan 4先天性代謝異常, dan pilihan 5核黄疸 bukan penyebabダウン症候群.</p>
  <p>Catatan belajar:ダウン症候群 adalah疾患先天性 yang termasuk kelainan genetik/kromosom, dan frekuensinya meningkat seiring usia ibu saat melahirkan.</p>
</section>`],
  ['2013-093', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Rasa cemas terhadap perubahan sangat kuat.</strong></p>
  <p>広汎性発達障害 adalah kelompok gangguan perkembangan yang memengaruhi sosialitas dan komunikasi. Di dalamnya termasuk自閉症 danアスペルガー症候群.</p>
  <p>Pilihan 2 benar karena salah satu cirinya adalahこだわり kuat terhadap pola tertentu. Perubahan dari pola itu dapat menimbulkan kecemasan besar.</p>
  <p>Pilihan 1 salah karena幻覚 dan妄想 bukan ciri utama広汎性発達障害. Yang dapat muncul adalah感覚過敏.</p>
  <p>Pilihan 3 salah karena justru sulit membaca suasana dan maksud orang lain.</p>
  <p>Pilihan 4 salah karena麻痺性構音障害 bukan gejala広汎性発達障害.</p>
  <p>Pilihan 5 salah karena kerja sama kelompok sering sulit akibat kesulitan komunikasi sosial danこだわり.</p>
  <p>Jadi, kata kunci広汎性発達障害: komunikasi sosial sulit,こだわり, dan cemas terhadap perubahan.</p>
</section>`],
  ['2013-094', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menahan keinginan, kecemasan, atau penderitaan yang tidak ingin diakui di bawah sadar.</strong></p>
  <p>抑圧 adalah mekanisme pertahanan diri yang membuat pikiran atau perasaan menyakitkan tidak muncul ke kesadaran. Ini termasuk mekanisme pertahanan ego yang dasar.</p>
  <p>Pilihan 1 benar karena menjelaskan抑圧.</p>
  <p>Pilihan 2 salah karena tidak mengakui disabilitas dan percaya akan kembali seperti semula adalah否認.</p>
  <p>Pilihan 3 salah karena kembali bersikap seperti anak kecil disebut退行.</p>
  <p>Pilihan 4 salah karena membenarkan diri untuk menghindari rasa gagal atau rendah diri disebut合理化.</p>
  <p>Pilihan 5 salah karena menunjukkan sikap berlawanan untuk terlihat kuat disebut反動形成.</p>
  <p>Tips: 否認 = tidak mengakui; 抑圧 = ditekan ke bawah sadar; 合理化 = mencari alasan pembenaran.</p>
</section>`],
  ['2013-095', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Membuatサービス等利用計画.</strong></p>
  <p>相談支援専門員 adalah profesi yang membantu pengguna障害福祉 memilih dan mengatur layanan. Tugas utamanya adalah相談支援 dan perencanaan penggunaan layanan.</p>
  <p>Pilihan 3 benar karena相談支援専門員 membuat <strong>サービス等利用計画</strong>.</p>
  <p>Pilihan 1 salah karena調査・診断・判定 bukan tugas相談支援専門員. Diagnosis dilakukan tenaga medis, dan判定 dilakukan lembaga/行政 sesuai制度.</p>
  <p>Pilihan 2 salah karena pelatihan kemampuan kerja adalah isi layanan seperti就労支援, bukan tugas utama相談支援専門員.</p>
  <p>Pilihan 4 salah karena個別支援計画 dibuat olehサービス管理責任者.</p>
  <p>Pilihan 5 salah karena介護 saat移動外出 adalah tugas layanan seperti移動支援 atau行動援護, bukan相談支援専門員.</p>
  <p>Bedakan:相談支援専門員 = サービス等利用計画. サービス管理責任者 = 個別支援計画.</p>
</section>`],
  ['2013-096', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menghormati cara介護 ibu sambil mengusulkan cara yang mengurangi beban pinggang.</strong></p>
  <p>Ibu Eさん sudah lama merawat Eさん dan mungkin punya cara sendiri. Namun体位変換 memberi beban besar pada pinggang, dan ibu mulai mengeluh腰痛.</p>
  <p>Pilihan 3 benar karena menghormati cara yang sudah dilakukan ibu, sambil memberi saran teknik yang lebih aman, misalnya prinsipボディメカニクス.</p>
  <p>Pilihan 1 salah karena meskipun ibu berkata介護 bukan beban, keluhan腰痛 perlu diperhatikan.</p>
  <p>Pilihan 2 salah karena memberiコルセット bukan wewenang atau solusi utama介護職.</p>
  <p>Pilihan 4 salah karena memaksa mengubah生活 Eさん dari bed ke tatami tidak menghormati gaya hidup dan belum tentu mengurangi beban.</p>
  <p>Pilihan 5 salah karena membuat makanan untuk dua orang bukan solusi langsung untuk masalah腰痛 dan bisa keluar dari ruang layanan.</p>
  <p>Prinsipnya: dukung keluarga tanpa menyalahkan, dan usulkan cara介護 yang lebih ringan serta aman.</p>
</section>`],
  ['2013-097', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 抑うつ状態.</strong></p>
  <p>Fさん menjadi sering murung setelah suaminya meninggal, kemudian kehilangan kemampuan berjalan setelah patah tulang, masuk fasilitas, dan mulai mengatakan “ingin mati”. Ini menunjukkan depresi atau抑うつ状態.</p>
  <p>Pilihan 5 benar karena抑うつ状態 adalah kondisi mood turun, kehilangan minat, aktivitas menurun, dan dapat disertai pikiran ingin mati.</p>
  <p>Pilihan 1 salah karena不安神経症 biasanya ditandai kecemasan dengan keluhan tubuh seperti berdebar, gemetar, atau sakit kepala. Soal tidak menunjukkan itu.</p>
  <p>Pilihan 2 salah karenaストレス反応 bisa sementara dan luas. Dari gejala yang lama dan ucapan ingin mati,抑うつ状態 lebih tepat.</p>
  <p>Pilihan 3 salah karena tidak ada informasi khas認知症 seperti記憶障害 atau見当識障害.</p>
  <p>Pilihan 4 salah karena恐怖症 adalah rasa takut berlebihan terhadap objek/situasi tertentu, tidak dijelaskan di soal.</p>
  <p>Jadi, kata kunci “murung lama” dan “ingin mati” mengarah ke抑うつ状態.</p>
</section>`],
  ['2013-098', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 手続き記憶.</strong></p>
  <p>手続き記憶 adalah ingatan tentang keterampilan, prosedur, dan cara melakukan sesuatu. Contohnya naik sepeda, memainkan alat musik, memasak dengan kebiasaan lama, atau teknik kerja yang dulu dikuasai.</p>
  <p>Pilihan 1 benar karena keterampilan yang dipelajari saat muda dan masih bertahan lama pada lansia termasuk手続き記憶.</p>
  <p>Pilihan 2 salah karena意味記憶 adalah ingatan tentang arti kata, pengetahuan umum, dan fakta.</p>
  <p>Pilihan 3 salah karenaエピソード記憶 adalah ingatan tentang pengalaman pribadi dan peristiwa.</p>
  <p>Pilihan 4 salah karena短期記憶 adalah ingatan jangka pendek yang hanya bertahan sebentar.</p>
  <p>Pilihan 5 salah karena感覚記憶 adalah ingatan sangat singkat pada tingkat sensasi, sebelum disadari jelas.</p>
  <p>Tips: “tubuh masih ingat caranya” = 手続き記憶.</p>
</section>`],
  ['2013-099', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Ekstensi肘関節 terjadi karena kontraksi上腕三頭筋.</strong></p>
  <p>上腕三頭筋 berada di bagian belakang lengan atas, sering disebut area “二の腕”. Otot ini berperan meluruskan siku.</p>
  <p>Pilihan 5 benar karena肘関節の伸展 dilakukan oleh上腕三頭筋.</p>
  <p>Pilihan 1 salah karena膝関節の伸展 dilakukan oleh大腿四頭筋. 大腿二頭筋 justru berperan dalam fleksi lutut.</p>
  <p>Pilihan 2 salah karena股関節の伸展 terutama dilakukan oleh大殿筋, bukan大腿四頭筋.</p>
  <p>Pilihan 3 salah karena足関節の背屈 dilakukan oleh前脛骨筋. 下腿三頭筋 berperan pada plantar flexion atau底屈.</p>
  <p>Pilihan 4 salah karena手関節の背屈 dilakukan oleh otot ekstensor pergelangan, bukan上腕二頭筋.</p>
  <p>Ringkasnya: bisep menekuk siku, trisep meluruskan siku.</p>
</section>`],
  ['2013-100', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 左心房.</strong></p>
  <p>動脈血 adalah darah yang kaya oksigen. Dalam jantung, darah kaya oksigen mengalir di sisi kiri, yaitu左心房 dan左心室.</p>
  <p>Pilihan 5 benar karena左心房 menerima darah kaya oksigen dari paru-paru melalui肺静脈.</p>
  <p>Pilihan 1 dan 2 salah karena右心室 dan右心房 berisi静脈血, yaitu darah yang sudah kembali dari seluruh tubuh dan rendah oksigen.</p>
  <p>Pilihan 3 salah karena三尖弁 adalah katup antara右心房 dan右心室, sehingga berhubungan dengan aliran静脈血.</p>
  <p>Pilihan 4 salah meskipun namanya肺動脈. 肺動脈 membawa静脈血 dari右心室 ke paru-paru untuk mengambil oksigen.</p>
  <p>Tips hafalan: sisi kiri jantung =動脈血. sisi kanan jantung =静脈血. Pengecualian nama:肺動脈 membawa静脈血,肺静脈 membawa動脈血.</p>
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
console.log(`Updated ${updated} explanations for 2013 batch 091-100.`);
