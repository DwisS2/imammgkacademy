import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2014-021', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 毎日の日課として必要な行為をやり遂げること</strong></p>
  <p>Dalam ICF, <strong>活動と参加</strong> berhubungan dengan tindakan dan keterlibatan seseorang dalam kehidupan. Jadi kata kuncinya adalah “melakukan sesuatu” atau “berpartisipasi”.</p>
  <p>Pilihan 1 benar karena menyelesaikan kegiatan yang diperlukan sebagai rutinitas harian adalah bentuk aktivitas nyata.</p>
  <p>Pilihan 2 salah karena “mengingat bahwa ruang makan adalah tempat makan” lebih berkaitan dengan fungsi kognitif, bukan aktivitas itu sendiri.</p>
  <p>Pilihan 3 salah karena nafsu makan muncul setelah melihat makanan di TV adalah reaksi perasaan atau fungsi mental, bukan aktivitas dan partisipasi.</p>
  <p>Pilihan 4 salah karena merasa bunga itu indah adalah persepsi atau perasaan.</p>
  <p>Pilihan 5 salah karena pengaruh sikap dan tindakan介護職 termasuk faktor lingkungan, bukan aktivitas pengguna.</p>
  <p>Jadi, yang termasuk <strong>活動と参加</strong> adalah tindakan menyelesaikan kegiatan harian.</p>
</section>`],

  ['2014-022', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 生活の視点を重視する</strong></p>
  <p>Rehabilitasi dalam praktik介護 bukan hanya latihan fisik di ruang khusus. Tujuannya adalah membantu pengguna menjalani kehidupan sehari-hari dengan lebih baik.</p>
  <p>Karena itu, sudut pandang <strong>生活</strong> sangat penting.介護職 perlu melihat bagaimana orang tersebut dulu hidup, apa yang masih ingin dilakukan, dan dukungan apa yang membuat hidupnya lebih mudah.</p>
  <p>Pilihan 1 salah karenaリハビリテーション tidak boleh hanya diserahkan pada usaha pengguna sendiri. Dukungan dari tim dan lingkungan juga diperlukan.</p>
  <p>Pilihan 3 salah karenaリハビリ tidak selalu terbatas pada waktu tertentu. Banyak latihan dan dukungan dilakukan dalam kegiatan sehari-hari.</p>
  <p>Pilihan 4 salah karena tujuan utamaリハビリ dalam介護 bukan mengobati penyakit, tetapi meningkatkan fungsi dan kualitas hidup.</p>
  <p>Pilihan 5 salah karenaリハビリ tidak hanya dilakukan secara intensif di ruangリハビリ. Aktivitas harian seperti berpakaian, makan, dan berjalan juga dapat menjadi bagian dariリハビリ.</p>
  <p>Jadi, konsep yang paling tepat adalah memperhatikan <strong>kehidupan nyata pengguna</strong>.</p>
</section>`],

  ['2014-023', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 若いころの仕事や生活のことなど，Eさん自身の話を詳しく聞く</strong></p>
  <p>Eさん biasanya tenang, tetapi menjadi gelisah saat melihat staf menyiapkan makanan. Perilaku seperti ini sering memiliki latar belakang dari kebiasaan, pengalaman, atau perasaan masa lalu.</p>
  <p>Untuk memahami alasan perilaku Eさん,介護職 perlu mendengarkan cerita tentang pekerjaan dan kehidupan Eさん dulu. Dari sana bisa diketahui apakah ada hubungan dengan makanan, cara persiapan, waktu makan, atau peran masa lalunya.</p>
  <p>Pilihan 1, membahas bahan makanan dan musim, bisa menjadi komunikasi biasa, tetapi tidak cukup untuk memahami penyebab perilaku gelisah.</p>
  <p>Pilihan 3, memakai skala evaluasi認知症, dapat membantu mengetahui tingkat認知症, tetapi tidak langsung menjelaskan mengapa Eさん gelisah saat persiapan makan.</p>
  <p>Pilihan 4, mengamati cara memakai sumpit, berhubungan dengan kemampuan makan, bukan penyebab perilaku sebelum makan.</p>
  <p>Pilihan 5, role-play untuk melihat hubungan dengan orang lain, tidak sesuai dengan situasi konkret ini.</p>
  <p>Jadi, yang paling tepat adalah mendengar cerita hidup Eさん secara mendalam untuk memahami makna perilakunya.</p>
</section>`],

  ['2014-024', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 利用者や家族を取り巻く様々なシステムとの関係</strong></p>
  <p><strong>エコ・マップ</strong> adalah peta hubungan antara pengguna, keluarga, dan berbagai sumber daya sosial di sekitarnya. Tujuannya adalah melihat siapa atau lembaga apa yang mendukung pengguna.</p>
  <p>Informasi yang paling penting dalamエコ・マップ adalah hubungan pengguna dan keluarga dengan sistem di sekitar mereka, seperti keluarga besar, tetangga, fasilitas福祉, pekerjaan, layanan kesehatan, dan lembaga地域.</p>
  <p>Pilihan 1 adalah tanda vital seperti tekanan darah dan nadi. Ini penting untuk kesehatan, tetapi bukan isi utamaエコ・マップ.</p>
  <p>Pilihan 2 adalah data dasar pribadi. Ini bisa dicatat di asesmen, tetapi bukan ciri utamaエコ・マップ.</p>
  <p>Pilihan 3 adalah hubungan keluarga beberapa generasi. Itu lebih dekat denganジェノグラム, bukanエコ・マップ.</p>
  <p>Pilihan 5 tentang要介護度 dan kebutuhan hidup juga penting, tetapiエコ・マップ lebih menekankan hubungan dengan sumber daya sekitar.</p>
  <p>Jadi,エコ・マップ terutama mencatat <strong>relasi pengguna dengan sistem pendukung di sekitarnya</strong>.</p>
</section>`],

  ['2014-025', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 地域密着型サービスの1つである</strong></p>
  <p><strong>小規模多機能型居宅介護</strong> adalah salah satu layanan地域密着型サービス. Layanan ini mendukung kehidupan di rumah dengan kombinasi通い,訪問, dan短期宿泊.</p>
  <p>Pilihan 1 salah karena layanan ini dimulai pada tahun 2006, bukan 2012.</p>
  <p>Pilihan 2 salah karena管理者 tidak harus dokter. Yang penting adalah pengalaman dalam介護, terutama介護認知症高齢者, dan menyelesaikan pelatihan yang ditentukan.</p>
  <p>Pilihan 3 salah karena tujuan layanan ini bukan宿泊 jangka panjang. Pusatnya adalah通い, sedangkan宿泊 hanya digunakan sesuai kebutuhan.</p>
  <p>Pilihan 4 salah karena小規模多機能型居宅介護 tidak bertujuan menyediakan訪問入浴介護.</p>
  <p>Keunggulan layanan ini adalah fleksibel: pengguna dapat datang ke fasilitas, menerima kunjungan di rumah, dan menginap sebentar bila diperlukan.</p>
  <p>Jadi, pernyataan yang benar adalah bahwa layanan ini termasuk <strong>地域密着型サービス</strong>.</p>
</section>`],

  ['2014-026', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 訪問看護と小規模多機能型居宅介護を組み合わせたものは複合型サービスである</strong></p>
  <p><strong>複合型サービス</strong> adalah layanan yang menggabungkan小規模多機能型居宅介護 dengan訪問看護. Sekarang layanan ini dikenal sebagai看護小規模多機能型居宅介護.</p>
  <p>Pilihan 1 salah karena通院介助 dalam訪問介護 termasuk身体介護, bukan生活援助.</p>
  <p>Pilihan 2 salah karena短期入所生活介護 tidak hanya untuk orang yang sudah mendaftar masuk介護老人福祉施設. Layanan ini dipakai saat keluarga tidak bisa merawat sementara atau perlu mengurangi beban介護.</p>
  <p>Pilihan 3 salah karena認知症対応型共同生活介護 atauグループホーム justru merupakan layanan untuk lansia dengan認知症. Penurunan ADL tidak otomatis membuat mereka tidak bisa menggunakan layanan.</p>
  <p>Pilihan 4 salah karena夜間対応型訪問介護 dilakukan oleh訪問介護員. Tidak wajib介護福祉士 selalu didampingi perawat.</p>
  <p>Jadi, kombinasi小規模多機能型居宅介護 dan訪問看護 disebut <strong>複合型サービス</strong>.</p>
</section>`],

  ['2014-027', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 高齢者にかかわるボランティアや民生委員などと連携する</strong></p>
  <p><strong>地域包括支援センター</strong> adalah pusat相談 dan dukungan untuk lansia di地域. Salah satu perannya adalah bekerja sama dengan berbagai pihak di masyarakat, termasukボランティア,民生委員, tenaga kesehatan, dan lembaga福祉.</p>
  <p>Pilihan 2 salah karena職種 yang wajib ditempatkan adalah主任ケアマネジャー,社会福祉士, dan保健師等.介護福祉士 bukan職種 wajib.</p>
  <p>Pilihan 3 salah karena地域包括支援センター tidak menyediakan semua layanan介護保険 secara langsung. Fungsinya lebih sebagai pusat konsultasi, koordinasi, dan介護予防.</p>
  <p>Pilihan 4 salah karena地域包括支援センター terutama melakukanケアマネジメント untuk要支援者. Jika seseorang menjadi要介護, biasanya akan dirujuk atau dialihkan ke居宅介護支援事業所.</p>
  <p>Pilihan 5 salah karena penempatan地域包括支援センター tidak berdasarkan setiap小学校区, tetapi biasanya berdasarkan jumlah penduduk sekitar 20.000 sampai 30.000 orang.</p>
  <p>Jadi, pernyataan yang benar adalah bahwa地域包括支援センター bekerja sama dengan pihak地域 sepertiボランティア dan民生委員.</p>
</section>`],

  ['2014-028', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 生活を制限されるストレスもけがや事故の原因になる</strong></p>
  <p>Keselamatan pengguna penting, tetapi membatasi kehidupan terlalu banyak juga dapat menimbulkan stres. Stres ini bisa membuat pengguna gelisah, bergerak tanpa aman, atau menolak介護, sehingga justru meningkatkan risiko kecelakaan.</p>
  <p>Pilihan 1 salah karenaリスクマネジメント harus dipikirkan sebelum kecelakaan terjadi. Tujuannya adalah mencegah dan mengurangi risiko.</p>
  <p>Pilihan 3 salah karena alat bantu jalan harus disesuaikan dengan pengguna, bukan berdasarkan alat yang paling familiar bagi介護職.</p>
  <p>Pilihan 4 salah karena身体拘束 hanya boleh dilakukan dalam kondisi sangat terbatas danやむを得ない. Tidak boleh meminta persetujuan secara aktif seolah-olah身体拘束 adalah tindakan biasa.</p>
  <p>Pilihan 5 salah karena事故報告書 perlu digunakan untuk pembelajaran dan pencegahan ulang. Jika ada permintaan yang sesuai, informasi juga perlu dibuka menurut aturan.</p>
  <p>Jadi, keselamatan tidak boleh dicapai hanya dengan membatasi hidup pengguna.介護職 harus menyeimbangkan keselamatan, kebebasan, dan martabat.</p>
</section>`],

  ['2014-029', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 事故が発生した場合，速やかに家族に連絡する</strong></p>
  <p>Jika terjadi kecelakaan di施設, keluarga harus segera diberi tahu. Informasi yang disampaikan mencakup isi kejadian, kondisi pengguna, tindakan yang sudah dilakukan, dan apakah keluarga perlu datang.</p>
  <p>Pilihan 1 salah karena ganti rugi akibat kecelakaan layanan dilakukan oleh fasilitas atau penyedia layanan, bukan oleh市町村 secara otomatis.</p>
  <p>Pilihan 2 salah karena melarang semua飲酒・喫煙 demi mengurangi risiko tidak menghormati kehidupan pengguna. Risiko harus dikurangi dengan cara yang tidak langsung membatasi hak secara berlebihan.</p>
  <p>Pilihan 3 salah karenaインシデント adalahヒヤリハット, yaitu kejadian hampir celaka. Jika kecelakaan sudah terjadi, ituアクシデント dan dicatat sebagai事故報告.</p>
  <p>Pilihan 4 salah karena catatan事故 harus jelas, termasuk nama staf yang terkait. Catatan ini penting untuk fakta, perbaikan, dan tanggung jawab.</p>
  <p>Jadi, tindakan yang paling tepat saat kecelakaan terjadi adalah segera menghubungi keluarga.</p>
</section>`],

  ['2014-030', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 嘔吐物・便の処理にはマスクを着用する</strong></p>
  <p>ノロウイルス sangat mudah menyebar melalui muntahan dan feses. Saat membersihkannya, pekerja harus memakai masker, sarung tangan sekali pakai, dan apron agar virus tidak menempel pada tubuh atau pakaian.</p>
  <p>Pilihan 1 salah karenaノロウイルス lebih sering menyebar pada musim dingin daripada musim panas, meskipun tetap bisa terjadi sepanjang tahun.</p>
  <p>Pilihan 2 salah karenaノロウイルス sangat menular dan mudah menyebabkan集団感染, terutama di fasilitas介護.</p>
  <p>Pilihan 3 kurang tepat karena jalur penularanノロウイルス tidak hanya接触感染. Ada juga makanan terkontaminasi, penularan antar manusia, dan percikan dari muntahan.</p>
  <p>Pilihan 4 salah karena alkohol atauエタノール kurang efektif terhadapノロウイルス. Disinfeksi yang efektif biasanya menggunakan次亜塩素酸ナトリウム.</p>
  <p>Jadi, saat menangani muntahan atau feses, memakai masker adalah tindakan yang tepat dan wajib diperhatikan.</p>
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
console.log(`Updated ${updated} explanations for 2014 batch 021-030.`);
