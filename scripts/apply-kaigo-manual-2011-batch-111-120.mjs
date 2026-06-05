import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2011-111': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 乳幼児期には、知的障害のある人の家族同士の情報交換を勧める。</strong></p>
  <p>Soal ini menanyakan dukungan paling tepat untuk keluarga orang dengan disabilitas intelektual atau <strong>知的障害</strong>.</p>
  <p>Pada masa bayi dan balita, keluarga sering merasa cemas tentang perkembangan anak, cara merawat, layanan yang bisa digunakan, dan masa depan. Dukungan dari keluarga lain yang mengalami hal serupa dapat memberi informasi dan rasa tidak sendirian.</p>
  <p><strong>Pilihan 2 benar</strong> karena mendorong pertukaran informasi antar keluarga dapat membantu keluarga memahami kondisi, layanan, dan cara menghadapi kehidupan sehari-hari.</p>
  <p>Pilihan 1 salah karena pada masa bayi dan balita tidak langsung dianjurkan masuk fasilitas. Dukungan di rumah dan di komunitas perlu dipertimbangkan terlebih dahulu sesuai kebutuhan.</p>
  <p>Pilihan 3 kurang tepat karena jika ada perilaku menyakiti diri, keluarga tidak cukup hanya diajari menangani sendiri di rumah. Perlu dukungan ahli dan kerja sama dengan lembaga terkait.</p>
  <p>Pilihan 4 salah karena keluarga tidak boleh diarahkan untuk hanya fokus pada療育 dan介護 sampai mengorbankan seluruh kehidupan keluarga. Dukungan harus menjaga keseimbangan keluarga.</p>
  <p>Pilihan 5 kurang tepat karena pada usia dewasa matang atau壮年期, dukungan sebaiknya mengarah pada kehidupan sosial dan kemandirian sesuai kemampuan, bukan hanya berpusat pada keluarga.</p>
  <p>Jadi, dukungan awal yang tepat adalah menghubungkan keluarga dengan keluarga lain untuk saling berbagi informasi.</p>
</section>`,

  '2011-112': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 心気症状</strong></p>
  <p>Jさん didiagnosis depresi. Belakangan ia sangat mencemaskan hal kecil dan berkata, “Perut saya sakit, jangan-jangan kanker.”</p>
  <p><strong>Pilihan 1 benar</strong> karena <strong>心気症状</strong> adalah gejala ketika seseorang terlalu khawatir bahwa dirinya sakit berat, meskipun belum tentu ada dasar medis yang jelas.</p>
  <p>Pilihan 2, waham kebesaran atau <strong>誇大妄想</strong>, adalah keyakinan berlebihan bahwa dirinya sangat hebat, punya kekuatan khusus, atau status tinggi. Ini tidak sesuai.</p>
  <p>Pilihan 3, <strong>言語新作</strong>, adalah membuat kata-kata baru yang tidak umum dan sulit dipahami. Ini tidak muncul pada kasus.</p>
  <p>Pilihan 4, <strong>感情失禁</strong>, adalah emosi yang keluar tiba-tiba dan sulit dikendalikan, seperti menangis atau tertawa mendadak. Ini bukan inti keluhan Jさん.</p>
  <p>Pilihan 5, gejala negatif atau <strong>陰性症状</strong>, seperti penarikan diri, ekspresi emosi menurun, dan motivasi menurun, sering dibahas pada skizofrenia. Keluhan “jangan-jangan kanker” lebih tepat disebut心気症状.</p>
  <p>Jadi, kekhawatiran berlebihan bahwa dirinya sakit berat adalah心気症状.</p>
</section>`,

  '2011-113': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 十分に休養をとるように話し合った。</strong></p>
  <p>Jさん mengalami depresi setelah jatuh, patah tulang, penurunan aktivitas, sulit tidur, cemas, dan mudah gelisah.</p>
  <p>Dalam dukungan untuk orang dengan depresi, penting untuk tidak memaksa, tidak memberi tekanan, dan membantu orang tersebut beristirahat dengan cukup.</p>
  <p><strong>Pilihan 4 benar</strong> karena membicarakan agar Jさん mengambil istirahat yang cukup sesuai dengan dukungan dasar pada depresi.</p>
  <p>Pilihan 1 salah karena mengatakan penyakit hanya akan terus membaik terlalu optimistis dan tidak realistis. Gejala depresi bisa naik turun.</p>
  <p>Pilihan 2 kurang tepat karena langsung mengajak jalan-jalan untuk pengalihan suasana dapat menjadi beban jika energi dan motivasi Jさん sedang sangat rendah.</p>
  <p>Pilihan 3 salah karena depresi sering justru lebih berat pada pagi hari. Menyatakan pagi akan lebih baik tidak sesuai dengan karakteristik umum depresi.</p>
  <p>Pilihan 5 salah karena membiarkan sendirian tanpa dukungan dapat memperburuk isolasi dan kecemasan.</p>
  <p>Jadi, dukungan yang tepat adalah membicarakan istirahat yang cukup dan tidak memaksa.</p>
</section>`,

  '2011-114': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Jさんの状況について医療職に伝えた。</strong></p>
  <p>Jさん mengatakan, “Ada saatnya saya ingin menghilang.” Pada orang dengan depresi, ucapan seperti ini harus dianggap serius karena dapat berkaitan dengan risiko bunuh diri.</p>
  <p><strong>Pilihan 2 benar</strong> karena訪問介護員 harus segera menyampaikan kondisi ini kepada tenaga medis atau tim terkait. Ini bukan masalah yang boleh ditangani sendiri.</p>
  <p>Pilihan 1 salah karena menyarankan mengunjungi tetangga tidak cukup untuk menangani risiko serius.</p>
  <p>Pilihan 3 kurang tepat karena melakukan masak sederhana bersama mungkin baik pada fase tertentu, tetapi saat ada ucapan ingin menghilang, prioritasnya adalah keselamatan dan pelaporan ke tenaga medis.</p>
  <p>Pilihan 4 salah karena menyuruh “berpikir cerah” dapat terasa menekan dan tidak membantu depresi.</p>
  <p>Pilihan 5 salah karena meminta anak memberi kata-kata penyemangat juga bisa menjadi tekanan. Selain itu, petugas harus melapor secara profesional, bukan hanya meninggalkan memo.</p>
  <p>Jadi, ucapan yang mengarah pada keinginan mati atau menghilang harus segera diinformasikan kepada tenaga medis.</p>
</section>`,

  '2011-115': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. ソックスエイドを利用する。</strong></p>
  <p>Kさん memiliki rheumatoid arthritis atau <strong>関節リウマチ</strong> selama puluhan tahun. Ada keterbatasan gerak pada tangan, bahu, pinggul, dan kaki. Tangannya tidak mencapai ujung kaki.</p>
  <p><strong>Pilihan 5 benar</strong> karena <strong>ソックスエイド</strong> membantu memakai kaus kaki tanpa harus membungkuk jauh atau menjangkau kaki. Ini mendukung kemandirian Kさん.</p>
  <p>Pilihan 1 kurang tepat karena memegang gagang mug kecil dapat sulit bagi orang dengan deformitas atau nyeri sendi jari. Alat dengan pegangan besar atau ringan lebih sesuai.</p>
  <p>Pilihan 2 salah karena bantal yang tinggi dapat membebani leher. Kさん memakai cervical collar, jadi posisi leher harus stabil dan tidak terlalu fleksi.</p>
  <p>Pilihan 3 kurang tepat karena Kさん sudah dapat berjalan dengan walker. Mengganti ke tongkat berkaki empat bisa mengurangi stabilitas jika belum sesuai penilaian.</p>
  <p>Pilihan 4 salah karena jongkok untuk mengambil benda di lantai membebani sendi dan berisiko jatuh. Lebih baik memakai alat penjepit atau meminta bantuan.</p>
  <p>Jadi, alat bantu yang sesuai untuk aktivitas harian Kさん adalahソックスエイド.</p>
</section>`,

  '2011-116': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 両足底を床につけ、ベッドの高さを調節する。</strong></p>
  <p>Kさん duduk di tepi tempat tidur dan akan dibantu berdiri. Sebelum berdiri, posisi kaki dan tinggi tempat tidur harus aman.</p>
  <p><strong>Pilihan 3 benar</strong> karena kedua telapak kaki harus menapak lantai, lalu tinggi tempat tidur disesuaikan agar mudah berdiri. Ini membuat tumpuan stabil dan mengurangi beban bantuan.</p>
  <p>Pilihan 1 salah karena meminta Kさん melingkarkan tangan ke leher介護者 berbahaya bagi介護者 dan pengguna, terutama karena Kさん punya keterbatasan sendi bahu dan tangan.</p>
  <p>Pilihan 2 kurang tepat karena memegang pagar tempat tidur kuat-kuat dapat membebani sendi tangan dan tidak selalu aman untuk berdiri.</p>
  <p>Pilihan 4 salah karena Kさん memakai cervical collar dan memiliki rheumatoid arthritis. Membungkukkan leher dan badan secara berlebihan tidak aman.</p>
  <p>Pilihan 5 kurang tepat karena Kさん masih bisa bangun di tempat tidur dan berjalan dengan walker. Langsung membawa lift bantuan tidak menjadi langkah berikutnya yang paling tepat.</p>
  <p>Jadi, langkah berikutnya adalah memastikan telapak kaki menapak dan tinggi tempat tidur sesuai.</p>
</section>`,

  '2011-117': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 「介助のどのあたりが難しくなったのかを教えてください」</strong></p>
  <p>Suami Kさん mulai mengalami nyeri bahu kiri dan merasa tidak bisa lagi membantu istrinya seperti sebelumnya.訪問介護員 perlu memahami kesulitan konkret sebelum memberi solusi.</p>
  <p><strong>Pilihan 5 benar</strong> karena pertanyaan ini menggali bagian mana dari介助 yang menjadi sulit. Dengan begitu, tim bisa menilai kebutuhan bantuan, cara介助, alat bantu, atau perubahan layanan.</p>
  <p>Pilihan 1 salah karena menyuruh suami tetap berusaha dapat memperberat nyeri dan beban psikologis.</p>
  <p>Pilihan 2 kurang tepat jika langsung menawarkan menggantikan semua身体介助 tanpa asesmen dan tanpa menyesuaikan rencana layanan.</p>
  <p>Pilihan 3 kurang tepat karena langsung meminta anak membantu bisa menambah beban keluarga, padahal perlu dilihat dulu situasi dan pilihan layanan.</p>
  <p>Pilihan 4 salah karena nyeri bahu tidak selalu membaik dengan terus digerakkan. Bisa memperburuk cedera, sehingga perlu penilaian medis bila perlu.</p>
  <p>Jadi, respons pertama yang tepat adalah mendengar dan menggali kesulitan suami secara konkret.</p>
</section>`,

  '2011-118': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 舌や声帯などをスムーズに動かすことができない。</strong></p>
  <p>Lさん memiliki <strong>麻痺性構音障害</strong>, yaitu gangguan artikulasi akibat kelumpuhan atau gangguan gerak otot bicara.</p>
  <p>Pada kondisi ini, orang masih memiliki pikiran dan bahasa, tetapi sulit menggerakkan lidah, bibir, rahang, atau pita suara dengan lancar sehingga ucapan tidak jelas.</p>
  <p><strong>Pilihan 1 benar</strong> karena menjelaskan inti構音障害: organ bicara seperti lidah dan pita suara tidak dapat bergerak lancar.</p>
  <p>Pilihan 2 lebih menggambarkan afasia ekspresif, yaitu sulit memunculkan kata yang ingin diucapkan, bukan gangguan artikulasi.</p>
  <p>Pilihan 3 salah karena kasus tidak menyebut Lさん tidak bisa mendengar.</p>
  <p>Pilihan 4 salah karena ia tidak disebut tidak memahami isi percakapan. Masalah utamanya adalah ucapan tidak jelas.</p>
  <p>Pilihan 5 salah karena tidak ada informasi bahwa ia tidak bisa memahami tulisan.</p>
  <p>Jadi, kondisi Lさん adalah kesulitan menggerakkan organ bicara secara lancar.</p>
</section>`,

  '2011-119': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 喉にゴロゴロという音（湿性嗄声）がしたら、食事は一旦中止する。</strong></p>
  <p>Lさん mengalami stroke dengan hemiplegia kiri dan gangguan bicara. Pada orang setelah stroke, risiko gangguan menelan atau <strong>嚥下障害</strong> perlu diperhatikan.</p>
  <p><strong>Pilihan 3 benar</strong> karena suara tenggorokan “goro-goro” atau suara basah <strong>湿性嗄声</strong> dapat menjadi tanda makanan atau cairan masuk ke sekitar saluran napas. Makan harus dihentikan sementara dan kondisi perlu diperiksa.</p>
  <p>Pilihan 1 salah karena pada hemiplegia kiri, bantuan makan biasanya diberikan dari sisi yang lebih aman dan mudah, seringnya sisi non-paralisis. Tidak otomatis dari sisi kiri.</p>
  <p>Pilihan 2 salah karena sendok besar meningkatkan jumlah suapan dan risiko tersedak. Sendok kecil lebih aman.</p>
  <p>Pilihan 4 kurang tepat karena jika tempo menelan melambat, bukan berarti介助者 mempercepat atau memaksa makan. Harus menunggu kemampuan menelan dan menyesuaikan ritme.</p>
  <p>Pilihan 5 salah karena makan sambil menonton TV dapat mengganggu konsentrasi dan meningkatkan risiko tersedak.</p>
  <p>Jadi, jika muncul suara basah di tenggorokan, makan perlu dihentikan sementara.</p>
</section>`,

  '2011-120': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 「気にしない方がいいですよ」</strong></p>
  <p>Soal ini menanyakan jawaban kepada istri Lさん yang <strong>tidak tepat</strong>.</p>
  <p>Istri merasa sedih karena mengira suaminya selalu marah saat ia datang.介護従事者 perlu menerima perasaan istri, menggali situasi, dan membantu komunikasi dengan Lさん.</p>
  <p><strong>Pilihan 1 tidak tepat</strong> karena “lebih baik jangan dipikirkan” meremehkan perasaan istri dan tidak membantu memahami penyebab kemarahan Lさん.</p>
  <p>Pilihan 2 tepat karena “Itu berat ya” menerima rasa sedih istri.</p>
  <p>Pilihan 3 tepat karena mengamati kondisi Lさん beberapa waktu dapat membantu memahami pola dan penyebab reaksi marah.</p>
  <p>Pilihan 4 tepat karena menanyakan apakah ada hal yang teringat membantu menggali kemungkinan penyebab dari sudut pandang istri.</p>
  <p>Pilihan 5 tepat karena mengajak berbicara perlahan bersama Lさん dapat membantu komunikasi, tentu disesuaikan dengan kondisi bicara Lさん.</p>
  <p>Jadi, respons yang tidak tepat adalah menyuruh istri tidak memikirkan masalahnya.</p>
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
