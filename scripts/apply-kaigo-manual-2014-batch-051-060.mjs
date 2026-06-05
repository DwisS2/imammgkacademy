import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2014-051', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 手浴は温めて手指を動かすことで拘縮予防につながる</strong></p>
  <p>手浴 membuat tangan hangat dan mendorong gerakan jari. Ini dapat membantu melancarkan sirkulasi darah dan mencegah拘縮 atau kekakuan sendi.</p>
  <p>Pilihan 2 salah karena手浴 tidak harus selalu dilakukan dalam posisi berbaring. Jika pengguna bisa duduk, lebih baik dilakukan dalam posisi duduk yang nyaman.</p>
  <p>Pilihan 3 salah karena足浴 biasanya membuat tubuh rileks dan membantu tidur, bukan membuat terjaga.</p>
  <p>Pilihan 4 salah karena pada musim dingin足浴 justru dapat membantu menghangatkan tubuh dan memperbaiki sirkulasi.</p>
  <p>Pilihan 5 salah karena手浴・足浴 tidak semakin baik jika semakin lama. Terlalu lama dapat melelahkan pengguna atau membuat kulit bermasalah.</p>
  <p>Jadi, manfaat yang tepat dari手浴 adalah membantu mencegah拘縮 melalui pemanasan dan gerakan jari.</p>
</section>`],

  ['2014-052', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. ベッドにスイングアーム介助バーを設置する</strong></p>
  <p>Lさん memiliki右片麻痺 dan両変形性膝関節症. Ia akan menggunakanポータブルトイレ pada malam hari. Karena ia masih bisa mempertahankan posisi duduk, dukungan utama adalah membuat perpindahan dari tempat tidur ke toilet lebih aman.</p>
  <p><strong>スイングアーム介助バー</strong> dapat membantu berdiri, berpegangan, dan移乗. Alat ini cocok untuk mengurangi risiko jatuh saat berpindah.</p>
  <p>Pilihan 1 salah karenaポータブルトイレ sebaiknya diletakkan di sisi健側. Pada右片麻痺, sisi sehat adalah kiri.</p>
  <p>Pilihan 2 salah karena kursiポータブルトイレ yang lebih rendah dari tempat tidur membuat perpindahan kembali ke tempat tidur lebih sulit. Tinggi sebaiknya disesuaikan.</p>
  <p>Pilihan 4 tidak tepat karena melepas celana dan hanya memakai pakaian dalam pada malam hari dapat merendahkan martabat dan belum tentu aman.</p>
  <p>Pilihan 5 salah karena排泄物 sebaiknya dibersihkan setiap kali diperlukan, bukan dikumpulkan sampai pagi, untuk mencegah bau dan infeksi.</p>
  <p>Jadi, respons yang paling tepat adalah memasang <strong>スイングアーム介助バー</strong>.</p>
</section>`],

  ['2014-053', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 排泄物は感染源として取り扱う</strong></p>
  <p>Jika diare terus berlanjut pada lansia yang membutuhkan介護, kemungkinan infeksi harus dipikirkan. Sebelum penyebab dipastikan, feses harus diperlakukan sebagai sumber infeksi.</p>
  <p>介護職 perlu memakai sarung tangan, menjaga kebersihan tangan, membuang limbah dengan benar, dan mencegah penyebaran ke pengguna lain.</p>
  <p>Pilihan 1 salah karena diare menyebabkan kehilangan cairan. Asupan cairan justru perlu diperhatikan agar tidak dehidrasi.</p>
  <p>Pilihan 2 salah karena kulit sekitar anus menjadi sensitif saat diare. Membersihkan harus lembut, bukan digosok kuat.</p>
  <p>Pilihan 3 kurang tepat karena susu dapat memperburuk diare pada sebagian orang. Cairan yang lebih aman perlu dipilih sesuai kondisi.</p>
  <p>Pilihan 4 salah karena meskipun tidak ada keluhan lain, diare berkelanjutan pada lansia tetap perlu dipantau dan dilaporkan.</p>
  <p>Jadi,対応 yang tepat adalah memperlakukan排泄物 sebagai sumber infeksi.</p>
</section>`],

  ['2014-054', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 通信販売の場合，クーリング・オフできない</strong></p>
  <p>クーリング・オフ adalah sistem pembatalan kontrak dalam kondisi tertentu, seperti訪問販売. Namun, pada <strong>通信販売</strong>,クーリング・オフ tidak berlaku secara hukum.</p>
  <p>Untuk通信販売, pembatalan atau pengembalian barang mengikuti aturan返品 yang ditetapkan penjual, misalnya syarat dalam website atau katalog.</p>
  <p>Pilihan 1 salah karena barang yang dibeli langsung diデパート tidak otomatis bisaクーリング・オフ dalam semua keadaan.</p>
  <p>Pilihan 2 salah karena periodeクーリング・オフ untuk訪問販売 umumnya 8 hari, bukan 10 hari.</p>
  <p>Pilihan 3 salah karena訪問購入 juga memiliki periode yang bukan 5 hari.</p>
  <p>Pilihan 5 salah karenaリフォーム工事 melalui訪問販売 dapat menjadi対象クーリング・オフ dalam kondisi tertentu, meskipun pekerjaan sudah selesai.</p>
  <p>Jadi, pernyataan yang benar adalah通信販売 tidak memiliki制度クーリング・オフ.</p>
</section>`],

  ['2014-055', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 水洗いできるウール・絹には液体酸素系漂白剤を用いる</strong></p>
  <p>液体酸素系漂白剤 bersifat lebih lembut daripada塩素系漂白剤. Karena itu, untukウール dan絹 yang bisa dicuci air,液体酸素系漂白剤 dapat digunakan sesuai petunjuk label.</p>
  <p>Pilihan 1 salah karena noda protein seperti darah tidak cocok dicuci dengan suhu tinggi. Panas dapat membuat protein mengeras dan noda makin sulit hilang.</p>
  <p>Pilihan 2 salah karena蛍光増白剤 cocok untuk membuat putih tampak lebih cerah, tetapi tidak selalu cocok untuk pakaian淡色 karena bisa mengubah warna atau tampilan kain.</p>
  <p>Pilihan 3 salah karena terlalu banyak deterjen tidak membuat noda lebih hilang. Sisa deterjen justru bisa menempel pada kain dan mengiritasi kulit.</p>
  <p>Pilihan 5 salah karenaドライクリーニング lebih cocok untuk noda berminyak, bukan terutama noda larut air.</p>
  <p>Jadi, pilihan yang tepat adalah menggunakan液体酸素系漂白剤 untukウール・絹 yang memang boleh dicuci air.</p>
</section>`],

  ['2014-056', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 好きなものを尋ね，制限の範囲で好物を取り入れる提案をする</strong></p>
  <p>Mさん memiliki糖尿病性網膜症 dan diabetesnya dikontrol dengan obat serta makanan. Ia tidak puas dengan menu配食 dan tampak makan菓子パン atau和菓子 di luar rencana, serta lupa minum obat.</p>
  <p>介護職 perlu memahami rasa tidak puas Mさん, tetapi tetap menjaga食事療法. Karena itu, respons terbaik adalah menanyakan makanan yang disukai dan mengusulkan cara memasukkannya dalam batas yang aman.</p>
  <p>Pilihan 1 hanya共感. Itu tidak salah sebagai bagian awal, tetapi tidak cukup karena kondisi diabetes membutuhkan kontrol makanan.</p>
  <p>Pilihan 2 salah karena obat yang lupa diminum tidak boleh langsung diminum sekaligus tanpa arahan medis.</p>
  <p>Pilihan 3 salah karena hanya melarang dan mengurangi主食 secara sepihak tidak mendukung kemandirian serta bisa membuat Mさん makin tidak puas.</p>
  <p>Pilihan 5 terlalu cepat. Lupa obat sekali tidak langsung berarti harus keもの忘れ外来.</p>
  <p>Jadi, pendekatan yang paling tepat adalah menggabungkan <strong>keinginan makan Mさん</strong> dengan batasan medis.</p>
</section>`],

  ['2014-057', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. いったん座るように促して，話を聞く</strong></p>
  <p>Pengguna dengan penurunan fungsi kognitif berjalan di lorong tengah malam karena tidak bisa tidur. Pertama,介護職 perlu mencari alasan di balik perilaku itu.</p>
  <p>Ia mungkin bingung tempat, cemas, ingin pulang, mencari toilet, atau merasa tidak aman. Mengajaknya duduk sebentar dan mendengarkan dapat membantu menenangkan serta memahami kebutuhan sebenarnya.</p>
  <p>Pilihan 1 salah karena hanya menyuruh kembali ke kamar dan tidur tidak menyelesaikan kecemasan atau alasan perilakunya.</p>
  <p>Pilihan 3 salah karena membiarkan berjalan sendiri sampai puas berisiko jatuh atau tersesat di fasilitas.</p>
  <p>Pilihan 4 salah karena pemberian睡眠薬 bukan keputusan介護職. Obat harus berdasarkan instruksi medis.</p>
  <p>Pilihan 5 tidak tepat sebagai langkah pertama. Bertanya kepada teman sekamar bisa mengganggu orang lain dan belum tentu memberi jawaban.</p>
  <p>Jadi,対応 terbaik adalah mengajak duduk dan mendengarkan dengan tenang.</p>
</section>`],

  ['2014-058', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 確認した内容を書面にする</strong></p>
  <p>Pada終末期介護, keinginan pengguna dan keluarga harus dikonfirmasi sebelumnya. Namun, konfirmasi lisan saja tidak cukup. Isi yang dikonfirmasi perlu dibuat tertulis.</p>
  <p>Jika tertulis, semua staf dapat memahami keputusan yang sama saat situasi darurat, misalnya apakah pengguna menginginkan蘇生措置 atau tindakan medis tertentu.</p>
  <p>Pilihan 1 salah karena usia lebih dari 90 tahun bukan alasan untuk melewati確認意思. Semua orang tetap berhak menyatakan keinginannya.</p>
  <p>Pilihan 2 salah karena jika pengguna dapat menyatakan kehendak, kehendaknya utama, tetapi keluarga tetap perlu diajak memahami dan dikonfirmasi agar dukungan selaras.</p>
  <p>Pilihan 3 salah karena keinginan saat入所 bisa berubah.意思確認 perlu ditinjau ulang sesuai kondisi.</p>
  <p>Pilihan 4 salah karena説明 tentang cakupan tindakan medis adalah peran医療職, bukan介護職 secara mandiri.</p>
  <p>Jadi, hal yang tepat adalah mencatat hasil確認 secara tertulis.</p>
</section>`],

  ['2014-059', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. マッサージや好きな音楽の鑑賞は疼痛や不安の緩和に有効である</strong></p>
  <p>Dalam終末期介護, tujuan utama adalah membantu pengguna menjalani waktu terakhir dengan nyaman dan tenang. Massage lembut atau mendengarkan musik yang disukai dapat membantu mengurangi nyeri, tegang, dan kecemasan.</p>
  <p>Pilihan 2 salah karena rasa takut terhadap kematian tidak boleh disangkal.介護職 perlu mendengarkan dan menerima perasaan itu.</p>
  <p>Pilihan 3 salah karena jika keluarga ingin dan kondisi memungkinkan, keluarga dapat ikut melakukan清拭. Ini bisa menjadi waktu bermakna bersama.</p>
  <p>Pilihan 4 salah karena pada終末期, makan tidak hanya mengejar kalori. Kenyamanan, keinginan本人, dan risiko tubuh harus dipertimbangkan.</p>
  <p>Pilihan 5 salah karena介護職 perlu mengetahui gambaran umum obat yang digunakan, terutama efek yang mungkin memengaruhi kehidupan sehari-hari, sambil tetap mengikuti arahan医療職.</p>
  <p>Jadi, dukungan yang tepat adalah memakai cara yang dapat meredakan nyeri dan kecemasan, seperti massage atau musik kesukaan.</p>
</section>`],

  ['2014-060', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 介護目標を実現するための客観的で科学的な思考と実践の過程</strong></p>
  <p><strong>介護過程</strong> adalah proses berpikir dan praktik yang objektif untuk mencapai tujuan介護. Isinya bukan sekadar pengalaman pribadi介護職.</p>
  <p>Alurnya mencakupアセスメント, menemukan課題, membuat計画, melaksanakan介護, lalu mengevaluasi hasilnya.</p>
  <p>Pilihan 1 salah karena介護過程 bukan hanya menuliskan cara praktik berdasarkan pengalaman介護職.</p>
  <p>Pilihan 2 salah karena menyusunケアプラン hanya salah satu bagian dari proses, bukan seluruh介護過程.</p>
  <p>Pilihan 3 salah karena介護過程 tidak berarti melakukan perawatan kelompok di fasilitas. Fokusnya adalah proses dukungan yang sistematis.</p>
  <p>Pilihan 5 salah karena tujuan介護 adalah kehidupan yang lebih baik menurut pengguna, bukan menurut keinginan介護職.</p>
  <p>Jadi,介護過程 adalah proses ilmiah dan objektif untuk mewujudkan tujuan介護 pengguna.</p>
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
console.log(`Updated ${updated} explanations for 2014 batch 051-060.`);
