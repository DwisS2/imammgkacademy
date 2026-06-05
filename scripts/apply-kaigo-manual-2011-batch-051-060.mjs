import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2011-051', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Proporsi濃厚卵白 berkurang.</strong></p>
  <p>Semakin lama telur disimpan,鮮度 menurun. Putih telur menjadi lebih encer, kuning telur melemah, dan ruang udara membesar.</p>
  <p>Pilihan 2 benar karena濃厚卵白, yaitu putih telur yang kental, berkurang saat telur tidak segar.</p>
  <p>Pilihan 1 salah karena kuning telur segar lebih menonjol dan bulat. Saat鮮度 turun,卵黄 melebar dan pipih.</p>
  <p>Pilihan 3 salah karena卵黄膜 melemah, sehingga kuning telur mudah pecah.</p>
  <p>Pilihan 4 salah karena気室 membesar, bukan mengecil, akibat air dan gas keluar dari telur.</p>
  <p>Pilihan 5 salah karena permukaan kuning telur menjadi hijau tua biasanya berkaitan dengan pemanasan berlebih pada telur rebus, bukan tanda utama鮮度低下.</p>
  <p>Intinya: telur segar = putih kental, kuning menonjol, ruang udara kecil.</p>
</section>`],
  ['2011-052', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. おもゆ adalah cairan dariかゆ setelah butiran nasi dihilangkan.</strong></p>
  <p>かゆ memiliki beberapa tingkat kekentalan, tergantung perbandingan米 dan水. おもゆ adalah bagian cairnya.</p>
  <p>Pilihan 4 benar karenaおもゆ berarti汁 dariかゆ yang diambil setelah飯粒 dipisahkan.</p>
  <p>Pilihan 1 salah karena三分がゆ lebih encer daripada七分がゆ, sehingga proporsi米 lebih sedikit.</p>
  <p>Pilihan 2 salah karena sering diaduk saat pemanasan justru dapat membuat粘り keluar dan bentuk butiran rusak.</p>
  <p>Pilihan 3 salah karena五分がゆ tidak dimasak dengan米 dan水 jumlah sama. Airnya jauh lebih banyak daripada nasi biasa.</p>
  <p>Pilihan 5 salah karena全がゆ adalahかゆ yang relatif kental dengan butiran nasi jelas, bukan hanya sedikit butiran dalam cairan.</p>
  <p>Intinya: semakin kecil angka分がゆ, semakin encer; おもゆ adalah cairannya.</p>
</section>`],
  ['2011-053', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Ikan untukムニエル diberi tepung agar旨味 tidak mudah keluar.</strong></p>
  <p>下処理 bahan makanan bertujuan menjaga rasa, warna, keamanan, dan tekstur.</p>
  <p>Pilihan 3 benar karena小麦粉 pada ikanムニエル membantu menahan旨味 dan membuat permukaan lebih baik saat dipanggang.</p>
  <p>Pilihan 1 salah karena putih pada昆布 banyak mengandung旨味 seperti mannitol. Jangan dicuci habis; cukup lap ringan jika perlu.</p>
  <p>Pilihan 2 salah karenaしょうが汁 justru membantu mengurangi bau daging, bukan memperkuat bau.</p>
  <p>Pilihan 4 salah karenaソラニン banyak pada芽 kentang, bukanさつまいも.</p>
  <p>Pilihan 5 salah karena青菜 agar hijau direbus dalam air mendidih dengan garam. 食酢 membuat warna hijau kusam.</p>
  <p>Intinya: pahami karakter bahan, karena cara下処理 berbeda untuk昆布, daging, ikan, umbi, dan sayuran hijau.</p>
</section>`],
  ['2011-054', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Jus buah dibuat berbentukゼリー.</strong></p>
  <p>Untuk orang dengan嚥下機能 rendah, makanan/minuman harus mudah dibentuk di mulut dan tidak mudah masuk jalan napas.</p>
  <p>Pilihan 5 benar karena果汁 yang dibuatゼリー状 lebih mudah dikontrol dan lebih aman ditelan dibanding cairan encer.</p>
  <p>Pilihan 1 salah karena makanan yang hanya dicincang halus bisa bertebaran di mulut dan sulit dikumpulkan menjadi食塊.</p>
  <p>Pilihan 2 kurang tepat karena suhu体温程度 membuat sensasi makanan kurang jelas. Rangsangan suhu yang jelas, tidak terlalu panas/dingin, sering lebih mudah dikenali.</p>
  <p>Pilihan 3 salah karenaお茶漬け adalah campuran cairan dan butiran nasi, mudah menyebabkan誤嚥.</p>
  <p>Pilihan 4 salah karenaわかめ licin dan tipis, mudah menempel di tenggorokan, kurang cocok untuk嚥下低下.</p>
  <p>Intinya: cairan encer berisiko; buat tekstur lembut, menyatu, dan mudah ditelan.</p>
</section>`],
  ['2011-055', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. アクリル mudah berbulu/membentuk毛玉.</strong></p>
  <p>化学繊維 memiliki sifat berbeda-beda. Ini penting untuk mencuci, merawat pakaian, dan memilih bahan yang nyaman.</p>
  <p>Pilihan 1 benar karenaアクリル menyerupai wol, tetapi cenderung mudah毛玉.</p>
  <p>Pilihan 2 salah karenaナイロン tidak kuat terhadap panas tinggi.</p>
  <p>Pilihan 3 salah karenaレーヨン lemah terhadap air dan mudah menyusut atau berubah bentuk saat basah.</p>
  <p>Pilihan 4 salah karenaポリエステル kuat dan cepat kering, tetapi吸湿性 rendah.</p>
  <p>Pilihan 5 salah karenaビニロン tidak dikenal sangat elastis seperti pernyataan itu.</p>
  <p>Intinya:アクリル =毛玉, ナイロン = panas lemah, レーヨン = air lemah, ポリエステル =吸湿 rendah.</p>
</section>`],
  ['2011-056', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Alat在宅酸素療法 digunakan dengan jarak 2 sampai 3 meter atau lebih dari api.</strong></p>
  <p>Keamanan rumah sangat penting untuk lansia, terutama risiko kecelakaan mandi, jatuh, kebakaran, dan oksigen.</p>
  <p>Pilihan 5 benar karena酸素 memperkuat pembakaran. Alat在宅酸素療法 harus dijauhkan dari火気 seperti rokok, kompor, dan pemanas.</p>
  <p>Pilihan 1 salah karena kematian lansia akibat事故 di rumah dapat sangat banyak dan tidak boleh dianggap lebih sedikit dari交通事故.</p>
  <p>Pilihan 2 salah karena penyebab utama事故死 di rumah pada lansia sering terkait溺死・溺水 saat mandi, bukan hanya転倒・転落.</p>
  <p>Pilihan 3 salah karena事故 saat入浴 lebih banyak pada musim dingin karena perubahan suhu dan beban jantung.</p>
  <p>Pilihan 4 salah karena住宅用火災警報器 diwajibkan untuk rumah baru maupun rumah yang sudah ada sesuai ketentuan.</p>
  <p>Intinya: oksigen dan api sangat berbahaya. Jauhkan alat oksigen dari sumber api.</p>
</section>`],
  ['2011-057', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 腕頭動脈.</strong></p>
  <p>Beberapa動脈 dapat diraba dari permukaan tubuh sebagai denyut nadi. Tetapi ada juga yang letaknya dalam sehingga tidak dapat diraba langsung.</p>
  <p>Pilihan 4 benar karena腕頭動脈 berada dalam rongga dada bagian atas dan tidak dapat diraba dari体表面.</p>
  <p>Pilihan 1頚動脈 dapat diraba di leher.</p>
  <p>Pilihan 2上腕動脈 dapat diraba di lengan atas/siku bagian dalam.</p>
  <p>Pilihan 3とう骨動脈 adalah nadi pergelangan tangan yang sering dipakai mengukur脈拍.</p>
  <p>Pilihan 5後脛骨動脈 dapat diraba di belakang pergelangan kaki bagian dalam.</p>
  <p>Intinya: nadi yang sering diraba adalah頚,上腕,橈骨,後脛骨; 腕頭動脈 terlalu dalam.</p>
</section>`],
  ['2011-058', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. ナトリウム.</strong></p>
  <p>Konsumsi natrium berlebihan berkaitan dengan peningkatan血圧. Dalam kehidupan sehari-hari, sumber utama natrium adalah garam.</p>
  <p>Pilihan 3 benar karena過剰摂取ナトリウム dapat meningkatkan volume cairan tubuh dan menaikkan血圧.</p>
  <p>Pilihan 1カルシウム, pilihan 2鉄, pilihan 4カリウム, dan pilihan 5マグネシウム bukan zat utama yang menaikkan血圧 jika berlebihan dalam konteks umum ini.</p>
  <p>Catatan: カリウム justru sering membantu mengeluarkan natrium, tetapi harus hati-hati pada gangguan ginjal.</p>
  <p>Intinya: hipertensi dan pembatasan garam sangat berkaitan denganナトリウム.</p>
</section>`],
  ['2011-059', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Gejala脳梗塞 khasnya sakit kepala hebat.</strong></p>
  <p>Soal ini meminta pernyataan yang <strong>salah</strong>. 脳血管疾患 mencakup脳梗塞,脳出血, danくも膜下出血.</p>
  <p>Pilihan 4 salah karena sakit kepala hebat lebih khas padaくも膜下出血. 脳梗塞 lebih sering menyebabkan麻痺, gangguan bicara, mati rasa, atau gangguan kesadaran, dan bisa tanpa nyeri hebat.</p>
  <p>Pilihan 1 benar karena脳血管疾患 termasuk salah satu penyebab kematian utama Jepang pada masa itu.</p>
  <p>Pilihan 2 benar karena脳血管疾患 adalah penyebab besar要介護状態.</p>
  <p>Pilihan 3 benar karena脳卒中 mencakup脳梗塞,脳出血, danくも膜下出血.</p>
  <p>Pilihan 5 benar karenaワルファリン digunakan untuk pencegahan kekambuhan心原性脳梗塞 sesuai indikasi.</p>
  <p>Tips: tiba-tiba sakit kepala paling hebat = curigaくも膜下出血. FAST/gejala麻痺 = curiga脳梗塞/脳卒中.</p>
</section>`],
  ['2011-060', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. ヘリコバクター・ピロリ.</strong></p>
  <p>胃・十二指腸潰瘍 berhubungan kuat dengan感染ヘリコバクター・ピロリ dan penggunaan obat tertentu sepertiNSAIDs.</p>
  <p>Pilihan 1 benar karenaヘリコバクター・ピロリ hidup di lambung dan berkaitan dengan gastritis, ulkus lambung, dan ulkus duodenum.</p>
  <p>Pilihan 2カンピロバクター・ジェジュニ lebih sering menyebabkan gastroenteritis/keracunan makanan.</p>
  <p>Pilihan 3腸炎ビブリオ juga berkaitan dengan keracunan makanan dari seafood.</p>
  <p>Pilihan 4ノロウイルス menyebabkan gastroenteritis menular dengan muntah dan diare.</p>
  <p>Pilihan 5A型肝炎ウイルス menyebabkan hepatitis A, bukan ulkus lambung/duodenum.</p>
  <p>Intinya: ulkus lambung dan duodenum = ingatピロリ菌.</p>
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
console.log(`Updated ${updated} explanations for 2011 batch 051-060.`);
