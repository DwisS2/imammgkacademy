import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2012-101', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 洗濯.</strong></p>
  <p>IADL adalah手段的日常生活動作, yaitu aktivitas yang lebih kompleks daripadaADL dasar dan diperlukan untuk hidup mandiri di masyarakat.</p>
  <p>Pilihan 4 benar karena洗濯 termasukIADL. Contoh lainIADL adalah memasak, belanja, mengatur uang, memakai telepon, transportasi, dan mengelola obat.</p>
  <p>Pilihan 1洗面, pilihan 2更衣, dan pilihan 3移乗 termasukADL dasar karena berkaitan langsung dengan perawatan diri dan gerak tubuh sehari-hari.</p>
  <p>Pilihan 5友人との付き合い lebih dekat dengan活動 sosial atau参加, bukan itemIADL utama.</p>
  <p>Tips: ADL = makan, mandi, berpakaian, toilet, pindah tempat. IADL = pekerjaan rumah dan pengelolaan hidup yang lebih kompleks.</p>
</section>`],
  ['2012-102', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 失調性歩行.</strong></p>
  <p>脊髄小脳変性症 adalah penyakit yang merusak fungsi小脳 dan jalur saraf terkait. 小脳 berperan dalam koordinasi gerak dan keseimbangan.</p>
  <p>Pilihan 3 benar karena失調性歩行 adalah berjalan tidak stabil, kaki melebar, goyah, dan koordinasi buruk. Ini khas gangguan小脳.</p>
  <p>Pilihan 1小刻み歩行, pilihan 4すくみ足歩行, dan pilihan 5加速歩行 lebih khas padaパーキンソン病.</p>
  <p>Pilihan 2間欠性跛行 terjadi ketika berjalan menimbulkan nyeri atau berat di kaki lalu membaik dengan istirahat, sering pada gangguan pembuluh darah.</p>
  <p>Jadi, 小脳 = koordinasi. Kerusakannya menyebabkan失調 dan berjalan goyah.</p>
</section>`],
  ['2012-103', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 肺炎.</strong></p>
  <p>長期臥床 berarti berbaring lama. Kondisi ini mudah menimbulkan廃用症候群 dan komplikasi seperti肺炎,褥瘡,便秘,筋力低下, dan血栓.</p>
  <p>Pilihan 4 benar karena berbaring lama membuat ventilasi paru menurun, dahak sulit keluar, dan誤嚥 lebih mudah terjadi, sehingga肺炎 meningkat.</p>
  <p>Pilihan 1無尿 bukan komplikasi khas langsung dari長期臥床.</p>
  <p>Pilihan 2心機能亢進 salah karena fungsi jantung dan daya tahan tubuh justru cenderung menurun.</p>
  <p>Pilihan 3下痢 bukan gejala khas; yang sering adalah便秘 karena aktivitas dan gerak usus menurun.</p>
  <p>Pilihan 5貧血 bukan komplikasi paling khas dari berbaring lama dibanding肺炎.</p>
  <p>Intinya: terlalu lama di tempat tidur melemahkan paru, otot, kulit, dan sirkulasi.</p>
</section>`],
  ['2012-104', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Istirahat siang dilakukan dalam posisi duduk.</strong></p>
  <p>Jさん sudah pulang, nyeri membaik, memakaiコルセット, danADL mandiri. Tetapi ia sering berbaring pada siang hari, sehingga perlu mencegah廃用症候群.</p>
  <p>Pilihan 1 benar karena mengurangi waktu berbaring dan mengambil休養 dalam座位 membantu mempertahankan otot, keseimbangan, fungsi paru, dan ritme hidup.</p>
  <p>Pilihan 2 salah karena membatasi makan untuk menurunkan berat badan tidak menjadi tindakan utama dan bisa memperburuk gizi.</p>
  <p>Pilihan 3 salah karena鎮痛剤 tidak perlu diminum lebih banyak jika tidak nyeri, dan obat harus sesuai instruksi dokter.</p>
  <p>Pilihan 4 salah karena kondisi membaik dan tidak ada alasan untuk meminta再入院.</p>
  <p>Pilihan 5 salah karenaポータブルトイレ bisa mengurangi kesempatan berjalan ke toilet, sehingga justru mempercepat廃用 jika tidak diperlukan.</p>
  <p>Jadi, pencegahan廃用 dimulai dari bangun, duduk, bergerak aman, dan mempertahankan aktivitas harian.</p>
</section>`],
  ['2012-105', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 先行期 dipengaruhi fungsi kognitif.</strong></p>
  <p>摂食・嚥下 memiliki beberapa tahap:先行期,準備期,口腔期,咽頭期, dan食道期. Setiap tahap punya fungsi berbeda.</p>
  <p>Pilihan 1 benar karena先行期 adalah tahap mengenali makanan, ingin makan, memahami cara makan, dan mempersiapkan makan. Ini sangat dipengaruhi認知機能.</p>
  <p>Pilihan 2 salah karena準備期 adalah mengunyah dan membentuk食塊 di mulut, bukan mengirim ke咽頭.</p>
  <p>Pilihan 3 salah karena pada口腔期, pemindahan食塊 terutama dilakukan oleh舌, bukan口唇.</p>
  <p>Pilihan 4 salah karena pada咽頭期,鼻腔 justru tertutup agar makanan tidak masuk ke hidung.</p>
  <p>Pilihan 5 salah karena食道期 terjadi terutama oleh gerakan involunter/peristaltik, bukan gerakan sadar.</p>
  <p>Tips: 先行期 = melihat/mengenali makanan;準備期 = kunyah;口腔期 = lidah dorong;咽頭期 = telan;食道期 = peristaltik.</p>
</section>`],
  ['2012-106', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Otot berkontraksi.</strong></p>
  <p>Air mandi 42度以上 termasuk panas. Suhu terlalu tinggi merangsang tubuh dan memberi beban pada jantung serta pembuluh darah.</p>
  <p>Pilihan 3 benar karena suhu tinggi dapat meningkatkan ketegangan tubuh dan membuat筋肉収縮. Untuk relaksasi, suhu yang terlalu panas tidak sesuai.</p>
  <p>Pilihan 1 salah karena air panas cenderung meningkatkan denyut jantung, bukan menurunkannya.</p>
  <p>Pilihan 2 salah karena pada awal masuk air panas, tekanan darah bisa naik karena rangsangan panas, lalu dapat berubah. Pernyataan “menurun” sebagai efek utama tidak tepat.</p>
  <p>Pilihan 4 salah karena air yang terlalu panas tidak bertujuan mengaktifkan gerak usus. Justru dapat membebani tubuh.</p>
  <p>Pilihan 5 salah karena fungsi ginjal tidak “dipromosikan” secara sederhana oleh air panas tinggi. Dehidrasi dan beban sirkulasi perlu diwaspadai.</p>
  <p>Intinya: untuk lansia, mandi terlalu panas berbahaya. Gunakan suhu aman dan durasi tidak terlalu lama.</p>
</section>`],
  ['2012-107', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Tahap tidur paling dalam adalahノンレム睡眠.</strong></p>
  <p>Tidur terdiri dariレム睡眠 danノンレム睡眠. Keduanya berulang sepanjang malam, tetapi fungsinya berbeda.</p>
  <p>Pilihan 4 benar karena tidur paling dalam terjadi padaノンレム睡眠, terutama tahap tidur gelombang lambat.</p>
  <p>Pilihan 1 salah karena tidur semakin lama tidak selalu semakin sehat. Kualitas tidur dan ritme tidur juga penting.</p>
  <p>Pilihan 2 salah karenaレム睡眠 biasanya muncul kira-kira setiap90 menit, bukan setiap30 menit.</p>
  <p>Pilihan 3 salah karena抗ヒスタミン薬 banyak yang memiliki efek mengantuk, bukan覚醒作用.</p>
  <p>Pilihan 5 salah karena体内時計 utama berada di視交叉上核 pada otak.松果体 berhubungan dengan melatonin, tetapi bukan pusat utama jam biologis.</p>
  <p>Jadi, tidur dalam =ノンレム, mimpi aktif sering =レム, siklus sekitar90 menit.</p>
</section>`],
  ['2012-108', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 怒り.</strong></p>
  <p>キューブラー・ロス menggambarkan proses psikologis orang pada終末期 dalam lima tahap:否認,怒り,取引,抑うつ,受容.</p>
  <p>Pilihan 2 benar karena怒り adalah salah satu tahap. Orang bisa merasa “kenapa saya?” dan marah pada penyakit, situasi, atau orang sekitar.</p>
  <p>Pilihan 1悲観 bukan nama tahap dalam model ini, walaupun perasaan pesimis bisa muncul.</p>
  <p>Pilihan 3卑屈 bukan tahap resmi.</p>
  <p>Pilihan 4悟り bukan tahap resmi; tahap terakhir adalah受容.</p>
  <p>Pilihan 5平安 juga bukan istilah tahap dalam model ini.</p>
  <p>Catatan penting: tahap ini tidak selalu muncul berurutan pada semua orang. Dalam介護, gunakan sebagai pemahaman, bukan memaksa orang masuk pola tertentu.</p>
</section>`],
  ['2012-109', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. “Ibu ingin pulang ke rumah, ya.”</strong></p>
  <p>Kさん denganアルツハイマー型認知症 berkata ingin pulang karena suaminya akan pulang. Pada認知症ケア, pertama-tama perasaan di balik ucapan perlu diterima.</p>
  <p>Pilihan 2 benar karena mengulang dan menerima perasaan “ingin pulang” membuat Kさん merasa dipahami. Setelah itu介護職 dapat mengalihkan dengan tenang.</p>
  <p>Pilihan 1 hanya menekankan bahaya di luar. Ini bisa terasa seperti dilarang dan tidak menyentuh rasa cemas Kさん.</p>
  <p>Pilihan 3 “di sini rumah Kさん” mungkin benar menurut kenyataan fasilitas, tetapi dapat menimbulkan bantahan atau kebingungan.</p>
  <p>Pilihan 4 membawa nama anak untuk besok tidak langsung menjawab kecemasan saat ini.</p>
  <p>Pilihan 5 mengalihkan ke makan malam terlalu cepat tanpa menerima perasaan Kさん lebih dulu.</p>
  <p>Intinya: validasi dulu perasaan pengguna認知症, lalu arahkan dengan aman.</p>
</section>`],
  ['2012-110', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Meminta keluarga membatasi kunjungan menjadi sebulan sekali demi pengguna lain.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>paling tidak tepat</strong>. Kさん tinggal diグループホーム dan keluarga datang seminggu sekali. Keluarga juga cemas tentang perkembangan penyakitnya.</p>
  <p>Pilihan 4 tidak tepat karena kunjungan keluarga adalah dukungan penting bagi Kさん dan keluarganya. Tidak boleh dibatasi sepihak hanya dengan alasan pengguna lain, kecuali ada alasan keselamatan yang jelas dan dibahas baik-baik.</p>
  <p>Pilihan 1 tepat karena melaporkan kondisi生活 Kさん selama seminggu membantu keluarga memahami keadaan nyata.</p>
  <p>Pilihan 2 tepat karena berjalan-jalan bersama saat面会 dapat menjadi aktivitas bermakna dan menjaga hubungan keluarga.</p>
  <p>Pilihan 3 tepat karena menjelaskan kemungkinan perkembangan kondisi membantu keluarga siap secara mental.</p>
  <p>Pilihan 5 tepat karena masalah penyakit perlu ditangani bersama医療職 bila diperlukan.</p>
  <p>Jadi,介護職 perlu mendukung hubungan keluarga, memberi informasi, dan bekerja sama dengan医療職, bukan menjauhkan keluarga.</p>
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
console.log(`Updated ${updated} explanations for 2012 batch 101-110.`);
