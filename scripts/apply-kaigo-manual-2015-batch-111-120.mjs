import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2015-111', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 短期入所療養介護</strong></p>
  <p>Masalah utama dalam soal ini adalah istri Gさん ingin meninggalkan rumah untuk sementara waktu karena ada rencana bepergian. Jadi, layanan yang dibutuhkan bukan hanya layanan siang hari, tetapi layanan yang memungkinkan Gさん tinggal sementara di fasilitas.</p>
  <p><strong>短期入所療養介護</strong> adalah layanan rawat inap jangka pendek di fasilitas yang dapat memberikan perawatan dan dukungan medis atau rehabilitasi. Layanan ini cocok ketika keluarga yang biasa merawat perlu beristirahat, bepergian, atau tidak bisa merawat untuk sementara waktu.</p>
  <p>Pilihan 2, 3, dan 4 adalah layanan yang digunakan pada siang hari. Gさん tetap harus kembali ke rumah, sehingga tidak menyelesaikan kekhawatiran istri yang ingin pergi beberapa hari.</p>
  <p>Pilihan 5, 訪問看護, adalah layanan kunjungan perawat ke rumah. Layanan ini membantu perawatan kesehatan di rumah, tetapi tidak menggantikan kebutuhan tempat tinggal sementara.</p>
  <p>Karena kebutuhan utamanya adalah tempat tinggal sementara saat keluarga tidak bisa mendampingi, jawaban yang paling tepat adalah <strong>短期入所療養介護</strong>.</p>
</section>`],

  ['2015-112', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 幻視</strong></p>
  <p>Jさん mengatakan bahwa ia melihat “guru dengan wajah menakutkan berjalan dari arah sana”, padahal sebenarnya orang itu tidak ada. Melihat sesuatu yang tidak benar-benar ada disebut <strong>幻視</strong>, yaitu halusinasi visual.</p>
  <p>Pada 認知症 with Lewy bodies atau レビー小体型認知症, gejala seperti 幻視 sering muncul. Karena itu, isi ucapan Jさん sangat sesuai dengan ciri khas penyakit ini.</p>
  <p>Pilihan 1, 感情失禁, adalah kondisi emosi mudah meledak atau tidak terkendali, misalnya tiba-tiba menangis atau tertawa. Ini bukan inti kasus.</p>
  <p>Pilihan 2, 奇異行動, berarti perilaku aneh. Walaupun Jさん keluar rumah, pertanyaan ini menanyakan gejala dari pernyataan “melihat guru”, sehingga bukan jawaban paling tepat.</p>
  <p>Pilihan 3, 無動, adalah kurangnya gerakan, dan pilihan 4, 無言, adalah tidak berbicara. Keduanya tidak sesuai dengan situasi.</p>
  <p>Karena Jさん melihat sesuatu yang tidak ada, jawaban yang tepat adalah <strong>幻視</strong>.</p>
</section>`],

  ['2015-113', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 地域ネットワークに協力を依頼する</strong></p>
  <p>Jさん tidak ada di グループホーム, GPS yang biasanya digunakan ternyata tertinggal di kamar, dan ada laporan bahwa orang mirip Jさん terlihat di dekat jembatan W. Situasi ini membutuhkan pencarian yang cepat dan luas.</p>
  <p>Dalam soal sudah dijelaskan bahwa ada jaringan kerja sama di地域, yaitu地域ネットワーク. Jika jaringan ini sudah tersedia, cara paling tepat adalah meminta bantuan mereka agar pencarian dapat dilakukan bersama-sama.</p>
  <p>Pilihan 1, menunggu di グループホーム, terlalu pasif. Jさん mungkin sedang berada di luar dan berisiko mengalami kecelakaan.</p>
  <p>Pilihan 2, memanggil semua staf yang sedang libur, tidak efisien sebagai langkah pertama. Yang dibutuhkan adalah kerja sama masyarakat sekitar yang bisa membantu mencari di area luas.</p>
  <p>Pilihan 4 dan 5 hanya berfokus pada satu tempat tertentu. Padahal posisi Jさん belum pasti, sehingga pencarian harus melibatkan jaringan yang lebih luas.</p>
  <p>Karena keselamatan Jさん harus segera dipastikan, langkah paling tepat adalah meminta kerja sama <strong>地域ネットワーク</strong>.</p>
</section>`],

  ['2015-114', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Jさんの日常生活のリズムを再確認する</strong></p>
  <p>Jさん berhasil ditemukan dengan selamat, tetapi yang penting setelah itu adalah mencari penyebab mengapa ia keluar. Dalam perawatan demensia, perilaku seperti keluar rumah sering memiliki alasan, misalnya gelisah, ingin pulang, ingin melakukan kebiasaan lama, atau ritme hidupnya terganggu.</p>
  <p>Karena itu, staf perlu meninjau kembali ritme kehidupan sehari-hari Jさん. Dari sana, staf bisa memahami pola perilakunya dan membuat dukungan yang lebih aman.</p>
  <p>Pilihan 1, mengunci Jさん di kamar, termasuk pembatasan fisik dan dapat menjadi tindakan yang melanggar hak serta martabatnya.</p>
  <p>Pilihan 2, menyuruh Jさん merenung karena membuat masalah, tidak tepat. Orang dengan demensia mungkin tidak memahami atau mengingat kejadian dengan cara yang sama.</p>
  <p>Pilihan 4, menyarankan berhenti menggunakan グループホーム, terlalu ekstrem dan tidak menyelesaikan penyebab perilaku.</p>
  <p>Pilihan 5, meminta Jさん selalu memanggil staf sebelum keluar, terdengar baik, tetapi sulit dilakukan jika kemampuan kognitifnya menurun.</p>
  <p>Jadi, tindakan yang paling tepat adalah meninjau kembali <strong>日常生活のリズム</strong> dan memperbaiki cara dukungan.</p>
</section>`],

  ['2015-115', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 施設内の視覚障害者の集いへの参加を勧める</strong></p>
  <p>Kさん kehilangan penglihatan setelah kecelakaan dan masih mengalami dampak psikologis yang besar. Ia belum aktif mengikuti latihan, sehingga dukungan pertama harus membantu rasa aman dan penerimaan diri.</p>
  <p>Mengikuti pertemuan dengan sesama penyandang tunanetra di dalam fasilitas dapat memberi Kさん kesempatan mendengar pengalaman orang lain. Ini bisa membuatnya merasa tidak sendirian dan mulai membayangkan kehidupan ke depan.</p>
  <p>Pilihan 1 tidak tepat karena membandingkan Kさん dengan orang lain dapat membuatnya merasa tertekan atau disalahkan.</p>
  <p>Pilihan 2, mendorong latihan berjalan sendiri secepatnya, terlalu memaksa. Saat kondisi mental belum siap, dorongan seperti ini bisa memperberat beban.</p>
  <p>Pilihan 4, olahraga disabilitas, mungkin baik di tahap berikutnya, tetapi belum tepat sebagai respons awal untuk seseorang yang masih menarik diri.</p>
  <p>Pilihan 5, menjelaskan制度 dan bantuan ekonomi, memang penting, tetapi kebutuhan utama saat ini adalah dukungan psikologis dan hubungan dengan orang yang mengalami hal serupa.</p>
  <p>Karena itu, pilihan terbaik adalah mengajak Kさん mengikuti <strong>集い</strong> atau pertemuan sesama penyandang tunanetra.</p>
</section>`],

  ['2015-116', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 話したり，手で触れたりする</strong></p>
  <p>Kさん adalah penyandang tunanetra total, tetapi tidak disebutkan bahwa ia memiliki gangguan pendengaran. Karena itu, komunikasi utama yang tepat adalah berbicara dengan jelas.</p>
  <p>Selain berbicara, sentuhan dengan tangan dapat membantu memberi arah atau memberi informasi posisi, tentu saja dengan izin dan cara yang sopan. Sentuhan tidak boleh dilakukan secara tiba-tiba.</p>
  <p>Pilihan 2, membaca gerak bibir, tidak mungkin dilakukan oleh orang yang tidak dapat melihat.</p>
  <p>Pilihan 3, 点字, belum tentu bisa digunakan karena dalam soal Kさん baru menjalani rehabilitasi dan tidak disebutkan sudah menguasai braille.</p>
  <p>Pilihan 4, mendengarkan sambil mengangguk, kurang tepat karena anggukan tidak dapat dilihat oleh Kさん. Jika setuju atau mendengar, harus disampaikan dengan kata-kata.</p>
  <p>Pilihan 5, menggunakan kata seperti “itu” atau “ini”, justru membingungkan bagi orang dengan gangguan penglihatan karena arah dan benda tidak jelas.</p>
  <p>Jadi, komunikasi yang paling tepat adalah <strong>berbicara dan bila perlu membantu dengan sentuhan yang aman</strong>.</p>
</section>`],

  ['2015-117', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 盲導犬がハーネスをつけているときは仕事中なので，見守る</strong></p>
  <p>盲導犬 atau anjing pemandu sedang bekerja ketika memakai ハーネス. Saat bekerja, anjing tidak boleh diganggu agar dapat fokus membantu pengguna.</p>
  <p>Sikap yang tepat dari masyarakat adalah mengawasi dengan tenang. Jika pengguna tampak membutuhkan bantuan, bicaralah kepada penggunanya, bukan kepada anjingnya.</p>
  <p>Pilihan 1 tidak tepat karena meskipun ada anjing pemandu, bukan berarti semua masalah pasti selesai. Pengguna tetap mungkin membutuhkan bantuan manusia dalam situasi tertentu.</p>
  <p>Pilihan 2, memberi semangat kepada anjing, tidak tepat karena dapat mengalihkan perhatian anjing dari tugasnya.</p>
  <p>Pilihan 3, memberi air atau makanan, juga tidak boleh dilakukan tanpa izin karena bisa mengganggu kerja dan kesehatan anjing.</p>
  <p>Pilihan 4, hanya diam melihat jika anjing menghalangi jalan, tidak cukup. Jika ada bahaya atau masalah, sebaiknya beri tahu pengguna dengan sopan.</p>
  <p>Jadi, saat 盲導犬 memakai ハーネス, ia sedang bekerja. Masyarakat sebaiknya <strong>tidak mengganggu dan memperhatikan dari sekitar</strong>.</p>
</section>`],

  ['2015-118', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 妄想</strong></p>
  <p>Lさん merasa bahwa “seseorang akan menyerang dirinya” ketika kondisi mentalnya memburuk. Keyakinan kuat yang tidak sesuai kenyataan seperti ini disebut <strong>妄想</strong>, yaitu delusi.</p>
  <p>Dalam kasus ini, tidak ada bukti bahwa seseorang benar-benar akan menyerang Lさん. Namun, Lさん meyakininya dan menjadi takut sampai tidak bisa keluar kamar.</p>
  <p>Pilihan 1, 幻覚, adalah halusinasi, yaitu melihat, mendengar, atau merasakan sesuatu yang sebenarnya tidak ada. Soal ini lebih menekankan keyakinan salah, bukan persepsi palsu.</p>
  <p>Pilihan 3, せん妄, adalah delirium, yaitu gangguan kesadaran yang biasanya muncul mendadak dan sering disertai kebingungan.</p>
  <p>Pilihan 4, 思考途絶, adalah pikiran yang tiba-tiba terputus saat berbicara atau berpikir.</p>
  <p>Pilihan 5, 感情鈍麻, berarti ekspresi emosi menjadi tumpul atau berkurang.</p>
  <p>Karena gejala utamanya adalah keyakinan bahwa akan diserang, jawaban yang tepat adalah <strong>妄想</strong>.</p>
</section>`],

  ['2015-119', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 居宅介護</strong></p>
  <p>Lさん memiliki skizofrenia dan membutuhkan見守り saat bergerak. Ia juga perlu didampingi untuk pergi ke rumah sakit secara rutin. Dalam layanan障害福祉, dukungan seperti ini termasuk dalam <strong>居宅介護</strong>.</p>
  <p>居宅介護 tidak hanya membantu pekerjaan rumah atau perawatan tubuh di rumah, tetapi juga dapat mencakup bantuan untuk pergi berobat, seperti 通院等介助.</p>
  <p>Pilihan 2, 同行援護, adalah layanan pendampingan terutama untuk orang dengan gangguan penglihatan. Lさん bukan kasus gangguan penglihatan.</p>
  <p>Pilihan 3, 生活介護, adalah layanan siang hari untuk orang yang membutuhkan介護 terus-menerus dalam aktivitas sehari-hari.</p>
  <p>Pilihan 4, 自立訓練, berfokus pada latihan untuk meningkatkan kemampuan hidup mandiri.</p>
  <p>Pilihan 5, 療養介護, adalah layanan bagi orang yang membutuhkan perawatan medis dan介護 secara terus-menerus, biasanya di fasilitas atau rumah sakit.</p>
  <p>Karena kebutuhan Lさん adalah pendampingan dalam kehidupan rumah dan pergi berobat, jawaban yang tepat adalah <strong>居宅介護</strong>.</p>
</section>`],

  ['2015-120', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 地域活動支援センターの利用</strong></p>
  <p>Lさん sudah mulai percaya kepada A介護福祉職 dan kondisi kamarnya juga membaik. Namun, ia merasa cemas tentang masa depan. Pada tahap ini, ia membutuhkan tempat di地域 untuk beraktivitas, berkonsultasi, dan memiliki hubungan sosial.</p>
  <p><strong>地域活動支援センター</strong> adalah tempat yang mendukung orang dengan障害 agar bisa beraktivitas di masyarakat. Di sana dapat dilakukan kegiatan ringan,交流,相談, dan dukungan untuk kehidupan sehari-hari.</p>
  <p>Pilihan 1 tidak tepat karena hubungan Lさん dengan orang tuanya tidak baik. Mengusulkan tinggal bersama orang tua dapat memperburuk stres.</p>
  <p>Pilihan 2, pergi ke ハローワーク untuk mencari pekerjaan, terlalu cepat. Dalam soal tidak disebutkan bahwa Lさん sudah ingin bekerja.</p>
  <p>Pilihan 4, グループホーム, mungkin menjadi pilihan di masa depan, tetapi pada situasi ini langkah yang lebih ringan dan sesuai adalah memperluas aktivitas di地域.</p>
  <p>Pilihan 5, rawat inap jangka pendek untuk manajemen obat, tidak sesuai karena Lさん sudah minum obat secara teratur dan kondisi hidupnya membaik.</p>
  <p>Karena itu, usulan yang paling sesuai untuk kecemasan masa depan Lさん adalah menggunakan <strong>地域活動支援センター</strong>.</p>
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
console.log(`Updated ${updated} explanations for 2015 batch 111-120.`);
