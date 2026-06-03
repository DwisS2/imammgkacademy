import fs from "node:fs";

const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const data = JSON.parse(fs.readFileSync(file, "utf8"));

const explanations = {
  "2023-091": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. A.</strong></p>
  <p>Soal ini menanyakan cara dasar membersihkan area sekitar mata saat清拭, yaitu menyeka tubuh dengan handuk hangat ketika mandi sulit dilakukan.</p>
  <p><strong>Opsi 1 benar.</strong> Saat membersihkan wajah, area mata dibersihkan lebih dulu. Urutan dasarnya adalah kelopak atas lalu kelopak bawah, dan arah menyeka adalah dari sudut dalam mata ke sudut luar mata.</p>
  <p><strong>Opsi 2 salah.</strong> Jika kotoran mata mengeras, jangan digosok paksa. Lunakkan dahulu dengan handuk hangat atau kapas basah, lalu bersihkan perlahan.</p>
  <p><strong>Opsi 3 salah.</strong> Arah menyeka harus mengikuti alur otot kelopak mata, yaitu dari sudut dalam mata ke sudut luar mata.</p>
  <p><strong>Opsi 4 salah.</strong> Kulit sekitar mata tipis dan sensitif, sehingga harus diseka dengan lembut.</p>
  <p><strong>Opsi 5 salah.</strong> Area mata harus dibersihkan dengan bagian handuk yang bersih. Setiap usapan sebaiknya memakai sisi handuk yang berbeda agar kotoran tidak menyebar.</p>
  <p><strong>Intinya:</strong>清拭 wajah dilakukan dari area paling bersih dan sensitif, yaitu mata, lalu dahi, pipi, hidung, sekitar mulut, dagu, telinga, belakang telinga, dan leher.</p>
</section>`,
  "2023-092": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memberi arahan sesuai urutan memakai pakaian.</strong></p>
  <p>Dasar介護 adalah mendukung kemandirian. Bantuan diberikan agar kemampuan yang masih dimiliki pengguna tetap dipakai, bukan langsung menggantikan semua tindakan.</p>
  <p><strong>Opsi 1 salah.</strong> J memakai pakaian dalam di atas celana, berarti ia mulai bingung tentang urutan berpakaian. Jika pakaian kotor dan pakaian bersih diletakkan berdampingan, ia bisa makin bingung.</p>
  <p><strong>Opsi 2 salah.</strong> Dalam soal disebutkan bahwa jika diberi waktu, J masih bisa mencuci badan dan rambut sendiri. Hal yang masih bisa dilakukan sebaiknya tetap dilakukan oleh J.</p>
  <p><strong>Opsi 3 salah.</strong> Saat mandi tetap perlu pengawasan dan声かけ. Kamar mandi panas dan lembap, sehingga jika terlalu lama, pengguna bisa lelah atau pusing.</p>
  <p><strong>Opsi 4 benar.</strong> Masalah J bukan pada gerakan memakai pakaian, tetapi pada urutan memakai pakaian. Karena itu, bantuan yang tepat adalah memberi arahan urutan, misalnya pakaian dalam dulu, lalu celana.</p>
  <p><strong>Opsi 5 salah.</strong> J masih bisa memakai dan melepas celana. Jika helper langsung membantu seluruh proses, harga diri J bisa terluka dan kesempatan mempertahankan kemampuan akan berkurang.</p>
  <p><strong>Intinya:</strong> bantu bagian yang benar-benar sulit saja. Pada kasus demensia, arahan singkat dan jelas sering lebih tepat daripada mengambil alih tindakan.</p>
</section>`,
  "2023-093": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Meminta pengguna minum air dingin setelah bangun tidur.</strong></p>
  <p>胃・結腸反射 adalah refleks gerakan usus besar yang terjadi ketika lambung terisi. Refleks ini membantu mendorong buang air besar secara fisiologis.</p>
  <p><strong>Opsi 1 salah.</strong> Berjalan memang membantu mengaktifkan gerakan usus dan memperkuat otot yang dipakai saat BAB, tetapi ini bukan cara langsung memanfaatkan refleks lambung-usus besar.</p>
  <p><strong>Opsi 2 benar.</strong> Setelah bangun tidur, lambung masih kosong. Minum air dingin dapat memberi rangsangan pada lambung dan memicu gerakan peristaltik usus.</p>
  <p><strong>Opsi 3 salah.</strong> Pijat perut memberi rangsangan dari luar agar usus bergerak, tetapi bukan penggunaan胃・結腸反射.</p>
  <p><strong>Opsi 4 salah.</strong> Mengantar ke toilet pada waktu tertentu setelah makan bisa membantu membentuk kebiasaan BAB, tetapi pilihan ini bukan rangsangan langsung pada refleks tersebut.</p>
  <p><strong>Opsi 5 salah.</strong> Menambah waktu bangun dari tempat tidur bermanfaat untuk排便 karena posisi duduk condong ke depan lebih mudah untuk BAB, tetapi ini juga bukan penggunaan胃・結腸反射.</p>
  <p><strong>Intinya:</strong> refleks lambung-usus besar dipicu oleh masuknya makanan atau minuman ke lambung, terutama saat lambung kosong setelah bangun tidur.</p>
</section>`,
  "2023-094": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Jika rasa ingin BAB tidak jelas, ajak ke toilet pada waktu tetap setelah sarapan.</strong></p>
  <p>Inkontinensia feses mudah melukai harga diri lansia. Karena itu,介護職 perlu mencari penyebabnya dan memilih bantuan yang tetap menjaga martabat pengguna.</p>
  <p><strong>Opsi 1 salah.</strong> Pada orang dengan demensia yang tidak tahu lokasi toilet, portable toilet belum tentu dikenali sebagai tempat buang air. Lebih tepat membuat tanda toilet yang jelas dan memberi arahan.</p>
  <p><strong>Opsi 2 salah.</strong> Menggunakan popok hanya karena pengguna lambat bergerak terlalu cepat mengambil alih. Lebih baik amati pola BAB lalu ajak ke toilet lebih awal.</p>
  <p><strong>Opsi 3 benar.</strong> Setelah sarapan adalah waktu yang paling mudah memunculkan keinginan BAB karena refleks lambung-usus besar bekerja. Mengajak ke toilet pada waktu tetap dapat membentuk kebiasaan BAB.</p>
  <p><strong>Opsi 4 salah.</strong>介護福祉職 tidak boleh menghentikan obat pencahar berdasarkan keputusan sendiri. Jika obat diduga berkaitan dengan inkontinensia, laporkan dan konsultasikan kepada dokter atau perawat.</p>
  <p><strong>Opsi 5 salah.</strong> Mengurangi jumlah makan bukan cara memperbaiki便失禁. Ini bisa mengganggu nutrisi dan ritme BAB.</p>
  <p><strong>Intinya:</strong> untuk mengurangi便失禁, pahami pola BAB, jaga harga diri pengguna, dan bantu membangun rutinitas toilet yang sesuai.</p>
</section>`,
  "2023-095": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mencuci dari lubang uretra dan terakhir mencuci area anus.</strong></p>
  <p>陰部洗浄 dilakukan untuk menjaga kebersihan area genital saat mengganti popok. Ini juga menjadi kesempatan untuk memeriksa kemerahan, luka, ruam, atau risiko luka tekan.</p>
  <p><strong>Opsi 1 salah.</strong> Suhu air tidak dicek dengan telapak tangan.介護職 mengeceknya di sisi dalam lengan bawah, lalu terakhir dikonfirmasi pada sisi dalam paha pengguna. Suhu biasanya sekitar 38 sampai 39 derajat Celsius.</p>
  <p><strong>Opsi 2 salah.</strong> Sabun atau pembersih tidak digunakan setiap kali mengganti popok. Dasarnya cukup satu kali sehari, karena terlalu sering memakai sabun dapat mengeringkan dan melukai kulit.</p>
  <p><strong>Opsi 3 salah.</strong> Kotoran tidak digosok kuat dengan handuk. Gunakan busa sabun untuk mengangkat kotoran, lalu bilas dengan air hangat suam-suam kuku.</p>
  <p><strong>Opsi 4 benar.</strong> Pada perempuan, cuci dari arah depan ke belakang, mulai dari lubang uretra dan terakhir anus. Jika dimulai dari anus, bakteri usus dapat berpindah ke uretra dan menyebabkan infeksi.</p>
  <p><strong>Opsi 5 salah.</strong> Setelah洗浄, air harus dikeringkan dengan tisu pembersih atau kertas penyerap. Handuk uap bukan pilihan dasar karena yang penting adalah menghilangkan kelembapan dengan baik.</p>
  <p><strong>Intinya:</strong> bersihkan dari area bersih ke area kotor, yaitu dari depan ke belakang, jaga privasi, perhatikan suhu ruangan, dan jangan menggosok kulit.</p>
</section>`,
  "2023-096": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menanyakan apakah ada hal yang membuatnya cemas tentang排泄.</strong></p>
  <p>K sangat ingin排泄 secara mandiri. Setelah mengalami inkontinensia saat kegiatan hobi, ia sering berada di dekat toilet dan jarang ikut kegiatan. Jumlah minum dan jumlah urine tidak berubah, tetapi frekuensi buang air kecil siang hari meningkat.</p>
  <p><strong>Opsi 1 salah.</strong> Mengurangi minum pada siang hari dapat menyebabkan dehidrasi dan sembelit. Ini bukan respons pertama yang tepat.</p>
  <p><strong>Opsi 2 salah.</strong> K mungkin cemas, tetapi belum tentu ia menginginkan obat. Sebelum membicarakan obat anti-cemas, penyebab kecemasannya perlu didengar dahulu.</p>
  <p><strong>Opsi 3 salah.</strong> K masih mandiri dalam排泄 dan memiliki keinginan kuat tidak dibantu orang lain. Mengikuti ke toilet tanpa alasan jelas bisa melukai harga dirinya.</p>
  <p><strong>Opsi 4 benar.</strong> Pertama, dengarkan perasaannya di tempat yang menjaga privasi. Bisa jadi ia takut失禁 lagi atau mengalami頻尿 karena faktor psikologis setelah kejadian memalukan.</p>
  <p><strong>Opsi 5 salah.</strong> Mendorong ikut kegiatan hobi tanpa mengatasi kecemasan tidak menyelesaikan masalah. Kekhawatiran tentang排泄 perlu ditangani lebih dulu.</p>
  <p><strong>Intinya:</strong> ketika perilaku berubah setelah失禁, jangan langsung membatasi minum atau memaksa aktivitas. Dengarkan dulu kecemasan pengguna dengan menjaga privasi.</p>
</section>`,
  "2023-097": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memakai masker dan sarung tangan saat menangani muntahan.</strong></p>
  <p>Norovirus menyebabkan gastroenteritis akut dengan gejala seperti muntah hebat, diare, dan nyeri perut. Di fasilitas介護, penanganan muntahan sangat penting karena dapat memicu penularan massal.</p>
  <p><strong>Opsi 1 salah.</strong> Pemanasan makanan pada suhu pusat 50 derajat selama 1 menit tidak cukup. Untuk menonaktifkan norovirus, diperlukan pemanasan sekitar 85 sampai 90 derajat Celsius selama 90 detik atau lebih.</p>
  <p><strong>Opsi 2 salah.</strong> Muntahan tidak boleh dibiarkan kering. Jika kering, virus dapat beterbangan di udara dan terhirup. Muntahan harus segera ditutup dengan tisu basah atau bahan penyerap, lalu diproses dengan ventilasi cukup.</p>
  <p><strong>Opsi 3 benar.</strong> Saat membersihkan muntahan,介護職 harus memakai masker dan sarung tangan. Gown atau pelindung pakaian juga diperlukan agar petugas tidak tertular dan tidak menjadi perantara penularan.</p>
  <p><strong>Opsi 4 salah.</strong> Alkohol atau etanol tidak menjadi pilihan utama untuk norovirus. Disinfeksi dilakukan dengan natrium hipoklorit, lalu permukaan tertentu perlu dilap kembali karena cairan ini dapat menyebabkan korosi atau perubahan warna.</p>
  <p><strong>Opsi 5 salah.</strong> Seprai yang terkena muntahan tidak cukup dicuci air biasa di mesin cuci. Muntahan ditangani hati-hati, lalu linen didisinfeksi dengan air panas minimal 85 derajat selama 1 menit atau direndam larutan natrium hipoklorit.</p>
  <p><strong>Intinya:</strong> norovirus ditangani dengan APD, pembersihan segera sebelum kering, ventilasi, dan disinfeksi yang tepat memakai natrium hipoklorit atau panas sesuai standar.</p>
</section>`,
  "2023-098": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menyarankan alat masak yang sering dipakai selalu disimpan di tempat yang sama.</strong></p>
  <p>Soal ini tentang dukungan memasak dan belanja untuk orang dengan low vision yang sulit membedakan benda. Kuncinya adalah membuat lingkungan mudah dikenali dan aman.</p>
  <p><strong>Opsi 1 salah.</strong> Guide helper membantu mobilitas dan keselamatan saat keluar rumah. Belanja tidak sebaiknya langsung diserahkan sepenuhnya kepada guide helper, karena tujuan bantuan adalah mendukung kemandirian.</p>
  <p><strong>Opsi 2 salah.</strong> Uang logam dan uang kertas tidak sebaiknya disimpan di tempat yang sama. Karena sulit membedakan benda, dompet yang memisahkan jenis uang akan lebih membantu.</p>
  <p><strong>Opsi 3 salah.</strong> Pisau tidak diletakkan di bagian depan meja masak. Orang yang sulit membedakan benda mungkin meraba untuk mencari barang, sehingga posisi pisau di depan berisiko menyebabkan luka.</p>
  <p><strong>Opsi 4 salah.</strong> Talenan sebaiknya tidak sama warna dengan bahan makanan. Warna kontras membantu pengguna melihat dan membedakan bahan.</p>
  <p><strong>Opsi 5 benar.</strong> Alat masak yang sering dipakai sebaiknya selalu disimpan di tempat yang sama. Dengan begitu pengguna bisa mengingat lokasi dan mengambilnya dengan aman.</p>
  <p><strong>Intinya:</strong> dukungan untuk low vision memakai prinsip kontras warna, tempat penyimpanan tetap, pemisahan barang, dan pengurangan risiko benda tajam.</p>
</section>`,
  "2023-099": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Saat mengelap meja, gunakan pangkal telapak tangan.</strong></p>
  <p>Rheumatoid arthritis adalah penyakit yang menyebabkan sendi bengkak, nyeri, dan dapat berubah bentuk. Gejala sering muncul pada sendi jari, terutama sendi kedua, dan cenderung simetris.</p>
  <p><strong>Opsi 1 salah.</strong> Pagi hari sering terjadi kekakuan tangan dan tubuh pada rheumatoid arthritis. Membersihkan kamar pada pagi-pagi sekali akan terasa lebih berat.</p>
  <p><strong>Opsi 2 salah.</strong> Air dingin dapat memperparah nyeri sendi. Saat mencuci piring, lebih baik memakai air hangat jika memungkinkan.</p>
  <p><strong>Opsi 3 benar.</strong> Menggunakan pangkal telapak tangan saat mengelap meja mengurangi beban pada sendi jari. Ini membantu pekerjaan rumah dilakukan dengan lebih sedikit rasa sakit.</p>
  <p><strong>Opsi 4 salah.</strong> Membuka tutup botol dengan ujung jari memberi beban besar pada sendi jari. Sebaiknya gunakan alat bantu pembuka atau teknik yang tidak membebani jari.</p>
  <p><strong>Opsi 5 salah.</strong> Membawa keranjang cucian dengan satu tangan memberi beban tidak seimbang dan berat pada sendi. Lebih baik gunakan kedua tangan, alat bantu, atau bagi beban menjadi lebih ringan.</p>
  <p><strong>Intinya:</strong> pada rheumatoid arthritis, hindari beban pada jari, hindari dingin, jangan memaksa saat pagi kaku, dan gunakan alat atau cara kerja yang melindungi sendi.</p>
</section>`,
  "2023-100": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Melakukan ventilasi kamar tidur agar bau tidak terperangkap.</strong></p>
  <p>Soal ini menanyakan pengaturan lingkungan tidur. Lingkungan tidur dipengaruhi oleh cahaya, suara, suhu, kelembapan, bau, dan kenyamanan tempat tidur.</p>
  <p><strong>Opsi 1 salah.</strong> Kasur yang terlalu lembut sampai pinggang tenggelam membuat sulit berganti posisi dan dapat membebani pinggang.</p>
  <p><strong>Opsi 2 salah.</strong> Bantal yang membuat leher terlalu menekuk ke depan dapat menekan saraf leher dan menyebabkan nyeri atau kesemutan.</p>
  <p><strong>Opsi 3 salah.</strong> Suhu di dalam tempat tidur sekitar 33 derajat Celsius dianggap nyaman. Suhu kamar sendiri bisa berbeda, tetapi 20 derajat sebagai suhu dalam tempat tidur terlalu rendah.</p>
  <p><strong>Opsi 4 benar.</strong> Ventilasi kamar tidur membantu mengurangi bau dan memperbaiki kualitas udara, termasuk menurunkan kadar karbon dioksida.</p>
  <p><strong>Opsi 5 salah.</strong> Membuka pintu kamar agar mudah mengamati dapat mengganggu tidur karena cahaya dan suara masuk. Pengamatan tetap perlu dilakukan dengan menjaga lingkungan tidur tetap tenang.</p>
  <p><strong>Intinya:</strong> tidur yang baik membutuhkan kasur yang mendukung tubuh, bantal yang tidak memaksa leher, udara segar, pencahayaan redup, dan suara yang rendah.</p>
</section>`,
};

let updated = 0;
for (const question of data) {
  if (Object.hasOwn(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Updated ${updated}, expected ${Object.keys(explanations).length}`);
}

fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2023 batch 091-100.`);
