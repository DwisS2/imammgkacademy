import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2013-081', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Muncul幻視 yang konkret.</strong></p>
  <p>レビー小体型認知症 memiliki ciri khas幻視 yang jelas dan konkret. Misalnya melihat orang, hewan, atau benda yang sebenarnya tidak ada, tetapi bagi本人 terasa sangat nyata.</p>
  <p>Pilihan 1 benar karena具体的な幻視 adalah gejala khasレビー小体型認知症.</p>
  <p>Pilihan 2 salah karenaもの盗られ妄想 lebih sering dikaitkan denganアルツハイマー型認知症.</p>
  <p>Pilihan 3 dan 4 salah karena常同行動 dan tindakan反社会的 seperti mencuri tanpa kontrol lebih khas pada前頭側頭型認知症.</p>
  <p>Pilihan 5 salah karena perbaikan denganシャント手術 berkaitan dengan正常圧水頭症, bukanレビー小体型認知症.</p>
  <p>Ringkasnya: レビー小体型 = 幻視. アルツハイマー =もの盗られ妄想. 前頭側頭型 = perilaku tidak terkendali/berulang.</p>
</section>`],
  ['2013-082', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Lebih banyak terjadi pada perempuan.</strong></p>
  <p>アルツハイマー型認知症 cenderung lebih banyak pada perempuan dan berkembang perlahan secara bertahap.</p>
  <p>Pilihan 1 benar karena dibanding血管性認知症,アルツハイマー型認知症 lebih sering terlihat pada perempuan.</p>
  <p>Pilihan 2 salah karena麻痺 pada lengan atau kaki lebih khas血管性認知症, tergantung area otak yang rusak akibat stroke atau gangguan pembuluh darah.</p>
  <p>Pilihan 3 salah karena gejala yang memburuk seperti tangga atau階段状悪化 adalah ciri血管性認知症.</p>
  <p>Pilihan 4 salah karena感情失禁 juga khas pada血管性認知症.</p>
  <p>Pilihan 5 salah karena多発性脳梗塞 adalah penyebab/ciri血管性認知症.</p>
  <p>Jadi, kata kunci pembeda:アルツハイマーは徐々に進行,血管性は階段状 dan dapat disertai麻痺 atau感情失禁.</p>
</section>`],
  ['2013-083', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 慢性硬膜下血腫.</strong></p>
  <p>Beberapa penyakit dapat menimbulkan gejala seperti認知症, tetapi bisa membaik besar jika penyebabnya ditangani.</p>
  <p>Pilihan 5 benar karena慢性硬膜下血腫 adalah penumpukan darah di ruang bawah硬膜. Jika darah ini menekan otak, gejala seperti認知症 dapat muncul. Operasi untuk mengangkat血腫 dapat memperbaiki gejala.</p>
  <p>Pilihan 1アルツハイマー型認知症, pilihan 2前頭側頭型認知症, pilihan 3血管性認知症, dan pilihan 4クロイツフェルト・ヤコブ病 tidak memiliki terapi yang secara根本的 memperbaiki seperti慢性硬膜下血腫.</p>
  <p>Jadi, bila ditanya認知症 yang dapat membaik besar dengan pengobatan yang tepat, ingat慢性硬膜下血腫 dan正常圧水頭症 sebagai contoh penting.</p>
</section>`],
  ['2013-084', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 徘徊.</strong></p>
  <p>BPSD（行動・心理症状） adalah gejala perilaku dan psikologis yang muncul karena pengaruh kondisi otak, kepribadian, lingkungan, dan hubungan dengan orang sekitar.</p>
  <p>Pilihan 5 benar karena徘徊 termasukBPSD, yaitu perilaku yang membuat kehidupan sehari-hari sulit dijalani.</p>
  <p>Pilihan 1実行機能障害, pilihan 2失語, pilihan 3記憶障害, dan pilihan 4失認 adalah中核症状. Gejala ini muncul langsung karena kerusakan fungsi otak.</p>
  <p>Bedakan dengan mudah: 中核症状 = memori, bahasa, mengenali, menilai, menjalankan tugas. BPSD = perilaku/emosi seperti徘徊,妄想,暴力,不潔行為, depresi.</p>
</section>`],
  ['2013-085', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memberi tanda atau label pada kamar dan toilet.</strong></p>
  <p>Orang dengan認知症 dapat mengalami gangguan memori, penurunan pemahaman, dan見当識障害. Tanda visual membantu mereka mengenali tempat dan mengambil keputusan.</p>
  <p>Pilihan 3 benar karena表示や目印 di kamar atau toilet membantu orientasi dan membuat pengguna lebih mandiri.</p>
  <p>Pilihan 1 salah karena mengganti alat yang sudah biasa dipakai dengan alat baru dapat menimbulkan kecemasan dan kebingungan.</p>
  <p>Pilihan 2 salah karena mengubah posisi furnitur setiap bulan justru membuat lingkungan tidak familiar.</p>
  <p>Pilihan 4 salah karena pencahayaan berlebihan dapat menyilaukan lansia. Selain itu, terang-gelap juga membantu membedakan siang dan malam.</p>
  <p>Pilihan 5 salah karena suasana makan tetap penting. Jika tidak tenang, asupan nutrisi justru bisa menurun.</p>
  <p>Prinsip認知症ケア: pertahankan kebiasaan lama, buat lingkungan mudah dikenali, dan kurangi perubahan mendadak.</p>
</section>`],
  ['2013-086', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menerima keluhan dan perasaan Cさん.</strong></p>
  <p>Cさん biasanya cerah dan rajin belajar介護, tetapi untuk pertama kalinya mengungkapkan rasa marah, bersalah, dan sedih terhadap istrinya. Ini tanda beban psikologisnya besar.</p>
  <p>Pilihan 5 benar karena respons pertama adalah受容: mendengarkan dan menerima perasaan Cさん tanpa menghakimi.</p>
  <p>Pilihan 1 salah karena langsung mengajari介護方法 belum menyentuh perasaan yang baru ia ungkapkan.</p>
  <p>Pilihan 2 salah karena “jangan dipikirkan” mengabaikan perasaan Cさん.</p>
  <p>Pilihan 3 salah karena memperkenalkan用品 mungkin berguna nanti, tetapi bukan respons pertama.</p>
  <p>Pilihan 4 salah karena menawarkan layanan pengganti介護 juga bisa dipertimbangkan nanti setelah memahami kondisi dan perasaannya.</p>
  <p>Jadi, saat keluarga pertama kali membuka perasaan berat, langkah pertama adalah mendengar dan menerima.</p>
</section>`],
  ['2013-087', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Tidak dapat pergi ke toilet.</strong></p>
  <p>Dalam ICF,「活動」berarti pelaksanaan aktivitas sehari-hari oleh seseorang. Jika aktivitas seperti排泄 atau toileting tidak dapat dilakukan, itu termasuk活動制限.</p>
  <p>Pilihan 5 benar karenaトイレに行けない adalah keterbatasan dalam aktivitas sehari-hari.</p>
  <p>Pilihan 1 salah karena復職できない berkaitan dengan参加制限, yaitu partisipasi sosial/pekerjaan.</p>
  <p>Pilihan 2 salah karena手足が動かない adalah機能障害 pada心身機能.</p>
  <p>Pilihan 3 salah karena言葉が理解できない juga berkaitan dengan心身機能 atau fungsi bahasa/kognitif.</p>
  <p>Pilihan 4 salah karena旅行に行けない lebih dekat dengan参加制限, yaitu kegiatan sosial dan kehidupan masyarakat.</p>
  <p>Tips ICF: fungsi tubuh =心身機能, kegiatan harian =活動, peran sosial/masyarakat =参加.</p>
</section>`],
  ['2013-088', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. リハビリテーション.</strong></p>
  <p>Dalam障害者基本計画 tahun 2002,理念 dasarnya menempatkanノーマライゼーション bersama denganリハビリテーション.</p>
  <p>Pilihan 3 benar. リハビリテーション di sini bukan hanya latihan fisik, tetapi berarti pemulihan hak dan martabat manusia secara menyeluruh, termasuk aspek fisik, mental, sosial, dan kemandirian.</p>
  <p>Pilihan 1インクルージョン adalah gagasan agar semua orang, termasuk anak dengan disabilitas, belajar dan hidup bersama dalam masyarakat yang menerima keberagaman.</p>
  <p>Pilihan 2メインストリーミング berkaitan dengan pendidikan bersama anak disabilitas dan non-disabilitas dalam arus utama.</p>
  <p>Pilihan 4インテグレーション berarti integrasi, khususnya pendidikan terpadu.</p>
  <p>Pilihan 5バリアフリー berarti menghilangkan hambatan fisik, sosial, atau制度 agar orang dengan disabilitas lebih mudah hidup.</p>
  <p>Jadi, pasangan理念 pada rencana ini adalahノーマライゼーション danリハビリテーション.</p>
</section>`],
  ['2013-089', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mengatur tinggi座面 agar telapak kaki sisi sehat（健側）menyentuh lantai.</strong></p>
  <p>Orang dengan片麻痺 sering menggerakkan kursi roda menggunakan tangan dan kaki sisi sehat. Karena itu, posisi kaki健側 sangat penting.</p>
  <p>Pilihan 5 benar karena jika telapak kaki健側 menyentuh lantai, pengguna dapat mendorong dan mengontrol車いす dengan lebih mudah dan aman.</p>
  <p>Pilihan 1 salah karena tinggi背もたれ standar adalah sampai sekitar肩甲骨, bukan setinggi bahu. Meninggikan背もたれ tidak membuat operasi lebih mudah.</p>
  <p>Pilihan 2 salah karena pada片麻痺, yang biasanya diperpanjang adalah brake lever di患側 agar dapat dijangkau dari sisi sehat.</p>
  <p>Pilihan 3 salah karena肘当て mengikuti tinggi siku dari座面. Jika terlalu tinggi, operasi kursi roda justru sulit.</p>
  <p>Pilihan 4 salah karena肘当てデスクタイプ dibuat agar mudah masuk ke meja, bukan untuk memudahkan自走.</p>
  <p>Jadi, untuk片麻痺 yang自走, pastikan sisi sehat dapat digunakan efektif, terutama kaki健側 menyentuh lantai.</p>
</section>`],
  ['2013-090', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Terpaku pada cara tertentu dan tidak bisa menilai sesuai situasi.</strong></p>
  <p>遂行機能障害 adalah gangguan dalam merencanakan, memecahkan masalah, mengatur langkah, dan menyesuaikan tindakan dengan situasi.</p>
  <p>Pilihan 4 benar karena tidak bisa mengubah cara sesuai keadaan menunjukkan masalah fungsi eksekutif.</p>
  <p>Pilihan 1 salah karena lupa tempat barang atau janji adalah記憶障害.</p>
  <p>Pilihan 2 salah karena tidak bisa berkonsentrasi adalah注意障害.</p>
  <p>Pilihan 3 salah karena mudah marah dan berteriak karena hal kecil termasuk社会的行動障害.</p>
  <p>Pilihan 5 salah karena bingung saat melakukan dua hal sekaligus juga termasuk注意障害.</p>
  <p>Ringkasnya: 遂行機能障害 = sulit membuat rencana, mengatur urutan, menyelesaikan masalah, dan menyesuaikan tindakan.</p>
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
console.log(`Updated ${updated} explanations for 2013 batch 081-090.`);
