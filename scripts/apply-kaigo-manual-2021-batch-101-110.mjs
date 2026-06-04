import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = new Map([
  ['2021-101', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Natrium（Na）berkaitan dengan pengaturan tekanan darah.</strong></p>
  <p>Soal ini membahas fungsi栄養素.</p>
  <p><strong>Intinya:</strong> setiap zat gizi punya peran berbeda. Na berkaitan dengan cairan tubuh dan tekanan darah.</p>
  <p><strong>Pilihan 1 salah.</strong> Protein penting untuk membangun tubuh, tetapi sumber energi terbesar per gram adalah lemak.</p>
  <p><strong>Pilihan 2 salah.</strong> Mengubah karbohidrat menjadi energi berkaitan denganビタミンB1, bukanビタミンD.</p>
  <p><strong>Pilihan 3 salah.</strong> Pembentukan tulang terutama berkaitan denganカルシウム,ビタミンD, danビタミンK, bukanカリウム sebagai jawaban utama.</p>
  <p><strong>Pilihan 4 salah.</strong> Penyerapanカルシウム dibantu terutama olehビタミンD, bukanビタミンB1.</p>
  <p><strong>Pilihan 5 benar.</strong> ナトリウム berperan dalam keseimbangan cairan dan pengaturan血圧.</p>
  <p><strong>Kesimpulan:</strong> Na berkaitan dengan tekanan darah; vitamin D dengan kalsium; vitamin B1 dengan energi karbohidrat. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-102', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 先行期.</strong></p>
  <p>Soal ini membahas tahap proses makan yang paling terpengaruh ketika Fさん tidak bisa memakai kacamata.</p>
  <p><strong>Intinya:</strong>先行期 adalah tahap mengenali makanan dengan melihat, mencium, dan memahami “ini makanan”. Jika penglihatan terganggu, tahap ini terpengaruh.</p>
  <p><strong>Pilihan 1 benar.</strong> Pada先行期, orang melihat dan mengenali makanan. Tanpa kacamata, Fさん sulit melihat makanan dengan jelas.</p>
  <p><strong>Pilihan 2 salah.</strong> 準備期 adalah tahap memasukkan makanan ke mulut, mengunyah, dan mencampur dengan air liur.</p>
  <p><strong>Pilihan 3 salah.</strong> 口腔期 adalah tahap membentuk bolus makanan dan mengirimkannya ke faring.</p>
  <p><strong>Pilihan 4 salah.</strong> 咽頭期 adalah tahap menelan saat makanan melewati faring.</p>
  <p><strong>Pilihan 5 salah.</strong> 食道期 adalah tahap makanan bergerak dari esofagus ke lambung.</p>
  <p><strong>Kesimpulan:</strong> penglihatan memengaruhi pengenalan makanan, yaitu先行期. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-103', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mendorong kerja ginjal.</strong></p>
  <p>Soal ini membahas efek入浴 dengan suhu sedang 38-41℃.</p>
  <p><strong>Intinya:</strong>中温浴 membantu relaksasi, melancarkan sirkulasi, mengendurkan otot, dan dapat meningkatkan kerja ginjal serta usus.</p>
  <p><strong>Pilihan 1 salah.</strong> 中温浴 cenderung mengaktifkan parasimpatis dan menenangkan otak, bukan membuat otak興奮.</p>
  <p><strong>Pilihan 2 salah.</strong> Otot cenderung relaks, bukan berkontraksi.</p>
  <p><strong>Pilihan 3 salah.</strong> Pada mandi hangat sedang, tekanan darah cenderung turun karena vasodilatasi, bukan naik sebagai efek utama.</p>
  <p><strong>Pilihan 4 benar.</strong> 中温浴 dapat meningkatkan sirkulasi dan mendorong kerja ginjal.</p>
  <p><strong>Pilihan 5 salah.</strong> Gerakan usus cenderung aktif, bukan ditekan.</p>
  <p><strong>Kesimpulan:</strong> mandi air hangat sedang memberi efek relaksasi dan meningkatkan fungsi tubuh tertentu. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-104', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 腹圧性尿失禁.</strong></p>
  <p>Soal ini menanyakan jenis尿失禁 pada Gさん yang bocor saat batuk atau bersin.</p>
  <p><strong>Intinya:</strong> jika urine bocor saat tekanan perut meningkat, seperti batuk, bersin, tertawa, atau mengangkat barang, itu腹圧性尿失禁.</p>
  <p><strong>Pilihan 1 salah.</strong> 機能性尿失禁 terjadi karena gangguan gerak atau kognitif sehingga tidak sempat/ tidak bisa ke toilet. Gさん kognitif normal dan mandiri.</p>
  <p><strong>Pilihan 2 benar.</strong> Batuk dan bersin menaikkan腹圧, lalu urine bocor. Ini khas腹圧性尿失禁.</p>
  <p><strong>Pilihan 3 salah.</strong> 溢流性尿失禁 terjadi saat urine tidak keluar lancar lalu meluap dari kandung kemih.</p>
  <p><strong>Pilihan 4 salah.</strong> 反射性尿失禁 berkaitan dengan gangguan saraf seperti cedera spinal dan refleks kandung kemih.</p>
  <p><strong>Pilihan 5 salah.</strong> 切迫性尿失禁 terjadi karena dorongan kencing tiba-tiba yang tidak tertahan.</p>
  <p><strong>Kesimpulan:</strong> urine bocor saat batuk/bersin =腹圧性尿失禁. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-105', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Tirah baring jangka panjang.</strong></p>
  <p>Soal ini menanyakan penyebab便秘.</p>
  <p><strong>Intinya:</strong> kurang bergerak membuat peristaltik usus menurun. Feses lebih lama tinggal di usus besar, air terserap, lalu feses menjadi keras.</p>
  <p><strong>Pilihan 1 salah.</strong> 炎症性腸疾患 sering menyebabkan diare, nyeri perut, atau darah pada feses.</p>
  <p><strong>Pilihan 2 salah.</strong> 経管栄養 dapat menyebabkan diare tergantung kecepatan dan kondisi pemberian.</p>
  <p><strong>Pilihan 3 salah.</strong> Setelah reseksi saluran cerna bisa muncul berbagai gejala, tetapi bukan jawaban paling tepat sebagai penyebab umum dalam pilihan ini.</p>
  <p><strong>Pilihan 4 salah.</strong> 感染性腸炎 umumnya menyebabkan diare dan muntah.</p>
  <p><strong>Pilihan 5 benar.</strong> 長期臥床 menurunkan gerak usus dan mudah menyebabkan便秘.</p>
  <p><strong>Kesimpulan:</strong> imobilitas lama adalah faktor penting便秘. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-106', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Siklus tidur menjadi tidak teratur.</strong></p>
  <p>Soal ini membahas ciri睡眠 pada lansia.</p>
  <p><strong>Intinya:</strong> pada lansia, tidur menjadi lebih dangkal, mudah terbangun, waktu tidur malam berkurang, dan ritme tidur bisa tidak teratur.</p>
  <p><strong>Pilihan 1 salah.</strong> Rasa tidur nyenyak atau熟睡感 cenderung berkurang.</p>
  <p><strong>Pilihan 2 salah.</strong> 深睡眠 cenderung berkurang, bukan meningkat.</p>
  <p><strong>Pilihan 3 salah.</strong> Tidur malam cenderung berkurang atau terpecah, bukan meningkat.</p>
  <p><strong>Pilihan 4 benar.</strong> 睡眠周期 dapat menjadi tidak teratur, bahkan bisa terjadi pola昼夜逆転.</p>
  <p><strong>Pilihan 5 salah.</strong> Waktu untuk tertidur sering menjadi lebih lama, bukan lebih pendek.</p>
  <p><strong>Kesimpulan:</strong> tidur lansia lebih dangkal dan ritmenya mudah tidak teratur. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-107', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mimpi terlihat saat tidur REM.</strong></p>
  <p>Soal ini membahasレム睡眠 danノンレム睡眠.</p>
  <p><strong>Intinya:</strong> REM sleep adalah tidur dengan aktivitas otak relatif aktif dan gerakan mata cepat. Mimpi sering terjadi pada fase ini.</p>
  <p><strong>Pilihan 1 benar.</strong> Saatレム睡眠, otak aktif dan mimpi sering terjadi.</p>
  <p><strong>Pilihan 2 salah.</strong> Tidur biasanya dimulai dariノンレム睡眠, bukan REM.</p>
  <p><strong>Pilihan 3 salah.</strong> Hilangnya tonus otot khas padaレム睡眠, bukanノンレム睡眠.</p>
  <p><strong>Pilihan 4 salah.</strong> Gerakan mata cepat adalah ciriレム睡眠, bukanノンレム睡眠.</p>
  <p><strong>Pilihan 5 salah.</strong> Pada lansia, waktuレム睡眠 cenderung berkurang, bukan meningkat.</p>
  <p><strong>Kesimpulan:</strong> REM = mimpi dan gerakan mata cepat; Non-REM = tidur lebih dalam. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-108', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 20-30 menit setelah kematian.</strong></p>
  <p>Soal ini menanyakan waktu mulai muncul死斑.</p>
  <p><strong>Intinya:</strong>死斑 adalah perubahan warna seperti bercak pada kulit setelah kematian karena darah berkumpul mengikuti gravitasi.</p>
  <p><strong>Pilihan 1 salah.</strong> Dalam 5 menit terlalu cepat untuk waktu umum mulai terlihat死斑.</p>
  <p><strong>Pilihan 2 benar.</strong> 死斑 mulai muncul sekitar 20-30 menit setelah kematian.</p>
  <p><strong>Pilihan 3 salah.</strong> 3 jam bukan waktu mulai muncul, tetapi死斑 dapat semakin jelas dalam beberapa jam.</p>
  <p><strong>Pilihan 4 salah.</strong> 8-12 jam terlalu lambat sebagai waktu mulai muncul.</p>
  <p><strong>Pilihan 5 salah.</strong> 48 jam bukan waktu mulai muncul死斑.</p>
  <p><strong>Kesimpulan:</strong> hafalan kunci:死斑 mulai sekitar 20-30 menit setelah kematian. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-109', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Dokter.</strong></p>
  <p>Soal ini membahas siapa yang memberi instruksi jumlah注入 saat介護福祉職 melakukan経管栄養.</p>
  <p><strong>Intinya:</strong>経管栄養 termasuk医療的ケア yang dilakukan介護福祉職 sesuai syarat dan berdasarkan指示 dokter.</p>
  <p><strong>Pilihan 1 benar.</strong> 注入量 ditentukan berdasarkan医師の指示.</p>
  <p><strong>Pilihan 2 salah.</strong> Perawat dapat terlibat dalam pengelolaan dan koordinasi, tetapi instruksi medis jumlah注入 berasal dari dokter.</p>
  <p><strong>Pilihan 3 salah.</strong> Manajer事業所訪問看護 bukan pemberi instruksi medis utama untuk注入量.</p>
  <p><strong>Pilihan 4 salah.</strong> Manajer事業所訪問介護 tidak menentukan jumlah経管栄養.</p>
  <p><strong>Pilihan 5 salah.</strong> ケアマネジャー mengaturケアプラン, bukan instruksi medis注入量.</p>
  <p><strong>Kesimpulan:</strong> untuk経管栄養, jumlah dan instruksi medis mengikuti dokter. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-110', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memindahkan dahak ke arah rongga mulut.</strong></p>
  <p>Soal ini membahasせん毛運動 pada mukosa trakea.</p>
  <p><strong>Intinya:</strong> silia di saluran napas bergerak untuk membawa lendir/dahak yang menangkap kotoran ke arah atas, sehingga bisa dikeluarkan atau tertelan.</p>
  <p><strong>Pilihan 1 salah.</strong> Dahak yang terlalu kental sulit dikeluarkan dan membuat fungsi pembersihan menurun.</p>
  <p><strong>Pilihan 2 salah.</strong> Benda asing ditangkap oleh lendir, sedangkanせん毛運動 membantu mengangkutnya keluar, bukan menangkap langsung.</p>
  <p><strong>Pilihan 3 salah.</strong> Batuk adalah refleks berbeda. せん毛運動 bekerja terus menerus secara halus.</p>
  <p><strong>Pilihan 4 salah.</strong> Saluran napas yang kering membuat kerja silia memburuk. Kelembapan penting.</p>
  <p><strong>Pilihan 5 benar.</strong> せん毛運動 membawa痰 ke arah口腔 agar dapat dikeluarkan.</p>
  <p><strong>Kesimpulan:</strong> silia saluran napas membersihkan dengan mengangkut dahak ke arah mulut. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
]);

let updated = 0;
for (const question of questions) {
  const html = explanations.get(question.id);
  if (html) {
    question.explanationHtml = html;
    updated += 1;
  }
}

if (updated !== explanations.size) {
  throw new Error(`Expected ${explanations.size} updates, got ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2021 batch 101-110.`);
