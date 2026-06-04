import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = new Map([
  ['2021-051', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Suhu air maksimal 30℃, dan bisa dicuci mesin dengan mode lemah.</strong></p>
  <p>Soal ini menanyakan arti simbol洗濯表示 pada gambar.</p>
  <p><strong>Intinya:</strong> angka di dalam simbol bak menunjukkan batas suhu tertinggi, bukan suhu minimal. Garis di bawah simbol menunjukkan tingkat kelembutan proses mencuci.</p>
  <p><strong>Pilihan 1 salah.</strong> “30℃以上” berarti 30℃ atau lebih. Pada label洗濯表示, angka 30 berarti batas atas 30℃, bukan minimal 30℃.</p>
  <p><strong>Pilihan 2 salah.</strong> Bagian “弱い洗濯” bisa sesuai jika ada satu garis, tetapi “30℃以上” tetap salah karena harus “30℃を上限”.</p>
  <p><strong>Pilihan 3 salah.</strong> “非常に弱い洗濯” biasanya ditunjukkan dengan dua garis. Selain itu “30℃以上” juga salah.</p>
  <p><strong>Pilihan 4 benar.</strong> Simbol tersebut berarti suhu cairan maksimal 30℃ dan dapat dicuci mesin dengan proses lemah.</p>
  <p><strong>Pilihan 5 salah.</strong> “30℃を上限” benar, tetapi “非常に弱い洗濯” tidak sesuai jika simbolnya menunjukkan mode lemah biasa.</p>
  <p><strong>Kesimpulan:</strong> pada洗濯表示, angka adalah batas suhu atas. Satu garis berarti cuci lemah. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-052', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Meresapkan deterjen ke noda, meletakkannya di atas kain, lalu ditepuk-tepuk.</strong></p>
  <p>Soal ini membahas cara menghilangkan nodaバター pada pakaian.</p>
  <p><strong>Intinya:</strong>バター adalah noda berminyak. Untuk noda minyak, air saja tidak cukup. Gunakan deterjen, lalu pindahkan noda ke kain lain dengan cara ditepuk, bukan digosok.</p>
  <p><strong>Pilihan 1 salah.</strong> Air menolak minyak, sehingga mencuci dengan air saja tidak efektif untuk nodaバター.</p>
  <p><strong>Pilihan 2 benar.</strong> Deterjen membantu memecah minyak. Dengan menaruh kain di bawah lalu menepuk, noda berpindah dari pakaian ke kain tersebut.</p>
  <p><strong>Pilihan 3 salah.</strong> Jika dikeringkan dulu, noda makin sulit dihilangkan. Menyikat juga bisa merusak serat pakaian.</p>
  <p><strong>Pilihan 4 salah.</strong> Mendinginkan dengan es membuat minyak mengeras dan lebih sulit dibersihkan.</p>
  <p><strong>Pilihan 5 salah.</strong> Pasta gigi bukan bahan yang tepat untuk noda minyak sepertiバター.</p>
  <p><strong>Kesimpulan:</strong> noda minyak ditangani dengan deterjen dan ditepuk dari belakang/atas kain penyerap. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-053', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Makanan yang dibuat untuk disimpan dimasukkan ke wadah lebar dan dangkal agar cepat dingin.</strong></p>
  <p>Soal ini membahas pencegahan食中毒.</p>
  <p><strong>Intinya:</strong> bakteri mudah berkembang saat makanan lama berada pada suhu yang hangat. Makanan yang akan disimpan harus cepat didinginkan.</p>
  <p><strong>Pilihan 1 salah.</strong> Ikan segar dan daging sebaiknya dibeli menjelang akhir belanja agar tetap dingin lebih lama.</p>
  <p><strong>Pilihan 2 salah.</strong> Kulkas yang terlalu penuh membuat udara dingin tidak bersirkulasi, sehingga makanan sulit dingin merata.</p>
  <p><strong>Pilihan 3 benar.</strong> Wadah lebar dan dangkal membuat panas cepat keluar, sehingga makanan lebih cepat dingin dan risiko pertumbuhan bakteri berkurang.</p>
  <p><strong>Pilihan 4 salah.</strong> Reheating perlu sampai bagian tengah cukup panas, umumnya 75℃ selama minimal 1 menit. 60℃ tidak cukup.</p>
  <p><strong>Pilihan 5 salah.</strong> Alat yang selesai digunakan tidak cukup disiram air hangat suam-suam kuku. Perlu sanitasi yang tepat seperti air panas, rebus, atau disinfektan sesuai kebutuhan.</p>
  <p><strong>Kesimpulan:</strong> untuk mencegah食中毒, dinginkan makanan cepat, simpan benar, dan panaskan ulang cukup. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-054', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Sebelum memakai penyedot debu, lap lantai dengan mop yang daya serap debunya tinggi.</strong></p>
  <p>Soal ini membahas cara membersihkan rumah pengguna dengan喘息.</p>
  <p><strong>Intinya:</strong> pada喘息, debu dapat memicu gejala. Karena itu saat membersihkan, debu jangan sampai beterbangan.</p>
  <p><strong>Pilihan 1 benar.</strong> Mengelap lantai dulu dengan mop yang menangkap debu membantu mencegah debu beterbangan saat vacuum digunakan.</p>
  <p><strong>Pilihan 2 salah.</strong> Membersihkan sebaiknya dari tempat tinggi ke rendah, karena debu dari atas akan jatuh ke bawah.</p>
  <p><strong>Pilihan 3 salah.</strong> Mengepel bolak-balik membuat kotoran tersebar dan hasil tidak merata. Lebih baik satu arah.</p>
  <p><strong>Pilihan 4 salah.</strong> Mulut vacuum tidak boleh digerakkan terlalu cepat, karena debu bisa tertinggal.</p>
  <p><strong>Pilihan 5 salah.</strong> Membersihkan kamar sebaiknya dari bagian dalam menuju pintu keluar, agar kotoran terdorong keluar dan tidak kembali menyebar.</p>
  <p><strong>Kesimpulan:</strong> untuk pengguna喘息, kurangi debu beterbangan dan bersihkan secara teratur dari atas ke bawah, dari dalam ke luar. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-055', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Tidak ada kekhawatiran jatuh dari tempat tidur.</strong></p>
  <p>Soal ini menanyakan kelebihan tidur di布団 di atas畳 dibandingkan tidur diベッド.</p>
  <p><strong>Intinya:</strong> futon di lantai hampir tidak memiliki ketinggian, sehingga risiko転落 dari tempat tidur tidak ada.</p>
  <p><strong>Pilihan 1 salah.</strong> Futon di atas tatami justru mudah menyimpan lembap. Perlu dilipat dan dijemur secara rutin.</p>
  <p><strong>Pilihan 2 salah.</strong> Berdiri dari lantai lebih sulit daripada berdiri dari tempat tidur karena jarak naiknya lebih besar.</p>
  <p><strong>Pilihan 3 salah.</strong> Karena berdiri dan berpindah dari lantai lebih sulit, beban介護者 bisa lebih besar.</p>
  <p><strong>Pilihan 4 salah.</strong> Karena tubuh dekat dengan lantai, suara dan getaran dari lantai justru lebih mudah terasa.</p>
  <p><strong>Pilihan 5 benar.</strong> Futon berada di lantai, sehingga tidak ada risiko jatuh dari ketinggian tempat tidur.</p>
  <p><strong>Kesimpulan:</strong> kelebihan utama布団 di畳 adalah tidak ada転落 dari tempat tidur. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-056', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Saat menggunakan湯たんぽ, jangan sampai menyentuh kulit secara langsung.</strong></p>
  <p>Soal ini membahas pengaturan lingkungan tidur.</p>
  <p><strong>Intinya:</strong> alat penghangat dapat membantu tidur, tetapi pada lansia risiko luka bakar, terutama低温やけど, harus dicegah.</p>
  <p><strong>Pilihan 1 salah.</strong> Saat memilih bedding, yang utama adalah保温性 atau kemampuan menjaga hangat, bukan保湿性.</p>
  <p><strong>Pilihan 2 benar.</strong> 湯たんぽ yang langsung menyentuh kulit dapat menyebabkan luka bakar. Harus dibungkus dan posisinya aman.</p>
  <p><strong>Pilihan 3 salah.</strong> Suhu kamar tidak harus 15℃ sepanjang tahun. Suhu nyaman berbeda antara musim panas dan dingin.</p>
  <p><strong>Pilihan 4 salah.</strong> Bantal setinggi sampai dagu menempel leher dapat mengganggu napas dan menyebabkan ketegangan leher.</p>
  <p><strong>Pilihan 5 salah.</strong> Selimut listrik tidak dibiarkan menyala terus. Bisa menyebabkan dehidrasi dan低温やけど.</p>
  <p><strong>Kesimpulan:</strong> lingkungan tidur harus hangat tetapi tetap aman. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-057', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menanyakan secara rinci kondisi tidur saat di rumah.</strong></p>
  <p>Soal ini membahas対応介護福祉職 terhadap Lさん yang tidak bisa tidur sejak masukショートステイ.</p>
  <p><strong>Intinya:</strong> Lさん baru masuk施設 beberapa hari. Untuk membantu tidur,介護職 perlu memahami kebiasaan tidur di rumah dan membuat lingkungan施設 mendekati kebiasaannya.</p>
  <p><strong>Pilihan 1 salah.</strong> Masalah Lさん bukan karena tidak tahu jam bangun atau jam lampu dimatikan.</p>
  <p><strong>Pilihan 2 salah.</strong> Mengatakan “kemauan untuk tidur itu penting” tidak membantu dan kurang empati terhadap keluhan Lさん.</p>
  <p><strong>Pilihan 3 benar.</strong> Dengan menanyakan kebiasaan tidur di rumah,介護職 bisa mengetahui penyebab sulit tidur dan menyesuaikan lingkungan atau rutinitas.</p>
  <p><strong>Pilihan 4 salah.</strong> Lさん sudah banyak berbaring siang hari. Menambah tidur siang bisa memperburuk sulit tidur malam.</p>
  <p><strong>Pilihan 5 salah.</strong> Jangan langsung menyarankan obat tidur. Pertama, pahami kebiasaan, kecemasan, dan lingkungan tidur.</p>
  <p><strong>Kesimpulan:</strong> untuk keluhan tidur setelah masuk施設, mulai dariアセスメント kebiasaan tidur di rumah. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-058', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. “Mari kita bicarakan kehidupan ke depan bersama keluarga, tenaga medis, dan staf介護 setiap kali diperlukan.”</strong></p>
  <p>Soal ini membahasアドバンス・ケア・プランニング atau ACP.</p>
  <p><strong>Intinya:</strong> ACP adalah proses membicarakan perawatan dan kehidupan ke depan dengan pusat pada keinginan本人. Pembicaraan dilakukan berulang bersama keluarga dan職種 terkait.</p>
  <p><strong>Pilihan 1 salah.</strong> 地域包括支援センター bisa menjadi tempat相談, tetapi介護職 juga bagian dari dukungan ACP. Tidak cukup hanya mengarahkan ke luar.</p>
  <p><strong>Pilihan 2 salah.</strong> ACP tidak berarti keluarga menggantikan keputusan本人. Tujuannya mendukung keputusan本人.</p>
  <p><strong>Pilihan 3 benar.</strong> Kalimat ini mengajak本人 berdiskusi bersama keluarga, medis, dan介護職 secara berulang sesuai perubahan kondisi. Ini sesuai dengan ACP.</p>
  <p><strong>Pilihan 4 salah.</strong> Masalah makan lewat mulut hanya salah satu bagian. ACP lebih luas daripada itu dan melibatkan tim.</p>
  <p><strong>Pilihan 5 salah.</strong> Langsung menyarankan成年後見制度 bukan pendekatan ACP, karena belum menggali keinginan本人.</p>
  <p><strong>Kesimpulan:</strong> ACP berarti membicarakan pilihan hidup dan care ke depan bersama-sama, berulang, dan berpusat pada本人. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-059', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Jika rasa lelah seluruh tubuh kuat, ganti清拭 seluruh tubuh menjadi清拭 sebagian.</strong></p>
  <p>Soal ini membahas介護 ketika seseorang mendekati akhir hayat.</p>
  <p><strong>Intinya:</strong> pada tahap akhir, bantuan harus mengurangi beban tubuh dan menghormati kenyamanan本人, bukan memaksakan rutinitas biasa.</p>
  <p><strong>Pilihan 1 salah.</strong> Jika jumlah makan menurun, bukan berarti langsung diberi makanan tinggi kalori. Utamakan apa yang ingin dan mudah dimakan本人.</p>
  <p><strong>Pilihan 2 salah.</strong> チアノーゼ menunjukkan kekurangan oksigen. Jangan mendinginkan tubuh dengan冷罨法; amati kondisi dan laporkan ke tenaga medis.</p>
  <p><strong>Pilihan 3 benar.</strong> Jika全身倦怠感 kuat, membersihkan seluruh tubuh terlalu berat.清拭 sebagian mengurangi beban dan tetap menjaga kebersihan.</p>
  <p><strong>Pilihan 4 salah.</strong> Jika傾眠傾向, tetap perlu menyapa perlahan dan memastikan keadaan, bukan sama sekali tidak bicara.</p>
  <p><strong>Pilihan 5 salah.</strong> Pada口腔内乾燥, lakukan口腔ケア dan gunakan pelembap. Ice massage bukan pilihan paling tepat di sini.</p>
  <p><strong>Kesimpulan:</strong> akhir hayat membutuhkan care yang lembut, ringan, dan sesuai kondisi. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-060', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Merefleksikan care dan berbagi rasa sedih.</strong></p>
  <p>Soal ini membahasデスカンファレンス setelah pengguna meninggal di fasilitas lansia.</p>
  <p><strong>Intinya:</strong> death conference bukan tempat mencari siapa yang salah. Tujuannya merefleksikan care, berbagi perasaan, dan meningkatkan care berikutnya.</p>
  <p><strong>Pilihan 1 salah.</strong> デスカンファレンス dilakukan oleh staf yang terlibat dalam終末期ケア. Relawan tidak harus diminta ikut.</p>
  <p><strong>Pilihan 2 benar.</strong> Staf melihat kembali care yang diberikan dan berbagi rasa sedih. Ini membantu mengurangi beban psikologis dan memperbaiki dukungan ke depan.</p>
  <p><strong>Pilihan 3 salah.</strong> Tidak harus dilakukan segera setelah kematian. Biasanya dijadwalkan kemudian agar staf terkait bisa berkumpul.</p>
  <p><strong>Pilihan 4 salah.</strong> Tujuannya bukan mengejar tanggung jawab atau kesalahan pribadi.</p>
  <p><strong>Pilihan 5 salah.</strong> Perasaan tidak perlu ditekan. Justru perasaan dapat dibagikan secara profesional untuk merawat kondisi mental staf.</p>
  <p><strong>Kesimpulan:</strong> death conference adalah ruang refleksi care dan dukungan emosional bagi tim. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
]);

let updated = 0;
for (const question of questions) {
  const html = explanations.get(question.id);
  if (html) {
    question.explanationHtml = html;
    updated += 1;
  }
}

if (updated !== explanations.size) {
  throw new Error(`Expected ${explanations.size} updates, got ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2021 batch 051-060.`);
