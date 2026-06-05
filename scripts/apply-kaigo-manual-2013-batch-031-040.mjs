import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2013-031', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Jika melakukan身体拘束, alasan dan kondisi拘束 harus dicatat.</strong></p>
  <p>身体拘束 pada prinsipnya dilarang. Pengecualian hanya boleh dalam keadaan benar-benar darurat untuk melindungi nyawa atau tubuh利用者 atau orang lain.</p>
  <p>Pilihan 2 benar karena jika身体拘束 terpaksa dilakukan, fasilitas wajib mencatat bentuk拘束, waktu, kondisi心身利用者, dan alasan緊急やむを得ない.</p>
  <p>Pilihan 1 salah karena persetujuan keluarga saja tidak cukup untuk membenarkan身体拘束.</p>
  <p>Pilihan 3 salah karena memberi向精神薬 secara berlebihan untuk menenangkan pengguna juga termasuk tindakan pembatasan dan dapat dianggap身体拘束.</p>
  <p>Pilihan 4 salah karena syaratnya bukan dua, tetapi tiga: <strong>切迫性・非代替性・一時性</strong>.</p>
  <p>Pilihan 5 salah karena身体拘束 tidak boleh diputuskan oleh satu職員 saja. Harus dibahas oleh beberapa職員 dan dicatat secara jelas.</p>
  <p>Intinya:身体拘束 hanya boleh sebagai pilihan terakhir, sementara, tidak ada alternatif, dan wajib didokumentasikan.</p>
</section>`],
  ['2013-032', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. ノロウイルス menyebabkan gastroenteritis infeksius.</strong></p>
  <p>ノロウイルス adalah penyebab umum感染性胃腸炎. Gejalanya dapat berupa muntah, diare, dan nyeri perut, serta mudah menyebar di fasilitas.</p>
  <p>Pilihan 5 benar karenaノロウイルス memang menyebabkan感染性胃腸炎.</p>
  <p>Pilihan 1 salah karena infeksi yang muncul setelah masuk rumah sakit atau施設 disebut院内感染, bukan日和見感染. 日和見感染 terjadi saat kuman yang biasanya tidak berbahaya menjadi penyakit karena daya tahan tubuh menurun.</p>
  <p>Pilihan 2 salah karena手洗い dilakukan dengan air mengalir dan sabun, mencuci sela jari, ibu jari, kuku, dan pergelangan tangan. Disinfektan alkohol digunakan sesuai kebutuhan setelah cuci tangan.</p>
  <p>Pilihan 3 salah karena肺結核 terutama menyebar lewat udara atau飛沫核感染, bukan経皮感染.</p>
  <p>Pilihan 4 salah karena雑巾 danモップ harus dikeringkan saat tidak digunakan. Jika dibiarkan lembap, kuman mudah berkembang.</p>
  <p>Jadi, pilihan yang tepat adalah hubunganノロウイルス dengan感染性胃腸炎.</p>
</section>`],
  ['2013-033', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Jangan merasa sudah memahami keluarga hanya dari satu sisi perilaku mereka saat berhubungan dengan pengguna.</strong></p>
  <p>Hubungan keluarga bisa berubah tergantung situasi, waktu, beban介護, dan emosi. Karena itu,介護職 tidak boleh cepat menyimpulkan bahwa dirinya sudah memahami keluarga hanya dari satu adegan yang terlihat.</p>
  <p>Pilihan 5 benar karena membangun hubungan dengan keluarga membutuhkan pengamatan berkelanjutan dan pemahaman yang hati-hati.</p>
  <p>Pilihan 1 salah karena setiap keluarga memiliki nilai, gaya hidup, dan kondisi yang berbeda. Respons harus individual.</p>
  <p>Pilihan 2 salah karena hubungan antar anggota keluarga perlu dipahami. Ini penting agar komunikasi dan dukungan berjalan lancar.</p>
  <p>Pilihan 3 salah karena harapan keluarga dan harapan本人 belum tentu sama. Keduanya harus dikonfirmasi.</p>
  <p>Pilihan 4 salah karena penampilan介護職 memengaruhi kesan pertama dan rasa percaya keluarga. Kebersihan dan kerapian tetap penting.</p>
  <p>Jadi, memahami keluarga bukan sekali lihat selesai, tetapi proses yang terus diperbarui.</p>
</section>`],
  ['2013-034', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mengakui usaha suami sambil mendengarkan kondisi Gさん.</strong></p>
  <p>Gさん sebelumnya sudah mandiri ke toilet saat keluar rumah sakit, tetapi saat訪問介護員 pertama datang ia memakai popok dan berbaring di tempat tidur. Sebelum memberi saran,介護職 perlu membangun hubungan dengan suami dan memahami situasi.</p>
  <p>Pilihan 2 benar karena dimulai dari menghargai usaha suami. Setelah itu, barulah mendengar kondisi terbaru Gさん dan alasan perubahan tersebut.</p>
  <p>Pilihan 1 salah karena langsung mengajari cara mengganti popok dapat membuat suami merasa disalahkan atau ditekan.</p>
  <p>Pilihan 3 salah karena menyarankan rehabilitasi sebelum memahami kondisi Gさん belum tepat.</p>
  <p>Pilihan 4 salah karena menyuruh suami menyadari batas介護-nya terdengar menyalahkan dan belum berdasarkan asesmen.</p>
  <p>Pilihan 5 salah karena mengatakan akan寝たきり dan meminta Gさん dibangunkan tanpa mengecek kondisi bisa menimbulkan tekanan.</p>
  <p>Langkah pertama dalam hubungan dengan keluarga adalah mendengar, mengakui usaha, lalu menilai situasi bersama.</p>
</section>`],
  ['2013-035', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. “Maukah kita mendengar apa yang menarik bagi beliau dan bagaimana perasaannya?”</strong></p>
  <p>Soal ini menekankan調整 antara keinginan本人 dan keluarga. Artinya,介護職 tidak boleh langsung memihak salah satu pihak, tetapi membantu keluarga mendengar pikiran本人.</p>
  <p>Pilihan 3 benar karena mengajak keluarga memahami minat dan perasaan本人 tanpa menyalahkan keluarga. Ini membuka dialog.</p>
  <p>Pilihan 1 salah karena terdengar menuduh keluarga memakai nilai mereka sendiri.</p>
  <p>Pilihan 2 salah karena terlalu condong ke本人 dan meminta keluarga mengubah pikiran secara sepihak.</p>
  <p>Pilihan 4 salah karena menyatakan keluarga kurang memahami本人. Ini bisa dianggap kritik.</p>
  <p>Pilihan 5 salah karena mengabaikan pendapat keluarga dengan alasan hak本人. Padahal tugasnya adalah menyesuaikan kedua pihak.</p>
  <p>Jadi, bahasa yang tepat adalah bahasa yang mengajak keluarga mendengar本人, bukan menyalahkan.</p>
</section>`],
  ['2013-036', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Informasi disampaikan secara singkat dan sederhana.</strong></p>
  <p>Pada orang dengan認知症, terlalu banyak informasi sekaligus dapat membingungkan. Karena itu, komunikasi perlu singkat, jelas, dan tenang.</p>
  <p>Pilihan 1 benar karena informasi yang簡潔 lebih mudah dipahami dan mengurangi kebingungan.</p>
  <p>Pilihan 2 salah karena berbicara dari samping dapat membuat orang terkejut. Lebih baik mendekat dari depan dan memastikan kontak yang aman.</p>
  <p>Pilihan 3 salah karena menunjuk dan memaksa memperbaiki kata atau perilaku dapat membuat本人 merasa disalahkan.</p>
  <p>Pilihan 4 salah karena membujuk atau berdebat seperti説得 sering tidak efektif dan dapat membuat hubungan tidak setara.</p>
  <p>Pilihan 5 salah karena komunikasi nonverbal seperti ekspresi wajah, gerak tubuh, dan nada suara justru sangat penting untuk認知症.</p>
  <p>Kuncinya: pendek, jelas, tenang, dan gunakan juga isyarat nonverbal yang ramah.</p>
</section>`],
  ['2013-037', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. “Hari ini sedikit lebih hangat, ya.”</strong></p>
  <p>Hさん sedang dalam状態抑うつ dan介護職 baru pertama kali mencoba berhubungan. Dalam situasi seperti ini, pembuka percakapan sebaiknya ringan, netral, dan tidak menekan.</p>
  <p>Pilihan 5 benar karena membahas cuaca adalah topik aman untuk memulai hubungan tanpa memaksa Hさん bercerita.</p>
  <p>Pilihan 1 salah karena “jangan sedih” dapat menjadi tekanan bagi orang yang depresi.</p>
  <p>Pilihan 2 salah karena “mengapa diam?” terdengar menyalahkan.</p>
  <p>Pilihan 3 salah karena mengajak bertemu banyak orang bisa terasa berat bagi orang dengan抑うつ状態.</p>
  <p>Pilihan 4 salah karena “semangat,頑張って” sering menjadi tekanan dan termasuk kata yang harus dihindari pada orang depresi.</p>
  <p>Jadi, untuk awal hubungan, pilih kata ringan yang tidak menghakimi dan tidak memaksa.</p>
</section>`],
  ['2013-038', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Tidak memahami isi妄想 pun, tetap berhubungan tanpa menyangkal dan tanpa membenarkan.</strong></p>
  <p>Pada統合失調症, jika pengguna menceritakan妄想,介護職 tidak boleh membantah keras, tetapi juga tidak boleh ikut membenarkan isi妄想.</p>
  <p>Pilihan 4 benar karena sikap dasarnya adalah <strong>否定も肯定もしない</strong>. Dengarkan dengan tenang, tanggapi perasaan, dan jaga keamanan.</p>
  <p>Pilihan 1 salah karena menggali isi妄想 terlalu detail dapat memperkuat妄想 dan memperburuk kondisi.</p>
  <p>Pilihan 2 salah karena menghilangkan妄想 bukan tugas介護職, dan membahas solusi terhadap isi妄想 dapat membuatnya semakin nyata bagi本人.</p>
  <p>Pilihan 3 salah karena tidak mau mendengar dapat membuat pengguna merasa diabaikan.</p>
  <p>Pilihan 5 salah karena mengatakan “itu tidak benar” adalah penyangkalan langsung dan dapat memperburuk hubungan.</p>
  <p>Intinya: dengarkan orangnya, bukan memperdebatkan isi妄想-nya.</p>
</section>`],
  ['2013-039', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Ikutケアカンファレンス dengan memahami keahlian setiap profesi.</strong></p>
  <p>ケアカンファレンス adalah forum untuk membahas dukungan pengguna secara tim. Setiap profesi membawa sudut pandang dan keahlian masing-masing.</p>
  <p>Pilihan 5 benar karena memahami専門性 tiap職種 membantu peserta bertanya dengan tepat dan memanfaatkan kekuatan masing-masing profesi.</p>
  <p>Pilihan 1 salah karena agenda tidak cukup diketahui司会者 saja. Semua peserta perlu memahami議題.</p>
  <p>Pilihan 2 salah karena keputusan tidak otomatis mengikuti職員 paling senior. Yang penting adalah isi pendapat profesional dan kebutuhan利用者.</p>
  <p>Pilihan 3 salah karena berpegang keras pada pikiran sendiri tidak sesuai dengan kerja tim.</p>
  <p>Pilihan 4 salah karena keputusan bukan sekadar suara mayoritas. Harus berdasarkan kondisi本人, informasi, dan専門的判断.</p>
  <p>Jadi, konferensi care yang baik membutuhkan kerja sama antarprofesi, bukan dominasi satu orang.</p>
</section>`],
  ['2013-040', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Pemimpin tidak hanya memberi instruksi, tetapi juga memberi ruang keputusan sesuai pengalaman anggota.</strong></p>
  <p>Dalam kerja tim,リーダー bertugas mengarahkan, tetapi juga perlu mempercayai kemampuanメンバー. Anggota yang berpengalaman dapat diberi裁量 untuk menentukan cara kerja dalam batas tanggung jawabnya.</p>
  <p>Pilihan 1 benar karena kepemimpinan yang baik bukan hanya指示, tetapi juga pembagian peran dan kepercayaan sesuai pengalaman.</p>
  <p>Pilihan 2 salah karena tim tetap membutuhkan catatan dan kata-kata yang jelas. Tidak boleh mengandalkan “saling mengerti” tanpa komunikasi.</p>
  <p>Pilihan 3 salah karena rapat harus saling menghormati. Mengkritik orang secara menyerang bukan cara meningkatkan介護.</p>
  <p>Pilihan 4 salah karena informasi pribadi利用者 harus selalu dilindungi saat berbagi informasi dalam tim.</p>
  <p>Pilihan 5 salah karena istilah専門用語 utama harus dipahami bersama agar tidak terjadi salah paham.</p>
  <p>Kunci kerja tim: komunikasi jelas, pembagian peran, saling menghormati, dan menjaga informasi pribadi.</p>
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
console.log(`Updated ${updated} explanations for 2013 batch 031-040.`);
