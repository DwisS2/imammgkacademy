import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2017-031', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Nama dan alamat pengguna dibuat anonim.</strong></p>
  <p>Saat melaporkan kasus berdasarkan catatan介護 dalam pertemuan studi kasus multidisiplin di komunitas, semua informasi yang dapat mengidentifikasi pengguna, keluarga, atau pihak terkait harus dianonimkan.</p>
  <p><strong>Pilihan 1 salah:</strong> Informasi keluarga juga harus dianonimkan jika dapat mengarah pada identitas pengguna.</p>
  <p><strong>Pilihan 2 salah:</strong> Suara dan video pengguna tidak boleh digunakan tanpa persetujuan.</p>
  <p><strong>Pilihan 4 salah:</strong> Data catatan介護 tidak boleh dikirim lewat email tanpa anonimisasi dan pengamanan.</p>
  <p><strong>Pilihan 5 salah:</strong> Data harus disimpan dengan password agar tidak bisa diubah sembarang orang.</p>
  <p><strong>Intinya:</strong> Dalam studi kasus, lindungi privasi dengan anonimisasi dan kontrol akses data.</p>
</section>`],
  ['2017-032', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Dicatat terpisah dari accident report.</strong></p>
  <p>ヒヤリ・ハット adalah kejadian hampir celaka, sedangkan accident report adalah laporan saat kecelakaan benar-benar terjadi. Keduanya harus dicatat terpisah karena fungsi dan kewajiban pelaporannya berbeda.</p>
  <p><strong>Pilihan 1 salah:</strong> Walaupun sudah dilaporkan lisan, tetap perlu ditulis dalam laporan.</p>
  <p><strong>Pilihan 2 salah:</strong> Tujuanヒヤリ・ハット bukan mencari siapa yang salah, tetapi mencegah kecelakaan.</p>
  <p><strong>Pilihan 3 salah:</strong> Jika sudah terjadi kecelakaan, itu dicatat sebagai accident report, bukanヒヤリ・ハット.</p>
  <p><strong>Pilihan 4 salah:</strong> Informasi perlu dibagikan kepada staf terkait agar semua bisa mencegah kecelakaan serupa.</p>
  <p><strong>Intinya:</strong> ヒヤリ・ハット adalah alat belajar organisasi untuk mencegah事故, bukan alat menyalahkan petugas.</p>
</section>`],
  ['2017-033', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. "Mari kita buat dan makan bersama."</strong></p>
  <p>Jさん kemungkinan tidak makan karena tidak yakin makanan di meja itu miliknya. Setelah dijelaskan bahwa makanan itu untuk Jさん, ajakan melakukan bersama dapat memberi rasa aman dan membangun kepercayaan.</p>
  <p><strong>Pilihan 1 salah:</strong> "Kenapa tidak makan?" terdengar menyalahkan dan bisa membuat Jさん tidak nyaman.</p>
  <p><strong>Pilihan 2 salah:</strong> "Harus makan" adalah tekanan, bukan dukungan yang menenangkan.</p>
  <p><strong>Pilihan 3 salah:</strong> Memaksa makan walaupun tidak ingin tidak tepat.</p>
  <p><strong>Pilihan 5 salah:</strong> Menasihati makan tiga kali sehari terlalu umum dan tidak menyelesaikan kecemasan Jさん saat itu.</p>
  <p><strong>Intinya:</strong> Pada demensia ringan, lakukan bersama dan beri rasa aman, bukan menegur atau memaksa.</p>
</section>`],
  ['2017-034', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Kホームヘルパー melaporkan kondisi dukungan dan meminta pendapat peserta.</strong></p>
  <p>Care conference bertujuan berbagi informasi dan membahas cara menyelesaikan masalah. Karena itu, petugas perlu melaporkan situasi dukungan secara objektif lalu meminta pendapat peserta lain.</p>
  <p><strong>Pilihan 1 salah:</strong> Kesan pribadi bersifat subjektif. Yang utama adalah laporan kondisi dan fakta dukungan.</p>
  <p><strong>Pilihan 3 salah:</strong> Langsung membahas waktu masuk fasilitas terlalu cepat dan tidak sesuai masalah saat ini.</p>
  <p><strong>Pilihan 4 salah:</strong> Notulen tetap harus dibuat walaupun semua pihak hadir, agar hasil dapat ditinjau kembali.</p>
  <p><strong>Pilihan 5 salah:</strong> Peserta yang keluar di tengah rapat sebaiknya menerima hasil secara tertulis, bukan hanya lisan.</p>
  <p><strong>Intinya:</strong> Care conference harus objektif, terdokumentasi, dan digunakan untuk membahas dukungan bersama.</p>
</section>`],
  ['2017-035', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mendukung self-choice dan self-determination.</strong></p>
  <p>Dalam介護福祉,自立支援 bukan hanya membuat tubuh bisa mandiri. Ini juga berarti menghargai kemandirian mental, subjektivitas, pilihan, dan keinginan orang tersebut.</p>
  <p><strong>Pilihan 1 salah:</strong> Sasaran自立支援 tidak ditentukan hanya untuk要介護3 ke atas.</p>
  <p><strong>Pilihan 2 salah:</strong> Orang yang sulit menyatakan keinginan tetap perlu didukung dengan membaca dan memahami kehendaknya.</p>
  <p><strong>Pilihan 3 salah:</strong> Pemulihan ADL adalah salah satu bagian, tetapi bukan seluruh makna自立支援.</p>
  <p><strong>Pilihan 4 salah:</strong> Kemandirian ekonomi berbeda dari自立支援 dalam konteks介護.</p>
  <p><strong>Intinya:</strong> 自立支援 berarti mendukung orang menentukan dan menjalani hidupnya sendiri sejauh mungkin.</p>
</section>`],
  ['2017-036', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Gunakan keset pintu dan keset kamar mandi yang memiliki anti-slip.</strong></p>
  <p>Keset mudah bergeser saat diinjak dan dapat menyebabkan jatuh. Menggunakan keset dengan anti-slip membantu mengurangi risiko terpeleset di dalam rumah.</p>
  <p><strong>Pilihan 1 salah:</strong> Lampu yang sumber cahayanya terlihat langsung dapat menyilaukan dan berbahaya, terutama saat bangun malam.</p>
  <p><strong>Pilihan 2 salah:</strong> Kabel tidak boleh berada di jalur jalan karena bisa tersandung.</p>
  <p><strong>Pilihan 4 salah:</strong> Mengurangi pergerakan di dalam rumah berarti membatasi aktivitas pengguna dan tidak tepat sebagai pencegahan utama.</p>
  <p><strong>Pilihan 5 salah:</strong> Sandal rumah mudah lepas dan meningkatkan risiko jatuh.</p>
  <p><strong>Intinya:</strong> Pencegahan jatuh dilakukan dengan menghilangkan sumber tersandung dan licin, bukan membatasi gerak pengguna.</p>
</section>`],
  ['2017-037', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Handrail vertikal di dinding sisi sehat, 20-30 cm di depan ujung toilet.</strong></p>
  <p>Saat berdiri dari toilet, pusat berat badan harus dipindahkan ke depan. Karena itu, pegangan perlu berada di depan toilet. Pada hemiplegia, tangan sisi sehat lebih mampu memegang kuat, sehingga handrail dipasang di sisi sehat.</p>
  <p><strong>Pilihan 1 salah:</strong> Jika handrail berada di belakang, pengguna sulit memindahkan berat badan ke depan.</p>
  <p><strong>Pilihan 3 salah:</strong> Selain di belakang, juga berada di sisi sakit sehingga tidak efektif.</p>
  <p><strong>Pilihan 4 salah:</strong> Walaupun di depan, posisinya di sisi sakit sehingga sulit digunakan.</p>
  <p><strong>Pilihan 5 salah:</strong> Handrail sederhana seperti sandaran tangan di sekitar toilet kurang membantu pemindahan berat badan ke depan dan bisa berbahaya.</p>
  <p><strong>Intinya:</strong> Untuk berdiri dari toilet: pegangan vertikal, di depan, pada sisi sehat.</p>
</section>`],
  ['2017-038', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Membuka jendela A dan D.</strong></p>
  <p>Ventilasi efektif terjadi ketika udara dapat mengalir lurus dari satu sisi ke sisi lain. Membuka dua jendela yang menciptakan jalur aliran udara langsung membuat pertukaran udara lebih baik.</p>
  <p><strong>Pilihan lain salah:</strong> Membuka satu jendela saja atau jendela yang tidak membentuk jalur aliran udara yang baik membuat ventilasi kurang efektif.</p>
  <p><strong>Intinya:</strong> Ventilasi yang baik membutuhkan jalur masuk dan keluar udara, bukan hanya membuka satu lubang.</p>
</section>`],
  ['2017-039', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Potong kuku dengan menyisakan bagian putih sekitar 1 mm.</strong></p>
  <p>Kuku tidak boleh dipotong terlalu dalam. Menyisakan bagian putih sekitar 1 mm membantu mencegah luka, nyeri, dan infeksi akibat deep cutting.</p>
  <p><strong>Pilihan 1 salah:</strong> Kuku lebih mudah dipotong saat agak lunak, misalnya setelah mandi, bukan saat sangat kering.</p>
  <p><strong>Pilihan 2 salah:</strong> Jika kulit sekitar kuku bengkak atau luka, jangan memaksakan pemotongan kuku. Perlu perhatian medis atau konsultasi.</p>
  <p><strong>Pilihan 3 salah:</strong> Jangan memegang pergelangan dengan keras. Pegang lembut sambil memberi penjelasan.</p>
  <p><strong>Pilihan 5 salah:</strong> Kikir kuku digunakan dari tepi menuju tengah dengan arah tetap, bukan dari tengah ke tepi.</p>
  <p><strong>Intinya:</strong> Potong kuku dengan aman: jangan terlalu pendek, lakukan saat kuku lunak, dan perhatikan kondisi kulit.</p>
</section>`],
  ['2017-040', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Gigi palsu lengkap rahang atas dilepas dengan menurunkan bagian belakangnya.</strong></p>
  <p>Untuk melepas complete denture rahang atas, bagian belakang gigi palsu diturunkan terlebih dahulu agar segel atau hisapannya lepas dengan aman.</p>
  <p><strong>Pilihan 2 salah:</strong> Saat membersihkan, aman dilakukan di atas baskom atau wastafel yang berisi air agar tidak pecah jika jatuh, bukan menyikat di dalam bowl berisi air.</p>
  <p><strong>Pilihan 3 salah:</strong> Untuk menyikat gigi palsu, gunakan sikat khusus gigi palsu, bukan sikat gigi biasa yang lunak sebagai prinsip utama.</p>
  <p><strong>Pilihan 4 salah:</strong> Gigi palsu bisa berubah bentuk jika kering. Seluruh gigi palsu harus terendam air saat disimpan.</p>
  <p><strong>Pilihan 5 salah:</strong> Saat memasang complete denture, masukkan dengan gerakan memutar agar tidak membebani sudut mulut.</p>
  <p><strong>Intinya:</strong> Gigi palsu harus dilepas, dibersihkan, dipasang, dan disimpan dengan cara yang mencegah luka dan kerusakan.</p>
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
console.log(`Updated ${updated} explanations for 2017 batch 031-040.`);
