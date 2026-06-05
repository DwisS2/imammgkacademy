import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2014-091', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 安楽な体位を工夫する</strong></p>
  <p>Fさん memiliki ALS dan mengalami penurunan kekuatan otot serta sesak saat tubuh ditegakkan. Dalam kondisi ini,介護職 perlu membantu menemukan posisi yang nyaman dan aman.</p>
  <p><strong>安楽な体位</strong> dapat mengurangi rasa sesak, kelelahan, dan kecemasan. Ini adalah dukungan yang sesuai dengan peran介護職.</p>
  <p>Pilihan 1 salah karena mengobati penurunan tekanan darah adalah tindakan medis, bukan tugas介護職.</p>
  <p>Pilihan 2 salah karena penjelasan perkembangan penyakit kepada keluarga harus dilakukan oleh tenaga medis.</p>
  <p>Pilihan 3 salah karena pemasangan人工呼吸器 adalah keputusan medis dan juga berkaitan dengan kehendak本人.</p>
  <p>Pilihan 5 salah karena latihan atau olahraga bisa memperburuk kondisi jika orang sudah sesak hanya dengan duduk atau bangun.</p>
  <p>Jadi,対応介護職 yang tepat adalah mengatur posisi tubuh yang nyaman.</p>
</section>`],

  ['2014-092', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 着替えをするときには腕を高く上げない</strong></p>
  <p>COPD atau慢性閉塞性肺疾患 membuat seseorang mudah sesak saat beraktivitas. Gerakan mengangkat lengan tinggi saat berpakaian dapat membuat napas lebih berat.</p>
  <p>Karena itu, saat berpakaian, gerakan harus dibuat hemat energi, misalnya tidak mengangkat tangan terlalu tinggi dan beristirahat bila perlu.</p>
  <p>Pilihan 1 salah karena air mandi terlalu panas dapat menguras tenaga dan membuat sesak. Suhu sebaiknya hangat nyaman, tidak terlalu panas.</p>
  <p>Pilihan 3 salah karena menahan napas saat berdiri justru meningkatkan beban. Napas harus diatur pelan.</p>
  <p>Pilihan 4 salah karena toilet jongkok atau和式トイレ membutuhkan tenaga lebih besar dan dapat memicu sesak.</p>
  <p>Pilihan 5 salah karena orang dengan COPD membutuhkan energi cukup untuk menjaga kekuatan tubuh. Makanan terlalu rendah kalori tidak tepat.</p>
  <p>Jadi, cara yang benar adalah menghindari gerakan yang membuat sesak, termasuk mengangkat lengan terlalu tinggi saat berpakaian.</p>
</section>`],

  ['2014-093', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 言語聴覚士は嚥下訓練を行う</strong></p>
  <p><strong>言語聴覚士（ST）</strong> tidak hanya menangani bicara dan pendengaran. ST juga menangani fungsi menelan, sehingga dapat melakukan嚥下訓練.</p>
  <p>Pilihan 2 salah karena義肢を処方する adalah tugas dokter.義肢装具士 membuat dan menyesuaikan prostesis atau ortosis berdasarkan resep dokter.</p>
  <p>Pilihan 3 salah karena視能訓練士 menangani fungsi mata dan latihan penglihatan, bukan evaluasi高次脳機能障害.</p>
  <p>Pilihan 4 salah karena作業療法士 membantu latihan aktivitas hidup sehari-hari dan aktivitas bermakna, bukan terutama pencegahan penyakit atau promosi kesehatan untuk知的障害者.</p>
  <p>Pilihan 5 salah karena理学療法士 menangani fungsi gerak dasar seperti berdiri, berjalan, dan latihan fisik, bukan相談援助 sosial untuk pemulihan sosial精神障害者.</p>
  <p>Jadi, tugas yang paling tepat adalah言語聴覚士 melakukan嚥下訓練.</p>
</section>`],

  ['2014-094', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 家族心理教育プログラムへの参加を勧める</strong></p>
  <p>Ayah Gさん belum memahami統合失調症 dan mengatakan hal yang membuat Gさん tertekan, seperti “mengapa tidak bisa bekerja” dan “jangan bergantung pada obat”. Ini bisa memperburuk kondisi Gさん.</p>
  <p>Karena itu, dukungan yang tepat adalah menyarankan ayah mengikuti <strong>家族心理教育プログラム</strong>. Di sana keluarga belajar tentang penyakit, obat, cara mendukung, dan cara berkomunikasi.</p>
  <p>Pilihan 1 salah karena memberi harapan berlebihan agar Gさん kembali bekerja seperti dulu dapat menjadi tekanan.</p>
  <p>Pilihan 2 salah karena ayah yang berpikir “jangan bergantung pada obat” berisiko menghentikan obat tanpa arahan medis.</p>
  <p>Pilihan 4 salah karena saat ini Gさん bahkan sulit bergerak siang hari. Perjalanan atau hiburan besar bisa menjadi beban.</p>
  <p>Pilihan 5 salah karena menyuruh ayah terus mendorong hidup teratur dapat menambah tekanan. Saat ini Gさん perlu pemulihan dan dukungan yang memahami penyakit.</p>
  <p>Jadi,介護職 sebaiknya menyarankan program edukasi psikologis untuk keluarga.</p>
</section>`],

  ['2014-095', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 介護を担う家族に休養を提供すること</strong></p>
  <p><strong>レスパイトケア</strong> berarti dukungan untuk memberi waktu istirahat kepada keluarga yang merawat. Respite berarti istirahat atau jeda.</p>
  <p>Contohnya, pengguna memakaiショートステイ agar keluarga dapat tidur, bepergian, menyelesaikan urusan, atau memulihkan tenaga.</p>
  <p>Pilihan 1 salah karena tujuan utama bukan hanya memastikan pengguna beristirahat secara fisik.</p>
  <p>Pilihan 3 salah karena yang dimaksud bukan istirahat介護職, tetapi keluarga caregiver.</p>
  <p>Pilihan 4 salah karena kesempatan rehabilitasi bukan tujuan utamaレスパイトケア.</p>
  <p>Pilihan 5 salah karena meringankan beban ekonomi keluarga bukan tujuan langsung utama, walaupun beban keluarga secara keseluruhan bisa berkurang.</p>
  <p>Jadi, tujuanレスパイトケア adalah memberi休養 kepada keluarga yang merawat.</p>
</section>`],

  ['2014-096', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. ホメオスタシスの働きによって制御される</strong></p>
  <p><strong>生理的欲求</strong> adalah kebutuhan dasar tubuh, seperti makan, minum, tidur,排泄, dan menjaga suhu tubuh. Kebutuhan ini berkaitan dengan維持 kehidupan.</p>
  <p>ホメオスタシス atau恒常性 adalah kemampuan tubuh menjaga kondisi internal tetap stabil. Contohnya berkeringat saat panas, haus saat kekurangan cairan, atau mengantuk saat tubuh butuh istirahat.</p>
  <p>Pilihan 1 salah karena kebutuhan fisiologis bukan kebutuhan yang diperoleh dari pengalaman dan belajar, melainkan kebutuhan dasar biologis.</p>
  <p>Pilihan 3 salah karena kebutuhan pengakuan dari orang lain adalah承認欲求.</p>
  <p>Pilihan 4 salah karena dalam teori Maslow, kebutuhan fisiologis berada di tingkat paling dasar, bukan atas.</p>
  <p>Pilihan 5 lebih dekat dengan kebutuhan sosial dan emosional, bukan生理的欲求.</p>
  <p>Jadi,生理的欲求 dikendalikan oleh kerjaホメオスタシス.</p>
</section>`],

  ['2014-097', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 膵臓</strong></p>
  <p><strong>ランゲルハンス島</strong> berada di dalam膵臓. Bagian ini juga disebut膵島.</p>
  <p>ランゲルハンス島 menghasilkan hormon penting untuk mengatur gula darah, terutama insulin dan glukagon.</p>
  <p>Pilihan 1,心臓, adalah organ pemompa darah, bukan tempatランゲルハンス島.</p>
  <p>Pilihan 2,肝臓, berperan dalam metabolisme dan detoksifikasi, tetapi bukan tempatランゲルハンス島.</p>
  <p>Pilihan 3,腎臓, berperan dalam urin dan keseimbangan cairan.</p>
  <p>Pilihan 4,脾臓, berkaitan dengan sistem darah dan imun.</p>
  <p>Jadi, organ yang memilikiランゲルハンス島 adalah膵臓.</p>
</section>`],

  ['2014-098', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 睡眠</strong></p>
  <p>Saat tidur, tubuh berada dalam keadaan istirahat. Aktivitas fisik dan kebutuhan oksigen menurun, sehingga心拍数 cenderung menurun.</p>
  <p>Pilihan 1, ketegangan mental, biasanya meningkatkan kerja saraf simpatis sehingga denyut jantung naik.</p>
  <p>Pilihan 2, marah, juga membuat denyut jantung meningkat.</p>
  <p>Pilihan 3, kenaikan suhu tubuh, biasanya meningkatkan心拍数 karena tubuh bekerja lebih keras.</p>
  <p>Pilihan 5, olahraga berat, jelas meningkatkan denyut jantung.</p>
  <p>Jadi, faktor yang menurunkan心拍数 adalah tidur.</p>
</section>`],

  ['2014-099', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 唾液には消化酵素が含まれる</strong></p>
  <p>唾液 mengandung enzim pencernaan, terutama <strong>アミラーゼ</strong>, yang membantu memecah pati menjadi gula.</p>
  <p>Pilihan 1 salah karena jumlah air liur per hari sekitar 1 sampai 1,5 liter, bukan sekitar 3 liter.</p>
  <p>Pilihan 2 salah karena耳下腺,舌下腺, dan顎下腺 adalah大唾液腺, bukan小唾液腺.</p>
  <p>Pilihan 3 salah karena唾液 sebagian besar adalah air, sekitar 99% lebih, bukan 50%.</p>
  <p>Pilihan 5 salah karena pusat sekresi air liur berada di延髄, bukan小脳.</p>
  <p>Jadi, pernyataan yang benar adalah唾液 mengandung酵素 pencernaan.</p>
</section>`],

  ['2014-100', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 表面は弱酸性である</strong></p>
  <p>Permukaan kulit manusia bersifat <strong>弱酸性</strong>. Kondisi ini membantu menjaga fungsi pelindung kulit dan menghambat pertumbuhan mikroorganisme tertentu.</p>
  <p>Pilihan 1 salah karena permukaan kulit tidak steril. Ada bakteri normal, keringat, minyak, dan kotoran.</p>
  <p>Pilihan 2 salah karena kulit berhubungan dengan pembentukan vitamin D saat terkena sinar ultraviolet, bukan vitamin B.</p>
  <p>Pilihan 4 salah karena汗腺 berada lebih dalam, bukan di表皮. Keringat dibuat di kelenjar dan keluar melalui saluran ke permukaan kulit.</p>
  <p>Pilihan 5 salah karena bau badan terutama berkaitan denganアポクリン腺, bukanエクリン腺.</p>
  <p>Jadi, pernyataan yang benar adalah permukaan kulit bersifat弱酸性.</p>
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
console.log(`Updated ${updated} explanations for 2014 batch 091-100.`);
