import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2018-021', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memberikan nursing dan care secara terpadu.</strong></p>
  <p>看護小規模多機能型居宅介護 adalah layanan yang menggabungkan fungsi小規模多機能型居宅介護 dengan訪問看護. Pengguna bisa memakai通い,泊まり,訪問介護, dan訪問看護 sesuai kebutuhan.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Layanan ini termasuk地域密着型サービス, bukan居宅サービス biasa.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong>泊まり dapat digunakan, tetapi tujuan utamanya bukan tinggal jangka panjang.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Pernyataan bahwa pengelola adalah dokter tidak tepat.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Karena地域密着型, cakupannya berbasis市町村, bukan seluruh prefektur.</p>
  <p><strong>Pilihan 5 benar.</strong> Ciri utama layanan ini adalah memberikan介護 dan看護 secara terpadu agar pengguna tetap bisa hidup di rumah.</p>
  <p><strong>Intinya:</strong>看護小規模多機能 =通い・泊まり・訪問介護 +訪問看護 dalam satu dukungan terpadu.</p>
</section>`],
  ['2018-022', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memberikan informasi pribadi kepada petugas ambulans saat pengguna kehilangan kesadaran dan kejang.</strong></p>
  <p>Informasi pribadi pada prinsipnya memerlukan penjelasan dan persetujuan. Namun dalam keadaan darurat yang berkaitan dengan nyawa atau keselamatan tubuh, persetujuan bisa tidak diperlukan jika sulit mendapatkannya.</p>
  <p><strong>Pilihan 1 benar.</strong> Kehilangan kesadaran dan kejang adalah kondisi darurat. Memberikan informasi kepada petugas ambulans diperlukan untuk melindungi nyawa dan tubuh pengguna.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Memberi informasi padaサービス担当者会議 tetap memerlukan persetujuan sebelumnya.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Menggunakan foto wajah di majalah fasilitas jelas membutuhkan izin.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Memberikan informasi ke fasilitas pindahan juga perlu penjelasan dan persetujuan.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Mahasiswa praktik melihat informasi pengguna juga perlu persetujuan dan pengelolaan yang tepat.</p>
  <p><strong>Intinya:</strong> pengecualian tanpa persetujuan hanya untuk kondisi seperti menyelamatkan nyawa/tubuh saat persetujuan tidak bisa didapat.</p>
</section>`],
  ['2018-023', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Isi rencana penanggulangan bencana fasilitas dibagikan secara cukup kepada staf.</strong></p>
  <p>Dalam介護老人福祉施設, rencana bencana tidak berguna jika hanya ada di dokumen. Semua staf harus memahami peran dan prosedur saat bencana.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Latihan pemadaman dan evakuasi tidak cukup sekali setahun; ketentuannya lebih dari itu, umumnya dua kali setahun.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Fasilitas介護 tidak wajib menjadi pusat DMAT saat bencana besar.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Pembuatan daftar避難行動要支援者 adalah kewajiban市町村長, bukan kepala fasilitas.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Bencana bisa terjadi malam hari. Latihan malam justru penting untuk kesiapan.</p>
  <p><strong>Pilihan 5 benar.</strong> Staf harus memahami非常災害対策計画 agar bisa bertindak cepat dan sesuai peran saat bencana.</p>
  <p><strong>Intinya:</strong>防災 di fasilitas = rencana jelas, latihan, dan pemahaman bersama seluruh staf.</p>
</section>`],
  ['2018-024', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menyampaikan bahwa kontrak dapat dibatalkan dengan sistem cooling-off.</strong></p>
  <p>Jさん yang hidup sendiri dan memiliki認知症 membeli bedding mahal melalui訪問販売. Dalam kasus訪問販売, cooling-off dapat digunakan dalam jangka waktu tertentu untuk membatalkan kontrak.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Menyarankan agar Jさん tidak berhubungan dengan orang lain melanggar hak dan kebebasannya.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> National Consumer Affairs Center dapat memberi informasi dan konsultasi, tetapi bukan lembaga yang langsung membatalkan kontrak individu.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Langsung menyarankan masuk fasilitas terlalu berlebihan dan tidak menyelesaikan masalah kontrak saat ini.</p>
  <p><strong>Pilihan 4 benar.</strong> Cooling-off adalah langkah yang paling tepat untuk pembelian mahal melalui訪問販売 yang baru terjadi.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Self-bankruptcy terlalu ekstrem dan tidak sesuai masalah utama.</p>
  <p><strong>Intinya:</strong> untuk kerugian konsumen akibat訪問販売, pikirkan cooling-off terlebih dahulu.</p>
</section>`],
  ['2018-025', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Saat mendampingi keluarga dalam kondisi要介護 ke rumah sakit, dapat mengambil介護休暇.</strong></p>
  <p>育児・介護休業法 mengatur cuti dan sistem kerja untuk mendukung pekerja yang mengasuh anak atau merawat keluarga.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong>育児休業 bukan sampai anak berusia 3 tahun. Dalam ketentuan umum, dapat diperpanjang sampai 2 tahun pada kondisi tertentu.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Sistem kerja jam pendek untuk pengasuhan anak tidak sampai masuk SD, tetapi sampai usia 3 tahun pada prinsipnya.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Child nursing leave berlaku sampai anak sebelum masuk SD, umumnya 5 hari per tahun untuk satu anak, 10 hari jika dua anak atau lebih.</p>
  <p><strong>Pilihan 4 benar.</strong>介護休暇 dapat digunakan untuk kebutuhan seperti mendampingi keluarga要介護 ke rumah sakit.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong>介護休業 terkait keluarga yang diperkirakan memerlukan介護 selama 2 minggu atau lebih, bukan 2 bulan.</p>
  <p><strong>Intinya:</strong>介護休暇 bisa dipakai untuk urusan singkat seperti pendampingan berobat keluarga要介護.</p>
</section>`],
  ['2018-026', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Tujuan utama adalah mencegah gangguan kesehatan mental pekerja sebelum terjadi.</strong></p>
  <p>ストレスチェック制度 bertujuan mengetahui tingkat stres pekerja dan mencegah masalah mental health. Ini bukan hanya pemeriksaan formal, tetapi bagian dari pencegahan.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Stress check tidak dilakukan oleh atasan, tetapi oleh pelaksana yang memenuhi syarat seperti dokter, perawat kesehatan masyarakat, atau tenaga tertentu dengan pelatihan.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Kewajiban berlaku untuk tempat kerja dengan 50 pekerja atau lebih, bukan 30.</p>
  <p><strong>Pilihan 3 benar.</strong> Tujuan utamanya adalah pencegahan dini gangguan mental health pekerja.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Hasil diberikan kepada pekerja oleh pelaksana pemeriksaan, bukan langsung oleh perusahaan tanpa aturan.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Pelaksanaan dilakukan setahun sekali, bukan dua tahun sekali.</p>
  <p><strong>Intinya:</strong> stress check = pencegahan mental health, wajib tahunan untuk workplace 50 orang atau lebih.</p>
</section>`],
  ['2018-027', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menghormati nilai-nilai orang tersebut.</strong></p>
  <p>受容 berarti menerima perasaan, nilai, dan keberadaan orang lain tanpa langsung menghakimi. Ini bukan berarti menyetujui semua tindakan, tetapi menghargai orangnya.</p>
  <p><strong>Pilihan 1 benar.</strong> Menghormati価値観 pengguna termasuk sikap受容.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Langsung menolak perilaku bermasalah bukan受容, meskipun perilaku berbahaya tetap perlu ditangani.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong>受容 bukan sekadar ikut setuju dengan semua perkataan pengguna.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Menganalisis emosi berbeda dengan menerima emosi.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Menekan perasaan negatif justru bertentangan dengan受容.</p>
  <p><strong>Intinya:</strong>受容 = menerima dan menghormati perasaan/nilai orang, bukan menghakimi atau memaksa setuju.</p>
</section>`],
  ['2018-028', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memperjelas pikiran pengguna yang masih samar dan sulit tersampaikan.</strong></p>
  <p>Open-ended question atau開かれた質問 adalah pertanyaan yang tidak dijawab hanya dengan “ya” atau “tidak”. Pertanyaan ini memberi ruang agar pengguna menjelaskan pikirannya dengan bebas.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Untuk awal percakapan dengan orang yang tegang, pertanyaan ringan dan mudah dijawab bisa lebih cocok.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Jika pengguna sedang tidak ingin bicara, memaksa dengan pertanyaan terbuka bisa membebani.</p>
  <p><strong>Pilihan 3 benar.</strong> Pertanyaan terbuka membantu pengguna menjelaskan pikiran yang masih kabur, sehingga介護職 dapat memahami maksudnya.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Pada認知症 berat, pertanyaan terbuka sering terlalu sulit karena kemampuan komunikasi menurun.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Pertanyaan terbuka bukan untuk menghentikan cerita berulang, tetapi untuk memperluas pemahaman.</p>
  <p><strong>Intinya:</strong>開かれた質問 cocok saat pengguna bisa berpikir dan menjelaskan, tetapi idenya masih belum jelas.</p>
</section>`],
  ['2018-029', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. “Anda ingin minum sesuatu ya. Air putih?”</strong></p>
  <p>Kさん memiliki motor aphasia, sehingga sulit menemukan dan mengucapkan kata. Saat ia berusaha menyampaikan sesuatu,介護職 perlu membantu dengan pilihan yang mudah dijawab.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> “Apa yang ingin Anda katakan?” terlalu sulit dan bisa membuatnya makin frustrasi.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Meminta mengulang padahal ia sedang kesulitan menemukan kata tidak membantu.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Menganggap ia harus menunggu snack time adalah tafsir sepihak dan bisa mengabaikan kebutuhan minum.</p>
  <p><strong>Pilihan 4 benar.</strong>介護職 menangkap kemungkinan bahwa ia ingin minum, lalu memberi pertanyaan yang bisa dijawab ya/tidak. Ini cocok untuk aphasia.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Memuji bahwa kata sudah keluar tidak menjawab kebutuhan yang sedang ia coba sampaikan.</p>
  <p><strong>Intinya:</strong> pada aphasia, bantu dengan kalimat pendek, pilihan konkret, dan pertanyaan ya/tidak.</p>
</section>`],
  ['2018-030', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menyampaikan bahwa介護職 tetap memperhatikan dan mendampingi.</strong></p>
  <p>Pada kondisi depresi, dorongan seperti “semangat” atau memaksa bicara dapat menjadi tekanan. Yang penting adalah memberi rasa aman bahwa ia tidak ditinggalkan.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> “元気を出して” atau “semangat” adalah kata yang sebaiknya dihindari pada depresi karena bisa menambah beban.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Memaksa menjelaskan alasan diam dapat membuat pengguna merasa disudutkan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Memaksa bercakap-cakap bisa memperburuk tekanan psikologis.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Mengajak jalan-jalan sebagai pengalihan belum tentu sesuai. Ikuti kondisi dan tempo pengguna.</p>
  <p><strong>Pilihan 5 benar.</strong> Menyampaikan bahwa staf tetap mengamati dan mendampingi memberi rasa aman tanpa memaksa.</p>
  <p><strong>Intinya:</strong> pada depresi, jangan memaksa atau memberi motivasi kosong. Dampingi dengan tenang.</p>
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
console.log(`Updated ${updated} explanations for 2018 batch 021-030.`);
