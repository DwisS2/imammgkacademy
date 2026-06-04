import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = new Map([
  ['2021-071', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Pemulihan dari grief setelah ditinggal mati memerlukan penanganan psikologis terhadap kehilangan dan penataan ulang kehidupan.</strong></p>
  <p>Soal ini membahas喪失体験 dan悲嘆 pada masa lansia.</p>
  <p><strong>Intinya:</strong> kehilangan orang dekat bukan hanya masalah perasaan. Kehidupan sehari-hari juga berubah, sehingga perlu penyesuaian psikologis dan praktis.</p>
  <p><strong>Pilihan 1 salah.</strong> 喪失体験 bukan hanya penurunan fungsi tubuh karena usia. Ini berarti pengalaman kehilangan orang, benda, peran, atau hal yang penting.</p>
  <p><strong>Pilihan 2 salah.</strong> 悲嘆過程 bukan proses jiwa yang selalu patologis. Berduka adalah reaksi manusia yang normal terhadap kehilangan besar.</p>
  <p><strong>Pilihan 3 benar.</strong> Pemulihan dari kehilangan memerlukan penerimaan psikologis dan membangun ulang kehidupan, misalnya rutinitas, hubungan, dan peran sehari-hari.</p>
  <p><strong>Pilihan 4 salah.</strong> Bowlby menjelaskan proses grief melalui tahapan tertentu, jadi bukan tanpa urutan sama sekali.</p>
  <p><strong>Pilihan 5 salah.</strong> Dukungan untuk病的悲嘆 bukan sekadar mengalihkan keterikatan ke orang lain. Yang penting adalah menghadapi kehilangan dan menemukan cara hidup baru.</p>
  <p><strong>Kesimpulan:</strong> grief pada lansia perlu dukungan hati dan dukungan hidup sehari-hari. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-072', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menjadi lebih menyukai rasa yang kuat.</strong></p>
  <p>Soal ini membahas perubahan味覚 karena penuaan.</p>
  <p><strong>Intinya:</strong> pada lansia,味蕾 dan air liur dapat berkurang, sehingga rasa menjadi kurang peka. Akibatnya, rasa yang lebih kuat sering lebih disukai.</p>
  <p><strong>Pilihan 1 salah.</strong> Jumlah味蕾 dapat berkurang seiring usia, sehingga kepekaan rasa menurun.</p>
  <p><strong>Pilihan 2 salah.</strong> Obat yang diminum dapat memengaruhi味覚.</p>
  <p><strong>Pilihan 3 salah.</strong> Air liur biasanya cenderung berkurang, bukan meningkat. Kekurangan air liur dapat mengganggu rasa.</p>
  <p><strong>Pilihan 4 benar.</strong> Karena rasa menjadi kurang peka, lansia bisa lebih menyukai rasa asin/manis yang kuat.</p>
  <p><strong>Pilihan 5 salah.</strong> 口腔ケア tetap berkaitan dengan味覚. Kebersihan mulut membantu menjaga rasa dan nafsu makan.</p>
  <p><strong>Kesimpulan:</strong> penurunan味覚 dapat membuat lansia memilih rasa lebih kuat. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-073', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Motivasi meningkat jika本人 tahu secara konkret apa yang harus dilakukan.</strong></p>
  <p>Soal ini membahas動機づけ pada lansia yang motivasinya menurun.</p>
  <p><strong>Intinya:</strong> motivasi lebih mudah muncul jika targetnya jelas, menarik bagi本人, kecil, realistis, dan terasa bisa dicapai.</p>
  <p><strong>Pilihan 1 salah.</strong> Target tinggi yang dibuat orang lain justru dapat membuat本人 merasa berat dan kehilangan motivasi.</p>
  <p><strong>Pilihan 2 benar.</strong> Jika本人 tahu langkah konkret yang perlu dilakukan, ia lebih mudah bergerak dan merasa mampu.</p>
  <p><strong>Pilihan 3 salah.</strong> Target yang menarik bagi本人 biasanya memperkuat motivasi, bukan melemahkannya.</p>
  <p><strong>Pilihan 4 salah.</strong> Menumpuk keberhasilan kecil justru meningkatkan rasa percaya diri dan motivasi.</p>
  <p><strong>Pilihan 5 salah.</strong> Target yang terasa “saya mungkin bisa” memperkuat motivasi.</p>
  <p><strong>Kesimpulan:</strong> motivasi lansia dibantu dengan target konkret, kecil, dan bermakna bagi本人. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-074', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Kanker kolon dapat menjadi penyebab konstipasi organik.</strong></p>
  <p>Soal ini membahas便秘 pada lansia.</p>
  <p><strong>Intinya:</strong>便秘 memiliki beberapa jenis.器質性便秘 terjadi karena ada kelainan fisik/organik seperti tumor atau penyempitan.</p>
  <p><strong>Pilihan 1 benar.</strong> 大腸がん dapat menghambat jalan feses dan menjadi penyebab器質性便秘.</p>
  <p><strong>Pilihan 2 salah.</strong> 弛緩性便秘 justru sering terjadi pada lansia karena gerakan usus melemah.</p>
  <p><strong>Pilihan 3 salah.</strong> けいれん性便秘 biasanya menghasilkan feses keras kecil-kecil seperti kotoran kambing, bukan besar dan lembut.</p>
  <p><strong>Pilihan 4 salah.</strong> 直腸性便秘 terjadi ketika feses sudah sampai rektum tetapi rasa ingin BAB lemah atau tidak muncul.</p>
  <p><strong>Pilihan 5 salah.</strong> Obat dapat sering menyebabkan便秘, misalnya obat tertentu untuk nyeri, psikiatri, atau lainnya.</p>
  <p><strong>Kesimpulan:</strong> jika ada penyebab fisik seperti大腸がん, itu termasuk器質性便秘. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-075', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Obat yang diminum berhubungan dengan risiko jatuh.</strong></p>
  <p>Soal ini membahas転倒 pada lansia.</p>
  <p><strong>Intinya:</strong> jatuh pada lansia dipengaruhi banyak faktor, termasuk obat yang menyebabkan kantuk, pusing, lemas, atau tekanan darah turun.</p>
  <p><strong>Pilihan 1 salah.</strong> Penyebab terbanyak kebutuhan介護 bukan patah tulang karena jatuh. 認知症 dan penyakit serebrovaskular sering lebih tinggi dalam data.</p>
  <p><strong>Pilihan 2 benar.</strong> Beberapa薬剤 dapat menyebabkanふらつき,眠気,脱力, sehingga meningkatkan risiko転倒.</p>
  <p><strong>Pilihan 3 salah.</strong> Pada lansia, lokasi patah tulang yang sering menjadi masalah besar adalah大腿骨頸部, bukan pergelangan kaki.</p>
  <p><strong>Pilihan 4 salah.</strong> Di dalam rumah, jatuh sering terjadi di ruang seperti居間 atauリビング, bukan selalu paling banyak di kamar mandi.</p>
  <p><strong>Pilihan 5 salah.</strong> Riwayat jatuh sebelumnya justru meningkatkan risiko jatuh lagi.</p>
  <p><strong>Kesimpulan:</strong> saat menilai risiko jatuh, cek juga obat yang diminum. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-076', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Dibandingkan orang muda, gejala subjektif hipoglikemia lebih sedikit terasa.</strong></p>
  <p>Soal ini membahas糖尿病 pada lansia.</p>
  <p><strong>Intinya:</strong> lansia lebih sulit menyadari gejala低血糖. Karena itu pengelolaan gula darah tidak boleh terlalu ketat tanpa pertimbangan.</p>
  <p><strong>Pilihan 1 salah.</strong> Diabetes berkaitan dengan kerjaインスリン, bukanアミラーゼ.</p>
  <p><strong>Pilihan 2 salah.</strong> Target HbA1c pada lansia tidak selalu dibuat lebih rendah. Untuk mencegah低血糖, target bisa sama atau lebih longgar dibanding orang muda.</p>
  <p><strong>Pilihan 3 salah.</strong> Lansia cenderung kurang merasakan口渇 meskipun gula darah tinggi.</p>
  <p><strong>Pilihan 4 salah.</strong> 運動療法 pada umumnya dianjurkan sesuai kondisi, bukan dihindari total.</p>
  <p><strong>Pilihan 5 benar.</strong> Lansia sering kurang menyadari gejala低血糖, sehingga perlu pengamatan dan pengelolaan yang hati-hati.</p>
  <p><strong>Kesimpulan:</strong> pada糖尿病 lansia, waspadai低血糖 yang tidak terasa jelas. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-077', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Sering terlihat gangguan penilaian.</strong></p>
  <p>Soal ini membandingkan認知症 dengan仮性認知症 akibatうつ病.</p>
  <p><strong>Intinya:</strong>認知症 lebih khas dengan penurunan fungsi kognitif seperti memori, orientasi, dan判断障害. Pada depresi, keluhan sering lebih menonjol secara emosional.</p>
  <p><strong>Pilihan 1 benar.</strong> 判断障害 sering terlihat pada認知症 karena fungsi kognitif menurun.</p>
  <p><strong>Pilihan 2 salah.</strong> 不眠 lebih sering dikeluhkan padaうつ病 juga, sehingga bukan ciri pembeda utama認知症.</p>
  <p><strong>Pilihan 3 salah.</strong> Keluhan yang dilebih-lebihkan lebih cocok pada kondisi depresi daripada認知症.</p>
  <p><strong>Pilihan 4 salah.</strong> 希死念慮 lebih khas berkaitan denganうつ病.</p>
  <p><strong>Pilihan 5 salah.</strong> Antidepresan efektif lebih menunjuk keうつ病, bukan認知症.</p>
  <p><strong>Kesimpulan:</strong> pembeda認知症 adalah gangguan kognitif nyata seperti判断障害. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-078', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 血管性認知症.</strong></p>
  <p>Soal ini menanyakan penyebab認知症 yang paling banyak setelahアルツハイマー型認知症 di Jepang.</p>
  <p><strong>Intinya:</strong> urutan umum yang sering dipakai dalam ujian adalahアルツハイマー型が最多, kemudian血管性認知症.</p>
  <p><strong>Pilihan 1 benar.</strong> 血管性認知症 adalah penyebab yang banyak setelahアルツハイマー型認知症.</p>
  <p><strong>Pilihan 2 salah.</strong> 前頭側頭型認知症 ada, tetapi bukan urutan kedua terbanyak.</p>
  <p><strong>Pilihan 3 salah.</strong> 混合型認知症 bukan jawaban yang diminta sebagai penyakit berikutnya yang paling banyak.</p>
  <p><strong>Pilihan 4 salah.</strong> レビー小体型認知症 juga sering muncul, tetapi dalam urutan dasar soal ini bukan nomor dua.</p>
  <p><strong>Pilihan 5 salah.</strong> アルコール性認知症 bukan penyebab kedua terbanyak.</p>
  <p><strong>Kesimpulan:</strong> hafalan kunci: Alzheimer paling banyak, vascular dementia berikutnya. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-079', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Prevalensiアルツハイマー型認知症 lebih tinggi pada perempuan daripada laki-laki.</strong></p>
  <p>Soal ini membahas認知症 di Jepang.</p>
  <p><strong>Intinya:</strong> risiko認知症 meningkat seiring usia.アルツハイマー型 lebih banyak pada perempuan, dan gaya hidup/penyakit生活習慣 juga berkaitan.</p>
  <p><strong>Pilihan 1 salah.</strong> Di Jepang, banyak kasus認知症 adalahアルツハイマー型. Tidak tepat mengatakan hanya selain Alzheimer yang meningkat.</p>
  <p><strong>Pilihan 2 benar.</strong> 有病率アルツハイマー型認知症 lebih tinggi pada perempuan dibanding laki-laki.</p>
  <p><strong>Pilihan 3 salah.</strong> Semakin tua usia, semakin tinggi risiko認知症. Bukan semakin muda.</p>
  <p><strong>Pilihan 4 salah.</strong> 生活習慣病 seperti diabetes, hipertensi, dislipidemia, dan obesitas berkaitan dengan risiko認知症.</p>
  <p><strong>Pilihan 5 salah.</strong> Olahraga ringan dan kebiasaan aktif dapat membantu pencegahan認知症.</p>
  <p><strong>Kesimpulan:</strong> Alzheimer lebih tinggi pada perempuan dan risiko meningkat dengan usia. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-080', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mengadakan rapat anggota tim dan menentukan arah care.</strong></p>
  <p>Soal ini membahas認知症初期集中支援チーム.</p>
  <p><strong>Intinya:</strong> tim ini mendukung orang dengan認知症 dan keluarganya agar bisa hidup di地域 yang familiar, dengan dukungan intensif dalam waktu terbatas.</p>
  <p><strong>Pilihan 1 salah.</strong> Dasarnya bukan “orang demensia harus masuk rumah sakit atau fasilitas”. Tujuannya justru mendukung kehidupan di地域 selama memungkinkan.</p>
  <p><strong>Pilihan 2 salah.</strong> Orang yang sudah didiagnosis認知症 juga dapat menjadi対象 dukungan.</p>
  <p><strong>Pilihan 3 salah.</strong> Dukungan untuk keluarga juga termasuk bagian penting.</p>
  <p><strong>Pilihan 4 salah.</strong> Dukungan intensif biasanya sekitar 6 bulan, bukan 2-3 tahun.</p>
  <p><strong>Pilihan 5 benar.</strong> Tim dari berbagai専門職 mengadakanチーム員会議 untuk membahas kondisi dan menentukan方針 care.</p>
  <p><strong>Kesimpulan:</strong>認知症初期集中支援チーム bekerja sebagai tim multidisiplin, dengan rapat tim untuk menentukan arah支援. Jadi jawaban yang tepat adalah pilihan 5.</p>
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
console.log(`Updated ${updated} explanations for 2021 batch 071-080.`);
