import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2012-071', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Fungsi imun menurun.</strong></p>
  <p>老化 menyebabkan banyak perubahan tubuh. Perubahan ini membuat lansia lebih mudah sakit dan gejalanya kadang tidak jelas.</p>
  <p>Pilihan 5 benar karena免疫機能 menurun seiring penuaan. Akibatnya lansia lebih mudah terkena infeksi dan pemulihannya bisa lebih lambat.</p>
  <p>Pilihan 1 salah karena kulit lansia biasanya lebih kering, bukan lebih lembap.</p>
  <p>Pilihan 2 salah karena味覚 biasanya menurun, sehingga rasa makanan bisa terasa kurang kuat.</p>
  <p>Pilihan 3 salah karena血中ヘモグロビン tidak meningkat sebagai ciri umum penuaan. Lansia justru dapat mengalami anemia karena berbagai sebab.</p>
  <p>Pilihan 4 salah karena saat sakit, lansia sering tidak menunjukkan gejala典型的. Misalnya infeksi berat bisa muncul tanpa demam tinggi.</p>
  <p>Intinya: pada lansia, daya tahan tubuh turun dan tanda penyakit bisa tidak khas.</p>
</section>`],
  ['2012-072', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 心疾患.</strong></p>
  <p>Soal ini menanyakan penyakit yang biasanya <strong>tidak</strong> disertaiかゆみ. Gatal dapat muncul karena gangguan metabolisme, ginjal, hati, empedu, atau kulit kering.</p>
  <p>Pilihan 2 benar karena心疾患 sendiri biasanya tidak menimbulkanかゆみ sebagai gejala umum.</p>
  <p>Pilihan 1糖尿病 dapat disertai gatal karena kulit kering, infeksi, atau gangguan saraf.</p>
  <p>Pilihan 3慢性腎不全 sering menyebabkanかゆみ karena penumpukan zat sisa metabolisme.</p>
  <p>Pilihan 4肝疾患 dapat menyebabkan gatal, terutama bila ada gangguan metabolisme empedu.</p>
  <p>Pilihan 5胆道疾患 juga dapat menyebabkan gatal karena gangguan aliran empedu dan bilirubin.</p>
  <p>Jadi, gatal yang terus-menerus pada lansia tidak boleh dianggap hanya kulit kering; perlu pikirkan penyakit dasar.</p>
</section>`],
  ['2012-073', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Penurunan骨密度.</strong></p>
  <p>老化 pada運動器系 menyebabkan tulang, sendi, dan otot menjadi lebih lemah. Ini meningkatkan risiko jatuh dan patah tulang.</p>
  <p>Pilihan 1 benar karena骨密度 menurun seiring usia, terutama pada lansia, sehingga osteoporosis dan fraktur lebih mudah terjadi.</p>
  <p>Pilihan 2 salah karena関節液 tidak meningkat sebagai perubahan umum; kelenturan sendi biasanya menurun.</p>
  <p>Pilihan 3 salah karena関節可動域 cenderung menyempit, bukan melebar.</p>
  <p>Pilihan 4 salah karena筋量 cenderung berkurang. Penurunan massa otot disebutサルコペニア.</p>
  <p>Pilihan 5 salah karena下肢筋力 biasanya menurun, sehingga keseimbangan dan kemampuan berjalan ikut turun.</p>
  <p>Intinya: penuaan membuat tulang rapuh, otot berkurang, sendi kaku, dan risiko jatuh meningkat.</p>
</section>`],
  ['2012-074', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 老年期うつ病 sering berkaitan dengan gejala fisik.</strong></p>
  <p>気分障害 pada lansia kadang tidak tampak sebagai “sedih” saja. Keluhan fisik, kurang energi, sulit tidur, nafsu makan turun, atau nyeri dapat menonjol.</p>
  <p>Pilihan 4 benar karena老年期うつ病 sering muncul bersama身体症状, sehingga mudah disangka hanya penyakit fisik.</p>
  <p>Pilihan 1 salah karena双極性感情障害 tidak banyak pertama kali muncul pada老年期.</p>
  <p>Pilihan 2 salah karena抑うつ気分 pada lansia tidak selalu lebih berat daripada orang muda; yang khas adalah keluhannya bisa berbeda dan terselubung.</p>
  <p>Pilihan 3 salah karena感情失禁 dapat terlihat pada lansia, terutama bila ada gangguan otak atau kontrol emosi.</p>
  <p>Pilihan 5 tidak tepat sebagai pernyataan umum karena自殺率 tidak bisa disederhanakan hanya “semakin tua pasti semakin tinggi” tanpa melihat jenis kelamin, kondisi sosial, penyakit, dan faktor lain.</p>
  <p>Jadi, pada lansia, depresi sering tersembunyi di balik keluhan tubuh dan perubahan aktivitas sehari-hari.</p>
</section>`],
  ['2012-075', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Semakin lanjut usia, semakin banyak orang yang tidak mengeluh nyeri.</strong></p>
  <p>急性心筋梗塞 biasanya berbahaya dan perlu penanganan cepat. Namun pada lansia, gejala bisa tidak khas.</p>
  <p>Pilihan 2 benar karena lansia dapat mengalami心筋梗塞 tanpa keluhan nyeri dada yang jelas. Kadang hanya tampak sesak, lemas, mual, gelisah, atau penurunan kesadaran.</p>
  <p>Pilihan 1 salah karenaニトログリセリン biasanya lebih efektif pada狭心症. Nyeri心筋梗塞 sering tidak hilang hanya dengan itu.</p>
  <p>Pilihan 3 salah karena nyeri心筋梗塞 umumnya lebih kuat dan lebih lama daripada狭心症, meskipun pada lansia bisa tidak jelas.</p>
  <p>Pilihan 4 salah karena nyeri心筋梗塞 tidak hilang hanya dengan安静.</p>
  <p>Pilihan 5 salah karena nyerinya biasanya berlangsung lebih lama dari beberapa menit.</p>
  <p>Intinya: pada lansia, jangan menunggu nyeri dada khas. Perubahan mendadak seperti sesak, lemah, atau pucat juga perlu dicurigai.</p>
</section>`],
  ['2012-076', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Banyak penyakit akut yang dapat sembuh sempurna.</strong></p>
  <p>Soal ini meminta pernyataan yang <strong>salah</strong> tentang ciri penyakit pada lansia. Penyakit lansia sering kompleks dan tidak sederhana.</p>
  <p>Pilihan 2 salah karena lansia lebih sering memiliki penyakit kronis, beberapa penyakit bersamaan, dan pemulihan yang tidak selalu sempurna.</p>
  <p>Pilihan 1 benar karena障害 organ yang tersembunyi sering ada, meskipun gejala belum jelas.</p>
  <p>Pilihan 3 benar karena多疾患の合併 sering terjadi, misalnya hipertensi, diabetes, penyakit jantung, dan gangguan ginjal bersamaan.</p>
  <p>Pilihan 4 benar karena個人差 besar. Usia sama belum tentu kemampuan dan kondisi kesehatannya sama.</p>
  <p>Pilihan 5 benar karena efek samping obat lebih mudah muncul akibat perubahan fungsi hati, ginjal, dan banyaknya obat yang diminum.</p>
  <p>Jadi, penyakit lansia perlu dilihat menyeluruh: banyak faktor, banyak penyakit, dan respons obat berbeda.</p>
</section>`],
  ['2012-077', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Berfokus pada pengobatan行動・心理症状（BPSD）.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong>. グループホーム untuk認知症 menekankan kehidupan sehari-hari yang aman, akrab, dan sesuai kemampuan pengguna.</p>
  <p>Pilihan 3 tidak tepat karenaケア diグループホーム bukan terutama “mengobati BPSD”. Fokusnya adalah memahami penyebab perilaku, menciptakan lingkungan tenang, dan mendukung生活 pengguna.</p>
  <p>Pilihan 1 tepat karenaなじみの関係 membantu pengguna merasa aman.</p>
  <p>Pilihan 2 tepat karena pengguna認知症 tetap memiliki kemampuan.介護職 perlu membuat場面 agar kemampuan itu muncul.</p>
  <p>Pilihan 4 tepat karena家庭的な環境 adalah ciri pentingグループホーム.</p>
  <p>Pilihan 5 tepat karena地域との交流 membantu menjaga hubungan sosial dan kehidupan yang tidak terisolasi.</p>
  <p>Intinya:認知症ケア bukan hanya menghilangkan gejala, tetapi membuat orang tetap hidup sebagai dirinya.</p>
</section>`],
  ['2012-078', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 法人 juga dapat dipilih sebagai後見人.</strong></p>
  <p>成年後見制度 membantu orang yang判断能力 menurun agar hak dan harta mereka terlindungi. 法定後見 dimulai melalui家庭裁判所 setelah kemampuan menilai sudah menurun.</p>
  <p>Pilihan 4 benar karena後見人 tidak selalu individu.法人, seperti社会福祉法人 atau lembaga profesional, juga dapat dipilih.</p>
  <p>Pilihan 1 salah karena kontrak sebelum判断能力 menurun adalah任意後見, bukan法定後見.</p>
  <p>Pilihan 2 salah karena申立て人 tidak hanya本人 atau keluarga sampai empat derajat;市町村長 juga dapat mengajukan dalam kondisi tertentu.</p>
  <p>Pilihan 3 salah karena申立て diajukan ke家庭裁判所 wilayah alamat本人, bukan ke都道府県.</p>
  <p>Pilihan 5 salah karena tugas後見人 pada dasarnya mengurus perlindungan hukum dan harta selama本人 hidup. Mengurus葬儀 setelah kematian bukan kewajiban otomatis sebagai tugas後見.</p>
  <p>Jadi, bedakan任意後見 sebelum menurun dan法定後見 setelah判断能力 menurun.</p>
</section>`],
  ['2012-079', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 認知症対応型通所介護.</strong></p>
  <p>Bさん mengalami認知症, membutuhkan見守り dan介助 dalam kehidupan sehari-hari, memakaiおむつ karena失禁, dan istrinya mulai lelah. Tujuannya adalah tetap tinggal di rumah untuk saat ini.</p>
  <p>Pilihan 1 benar karena認知症対応型通所介護 memberi tempat kegiatan siang hari untuk orang dengan認知症. Ini membantu Bさん mendapat aktivitas danケア, sekaligus memberi休息 bagi istri.</p>
  <p>Pilihan 2認知症対応型共同生活介護 adalahグループホーム, yaitu layanan tinggal bersama. Karena soal menanyakan agar tetap在宅, ini belum pilihan pertama.</p>
  <p>Pilihan 3通所リハビリテーション berfokus pada rehabilitasi. Masalah utama Bさん adalah認知症ケア dan beban keluarga.</p>
  <p>Pilihan 4居宅療養管理指導 adalah arahan medis di rumah dari dokter atau tenaga medis, bukan dukungan kegiatan harian utama.</p>
  <p>Pilihan 5特定施設入居者生活介護 adalah layanan untuk orang yang tinggal di施設 tertentu, bukan mempertahankan kehidupan di rumah.</p>
  <p>Intinya: untuk認知症 di rumah dan keluarga mulai lelah,通所 layanan khusus認知症 dapat menjadi dukungan awal yang tepat.</p>
</section>`],
  ['2012-080', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 運動失調.</strong></p>
  <p>Soal ini meminta gejala yang biasanya <strong>tidak</strong> termasuk gejala認知症. 認知症 terutama memengaruhi fungsi kognitif seperti ingatan, bahasa, orientasi, dan penilaian.</p>
  <p>Pilihan 2 benar karena運動失調 adalah gangguan koordinasi gerakan, misalnya gerakan tidak stabil seperti pada gangguan cerebellum. Ini bukan gejala utama yang biasa terlihat pada認知症.</p>
  <p>Pilihan 1記憶障害 adalah gejala認知症 yang sangat umum.</p>
  <p>Pilihan 3失語 dapat muncul sebagai gangguan bahasa pada認知症.</p>
  <p>Pilihan 4見当識障害, seperti bingung waktu atau tempat, juga sering muncul.</p>
  <p>Pilihan 5判断力の低下 adalah bagian dari penurunan fungsi kognitif pada認知症.</p>
  <p>Jadi,認知症 = masalah kognitif dan kehidupan sehari-hari;運動失調 lebih mengarah ke gangguan koordinasi gerak.</p>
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
console.log(`Updated ${updated} explanations for 2012 batch 071-080.`);
