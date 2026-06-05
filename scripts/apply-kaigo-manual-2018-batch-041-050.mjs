import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2018-041', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Saat sudah berdiri, pastikan bagian belakang lutut kanan pengguna sudah lurus.</strong></p>
  <p>Pada pengguna dengan hemiplegia kiri, lutut harus benar-benar stabil saat berdiri. Memastikan lutut sisi kanan yang sehat sudah lurus membantu mencegah lutut tertekuk tiba-tiba dan mencegah jatuh.</p>
  <p><strong>Pilihan 1 salah:</strong> Orang dengan hemiplegia mudah kehilangan keseimbangan ke sisi yang lumpuh. Karena lumpuhnya di kiri, petugas sebaiknya berdiri di sisi kiri.</p>
  <p><strong>Pilihan 2 salah:</strong> Untuk berdiri, pengguna perlu duduk agak maju di tepi tempat tidur, bukan duduk lebih dalam.</p>
  <p><strong>Pilihan 3 salah:</strong> Lutut kanan adalah sisi sehat, sehingga tidak perlu ditopang. Jika perlu menopang, yang diperhatikan adalah lutut kiri.</p>
  <p><strong>Pilihan 4 salah:</strong> Berdiri bukan dengan cara mengangkat tubuh lurus ke atas. Bantuan dilakukan dengan memindahkan pusat berat badan ke depan.</p>
  <p><strong>Intinya:</strong> Saat membantu berdiri, pikirkan keseimbangan, posisi pusat berat badan, dan pencegahan jatuh.</p>
</section>`],
  ['2018-042', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Saat turun dari undakan, mundur dan turunkan roda belakang lebih dulu.</strong></p>
  <p>Saat kursi roda turun dari undakan, pengguna bisa terdorong ke depan jika dilakukan dengan cara yang salah. Karena itu, kursi roda diturunkan dengan posisi mundur dan roda belakang turun lebih dulu.</p>
  <p><strong>Pilihan 1 salah:</strong> Saat naik undakan, caster atau roda depan kecil harus diarahkan lurus, bukan miring.</p>
  <p><strong>Pilihan 3 salah:</strong> Di tanjakan curam, jangan hanya mengandalkan tenaga kedua lengan. Dorong dengan menggunakan tubuh bagian bawah dan batang tubuh juga.</p>
  <p><strong>Pilihan 4 salah:</strong> Di turunan curam, maju menghadap depan berbahaya. Jika pegangan terlepas, kursi roda bisa melaju cepat dan menyebabkan kecelakaan besar.</p>
  <p><strong>Pilihan 5 salah:</strong> Di jalan kerikil, yang diangkat adalah roda depan kecil, bukan roda belakang.</p>
  <p><strong>Intinya:</strong> Prinsip bantuan kursi roda di luar ruangan adalah menjaga stabilitas dan mencegah kursi roda melaju tidak terkendali.</p>
</section>`],
  ['2018-043', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Posisi E.</strong></p>
  <p>Saat menunggu kereta bersama penyandang tunanetra, jangan berdiri di atas blok taktil atau 点字ブロック. Blok ini harus tetap kosong agar penyandang tunanetra lain bisa menggunakannya sebagai panduan.</p>
  <p><strong>Pilihan 1 dan 2 salah:</strong> Posisi A dan B terlalu dekat dengan rel, sehingga jelas berbahaya.</p>
  <p><strong>Pilihan 3 dan 4 salah:</strong> Posisi tersebut masih tidak tepat karena perlu memperhatikan penggunaan blok taktil oleh orang lain. Menunggu sebaiknya dilakukan sebelum atau di sisi yang tidak menghalangi blok taktil.</p>
  <p><strong>Intinya:</strong> Di peron, keselamatan pengguna yang didampingi penting, tetapi jangan menghalangi jalur panduan bagi penyandang tunanetra lain.</p>
</section>`],
  ['2018-044', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Pisau dan talenan yang dipakai memotong daging mentah segera dicuci lalu disiram air panas.</strong></p>
  <p>Daging mentah dapat membawa bakteri. Pisau dan talenan harus segera dicuci dan disterilkan dengan air panas agar bakteri tidak berkembang atau berpindah ke makanan lain.</p>
  <p><strong>Pilihan 1 salah:</strong> Ikan atau seafood untuk dimakan mentah dicuci dengan air bersih, bukan air garam.</p>
  <p><strong>Pilihan 2 salah:</strong> Kari dan stew tidak boleh disimpan pada suhu ruang karena bakteri mudah berkembang. Penyimpanan dasar adalah di kulkas.</p>
  <p><strong>Pilihan 4 salah:</strong> Daging babi perlu dipanaskan hingga bagian tengah mencapai sekitar 75 derajat selama minimal 1 menit, bukan 50 derajat.</p>
  <p><strong>Pilihan 5 salah:</strong> Makanan beku yang sudah dicairkan sebaiknya dihabiskan. Membekukan ulang dapat menurunkan kualitas dan meningkatkan risiko.</p>
  <p><strong>Intinya:</strong> Pencegahan keracunan makanan bergantung pada kebersihan alat, pemanasan cukup, dan penyimpanan yang benar.</p>
</section>`],
  ['2018-045', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Puding.</strong></p>
  <p>Untuk pengguna dengan gangguan menelan, makanan yang memiliki tekstur lembut dan sedikit kental lebih mudah ditelan. Jelly dan puding termasuk contoh makanan yang sesuai.</p>
  <p><strong>Pilihan 1, 4, dan 5 salah:</strong> Jus lemon, susu, dan teh terlalu cair. Cairan encer dapat masuk cepat ke saluran napas. Jika diberikan, biasanya perlu ditambahkan pengental.</p>
  <p><strong>Pilihan 2 salah:</strong> Dango mirip dengan makanan kenyal seperti mochi, sulit ditelan, dan mudah tersangkut di tenggorokan.</p>
  <p><strong>Intinya:</strong> Pada gangguan menelan, pilih tekstur yang mudah dikontrol di mulut dan tidak mudah masuk ke saluran napas.</p>
</section>`],
  ['2018-046', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Jika menemukan kemerahan di area sakrum pengguna yang tirah baring, konsultasikan kepada perawat.</strong></p>
  <p>Kemerahan pada sakrum bisa menjadi tanda awal luka tekan atau褥瘡. Kondisi ini perlu segera dilaporkan kepada perawat agar pencegahan dan penanganan yang tepat dapat dilakukan.</p>
  <p><strong>Pilihan 1 salah:</strong> Evaluasi fungsi menelan sebaiknya dilaporkan lebih dulu kepada perawat atau dikonsultasikan dengan ahli terapi wicara. 作業療法士 bukan spesialis utama untuk menelan.</p>
  <p><strong>Pilihan 3 salah:</strong> Penurunan berat badan berkelanjutan lebih tepat dikonsultasikan kepada perawat atau ahli gizi, bukan social worker.</p>
  <p><strong>Pilihan 4 salah:</strong> Masalah postur saat makan di kursi roda lebih terkait dengan ahli terapi fisik atau okupasi daripada ahli terapi wicara.</p>
  <p><strong>Pilihan 5 salah:</strong> Isi makanan untuk pengguna dengan kesulitan menelan lebih tepat dikonsultasikan kepada ahli gizi daripada dental hygienist.</p>
  <p><strong>Intinya:</strong> Pilih profesi yang sesuai dengan masalahnya. Kemerahan kulit dan risiko luka tekan harus cepat dikonsultasikan kepada perawat.</p>
</section>`],
  ['2018-047', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Bagian E.</strong></p>
  <p>Pada diabetes, aliran darah perifer mudah terganggu, sehingga masalah sering muncul di area kaki. Luka kecil atau infeksi pada kaki bisa memburuk dan berisiko menyebabkan nekrosis.</p>
  <p>Karena itu, saat mandi,介護福祉職 perlu memperhatikan kondisi kulit kaki dengan teliti. Tujuannya adalah menemukan kelainan sejak dini.</p>
  <p><strong>Intinya:</strong> Pada pengguna dengan diabetes, kaki adalah bagian yang harus sangat diperhatikan karena luka kecil dapat berkembang menjadi masalah serius.</p>
</section>`],
  ['2018-048', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Pada perempuan, bersihkan dari perineum ke arah anus.</strong></p>
  <p>Pembersihan dilakukan dari depan ke belakang, yaitu dari perineum menuju anus. Tujuannya agar bakteri dari tinja tidak berpindah ke area perineum atau saluran kemih.</p>
  <p><strong>Pilihan 1 salah:</strong> Walaupun tidak ada buang air besar, area bokong dan genital tetap perlu dibersihkan untuk menjaga kebersihan.</p>
  <p><strong>Pilihan 3 salah:</strong> Walaupun pengguna tidak meminta, pembersihan tetap perlu dilakukan dari sudut pandang kebersihan dan pencegahan infeksi.</p>
  <p><strong>Pilihan 4 salah:</strong> Tidak ada alasan bahwa laki-laki boleh lebih jarang dibersihkan daripada perempuan.</p>
  <p><strong>Pilihan 5 salah:</strong> Walaupun mandi dilakukan dua kali seminggu, pembersihan area genital tetap perlu dilakukan setiap hari.</p>
  <p><strong>Intinya:</strong> Perawatan area genital harus menjaga kebersihan, mencegah infeksi, dan dilakukan dengan arah yang benar.</p>
</section>`],
  ['2018-049', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Duduk di toilet dengan telapak kaki menapak lantai dan tubuh condong ke depan efektif untuk meningkatkan tekanan perut.</strong></p>
  <p>Posisi telapak kaki menapak dan tubuh sedikit condong ke depan membuat pengguna lebih mudah memberi tekanan pada perut. Ini membantu proses buang air besar.</p>
  <p><strong>Pilihan 1 salah:</strong> Refleks gastro-kolon terjadi ketika makanan masuk ke lambung lalu gerakan usus besar meningkat dan menimbulkan rasa ingin BAB. Berjalan ke toilet bukan pemicu utama refleks ini.</p>
  <p><strong>Pilihan 2 salah:</strong> Berbaring setelah makan tidak berkaitan langsung dengan peningkatan gerakan peristaltik usus.</p>
  <p><strong>Pilihan 3 salah:</strong> Tidak tepat menahan pengguna sampai 30 menit setelah ingin BAB. Saat ada rasa ingin BAB, segera arahkan ke toilet.</p>
  <p><strong>Pilihan 4 salah:</strong> Pijat perut mengikuti arah gerak usus: kolon asendens, kolon transversum, lalu kolon desendens.</p>
  <p><strong>Intinya:</strong> Bantuan eliminasi harus memanfaatkan posisi tubuh yang memudahkan tekanan perut dan mengikuti mekanisme alami usus.</p>
</section>`],
  ['2018-050', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengarahkan ke toilet setelah sarapan.</strong></p>
  <p>Konstipasi rektal terjadi ketika ritme buang air besar terganggu. Walaupun tinja sudah sampai di rektum, rasa ingin BAB tidak muncul dengan baik. Mengajak ke toilet setelah sarapan membantu membentuk kembali ritme BAB.</p>
  <p><strong>Pilihan 1 salah:</strong> Berdiri tepat di samping pengguna saat BAB tidak menjaga privasi.</p>
  <p><strong>Pilihan 2 salah:</strong> Menganjurkan obat pencahar yang dijual bebas setiap hari tanpa instruksi dokter dapat memperburuk kondisi.</p>
  <p><strong>Pilihan 3 salah:</strong> Aktivitas justru membantu gerakan peristaltik usus dan dapat mencegah konstipasi. Membatasi aktivitas tidak tepat.</p>
  <p><strong>Pilihan 5 salah:</strong> Serat makanan bermanfaat untuk konstipasi, sehingga tidak tepat untuk dibatasi tanpa alasan medis.</p>
  <p><strong>Intinya:</strong> Pada konstipasi rektal, membentuk kebiasaan BAB secara teratur, terutama setelah makan, adalah bantuan yang penting.</p>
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
console.log(`Updated ${updated} explanations for 2018 batch 041-050.`);
