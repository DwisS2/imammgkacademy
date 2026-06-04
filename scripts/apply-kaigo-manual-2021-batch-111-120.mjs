import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = new Map([
  ['2021-111', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Pada吸引 bagian dalam気管カニューレ, menggunakan air bilasan steril.</strong></p>
  <p>Soal ini membahas喀痰吸引 oleh介護福祉職, khususnya口腔内 dan気管カニューレ内部.</p>
  <p><strong>Intinya:</strong>吸引 pada気管カニューレ lebih dekat ke saluran napas bawah, sehingga harus lebih ketat dalam kebersihan dan tidak boleh memberi beban berlebihan.</p>
  <p><strong>Pilihan 1 salah.</strong> Ukuran suction tube untuk気管カニューレ内部 harus cukup kecil, umumnya diameter luar tidak lebih dari setengah diameter dalamカニューレ.</p>
  <p><strong>Pilihan 2 benar.</strong> Untuk気管カニューレ内部, digunakan滅菌された洗浄水 agar risiko infeksi ditekan.</p>
  <p><strong>Pilihan 3 salah.</strong> Tidak dilakukan dengan leher ditekuk ke depan secara tetap. Posisi disesuaikan agar吸引 efektif dan aman.</p>
  <p><strong>Pilihan 4 salah.</strong> Waktu吸引気管カニューレ内部 tidak dibuat lebih lama dari口腔吸引. Harus singkat untuk mengurangi beban dan hipoksia.</p>
  <p><strong>Pilihan 5 salah.</strong> Tekanan吸引 tidak dibuat lebih tinggi hanya karena di気管カニューレ内部.</p>
  <p><strong>Kesimpulan:</strong>吸引カニューレ membutuhkan teknik steril, tube sesuai ukuran, waktu singkat, dan tekanan aman. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-112', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menganjurkan latihan berjalan saat tidak sedang経管栄養.</strong></p>
  <p>Soal ini membahas dukungan生活 sehari-hari untuk Hさん yang memakai胃ろう dan mulai mengeluh feses keras.</p>
  <p><strong>Intinya:</strong> Hさん mengalami penurunan otot tungkai dan konstipasi. Aktivitas berjalan sesuai kemampuan dapat membantu fungsi tubuh dan gerak usus.</p>
  <p><strong>Pilihan 1 salah.</strong> 胃ろう部 boleh terkena air mandi jika kondisi kulit baik. Yang penting area sekitar dibersihkan dan dikeringkan.</p>
  <p><strong>Pilihan 2 salah.</strong> Menekan area胃ろう saat排泄 dapat menimbulkan masalah kulit atau nyeri.</p>
  <p><strong>Pilihan 3 salah.</strong> Tidak perlu menganjurkan BAB di tempat tidur jika masih bisa berjalan ke toilet dengan bantuan.</p>
  <p><strong>Pilihan 4 benar.</strong> Saat tidak sedang経管栄養, latihan berjalan membantu menjaga kekuatan otot, aktivitas, dan dapat membantu konstipasi.</p>
  <p><strong>Pilihan 5 salah.</strong> Jumlah注入栄養剤 ditentukan dokter.介護福祉職 tidak boleh menyarankan menaikkan jumlah sendiri.</p>
  <p><strong>Kesimpulan:</strong> dukungan介護 adalah menjaga aktivitas aman, bukan mengubah instruksi medis. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-113', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Persiapan経管栄養 dilakukan setelah mencuci tangan teliti dengan sabun dan air mengalir.</strong></p>
  <p>Soal ini membahas pelaksanaan経管栄養.</p>
  <p><strong>Intinya:</strong>経管栄養 harus dilakukan bersih untuk mencegah infeksi dan masalah kulit/mulut.</p>
  <p><strong>Pilihan 1 benar.</strong> Sebelum persiapan, cuci tangan dengan石鹸 dan流水 secara teliti untuk menjaga kebersihan.</p>
  <p><strong>Pilihan 2 salah.</strong> Nutrisi digunakan dari yang tanggal kedaluwarsanya lebih dekat/lebih lama stoknya, bukan dari yang paling baru.</p>
  <p><strong>Pilihan 3 salah.</strong> Kulit sekitar胃ろう atau腸ろう tidak perlu disinfeksi alkohol rutin. Jika kotor, bersihkan lembut dengan kasa basah.</p>
  <p><strong>Pilihan 4 salah.</strong> カテーテルチップシリンジ tidak selalu dibuang setiap satu kali pakai; diganti sesuai aturan, misalnya periode tertentu.</p>
  <p><strong>Pilihan 5 salah.</strong> 口腔ケア tetap perlu dilakukan setiap hari, bahkan beberapa kali, karena mulut tetap kotor meski makan lewat selang.</p>
  <p><strong>Kesimpulan:</strong>経管栄養 membutuhkan cuci tangan, alat bersih, dan口腔ケア rutin. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-114', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. フレイル.</strong></p>
  <p>Soal ini membahas kondisi Jさん yang aktivitasnya menurun, makan berkurang, dan berat badan turun setelah nyeri lutut memburuk.</p>
  <p><strong>Intinya:</strong>フレイル adalah kondisi rapuh pada lansia, berada di antara sehat dan membutuhkan介護, ditandai penurunan fisik, aktivitas, gizi, dan energi.</p>
  <p><strong>Pilihan 1 benar.</strong> Tidak lagi berjalan, makan berkurang, kurus, dan duduk seharian menunjukkan risiko atau kondisiフレイル.</p>
  <p><strong>Pilihan 2 salah.</strong> 不定愁訴 adalah keluhan subjektif seperti pusing atau berdebar tanpa penyebab medis jelas. Pada Jさん ada penyebab lutut yang jelas.</p>
  <p><strong>Pilihan 3 salah.</strong> 寛解 berarti gejala penyakit sementara mereda. Kondisi lutut Jさん justru memburuk.</p>
  <p><strong>Pilihan 4 salah.</strong> 不穏 berarti gelisah/tidak tenang. Jさん lebih banyak diam dan pasif.</p>
  <p><strong>Pilihan 5 salah.</strong> せん妄 adalah gangguan kesadaran akut dengan bingung atau halusinasi. Kasus tidak menunjukkan itu.</p>
  <p><strong>Kesimpulan:</strong> penurunan aktivitas + makan + berat badan pada lansia mengarah keフレイル. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-115', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. “Karena pertama kali, pasti khawatir ya. Saya juga ada di dekat Anda, jadi mari pergi bersama.”</strong></p>
  <p>Soal ini menanyakan kata-kata介護福祉職 saat Jさん cemas pada hari pertama通所型サービス.</p>
  <p><strong>Intinya:</strong> saat pengguna takut atau ragu,介護職 perlu menerima perasaannya dan memberi rasa aman, bukan memaksa atau menyalahkan.</p>
  <p><strong>Pilihan 1 salah.</strong> Menyuruh cepat naik mobil membuat Jさん makin cemas.</p>
  <p><strong>Pilihan 2 salah.</strong> Langsung membatalkan penggunaan layanan tidak membantu Jさん mencoba aktivitas baru dengan aman.</p>
  <p><strong>Pilihan 3 salah.</strong> Jさん masih bisaつかまり歩き. Menawarkan kursi roda terlalu cepat bisa menurunkan kesempatan bergerak.</p>
  <p><strong>Pilihan 4 benar.</strong> Kalimat ini menerima rasa khawatir Jさん dan menawarkan pendampingan. Ini memberi安心感.</p>
  <p><strong>Pilihan 5 salah.</strong> Mengatakan orang lain akan kesulitan jika Jさん tidak pergi membuatnya merasa bersalah.</p>
  <p><strong>Kesimpulan:</strong> respons terbaik adalah共感 + dukungan konkret. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-116', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 回想法.</strong></p>
  <p>Soal ini membahas kegiatan yang memanfaatkan kemampuan kognitif Kさん yang masih ada.</p>
  <p><strong>Intinya:</strong> Kさん sulit membicarakan kejadian baru karena短期記憶 menurun, tetapi hidup saat menceritakan masa sekolah dan lagu masa kecil. Ini cocok untuk回想法.</p>
  <p><strong>Pilihan 1 salah.</strong> リアリティ・オリエンテーション berfokus pada orientasi waktu, tempat, dan situasi. Kasus tidak menekankan見当識障害.</p>
  <p><strong>Pilihan 2 salah.</strong> ピアカウンセリング adalah dukungan sesama orang dengan pengalaman serupa, bukan metode utama kasus ini.</p>
  <p><strong>Pilihan 3 salah.</strong> スーパービジョン adalah bimbingan profesional untuk staf, bukan aktivitas untuk Kさん.</p>
  <p><strong>Pilihan 4 benar.</strong> 回想法 menggunakan kenangan lama, foto, lagu, atau benda masa lalu untuk menstabilkan perasaan dan mengaktifkan komunikasi.</p>
  <p><strong>Pilihan 5 salah.</strong> 社会生活技能訓練 adalah latihan keterampilan sosial/kehidupan, tidak paling sesuai dengan kekuatan Kさん saat ini.</p>
  <p><strong>Kesimpulan:</strong> jika認知症 masih kuat pada kenangan lama, gunakan回想法. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-117', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Cucian setelah mandi dimasukkan ke kantong plastik saat dibawa.</strong></p>
  <p>Soal ini membahas対応 pada角化型疥癬.</p>
  <p><strong>Intinya:</strong>角化型疥癬 sangat menular karena banyak tungau pada kulit. Pencegahan penyebaran lewat kulit, pakaian, linen, dan lingkungan sangat penting.</p>
  <p><strong>Pilihan 1 benar.</strong> Cucian dimasukkan ke kantong plastik dan ditutup agar tungau tidak menyebar selama dibawa.</p>
  <p><strong>Pilihan 2 salah.</strong> Penularan角化型疥癬 terutama melalui kulit/kontak dan benda terkontaminasi, bukan droplet, sehingga masker bukan tindakan utama untuk Kさん.</p>
  <p><strong>Pilihan 3 salah.</strong> Karena infektivitas tinggi, isolasi di kamar pribadi diperlukan.</p>
  <p><strong>Pilihan 4 salah.</strong>介護 tidak dilakukan dengan tangan kosong. Gunakan sarung tangan dan perlindungan kontak.</p>
  <p><strong>Pilihan 5 salah.</strong> Mandi sebaiknya dilakukan terakhir agar risiko penularan ke pengguna lain berkurang.</p>
  <p><strong>Kesimpulan:</strong>角化型疥癬 memerlukan pencegahan kontak ketat dan pengelolaan linen. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-118', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 認知症対応型共同生活介護費.</strong></p>
  <p>Soal ini menanyakan apa yang terpengaruh jika要介護度 Kさん berubah saat menggunakanグループホーム.</p>
  <p><strong>Intinya:</strong> biaya layanan介護保険 untuk認知症対応型共同生活介護 ditentukan antara lain oleh要介護度.</p>
  <p><strong>Pilihan 1 salah.</strong> 介護保険料 ditentukan terutama berdasarkan所得 dan aturan daerah, bukan langsung oleh perubahan要介護度 pengguna ini.</p>
  <p><strong>Pilihan 2 benar.</strong> 認知症対応型共同生活介護費 berubah sesuai要介護度.</p>
  <p><strong>Pilihan 3 salah.</strong> Persentase beban pengguna 1-3割 ditentukan berdasarkan所得, bukan要介護度.</p>
  <p><strong>Pilihan 4 salah.</strong> 食費 ditetapkan olehグループホーム dan tidak langsung berubah karena要介護度.</p>
  <p><strong>Pilihan 5 salah.</strong> 居住費 juga ditetapkan oleh施設, bukan berdasarkan要介護度.</p>
  <p><strong>Kesimpulan:</strong> perubahan要介護度 memengaruhi biaya layanan介護, bukan biaya makan atau tempat tinggal. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-119', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 強度行動障害.</strong></p>
  <p>Soal ini menanyakan kondisi Aさん dengan perilaku berisiko tinggi dan sulit dikendalikan.</p>
  <p><strong>Intinya:</strong>強度行動障害 adalah kondisi ketika perilaku seperti membahayakan diri, keluar tiba-tiba, panik, atau perilaku yang mengganggu kehidupan sosial muncul kuat dan terus-menerus.</p>
  <p><strong>Pilihan 1 salah.</strong> 注意障害 adalah sulit mempertahankan perhatian. Kasus ini lebih berat karena ada perilaku membahayakan diri dan lingkungan.</p>
  <p><strong>Pilihan 2 salah.</strong> 遂行機能障害 adalah sulit merencanakan dan menjalankan tindakan bertahap.</p>
  <p><strong>Pilihan 3 benar.</strong> Berlari ke jalan, naik tempat tinggi, membenturkan kepala saat panik, dan membeli tanpa memahami uang sesuai gambaran強度行動障害.</p>
  <p><strong>Pilihan 4 salah.</strong> 記憶障害 berkaitan dengan sulit mengingat pengalaman atau informasi baru.</p>
  <p><strong>Pilihan 5 salah.</strong> 気分障害 adalah gangguan mood seperti depresi atau mania, bukan keseluruhan perilaku pada kasus ini.</p>
  <p><strong>Kesimpulan:</strong> perilaku sangat berisiko dan berat dalam kehidupan sehari-hari mengarah ke強度行動障害. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-120', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 行動援護.</strong></p>
  <p>Soal ini menanyakan layanan yang digunakan Aさん untuk belajar aturan saat keluar dan menghindari bahaya selama mobilitas.</p>
  <p><strong>Intinya:</strong>行動援護 mendukung orang dengan知的障害 atau精神障害 yang membutuhkan介護 terus-menerus karena kesulitan perilaku, termasuk pencegahan bahaya saat keluar.</p>
  <p><strong>Pilihan 1 salah.</strong> 同行援護 adalah bantuan keluar rumah untuk orang dengan視覚障害.</p>
  <p><strong>Pilihan 2 salah.</strong> 自立生活援助 adalah dukungan untuk penyandang disabilitas yang mulai hidup mandiri di rumah/komunitas.</p>
  <p><strong>Pilihan 3 salah.</strong> 自立訓練 adalah latihan dan saran agar bisa hidup mandiri di地域, tetapi kasus ini lebih spesifik pada perilaku berisiko saat bergerak.</p>
  <p><strong>Pilihan 4 salah.</strong> 生活介護 adalah layanan siang hari untuk orang yang membutuhkan介護常時, dengan bantuan makan, mandi, aktivitas, dan sebagainya.</p>
  <p><strong>Pilihan 5 benar.</strong> 行動援護 memberi bantuan untuk menghindari bahaya dan mendampingi perilaku saat keluar bagi orang dengan gangguan perilaku berat.</p>
  <p><strong>Kesimpulan:</strong> keluar rumah + risiko perilaku +知的/精神障害 = 行動援護. Jadi jawaban yang tepat adalah pilihan 5.</p>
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
console.log(`Updated ${updated} explanations for 2021 batch 111-120.`);
