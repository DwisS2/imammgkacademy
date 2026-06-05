import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2011-071', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Kesadaran relatif jernih.</strong></p>
  <p>認知症 danせん妄 sama-sama bisa tampak bingung, tetapi cirinya berbeda. せん妄 biasanya akut dan kesadaran berubah-ubah.</p>
  <p>Pilihan 3 benar karena pada認知症, kesadaran biasanya清明, terutama pada tahap awal sampai sedang. Masalah utama adalah kognitif, seperti memori dan orientasi.</p>
  <p>Pilihan 1 salah karena発症急激 lebih khasせん妄. 認知症 biasanya berkembang perlahan.</p>
  <p>Pilihan 2 salah karena可逆的 lebih khasせん妄 jika penyebabnya ditangani. 認知症 umumnya progresif.</p>
  <p>Pilihan 4 salah karena薬剤が誘因となる lebih khasせん妄.</p>
  <p>Pilihan 5 salah karena夜間悪化 juga sering padaせん妄.</p>
  <p>Tips: せん妄 = akut, fluktuatif, kesadaran terganggu. 認知症 = perlahan, kesadaran relatif jernih.</p>
</section>`],
  ['2011-072', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 措置入院 saat masuk membutuhkan pemeriksaan dua atau lebih精神保健指定医.</strong></p>
  <p>精神保健福祉制度 mengatur入院 dan hak pasien agar perawatan dilakukan aman dan tidak sewenang-wenang.</p>
  <p>Pilihan 1 benar karena措置入院 membutuhkan診察 oleh2人以上の精神保健指定医 dan persyaratan hukum lain.</p>
  <p>Pilihan 2 salah karena精神通院医療 dalam障害者自立支援法 memakai原則1割負担, bukan30%.</p>
  <p>Pilihan 3 salah karena keputusan入院 dalam医療観察法 bukan oleh合議体検察官 dan精神科医 masing-masing satu orang.</p>
  <p>Pilihan 4 salah karena精神医療審査会 didirikan di都道府県/指定都市, bukan保健所.</p>
  <p>Pilihan 5 salah karena応急入院 tanpa persetujuan保護者 memiliki batas72時間, bukan1週間.</p>
  <p>Intinya:措置入院 adalah入院 paksa yang sangat ketat syaratnya, karena menyangkut hak asasi.</p>
</section>`],
  ['2011-073', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menutup tirai saat bantuan排泄 di kamar.</strong></p>
  <p>尊厳の保持 berarti menjaga privasi, pilihan, martabat, dan hak pengguna dalam setiap tindakan介護.</p>
  <p>Pilihan 3 benar karena排泄 adalah tindakan sangat pribadi. Menutupカーテン menjaga privasi dan rasa malu pengguna.</p>
  <p>Pilihan 1 salah karena meskipun ada認知症,意思本人 tetap harus dihormati sebanyak mungkin. Keluarga tidak otomatis selalu diprioritaskan.</p>
  <p>Pilihan 2 salah karena mencampur makanan yang tidak disukai tanpa persetujuan dapat merusak kepercayaan dan pilihan pengguna.</p>
  <p>Pilihan 4 salah karena mengatakan “前にも聞きました” dapat mempermalukan pengguna yang mengulang karena gangguan memori.</p>
  <p>Pilihan 5 salah karenaY字帯 adalah身体拘束. Tidak boleh digunakan hanya karena sering berdiri.</p>
  <p>Intinya:尊厳 terlihat dari hal kecil seperti cara bicara, privasi, dan tidak memaksa.</p>
</section>`],
  ['2011-074', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Sulit membedakan老化 dan penyakit.</strong></p>
  <p>Penyakit pada lansia sering tidak khas. Perubahan karena usia dan penyakit bisa mirip, sehingga perlu pengamatan hati-hati.</p>
  <p>Pilihan 4 benar karena老化 dan疾病 sering sulit dibedakan. Misalnya lemah, nafsu makan turun, atau aktivitas menurun bisa dianggap “tua”, padahal mungkin penyakit.</p>
  <p>Pilihan 1 salah karena個人差 pada lansia besar.</p>
  <p>Pilihan 2 salah karena lansia lebih mudah mengalami副作用 obat.</p>
  <p>Pilihan 3 salah karena合併症 justru mudah terjadi.</p>
  <p>Pilihan 5 salah karena gejala lansia sering tidak典型的.</p>
  <p>Intinya: perubahan kecil pada lansia jangan langsung dianggap wajar karena usia.</p>
</section>`],
  ['2011-075', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Walau kondisi pengguna berubah, rencana dilanjutkan sampai tujuan awal tercapai.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong>. 介護過程 adalah proses dinamis:情報収集,アセスメント,計画,実施,評価, dan perbaikan.</p>
  <p>Pilihan 5 tidak tepat karena jika状況利用者 berubah,計画 dan目標 harus dievaluasi dan direvisi. Tidak boleh memaksakan tujuan lama.</p>
  <p>Pilihan 1 tepat karena informasi perlu dikumpulkan dari多角的視点.</p>
  <p>Pilihan 2 tepat karenaアセスメント memperjelas生活上の課題.</p>
  <p>Pilihan 3 tepat karena tujuan harus menghormati生活習慣 dan価値観 setiap orang.</p>
  <p>Pilihan 4 tepat karena計画 harus実行可能.</p>
  <p>Intinya: rencana介護 harus fleksibel mengikuti perubahan pengguna.</p>
</section>`],
  ['2011-076', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menghormati cara介護 yang dilakukan suami.</strong></p>
  <p>Suami 87 tahun merawat istri 85 tahun dan ingin melakukan sebisa mungkin sendiri. Kunjungan pertama harus membangun信頼関係 dan memahami cara mereka hidup.</p>
  <p>Pilihan 4 benar karena訪問介護員 perlu menghormati usaha dan cara介護 suami lebih dulu, sambil menilai keamanan dan memberi dukungan bertahap.</p>
  <p>Pilihan 1 salah karena “頑張りましょう sampai akhir” bisa menambah beban dan membuat suami merasa harus memaksakan diri.</p>
  <p>Pilihan 2 salah karena langsung menunjuk kesalahan di tempat dapat merusak hubungan. Koreksi perlu dilakukan dengan cara hormat dan aman.</p>
  <p>Pilihan 3 salah karena介護職 tidak boleh memihak salah satu dalam口論夫婦.</p>
  <p>Pilihan 5 salah karena langsung menyarankan施設入所 mengabaikan keinginan pasangan dan belum melakukan asesmen cukup.</p>
  <p>Intinya: dukung caregiver keluarga tanpa menghakimi, lalu bantu membuat介護 aman dan tidak terlalu berat.</p>
</section>`],
  ['2011-077', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 管理栄養士 memanggilサービス担当者会議.</strong></p>
  <p>Soal ini meminta peran職種 yang <strong>salah</strong>. サービス担当者会議 biasanya dikoordinasikan oleh介護支援専門員.</p>
  <p>Pilihan 1 salah karena yang招集サービス担当者会議 adalah介護支援専門員, bukan管理栄養士.</p>
  <p>Pilihan 2 benar karena理学療法士 dapat melakukan筋力測定 dan menilai fungsi gerak.</p>
  <p>Pilihan 3 benar karena看護師 dapat memberi服薬指導 sesuai perannya dalam kesehatan.</p>
  <p>Pilihan 4 benar karena介護支援専門員 membuat居宅サービス計画.</p>
  <p>Pilihan 5 benar karena言語聴覚士 menangani嚥下訓練 dan komunikasi.</p>
  <p>Tips: rapat layanan =ケアマネ; nutrisi =管理栄養士; menelan =ST; gerak dasar =PT.</p>
</section>`],
  ['2011-078', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Bertujuan kembali ke kehidupan di rumah.</strong></p>
  <p>介護老人保健施設 adalah fasilitas antara rumah sakit dan rumah. Fokusnya rehabilitasi, perawatan, dan dukungan agar pengguna bisa kembali ke居宅.</p>
  <p>Pilihan 2 benar karena運営基準老健 menekankan居宅生活への復帰.</p>
  <p>Pilihan 1 salah karena老健 bukan fasilitas untuk要支援の介護予防 sebagai tujuan utama.</p>
  <p>Pilihan 3 salah karena短期入所生活介護 adalah layanan di介護老人福祉施設など. 老健 memiliki短期入所療養介護.</p>
  <p>Pilihan 4 salah karena急性期リハビリ dilakukan di fase medis akut, bukan fungsi utama老健.</p>
  <p>Pilihan 5 lebih menggambarkan介護療養型医療施設など untuk療養 jangka panjang, bukan tujuan utama老健.</p>
  <p>Intinya: 老健 = rehabilitasi dan kembali ke rumah.</p>
</section>`],
  ['2011-079', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menjaga kelembapan ruangan 20%.</strong></p>
  <p>Soal ini meminta tindakan yang <strong>tidak tepat</strong> untuk pencegahanインフルエンザ. Virus influenza lebih mudah menyebar di udara kering.</p>
  <p>Pilihan 3 tidak tepat karena湿度20% terlalu rendah. Ruangan sebaiknya dijaga cukup lembap, sekitar50〜60% sebagai acuan umum.</p>
  <p>Pilihan 1手洗い tepat karena mengurangi penularan lewat tangan.</p>
  <p>Pilihan 2うがい sering dianjurkan dalam konteks pencegahan di Jepang.</p>
  <p>Pilihan 4 tidur dan istirahat membantu menjaga daya tahan tubuh.</p>
  <p>Pilihan 5予防接種 adalah langkah pencegahan penting, terutama untuk lansia dan orang berisiko.</p>
  <p>Intinya: cegah influenza dengan vaksin, kebersihan tangan, istirahat, ventilasi, dan kelembapan cukup.</p>
</section>`],
  ['2011-080', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Untuk pencegahan, gunakan contohヒヤリ・ハット masa lalu.</strong></p>
  <p>事故 pencegahan di介護 tidak hanya menunggu kecelakaan terjadi. Kejadian hampir celaka atauヒヤリ・ハット adalah sumber belajar penting.</p>
  <p>Pilihan 5 benar karena menganalisisヒヤリ・ハット membantu menemukan risiko sebelum menjadi事故 besar.</p>
  <p>Pilihan 1 salah karena身体拘束 pada prinsipnya dilarang, tetapi ada pengecualian sangat ketat:切迫性,非代替性,一時性.</p>
  <p>Pilihan 2 salah karena jika事故 terjadi, keluarga harus diberi informasi sesuai aturan dan kondisi.</p>
  <p>Pilihan 3 salah karena laporan事故 tidak selalu kepada都道府県知事; biasanya mengikuti aturan fasilitas dan市町村/保険者 terkait.</p>
  <p>Pilihan 4 salah karena meski adaマニュアル, kecelakaan masih bisa terjadi. Karena itu evaluasi dan perbaikan terus diperlukan.</p>
  <p>Intinya:ヒヤリ・ハット bukan untuk menyalahkan, tetapi untuk mencegah kecelakaan berikutnya.</p>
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
console.log(`Updated ${updated} explanations for 2011 batch 071-080.`);
