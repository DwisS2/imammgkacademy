import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = new Map([
  ['2021-021', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Latihan fungsi dilakukan dengan jumlah sedikit per satu kali, lalu dibagi menjadi beberapa kali.</strong></p>
  <p>Soal ini membahasリハビリテーション pada lansia.</p>
  <p><strong>Intinya:</strong> pada lansia, latihan tidak boleh terlalu berat dalam satu waktu. Lebih aman jika beban latihan dibuat kecil dan dilakukan beberapa kali.</p>
  <p><strong>Pilihan 1 benar.</strong> 機能訓練 sebaiknya dilakukan sedikit demi sedikit dan dibagi menjadi beberapa sesi. Tujuannya agar tubuh lansia tidak terlalu terbebani.</p>
  <p><strong>Pilihan 2 salah.</strong> Latihan gerakan dasar termasuk理学療法, bukan物理療法. 物理療法 lebih mengarah ke penggunaan panas, listrik, air, dan metode fisik lainnya.</p>
  <p><strong>Pilihan 3 salah.</strong> Pada orang dengan gangguan sendi, menggerakkan sendi secara aktif berlebihan justru dapat memperburuk nyeri atau kerusakan.</p>
  <p><strong>Pilihan 4 salah.</strong> Padaパーキンソン病, latihan memutar badan atau体幹をひねる latihan bisa berguna untuk membantu gerakan tubuh. Tidak perlu dihindari total.</p>
  <p><strong>Pilihan 5 salah.</strong> Pada関節リウマチ, gejala sering berat pada pagi hari karenaこわばり. Latihan pagi bukan yang paling efektif.</p>
  <p><strong>Kesimpulan:</strong> rehabilitasi lansia harus aman, ringan, dan tidak memaksa. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-022', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Orang yang biasa mandi malam di rumah dibantu mandi setelah makan malam.</strong></p>
  <p>Soal ini menanyakan対応介護福祉職 yang memperhatikan keragaman生活 pengguna施設.</p>
  <p><strong>Intinya:</strong> di施設, kehidupan pengguna tidak boleh semuanya dipaksa sama. Kebiasaan hidup yang penting bagi orang tersebut perlu dihormati selama aman dan memungkinkan.</p>
  <p><strong>Pilihan 1 salah.</strong> Orang yang terbiasa hidup malam dipaksa mengikuti jam tidur fasilitas. Ini lebih mengutamakan aturan fasilitas daripada gaya hidup pengguna.</p>
  <p><strong>Pilihan 2 salah.</strong> Orang yang biasa berdandan setiap hari diminta berhenti berdandan hanya karena seprai bisa kotor. Ini tidak menghargai kebiasaan dan identitas pengguna.</p>
  <p><strong>Pilihan 3 salah.</strong> Orang yang hidup dikelilingi buku diminta membuang bukunya. Ini tidak menghormati riwayat hidup dan kesenangan pengguna.</p>
  <p><strong>Pilihan 4 salah.</strong> Orang yang biasa tidur di futon di atas tatami langsung diminta tidur di tempat tidur. Ini mengubah kebiasaan hidup tanpa alasan yang cukup.</p>
  <p><strong>Pilihan 5 benar.</strong> Orang yang biasa mandi malam tetap dibantu mandi pada waktu yang dekat dengan kebiasaannya, yaitu setelah makan malam. Ini lebih menghargai生活習慣 pengguna.</p>
  <p><strong>Kesimpulan:</strong>介護 yang baik tidak hanya aman, tetapi juga menghormati “cara hidup” pengguna. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-023', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Berusaha mengadakan kegiatan rekreasi untuk penghuni.</strong></p>
  <p>Soal ini membahas介護医療院.</p>
  <p><strong>Intinya:</strong>介護医療院 adalah fasilitas untuk orang yang membutuhkan介護 dan医療 jangka panjang. Namun kehidupan di dalamnya tetap perlu memperhatikan aktivitas dan kualitas hidup.</p>
  <p><strong>Pilihan 1 salah.</strong> Syarat masuk介護医療院 bukan hanya要介護3以上. Ketentuan要介護3以上 lebih sering dikaitkan dengan介護老人福祉施設 atau特養.</p>
  <p><strong>Pilihan 2 salah.</strong> Izin membuka介護医療院 diberikan oleh都道府県, bukan市町村.</p>
  <p><strong>Pilihan 3 benar.</strong> Fasilitas perlu berusaha mengadakanレクリエーション行事 untuk penghuni. Ini membantu menjaga kehidupan sehari-hari, kesenangan, dan aktivitas.</p>
  <p><strong>Pilihan 4 salah.</strong> Standar luas lantai per penghuni tidak sama begitu saja dengan介護老人福祉施設.</p>
  <p><strong>Pilihan 5 salah.</strong> サービス管理責任者 adalah istilah yang kuat dalam layanan障害福祉, bukan kewajiban utama dalam介護医療院.</p>
  <p><strong>Kesimpulan:</strong>介護医療院 bukan hanya tempat perawatan medis, tetapi juga tempat hidup. Karena itu rekreasi untuk penghuni tetap penting. Jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-024', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menggunakan walker roda empat dengan saran福祉用具専門相談員.</strong></p>
  <p>Soal ini menanyakan layanan yang sesuai dengan keinginan Eさん.</p>
  <p><strong>Intinya:</strong> Eさん ingin memilih bahan makanan sendiri diスーパー, membeli sendiri, lalu memasak. Jadi bantuan harus mendukung keinginannya untuk tetap melakukan aktivitas itu.</p>
  <p><strong>Pilihan 1 salah.</strong> Bantuan memasak olehホームヘルパー tidak sesuai, karena Eさん justru ingin memasak sendiri.</p>
  <p><strong>Pilihan 2 salah.</strong> 配食サービス juga tidak sesuai, karena Eさん memiliki hobi memasak dan ingin membeli bahan sendiri.</p>
  <p><strong>Pilihan 3 salah.</strong> 日常生活自立支援事業 lebih berkaitan dengan pengelolaan uang, dokumen, dan layanan福祉 bagi orang yang membutuhkan bantuan dalam keputusan sehari-hari. Kasus ini fokusnya mobilitas untuk belanja.</p>
  <p><strong>Pilihan 4 benar.</strong> Jika menggunakan四輪歩行車, Eさん mungkin dapat pergi keスーパー dengan lebih aman. Ini mendukung keinginannya untuk memilih, membeli, dan memasak sendiri.</p>
  <p><strong>Pilihan 5 salah.</strong> Eさん tidak meminta layanan mandi, dan rumahnya sudah dipasang pegangan di kamar mandi.</p>
  <p><strong>Kesimpulan:</strong> pilihan terbaik adalah yang menjaga kemandirian dan hobi Eさん. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-025', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Informasi riwayat hidup tiap pengguna dibagikan antar staf介護 sesuai aturan.</strong></p>
  <p>Soal ini membahas perlindunganプライバシー di fasilitas介護.</p>
  <p><strong>Intinya:</strong> privasi bukan berarti semua informasi disembunyikan dari semua orang. Informasi penting boleh dibagikan kepada staf terkait, tetapi harus sesuai aturan dan hanya untuk支援 yang diperlukan.</p>
  <p><strong>Pilihan 1 salah.</strong> Makan di kamar masing-masing tidak otomatis berarti melindungi privasi. Pengguna juga membutuhkan kesempatan berinteraksi di ruang bersama.</p>
  <p><strong>Pilihan 2 benar.</strong> Riwayat hidup pengguna adalah informasi pribadi, tetapi bisa dibagikan antar介護職員 sesuai aturan agar bantuan yang diberikan tepat.</p>
  <p><strong>Pilihan 3 salah.</strong> File catatan pribadi tidak boleh dibiarkan di atas meja. Itu bisa dilihat orang yang tidak berhak.</p>
  <p><strong>Pilihan 4 salah.</strong> Walaupun ada着衣失行, pintu toilet tetap harus ditutup atau privasi dijaga sebisa mungkin saat介助排泄.</p>
  <p><strong>Pilihan 5 salah.</strong> Peristiwa dan percakapan keluarga juga bisa menjadi informasi penting untuk介護. Informasi itu perlu dicatat dengan tetap menjaga privasi.</p>
  <p><strong>Kesimpulan:</strong> perlindungan privasi berarti mengelola informasi dengan benar, bukan menyembunyikan semua informasi. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-026', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Di balik satu kecelakaan besar, ada banyak kecelakaan kecil danヒヤリハット.</strong></p>
  <p>Soal ini menanyakanハインリッヒの法則.</p>
  <p><strong>Intinya:</strong> Heinrich selalu dikaitkan dengan事故 danヒヤリハット. Kecelakaan besar biasanya tidak muncul tiba-tiba, tetapi didahului banyak tanda bahaya kecil.</p>
  <p><strong>Pilihan 1 salah.</strong> Klasifikasi機能障害,能力障害,社会的不利 adalahICIDH, bukan Heinrich.</p>
  <p><strong>Pilihan 2 salah.</strong> Lima tingkat kebutuhan menuju自己実現 adalah teoriマズロー.</p>
  <p><strong>Pilihan 3 benar.</strong> Hukum Heinrich menjelaskan bahwa di belakang satu重大事故 terdapat banyak軽微な事故 danヒヤリハット. Karena itu laporan kejadian kecil penting untuk pencegahan.</p>
  <p><strong>Pilihan 4 salah.</strong> Proses psikologis dari diberi tahu prognosis sampai menerima kematian adalah teoriキューブラー・ロス.</p>
  <p><strong>Pilihan 5 salah.</strong> Tujuh prinsip dalam membantu orang dengan masalah kehidupan adalahバイスティックの7原則.</p>
  <p><strong>Kesimpulan:</strong> Heinrich = kecelakaan besar, kecelakaan kecil, danヒヤリハット. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-027', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Terlibat sambil menyadari gerakan emosi diri介護福祉職 sendiri.</strong></p>
  <p>Soal ini menanyakan teknik komunikasi untuk membentuk信頼関係 dengan pengguna.</p>
  <p><strong>Intinya:</strong> hubungan percaya tidak hanya dibangun dengan mendengar pengguna, tetapi juga dengan menyadari perasaan dan reaksi diri sendiri agar tidak memaksakan nilai pribadi.</p>
  <p><strong>Pilihan 1 salah.</strong> Menyetujui semua pendapat walaupun sebenarnya tidak setuju bukan komunikasi yang jujur. Mendengar dan menghargai berbeda dengan selalu setuju.</p>
  <p><strong>Pilihan 2 salah.</strong> Memanggil pengguna dengan “ちゃん” bisa terasa merendahkan atau tidak sopan, tergantung orangnya.</p>
  <p><strong>Pilihan 3 salah.</strong> Sikap pasif tanpa bertanya tidak cukup. Pertanyaan yang tepat dapat membantu memahami pengguna lebih baik.</p>
  <p><strong>Pilihan 4 salah.</strong> Meminta pengguna mengikuti penilaian nilai介護福祉職 adalah pemaksaan, bukan komunikasi yang membangun kepercayaan.</p>
  <p><strong>Pilihan 5 benar.</strong> Menyadari emosi diri sendiri membantu介護福祉職 tetap tenang, objektif, dan menghormati pengguna. Ini penting untuk信頼関係.</p>
  <p><strong>Kesimpulan:</strong> komunikasi profesional membutuhkan傾聴 kepada pengguna dan自己覚知 terhadap diri sendiri. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-028', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menyesuaikan dengan tempo lawan bicara sambil memastikan ekspresinya.</strong></p>
  <p>Soal ini membahas cara membangun hubungan dengan anak Fさん yang baru pertama kali bertemu介護福祉職.</p>
  <p><strong>Intinya:</strong> anak Fさん terlihat tegang, menjawab lambat, dan tidak banyak bicara. Dalam kondisi seperti ini,介護福祉職 perlu mengikuti tempo lawan bicara, bukan memaksa percakapan.</p>
  <p><strong>Pilihan 1 salah.</strong> Nada seperti teman tidak tepat untuk pertemuan pertama. Lebih aman memakai bahasa sopan dan sikap profesional.</p>
  <p><strong>Pilihan 2 benar.</strong> Mengikuti tempo anak Fさん dan memperhatikan ekspresi wajahnya membantu介護福祉職 memahami perasaan lawan bicara dan memberi rasa aman.</p>
  <p><strong>Pilihan 3 salah.</strong> Terlalu aktif berbicara agar percakapan tidak terputus bisa membuat lawan bicara makin tertekan.</p>
  <p><strong>Pilihan 4 salah.</strong> 密接距離 berarti jarak sangat dekat. Untuk orang yang baru pertama kali bertemu, jarak terlalu dekat bisa membuat tidak nyaman.</p>
  <p><strong>Pilihan 5 salah.</strong> スキンシップ pada pertemuan pertama bisa terasa tiba-tiba dan tidak nyaman.</p>
  <p><strong>Kesimpulan:</strong> saat lawan bicara tegang dan pendiam, yang penting adalah tempo, jarak, ekspresi, dan rasa aman. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-029', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. “Kalau tinggal terpisah dari ibu, pasti terasa sepi ya.”</strong></p>
  <p>Soal ini menanyakan kata-kata empatik untuk anak Fさん yang berkata dengan sedih, “Mulai sekarang kami hidup terpisah ya.”</p>
  <p><strong>Intinya:</strong>共感 berarti menangkap dan memantulkan perasaan lawan bicara. Jangan buru-buru menenangkan, menasihati, atau memberi perintah.</p>
  <p><strong>Pilihan 1 salah.</strong> “Tidak perlu khawatir” bertujuan menenangkan, tetapi belum menerima rasa sedih anak Fさん.</p>
  <p><strong>Pilihan 2 salah.</strong> “Saya juga sama-sama sedih” memindahkan fokus ke perasaan介護福祉職. Padahal yang perlu difokuskan adalah perasaan anak Fさん.</p>
  <p><strong>Pilihan 3 salah.</strong> Menyuruh tetap ceria di depan ibu bukan共感. Itu bisa membuat perasaan sedihnya tidak diterima.</p>
  <p><strong>Pilihan 4 salah.</strong> Meminta datang setiap hari adalah beban dan bukan respons empatik terhadap perasaannya.</p>
  <p><strong>Pilihan 5 benar.</strong> Kalimat ini menangkap rasa sedih karena harus tinggal terpisah dari ibu. Ini adalah respons共感的 yang sesuai.</p>
  <p><strong>Kesimpulan:</strong> dalam共感, ulangi inti perasaan lawan bicara dengan bahasa yang lembut. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-030', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mengajukan pertanyaan terbuka.</strong></p>
  <p>Soal ini menanyakan cara komunikasi untuk mengetahui alasan di balik ucapan Gさん yang ingin berhenti menggunakanデイサービス.</p>
  <p><strong>Intinya:</strong> jika ingin mengetahui latar belakang dan perasaan seseorang, gunakan開かれた質問, yaitu pertanyaan yang membuat orang bisa menjawab bebas.</p>
  <p><strong>Pilihan 1 benar.</strong> Pertanyaan seperti “Apa yang membuat Anda berpikir begitu?” atau “Boleh ceritakan lebih lanjut?” memberi kesempatan Gさん menjelaskan situasi dan perasaannya.</p>
  <p><strong>Pilihan 2 salah.</strong> Pertanyaan yang hanya dijawab “ya” atau “tidak” membatasi informasi. Ini disebut閉じられた質問.</p>
  <p><strong>Pilihan 3 salah.</strong> Percakapan harus mengikuti tempo Gさん, bukan tempo介護福祉職.</p>
  <p><strong>Pilihan 4 salah.</strong> Jika terus membetulkan hal yang berbeda dari fakta, Gさん bisa kehilangan keinginan untuk berbicara.</p>
  <p><strong>Pilihan 5 salah.</strong> Menebak hal yang tidak ingin dibicarakan berisiko salah memahami. Lebih baik bertanya dengan hati-hati dan menghormati perasaannya.</p>
  <p><strong>Kesimpulan:</strong> untuk menggali alasan dan latar belakang, gunakan pertanyaan terbuka. Jadi jawaban yang tepat adalah pilihan 1.</p>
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
console.log(`Updated ${updated} explanations for 2021 batch 021-030.`);
