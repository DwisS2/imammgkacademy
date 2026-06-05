import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2013-021', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 環境因子.</strong></p>
  <p>ICF（国際生活機能分類） membagi kondisi manusia dengan melihat hubungan antara kondisi kesehatan, fungsi kehidupan, dan faktor latar belakang.</p>
  <p>Dalam ICF, bagian besar yang penting adalah <strong>生活機能と障害</strong> dan <strong>背景因子</strong>. 背景因子 terdiri dari環境因子 dan個人因子.</p>
  <p>Karena itu, pilihan 1 benar. 環境因子 berarti faktor lingkungan, misalnya keluarga, tempat tinggal, layanan, alat bantu, sikap masyarakat, dan sistem sosial.</p>
  <p>Pilihan 2 salah karena活動 termasuk unsur生活機能, bukan背景因子.</p>
  <p>Pilihan 3 salah karena疾病 adalah健康状態, bukan背景因子.</p>
  <p>Pilihan 4 salah karena参加 juga termasuk生活機能.</p>
  <p>Pilihan 5 salah karena心身機能 termasuk生活機能と障害.</p>
  <p>Ringkasnya: 背景因子 = 環境因子 + 個人因子. Jadi jawaban yang tepat adalah環境因子.</p>
</section>`],
  ['2013-022', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 職業的リハビリテーション adalah salah satu bidang rehabilitasi.</strong></p>
  <p>リハビリテーション bukan hanya latihan fisik agar ADL mandiri. Tujuan besarnya adalah membantu seseorang mencapai fungsi terbaik secara fisik, mental, dan sosial agar dapat hidup lebih bermakna.</p>
  <p>Pilihan 4 benar karena rehabilitasi memiliki beberapa bidang, termasuk医学的, 教育的, 社会的, dan <strong>職業的リハビリテーション</strong>.</p>
  <p>Pilihan 1 salah karena tujuan akhir rehabilitasi bukan selalu ADL mandiri untuk semua orang. Tujuannya adalah kehidupan yang lebih baik sesuai kondisi masing-masing.</p>
  <p>Pilihan 2 salah karena latihan bahasa untuk orang dengan失語症 dilakukan oleh言語聴覚士, bukan作業療法 sebagai tugas utama.</p>
  <p>Pilihan 3 salah karena pembuatan義肢 adalah tugas義肢装具士, bukan理学療法士.</p>
  <p>Pilihan 5 salah karena回復期リハビリテーション termasuk医学的リハビリテーション, bukan社会的リハビリテーション.</p>
  <p>Jadi, jangan melihatリハビリ hanya sebagai latihan tubuh. Rehabilitasi juga mencakup kembali ke pekerjaan dan kehidupan sosial.</p>
</section>`],
  ['2013-023', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Tujuannya adalah mempertahankan atau meningkatkan fungsi kehidupan pengguna.</strong></p>
  <p>介護予防訪問介護 adalah layanan untuk orang要支援 agar kondisi mereka tidak memburuk dan agar kemampuan hidup sehari-hari tetap terjaga.</p>
  <p>Pilihan 4 benar karena inti介護予防 adalah <strong>生活機能の維持または向上</strong>, yaitu menjaga atau meningkatkan fungsi kehidupan.</p>
  <p>Pilihan 1 salah karena layanan ini bukan untuk要介護者, melainkan untuk要支援1 dan要支援2.</p>
  <p>Pilihan 2 salah karena tidak ada ketentuan bahwa事業所 harus menempatkan社会福祉士.</p>
  <p>Pilihan 3 salah karena yang dibuat bukan居宅介護サービス計画, tetapi介護予防訪問介護計画.</p>
  <p>Pilihan 5 salah karena訪問介護員 tidak harus selalu介護福祉士. Orang yang menyelesaikan pelatihan yang ditentukan juga dapat menjadi訪問介護員.</p>
  <p>Jadi, kata kunci soal ini adalah「予防」: membantu pengguna tetap mampu menjalani hidupnya, bukan hanya menggantikan aktivitasnya.</p>
</section>`],
  ['2013-024', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Alasan terbanyak tidak ikut kegiatan masyarakat adalah tidak percaya diri pada kesehatan dan stamina.</strong></p>
  <p>Soal ini berdasarkan survei Cabinet Office tahun 2008 tentang partisipasi lansia dalam masyarakat daerah.</p>
  <p>Pilihan 2 benar karena alasan paling banyak lansia tidak mengikuti kegiatan daerah adalah <strong>「健康・体力に自信がないから」</strong>, sekitar 36,4%.</p>
  <p>Pilihan 1 salah karena orang yang mengikuti aktivitas sukarela seperti hobi, olahraga, dan kegiatan daerah bukan sekitar 20%, tetapi sekitar 60%.</p>
  <p>Pilihan 3 salah karena orang yang ingin mengikuti kegiatan daerah bukan sekitar 30%, tetapi sekitar 50%.</p>
  <p>Pilihan 4 salah karena hubungan tetangga yang paling banyak adalah sebatas saling menyapa, bukan「親しくつきあっている」.</p>
  <p>Pilihan 5 salah karena kesempatan交流 antar generasi bukan sekitar 20%, tetapi sekitar 50% jika menggabungkan yang sering dan kadang-kadang ada.</p>
  <p>Intinya, hambatan partisipasi lansia sering bukan karena tidak mau, tetapi karena rasa tidak yakin terhadap kesehatan dan tenaga.</p>
</section>`],
  ['2013-025', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menghubungi介護支援専門員 dan meminta kerja sama warga sekitar untuk見守り.</strong></p>
  <p>Eさん memiliki認知症 ringan dan tinggal bersama anaknya, Fさん, yang bekerja. Karena siang hari Eさん berada di lingkungan sekitar dan terjadi masalah dengan warga, dukungan tidak cukup hanya dari keluarga dan layanan profesional.</p>
  <p>Pilihan 2 benar karenaサービス提供責任者 perlu berkoordinasi dengan介護支援専門員 dan melibatkan warga sekitar dalam見守り活動. Ini membantu Eさん tetap hidup di daerah yang sudah dikenalnya.</p>
  <p>Pilihan 1 salah karena mengkritik warga yang mengadu ke polisi dapat memperburuk hubungan. Yang dibutuhkan adalah membangun kerja sama.</p>
  <p>Pilihan 3 salah karena memberi informasi tempat kerja Fさん tanpa persetujuan melanggar perlindungan informasi pribadi.</p>
  <p>Pilihan 4 salah karena pelatihan専門職 memang penting, tetapi dalam situasi ini kerja sama warga lebih mendesak untuk kehidupan sehari-hari Eさん.</p>
  <p>Pilihan 5 salah karena福祉事務所 bisa diajak bekerja sama, tetapi tidak tepat jika semua penanganan diserahkan begitu saja.</p>
  <p>Prinsipnya:認知症 ringan perlu dukungan地域 agar本人 tetap dapat hidup dengan aman dan wajar.</p>
</section>`],
  ['2013-026', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Jika merawat satu anggota keluarga yang要介護, pekerja dapat mengambil介護休暇 sampai 5 hari kerja dalam 1 tahun.</strong></p>
  <p>介護休業制度 dibuat agar pekerja tetap dapat bekerja sambil merawat keluarga yang membutuhkan介護.</p>
  <p>Pilihan 4 benar. Untuk satu anggota keluarga yang berada dalam要介護状態, pekerja dapat mengambil <strong>介護休暇 sampai 5 hari kerja per tahun</strong>.</p>
  <p>Pilihan 1 salah karena syarat kondisi要介護 bukan berlangsung 10 minggu atau lebih, melainkan pada dasarnya 2 minggu atau lebih.</p>
  <p>Pilihan 2 salah karena介護休業 bukan hanya 31 hari. Batasnya adalah total 93 hari untuk satu anggota keluarga対象.</p>
  <p>Pilihan 3 salah karena kakek-nenek yang tinggal terpisah tidak otomatis termasuk対象. Untuk祖父母,兄弟姉妹, dan孫, syaratnya harus tinggal bersama dan berada dalam扶養.</p>
  <p>Pilihan 5 salah karena pendampingan ke rumah sakit termasuk世話 bagi keluarga dalam要介護状態, sehingga介護休暇 dapat digunakan.</p>
  <p>Bedakan介護休業 yang jangka lebih panjang dan介護休暇 yang berupa hari cuti untuk kebutuhan perawatan langsung.</p>
</section>`],
  ['2013-027', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 小規模多機能型居宅介護事業者 harus memiliki運営推進会議.</strong></p>
  <p>地域密着型サービス adalah layanan yang dekat dengan daerah tempat pengguna tinggal. Karena layanan ini berhubungan erat dengan masyarakat setempat, transparansi dan kerja sama dengan daerah menjadi penting.</p>
  <p>Pilihan 3 benar karena事業者小規模多機能型居宅介護 wajib membentuk <strong>運営推進会議</strong>. Rapat ini melibatkan pihak terkait untuk memantau dan meningkatkan layanan.</p>
  <p>Pilihan 1 salah karena usaha営利 tidak secara khusus dilarang masuk ke layanan ini.</p>
  <p>Pilihan 2 salah karenaサービス付き高齢者向け住宅 bukan salah satu地域密着型サービス.</p>
  <p>Pilihan 4 salah karena地域密着型サービス bukan bagian dari居宅サービス. Ia adalah kategori tersendiri.</p>
  <p>Pilihan 5 salah karena夜間対応型訪問介護 ditambahkan pada reformasi 2006, bukan reformasi 2012.</p>
  <p>Jadi, kata kunci pilihan benar adalah運営推進会議 dan keterlibatan地域.</p>
</section>`],
  ['2013-028', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 都市型軽費老人ホーム adalah fasilitas dengan kapasitas 20 orang atau kurang.</strong></p>
  <p>Soal ini menanyakan tempat penyediaan layanan介護. Setiap fasilitas memiliki tujuan dan dasar hukum yang berbeda.</p>
  <p>Pilihan 1 benar karena都市型軽費老人ホーム adalah軽費老人ホーム skala kecil di daerah perkotaan dengan kapasitas <strong>20 orang atau kurang</strong>.</p>
  <p>Pilihan 2 salah karena介護老人保健施設 bertujuan rehabilitasi dan kembali ke rumah, bukan tempat tinggal sampai akhir hayat.</p>
  <p>Pilihan 3 salah karena地域密着型特定施設入居者生活介護 bukan特別養護老人ホーム. Ini layanan pada特定施設 seperti有料老人ホーム atau軽費老人ホーム dengan kapasitas kecil.</p>
  <p>Pilihan 4 salah karena介護老人福祉施設 mendapat izin dari都道府県知事, bukan厚生労働大臣.</p>
  <p>Pilihan 5 salah karena小規模多機能型居宅介護 termasuk地域密着型サービス, bukan施設サービス.</p>
  <p>Tips: 老健 = rehabilitasi dan kembali ke rumah. 特養 = kehidupan施設 bagi orang yang perlu介護. 小多機 = layanan地域密着型.</p>
</section>`],
  ['2013-029', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 第2号被保険者 pun harus mendapat要介護認定 untuk dapat masuk施設.</strong></p>
  <p>介護老人福祉施設 atau特別養護老人ホーム adalah fasilitas dalam制度介護保険. Syarat masuknya berhubungan dengan認定要介護.</p>
  <p>Pilihan 5 benar karena meskipun seseorang adalah介護保険第2号被保険者, ia tetap harus menerima要介護認定 untuk memenuhi syarat入所.</p>
  <p>Pilihan 1 salah karena dasar hukumnya bukan障害者自立支援法, melainkan介護保険法.</p>
  <p>Pilihan 2 salah karena keputusan apakah dapat kembali ke rumah tidak hanya berdasarkan keinginan keluarga. Harus dilihat secara menyeluruh: keinginan本人, kondisi kesehatan, keluarga, lingkungan rumah, dan pendapat profesional.</p>
  <p>Pilihan 3 salah karena要支援2 tidak dapat masuk介護老人福祉施設. Diperlukan要介護認定.</p>
  <p>Pilihan 4 salah karena fasilitas untuk療養 jangka panjang dengan kebutuhan medis adalah介護療養型医療施設, bukan介護老人福祉施設.</p>
  <p>Jadi, poin pentingnya adalah特養 berada dalam介護保険 dan入所 membutuhkan要介護認定.</p>
</section>`],
  ['2013-030', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 民生委員 juga merangkap sebagai児童委員.</strong></p>
  <p>民生委員 adalah relawan resmi di masyarakat yang membantu menemukan masalah生活 warga dan menghubungkan mereka dengan dukungan yang diperlukan.</p>
  <p>Pilihan 3 benar karena民生委員 secara otomatis juga menjadi <strong>児童委員</strong>. Artinya, mereka juga memiliki peran memperhatikan kesejahteraan anak di daerahnya.</p>
  <p>Pilihan 1 salah karena tidak ada aturan bahwa民生委員 harus mengunjungi rumah setiap要介護者 setiap bulan. Mereka memahami kondisi warga sesuai kebutuhan.</p>
  <p>Pilihan 2 salah karena jumlah要介護者 yang harus ditangani民生委員 tidak ditentukan seperti itu.</p>
  <p>Pilihan 4 salah karena民生委員 direkomendasikan oleh都道府県知事 atau wali kota政令指定都市, lalu委嘱 oleh厚生労働大臣.</p>
  <p>Pilihan 5 salah karena masa jabatan民生委員 adalah 3 tahun, bukan 10 tahun.</p>
  <p>Jadi, hafalkan pasangan penting ini: 民生委員 = 児童委員を兼ねる.</p>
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
console.log(`Updated ${updated} explanations for 2013 batch 021-030.`);
