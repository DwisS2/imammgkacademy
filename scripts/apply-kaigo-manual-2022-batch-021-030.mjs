import fs from "node:fs";

const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const data = JSON.parse(fs.readFileSync(file, "utf8"));

const explanations = {
  "2022-021": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. “Mari kita konsultasikan dengan guru sekolah dan care manager.”</strong></p>
  <p>Cucu H masih SMA, tetapi mulai sering memasak dan mengurus rumah karena kondisi neneknya memburuk. Ia cemas terhadap pekerjaan rumah dan belajar. Ini adalah situasi yang mengarah pada young carer atauヤングケアラー.</p>
  <p><strong>Opsi 1 salah.</strong> Mengatakan “sekarang giliran kamu mendukung nenek” menambah beban dan rasa bersalah pada cucu.</p>
  <p><strong>Opsi 2 salah.</strong> Langsung menyarankan masuk施設 karena pekerjaan rumah berat terlalu cepat dan tidak menggali dukungan lain.</p>
  <p><strong>Opsi 3 benar.</strong> Kecemasan cucu perlu dibagikan ke pihak yang tepat, seperti guru sekolah dan care manager. Ini membantu mengurangi beban belajar, rumah tangga, dan介護.</p>
  <p><strong>Opsi 4 salah.</strong> Menambah tugas cucu untuk ikut rehabilitasi di rumah justru memperberat beban.</p>
  <p><strong>Opsi 5 salah.</strong> Meminta tetangga membantu pekerjaan rumah tanpa koordinasi dan persetujuan tidak tepat. Perlu hubungkan ke pihak profesional dahulu.</p>
  <p><strong>Intinya:</strong> jika anak atau remaja mulai memikul介護 keluarga, jangan memuji pengorbanannya saja. Hubungkan ke sekolah dan layanan pendukung.</p>
</section>`,
  "2022-022": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mengumpulkan rapat adalah tugas care manager.</strong></p>
  <p>サービス担当者会議 adalah rapat untuk membahas apakah care plan sesuai dengan kebutuhan pengguna dan untuk menyamakan arah layanan.</p>
  <p><strong>Opsi 1 benar.</strong> Rapat ini diselenggarakan oleh介護支援専門員 atau care manager.</p>
  <p><strong>Opsi 2 salah.</strong> Rapat sering dilakukan di rumah pengguna atau kantor事業所, tetapi tidak selalu wajib di rumah. Bisa juga di rumah sakit atau tempat lain sesuai kondisi.</p>
  <p><strong>Opsi 3 salah.</strong> Tidak ada kewajiban harus sebulan sekali. Rapat dilakukan saat membuat care plan baru, mengubah isi, pembaruan認定, perubahan区分, akhir tujuan jangka pendek, atau saat perlu rencana sementara.</p>
  <p><strong>Opsi 4 salah.</strong> Tujuan utamanya bukan meningkatkan kemampuan praktik penyedia layanan, tetapi memeriksa dan menyepakati rencana layanan untuk pengguna.</p>
  <p><strong>Opsi 5 salah.</strong> Nama pengguna tidak dibuat anonim karena rapat membahas layanan konkret untuk pengguna tersebut bersama pengguna, keluarga, dan penyedia layanan.</p>
  <p><strong>Intinya:</strong>サービス担当者会議 adalah rapat care plan yang dipimpin care manager untuk menyatukan layanan sesuai kebutuhan pengguna.</p>
</section>`,
  "2022-023": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 地域包括支援センター yang menerima konsultasi介護.</strong></p>
  <p>フォーマルサービス adalah layanan resmi berbasis sistem, lembaga publik, atau tenaga profesional. Sebaliknya, bantuan keluarga, tetangga, teman, dan relawan termasukインフォーマルサービス.</p>
  <p><strong>Opsi 1 salah.</strong> Warga地域 yang memantau lansia tinggal sendiri adalah dukungan informal.</p>
  <p><strong>Opsi 2 salah.</strong> Keluarga yang membantu belanja termasuk dukungan informal.</p>
  <p><strong>Opsi 3 salah.</strong> Kegiatan relawan mahasiswa membersihkan sampah adalah dukungan informal.</p>
  <p><strong>Opsi 4 salah.</strong> Kegiatan saling membantu dengan teman dan kenalan termasuk informal.</p>
  <p><strong>Opsi 5 benar.</strong> 地域包括支援センター adalah lembaga resmi yang menerima konsultasi介護 dan mendukung lansia di地域. Ini termasuk formal service.</p>
  <p><strong>Intinya:</strong> formal = lembaga/profesional/sistem resmi. Informal = keluarga, tetangga, teman, komunitas, relawan.</p>
</section>`,
  "2022-024": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mendidik penerus agar semua orang bisa menerima介護 berkualitas tinggi.</strong></p>
  <p>Soal ini menanyakan職業倫理介護福祉士. Etika profesi menuntut penghormatan pengguna, perlindungan privasi, kerja sama地域, dan peningkatan profesi.</p>
  <p><strong>Opsi 1 salah.</strong> Kerja sama dengan warga地域 tetap penting karena masalah介護 sering terjadi di kehidupan komunitas.</p>
  <p><strong>Opsi 2 benar.</strong> Dalam kode etik介護福祉士, profesi perlu meningkatkan pendidikan dan membina penerus agar masyarakat terus bisa menerima介護 yang aman dan bermutu.</p>
  <p><strong>Opsi 3 salah.</strong>介護 tidak boleh seragam hanya karena petugas merasa itu baik. Layanan harus menyesuaikan kebutuhan pengguna.</p>
  <p><strong>Opsi 4 salah.</strong> Informasi pengguna yang diketahui saat bekerja tidak boleh diumumkan di luar pekerjaan. Perlindungan privasi adalah kewajiban.</p>
  <p><strong>Opsi 5 salah.</strong> Nilai介護福祉士 tidak boleh diutamakan di atas nilai pengguna. Bantuan harus利用者本位 dan menghormati自己決定.</p>
  <p><strong>Intinya:</strong> etika介護福祉士 mencakup mutu profesi, privasi, kerja sama, dan penghormatan terhadap keputusan pengguna.</p>
</section>`,
  "2022-025": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memberi tahu pengguna tentang sistem penanganan keluhan terkait informasi pribadi melalui papan pengumuman fasilitas dan cara lain.</strong></p>
  <p>Manajemen keamanan informasi pribadi di施設 mencakup pencegahan kebocoran, cara pemusnahan data, aturan akses, dan sistem pengaduan.</p>
  <p><strong>Opsi 1 salah.</strong> Smartphone pribadi petugas di kamar pengguna perlu dibatasi karena bisa merekam foto, suara, atau informasi pribadi dan menimbulkan kebocoran data.</p>
  <p><strong>Opsi 2 salah.</strong> Informasi pribadi yang tidak diperlukan harus dimusnahkan agar tidak dapat dipulihkan. Jika bisa dipulihkan, risiko bocor tetap ada.</p>
  <p><strong>Opsi 3 salah.</strong> Menggunakan index untuk pengelolaan data justru bisa membantu pencarian dan tidak otomatis menyebabkan kebocoran jika dikelola aman.</p>
  <p><strong>Opsi 4 benar.</strong> Pengguna dan keluarga perlu tahu ke mana harus mengadu jika ada masalah informasi pribadi. Karena itu, sistem penerimaan keluhan harus diumumkan dengan jelas.</p>
  <p><strong>Opsi 5 salah.</strong> Memasang kamera pengawas di ruang istirahat staf dapat melanggar privasi staf. Keamanan informasi tidak boleh mengabaikan privasi pekerja.</p>
  <p><strong>Intinya:</strong> keamanan informasi pribadi berarti mencegah kebocoran sekaligus menyediakan prosedur pengaduan yang jelas bagi pengguna.</p>
</section>`,
  "2022-026": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Setelah mendapat kekerasan dari pengguna, mengatakan “tolong hentikan” dan berkonsultasi kepada atasan.</strong></p>
  <p>Jika home helper mengalami harassment dari pengguna atau keluarga, ia tidak boleh hanya menahan diri. Harus ada batas yang jelas, laporan, dan dukungan organisasi.</p>
  <p><strong>Opsi 1 salah.</strong> Tiba-tiba dipeluk dari belakang adalah perilaku harassment. Diam dan menahan diri bukan respons yang tepat.</p>
  <p><strong>Opsi 2 benar.</strong> Saat menerima kekerasan, petugas perlu menyampaikan penolakan dengan jelas dan melapor kepada atasan. Ini membantu keselamatan petugas dan pencegahan berulang.</p>
  <p><strong>Opsi 3 salah.</strong> Mendengarkan pembicaraan seksual berulang dengan senyum walaupun menderita adalah membiarkan harassment.</p>
  <p><strong>Opsi 4 salah.</strong> Jika mendapat暴言 dari keluarga, petugas tidak boleh terus datang tanpa相談. Harus dilaporkan agar organisasi mengatur対応.</p>
  <p><strong>Opsi 5 salah.</strong> Jika keluarga marah karena permintaan di luar layanan ditolak, petugas tetap tidak boleh melakukan layanan di luar ketentuan hanya karena diteriaki.</p>
  <p><strong>Intinya:</strong> harassment di現場介護 harus ditolak dengan tegas, dicatat, dilaporkan, dan ditangani sebagai masalah organisasi.</p>
</section>`,
  "2022-027": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mendengarkan dengan tubuh bagian atas sedikit condong ke arah pengguna.</strong></p>
  <p>Sikap dasar komunikasi介護 adalah membuat pengguna merasa didengar, aman, dan tidak ditekan.</p>
  <p><strong>Opsi 1 benar.</strong> Sedikit condong ke arah pengguna menunjukkan perhatian dan minat. Pengguna lebih mudah merasa bahwa ceritanya didengarkan.</p>
  <p><strong>Opsi 2 salah.</strong> Berdiri tepat di depan dan terus berbicara bisa terasa menekan. Komunikasi bukan hanya petugas bicara terus.</p>
  <p><strong>Opsi 3 salah.</strong> Mendengarkan sambil melipat tangan dapat terlihat tertutup atau defensif.</p>
  <p><strong>Opsi 4 salah.</strong> Menatap mata terus-menerus dapat membuat pengguna tegang atau tertekan.</p>
  <p><strong>Opsi 5 salah.</strong> Punggung terlalu tegak agar ketegangan tersampaikan bukan tujuan komunikasi. Yang dibutuhkan adalah suasana tenang.</p>
  <p><strong>Intinya:</strong> postur tubuh yang sedikit condong, ekspresi tenang, dan sikap terbuka membantu komunikasi menjadi lebih nyaman.</p>
</section>`,
  "2022-028": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menghormati perasaan pengguna sambil menyampaikan pendapat介護福祉職 secara jujur.</strong></p>
  <p>Assertive communication berarti menyampaikan pikiran sendiri dengan jujur dan jelas, tetapi tetap menghormati orang lain.</p>
  <p><strong>Opsi 1 salah.</strong> Menerima semua permintaan tanpa mengatakan apa pun adalah pasif, bukan assertive.</p>
  <p><strong>Opsi 2 salah.</strong> Diam dan menahan diri saat mendapat keluhan juga bukan assertive. Perlu mendengar, lalu menyampaikan respons secara tepat.</p>
  <p><strong>Opsi 3 salah.</strong> Membujuk pengguna agar mengikuti kenyamanan petugas adalah agresif atau memaksakan, bukan assertive.</p>
  <p><strong>Opsi 4 salah.</strong> Mengatakan bahwa mengikuti usulan petugas pasti menguntungkan pengguna masih berpusat pada petugas dan cenderung memaksa.</p>
  <p><strong>Opsi 5 benar.</strong> Ini sesuai assertive: menghormati keinginan pengguna, tetapi介護福祉職 juga menyampaikan pendapat profesional secara terbuka.</p>
  <p><strong>Intinya:</strong> assertive bukan mengalah terus dan bukan memaksa. Kuncinya adalah jujur, tenang, dan saling menghormati.</p>
</section>`,
  "2022-029": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Berdiri di posisi J, memperkirakan perasaannya, lalu menyampaikannya dengan kata-kata.</strong></p>
  <p>J tunanetra total sejak lahir, baru masuk panti, dan cemas karena belum hafal tempat. 共感的理解 berarti memahami perasaan dari sudut pandang orang tersebut dan mengungkapkan pemahaman itu.</p>
  <p><strong>Opsi 1 salah.</strong> Mengangguk saja tidak cukup, apalagi J全盲 sehingga ia tidak melihat anggukan.</p>
  <p><strong>Opsi 2 salah.</strong> Diam setelah J bicara tidak menunjukkan bahwa perasaannya dipahami.</p>
  <p><strong>Opsi 3 kurang tepat.</strong> Merangkum isi cerita berguna, tetapi共感的理解 perlu menyentuh perasaan, bukan hanya isi ucapan.</p>
  <p><strong>Opsi 4 benar.</strong> Misalnya, “Karena tempatnya belum hafal, Anda merasa khawatir apakah bisa hidup di sini, ya.” Ini menunjukkan petugas memahami perasaan J.</p>
  <p><strong>Opsi 5 salah.</strong> Memberi semangat bisa baik, tetapi jika terlalu cepat, perasaan cemas J belum diterima.</p>
  <p><strong>Intinya:</strong> empati bukan sekadar menghibur. Empati adalah menangkap perasaan lawan bicara dan mengembalikannya dengan kata-kata yang tepat.</p>
</section>`,
  "2022-030": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengecek toilet, ruang makan, dan tempat lain sambil berjalan bersama.</strong></p>
  <p>J adalah tunanetra total sejak lahir dan belum terbiasa dengan施設. Kecemasannya muncul karena sulit mengingat lokasi dan rute.</p>
  <p><strong>Opsi 1 salah.</strong> Menyentuh bahu tiba-tiba justru bisa mengejutkan. Lebih baik panggil dengan suara terlebih dahulu, lalu jelaskan tindakan yang akan dilakukan.</p>
  <p><strong>Opsi 2 salah.</strong> Saat memandu orang tunanetra,声かけ tidak boleh terlalu minim. Penjelasan detail tentang arah, jarak, tangga, pintu, atau belokan justru penting.</p>
  <p><strong>Opsi 3 salah.</strong> Mengatakan “ke sini” tidak jelas bagi J karena ia tidak melihat arah yang dimaksud. Gunakan arah konkret seperti kanan, kiri, maju, atau jumlah langkah.</p>
  <p><strong>Opsi 4 benar.</strong> Berjalan bersama sambil mengecek toilet, ruang makan, dan lokasi penting membantu J mengenali struktur fasilitas dan mengurangi kecemasan.</p>
  <p><strong>Opsi 5 salah.</strong> Mengatakan duduk di tempat yang disukai tidak cukup. J perlu dipandu ke kursi dan diberi informasi posisi kursinya.</p>
  <p><strong>Intinya:</strong> untuk pengguna全盲 di lingkungan baru, orientasi tempat dilakukan dengan berjalan bersama, memberi petunjuk konkret, dan mengulang sampai pengguna merasa aman.</p>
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
console.log(`Updated ${updated} explanations for 2022 batch 021-030.`);
