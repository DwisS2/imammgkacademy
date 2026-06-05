import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2011-041', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. エピソード記憶 adalah ingatan tentang kejadian dan pengalaman diri sendiri.</strong></p>
  <p>記憶 memiliki beberapa jenis. Soal ini menanyakan definisi yang tepat.</p>
  <p>Pilihan 1 benar karenaエピソード記憶 adalah ingatan “kapan, di mana, saya mengalami apa”, misalnya kenangan liburan atau kejadian keluarga.</p>
  <p>Pilihan 2 salah karena短期記憶 adalah menyimpan informasi sebentar, bukan mengingat setelah waktu lama.</p>
  <p>Pilihan 3 salah karena意味記憶 adalah ingatan tentang pengetahuan umum dan makna kata, bukan penyimpanan sementara kecil.</p>
  <p>Pilihan 4 salah karena手続き記憶 adalah ingatan cara melakukan sesuatu, seperti naik sepeda atau menulis, bukan kata dan konsep umum.</p>
  <p>Pilihan 5 salah karena非陳述記憶 adalah memori yang sulit dijelaskan dengan kata, seperti kebiasaan dan keterampilan, bukan sekadar memori dari pancaindra.</p>
  <p>Tips: エピソード = pengalaman pribadi. 意味 = pengetahuan. 手続き = cara melakukan.</p>
</section>`],
  ['2011-042', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Ingatan terhadap seluruh kejadian mudah menurun.</strong></p>
  <p>Pada認知症, terutamaアルツハイマー型,記憶力 menurun dan memengaruhi perilaku serta psikologis. Orang bisa cemas karena tidak memahami situasi.</p>
  <p>Pilihan 4 benar karena認知症高齢者 mudah kehilangan記憶 tentang keseluruhan peristiwa, bukan hanya detail kecil.</p>
  <p>Pilihan 1 salah karena penurunan memori sangat memengaruhi行動 dan心理.</p>
  <p>Pilihan 2 salah karena peran sosial tidak perlu dihindari. Justru peran yang sesuai dapat menjaga martabat dan rasa berguna.</p>
  <p>Pilihan 3 salah karena cara hidup sebelumnya dan生活歴 sangat memengaruhi psikologi.</p>
  <p>Pilihan 5 salah karena saat masuk施設, barang yang biasa dipakai dapat membantu安心感 dan orientasi.</p>
  <p>Intinya:認知症ケア harus menghargai生活歴, peran, dan barang yang familiar.</p>
</section>`],
  ['2011-043', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 中途失明者 dapat kehilangan kepercayaan pada残存感覚.</strong></p>
  <p>Orang yang kehilangan penglihatan di tengah hidup perlu menyesuaikan diri secara fisik dan psikologis. Rasa takut dan tidak percaya diri sangat wajar.</p>
  <p>Pilihan 1 benar karena中途失明者 sering kehilangan rasa aman dan kepercayaan pada indra yang masih tersisa, seperti pendengaran atau peraba.</p>
  <p>Pilihan 2 salah karena誘導 tidak boleh memaksa atau menarik tangan secara kuat. Beri penjelasan dan biarkan pengguna memegang lengan援助者.</p>
  <p>Pilihan 3 salah karena tidak semua orang yang kehilangan penglihatan pada usia lanjut dapat mandiri berjalan sendiri hanya dengan訓練. Ada個人差 besar.</p>
  <p>Pilihan 4 salah karena walau bisa memakai音声言語, komunikasi tetap bisa sulit karena tidak melihat ekspresi, tulisan, atau situasi sekitar.</p>
  <p>Pilihan 5 salah karena ingin録音 bisa menjadi cara memperoleh informasi, bukan tanda tidak percaya.</p>
  <p>Intinya: dukungan視覚障害 harus menghormati pilihan, menjelaskan situasi, dan tidak memaksa.</p>
</section>`],
  ['2011-044', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Dapat terjadi keterlambatan perkembangan bahasa.</strong></p>
  <p>先天性聴覚障害 memengaruhi pengalaman mendengar sejak awal kehidupan. Karena bahasa banyak dipelajari dari suara, perkembangan bahasa dapat terlambat jika dukungan tidak diberikan.</p>
  <p>Pilihan 3 benar karena言語発達に遅れ dapat terjadi.</p>
  <p>Pilihan 1 salah karena手話 bukan satu-satunya cara komunikasi. Ada口話,筆談,補聴器,人工内耳, gesture, dan kombinasi cara lain.</p>
  <p>Pilihan 2 salah karena聴能訓練 adalah latihan memanfaatkan kemampuan mendengar yang tersisa, bukan latihan読解 atau pelafalan semata.</p>
  <p>Pilihan 4 salah karena penglihatan tidak otomatis meningkat sebagai pengganti pendengaran.</p>
  <p>Pilihan 5 salah karena berbicara keras di dekat telinga tidak selalu membantu dan bisa tidak nyaman. Komunikasi harus sesuai cara yang dipakai orang tersebut.</p>
  <p>Intinya: dukungan harus dimulai dini dan memakai metode komunikasi yang sesuai dengan本人.</p>
</section>`],
  ['2011-045', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Sulit membaca, menulis, dan menghitung.</strong></p>
  <p>Soal ini meminta ciri yang <strong>tidak tepat</strong> untukアスペルガー症候群. Dalam klasifikasi lama,アスペルガー memiliki kesulitan sosial dan komunikasi, tetapi tidak ada keterlambatan kognitif umum yang jelas.</p>
  <p>Pilihan 5 tidak tepat karena kesulitan membaca, menulis, dan menghitung lebih mengarah ke学習障害, bukan ciri utamaアスペルガー症候群.</p>
  <p>Pilihan 1 tepat karena perilaku常同的・反復的 bisa terlihat.</p>
  <p>Pilihan 2 tepat karena認知発達 biasanya tidak terlambat secara umum.</p>
  <p>Pilihan 3 tepat karena lebih banyak didiagnosis pada男児.</p>
  <p>Pilihan 4 tepat karena ciri sosial dan komunikasi cenderung bertahan sampai青年期・成人期.</p>
  <p>Catatan: istilah sekarang lebih sering dibahas dalam自閉スペクトラム症, tetapi soal lama memakaiアスペルガー症候群.</p>
</section>`],
  ['2011-046', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Dalamアセスメント, sebaiknya menggabungkan beberapa検査 psikologis.</strong></p>
  <p>支援 psikologis untuk精神障害 perlu memahami orang secara menyeluruh. Satu検査 saja sering tidak cukup.</p>
  <p>Pilihan 2 benar karenaアセスメント yang baik dapat menggabungkan beberapa心理検査, wawancara, observasi, dan informasi kehidupan.</p>
  <p>Pilihan 1 salah karenaピアカウンセリング dilakukan oleh orang yang memiliki pengalaman serupa, bukan terutama psikolog profesional.</p>
  <p>Pilihan 3 salah karena転移 adalah munculnya perasaan atau pola hubungan masa lalu klien kepada援助者, bukan menutup masalah dalam hati.</p>
  <p>Pilihan 4 salah karena系統的脱感作法 menekankan relaksasi dan paparan bertahap pada hal yang ditakuti, bukan観察学習.</p>
  <p>Pilihan 5 salah karena社会生活技能訓練 adalah latihan keterampilan sosial, bukan pendidikan keluarga tentang感情表出. Itu lebih dekat ke家族心理教育.</p>
  <p>Intinya: penilaian psikologis perlu banyak sumber data dan metode yang sesuai.</p>
</section>`],
  ['2011-047', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mengurus harta lansia secara tidak adil termasuk心理的虐待.</strong></p>
  <p>Soal ini meminta pernyataan yang <strong>salah</strong>. 高齢者虐待 memiliki beberapa jenis:身体的,心理的,介護等放棄,性的, dan経済的虐待.</p>
  <p>Pilihan 2 salah karena menjual atau menggunakan財産本人 secara tidak benar termasuk経済的虐待, bukan心理的虐待.</p>
  <p>Pilihan 1 benar karena虐待 sering dilakukan oleh keluarga atau介護者 dekat.</p>
  <p>Pilihan 3 benar karena kurang memahami障害 dan心理状態 lansia dapat memicu対応 yang salah dan虐待.</p>
  <p>Pilihan 4 benar karena mengurangi beban介護者 dapat mencegah虐待.</p>
  <p>Pilihan 5 benar karena isolasi sosial meningkatkan risiko虐待. Kerja sama sekitar penting.</p>
  <p>Intinya:財産の不当処分 = 経済的虐待; kata-kata menyakiti, mengancam, mengabaikan martabat =心理的虐待.</p>
</section>`],
  ['2011-048', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengecek tanggal dan hari untuk meningkatkan見当識 waktu.</strong></p>
  <p>Soal ini meminta ciri yang <strong>salah</strong> tentang回想法. 回想法 memakai kenangan masa lalu untuk mendukung identitas, emosi, dan komunikasi.</p>
  <p>Pilihan 4 salah karena mengecek日付や曜日 untuk meningkatkan orientasi waktu lebih dekat keリアリティ・オリエンテーション, bukan回想法.</p>
  <p>Pilihan 1 benar karena回想法 bukan hanya melihat masa lalu, tetapi juga menguatkan makna hidup saat ini dan masa depan.</p>
  <p>Pilihan 2 benar karena hal yang tidak ingin dibicarakan tidak boleh dipaksa.</p>
  <p>Pilihan 3 benar karena foto, gambar, benda lama, musik, dan aroma dapat menjadi rangsangan回想.</p>
  <p>Pilihan 5 benar karena perasaan yang muncul saat mengingat節目 hidup penting untuk diperhatikan.</p>
  <p>Tips: 回想法 = kenangan dan makna hidup. RO = orientasi tanggal, tempat, waktu.</p>
</section>`],
  ['2011-049', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 国民健康保険料.</strong></p>
  <p>非消費支出 adalah pengeluaran yang tidak dipakai langsung untuk membeli barang atau jasa konsumsi, seperti pajak dan iuran sosial.</p>
  <p>Pilihan 1 benar karena国民健康保険料 termasuk社会保険料, jadi masuk非消費支出.</p>
  <p>Pilihan 2介護保険の利用者負担 adalah pembayaran layanan yang digunakan, sehingga masuk konsumsi terkait layanan.</p>
  <p>Pilihan 3食料費 dan pilihan 4家賃 adalah消費支出 karena dipakai untuk kebutuhan hidup langsung.</p>
  <p>Pilihan 5借金の返済金 bukan消費支出, tetapi dalam klasifikasi家計, ini bukan contoh utama非消費支出 seperti pajak atau社会保険料.</p>
  <p>Intinya: 非消費支出 yang paling mudah diingat adalah税金 dan社会保険料.</p>
</section>`],
  ['2011-050', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Kekurangan protein membuat免疫力 menurun.</strong></p>
  <p>たんぱく質 adalah zat gizi penting untuk otot, kulit, darah, enzim, hormon, antibodi, dan perbaikan jaringan.</p>
  <p>Pilihan 3 benar karena bilaたんぱく質 kurang, pembentukan antibodi dan perbaikan tubuh terganggu, sehingga免疫力 menurun.</p>
  <p>Pilihan 1 salah karena sekitar60% tubuh adalah air, bukan protein.</p>
  <p>Pilihan 2 salah karena protein menghasilkan sekitar4 kcal per gram. 9 kcal per gram adalah lemak.</p>
  <p>Pilihan 4 salah karena血中アルブミン rendah menunjukkan risiko低栄養 atau masalah kesehatan, bukan gizi baik.</p>
  <p>Pilihan 5 salah karena動物性たんぱく質 umumnya memilikiアミノ酸価 lebih tinggi daripada banyak植物性たんぱく質.</p>
  <p>Intinya: protein kurang = otot turun, luka sulit sembuh, daya tahan tubuh melemah.</p>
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
console.log(`Updated ${updated} explanations for 2011 batch 041-050.`);
