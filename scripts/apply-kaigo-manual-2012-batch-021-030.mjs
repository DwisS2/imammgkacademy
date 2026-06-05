import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2012-021', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mendukung agar penghuni membangun hubungan sosial satu sama lain.</strong></p>
  <p>ユニット型特別養護老人ホーム membagi penghuni dalam kelompok kecil, biasanya 10 orang atau kurang, dengan kamar pribadi dan ruang bersama. Tujuannya adalah care yang lebih individual dan suasana seperti rumah.</p>
  <p>Pilihan 3 benar karena dalamユニット, penghuni tidak hanya tinggal di kamar, tetapi juga didukung untuk membangun hubungan sosial dengan penghuni lain.</p>
  <p>Pilihan 1 salah karena共同生活室 diperlukan untuk setiapユニット, bukan cukup satu untuk seluruh施設.</p>
  <p>Pilihan 2 salah karenaユニット bukan gabungan wastafel dan kamar. ユニット adalah unit kehidupan yang terdiri dari kamar pribadi dan ruang bersama.</p>
  <p>Pilihan 4 salah karena makan sebaiknya dilakukan di ruang bersama sebisa mungkin agar ada交流.</p>
  <p>Pilihan 5 salah karena夜勤 tidak harus dua orang atau lebih perユニット. Ketentuan dasarnya berbeda, misalnya satu職員 untuk duaユニット.</p>
  <p>Jadi, intiユニット型 adalah care kecil, individual, dan tetap mendorong hubungan sosial.</p>
</section>`],
  ['2012-022', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 生活機能 dilihat sebagai interaksi antara健康状態 dan背景因子.</strong></p>
  <p>ICF melihat manusia dari sisi fungsi kehidupan, bukan hanya sisi kekurangan. 生活機能 dipengaruhi oleh kondisi kesehatan dan faktor latar belakang seperti lingkungan dan faktor pribadi.</p>
  <p>Pilihan 2 benar karena sesuai konsep ICF:健康状態,生活機能, dan背景因子 saling memengaruhi.</p>
  <p>Pilihan 1 salah karena ICF tidak hanya mendekati障害 sebagai sisi negatif. ICF juga menekankan aspek positif dan kemampuan.</p>
  <p>Pilihan 3 salah karena活動 berarti pelaksanaan tugas atau tindakan oleh individu. Keterlibatan dalam situasi kehidupan disebut参加.</p>
  <p>Pilihan 4 salah karena背景因子 mencakup環境因子 dan個人因子.</p>
  <p>Pilihan 5 salah karena心身機能 berarti fungsi fisiologis dan psikologis tubuh, bukan能力低下 dan社会的不利.</p>
  <p>Tips ICF: 活動 = melakukan; 参加 = ikut dalam kehidupan sosial; 背景因子 = lingkungan dan faktor pribadi.</p>
</section>`],
  ['2012-023', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Di施設介護保険, yang utama adalah教育的リハビリテーション.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>salah</strong>. リハビリテーション mencakup pemulihan motivasi hidup, fungsi fisik/mental, fungsi sosial dan pekerjaan, serta mendekatkan orang pada kehidupan mandiri.</p>
  <p>Pilihan 3 salah karena介護保険施設 tidak terutama melakukan教育的リハビリテーション. Yang lebih utama adalah医学的リハビリテーション dan社会的リハビリテーション.</p>
  <p>Pilihan 1 benar karenaリハビリ juga mencakup pemulihan意欲 hidup.</p>
  <p>Pilihan 2 benar karenaリハビリ tidak hanya fisik dan mental, tetapi juga sosial dan職業的.</p>
  <p>Pilihan 4 benar karenaリハビリ membantu mendekati kehidupan sehari-hari yang mandiri.</p>
  <p>Pilihan 5 benar karena unsurレクリエーション dapat digabungkan agar latihan lebih menyenangkan dan bermakna.</p>
  <p>Jadi, yang keliru adalah menyebut介護保険施設 terutama melakukan教育的リハビリ.</p>
</section>`],
  ['2012-024', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengusulkan membentuk jaringan地域 tanpa melibatkan supermarket.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong>. Gさん sering徘徊 di sekitar rumah dan supermarket juga mengeluh. Maka supermarket termasuk bagian penting dari lingkungan生活 Gさん.</p>
  <p>Pilihan 4 tidak tepat karena jaringan地域 harus melibatkan tempat yang benar-benar dikunjungi pengguna, termasuk supermarket.</p>
  <p>Pilihan 1 tepat karena berbagi kasus認知症 di daerah membantu semua pihak memahami masalah bersama.</p>
  <p>Pilihan 2 tepat karena pelatihanボランティア dapat memperkuat見守り地域.</p>
  <p>Pilihan 3 tepat karena町内会 perlu memahami認知症 agar respons masyarakat tidak hanya berupa keluhan.</p>
  <p>Pilihan 5 tepat karena地域包括支援センター adalah lembaga penting untuk jaringan dukungan lansia.</p>
  <p>Prinsipnya:ネットワーク地域 harus memasukkan orang dan tempat yang berhubungan langsung dengan kehidupan pengguna.</p>
</section>`],
  ['2012-025', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. アセスメント dilakukan dengan wawancara kepada pengguna dan keluarga.</strong></p>
  <p>Dalamケアマネジメント居宅サービス,アセスメント adalah proses memahami kondisi, kebutuhan, harapan, lingkungan, dan dukungan pengguna. Ini dilakukan dengan bertemu pengguna dan keluarga.</p>
  <p>Pilihan 2 benar karena介護支援専門員 melakukanアセスメント melalui面接 dengan利用者 dan家族.</p>
  <p>Pilihan 1 salah karena pengguna dan keluarga harus terlibat dalam rencana居宅サービス計画.</p>
  <p>Pilihan 3 salah karena keluarga dapat menjadi anggotaサービス担当者会議.</p>
  <p>Pilihan 4 salah karena tidak ada kewajiban umum memberi tahu民生委員 tentang居宅サービス計画. Kerja sama dilakukan sesuai kebutuhan dan persetujuan.</p>
  <p>Pilihan 5 salah karenaモニタリング pada居宅介護支援 dilakukan dan dicatat setidaknya sebulan sekali.</p>
  <p>Jadi,ケアプラン dibuat bersama本人 dan keluarga, bukan hanya oleh専門職.</p>
</section>`],
  ['2012-026', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 認知症対応型共同生活介護 adalah salah satu地域密着型サービス.</strong></p>
  <p>認知症対応型共同生活介護 atauグループホーム mendukung orang dengan認知症 hidup dalam kelompok kecil di daerah yang familiar. Ini termasuk地域密着型サービス.</p>
  <p>Pilihan 1 benar.</p>
  <p>Pilihan 2 salah karena施設長介護老人福祉施設 tidak harus dokter. Yang memerlukan dokter sebagai pengelola dengan persetujuan tertentu adalah介護老人保健施設.</p>
  <p>Pilihan 3 salah karena軽費老人ホーム bukan terutama untuk orang dengan要介護度 berat.</p>
  <p>Pilihan 4 salah karena介護療養型医療施設 terutama untuk医学的管理 bagi要介護者 dalam kondisi stabil, bukan sekadar生活管理.</p>
  <p>Pilihan 5 salah karena小規模多機能型居宅介護 adalah layanan untuk要介護者 agar tetap hidup di rumah/daerah, dengan kombinasi通い・泊まり・訪問. Bukan layanan langsung untuk caregiver dan bukan terutama医療管理.</p>
  <p>Jadi,グループホーム認知症 =地域密着型サービス.</p>
</section>`],
  ['2012-027', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Meneteskan obat mata tanpa menyentuhkan ujung wadah ke bulu mata.</strong></p>
  <p>Dalam服薬支援,介護職 harus menjaga keamanan obat dan tidak membuat keputusan medis sendiri.</p>
  <p>Pilihan 5 benar karena ujung botol tetes mata harus dijaga bersih dan tidak menyentuh bulu mata, kulit, atau bola mata.</p>
  <p>Pilihan 1 salah karena obat tidur milik pengguna lain tidak boleh diberikan.</p>
  <p>Pilihan 2 salah karena jika lupa obat pagi, tidak boleh langsung minum dua dosis siang tanpa instruksi medis.</p>
  <p>Pilihan 3 salah karena isi kapsul tidak boleh dikeluarkan sembarangan. Bentuk kapsul dapat memengaruhi cara kerja obat.</p>
  <p>Pilihan 4 salah karena湿布 tidak boleh ditempel terus di area yang merah. Hentikan dan konsultasikan.</p>
  <p>Jadi, aturan utama: obat sesuai resep orangnya, dosisnya, waktunya, dan cara pakainya.</p>
</section>`],
  ['2012-028', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 虐待 mencakup心理的虐待.</strong></p>
  <p>高齢者虐待 bukan hanya kekerasan fisik. Undang-undang juga melihat bentuk lain seperti psikologis, ekonomi, seksual, dan放置.</p>
  <p>Pilihan 3 benar karena心理的虐待 termasuk jenis高齢者虐待.</p>
  <p>Pilihan 1 salah karena menurut調査, pelaku terbanyak adalah anak laki-laki, bukan pasangan.</p>
  <p>Pilihan 2 salah karena korban banyak pada後期高齢者, terutama usia 80-an.</p>
  <p>Pilihan 4 salah karena高齢者虐待防止法 mendefinisikan高齢者 sebagai usia 65 tahun ke atas, bukan 60 tahun ke atas.</p>
  <p>Pilihan 5 salah karena養護者 berarti orang selain従事者施設, seperti keluarga yang merawat.虐待 oleh施設従事者 juga diatur, tetapi istilah養護者 bukan itu.</p>
  <p>Jenis虐待:身体的,心理的,性的,経済的, dan放置・ネグレクト.</p>
</section>`],
  ['2012-029', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Dalam事業所 yang sama, konferensi dapat dilakukan tanpa anonimisasi.</strong></p>
  <p>Informasi pribadi perlu dilindungi, tetapi berbagi informasi yang diperlukan dalam事業所 untuk支援 dapat dilakukan sesuai aturan dan tujuan pekerjaan.</p>
  <p>Pilihan 3 benar karena dalam事業所 yang sama,カンファレンス dapat menggunakan nama pengguna bila diperlukan untuk支援.</p>
  <p>Pilihan 1 salah karena foto wajah dan video juga termasuk個人情報.</p>
  <p>Pilihan 2 salah karena kewajiban守秘介護福祉士 tetap berlaku setelah berhenti bekerja.</p>
  <p>Pilihan 4 salah karena permintaan開示 dari本人 tidak selalu harus dipenuhi dalam semua keadaan. Ada pengecualian jika membahayakan本人 atau pihak ketiga.</p>
  <p>Pilihan 5 salah karena kondisi kesehatan adalah個人情報 dan tidak boleh diberitahukan ke perusahaan asuransi tanpa persetujuan本人.</p>
  <p>Jadi, perlindungan informasi berarti pakai informasi hanya untuk tujuan yang perlu dan jangan bocorkan ke pihak luar.</p>
</section>`],
  ['2012-030', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Tetap di dekat pengguna dan berusaha memahami situasi jatuh serta kondisi tubuhnya.</strong></p>
  <p>Setelah pengguna jatuh dan kuat membentur perut serta kaki,介護職 harus mengamati, menjaga keselamatan, dan menunggu対応医療職 tanpa tindakan sembarangan.</p>
  <p>Pilihan 2 benar karena介護職 perlu mencatat bagaimana jatuh, bagian yang terbentur, nyeri, bengkak, kesadaran, mual, dan perubahan lain.</p>
  <p>Pilihan 1 salah karena menempel湿布 tanpa penilaian medis bisa memperburuk cedera.</p>
  <p>Pilihan 3 salah karena jika perut terbentur kuat, ada risiko cedera organ dalam. Minum sebaiknya ditunda sampai dinilai医療職.</p>
  <p>Pilihan 4 salah karena jika akan muntah, posisi仰臥位 berisiko aspirasi. Lebih aman側臥位.</p>
  <p>Pilihan 5 salah karena meskipun pengguna berkata baik-baik saja, gejala bisa muncul kemudian. Tetap perlu laporan dan penilaian.</p>
  <p>Jadi, jangan panik dan jangan memberi tindakan medis sendiri. Observasi, lindungi, laporkan.</p>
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
console.log(`Updated ${updated} explanations for 2012 batch 021-030.`);
