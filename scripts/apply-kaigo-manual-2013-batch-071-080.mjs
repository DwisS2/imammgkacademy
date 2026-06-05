import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2013-071', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 装甲（自己防衛）型.</strong></p>
  <p>Menurut klasifikasi kepribadian lansia dari Reichard,装甲型 adalah tipe yang cemas atau negatif terhadap penuaan, lalu berusaha mempertahankan aktivitas dan standar hidup seperti saat masih muda.</p>
  <p>Bさん masih sangat memikirkan perusahaan setelah pensiun dan menolak tinggal bersama anak karena tidak ingin bergantung. Ini sesuai dengan装甲型.</p>
  <p>Pilihan 1 salah karena円熟型 menerima kondisi sekarang dengan fleksibel dan aktif berpartisipasi sosial. Bさん hampir tidak punya交流地域.</p>
  <p>Pilihan 2 salah karena安楽椅子型 cenderung menerima keadaan dan mudah bergantung pada orang lain. Bさん justru menolak bantuan anak.</p>
  <p>Pilihan 4 salah karena憤慨型 menunjukkan ketidakpuasan terhadap penuaan dengan menyalahkan atau menyerang orang lain. Pada soal tidak ada sikap menyerang.</p>
  <p>Pilihan 5 salah karena自責型 banyak menyesali hidup dan menyalahkan diri. Bさん tampak punya kebanggaan pada pekerjaan lamanya.</p>
  <p>Jadi, Bさん paling sesuai dengan装甲型: melindungi diri dari rasa tua dengan mempertahankan kemandirian dan aktivitas.</p>
</section>`],
  ['2013-072', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Kemampuan memecahkan masalah yang dibutuhkan saat beradaptasi dengan situasi baru.</strong></p>
  <p>知能 dibagi menjadi結晶性知能 dan流動性知能. 流動性知能 adalah kemampuan berpikir fleksibel, belajar hal baru, dan menyesuaikan diri dengan situasi baru.</p>
  <p>Pilihan 1 benar karena menjelaskan kemampuan problem solving dalam situasi baru, yaitu流動性知能.</p>
  <p>Pilihan 2 salah karena pengaruh pendidikan dan lingkungan lebih berkaitan dengan結晶性知能.</p>
  <p>Pilihan 3 salah karena kemampuan yang dapat dipertahankan lewat kebiasaan dan latihan lebih dekat dengan結晶性知能.</p>
  <p>Pilihan 4 salah karena puncak sekitar usia 60-an lebih menggambarkan結晶性知能, bukan流動性知能.</p>
  <p>Pilihan 5 salah karena kemampuan yang terbentuk dari pengalaman hidup masa lalu adalah結晶性知能.</p>
  <p>Ringkasnya: 流動性知能 = menghadapi hal baru. 結晶性知能 = pengetahuan dan pengalaman yang terkumpul.</p>
</section>`],
  ['2013-073', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Pencahayaan yang diperlukan untuk membedakan benda menjadi lebih tinggi.</strong></p>
  <p>Dengan bertambahnya usia, penglihatan menurun. Lansia membutuhkan tempat yang lebih terang agar dapat melihat detail dan membedakan benda dengan baik.</p>
  <p>Pilihan 5 benar karena照度 yang diperlukan untuk識別 meningkat pada lansia.</p>
  <p>Pilihan 1 salah karena老眼 membuat penglihatan dekat lebih sulit daripada penglihatan jauh.</p>
  <p>Pilihan 2 salah karena視野 tidak menjadi luas, tetapi cenderung menyempit.</p>
  <p>Pilihan 3 salah karena yang lebih sulit dibedakan pada penuaan adalah warna biru系, bukan merah系. Biru dapat terlihat lebih gelap atau mendekati abu-abu.</p>
  <p>Pilihan 4 salah karena明暗順応 menurun. Mata lebih lambat menyesuaikan saat berpindah dari terang ke gelap atau sebaliknya.</p>
  <p>Jadi, lingkungan lansia perlu pencahayaan cukup, kontras jelas, dan hati-hati pada perubahan terang-gelap.</p>
</section>`],
  ['2013-074', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Pada perempuan,腹圧性尿失禁 banyak terjadi.</strong></p>
  <p>腹圧性尿失禁 adalah kebocoran urine saat tekanan perut meningkat, misalnya saat tertawa, batuk, atau mengangkat benda berat.</p>
  <p>Pilihan 2 benar karena pada perempuan lansia, penurunan kekuatan骨盤底筋 membuat尿道 lebih sulit menutup kuat, sehingga urine mudah bocor saat腹圧 meningkat.</p>
  <p>Pilihan 1 salah karena pada laki-laki,前立腺肥大 dapat menyebabkan gangguan aliran尿路.</p>
  <p>Pilihan 3 salah karena切迫性尿失禁 juga banyak terjadi pada lansia, baik laki-laki maupun perempuan.</p>
  <p>Pilihan 4 salah karena膀胱炎 umumnya ditandai残尿感, nyeri saat buang air kecil, dan sering kencing. 悪寒戦慄 lebih khas jika infeksi naik menjadi腎盂腎炎.</p>
  <p>Pilihan 5 salah karena gangguan排尿 akibat前立腺がん tidak menurun, justru meningkat seiring populasi lansia.</p>
  <p>Jadi, kata kunci perempuan lansia dan尿漏れ saat batuk/tertawa adalah腹圧性尿失禁.</p>
</section>`],
  ['2013-075', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 不整脈 meningkat.</strong></p>
  <p>Dengan penuaan, fungsi jantung dan pembuluh darah berubah. Salah satu perubahan yang sering muncul adalah peningkatan不整脈.</p>
  <p>Pilihan 4 benar karena penurunan fungsi jantung akibat penuaan membuat gangguan irama jantung lebih sering terjadi.</p>
  <p>Pilihan 1 salah karena denyut nadi tidak meningkat sebagai perubahan umum, tetapi cenderung menurun atau responsnya menjadi lebih lambat.</p>
  <p>Pilihan 2 salah karena arteri tidak menjadi lebih lunak. Pembuluh darah cenderung mengeras atau動脈硬化.</p>
  <p>Pilihan 3 salah karena jantung tidak mengecil sebagai perubahan utama. Beban akibat pembuluh darah mengeras dapat membuat jantung membesar atau肥大.</p>
  <p>Pilihan 5 salah karena収縮期血圧 cenderung meningkat pada lansia, bukan menurun.</p>
  <p>Jadi, penuaan sistem循環器 berkaitan dengan動脈硬化, tekanan darah naik, dan不整脈 lebih sering.</p>
</section>`],
  ['2013-076', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 140 / 90.</strong></p>
  <p>Menurut pedoman hipertensi, tekanan darah mulai masuk kategori高血圧（Ⅰ度）jika収縮期血圧 140 mmHg atau lebih, atau拡張期血圧 90 mmHg atau lebih.</p>
  <p>Pilihan 3 benar karena angka patokannya adalah <strong>140 / 90</strong>.</p>
  <p>Pilihan 1 dan 2 terlalu rendah untuk disebutⅠ度高血圧.</p>
  <p>Pilihan 4 dan 5 adalah angka yang lebih tinggi, tetapi bukan batas awalⅠ度高血圧 yang ditanyakan.</p>
  <p>Untuk介護職, angka 140/90 penting diingat karena sering dipakai sebagai patokan observasi tekanan darah.</p>
</section>`],
  ['2013-077', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 認知症対応型通所介護.</strong></p>
  <p>地域密着型サービス adalah layanan介護保険 yang mendukung pengguna agar tetap hidup di daerah yang sudah dikenal.</p>
  <p>Pilihan 4 benar karena認知症対応型通所介護 termasuk地域密着型サービス untuk orang dengan認知症.</p>
  <p>Pilihan 1 salah karena介護療養型医療施設 termasuk施設サービス.</p>
  <p>Pilihan 2 salah karena貸与 alat pendeteksi徘徊 termasuk福祉用具貸与, yaitu居宅サービス.</p>
  <p>Pilihan 3 salah karena居宅介護住宅改修 adalah layanan居宅 terkait perbaikan rumah.</p>
  <p>Pilihan 5 salah karena介護予防訪問介護 termasuk介護予防サービス, bukan地域密着型サービス.</p>
  <p>Contoh地域密着型 yang sering keluar:認知症対応型通所介護,小規模多機能型居宅介護,認知症対応型共同生活介護,夜間対応型訪問介護.</p>
</section>`],
  ['2013-078', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Membantu pengguna terus tinggal di daerah yang sudah dikenalnya.</strong></p>
  <p>小規模多機能型居宅介護 adalah地域密着型サービス yang menggabungkan通い,訪問, dan泊まり agar pengguna bisa tetap hidup di rumah dan wilayahnya.</p>
  <p>Pilihan 1 benar karena tujuan utamanya adalah mendukung生活 di住み慣れた地域 selama mungkin.</p>
  <p>Pilihan 2 salah karenaケアマネジメント tidak委託 ke luar. Di事業所 ada介護支援専門員 yang menyusunケアプラン.</p>
  <p>Pilihan 3 perlu hati-hati: saat soal ini dibuat,登録定員 adalah 25 orang atau kurang. Setelah perubahan 2015 menjadi 29 orang atau kurang. Untuk konteks soal ini, pilihan tersebut salah.</p>
  <p>Pilihan 4 salah karena minimal satu pegawai harus看護師 atau准看護師.</p>
  <p>Pilihan 5 salah karena layanan dasarnya adalah通い, lalu dikombinasikan dengan訪問 dan泊まり sesuai kebutuhan.</p>
  <p>Kata kunci小規模多機能: 通い中心, bisa訪問 dan泊まり, mendukung tinggal di地域.</p>
</section>`],
  ['2013-079', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 判断力 menurun.</strong></p>
  <p>認知症の中核症状 adalah gejala yang muncul langsung karena kerusakan sel otak. Contohnya記憶障害,見当識障害,理解・判断力の低下, dan実行機能の低下.</p>
  <p>Pilihan 1 benar karena判断力が低下する termasuk中核症状.</p>
  <p>Pilihan 2 salah karena kecemasan terus-menerus termasuk行動・心理症状（BPSD）.</p>
  <p>Pilihan 3 salah karena抑うつ状態 juga termasukBPSD.</p>
  <p>Pilihan 4 salah karena kekerasan terhadap介護者 adalah masalah perilaku, termasukBPSD.</p>
  <p>Pilihan 5 salah karena pada認知症, orang sering tidak menyadari bahwa ia lupa. Jika ia sadar lupa, itu tidak khas sebagai中核症状認知症.</p>
  <p>Jadi, bedakan:中核症状 berasal langsung dari kerusakan otak; BPSD dipengaruhi kepribadian, lingkungan, dan respons sekitar.</p>
</section>`],
  ['2013-080', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. せん妄 dapat disebabkan oleh obat.</strong></p>
  <p>せん妄 adalah gangguan fungsi otak akut, dengan kesadaran menurun atau kabur, perhatian terganggu, dan gejala yang dapat berubah-ubah.</p>
  <p>Pilihan 4 benar karenaせん妄 dapat terjadi akibat obat, selain penyakit fisik,脳梗塞,脳腫瘍, infeksi, dehidrasi, dan faktor lain.</p>
  <p>Pilihan 1 salah karena padaせん妄, ritme tidur dan bangun sering terganggu.</p>
  <p>Pilihan 2 salah karena意識レベル tidak清明. Kesadaran justru kabur atau menurun.</p>
  <p>Pilihan 3 salah karena orang biasanya tidak mengingat jelas kejadian selamaせん妄.</p>
  <p>Pilihan 5 salah karena gejalaせん妄 sering berubah dalam satu hari, misalnya memburuk pada malam hari.</p>
  <p>Jadi, ciriせん妄: akut, kesadaran kabur, fluktuatif, sering dipicu penyakit atau obat.</p>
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
console.log(`Updated ${updated} explanations for 2013 batch 071-080.`);
