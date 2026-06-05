import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2017-111', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Jika kecepatan pemberian nutrisi terlalu cepat, dapat terjadi diare.</strong></p>
  <p>Pada tube feeding, diare dapat terjadi karena kecepatan pemberian nutrisi terlalu cepat atau suhu nutrisi tidak sesuai.</p>
  <p>Pilihan 1 salah karena nutrisi diserap melalui saluran pencernaan, bukan hanya dari lambung.</p>
  <p>Pilihan 3 salah karena tube feeding dapat mengurangi sekresi air liur dan penggunaan mulut, sehingga bakteri rongga mulut justru bisa meningkat jika oral care kurang.</p>
  <p>Pilihan 4 salah karena aspirasi tetap dapat terjadi, terutama jika posisi tubuh tidak tepat.</p>
  <p>Pilihan 5 salah karena refluks nutrisi ke esofagus dapat terjadi akibat posisi tubuh, ukuran tube, atau kondisi pengguna.</p>
</section>`],
  ['2017-112', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Tidak melakukan pemberian nutrisi dan melaporkan kondisi kepada perawat.</strong></p>
  <p>Tube nasogastrik terlihat terlepas 10 cm dari posisi semula.</p>
  <p>Jika posisi tube berubah, ada risiko ujung tube tidak lagi berada di lambung.</p>
  <p>介護福祉士 tidak boleh memasukkan ulang atau memperbaiki posisi tube nasogastrik sendiri karena itu merupakan tindakan medis.</p>
  <p>Karena itu, nutrisi tidak boleh langsung diberikan.</p>
  <p>Tindakan yang benar adalah menghentikan pemberian nutrisi dan segera melaporkan kepada perawat atau tenaga medis.</p>
</section>`],
  ['2017-113', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Melakukan cuci tangan dan disinfeksi tangan.</strong></p>
  <p>Jさん adalah carrier MRSA, tetapi tidak sedang mengalami infeksi aktif.</p>
  <p>Staphylococcus aureus tidak perlu ditakuti secara berlebihan dalam kehidupan sehari-hari jika daya tahan orang di sekitar baik.</p>
  <p>Yang paling penting adalah melakukan pencegahan infeksi dasar, yaitu cuci tangan dan disinfeksi tangan.</p>
  <p>Pilihan 1, 3, 4, dan 5 terlalu berlebihan untuk situasi kehidupan sehari-hari di rumah.</p>
  <p>Piring tidak perlu dipisah khusus, pakaian tidak perlu dicuci terpisah, dan caregiver tidak perlu selalu memakai disposable gown.</p>
  <p>Portable toilet juga tidak perlu didisinfeksi dengan larutan natrium hipoklorit 10%, karena itu terlalu kuat dan tidak sesuai untuk penggunaan biasa.</p>
</section>`],
  ['2017-114', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Inkontinensia fungsional.</strong></p>
  <p>Jさん masih merasakan ingin buang air kecil, dan frekuensi urinenya normal.</p>
  <p>Masalahnya adalah ia memiliki hemiplegia kiri, butuh waktu untuk berdiri dan menaik-turunkan celana, sehingga kadang tidak sempat ke toilet.</p>
  <p>Ini disebut機能性尿失禁, yaitu inkontinensia karena hambatan fungsi tubuh atau kondisi lingkungan, bukan karena organ kemihnya rusak.</p>
  <p>溢流性尿失禁 adalah urine menumpuk karena sulit keluar, lalu bocor sedikit-sedikit.</p>
  <p>腹圧性尿失禁 terjadi saat tekanan perut naik, misalnya batuk atau bersin.</p>
  <p>反射性尿失禁 terjadi karena gangguan saraf pusat dan urine keluar tanpa kehendak.</p>
  <p>切迫性尿失禁 terjadi karena dorongan kuat untuk buang air kecil dan tidak dapat ditahan.</p>
</section>`],
  ['2017-115', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 小規模多機能型居宅介護.</strong></p>
  <p>Istri Jさん ingin layanan yang dapat digunakan untuk datang ke tempat layanan, menginap sementara, dan juga mendapat kunjungan ke rumah saat kondisi istri kurang baik.</p>
  <p>小規模多機能型居宅介護 menggabungkan layanan通い,泊まり, dan訪問 dalam satu sistem.</p>
  <p>Karena kebutuhannya tidak hanya satu jenis bantuan, layanan ini paling sesuai.</p>
  <p>Day service hanya menyediakan layanan datang harian.</p>
  <p>Short stay hanya menyediakan menginap sementara.</p>
  <p>Pilihan 4 dan 5 adalah layanan berbasis tempat tinggal atau fasilitas, sehingga tidak sesuai dengan keinginan untuk tetap mendukung kehidupan di rumah.</p>
</section>`],
  ['2017-116', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mengamati kondisi seluruh tubuh.</strong></p>
  <p>Kさん dengan demensia berulang kali mengatakan sakit sambil memukul kakinya dan duduk di lantai.</p>
  <p>Karena ia sulit menjelaskan kondisi secara rinci, petugas harus terlebih dahulu mengamati seluruh tubuh untuk mencari tanda cedera, penyakit, atau perubahan kondisi.</p>
  <p>Pilihan 1 kurang tepat karena dengan tingkat demensia Kさん, pertanyaan rinci mungkin sulit dijawab.</p>
  <p>Pilihan 3 terlalu terbatas karena fokusnya menjadi mual, padahal keluhan utama adalah nyeri.</p>
  <p>Pilihan 4 salah karena menempelkan plester tanpa mengetahui penyebab nyeri tidak tepat.</p>
  <p>Pilihan 5 juga belum tepat sebagai langkah pertama. Sebelum hanya meminta istirahat, penyebab nyeri dan kemungkinan keadaan darurat harus dinilai.</p>
</section>`],
  ['2017-117', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mandi shower dengan air hangat suam-suam kuku.</strong></p>
  <p>Kさん didiagnosis herpes zoster dan terdapat ruam merah dengan lepuh dari leher kanan sampai punggung.</p>
  <p>Untuk menjaga kebersihan tubuh, cara yang dipilih harus tidak memberi beban atau iritasi pada area yang sakit.</p>
  <p>Shower dengan air hangat suam-suam kuku adalah pilihan yang relatif lembut dan membantu menjaga kebersihan.</p>
  <p>Pilihan 1 salah karena air dingin bisa membuat tidak nyaman dan mendinginkan tubuh.</p>
  <p>Pilihan 2 salah karena dry rubbing dapat menggesek dan melukai area ruam.</p>
  <p>Pilihan 4 salah karena air panas dapat memperburuk nyeri dan iritasi.</p>
  <p>Pilihan 5 salah karena alkohol terlalu merangsang dan dapat memperburuk area yang terkena.</p>
</section>`],
  ['2017-118', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Membicarakan masa ketika ia bekerja.</strong></p>
  <p>Kさん keluar kamar dengan cemas dan mengatakan harus pergi bekerja.</p>
  <p>Jika petugas langsung menyangkal seperti “perusahaan libur” atau “tidak akan dimarahi”, kecemasan dan kegelisahannya bisa bertambah.</p>
  <p>Pada orang dengan demensia yang sedang gelisah, lebih tepat menerima dunia yang sedang ia rasakan dan mengajak bicara dengan tema yang dekat dengan ingatannya.</p>
  <p>Membicarakan masa ketika ia bekerja dapat membuat Kさん merasa dipahami dan perlahan tenang.</p>
  <p>Menyuruh cepat tidur juga tidak tepat karena hanya menekan perilakunya.</p>
  <p>Membicarakan anaknya tidak menjadi pilihan terbaik karena dalam kasus disebutkan ia sudah tidak mengenali anaknya.</p>
</section>`],
  ['2017-119', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Pressure ulcer atau褥瘡.</strong></p>
  <p>Lさん mengalami tetraplegia dan menghabiskan banyak waktu di tempat tidur.</p>
  <p>Ia juga duduk di reclining wheelchair saat dibantu介護福祉職.</p>
  <p>Karena ia sulit mengubah posisi tubuh sendiri, tekanan pada area seperti bokong, punggung bawah, dan pinggang dapat berlangsung lama.</p>
  <p>Kondisi ini meningkatkan risiko褥瘡 atau luka tekan.</p>
  <p>Pilihan 1 kurang tepat karena epilepsi berasal dari aktivitas listrik berlebihan di otak besar, sedangkan kasus ini adalah cedera medula servikal.</p>
  <p>Pilihan 2 dan 4 adalah gejala Parkinson, bukan kondisi yang paling mungkin dari kasus ini.</p>
  <p>Pilihan 3 tidak tepat karena tidak ada tanda gangguan artikulasi, dan tidak disebutkan kondisi yang membuatnya tiba-tiba muncul.</p>
</section>`],
  ['2017-120', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Merebahkan sandaran punggung.</strong></p>
  <p>Lさん sering berada di tempat tidur. Ketika tiba-tiba duduk di kursi roda, darah dapat turun ke bagian bawah tubuh dan aliran darah ke otak berkurang.</p>
  <p>Ini dapat menyebabkan起立性低血圧, yaitu tekanan darah turun saat posisi tubuh berubah menjadi duduk atau berdiri.</p>
  <p>Tindakan paling tepat adalah merebahkan sandaran punggung agar posisi tubuh lebih mendatar dan aliran darah ke otak membaik.</p>
  <p>Mendinginkan kepala, mengukur suhu, atau mengatur pakaian bukan prioritas utama untuk masalah tekanan darah karena perubahan posisi.</p>
  <p>Memindahkan ke tempat tidur mungkin diperlukan jika tidak membaik, tetapi respons langsung yang paling tepat pada reclining wheelchair adalah menurunkan sandaran.</p>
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
console.log(`Updated ${updated} explanations for 2017 batch 111-120.`);
