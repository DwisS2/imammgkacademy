import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2019-031', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memperbanyak sentuhan tubuh atau kontak fisik yang sesuai.</strong></p>
  <p>Kさん mengalami認知症 yang makin berkembang. Ia hampir tidak berbicara sendiri, dan respons terhadap pertanyaan juga tidak selalu muncul. Dalam kondisi seperti ini, komunikasi verbal saja tidak cukup.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Terus diam tidak memberi rangsangan komunikasi. Pada認知症, kehidupan yang terlalu minim stimulasi dapat membuat hubungan dengan sekitar makin berkurang.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Menjaga ekspresi wajah selalu sama justru membuat komunikasi terasa dingin. Ekspresi wajah yang lembut dan sesuai situasi membantu pengguna merasa aman.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Pertanyaan terbuka cocok untuk orang yang masih mampu dan mau bercerita. Namun bagi Kさん yang sudah sulit merespons, pertanyaan terbuka bisa membuatnya bingung atau diam.</p>
  <p><strong>Pilihan 4 benar.</strong> Karena kemampuan komunikasi verbal menurun, komunikasi nonverbal menjadi penting. Sentuhan yang aman, sopan, dan sesuai kondisi dapat menyampaikan rasa tenang, perhatian, dan dukungan.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Catatan komunikasi bisa berguna pada kondisi tertentu, tetapi dalam kasus ini Kさん membutuhkan keterlibatan langsung seperti sapaan, ekspresi, dan sentuhan.</p>
  <p><strong>Intinya:</strong> ketika認知症 makin berat dan kata-kata sulit digunakan, gunakan komunikasi nonverbal seperti ekspresi wajah, nada suara yang lembut, dan sentuhan yang sesuai.</p>
</section>`],
  ['2019-032', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mendengarkan keluhan Lさん tanpa membenarkan dan tanpa menyangkal.</strong></p>
  <p>Lさん menyampaikan keyakinan yang tampak tidak sesuai kenyataan dengan keadaan sangat bersemangat. Dalam situasi seperti ini,訪問介護員 perlu menjaga ketenangan dan mendengarkan dengan sikap傾聴.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Langsung menjelaskan bahwa itu tidak nyata dapat membuat Lさん merasa ditolak atau makin defensif.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Mengalihkan pembicaraan dengan mengatakan tidak perlu dipikirkan dapat membuat Lさん merasa keluhannya tidak dianggap.</p>
  <p><strong>Pilihan 3 benar.</strong> Mendengarkan tanpa membenarkan dan tanpa menyangkal adalah respons awal yang tepat. Tujuannya adalah menerima emosi dan menjaga agar ia tetap bisa berbicara dengan aman.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Membenarkan bahwa ia memang diawasi dapat memperkuat keyakinan yang tidak realistis dan memperburuk kecemasannya.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Jika介護職 ikut bersemangat atau panik, Lさん bisa makin gelisah. Staf perlu tetap tenang.</p>
  <p><strong>Intinya:</strong> saat menghadapi keluhan yang tampak seperti delusi, jangan langsung menyangkal atau membenarkan. Dengarkan dulu dengan tenang dan aman.</p>
</section>`],
  ['2019-033', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mencatat hal yang terjadi pada pengguna apa adanya.</strong></p>
  <p>Soal ini menanyakan cara menulis catatan介護 dengan bentuk <strong>叙述体</strong>. 叙述体 berarti mencatat kejadian atau ucapan pengguna secara apa adanya, mengikuti fakta yang terjadi.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Mengelompokkan informasi berdasarkan item lebih dekat dengan bentuk ringkasan atau format terstruktur, bukan叙述体.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Menjelaskan poin masalah termasuk cara merangkum dan menganalisis, bukan mencatat apa adanya.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Mencatat interpretasi介護福祉職 adalah bentuk yang mengandung subjektivitas. Dalam catatan, interpretasi harus dibedakan dari fakta.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Menegaskan論点 atau pokok pembahasan juga lebih dekat dengan ringkasan, bukan叙述体.</p>
  <p><strong>Pilihan 5 benar.</strong> Dalam叙述体, tuliskan ucapan, perilaku, dan kejadian yang dialami pengguna secara langsung dan faktual.</p>
  <p><strong>Intinya:</strong> 叙述体 adalah catatan fakta apa adanya. Hindari mencampur fakta dengan pendapat, dugaan, atau penilaian pribadi.</p>
</section>`],
  ['2019-034', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Laporan tentang tugas yang diberi instruksi harus disampaikan kepada orang yang memberi instruksi.</strong></p>
  <p>Dalam pekerjaan介護, laporan harus objektif, konkret, singkat, dan disampaikan kepada pihak yang tepat. Ini penting agar informasi tidak berubah dan tindakan lanjutan tidak salah.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Saat melapor, jangan mulai dari pendapat pribadi. Sampaikan fakta terlebih dahulu, lalu bedakan dengan pendapat atau dugaan jika memang perlu.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Jika pekerjaan memakan waktu lebih lama dari rencana, perlu melapor di tengah proses. Menunggu selesai bisa membuat tim tidak mengetahui perubahan situasi.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Fakta harus dilaporkan dengan kata-kata konkret. Ungkapan abstrak atau samar dapat menimbulkan salah paham.</p>
  <p><strong>Pilihan 4 benar.</strong> Jika menerima instruksi dari seseorang, hasilnya harus dilaporkan kepada pemberi instruksi. Ini mencegah informasi berubah saat disampaikan lewat banyak perantara.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Dugaan tidak boleh disampaikan seolah-olah fakta. Fakta dan perkiraan harus dipisahkan.</p>
  <p><strong>Intinya:</strong> laporan yang baik adalah <strong>faktual, konkret, tepat waktu, dan disampaikan ke orang yang tepat</strong>.</p>
</section>`],
  ['2019-035', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menunjukkan orang dengan ostomate atau toilet yang memiliki fasilitas untuk ostomate.</strong></p>
  <p>Soal ini menanyakan arti sebuah tanda atau mark. Tanda tersebut adalah <strong>オストメイトマーク</strong>, yaitu tanda untuk orang yang memiliki stoma atau fasilitas toilet yang dapat digunakan oleh ostomate.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Mobil yang dikendarai orang dengan disabilitas fisik memakai tanda khusus身体障害者標識, bukan ostomate mark.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Bangunan atau fasilitas yang dapat digunakan penyandang disabilitas biasanya memakai simbol internasional disabilitas, yaitu gambar kursi roda.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Orang yang memakai kaki palsu, tangan palsu, atau membutuhkan bantuan yang tidak terlihat dapat memakai help mark, bukan ostomate mark.</p>
  <p><strong>Pilihan 4 benar.</strong> Ostomate adalah orang yang memiliki anus buatan atau kandung kemih buatan. Tanda ini juga menunjukkan toilet dengan fasilitas untuk mengganti atau merawat pouch.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Perusahaan yang mendukung pekerjaan penyandang disabilitas memakai tanda lain, yaitu障害者雇用支援マーク.</p>
  <p><strong>Intinya:</strong> オストメイトマーク berkaitan dengan <strong>stoma, pouch, dan toilet khusus ostomate</strong>.</p>
</section>`],
  ['2019-036', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Saat memasak, pengguna memakai pakaian dengan ujung lengan yang rapat.</strong></p>
  <p>Aさん suka memasak dan biasa menggoreng dengan kompor gas. Dukungan yang tepat bukan melarang aktivitasnya, tetapi membuat kegiatan memasak tetap aman dari risiko kebakaran.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Bahan masakan tidak sebaiknya diletakkan di sekitar kompor gas karena dapat mengganggu gerak dan meningkatkan risiko terbakar.</p>
  <p><strong>Pilihan 2 benar.</strong> Ujung lengan yang longgar mudah terkena api. Pakaian dengan lengan yang rapat membantu mencegah pakaian tersulut.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Saat memasak, terutama menggoreng, tidak aman meninggalkan panci atau wajan. Jika lelah, dukungan perlu disesuaikan, bukan sekadar menjauhkan Aさん dari memasak.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Alarm kebakaran dipasang di posisi tinggi karena asap dan panas bergerak ke atas.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Api yang terlalu besar meningkatkan risiko kebakaran. Saat menggoreng, suhu dan besar api harus dikontrol dengan tepat.</p>
  <p><strong>Intinya:</strong> dukungan防火 dalam memasak adalah menjaga lingkungan sekitar kompor aman, pakaian tidak mudah tersulut, dan api tetap terkontrol.</p>
</section>`],
  ['2019-037', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memasang pegangan tangan di tempat yang sering dilalui.</strong></p>
  <p>脊髄小脳変性症 dapat menyebabkan gangguan keseimbangan dan koordinasi gerak. Karena masih bisa berjalan, dukungan lingkungan harus membantu berjalan dengan aman dan mencegah jatuh.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Lantai yang terlalu lentur membuat pijakan tidak stabil. Ini justru dapat meningkatkan risiko jatuh.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Menaruh tisu cadangan di dekat kaki membuat pengguna perlu membungkuk. Gerakan membungkuk bisa mengganggu keseimbangan.</p>
  <p><strong>Pilihan 3 benar.</strong> Pegangan tangan di jalur yang sering dilalui memberi titik tumpuan saat berjalan dan membantu mengurangi risiko jatuh.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Menyimpan alat masak di lemari gantung membuat pengguna harus meraih ke atas. Gerakan ini berisiko membuat tubuh kehilangan keseimbangan.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Kursi beroda dapat bergerak tiba-tiba saat akan duduk atau berpegangan. Ini berbahaya bagi orang dengan keseimbangan lemah.</p>
  <p><strong>Intinya:</strong> pencegahan jatuh dilakukan dengan mengurangi gerakan membungkuk atau meraih tinggi, serta menyediakan pegangan di jalur penting.</p>
</section>`],
  ['2019-038', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Perawatan mulut di atas tempat tidur menggunakan gargle basin.</strong></p>
  <p>Soal ini menanyakan pasangan yang tepat antara bantuan整容 dan alat yang digunakan. Alat harus sesuai dengan kondisi pengguna dan tujuan perawatan.</p>
  <p><strong>Pilihan 1 benar.</strong> <strong>ガーグルベースン</strong> adalah wadah untuk menampung air kumur atau cairan dari mulut saat pengguna tidak bisa pergi ke wastafel. Karena itu cocok untuk口腔ケア di tempat tidur.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Dry shampoo digunakan ketika pengguna sulit pergi ke kamar mandi atau tidak bisa membilas rambut. Jika mencuci rambut di kamar mandi, gunakan shampoo biasa.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Pasta gigi dapat mengandung bahan abrasif yang bisa menggores gigi palsu. Gigi palsu sebaiknya dibersihkan dengan sikat khusus dan air mengalir, lalu direndam dengan pembersih gigi palsu sesuai kebutuhan.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Pinset dapat melukai liang telinga. Pembersihan telinga harus hati-hati dan tidak terlalu dalam.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Untuk membersihkan wajah di tempat tidur, handuk hangat biasanya lebih efektif karena membantu melembutkan kotoran dan memberi rasa nyaman.</p>
  <p><strong>Intinya:</strong> pilih alat berdasarkan fungsi. Gargle basin cocok untuk perawatan mulut di tempat tidur karena menampung cairan dari mulut.</p>
</section>`],
  ['2019-039', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menyesuaikan tulang belakang pengguna dengan jahitan tengah belakang pakaian tidur baru.</strong></p>
  <p>Soal ini membahas cara mengganti pakaian tidur model Jepang pada pengguna yang tetap berbaring di tempat tidur. Tujuan utamanya adalah menjaga kenyamanan, mencegah kulit tertekan, dan mengurangi gerakan tubuh yang tidak perlu.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Saat melepas lengan baju pada posisi berbaring, pakaian tertahan oleh berat badan. Urutan yang tepat adalah melonggarkan bagian bahu, lalu siku, lalu tangan, bukan dari tangan dulu.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Pakaian lama bagian dalam sudah terkena keringat atau kotoran kulit. Jangan membentangkannya lalu menaruh pakaian baru di atasnya karena pakaian baru bisa ikut kotor.</p>
  <p><strong>Pilihan 3 benar.</strong> Jahitan atau kerutan pakaian dapat menekan kulit dan menimbulkan rasa tidak nyaman, bahkan meningkatkan risiko褥瘡. Menempatkan jahitan belakang sejajar dengan tulang belakang membantu mengurangi tekanan yang tidak rata.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Untuk pakaian Jepang, bagian kiri depan dikenakan di atas bagian kanan depan jika dilihat dari pengguna. Kebalikannya dianggap cara berpakaian untuk jenazah.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Simpul腰紐 di belakang akan menekan punggung atau pinggang saat berbaring dan dapat meningkatkan risiko luka tekan.</p>
  <p><strong>Intinya:</strong> saat mengganti pakaian di tempat tidur, perhatikan kebersihan, lipatan, jahitan, dan posisi simpul agar kulit tidak tertekan.</p>
</section>`],
  ['2019-040', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mengumpulkan informasi tentang rute menuju tempat tujuan.</strong></p>
  <p>Saat pengguna kursi roda keluar dari施設,介護福祉職 harus merencanakan agar perjalanan aman dan tidak membebani pengguna. Prioritas pertama adalah memastikan lingkungan dan rute dapat dilalui.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Keluar terlalu lama dapat melelahkan pengguna dan meningkatkan risiko karena jauh dari fasilitas yang sudah siap membantu.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Keluarga boleh ikut jika sesuai situasi, tetapi tidak selalu menjadi prioritas utama. Jika selalu bergantung pada keluarga, kesempatan keluar bisa terbatas.</p>
  <p><strong>Pilihan 3 benar.</strong> Informasi rute sangat penting: apakah ada tangga, tanjakan, lift, toilet aksesibel, permukaan jalan, dan jarak tempuh. Ini menentukan apakah pengguna kursi roda bisa keluar dengan aman.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Payung lipat belum tentu aman karena dapat mengganggu bantuan mendorong kursi roda. Jika cuaca buruk, lebih baik memilih tempat indoor atau menunda keluar.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Sabuk bantu bisa diperlukan dalam kondisi tertentu, tetapi bukan hal paling prioritas sebelum memahami rute dan lingkungan tujuan.</p>
  <p><strong>Intinya:</strong> untuk outing dengan kursi roda, mulai dari informasi lingkungan: rute, akses, toilet, cuaca, dan risiko di tempat tujuan.</p>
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
console.log(`Updated ${updated} explanations for 2019 batch 031-040.`);
