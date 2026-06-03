import fs from "node:fs";

const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const data = JSON.parse(fs.readFileSync(file, "utf8"));

const explanations = {
  "2023-101": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. “Rendam kaki dengan air hangat sebelum tidur.”</strong></p>
  <p>Soal ini menanyakan saran agar pengguna lebih mudah tertidur. Tidur dipengaruhi oleh cahaya kamar, suara, suhu, kelembapan tempat tidur, kebiasaan sebelum tidur, dan kondisi tubuh.</p>
  <p><strong>Opsi 1 benar.</strong> Merendam kaki dengan air hangat sebelum tidur membantu tubuh rileks dan dapat mempermudah masuk tidur.</p>
  <p><strong>Opsi 2 salah.</strong> Lampu warna daylight atau昼光色 memiliki warna cahaya yang kuat dan cenderung membuat tubuh lebih terjaga. Menjelang tidur, cahaya yang lebih hangat seperti 電球色 atau 温白色 lebih disarankan.</p>
  <p><strong>Opsi 3 salah.</strong> Napas pendek dan dangkal tidak membantu relaksasi. Sebelum tidur, napas yang pelan dan dalam lebih baik untuk menenangkan tubuh.</p>
  <p><strong>Opsi 4 salah.</strong> Kebiasaan sebelum tidur tidak perlu dihindari jika kebiasaan itu membuat rileks, misalnya rutinitas ringan yang menandakan waktu tidur.</p>
  <p><strong>Opsi 5 salah.</strong> Olahraga sampai berkeringat tepat sebelum tidur justru dapat membuat tubuh terjaga. Olahraga bermanfaat bila dilakukan pada siang hari atau waktu yang tidak terlalu dekat dengan tidur.</p>
  <p><strong>Intinya:</strong> untuk membantu入眠, buat tubuh rileks, redupkan cahaya, hindari aktivitas berat sebelum tidur, dan gunakan rutinitas tidur yang menenangkan.</p>
</section>`,
  "2023-102": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Jika mengeluh sesak napas, posisikan setengah duduk.</strong></p>
  <p>Soal ini tentang care untuk pengguna terminal yang berbaring sepanjang hari. Fokusnya adalah mengurangi beban tubuh, menjaga kenyamanan, dan merespons keluhan dengan aman.</p>
  <p><strong>Opsi 1 salah.</strong> Berendam sampai bahu memang menghangatkan tubuh, tetapi bebannya besar. Untuk pengguna terminal yang terus berbaring, ini terlalu melelahkan.</p>
  <p><strong>Opsi 2 benar.</strong> Posisi setengah duduk atau半座位 adalah posisi kepala tempat tidur dinaikkan sekitar 45 derajat. Posisi ini membuat diafragma lebih mudah bergerak sehingga napas menjadi lebih ringan.</p>
  <p><strong>Opsi 3 salah.</strong> Menutup jendela sepanjang hari membuat udara buruk, kadar karbon dioksida naik, dan kamar terasa pengap. Ventilasi tetap diperlukan sesuai kondisi pengguna.</p>
  <p><strong>Opsi 4 salah.</strong> Komunikasi pada fase terminal penting sebagai dukungan psikologis. Tidak tepat menyarankan agar tidak berbicara.</p>
  <p><strong>Opsi 5 salah.</strong> Menahan napas dan mengejan kuat saat BAB memberi beban pada tubuh. Bantuan排便 perlu dilakukan dengan posisi yang memudahkan, bukan memaksa mengejan.</p>
  <p><strong>Intinya:</strong> pada終末期, pilih bantuan yang mengurangi beban, menjaga kenyamanan, membantu napas, menjaga udara kamar, dan tetap memberi dukungan emosional.</p>
</section>`,
  "2023-103": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Jika keluarga mengatakan masih ada penyesalan, dengarkan ceritanya.</strong></p>
  <p>看取り care mencakup perawatan fisik, dukungan mental untuk pengguna, dan dukungan untuk keluarga. Keluarga juga mengalami kecemasan, sedih, dan rasa menyesal.</p>
  <p><strong>Opsi 1 salah.</strong> Keluarga tidak perlu dijauhkan dari perawatan sampai akhir. Justru perlu disiapkan agar bisa mendampingi sesuai keinginan dan kondisi.</p>
  <p><strong>Opsi 2 salah.</strong> Walaupun pengguna tidak merespons, pendengaran bisa tetap berfungsi. Keluarga tetap boleh dan sering dianjurkan untuk menyapa dengan lembut.</p>
  <p><strong>Opsi 3 salah.</strong> Menelepon setiap hari setelah kematian dapat menjadi beban dan tidak selalu sesuai kebutuhan keluarga. Dukungan dilakukan dengan mempertimbangkan situasi keluarga.</p>
  <p><strong>Opsi 4 salah.</strong> Mengatakan agar segera mengganti suasana hati atau melupakan kesedihan tidak tepat. Duka perlu didengarkan, bukan dipaksa selesai cepat.</p>
  <p><strong>Opsi 5 benar.</strong> Jika keluarga mengungkapkan penyesalan,介護福祉職 perlu mendengarkan dengan empati. Mendengarkan adalah bentuk dukungan psikologis yang penting.</p>
  <p><strong>Intinya:</strong> dukungan keluarga dalam看取り adalah memberi ruang untuk mendampingi, berbicara, menangis, menyesal, dan menceritakan perasaan tanpa dihakimi.</p>
</section>`,
  "2023-104": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Untuk pengguna tunanetra total, sarankan kompor induksi dengan panduan suara.</strong></p>
  <p>Soal ini menanyakan pemilihan福祉用具 sesuai karakteristik disabilitas. Alat bantu harus cocok dengan kesulitan yang dialami pengguna.</p>
  <p><strong>Opsi 1 salah.</strong> Stocking aid membantu orang yang sulit membungkuk atau sulit memakai kaus kaki. Ini tidak berkaitan dengan gangguan fungsi bahasa.</p>
  <p><strong>Opsi 2 benar.</strong> Bagi pengguna tunanetra total, panduan suara membantu mengetahui pengaturan alat masak. Karena itu, kompor induksi dengan suara bisa mendukung keamanan dan kemandirian.</p>
  <p><strong>Opsi 3 salah.</strong> Pegangan tangan lantai membantu berdiri atau bangun dari tempat tidur/futon. Ini tidak berkaitan langsung dengan gangguan pendengaran.</p>
  <p><strong>Opsi 4 salah.</strong> Walker tipe bergantian membutuhkan keseimbangan dan gerakan kanan-kiri yang bergantian. Ini kurang cocok untuk pengguna dengan hemiplegia kanan.</p>
  <p><strong>Opsi 5 salah.</strong> Bantal distribusi tekanan digunakan untuk mengurangi tekanan tubuh saat duduk atau berbaring, terutama pada risiko luka tekan. Ini tidak langsung menyelesaikan kontraktur siku.</p>
  <p><strong>Intinya:</strong> pilih福祉用具 berdasarkan masalah utama pengguna: bicara, penglihatan, pendengaran, mobilitas, atau risiko tekanan tubuh.</p>
</section>`,
  "2023-105": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Saat melipat kursi roda, rem harus dikunci terlebih dahulu.</strong></p>
  <p>Soal ini menanyakan cara aman memakai福祉用具. Setiap alat punya cara pakai khusus agar tidak menyebabkan jatuh, cedera, atau kerusakan.</p>
  <p><strong>Opsi 1 benar.</strong> Saat membuka atau melipat kursi roda, rem harus dikunci. Ini mencegah kursi roda bergerak tiba-tiba.</p>
  <p><strong>Opsi 2 salah.</strong> Sabuk bantu mandi dipasang pada tubuh pengguna untuk membantu berdiri atau menjaga keseimbangan di kamar mandi. Pengguna tidak diangkat lurus ke atas dari pinggang.</p>
  <p><strong>Opsi 3 salah.</strong> Pispot sisip digunakan saat pengguna berbaring telentang, dengan alat disisipkan di bawah bokong. Bukan digunakan pada posisi duduk di tepi tempat tidur.</p>
  <p><strong>Opsi 4 salah.</strong> Saat memakai lift transfer, petugas tetap mengawasi dan menyentuh atau menahan seperlunya. Tidak aman meninggalkan tubuh pengguna tanpa kontrol saat digantung dan dipindahkan.</p>
  <p><strong>Opsi 5 salah.</strong> Ramp sederhana dipasang sementara di area bertingkat dan tidak memerlukan pekerjaan tanam atau konstruksi permanen.</p>
  <p><strong>Intinya:</strong> sebelum memakai alat bantu, pahami fungsi alat, posisi pengguna, dan titik risiko. Keselamatan lebih penting daripada cepat.</p>
</section>`,
  "2023-106": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Melaksanakan介護 yang memiliki dasar atau alasan yang jelas.</strong></p>
  <p>介護過程 adalah proses sistematis untuk memberi care yang sesuai dengan kebutuhan pengguna. Tahapnya adalah assessment, perencanaan, pelaksanaan, dan evaluasi.</p>
  <p><strong>Opsi 1 salah.</strong> Efisiensi kerja penting, tetapi tujuan utama介護過程 bukan mendahulukan efisiensi. Tujuannya adalah care yang sesuai untuk pengguna.</p>
  <p><strong>Opsi 2 salah.</strong> Kerja sama dengan dokter bisa diperlukan, tetapi itu bukan tujuan utama介護過程.</p>
  <p><strong>Opsi 3 salah.</strong> Care plan atauケアプラン dibuat oleh care manager untuk arah layanan.介護過程 dalam介護職 lebih menekankan rencana dan pelaksanaan care konkret berdasarkan kebutuhan pengguna.</p>
  <p><strong>Opsi 4 salah.</strong>介護過程 bukan untuk membuat care seragam. Sebaliknya, proses ini dipakai agar care menjadi individual sesuai keadaan tiap pengguna.</p>
  <p><strong>Opsi 5 benar.</strong> Dengan assessment dan evaluasi, tindakan介護 dilakukan berdasarkan informasi dan alasan yang jelas, bukan berdasarkan kebiasaan atau perasaan saja.</p>
  <p><strong>Intinya:</strong>介護過程 membantu介護職 memberi bantuan yang terarah, individual, dan bisa dipertanggungjawabkan.</p>
</section>`,
  "2023-107": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Tingkat tercapainya tujuan jangka pendek.</strong></p>
  <p>Evaluasi dalam介護過程 berarti menilai apakah care yang diberikan efektif untuk menyelesaikan masalah hidup pengguna dan apakah tujuan介護 tercapai.</p>
  <p><strong>Opsi 1 salah.</strong> Lama hari pelaksanaan bukan hal utama. Yang penting adalah perubahan kondisi dan respons pengguna selama pelaksanaan.</p>
  <p><strong>Opsi 2 salah.</strong> Waktu yang dipakai untuk mengumpulkan informasi bukan ukuran keberhasilan care. Isi dan kualitas informasi lebih penting.</p>
  <p><strong>Opsi 3 salah.</strong> Waktu yang dipakai untuk evaluasi bukan indikator utama hasil介護.</p>
  <p><strong>Opsi 4 salah.</strong> Kepuasan tim介護福祉職 bukan prioritas evaluasi. Fokus evaluasi adalah pengguna dan tujuan yang ditetapkan untuk pengguna.</p>
  <p><strong>Opsi 5 benar.</strong> Evaluasi dilakukan dengan melihat sejauh mana tujuan jangka pendek tercapai. Dari situ rencana bisa dilanjutkan, diperbaiki, atau diubah.</p>
  <p><strong>Intinya:</strong> evaluasi介護過程 selalu kembali pada tujuan pengguna, terutama tujuan jangka pendek yang konkret dan bisa diamati.</p>
</section>`,
  "2023-108": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Membuat rencana訪問介護 sesuai arah居宅サービス計画.</strong></p>
  <p>居宅サービス計画 adalah care plan untuk pengguna要介護 yang tinggal di rumah. 訪問介護計画 adalah rencana layanan訪問介護 yang dibuat berdasarkan care plan tersebut.</p>
  <p><strong>Opsi 1 salah.</strong> Urutannya terbalik. 訪問介護計画 tidak menjadi dasar居宅サービス計画. Justru訪問介護計画 dibuat mengikuti居宅サービス計画.</p>
  <p><strong>Opsi 2 salah.</strong> Jika tujuan居宅サービス計画 berubah,訪問介護計画 juga perlu ditinjau ulang agar tetap sesuai.</p>
  <p><strong>Opsi 3 salah.</strong> Isi居宅サービス計画 tidak sekadar disalin. 居宅サービス計画 menentukan arah dan jenis layanan, sedangkan訪問介護計画 menjelaskan tujuan, isi layanan, prosedur, dan cara pemberian layanan secara konkret.</p>
  <p><strong>Opsi 4 benar.</strong> 訪問介護計画 dibuat sesuai kebijakan dan arah居宅サービス計画. Dengan begitu layanan訪問介護 mendukung tujuan keseluruhan pengguna.</p>
  <p><strong>Opsi 5 salah.</strong> 居宅サービス計画 dibuat lebih dulu sebagai dasar layanan. 訪問介護計画 tidak dibuat dulu lalu selesai baru care plan dibuat.</p>
  <p><strong>Intinya:</strong> care manager membuat居宅サービス計画, lalu penyedia訪問介護 membuat訪問介護計画 yang lebih konkret berdasarkan rencana tersebut.</p>
</section>`,
  "2023-109": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Kecemasan karena tidak tahu dirinya berada di mana.</strong></p>
  <p>L memiliki demensia ringan. Sebelumnya ia pernah ditemukan di dekat rumah setelah makan di luar dan berkata, “Ini di mana?” Setelah itu ia tidak mau keluar rumah. Riwayat ini penting untuk membaca perilakunya.</p>
  <p><strong>Opsi 1 salah.</strong> Jika ingin memperpanjang waktu belanja, biasanya reaksi muncul sebelum belanja selesai. Dalam soal, L berhenti setelah belanja selesai dan mulai berjalan pulang.</p>
  <p><strong>Opsi 2 benar.</strong> Saat perjalanan pulang, L tiba-tiba berhenti dan bertanya, “Ini di mana? Mau pergi ke mana?” dengan cemas. Ini menunjukkan ia tidak memahami lokasi dan arah tujuan, sehingga merasa takut.</p>
  <p><strong>Opsi 3 salah.</strong> Jika hanya ingin istirahat, ia akan menyampaikan lelah atau ingin berhenti. Ucapannya justru menunjukkan kebingungan tempat.</p>
  <p><strong>Opsi 4 salah.</strong> Di toko, L terlihat tersenyum saat berbelanja bersama pengguna lain dan介護職. Tidak ada tanda ketidakpuasan terhadap bantuan介護職.</p>
  <p><strong>Opsi 5 salah.</strong> Ucapannya bukan “ingin pulang sendiri”, melainkan bingung sedang berada di mana dan menuju ke mana.</p>
  <p><strong>Intinya:</strong> pada demensia ringan, perubahan ekspresi dan pertanyaan tentang lokasi sering menunjukkan kecemasan karena disorientasi, bukan sekadar keinginan atau keluhan fisik.</p>
</section>`,
  "2023-110": `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Perlu対応 terhadap kecemasan tidak bisa pulang dari tempat keluar.</strong></p>
  <p>L sebenarnya ingin keluar dan sempat menikmati belanja. Masalah muncul saat perjalanan pulang, ketika ia cemas karena tidak tahu lokasi dan tujuan.</p>
  <p><strong>Opsi 1 benar.</strong> Fokus utama perbaikan tujuan jangka pendek dan dukungan adalah mengatasi kecemasan “nanti tidak bisa pulang” atau “tidak tahu jalan pulang”. Dukungan bisa berupa penjelasan sebelum pulang, pendampingan yang menenangkan, atau rute yang familiar.</p>
  <p><strong>Opsi 2 salah.</strong> Mengubah jalan pulang saat ekspresi kaku belum tentu menyelesaikan masalah. Masalahnya bukan rute tertentu, tetapi kecemasan dan kebingungan saat pulang.</p>
  <p><strong>Opsi 3 salah.</strong> L sudah punya motivasi keluar karena ia sendiri meminta ikut shopping tour. Yang kurang bukan kemauan keluar.</p>
  <p><strong>Opsi 4 salah.</strong> Dalam kasus disebutkan fungsi fisik L tidak bermasalah. Jadi prioritasnya bukan peningkatan kemampuan berjalan.</p>
  <p><strong>Opsi 5 salah.</strong> L tidak cemas di事業所, melainkan saat perjalanan pulang dari luar. Membuat事業所 menjadi ruang yang familiar bukan prioritas utama untuk masalah ini.</p>
  <p><strong>Intinya:</strong> revisi dukungan harus sesuai penyebab perilaku. Karena L cemas saat pulang dari luar, dukungan harus membuat aktivitas keluar terasa aman sampai kembali.</p>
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
console.log(`Updated ${updated} explanations for 2023 batch 101-110.`);
