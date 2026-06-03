import fs from "node:fs";

const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const data = JSON.parse(fs.readFileSync(file, "utf8"));

const explanations = {
  "2023-081": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memasang pegangan tangan.</strong></p>
  <p>Soal ini menanyakan syarat tangga yang aman untuk lansia. Dalam perawatan, bukan hanya membantu tubuh pengguna, tetapi juga menata lingkungan agar risiko jatuh bisa dikurangi.</p>
  <p><strong>Opsi 1 benar.</strong> Pegangan tangan membantu lansia menjaga keseimbangan saat naik dan turun tangga. Idealnya pegangan dipasang di kedua sisi. Jika hanya satu sisi, pegangan lebih baik berada di sisi tangan dominan saat turun, karena turun tangga biasanya lebih berisiko.</p>
  <p><strong>Opsi 2 salah.</strong> Tinggi anak tangga 25 cm atau lebih terlalu tinggi untuk lansia. Dalam konsep rumah yang mudah diakses, tinggi anak tangga sebaiknya dibuat rendah, sekitar 16 cm atau kurang.</p>
  <p><strong>Opsi 3 salah.</strong> Lebar pijakan kurang dari 15 cm terlalu sempit. Kaki sulit menapak stabil, sehingga risiko terpeleset meningkat. Pijakan yang lebih dalam, sekitar 30 cm, lebih aman.</p>
  <p><strong>Opsi 4 salah.</strong> Tangga perlu terang secara keseluruhan, bukan hanya diberi cahaya tidak langsung di bagian kaki. Lansia membutuhkan waktu lebih lama untuk menyesuaikan penglihatan dari terang ke gelap, jadi pencahayaan tangga harus jelas.</p>
  <p><strong>Opsi 5 salah.</strong> Karpet berbulu panjang mudah membuat kaki tersangkut atau terpeleset. Untuk tangga, bahan lantai harus stabil dan tidak mengganggu langkah.</p>
  <p><strong>Intinya:</strong> tangga aman untuk lansia harus memiliki pegangan, pijakan yang cukup, tinggi anak tangga yang rendah, pencahayaan baik, dan permukaan yang tidak licin.</p>
</section>`,
  "2023-082": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menendang lantai dengan ujung jari kaki belakang.</strong></p>
  <p>Soal ini menanyakan cara berjalan yang stabil pada lansia yang relatif sehat. Tujuannya adalah menjaga keseimbangan dan mencegah langkah menjadi terlalu kecil.</p>
  <p><strong>Opsi 1 salah.</strong> Mempersempit langkah justru membuat berjalan kurang stabil. Pada lansia, langkah cenderung menjadi pendek, sehingga perlu diarahkan agar langkah tidak terlalu kecil.</p>
  <p><strong>Opsi 2 salah.</strong> Ayunan lengan yang terlalu kecil tidak membantu keseimbangan. Lengan sebaiknya sedikit ditekuk dan diayunkan wajar ke depan dan belakang.</p>
  <p><strong>Opsi 3 salah.</strong> Menatap kaki terus-menerus membuat postur membungkuk dan perhatian ke depan berkurang. Saat berjalan, pandangan sebaiknya ke arah depan.</p>
  <p><strong>Opsi 4 benar.</strong> Mendorong lantai dengan ujung jari kaki belakang membantu tubuh bergerak maju dengan stabil. Jari kaki berperan penting untuk mencengkeram lantai dan menjaga keseimbangan.</p>
  <p><strong>Opsi 5 salah.</strong> Mendarat dari ujung kaki tidak stabil. Saat berjalan normal, kaki sebaiknya mendarat dari tumit, lalu berat badan berpindah ke telapak dan ujung kaki.</p>
  <p><strong>Intinya:</strong> berjalan stabil dilakukan dengan pandangan ke depan, punggung tegak, langkah cukup lebar, lengan diayun wajar, mendarat dari tumit, lalu mendorong lantai dengan ujung kaki.</p>
</section>`,
  "2023-083": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Setelah melewati selokan, kedua kaki disejajarkan.</strong></p>
  <p>Soal ini tentang cara membantu pengguna dengan hemiplegia kiri yang berjalan memakai tongkat T ketika melewati selokan kecil.</p>
  <p><strong>Opsi 1 salah.</strong> Tongkat tidak dipindahkan ke tangan kiri. Pada hemiplegia kiri, sisi kiri adalah sisi lumpuh, sehingga tongkat dipegang dengan tangan kanan, yaitu sisi yang tidak lumpuh.</p>
  <p><strong>Opsi 2 salah.</strong> Tongkat tidak diletakkan sebelum selokan. Untuk melewati selokan, tongkat diletakkan lebih dulu di sisi setelah selokan agar menjadi tumpuan.</p>
  <p><strong>Opsi 3 salah.</strong> Kaki kanan bukan yang pertama melewati selokan. Setelah tongkat diletakkan di seberang, kaki yang lumpuh, yaitu kaki kiri, digerakkan lebih dulu dengan dukungan tongkat.</p>
  <p><strong>Opsi 4 salah.</strong> Pengguna tidak sebaiknya melihat jauh ke depan saja. Ia perlu melihat posisi selokan agar jarak dan pijakan bisa dipastikan.</p>
  <p><strong>Opsi 5 benar.</strong> Setelah kedua kaki melewati selokan, kedua kaki disejajarkan kembali. Ini membuat posisi berdiri stabil sebelum melanjutkan langkah.</p>
  <p><strong>Urutannya:</strong> sejajarkan kaki sebelum selokan, letakkan tongkat di seberang, gerakkan kaki lumpuh, gerakkan kaki sehat, lalu sejajarkan kaki lagi.</p>
</section>`,
  "2023-084": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Gigi palsu dicuci setiap selesai makan.</strong></p>
  <p>Soal ini menanyakan cara menangani gigi palsu penuh. Perawatan gigi palsu penting untuk menjaga kebersihan mulut, mencegah bau, dan mencegah infeksi.</p>
  <p><strong>Opsi 1 salah.</strong> Saat melepas gigi palsu penuh, umumnya gigi palsu bawah dilepas lebih dulu, bukan bagian atas.</p>
  <p><strong>Opsi 2 benar.</strong> Gigi palsu sebaiknya dicuci setiap selesai makan. Sisa makanan mudah menempel, sehingga perlu dibersihkan dengan air mengalir dan sikat khusus gigi palsu.</p>
  <p><strong>Opsi 3 salah.</strong> Spons brush digunakan untuk membersihkan rongga mulut, bukan alat utama untuk membersihkan gigi palsu. Gigi palsu dibersihkan dengan sikat gigi palsu.</p>
  <p><strong>Opsi 4 salah.</strong> Gigi palsu tidak boleh direndam dalam air mendidih. Panas tinggi dapat mengubah bentuk gigi palsu.</p>
  <p><strong>Opsi 5 salah.</strong> Gigi palsu tidak disimpan dalam keadaan kering. Jika kering, bahan gigi palsu bisa retak atau berubah bentuk. Biasanya disimpan dalam air atau air hangat sesuai petunjuk.</p>
  <p><strong>Intinya:</strong> bersihkan setelah makan, gunakan sikat khusus, jangan memakai air mendidih, dan simpan dalam kondisi lembap.</p>
</section>`,
  "2023-085": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Tidak memotong kuku, lalu melaporkan kondisi tersebut kepada penanggung jawab layanan.</strong></p>
  <p>Soal ini tentang batas tindakan yang boleh dilakukan home helper. Kuku H masuk ke kulit, disertai kemerahan dan rasa hangat. Ini menunjukkan kemungkinan peradangan.</p>
  <p><strong>Opsi 1 salah.</strong> Membalut dengan perban tanpa penilaian medis tidak tepat. Jika ada peradangan, kondisi harus dinilai oleh tenaga kesehatan.</p>
  <p><strong>Opsi 2 salah.</strong> Home helper tidak boleh memutuskan sendiri untuk mengoleskan salep yang ada di rumah. Obat harus digunakan sesuai instruksi tenaga medis.</p>
  <p><strong>Opsi 3 salah.</strong> Jika kuku normal, kuku bisa dilunakkan dengan handuk hangat atau rendaman kaki sebelum dipotong. Namun pada kasus ini ada kuku masuk ke kulit dan tanda peradangan, sehingga tidak boleh dipotong oleh helper.</p>
  <p><strong>Opsi 4 salah.</strong> Mengikir bagian kuku yang panjang juga tetap berisiko karena kuku sudah abnormal dan kulit sekitar meradang.</p>
  <p><strong>Opsi 5 benar.</strong> Kuku tidak boleh dipotong. Helper perlu menjelaskan bahwa kondisi tersebut perlu ditangani secara medis, lalu melaporkannya kepada service provider manager atau penanggung jawab layanan.</p>
  <p><strong>Intinya:</strong> pemotongan kuku bukan tindakan medis hanya jika kuku dan kulit sekitarnya normal. Jika ada kuku masuk ke kulit, nanah, peradangan, diabetes, atau kondisi lain yang butuh pengelolaan medis, tindakan harus diserahkan kepada tenaga kesehatan.</p>
</section>`,
  "2023-086": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Saat melepas pakaian, bagian bahu pada sisi kiri dibuka atau dilonggarkan.</strong></p>
  <p>Soal ini tentang mengganti baju depan terbuka pada pengguna dengan hemiplegia kiri saat berbaring di tempat tidur. Prinsip dasarnya adalah melepas dari sisi sehat terlebih dahulu dan memakai dari sisi lumpuh terlebih dahulu.</p>
  <p><strong>Opsi 1 salah.</strong> Saat melepas baju,介護職 biasanya berdiri di sisi kanan, yaitu sisi yang tidak lumpuh, karena lengan kanan dilepas lebih dulu.</p>
  <p><strong>Opsi 2 salah.</strong> Baju baru disiapkan di sisi lumpuh, yaitu sisi kiri, bukan sisi kanan. Ini memudahkan lengan kiri dimasukkan terlebih dahulu saat memakai baju.</p>
  <p><strong>Opsi 3 benar.</strong> Bagian bahu pada sisi kiri, yaitu sisi lumpuh, dilonggarkan agar pakaian lebih mudah dilepas tanpa menarik lengan secara paksa.</p>
  <p><strong>Opsi 4 salah.</strong> Lengan yang dilepas lebih dulu adalah lengan kanan, yaitu sisi sehat. Setelah itu baju lama digulung atau diselipkan di bawah tubuh.</p>
  <p><strong>Opsi 5 salah.</strong> Untuk menarik baju lama yang sudah diselipkan, pengguna diposisikan miring ke kanan, bukan ke kiri.</p>
  <p><strong>Urutan penting:</strong> melepas dari sisi sehat, memakai dari sisi lumpuh. Cara ini mengurangi nyeri, tarikan, dan beban pada anggota tubuh yang lumpuh.</p>
</section>`,
  "2023-087": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Meminta pengguna terus batuk dengan kuat.</strong></p>
  <p>Soal ini menanyakan tindakan saat pengguna tersedak dan batuk ketika makan. Batuk adalah reaksi tubuh untuk mengeluarkan makanan atau cairan yang masuk ke saluran napas.</p>
  <p><strong>Opsi 1 salah.</strong> Melihat ke atas tidak membantu. Posisi ini justru dapat membuat jalan napas lebih berisiko dan menyulitkan pengeluaran benda yang masuk.</p>
  <p><strong>Opsi 2 salah.</strong> Memberi teh saat tersedak berbahaya karena cairan bisa ikut masuk ke saluran napas dan memperparah aspirasi.</p>
  <p><strong>Opsi 3 salah.</strong> Menarik napas dalam saat ada benda masuk ke jalan napas dapat membuat benda tersebut masuk lebih dalam.</p>
  <p><strong>Opsi 4 salah.</strong> Menelan makanan yang masih ada di mulut bisa menyebabkan aspirasi tambahan. Makanan di mulut sebaiknya dikeluarkan.</p>
  <p><strong>Opsi 5 benar.</strong> Jika pengguna masih bisa batuk, dorong ia untuk batuk kuat agar benda yang masuk ke saluran napas bisa keluar.</p>
  <p><strong>Intinya:</strong> saat tersedak tetapi masih bisa batuk, jangan langsung memberi minum. Condongkan tubuh ke depan, amati napasnya, dan bantu agar batuk efektif sampai kondisi membaik.</p>
</section>`,
  "2023-088": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Saat makan di kursi roda, kaki dilepas dari foot support dan diletakkan di lantai.</strong></p>
  <p>Soal ini menanyakan posisi dan lingkungan makan yang aman. Posisi makan yang baik membantu pengguna makan lebih mudah dan mengurangi risiko tersedak.</p>
  <p><strong>Opsi 1 benar.</strong> Jika makan di kursi roda, kaki sebaiknya tidak tetap di foot support. Kaki diletakkan di lantai agar tubuh lebih stabil dan pusat berat badan tidak terlalu ke belakang.</p>
  <p><strong>Opsi 2 salah.</strong> Pada pengguna dengan hemiplegia, lengan yang lumpuh tidak dibiarkan di pangkuan. Lengan sebaiknya diletakkan di atas meja agar posisi tubuh lebih stabil dan bahu terlindungi.</p>
  <p><strong>Opsi 3 salah.</strong> Saat menyuapkan makanan, dagu tidak dinaikkan. Dagu yang naik meningkatkan risiko aspirasi. Posisi yang lebih aman adalah sedikit menunduk.</p>
  <p><strong>Opsi 4 salah.</strong> Penjelasan dan komunikasi dilakukan sebelum makanan masuk ke mulut, misalnya memberi tahu menu dan urutan makan. Berbicara setelah makanan masuk ke mulut dapat meningkatkan risiko tersedak.</p>
  <p><strong>Opsi 5 salah.</strong> TV yang terlalu keras mengganggu konsentrasi makan. Selain itu, suara batuk atau tanda tersedak bisa tidak terdengar.</p>
  <p><strong>Intinya:</strong> posisi makan yang aman adalah duduk dalam, kaki menapak lantai, tubuh sedikit condong ke depan, meja sesuai tinggi siku, dan lingkungan makan tenang.</p>
</section>`,
  "2023-089": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Membagi makan sehari menjadi porsi kecil.</strong></p>
  <p>Soal ini tentang saran makan untuk refluks esofagitis. Refluks esofagitis terjadi ketika isi lambung atau asam lambung naik kembali ke kerongkongan dan menyebabkan peradangan.</p>
  <p><strong>Opsi 1 salah.</strong> Makanan tinggi lemak dapat meningkatkan sekresi asam lambung dan memperlambat pengosongan lambung, sehingga refluks mudah terjadi.</p>
  <p><strong>Opsi 2 salah.</strong> Buah yang sangat asam dapat merangsang asam lambung dan memperburuk gejala.</p>
  <p><strong>Opsi 3 benar.</strong> Makan terlalu banyak dalam satu waktu meningkatkan tekanan di lambung. Karena itu, membagi makan menjadi porsi kecil membantu mencegah refluks.</p>
  <p><strong>Opsi 4 salah.</strong> Membungkuk saat makan memberi tekanan pada perut. Tekanan perut yang meningkat membuat isi lambung lebih mudah naik.</p>
  <p><strong>Opsi 5 salah.</strong> Berbaring segera setelah makan mempermudah isi lambung naik ke kerongkongan. Setelah makan, sebaiknya tetap duduk atau berdiri setidaknya 1 sampai 2 jam.</p>
  <p><strong>Intinya:</strong> hindari makan berlebihan, makanan berlemak, makanan asam, alkohol, kopi, minuman bersoda, dan posisi yang menekan perut.</p>
</section>`,
  "2023-090": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Setelah memakai sampo, busa dilap dengan handuk lalu dibilas.</strong></p>
  <p>Soal ini menanyakan cara dasar mencuci rambut di tempat tidur. Tujuannya adalah menjaga kebersihan dan kenyamanan tanpa membebani pengguna atau membasahi area sekitar.</p>
  <p><strong>Opsi 1 salah.</strong> Tidak perlu memindahkan seluruh tubuh ke tepi tempat tidur. Yang diatur terutama posisi kepala agar air bisa mengalir dengan aman.</p>
  <p><strong>Opsi 2 salah.</strong> Kedua kaki tidak harus diluruskan. Pengguna sebaiknya dibuat nyaman, misalnya dengan memberi bantal di bawah lutut.</p>
  <p><strong>Opsi 3 salah.</strong> Cara mencuci rambut dilakukan dari garis rambut menuju puncak kepala, sambil memijat kulit kepala dengan ujung jari, bukan sebaliknya.</p>
  <p><strong>Opsi 4 benar.</strong> Setelah sampo digunakan, busa dilap terlebih dahulu dengan handuk. Ini membuat pembilasan lebih cepat dan mengurangi jumlah air yang diperlukan.</p>
  <p><strong>Opsi 5 salah.</strong> Udara hangat dari pengering rambut tidak diarahkan langsung ke kulit kepala atau wajah. Panas langsung dapat membuat tidak nyaman dan berisiko pada kulit.</p>
  <p><strong>Intinya:</strong> sebelum mencuci rambut di tempat tidur, periksa kondisi pengguna, hangatkan ruangan, jaga posisi nyaman, bilas efisien, dan keringkan rambut tanpa panas langsung.</p>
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
console.log(`Updated ${updated} explanations for 2023 batch 081-090.`);
