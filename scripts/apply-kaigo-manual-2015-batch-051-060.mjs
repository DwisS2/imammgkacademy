import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2015-051', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Agar mengeras pada suhu ruang.</strong></p>
  <p>Agar adalah bahan pengental/pembeku yang berasal dari rumput laut.</p>
  <p>Ciri penting agar adalah dapat mengeras pada suhu ruang setelah dilarutkan dan didinginkan.</p>
  <p>Pilihan 1 salah karena gelatin sebaiknya direndam dulu dalam air agar mengembang, lalu dilarutkan dengan panas yang sesuai. Air mendidih langsung dapat membuat hasil kurang baik.</p>
  <p>Pilihan 3 salah karena katakuriko atau potato starch dilarutkan dulu dengan air dingin, lalu dimasukkan dan dipanaskan sambil diaduk.</p>
  <p>Pilihan 4 salah karena pectin mengeras dengan bantuan asam dan gula, misalnya pada pembuatan selai buah.</p>
  <p>Pilihan 5 salah karena thickener harus diaduk rata setelah ditambahkan. Jika tidak, bisa menggumpal dan meningkatkan risiko aspirasi.</p>
</section>`],
  ['2015-052', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Orang yang menjalani hemodialisis sebaiknya menghindari mandi segera setelah dialisis.</strong></p>
  <p>Setelah hemodialisis, tubuh bisa lebih mudah lelah, tekanan darah dapat turun, dan kondisi sirkulasi belum stabil.</p>
  <p>Mandi segera setelah dialisis dapat menambah beban tubuh dan meningkatkan risiko pusing atau perubahan kondisi.</p>
  <p>Pilihan 1 salah karena orang dengan pacemaker tertanam tidak otomatis harus hanya shower. Yang penting menghindari air terlalu panas dan mandi terlalu lama sesuai kondisi jantung.</p>
  <p>Pilihan 2 salah karena orang dengan stoma tidak perlu memakai alat khusus agar air tidak masuk. Area stoma justru perlu dijaga bersih.</p>
  <p>Pilihan 3 salah karena orang yang memakai oxygen therapy tetap dapat mandi dengan nasal cannula sesuai instruksi, karena mandi juga membutuhkan energi dan oksigen.</p>
  <p>Pilihan 5 salah karena ascites menunjukkan kemungkinan gangguan organ dan posisi berbaring berendam dapat membebani jantung dan napas. Shower atau half bath lebih ringan jika diizinkan.</p>
</section>`],
  ['2015-053', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Jika melakukan pencucian area genital, gunakan air hangat suam-suam kuku.</strong></p>
  <p>Saat mengganti popok, menjaga kebersihan kulit dan kenyamanan pengguna sangat penting.</p>
  <p>Untuk membersihkan area genital, gunakanぬるま湯 atau air suam-suam kuku agar tidak terlalu panas dan tidak membuat tidak nyaman.</p>
  <p>Pilihan 1 salah karena mengatakan "saya ganti popok" secara langsung di depan pengguna lain dapat melukai rasa malu dan privasi.</p>
  <p>Pilihan 2 salah karena sarung tangan tetap perlu digunakan untuk mencegah infeksi pada pengguna dan介護者.</p>
  <p>Pilihan 4 salah karena tape popok tidak dipasang sejajar; biasanya tape atas diarahkan agak ke bawah dan tape bawah agak ke atas agar pas.</p>
  <p>Pilihan 5 salah karena perut tidak boleh terlalu ketat. Beri ruang kira-kira dua jari agar tidak sesak dan kulit tidak tertekan.</p>
</section>`],
  ['2015-054', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mengajak ke toilet lebih awal.</strong></p>
  <p>機能性尿失禁 terjadi bukan karena kandung kemih atau saluran kemih rusak, tetapi karena orang tidak sempat atau tidak mampu melakukan tindakan toileting tepat waktu.</p>
  <p>Penyebabnya bisa gangguan mobilitas, demensia, pakaian sulit dilepas, atau toilet terlalu jauh.</p>
  <p>Karena itu, tindakan yang sesuai adalah toilet誘導 lebih awal sebelum terjadi失禁.</p>
  <p>Pilihan 1 lebih cocok untuk stress incontinence atau腹圧性尿失禁 karena melatih pelvic floor muscle.</p>
  <p>Pilihan 2 kurang tepat karena pada functional incontinence masalah utama bukan penyakit urologi.</p>
  <p>Pilihan 3 bisa membantu sebagian lingkungan, tetapi hanya mengganti toilet dan menambah washlet bukan solusi utama jika orang tidak sempat sampai toilet.</p>
  <p>Pilihan 4 salah karena indwelling catheter tidak tepat sebagai solusi functional incontinence dan berisiko infeksi.</p>
</section>`],
  ['2015-055', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memastikan kepada Mさん bagaimana ia mulai membeli kimono.</strong></p>
  <p>Anak Mさん mencurigai ibunya menjadi korban悪質商法 karena membeli kimono mahal berkali-kali.</p>
  <p>Namun dalam soal tidak ada keterangan bahwa Mさん mengalami demensia atau tidak mampu mengambil keputusan.</p>
  <p>介護福祉職 tidak boleh langsung menggeledah kamar, menyalahkan, atau membatalkan kontrak tanpa mendengar Mさん.</p>
  <p>Langkah pertama adalah memastikan proses dan alasan Mさん membeli kimono.</p>
  <p>Bisa saja ia tertipu, tetapi bisa juga ia merasa kesepian setelah banyak di rumah dan senang dikunjungi penjual.</p>
  <p>Pilihan 1 salah karena mencari barang di kamar tanpa persetujuan melanggar privasi.</p>
  <p>Pilihan 2 terlalu cepat karena sebelum melihat kontrak, perlu mendengar keinginan dan situasi Mさん.</p>
  <p>Pilihan 4 salah karena menyebutnya pemborosan dapat melukai harga diri dan belum tentu memahami masalah utama.</p>
  <p>Pilihan 5 salah karena menghubungi penjual untuk cooling-off harus berdasarkan kehendak dan prosedur yang tepat, bukan keputusan home helper sendiri.</p>
</section>`],
  ['2015-056', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menyarankan sweater model pullover.</strong></p>
  <p>Untuk orang dengan hemiplegia, pakaian sebaiknya mudah dipakai dan dilepas dengan satu tangan atau dengan gerakan terbatas.</p>
  <p>Sweater model pullover biasanya elastis dan tidak membutuhkan kancing kecil atau tali yang rumit.</p>
  <p>Saat memakai baju, prinsipnya sisi麻痺側 dimasukkan lebih dulu, lalu sisi sehat.</p>
  <p>Pilihan 1 salah karena kancing kecil sulit dipasang dan dilepas oleh orang dengan片麻痺.</p>
  <p>Pilihan 3 salah karena celana dengan股上 dangkal sulit dinaikkan dengan rapi dan dapat membuat bagian dalam terlihat.</p>
  <p>Pilihan 4 salah karena bahan tidak elastis menyulitkan pemakaian dan pelepasan.</p>
  <p>Pilihan 5 salah karena mengikat tali pinggang biasanya membutuhkan dua tangan, sehingga tidak cocok.</p>
</section>`],
  ['2015-057', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Pengeluaran konsumsi melebihi disposable income.</strong></p>
  <p>Soal ini membahas data household survey tahun 2013 untuk single elderly unemployed household.</p>
  <p>Pada kelompok ini, pengeluaran konsumsi lebih besar daripada可処分所得 atau disposable income.</p>
  <p>Artinya, pengeluaran sehari-hari lebih tinggi daripada pendapatan yang dapat digunakan setelah pajak dan iuran.</p>
  <p>Pilihan 1 salah karena sumber pemasukan utama adalah social security benefits seperti public pension, bukan kiriman uang.</p>
  <p>Pilihan 2 salah karena pengeluaran terbesar bukan health medical expense, tetapi makanan.</p>
  <p>Pilihan 3 salah karena pendapatan riil bulanan tidak melebihi 150.000 yen dalam data tersebut.</p>
  <p>Pilihan 5 salah karena non-consumption expenditure seperti pajak dan premi lebih dari 5.000 yen.</p>
</section>`],
  ['2015-058', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menganjurkan olahraga siang hari yang memberikan rasa lelah secukupnya.</strong></p>
  <p>Untuk tidur nyenyak, tubuh perlu ritme siang-malam yang baik.</p>
  <p>Aktivitas fisik ringan sampai sedang pada siang hari membantu tubuh merasa lelah secara sehat dan lebih mudah tidur malam.</p>
  <p>Pilihan 1 salah karena tidur siang lebih dari 1 jam, apalagi sore hari, dapat mengganggu tidur malam. Jika tidur siang, cukup sekitar 20 sampai 30 menit dan sebelum pukul 15.</p>
  <p>Pilihan 2 salah karena tidur terlalu awal dapat membuat sulit tidur atau mudah terbangun di tengah malam.</p>
  <p>Pilihan 4 salah karena mandi air panas sebelum tidur mengaktifkan saraf simpatis dan membuat tubuh lebih terjaga. Air hangat suam-suam kuku lebih baik.</p>
  <p>Pilihan 5 salah karena green tea mengandung kafein, sehingga sebaiknya dihindari beberapa jam sebelum tidur.</p>
</section>`],
  ['2015-059', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Biarkan Aさん makan makanan yang ia sukai.</strong></p>
  <p>Aさん berada pada kondisi kanker paru lanjut, nyeri karena metastasis tulang, dan nafsu makan menurun.</p>
  <p>Ia berharap sebisa mungkin tetap tinggal di rumah.</p>
  <p>Dalam kondisi seperti ini, dukungan makan lebih menekankan kenyamanan dan keinginan本人 daripada memaksa porsi atau menu tertentu.</p>
  <p>Menawarkan makanan yang disukai dapat membantu Aさん tetap menikmati makan sesuai kemampuannya.</p>
  <p>Pilihan 1 salah karena langsung menyarankan rawat inap bertentangan dengan keinginan Aさん tinggal di rumah.</p>
  <p>Pilihan 2 belum perlu karena Aさん masih dapat pergi ke toilet dengan berpegangan.</p>
  <p>Pilihan 3 salah karena nasihat tentang narkotik analgesic harus berdasarkan tenaga medis. Jangan menakut-nakuti keluarga.</p>
  <p>Pilihan 5 salah karena menganjurkan terus berbaring dapat mempercepat penurunan kekuatan dan廃用症候群 jika sebenarnya masih bisa bergerak ringan.</p>
</section>`],
  ['2015-060', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menjaga posisi tubuh yang nyaman.</strong></p>
  <p>Pada masa臨終期, tujuan utama perawatan adalah kenyamanan, ketenangan, dan mengurangi penderitaan.</p>
  <p>Menjaga安楽な体位 membantu mengurangi nyeri, sesak, tekanan pada tubuh, dan rasa tidak nyaman.</p>
  <p>Pilihan 1 kurang tepat karena pencahayaan tidak perlu dibuat tegas siang-malam jika justru mengganggu ketenangan. Lingkungan harus menenangkan.</p>
  <p>Pilihan 2 salah karena mandi rutin dapat membebani tubuh. Jika ada keinginan mandi, perlu disesuaikan dengan kondisi dan konsultasi tenaga medis.</p>
  <p>Pilihan 3 salah karena pada malam hari tetap perlu巡回 untuk memantau perubahan kondisi dan memberi kenyamanan.</p>
  <p>Pilihan 5 salah karena jika本人 dan teman dekat menginginkan pertemuan,面会 dapat memberi dukungan emosional bagi kedua pihak.</p>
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
console.log(`Updated ${updated} explanations for 2015 batch 051-060.`);
