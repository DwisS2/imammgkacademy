import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2010-091': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 個人情報のデータベース管理には、パスワードを使う。</strong></p>
  <p>Soal ini membahas pengelolaan catatan介護 dan informasi pribadi.</p>
  <p><strong>Pilihan 2 benar</strong> karena data pribadi yang disimpan dalam database harus dilindungi dengan password dan pengaturan akses. Ini penting untuk menjaga kerahasiaan pengguna.</p>
  <p>Pilihan 1 salah karena catatan介護 perlu dibagikan kepada profesi terkait sesuai kebutuhan, bukan hanya di antara介護職員.</p>
  <p>Pilihan 3 salah karena jika keluarga meminta pembukaan informasi, prosedurnya harus sesuai aturan. Tidak boleh langsung mengizinkan masuk ke tempat penyimpanan dokumen.</p>
  <p>Pilihan 4 salah karena tanggung jawab penyimpanan catatan ada pada fasilitas/organisasi sesuai aturan, bukan hanya pencatat pribadi.</p>
  <p>Pilihan 5 salah karena catatan yang dipakai dalam case conference tetap menjadi dokumen organisasi, bukan dikelola pribadi.</p>
  <p>Jadi, pengelolaan database informasi pribadi harus memakai password dan kontrol akses.</p>
</section>`,

  '2010-092': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 排便後は陰部洗浄をする。</strong></p>
  <p>Eさん memiliki hemiplegia kanan setelah stroke, menggunakan kursi roda, dan belakangan kurang bersemangat, makan berkurang, menolak mandi, serta banyak tidur siang.</p>
  <p>Dalam dukungan harian, kebersihan dan kenyamanan dasar tetap harus dijaga, sambil memperhatikan kondisi mentalnya.</p>
  <p><strong>Pilihan 4 benar</strong> karena setelah BAB, pembersihan area genital/anus penting untuk mencegah iritasi kulit, infeksi, bau, dan rasa tidak nyaman.</p>
  <p>Pilihan 1 salah karena Eさん masih dapat makan sendiri dengan sendok. Mengubah menjadi total assistance akan menurunkan kemandiriannya.</p>
  <p>Pilihan 2 salah karena membiarkan tidur siang terus-menerus dapat memperburuk ritme hidup dan penurunan aktivitas.</p>
  <p>Pilihan 3 salah karena Eさん dulu suka mandi. Menolak mandi perlu dicari penyebabnya dan dibantu secara bertahap, bukan langsung tidak dianjurkan.</p>
  <p>Pilihan 5 salah karena Eさん tampak kehilangan semangat setelah anaknya tidak datang. Membuatnya sendirian justru bisa memperdalam isolasi.</p>
  <p>Jadi, dukungan tepat tetap menjaga kebersihan dasar sambil mempertahankan kemandirian.</p>
</section>`,

  '2010-093': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 排泄の間隔を観察する。</strong></p>
  <p>Eさん sebelumnya tidak mengalami inkontinensia dan bisa BAB/BAK dengan bantuan ke toilet atau portable toilet. Belakangan ia ingin memakai popok siang dan malam.</p>
  <p>Sebelum langsung menerima penggunaan popok,介護職 perlu mengamati pola eliminasi dan mencari alasan keinginan tersebut, seperti takut merepotkan, kurang semangat, atau sulit bergerak.</p>
  <p><strong>Pilihan 5 benar</strong> karena mengamati interval eliminasi membantu membuat dukungan toilet yang sesuai dan menjaga kemandirian.</p>
  <p>Pilihan 1 kurang tepat karena langsung memakai popok dapat menurunkan kemampuan eliminasi yang masih ada.</p>
  <p>Pilihan 2 salah karena tidak mengantar ke toilet dengan sengaja akan mempercepat penurunan fungsi dan bisa melukai harga diri.</p>
  <p>Pilihan 3 salah karena membatasi cairan sebelum tidur sembarangan dapat menyebabkan dehidrasi.</p>
  <p>Pilihan 4 salah karena kateter menetap bukan solusi untuk permintaan popok dan memiliki risiko infeksi. Penggunaannya harus indikasi medis jelas.</p>
  <p>Jadi, langkah awal adalah mengamati pola排泄 dan menyesuaikan bantuan.</p>
</section>`,

  '2010-094': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 「娘さんの病気が心配ですね」</strong></p>
  <p>Eさん menjadi tidak bersemangat setelah anak perempuannya tidak bisa datang karena pengobatan kanker. Ia sering berkata “hidup pun rasanya tidak ada gunanya.”</p>
  <p>Respons yang tepat adalah menerima dan mencerminkan perasaan yang mungkin menjadi sumber kesedihan.</p>
  <p><strong>Pilihan 2 benar</strong> karena kalimat ini memahami bahwa Eさん mungkin sangat khawatir terhadap penyakit anaknya. Ini membuka ruang untuk bercerita.</p>
  <p>Pilihan 1 salah karena “ayo semangat” dapat terasa menekan dan tidak menyentuh kesedihan utama.</p>
  <p>Pilihan 3 kurang tepat karena langsung mengajak mandi sebagai pengalihan tidak menerima perasaan Eさん.</p>
  <p>Pilihan 4 kurang tepat karena hanya fokus pada kondisi fisik, padahal masalah utamanya tampak emosional.</p>
  <p>Pilihan 5 salah karena melarang berkata begitu dapat membuat Eさん menutup perasaan.</p>
  <p>Jadi, respons terbaik adalah menerima kekhawatiran terhadap anaknya.</p>
</section>`,

  '2010-095': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 立ち上がるときは、右上肢を介助者の肩に乗せる。</strong></p>
  <p>Soal ini menanyakan tindakan yang <strong>tidak tepat</strong> dalam bantuan bangun dan berjalan untuk Fさん dengan hemiplegia kanan.</p>
  <p><strong>Pilihan 1 tidak tepat</strong> karena sisi kanan adalah sisi lumpuh. Meletakkan lengan kanan pada bahu介助者 dapat menarik bahu yang lumpuh dan menyebabkan nyeri atau cedera.</p>
  <p>Pilihan 2 tepat karena補装具 harus dipakai saat berdiri/berjalan jika itu bagian dari dukungan stabilitas Fさん.</p>
  <p>Pilihan 3 tepat karena saat berdiri, tubuh perlu condong ke depan agar pusat gravitasi bergerak ke atas kaki.</p>
  <p>Pilihan 4 tepat karena pada pola berjalan tiga titik dengan tongkat untuk hemiplegia kanan, urutannya tongkat, kaki kanan yang lumpuh, lalu kaki kiri yang kuat.</p>
  <p>Pilihan 5 tepat karena介助 dilakukan dari sisi kanan, yaitu sisi lumpuh, untuk menjaga keamanan.</p>
  <p>Jadi, yang tidak tepat adalah memanfaatkan lengan kanan lumpuh dengan menaruhnya di bahu介助者.</p>
</section>`,

  '2010-096': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. プリン</strong></p>
  <p>Fさん sering tersedak saat minum cairan. Jadi camilan harus mudah ditelan, lembut, tidak kering, dan tidak mudah tercecer di mulut.</p>
  <p><strong>Pilihan 4 benar</strong> karena puding lembut, menyatu, dan mudah ditelan dibanding makanan keras atau cair encer.</p>
  <p>Pilihan 1, stik wortel, keras dan perlu mengunyah kuat, sehingga tidak cocok.</p>
  <p>Pilihan 2, minuman ringan, berupa cairan encer sehingga mudah menyebabkan tersedak pada orang dengan嚥下障害.</p>
  <p>Pilihan 3, jagung, butirannya mudah tercecer di mulut dan berisiko tersedak.</p>
  <p>Pilihan 5, kacang tanah, keras, kecil, dan mudah masuk saluran napas, sehingga berbahaya.</p>
  <p>Jadi, camilan yang paling aman adalahプリン.</p>
</section>`,

  '2010-097': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 「他のサービスの利用などケアマネジャーと相談してみてはいかがですか」</strong></p>
  <p>Istri Fさん mengalami beban介護 yang berat, terutama karena sering dipanggil ke toilet pada malam hari dan nyeri pinggangnya memburuk.</p>
  <p><strong>Pilihan 5 benar</strong> karena訪問介護員 perlu mendorong konsultasi dengan care manager untuk mempertimbangkan layanan lain, penyesuaian rencana,福祉用具, atau dukungan malam.</p>
  <p>Pilihan 1 kurang tepat karena訪問介護員 tidak bisa langsung memutuskan menambah hari kunjungan. Harus melalui care manager dan rencana layanan.</p>
  <p>Pilihan 2 salah karena langsung memakai popok malam dapat mengurangi kemandirian Fさん dan belum tentu sesuai keinginannya.</p>
  <p>Pilihan 3 salah karena mengatakan tidak perlu介護 siang hari tidak menyelesaikan masalah dan bisa menelantarkan kebutuhan Fさん.</p>
  <p>Pilihan 4 salah karena menyuruh terus berusaha dapat memperburuk beban dan nyeri istri.</p>
  <p>Jadi, respons tepat adalah menghubungkan keluarga dengan care manager untuk meninjau layanan.</p>
</section>`,

  '2010-098': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Gさんと夫の表情や動作</strong></p>
  <p>Gさん baru pulang dari rumah sakit, tetapi pada kunjungan pertama ia tetap di tempat tidur memakai piyama, diberi makan oleh suami, dan ada popok kotor di samping tempat tidur. Ini menunjukkan kemungkinan bantuan di rumah tidak berjalan sesuai rencana atau suami kewalahan.</p>
  <p><strong>Pilihan 1 benar</strong> karena prioritas tinggi adalah melihat ekspresi dan gerakan Gさん serta suaminya: apakah ada kelelahan, nyeri, cemas, takut jatuh, kebingungan, atau beban介護.</p>
  <p>Pilihan 2, kondisi saat rawat inap, penting sebagai latar belakang, tetapi keadaan saat ini di rumah lebih mendesak.</p>
  <p>Pilihan 3, makanan kesukaan, bisa berguna nanti, tetapi bukan prioritas pertama dalam situasi ini.</p>
  <p>Pilihan 4, struktur rumah, penting untuk pencegahan jatuh, tetapi pada kunjungan ini tanda-tanda langsung pada pasangan lebih prioritas.</p>
  <p>Pilihan 5, anak dan cucu, juga informasi keluarga penting, tetapi tidak lebih mendesak daripada kondisi Gさん dan suaminya saat ini.</p>
  <p>Jadi, pertama-tama amati ekspresi dan gerakan keduanya untuk memahami masalah aktual.</p>
</section>`,

  '2010-099': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 電動エアマットの使用を勧める。</strong></p>
  <p>Soal ini menanyakan bantuan yang <strong>tidak tepat</strong> untuk mencegah penurunan aktivitas hidup Gさん.</p>
  <p>Gさん masih bisa menggerakkan kursi roda sendiri, berjalan sekitar 2 meter dengan berpegangan, dan melakukan beberapa ADL sambil duduk. Dukungan harus mendorong aktivitas yang masih bisa dilakukan.</p>
  <p><strong>Pilihan 3 tidak tepat</strong> karena menyarankan電動エアマット dapat memberi pesan bahwa Gさん akan terus berada di tempat tidur. Ini tidak sesuai dengan tujuan mencegah penurunan aktivitas.</p>
  <p>Pilihan 1 tepat karena latihan kekuatan tungkai bersama suami dapat membantu mempertahankan kemampuan bergerak, jika dilakukan aman.</p>
  <p>Pilihan 2 tepat karena keluar rumah dengan kursi roda saat cuaca baik dapat meningkatkan aktivitas dan suasana hati.</p>
  <p>Pilihan 4 tepat karena duduk di tepi tempat tidur dalam waktu tertentu membantu mempertahankan kemampuan duduk dan transisi.</p>
  <p>Pilihan 5 tepat karena setelah patah tulang, asupan kalsium seperti ikan kecil dapat mendukung kesehatan tulang.</p>
  <p>Jadi, yang tidak sesuai dengan pencegahan penurunan aktivitas adalah mendorong penggunaan electric air mattress.</p>
</section>`,

  '2010-100': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 車いすでの訪問介護員との調理</strong></p>
  <p>Keinginan Gさん saat pulang adalah “ingin memasak makanan untuk suami di rumah.” Bantuan harus langsung mengarah pada tujuan itu, sambil menjaga keselamatan.</p>
  <p><strong>Pilihan 3 benar</strong> karena memasak bersama訪問介護員 dari kursi roda memungkinkan Gさん melakukan aktivitas yang ia inginkan dengan dukungan aman.</p>
  <p>Pilihan 1 kurang tepat karena latihan berjalan sendiri berisiko jatuh dan tidak langsung mewujudkan tujuan memasak.</p>
  <p>Pilihan 2 kurang tepat karena menyikat gigi berdiri tidak perlu dan berisiko, padahal ia bisa melakukan perawatan diri sambil duduk.</p>
  <p>Pilihan 4, mengganti ke pakaian biasa, dapat mendukung kehidupan harian, tetapi tidak paling langsung mewujudkan keinginan memasak untuk suami.</p>
  <p>Pilihan 5, eliminasi di portable toilet, penting untuk kehidupan, tetapi bukan tujuan utama yang dinyatakan Gさん.</p>
  <p>Jadi, bantuan paling sesuai adalah mendukung Gさん memasak dari kursi roda bersama訪問介護員.</p>
</section>`
};

let updated = 0;
for (const question of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations in ${file}`);
