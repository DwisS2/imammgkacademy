import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2015-041', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Waktu hidup atau生活時間 memiliki pola khas pada setiap orang.</strong></p>
  <p>生活 bukan hanya makan, buang air, dan tidur.</p>
  <p>Setiap orang memiliki ritme harian, kebiasaan, cara menghabiskan waktu, dan prioritas sendiri.</p>
  <p>Karena itu,生活時間 bersifat individual.</p>
  <p>Pilihan 1 salah karena makan, eliminasi, dan tidur lebih dekat dengan unsur kesehatan dasar.生活 secara luas mencakup衣・食・住 dan aktivitas sehari-hari.</p>
  <p>Pilihan 2 salah karena生活空間 bukan hanya ruang tamu dan kamar tidur, tetapi seluruh lingkungan tempat hidup seperti toilet, kamar mandi, dapur, koridor, dan area sekitar rumah.</p>
  <p>Pilihan 3 salah karena生活圏 berubah menurut life stage. Anak sekolah, pekerja, dan lansia memiliki area kehidupan yang berbeda.</p>
  <p>Pilihan 4 salah karena gaya hidup lansia tidak seragam. Ada perbedaan kebiasaan, nilai, minat, dan riwayat hidup.</p>
</section>`],
  ['2015-042', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memperkuat dasar dinding untuk memasang handrail.</strong></p>
  <p>Dalam介護保険,住宅改修 yang mendapat給付 meliputi pemasangan handrail, menghilangkan perbedaan tinggi lantai, mengganti bahan lantai agar tidak licin, mengganti pintu menjadi lebih mudah dibuka, mengganti toilet menjadi toilet duduk, dan pekerjaan tambahan yang diperlukan untuk perbaikan tersebut.</p>
  <p>Memperkuat dasar dinding agar handrail dapat dipasang termasuk pekerjaan tambahan yang diperlukan untuk pemasangan handrail.</p>
  <p>Pilihan 1 salah karena menambah toilet baru adalah pembangunan tambahan, bukan住宅改修対象 standar.</p>
  <p>Pilihan 2 salah karena memasang lift tangga tidak termasuk住宅改修給付.</p>
  <p>Pilihan 4 salah karena menaruhすのこ di kamar mandi lebih dekat ke penggunaan perlengkapan, bukan renovasi住宅改修.</p>
  <p>Pilihan 5 salah karena memasang pemanas kamar mandi tidak termasuk kategori住宅改修介護保険.</p>
</section>`],
  ['2015-043', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Pencahayaan toilet dibuat lebih terang daripada kamar tidur saat tidur.</strong></p>
  <p>Toilet perlu cukup terang agar pengguna dapat melihat lantai, toilet, pegangan, dan arah gerak dengan aman.</p>
  <p>Jika toilet terlalu gelap pada malam hari, risiko salah langkah dan jatuh meningkat.</p>
  <p>Pilihan 2 salah karena ruang介助 untuk toilet duduk lebih penting disediakan di depan atau samping, bukan terutama di belakang toilet.</p>
  <p>Pilihan 3 salah karena pintu toilet lebih aman membuka ke luar. Jika pengguna jatuh di dalam toilet, pintu yang membuka ke dalam bisa terhalang tubuh.</p>
  <p>Pilihan 4 salah karena diameter handrail biasanya sekitar 35 mm, bukan 50 mm.</p>
  <p>Pilihan 5 salah karena vertical handrail dipasang di sisi depan toilet duduk agar mudah digenggam saat duduk dan berdiri.</p>
</section>`],
  ['2015-044', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menempelkan electric shaver tegak lurus terhadap kulit.</strong></p>
  <p>Saat memakai electric shaver, alat ditempelkan ringan dan tegak lurus pada kulit agar rambut masuk ke kepala pencukur dengan baik.</p>
  <p>Pilihan 1 adalah cara yang cocok untuk pisau cukur manual seperti T-shaped razor, bukan electric shaver. Jika jenggot terlalu lembap, electric shaver justru bisa kurang efektif.</p>
  <p>Pilihan 2 salah karena menekan terlalu kuat dapat melukai kulit.</p>
  <p>Pilihan 4 salah karena electric shaver biasanya digerakkan melawan arah tumbuh jenggot agar rambut masuk ke alat.</p>
  <p>Pilihan 5 salah karena pada bagian melengkung seperti bawah dagu, kulit sebaiknya direnggangkan, bukan dikumpulkan.</p>
</section>`],
  ['2015-045', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Jika bisa berkumur, lakukan kumur sebelum brushing.</strong></p>
  <p>Sebelum menyikat gigi, kumur membantu melembapkan mulut dan mengeluarkan sisa makanan yang mudah lepas.</p>
  <p>Ini membuat oral care lebih mudah dan aman.</p>
  <p>Pilihan 1 salah karena oral care dengan posisi telentang meningkatkan risiko aspirasi saliva, air, atau sisa makanan. Lebih baik posisi duduk, semi-sitting, atau miring jika perlu.</p>
  <p>Pilihan 2 salah karena full denture biasanya dilepas dari bawah dulu, lalu atas. Saat memasang, urutannya atas dulu lalu bawah.</p>
  <p>Pilihan 3 salah karena sikat gigi untuk介護 sebaiknya kepala kecil dan bulu lembut agar mudah mencapai area sempit dan tidak melukai mulut.</p>
  <p>Pilihan 5 salah karena舌苔 tidak perlu dipaksa hilang seluruhnya setiap kali. Membersihkan terlalu kuat dapat melukai lidah.</p>
</section>`],
  ['2015-046', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menopang lutut kanan pengguna saat membantu berdiri.</strong></p>
  <p>Pengguna memiliki right hemiplegia atau右片麻痺, sehingga sisi kanan adalah sisi麻痺側.</p>
  <p>Saat berdiri, lutut sisi麻痺 dapat tertekuk tiba-tiba atau tidak stabil.</p>
  <p>Karena itu,介護福祉職 membantu dengan memperhatikan dan menopang lutut kanan agar tidak knee buckling.</p>
  <p>Pilihan 2 salah karena mengabduksi tungkai麻痺側 dapat membuat posisi semakin tidak stabil.</p>
  <p>Pilihan 3 salah karena saat berdiri orang perlu sedikit condong ke depan, bukan menjaga punggung tetap tegak kaku.</p>
  <p>Pilihan 4 salah karena untuk berdiri dari tepi tempat tidur, pengguna duduk agak dangkal agar kaki mudah ditarik ke belakang dan berdiri.</p>
  <p>Pilihan 5 salah karena介助 dasar dilakukan dari患側 atau sisi yang lemah. Pada kasus ini,介護福祉職 berdiri di sisi kanan.</p>
</section>`],
  ['2015-047', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Tidak memutar badan, dan mengarahkan ujung kaki ke arah perpindahan.</strong></p>
  <p>Body mechanics adalah prinsip memakai tubuh secara efisien agar介護 lebih aman dan beban pinggang berkurang.</p>
  <p>Saat membantu bergerak,介護者 sebaiknya tidak memutar pinggang atau badan.</p>
  <p>Arahkan kaki ke arah gerak, lalu pindahkan berat badan dengan seluruh tubuh.</p>
  <p>Pilihan 1 salah karena bidang tumpu atau支持基底面積 lebih stabil jika dibuat lebar.</p>
  <p>Pilihan 3 salah karena sebaiknya memakai otot besar seperti paha dan badan, bukan mengandalkan jari atau lengan kecil.</p>
  <p>Pilihan 4 salah karena pusat gravitasi介護者 sebaiknya dibuat rendah agar stabil.</p>
  <p>Pilihan 5 salah karena saat menggeser tubuh pengguna secara horizontal di atas tempat tidur, luas kontak dibuat lebih kecil atau memakai alat bantu agar gesekan berkurang.</p>
</section>`],
  ['2015-048', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Bagian C, yaitu sekitar siku/lengan介護者.</strong></p>
  <p>Dalam歩行介助 untuk pengguna dengan gangguan penglihatan, pengguna biasanya memegang siku atau lengan介護者.</p>
  <p>介護者 berjalan setengah langkah di depan, sehingga pengguna dapat merasakan arah dan perubahan gerakan dari lengan介護者.</p>
  <p>Jika ada perbedaan tinggi badan, memegang siku sering lebih mudah daripada memegang bahu.</p>
  <p>介護者 juga sebaiknya berada di sisi yang lebih aman, misalnya sisi jalan raya saat berjalan di luar.</p>
  <p>Memegang bagian tubuh yang terlalu jauh, terlalu tinggi, atau tidak stabil membuat pengguna sulit membaca gerakan介護者 dan meningkatkan risiko tersandung.</p>
</section>`],
  ['2015-049', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menawarkan jelly sebagai camilan.</strong></p>
  <p>Lさん hampir tidak makan, asupan cairan selain makan hanya 200 sampai 300 ml per hari, urine sedikit dan kuning pekat.</p>
  <p>Kulit di punggung tangan juga tetap terangkat setelah dicubit. Ini adalah tanda dehidrasi.</p>
  <p>Karena ada riwayat aspiration pneumonia, pemberian cairan perlu mempertimbangkan keamanan menelan.</p>
  <p>Jelly dapat membantu menambah cairan dengan bentuk yang lebih mudah ditelan daripada air biasa untuk sebagian orang dengan risiko disfagia.</p>
  <p>Pilihan 1 salah karena jalan-jalan dapat membuat berkeringat dan memperburuk dehidrasi.</p>
  <p>Pilihan 2 salah karena mandi juga dapat meningkatkan kehilangan cairan dan membebani tubuh.</p>
  <p>Pilihan 3 salah karena kopi memiliki efek diuretik dan tidak cocok sebagai pilihan utama rehidrasi.</p>
  <p>Pilihan 5 salah karena menghentikan makan tidak menyelesaikan dehidrasi dan dapat menurunkan fungsi menelan serta nutrisi.</p>
</section>`],
  ['2015-050', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Untuk orang dengan gangguan penglihatan, jelaskan dengan clock position.</strong></p>
  <p>Clock position adalah cara menjelaskan posisi makanan seperti angka pada jam.</p>
  <p>Contohnya, "nasi ada di arah jam 7", "teh ada di arah jam 10", atau "lauk ada di arah jam 3".</p>
  <p>Cara ini membantu orang dengan gangguan penglihatan memahami posisi makanan di piring dan meja.</p>
  <p>Pilihan 1 salah karena saat makan kepala tidak boleh diekstensikan ke belakang. Posisi sedikit menunduk atau agak condong ke depan lebih aman untuk mencegah aspirasi.</p>
  <p>Pilihan 3 salah karena makanan untuk orang dengan disfagia tidak harus suhu tubuh. Sajikan pada suhu yang cocok untuk makanan dan aman dimakan.</p>
  <p>Pilihan 4 salah karena orang dengan dysarthria perlu fokus saat makan; percakapan banyak saat makan bisa mengganggu konsentrasi dan keamanan.</p>
  <p>Pilihan 5 salah karena orang dengan demensia tidak perlu diberi menu favorit yang sama terus-menerus. Tetap perlu variasi, nutrisi, dan stimulasi yang sesuai.</p>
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
console.log(`Updated ${updated} explanations for 2015 batch 041-050.`);
