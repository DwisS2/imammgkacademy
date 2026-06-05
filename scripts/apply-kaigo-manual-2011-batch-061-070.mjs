import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2011-061', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. C型肝炎.</strong></p>
  <p>Soal ini menanyakan penyebab肝硬変 yang paling banyak di Jepang pada konteks soal lama. Saat itu,ウイルス性肝炎 terutamaC型肝炎 sangat besar perannya.</p>
  <p>Pilihan 5 benar karenaC型肝炎 adalah penyebab terbanyak肝硬変 di Jepang pada masa tersebut.</p>
  <p>Pilihan 1アルコール性肝炎 juga dapat menyebabkan肝硬変, tetapi bukan yang paling banyak dalam konteks soal.</p>
  <p>Pilihan 2薬剤性肝炎 dan pilihan 3胆汁うっ滞性肝炎 dapat merusak hati, tetapi bukan penyebab terbanyak.</p>
  <p>Pilihan 4B型肝炎 juga penyebab penting, tetapi lebih sedikit dibandingC型肝炎 dalam jawaban soal ini.</p>
  <p>Intinya: untuk soal lama Jepang,肝硬変の原因 paling sering = C型肝炎.</p>
</section>`],
  ['2011-062', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 発熱.</strong></p>
  <p>Soal ini meminta gejala yang biasanya <strong>tidak</strong> terlihat pada急性膀胱炎. Infeksi kandung kemih umumnya menyebabkan gejala lokal saat buang air kecil.</p>
  <p>Pilihan 2 benar karena発熱 tinggi biasanya tidak muncul pada膀胱炎 sederhana. Jika ada demam, perlu curiga infeksi naik ke ginjal seperti腎盂腎炎.</p>
  <p>Pilihan 1頻尿, pilihan 3尿混濁, pilihan 4排尿痛, dan pilihan 5細菌尿 adalah gejala/temuan yang sering pada急性膀胱炎.</p>
  <p>Intinya:膀胱炎 = sering BAK, nyeri BAK, urine keruh. Demam berarti waspada infeksi lebih atas.</p>
</section>`],
  ['2011-063', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 高中性脂肪血症.</strong></p>
  <p>肥満 berkaitan langsung dengan gangguan metabolik seperti脂質異常症, diabetes tipe 2, hipertensi, dan脂肪肝.</p>
  <p>Pilihan 2 benar karena高中性脂肪血症 sering berkaitan dengan肥満 dan sindrom metabolik.</p>
  <p>Pilihan 1うつ病 dapat berhubungan secara tidak langsung dengan gaya hidup atau kondisi psikologis, tetapi bukan病態 langsung khas肥満.</p>
  <p>Pilihan 3B型肝炎 disebabkan virus, bukan obesitas.</p>
  <p>Pilihan 4気管支喘息 bukan kondisi yang langsung ditentukan oleh肥満 dalam konteks pilihan ini.</p>
  <p>Pilihan 5骨粗鬆症 justru berkaitan dengan penurunan massa tulang, usia, hormon, dan nutrisi; bukan akibat langsung肥満.</p>
  <p>Intinya:肥満 = risiko中性脂肪 tinggi,糖尿病,高血圧.</p>
</section>`],
  ['2011-064', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 血中ヘモグロビンA1c値.</strong></p>
  <p>HbA1c menunjukkan rata-rata kontrol血糖 dalam beberapa minggu sampai sekitar 1-2 bulan, sehingga dipakai untuk melihat kondisi diabetes secara lebih stabil.</p>
  <p>Pilihan 4 benar karenaヘモグロビンA1c mencerminkan kontrol gula darah selama periode sebelumnya, bukan hanya saat pemeriksaan.</p>
  <p>Pilihan 1空腹時血糖値 hanya menunjukkan gula darah saat puasa pada waktu itu.</p>
  <p>Pilihan 2血中インスリン値 menunjukkan kadar insulin, bukan kontrol gula keseluruhan.</p>
  <p>Pilihan 3血中コレステロール値 berkaitan dengan lemak darah, bukan gula darah.</p>
  <p>Pilihan 5食後2時間血糖値 menunjukkan respons setelah makan pada hari pemeriksaan.</p>
  <p>Intinya: angka harian =血糖値; kontrol jangka lebih panjang =HbA1c.</p>
</section>`],
  ['2011-065', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 骨量が増加する.</strong></p>
  <p>Soal ini meminta ciri yang <strong>salah</strong> dari骨粗鬆症. Penyakit ini membuat tulang rapuh karena massa dan kualitas tulang menurun.</p>
  <p>Pilihan 1 salah karena pada骨粗鬆症,骨量 menurun, bukan meningkat.</p>
  <p>Pilihan 2 benar karena kompresi tulang belakang dapat membuat tinggi badan menurun.</p>
  <p>Pilihan 3 benar karena tulang menjadi mudah patah.</p>
  <p>Pilihan 4 benar karena脊柱変形 seperti punggung membungkuk dapat terjadi.</p>
  <p>Pilihan 5 benar karena banyak terjadi pada高齢者, terutama perempuan setelah menopause.</p>
  <p>Intinya:骨粗鬆症 = tulang menipis, mudah patah, tinggi badan turun, punggung berubah.</p>
</section>`],
  ['2011-066', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 網膜中心動脈閉塞症 menyebabkan penurunan penglihatan mendadak.</strong></p>
  <p>Gangguan感覚器 pada lansia dapat mengenai mata, telinga, dan rasa. Beberapa kondisi mata perlu ditangani cepat karena bisa menyebabkan kehilangan penglihatan.</p>
  <p>Pilihan 3 benar karena網膜中心動脈閉塞症 dapat menyebabkan視力低下 mendadak, biasanya tanpa nyeri.</p>
  <p>Pilihan 1 salah karena白内障 adalah kekeruhan水晶体. Peningkatan眼圧 lebih khas緑内障.</p>
  <p>Pilihan 2 salah karena加齢黄斑変性症 tidak selalu sembuh dengan operasi; penanganan tergantung tipe dan kondisi.</p>
  <p>Pilihan 4 salah karena老人性難聴 biasanya menurun terutama pada高音域, bukan低音域.</p>
  <p>Pilihan 5 salah karena味覚障害 sering membuat rasa menurun atau berubah, bukan selalu苦味 terasa kuat.</p>
  <p>Intinya: putih kabur =白内障, tekanan mata =緑内障, pendengaran lansia = suara tinggi sulit.</p>
</section>`],
  ['2011-067', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Orang selain dokter atau dokter gigi tidak dapat menjadi管理者.</strong></p>
  <p>有床診療所 adalah klinik dengan tempat tidur rawat inap. Berbeda dari rumah sakit besar, tetapi tetap fasilitas medis yang harus dikelola oleh tenaga medis berwenang.</p>
  <p>Pilihan 1 benar karena管理者 harus医師 atau歯科医師.</p>
  <p>Pilihan 2 salah karena診療所 dapat memiliki tempat tidur sampai19床; jika20床以上 menjadi病院.</p>
  <p>Pilihan 3 salah karena入院 tidak dibatasi prinsip48時間 saja seperti pernyataan itu.</p>
  <p>Pilihan 4 salah karena開設 tidak memerlukan izin厚生労働大臣 secara langsung; kewenangan administratif berada pada tingkat daerah sesuai aturan.</p>
  <p>Pilihan 5 salah karena複数診療科を標榜 dapat dilakukan sesuai aturan.</p>
  <p>Tips: 診療所 = 19床以下; 病院 = 20床以上.</p>
</section>`],
  ['2011-068', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Ada制度在宅療養支援診療所 yang dapat対応 24 jam.</strong></p>
  <p>在宅医療 mendukung orang yang menjalani療養 di rumah. Agar aman, perlu sistem yang bisa merespons perubahan kondisi.</p>
  <p>Pilihan 5 benar karena在宅療養支援診療所 adalah sistem klinik yang mendukung療養 di rumah, termasuk対応 24 jam sesuai ketentuan.</p>
  <p>Pilihan 1 salah karena主治医 tidak harus dokter dari地域医療支援病院.</p>
  <p>Pilihan 2 salah karena保健所 dapat terlibat dalam dukungan individu atau koordinasi tertentu, terutama penyakit khusus/難病など.</p>
  <p>Pilihan 3 salah karena静脈注射 dapat dilakukan oleh看護師等 berdasarkan指示医師 sesuai aturan.</p>
  <p>Pilihan 4 salah karena在宅での緩和ケア dapat menjadi対象保険診療.</p>
  <p>Intinya:在宅医療 bukan berarti sendirian di rumah; ada dokter, perawat, dan sistem対応 darurat.</p>
</section>`],
  ['2011-069', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Pada laki-laki,自殺率 usia 50-an lebih tinggi daripada usia 20-an.</strong></p>
  <p>Soal ini memakai data自殺 Jepang pada masa ujian. Perhatikan kelompok usia dan jenis kelamin.</p>
  <p>Pilihan 5 benar karena pada男性,自殺率 usia50歳代 lebih tinggi daripada20歳代.</p>
  <p>Pilihan 1 salah karena電話相談サービス ada, misalnya layanan相談 untuk pencegahan自殺.</p>
  <p>Pilihan 2 salah karena setelah1998,年間自殺者 berada sekitar3万人, bukan1万人程度.</p>
  <p>Pilihan 3 salah karena peningkatan paling menonjol bukan “perempuan usia menengah” seperti pernyataan itu.</p>
  <p>Pilihan 4 salah karena banyak自殺 berkaitan denganうつ病, tetapi mengatakan90% semua自殺者 pastiうつ病 terlalu berlebihan.</p>
  <p>Intinya:自殺予防 perlu deteksi depresi, isolasi, masalah ekonomi, dan dukungan相談.</p>
</section>`],
  ['2011-070', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. チック障害 lebih banyak pada anak laki-laki daripada perempuan.</strong></p>
  <p>Soal ini menanyakan gangguan精神 anak. Setiap gangguan punya ciri utama yang berbeda.</p>
  <p>Pilihan 3 benar karenaチック障害 lebih sering pada男児.</p>
  <p>Pilihan 1 salah karena小児自閉症 memiliki興味の限局 danこだわり sebagai ciri penting.</p>
  <p>Pilihan 2 salah karena学習障害 tidak disertai keterlambatan intelektual umum; kesulitannya spesifik seperti membaca, menulis, atau berhitung.</p>
  <p>Pilihan 4 salah karena知的障害 tidak hanyaIQ50未満. Ada tingkatan, dan umumnya dinilai dari fungsi intelektual serta adaptif.</p>
  <p>Pilihan 5 salah karena多動性障害/ADHD sering muncul sebelum usia7 tahun dalam klasifikasi lama, bukan “tidak muncul di bawah7”.</p>
  <p>Tips: 自閉症 =こだわり dan sosial-komunikasi; LD = kesulitan belajar spesifik; チック = gerakan/suara berulang.</p>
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
console.log(`Updated ${updated} explanations for 2011 batch 061-070.`);
