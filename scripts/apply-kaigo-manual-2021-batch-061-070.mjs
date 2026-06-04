import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = new Map([
  ['2021-061', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Meningkatkan kualitas hidup pengguna.</strong></p>
  <p>Soal ini menanyakan tujuan介護過程.</p>
  <p><strong>Intinya:</strong>介護過程 adalah prosesアセスメント, perencanaan, pelaksanaan, dan evaluasi untuk mendukung kehidupan pengguna secara lebih baik.</p>
  <p><strong>Pilihan 1 salah.</strong> Perbaikan kondisi kesehatan penting, tetapi itu lebih dekat dengan tujuan medis.介護過程 berfokus pada kehidupan pengguna secara menyeluruh.</p>
  <p><strong>Pilihan 2 salah.</strong> Perubahan pandangan介護福祉職 bisa terjadi, tetapi bukan tujuan utama介護過程.</p>
  <p><strong>Pilihan 3 salah.</strong> Pembagian peran dengan職種 lain adalah bagian kerja tim, bukan tujuan utama.</p>
  <p><strong>Pilihan 4 salah.</strong> Mengurangi beban keluarga penting, tetapi tujuan utama tetap kehidupan pengguna.</p>
  <p><strong>Pilihan 5 benar.</strong> Tujuan介護過程 adalah meningkatkan生活の質 atau QOL pengguna melalui bantuan yang terencana dan dievaluasi.</p>
  <p><strong>Kesimpulan:</strong>介護過程 selalu kembali pada kehidupan pengguna dan QOL. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-062', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mengumpulkan informasi melalui observasi dengan memanfaatkan pancaindra.</strong></p>
  <p>Soal ini membahas情報収集 oleh介護福祉職.</p>
  <p><strong>Intinya:</strong> informasi dikumpulkan dari banyak sisi, bukan hanya dari dokumen atau pertanyaan.介護職 juga mengamati perubahan dengan melihat, mendengar, mencium, menyentuh, dan memperhatikan suasana.</p>
  <p><strong>Pilihan 1 benar.</strong> Menggunakan五感 membantu menemukan perubahan kecil pada kondisi pengguna, misalnya wajah pucat, bau urine, suara napas, atau kulit terasa panas.</p>
  <p><strong>Pilihan 2 salah.</strong> Informasi tidak boleh dibatasi pada satu場面 saja. Perlu melihat kehidupan pengguna dalam berbagai situasi.</p>
  <p><strong>Pilihan 3 salah.</strong> Saat pertama bertemu, bangun信頼関係 dulu. Jangan langsung menggali hal yang terlalu pribadi secara dalam.</p>
  <p><strong>Pilihan 4 salah.</strong> Informasi pribadi dikumpulkan karena perlu untuk支援, bukan karena介護職 tertarik.</p>
  <p><strong>Pilihan 5 salah.</strong> Jangan hanya mencari informasi yang cocok dengan bantuan yang ingin dilakukan介護職. Data harus luas dan objektif.</p>
  <p><strong>Kesimpulan:</strong>情報収集 yang baik memakai observasi luas dan pancaindra. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-063', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memperjelas masalah kehidupan pengguna.</strong></p>
  <p>Soal ini menanyakan artiアセスメント dalam perkembangan介護過程.</p>
  <p><strong>Intinya:</strong>アセスメント adalah tahap mengumpulkan dan menganalisis informasi untuk memahami生活課題 pengguna.</p>
  <p><strong>Pilihan 1 salah.</strong> Menjelaskan isi dukungan dan mendapatkan persetujuan adalah bagian dari説明 dan同意, bukanアセスメント.</p>
  <p><strong>Pilihan 2 salah.</strong> Memikirkan rencana dukungan konkret adalah tahap計画立案.</p>
  <p><strong>Pilihan 3 salah.</strong> Menetapkan tujuan adalah bagian dari perencanaan setelahアセスメント.</p>
  <p><strong>Pilihan 4 salah.</strong> Mengevaluasi perkembangan支援 adalah tahap評価.</p>
  <p><strong>Pilihan 5 benar.</strong> アセスメント bertujuan memperjelas生活課題 berdasarkan kondisi pengguna dan lingkungannya.</p>
  <p><strong>Kesimpulan:</strong>アセスメント = mengumpulkan/menganalisis informasi untuk menemukan生活課題. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-064', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menetapkan tujuan yang dapat dicapai secara bertahap.</strong></p>
  <p>Soal ini membahas penetapan短期目標.</p>
  <p><strong>Intinya:</strong>短期目標 adalah target jangka pendek yang realistis, jelas, dan menjadi langkah menuju長期目標.</p>
  <p><strong>Pilihan 1 salah.</strong> Tujuan tidak ditetapkan hanya dari sudut pandang介護福祉職. Harus mempertimbangkan本人, keluarga, dan職種 lain.</p>
  <p><strong>Pilihan 2 salah.</strong> Tujuan harus jelas dan mudah dipahami, bukan memakai kata-kata yang bisa ditafsirkan macam-macam.</p>
  <p><strong>Pilihan 3 benar.</strong> 短期目標 perlu realistis dan disusun bertahap dari hal yang bisa dicapai sekarang.</p>
  <p><strong>Pilihan 4 salah.</strong> 短期目標 harus terhubung dengan長期目標, bukan dipisahkan.</p>
  <p><strong>Pilihan 5 salah.</strong> Gambaran hidup akhir yang ingin dicapai adalah長期目標, bukan短期目標.</p>
  <p><strong>Kesimpulan:</strong>短期目標 harus konkret, realistis, bertahap, dan mengarah ke長期目標. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-065', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menafsirkan perasaan “karena takut”.</strong></p>
  <p>Soal ini membahas再アセスメント pada Mさん yang takut mandi setelah hampir jatuh di kamar mandi.</p>
  <p><strong>Intinya:</strong> perubahan perilaku Mさん muncul setelah pengalaman terpeleset. Jadi再アセスメント harus berfokus pada rasa takut dan makna ucapan Mさん.</p>
  <p><strong>Pilihan 1 salah.</strong> Kondisi saat semua berjalan lancar bukan fokus utama sekarang. Yang perlu dianalisis adalah perubahan setelah terpeleset.</p>
  <p><strong>Pilihan 2 benar.</strong> Ucapan “怖いから” adalah petunjuk penting.介護職 perlu memahami rasa takutnya agar bantuan mandi bisa disusun ulang.</p>
  <p><strong>Pilihan 3 salah.</strong> Perasaan介護職 yang ditolak bukan prioritas. Yang utama adalah perasaan dan kebutuhan Mさん.</p>
  <p><strong>Pilihan 4 salah.</strong> Mengubah waktu mandi belum tentu menyelesaikan rasa takut terhadap浴室.</p>
  <p><strong>Pilihan 5 salah.</strong> Tidak ada dasar untuk menilai Mさん hanya merasa mandi merepotkan. Ia jelas mengatakan takut.</p>
  <p><strong>Kesimpulan:</strong>再アセスメント harus membaca alasan di balik perubahan perilaku. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-066', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Dukungan untuk menghilangkan kecemasan saat bergerak di dalam kamar mandi.</strong></p>
  <p>Soal ini lanjutan kasus Mさん setelah terpeleset saat hendak keluar dari浴室.</p>
  <p><strong>Intinya:</strong> masalah utama bukan mandi itu sendiri, tetapi rasa takut bergerak di浴室 karena pengalaman hampir jatuh.</p>
  <p><strong>Pilihan 1 salah.</strong> Mさん menikmati berendam sampai bahu, tetapi ketakutannya muncul saat bergerak di浴室. Fokus bukan hanya percaya diri masuk bak mandi.</p>
  <p><strong>Pilihan 2 benar.</strong> Karena ia terpeleset saat hendak keluar dari浴室, arah dukungan yang tepat adalah mengurangi kecemasan saat bergerak di dalam浴室.</p>
  <p><strong>Pilihan 3 salah.</strong> Masalahnya bukan perjalanan sampai kamar mandi, tetapi pergerakan di dalam kamar mandi.</p>
  <p><strong>Pilihan 4 salah.</strong> 足浴 bisa memberi rasa nyaman, tetapi tidak menjawab tujuan Mさん yang ingin mandi dan mengatasi ketakutan di浴室.</p>
  <p><strong>Pilihan 5 salah.</strong> Tidak ada masalah身体機能. Masalah utama adalah rasa takut setelah pengalaman terpeleset.</p>
  <p><strong>Kesimpulan:</strong> dukungan harus sesuai penyebab masalah. Pada kasus ini, dukungan diarahkan pada rasa aman saat bergerak di浴室. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-067', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menolak ikut rekreasi karena ingin pulang.</strong></p>
  <p>Soal ini menanyakan catatan yang bersifat subjektif tentang Aさん.</p>
  <p><strong>Intinya:</strong> catatan介護 harus berdasarkan fakta. Jika menulis alasan yang tidak ada dalam data, itu menjadi penilaian subjektif.</p>
  <p><strong>Pilihan 1 salah.</strong> “Didagnosis Parkinson” adalah fakta objektif.</p>
  <p><strong>Pilihan 2 benar.</strong> Dalam kasus hanya tertulis Aさん berkata tidak ingin ikut rekreasi dan tampak gelisah. “Karena ingin pulang” tidak tertulis, jadi itu tafsir subjektif.</p>
  <p><strong>Pilihan 3 salah.</strong> Ucapan “tidak ingin merepotkan keluarga” dan melakukan hal yang bisa dilakukan sendiri tertulis dalam kasus, sehingga ini fakta.</p>
  <p><strong>Pilihan 4 salah.</strong> Menggunakanデイサービス 3 kali seminggu adalah fakta.</p>
  <p><strong>Pilihan 5 salah.</strong> Laporan bahwa sering tersedak saat makan siang dan menyisakan makanan adalah informasi faktual dari stafデイサービス.</p>
  <p><strong>Kesimpulan:</strong> jangan menulis alasan yang hanya ditebak. Jadi jawaban yang menunjukkan subjektivitas adalah pilihan 2.</p>
</section>`],
  ['2021-068', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Dapat makan dengan aman.</strong></p>
  <p>Soal ini menanyakan生活課題 paling prioritas untuk Aさん saat menggunakanショートステイ.</p>
  <p><strong>Intinya:</strong> Aさん sering tersedak saat makan siang dan menyisakan makanan. Ini berhubungan langsung dengan risiko誤嚥 dan窒息, sehingga prioritasnya tinggi.</p>
  <p><strong>Pilihan 1 benar.</strong> Makan dengan aman adalah prioritas karena tersedak dapat menyebabkan誤嚥性肺炎 atau tersumbatnya jalan napas.</p>
  <p><strong>Pilihan 2 salah.</strong> Obat dikelola oleh anaknya. Penting, tetapi dalam kasus ini risiko makan lebih mendesak.</p>
  <p><strong>Pilihan 3 salah.</strong> Aさん sudah menggunakanデイサービス. Saat ini fokusnya adalah keamanan selamaショートステイ.</p>
  <p><strong>Pilihan 4 salah.</strong> Teman akrab penting untuk楽しみ, tetapi bukan prioritas keselamatan paling tinggi.</p>
  <p><strong>Pilihan 5 salah.</strong> Kegiatan地域 penting bagi riwayat hidup Aさん, tetapi kondisi Parkinson memburuk dan masalah makan lebih mendesak.</p>
  <p><strong>Kesimpulan:</strong> jika ada risiko tersedak, keselamatan makan menjadi prioritas. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-069', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 学習障害.</strong></p>
  <p>Soal ini membahas kondisi anak yang kesulitan pada pelajaran tertentu, terutama menulis, walaupun hubungan sosial dan fungsi tubuh tidak bermasalah.</p>
  <p><strong>Intinya:</strong>学習障害 adalah kesulitan khusus pada membaca, menulis, atau berhitung, sementara kecerdasan umum dan kehidupan lain bisa relatif baik.</p>
  <p><strong>Pilihan 1 salah.</strong> 自閉症スペクトラム障害 biasanya berkaitan dengan kesulitan komunikasi sosial dan pola perilaku tertentu. Aさん punya banyak teman dan perhatian pada orang lain.</p>
  <p><strong>Pilihan 2 salah.</strong> 愛着障害 sering berkaitan dengan masalah hubungan pengasuhan atau kehidupan keluarga. Pada kasus ini tidak ada masalah keluarga.</p>
  <p><strong>Pilihan 3 salah.</strong> ADHD ditandai sulit mempertahankan perhatian atau hiperaktif/impulsif. Aさん bisa tenang dan tekun pada seni dan musik.</p>
  <p><strong>Pilihan 4 benar.</strong> Huruf tidak rapi, ukuran tidak seragam, dan漢字 terbalik kiri-kanan menunjukkan kesulitan spesifik dalam menulis, sesuai学習障害.</p>
  <p><strong>Pilihan 5 salah.</strong> 知的障害 berkaitan dengan keterlambatan intelektual umum dan kesulitan adaptasi luas. Kasus tidak menunjukkan itu.</p>
  <p><strong>Kesimpulan:</strong> kesulitan spesifik pada membaca/menulis/berhitung dengan area lain relatif baik mengarah ke学習障害. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-070', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Orang berusia 75 tahun adalah peserta後期高齢者医療.</strong></p>
  <p>Soal ini menanyakan batas usia dalam hukum medis dan福祉.</p>
  <p><strong>Intinya:</strong> hafalkan angka kunci:介護保険第2号は40-64歳, 第1号は65歳以上, 前期高齢者医療は65-74歳, 後期高齢者医療は75歳以上.</p>
  <p><strong>Pilihan 1 salah.</strong> Usia 35 tahun tidak menjadi kategori umum untuk masuk老人福祉施設.</p>
  <p><strong>Pilihan 2 salah.</strong> 介護保険の第一号被保険者 adalah 65 tahun ke atas. Usia 50 tahun termasuk rentang第2号 jika ikut asuransi medis.</p>
  <p><strong>Pilihan 3 salah.</strong> 前期高齢者 dalam医療保険 adalah 65 sampai 74 tahun, bukan 60 tahun.</p>
  <p><strong>Pilihan 4 salah.</strong> 介護保険の第二号被保険者 adalah 40 sampai 64 tahun. Usia 70 tahun termasuk第1号.</p>
  <p><strong>Pilihan 5 benar.</strong> 後期高齢者医療の被保険者 pada dasarnya adalah orang berusia 75 tahun ke atas.</p>
  <p><strong>Kesimpulan:</strong> angka 75 tahun adalah kata kunci後期高齢者医療. Jadi jawaban yang tepat adalah pilihan 5.</p>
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
console.log(`Updated ${updated} explanations for 2021 batch 061-070.`);
