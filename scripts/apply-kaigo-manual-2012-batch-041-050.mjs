import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2012-041', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menitipkan dompet agar Kさん tidak memakai uang berlebihan.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong>. Kさん mengalami右片麻痺 dan memakai tongkat atau車椅子, tetapi tidak ada keterangan bahwa ia memiliki gangguan penilaian atau認知症.</p>
  <p>Pilihan 3 tidak tepat karena mengambil atau memegang dompet dengan alasan mencegah penggunaan uang berlebihan dapat melanggar意思決定 dan hak mengelola uang milik Kさん.</p>
  <p>Pilihan 1 tepat karena membantu化粧 mendukung kegiatan berdandan yang disukai Kさん.</p>
  <p>Pilihan 2 tepat karena介護職 perlu menanyakan keinginan belanja, bukan menentukan sendiri.</p>
  <p>Pilihan 4 tepat karena menanyakan apakah ingin berjalan dengan杖 di dalam department store menghormati kemampuan dan keinginan Kさん saat itu.</p>
  <p>Pilihan 5 tepat karena toko pakaian yang sudah akrab termasuk bagian dari楽しみ dan生活歴 Kさん.</p>
  <p>Intinya: bantuan keluar rumah harus menjaga keamanan, tetapi tetap menghormati pilihan dan kepemilikan pengguna.</p>
</section>`],
  ['2012-042', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menghormati keinginan pengguna daripada kehendak caregiver.</strong></p>
  <p>生活支援 bukan hanya melihat penyakit atau kekurangan. Tujuannya adalah mendukung orang agar dapat hidup sesuai dirinya, dengan memperhatikan生活, lingkungan, dan意思本人.</p>
  <p>Pilihan 5 benar karena pusat支援 adalah利用者. Pendapat介護者 penting sebagai bantuan, tetapi keputusan dan keinginan pengguna harus menjadi dasar.</p>
  <p>Pilihan 1 salah karena生活支援 lebih dekat dengan生活モデル, bukan hanya医学モデル.</p>
  <p>Pilihan 2 salah karena pendekatan sekarang lebih menghargaiICF, yang melihat fungsi hidup, aktivitas, partisipasi, dan lingkungan secara menyeluruh.</p>
  <p>Pilihan 3 salah karena layanan harus disesuaikan dengan kebutuhan利用者, bukan memaksa pengguna mengikuti layanan yang sudah ada.</p>
  <p>Pilihan 4 salah karena個別ケア lebih penting daripada menyeragamkan semua orang dalam集団ケア.</p>
  <p>Jadi, kata kuncinya adalah本人中心: lihat kebutuhan orangnya, bukan kenyamanan sistem atau caregiver.</p>
</section>`],
  ['2012-043', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. ケアハウス.</strong></p>
  <p>Lさん berusia 85 tahun,要介護1, tidak memiliki keluarga dekat, dan mulai kesulitan membuang sampah serta menyiapkan makan. Ia masih ingin pindah lebih awal ke tempat tinggal yang aman.</p>
  <p>Pilihan 1 benar karenaケアハウス adalah軽費老人ホーム yang cocok untuk lansia yang masih relatif mandiri, tetapi membutuhkan lingkungan tinggal yang aman dan dukungan kehidupan sehari-hari.</p>
  <p>Pilihan 2介護老人福祉施設 lebih ditujukan untuk orang yang membutuhkan介護 terus-menerus. Kondisi Lさん masih要介護1.</p>
  <p>Pilihan 3有料老人ホーム（特定施設） bisa menjadi pilihan bagi sebagian orang, tetapi dalam soal ini Lさん tinggal sendiri di公営住宅 dan tidak disebut memiliki kemampuan biaya besar. ケアハウス lebih tepat.</p>
  <p>Pilihan 4介護老人保健施設 adalah fasilitas rehabilitasi untuk kembali ke rumah, bukan tempat tinggal jangka panjang utama.</p>
  <p>Pilihan 5認知症対応型共同生活介護 digunakan untuk orang dengan認知症 yang membutuhkan kehidupan bersama dalamグループホーム. Soal tidak menyebut Lさん memiliki認知症.</p>
  <p>Intinya: untuk lansia ringan yang mencari住まい aman dan dukungan kehidupan,ケアハウス paling sesuai.</p>
</section>`],
  ['2012-044', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Jika toilet memakai pintu ayun, buat pintunya terbuka ke luar.</strong></p>
  <p>住宅改修 untuk lansia harus memikirkan keamanan, kemudahan bergerak, dan keadaan darurat.</p>
  <p>Pilihan 1 benar karena jika pengguna jatuh di dalam toilet, pintu yang membuka ke dalam bisa terhalang tubuh. Pintu yang membuka ke luar lebih mudah dibuka saat darurat. Lebih baik lagi jika bisa memakai pintu geser.</p>
  <p>Pilihan 2 salah karena pegangan tangga satu sisi biasanya dipasang agar nyaman saat turun, karena turun tangga lebih berisiko jatuh daripada naik.</p>
  <p>Pilihan 3 salah karena tinggi手すり koridor sekitar 75 sampai 85 cm, bukan 120 cm.</p>
  <p>Pilihan 4 salah karena lebar koridor 60 cm terlalu sempit untuk自走用車いす. Kursi roda membutuhkan ruang yang lebih lebar, sekitar 90 cm atau lebih.</p>
  <p>Pilihan 5 salah karena tinggi tepi浴槽 sekitar 40 cm lebih mudah dilangkahi. 50 cm cenderung terlalu tinggi bagi banyak lansia.</p>
  <p>Jadi, renovasi rumah harus dibuat berdasarkan gerakan nyata pengguna dan risiko saat darurat.</p>
</section>`],
  ['2012-045', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Memakai kompor elektromagnetik karena kemampuan penciuman menurun.</strong></p>
  <p>Pada lansia,嗅覚,視覚,聴覚,皮膚感覚, dan体温調節 dapat menurun. Lingkungan rumah perlu dibuat aman mengikuti perubahan ini.</p>
  <p>Pilihan 2 benar karena jika penciuman menurun, lansia mungkin terlambat menyadari bau gas. 電磁調理器 mengurangi risiko kebocoran gas dan kebakaran terbuka.</p>
  <p>Pilihan 1 salah karena jika皮膚感覚 menurun,床暖房 dapat menyebabkan低温やけど tanpa disadari.</p>
  <p>Pilihan 3 salah karena jika pendengaran menurun, volume防犯ベル justru perlu mudah terdengar, bukan diturunkan.</p>
  <p>Pilihan 4 salah karena jika penglihatan menurun, pencahayaan perlu cukup terang dan tidak menyilaukan, bukan dibuat gelap.</p>
  <p>Pilihan 5 salah karena saat真夏日, lansia lebih berisiko heatstroke. AC atau alat pengatur suhu perlu dipakai dengan tepat.</p>
  <p>Intinya: perubahan fungsi tubuh lansia harus diimbangi dengan lingkungan yang mencegah kecelakaan.</p>
</section>`],
  ['2012-046', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Membersihkan mata dari sudut dalam ke sudut luar.</strong></p>
  <p>整容介助 adalah bantuan merawat penampilan dan kebersihan, seperti wajah, rambut, gigi palsu, telinga, dan janggut. Prinsipnya bersih, aman, dan menghormati pilihan pengguna.</p>
  <p>Pilihan 2 benar karena saat membersihkan mata, usap dari目がしら ke目じり agar kotoran tidak masuk kembali ke area mata.</p>
  <p>Pilihan 1 salah karena入れ歯 dapat berubah bentuk jika terkena熱湯. Gunakan cara pembersihan khusus gigi palsu.</p>
  <p>Pilihan 3 salah karena panjang rambut adalah bagian dari selera dan自己表現 pengguna. Tidak boleh dipendekkan hanya agar mudah dirawat.</p>
  <p>Pilihan 4 salah karena耳掃除 cukup pada bagian luar telinga yang aman. Membersihkan sampai中耳 berbahaya.</p>
  <p>Pilihan 5 salah karena mencukurひげ lebih aman dan nyaman setelah kulit dan rambut wajah dilembapkan atau dihangatkan, bukan dalam keadaan kering.</p>
  <p>Jadi,整容 bukan sekadar praktis, tetapi juga menjaga martabat dan rasa percaya diri pengguna.</p>
</section>`],
  ['2012-047', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Membersihkan kotoran pada lidah.</strong></p>
  <p>口腔ケア pada pengguna yang全介助 di tempat tidur bertujuan menjaga kebersihan mulut, mencegah infeksi, mencegah誤嚥, dan membuat makan lebih nyaman.</p>
  <p>Pilihan 2 benar karena舌 juga dapat kotor dan menjadi sumber bau mulut atau bakteri. Membersihkan lidah termasuk bagian penting dari口腔ケア.</p>
  <p>Pilihan 1 salah karena洗口剤 saja tidak dapat menghilangkan歯垢. Plak perlu dibersihkan secara mekanis dengan sikat atau alat yang sesuai.</p>
  <p>Pilihan 3 salah karena義歯 sebaiknya dilepas untuk dibersihkan, dan rongga mulut juga perlu diperiksa.</p>
  <p>Pilihan 4 salah karena sikat berbulu keras dapat melukai gusi dan mukosa mulut.</p>
  <p>Pilihan 5 salah karena仰臥位 meningkatkan risiko cairan masuk ke tenggorokan. Posisi duduk, semi-duduk, atau側臥位 lebih aman sesuai kondisi.</p>
  <p>Intinya:口腔ケア harus membersihkan seluruh mulut dan dilakukan dalam posisi yang mencegah誤嚥.</p>
</section>`],
  ['2012-048', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memastikan kaki berada di atasフットサポート.</strong></p>
  <p>Saat membantu外出 dengan車いす,介護職 harus memperhatikan jalan, kecepatan, posisi kaki, dan cara melewati tanjakan atau段差.</p>
  <p>Pilihan 4 benar karena kaki yang tidak berada diフットサポート dapat terseret, terbentur, atau terjepit roda. Ini berbahaya.</p>
  <p>Pilihan 1 salah karena jalan beraspal dan砂利道 membutuhkan cara bantuan berbeda. Di jalan tidak rata, kursi roda lebih mudah terguncang atau tersangkut.</p>
  <p>Pilihan 2 salah karena pada turunan curam, lebih aman menurunkan dengan hati-hati dan sering kali dengan posisi mundur agar pengguna tidak terdorong jatuh ke depan.</p>
  <p>Pilihan 3 salah karena kecepatan harus pelan dan stabil, bukan lebih cepat dari歩行速度.</p>
  <p>Pilihan 5 salah karena saat turun段差, roda belakang biasanya diturunkan lebih dulu dengan kontrol caregiver. Menurunkan前輪 dulu dapat membuat pengguna terjungkal.</p>
  <p>Jadi, bantuan車いす bukan hanya mendorong, tetapi mengontrol risiko di setiap kondisi jalan.</p>
</section>`],
  ['2012-049', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Caregiver membantu tanpa memutar tubuhnya sendiri.</strong></p>
  <p>移乗・移動介助 harus memakai prinsipボディメカニクス agar aman untuk pengguna dan tidak melukai介護者.</p>
  <p>Pilihan 2 benar karena memutar tubuh saat menahan beban dapat melukai punggung. Caregiver perlu menghadap arah gerakan dan memindahkan kaki, bukan memelintir badan.</p>
  <p>Pilihan 1 salah karenaスライディングボード digunakan untuk移乗 dalam posisi duduk, misalnya dari tempat tidur ke車いす, bukan untuk bantuan berdiri.</p>
  <p>Pilihan 3 salah karena支持基底面積 sebaiknya dibuat lebar agar stabil.</p>
  <p>Pilihan 4 salah karena重心 sebaiknya direndahkan agar lebih stabil dan beban lebih mudah dikontrol.</p>
  <p>Pilihan 5 salah karena四脚杖 lebih stabil daripadaT字杖 karena memiliki empat titik tumpu.</p>
  <p>Intinya: dekatkan tubuh, lebarkan tumpuan, rendahkan pusat berat, dan hindari gerakan memutar.</p>
</section>`],
  ['2012-050', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Saat naik tangga: tongkat, kaki kiri, lalu kaki kanan.</strong></p>
  <p>Pengguna mengalami右片麻痺. Artinya右足 adalah sisi麻痺, sedangkan左足 adalah sisi sehat. Dalam berjalan dengan杖, urutan gerakan harus menjaga keseimbangan dan melindungi sisi lemah.</p>
  <p>Pilihan 5 benar karena saat naik tangga, prinsipnya sisi sehat naik lebih dulu. Urutan yang sesuai adalah杖, kaki kiri yang sehat, lalu kaki kanan yang麻痺.</p>
  <p>Pilihan 1 salah karena tinggi pegangan杖 biasanya disesuaikan sekitar高さ大転子 atau pergelangan tangan saat berdiri, bukan sekadar tinggi pinggang.</p>
  <p>Pilihan 2 salah karena介護者 berdiri di sisi belakang麻痺側, yaitu kanan belakang, agar bisa menahan jika pengguna tidak stabil.</p>
  <p>Pilihan 3 salah karena pada2動作歩行 untuk右片麻痺,杖 dan kaki kanan yang麻痺 bergerak bersama, lalu kaki kiri.</p>
  <p>Pilihan 4 salah karena pada3動作歩行 urutannya杖, kaki kanan yang麻痺, lalu kaki kiri yang sehat.</p>
  <p>Tips mudah: naik tangga dimulai dari kaki sehat, turun tangga dimulai dari tongkat dan kaki yang lemah.</p>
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
console.log(`Updated ${updated} explanations for 2012 batch 041-050.`);
