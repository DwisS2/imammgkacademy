import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2018-011', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memahami masalah daerah melalui analisis kasus individu dan sebagainya.</strong></p>
  <p>地域ケア会議 memiliki dua fungsi penting: membahas kasus individu dan dari kasus itu menemukan masalah yang ada di daerah. Jadi bukan hanya membahas satu pengguna, tetapi juga melihat課題地域.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Membuat居宅サービス計画 adalah tugas care manager, bukan tujuan utama地域ケア会議.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Mendorong operasional事業所 bukan tujuan地域ケア会議.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Menyusun市町村介護保険事業計画 dilakukan oleh pemerintah daerah, bukan tujuan langsung rapat ini.</p>
  <p><strong>Pilihan 4 benar.</strong> Dengan membahas kasus individu, pihak terkait dapat menemukan masalah daerah seperti kurangnya layanan, jaringan, atau dukungan.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Penilaian介護認定 dilakukan oleh介護認定審査会.</p>
  <p><strong>Intinya:</strong>地域ケア会議 = membahas kasus individu sekaligus menemukan課題地域.</p>
</section>`],
  ['2018-012', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menyiapkan materi dengan bahasa yang mudah dipahami sesuai permintaan orang dengan disabilitas intelektual.</strong></p>
  <p>障害者差別解消法 bertujuan menghapus diskriminasi karena disabilitas dan mendorong reasonable accommodation atau合理的配慮.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Meminta menunjukkan kartu disabilitas sebagai syarat naik bus ketika bantuan diminta dapat menjadi perlakuan diskriminatif.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Menyuruh orang tuli datang bersama penerjemah bahasa isyarat membebankan tanggung jawab kepada orang tersebut, bukan menyediakan akses.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Meminta orang dengan gangguan penglihatan datang bersama pendamping untuk masuk restoran adalah diskriminatif.</p>
  <p><strong>Pilihan 4 benar.</strong> Menyediakan materi dengan bahasa mudah sesuai permintaan adalah reasonable accommodation yang membantu partisipasi dalam rapat.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Meminta surat diagnosis dokter untuk kontrak apartemen hanya karena精神障害 dapat menjadi diskriminasi.</p>
  <p><strong>Intinya:</strong>合理的配慮 berarti menyesuaikan cara layanan agar orang dengan disabilitas bisa berpartisipasi, bukan meminta mereka membawa beban tambahan.</p>
</section>`],
  ['2018-013', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Kursi roda.</strong></p>
  <p>補装具 adalah alat yang membantu mengganti atau melengkapi fungsi tubuh yang hilang atau terganggu. Contohnya prostesis, orthosis, kursi roda, tongkat, mata palsu, dan alat bantu dengar.</p>
  <p><strong>Pilihan 1 benar.</strong> Kursi roda termasuk補装具 karena membantu mobilitas orang dengan gangguan fungsi tubuh.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Handrail adalah modifikasi lingkungan atau alat bantu rumah, bukan補装具.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Ramp juga termasuk pengaturan lingkungan, bukan補装具 yang dikenakan atau digunakan langsung sebagai pengganti fungsi tubuh.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Alat pencegah luka tekan termasuk福祉用具, bukan補装具.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Bak mandi sederhana termasuk alat bantu生活 atau福祉用具, bukan補装具.</p>
  <p><strong>Intinya:</strong>補装具 adalah alat untuk melengkapi fungsi tubuh, dan kursi roda termasuk di dalamnya.</p>
</section>`],
  ['2018-014', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Pemeriksaan penyakit gaya hidup termasuk di dalamnya.</strong></p>
  <p>特定健康診査 adalah pemeriksaan kesehatan untuk menemukan risiko penyakit gaya hidup, terutama metabolic syndrome, pada peserta asuransi usia 40 sampai 74 tahun.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Yang diperiksa adalah腹囲 atau lingkar perut, bukan胸囲 atau lingkar dada.</p>
  <p><strong>Pilihan 2 benar.</strong> Pemeriksaan seperti tekanan darah, lipid, dan gula darah berkaitan dengan penyakit gaya hidup.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Cancer screening tidak termasuk特定健康診査.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong>特定保健指導 diberikan kepada orang yang hasil pemeriksaannya menunjukkan risiko tinggi, bukan semua yang menginginkan.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Targetnya adalah peserta asuransi usia 40 sampai 74 tahun, bukan 75 tahun ke atas.</p>
  <p><strong>Intinya:</strong>特定健診 = cek risiko penyakit gaya hidup pada usia 40-74 tahun.</p>
</section>`],
  ['2018-015', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Meminta care manager yang bertanggung jawab untuk mempertimbangkan solusi.</strong></p>
  <p>Fさん ingin berhenti訪問介護 karena tidak mampu membayar. Ini bukan keputusan yang boleh langsung diterima oleh訪問介護員 sendiri, karena berhenti layanan dapat membahayakan kehidupan di rumah.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Melapor seolah-olah layanan pasti berhenti tidak tepat. Masalahnya harus dibahas dulu.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Menyarankan langsung meminta bantuan keluarga bukan tugas utama訪問介護員 dan belum tentu sesuai kondisi.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Menyarankan langsung生活保護 juga terlalu cepat. Perlu asesmen dan koordinasi.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Menyarankan pinjaman ke bank bisa menambah masalah dan bukan peran訪問介護員.</p>
  <p><strong>Pilihan 5 benar.</strong> Care manager perlu diberi informasi agar dapat meninjau layanan, biaya,制度, dan dukungan yang sesuai.</p>
  <p><strong>Intinya:</strong> jika pengguna ingin berhenti layanan karena biaya, koordinasikan denganケアマネ, jangan memutuskan sendiri.</p>
</section>`],
  ['2018-016', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Penghuni dapat menggunakan layanan介護保険 sesuai kebutuhan.</strong></p>
  <p>サービス付き高齢者向け住宅 adalah hunian untuk lansia yang menyediakan layanan dasar seperti pemantauan kondisi dan konsultasi kehidupan. Jika membutuhkan介護, penghuni dapat memakai layanan介護保険 dari luar.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Dapur, kamar mandi, dan penyimpanan boleh menjadi fasilitas bersama dalam syarat tertentu, tidak selalu wajib ada di setiap unit.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Luas kamar prinsipnya 25 m2 atau lebih, dan bisa 18 m2 atau lebih jika ada ruang bersama yang memadai.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Penyediaan makanan tidak wajib. Ada penghuni yang memasak sendiri.</p>
  <p><strong>Pilihan 4 benar.</strong> Jika membutuhkan介護, penghuni dapat menggunakan layanan介護保険 sesuai kebutuhan.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Targetnya tidak hanya lansia tunggal. Pasangan juga bisa tinggal.</p>
  <p><strong>Intinya:</strong>サ高住 adalah hunian lansia dengan dukungan dasar; layanan介護 bisa digunakan sesuai kebutuhan.</p>
</section>`],
  ['2018-017', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Selama bekerja sebagai介護福祉士, dapat tinggal di Jepang.</strong></p>
  <p>EPA menerima calon介護福祉士 dari negara tertentu seperti Indonesia, Filipina, dan Vietnam. Setelah lulus dan bekerja sebagai介護福祉士, mereka dapat tinggal di Jepang selama tetap menjalankan pekerjaan tersebut.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Penerimaan calon介護福祉士 EPA dimulai bukan tahun 2002, tetapi sejak sekitar 2008.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Negara target bukan enam negara Asia Tenggara, tetapi Indonesia, Filipina, dan Vietnam pada konteks soal.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Syarat fasilitas bukan 20%職員介護福祉士, tetapi proporsi yang lebih tinggi sesuai ketentuan.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Masa tinggal calon介護福祉士 bukan 3 tahun, tetapi sampai 4 tahun sebagai batas umum untuk kandidat.</p>
  <p><strong>Pilihan 5 benar.</strong> Setelah menjadi介護福祉士 dan bekerja di bidang介護, tinggal di Jepang dapat dilanjutkan.</p>
  <p><strong>Intinya:</strong> EPA kandidat perlu lulus介護福祉士; setelah itu dapat tinggal selama bekerja sebagai介護福祉士.</p>
</section>`],
  ['2018-018', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Tugas介護福祉士 mencakup memberi bimbingan tentang介護 kepada caregiver.</strong></p>
  <p>社会福祉士及び介護福祉士法 mendefinisikan業務介護福祉士 bukan hanya melakukan介護, tetapi juga memberi arahan atau bimbingan terkait介護 kepada orang yang merawat.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Tidak semua orang yang bekerja di介護 boleh menyebut diri介護福祉士. Ini adalah nama資格.</p>
  <p><strong>Pilihan 2 benar.</strong> Dalam業務介護福祉士 termasuk memberi指導 tentang介護 kepada caregiver.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Untuk menjadi介護福祉士 harus memenuhi syarat資格 dan登録. Pernyataan ini tidak tepat sesuai hukum.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Hukuman 1 tahun penjara atau denda berkaitan dengan pelanggaran rahasia, bukan sekadar信用失墜行為.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Seseorang baru boleh menyebut diri介護福祉士 setelah terdaftar dalam介護福祉士登録簿, bukan hanya setelah lulus ujian.</p>
  <p><strong>Intinya:</strong>介護福祉士 adalah nama資格 terdaftar dan tugasnya juga mencakup membimbing caregiver.</p>
</section>`],
  ['2018-019', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mendukung agar tetap bisa berpartisipasi dalam masyarakat meskipun menerima介護.</strong></p>
  <p>自立 dalam介護 bukan berarti melakukan semuanya sendirian tanpa bantuan. Kemandirian berarti hidup sesuai kehendak dan kemampuan, termasuk tetap terhubung dengan masyarakat.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Rencana介護 tidak boleh hanya berpusat pada latihan pemulihan fungsi. Kehidupan dan pilihan pengguna juga penting.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong>自立 bukan berarti tanpa bantuan sama sekali. Bantuan yang tepat justru dapat mendukung kemandirian.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Pandangan介護者 tidak boleh lebih diutamakan dari kehendak pengguna.</p>
  <p><strong>Pilihan 4 benar.</strong> Mampu berpartisipasi dalam masyarakat dengan dukungan介護 adalah bentuk自立 yang penting.</p>
  <p><strong>Pilihan 5 kurang tepat.</strong> Membiarkan pengguna berjam-jam sampai selesai sendiri dapat menjadi tidak manusiawi dan tidak aman. Dukungan perlu disesuaikan.</p>
  <p><strong>Intinya:</strong>自立支援 adalah mendukung hidup yang dipilih pengguna, termasuk社会参加, bukan memaksa melakukan semuanya sendiri.</p>
</section>`],
  ['2018-020', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mendengarkan secara detail cerita Hさん saat masih bekerja.</strong></p>
  <p>Hさん memiliki認知症, riwayat sebagai perawat dan kepala perawat, serta menolak mandi siang karena merasa masih punya pekerjaan. Respons yang tepat adalah memahami makna di balik ucapan dan riwayat hidupnya.</p>
  <p><strong>Pilihan 1 kurang tepat.</strong> Menjelaskan bahwa tidak bisa diperlakukan khusus tidak akan menyelesaikan penolakan, apalagi pada認知症.</p>
  <p><strong>Pilihan 2 kurang tepat.</strong> Mengganti menjadi清拭 malam hanya mengatasi permukaan masalah, bukan memahami alasan penolakan.</p>
  <p><strong>Pilihan 3 kurang tepat.</strong> Menyerahkan対応 kepada perawat fasilitas adalah melempar tanggung jawab.介護職 tetap perlu terlibat.</p>
  <p><strong>Pilihan 4 kurang tepat.</strong> Keluarga menjelaskan bahwa ia sudah pensiun belum tentu diterima karena gangguan memori dan realitas認知症.</p>
  <p><strong>Pilihan 5 benar.</strong> Mendengarkan cerita masa kerja membantu memahami identitas, kebanggaan, dan alasan ia menolak mandi pada siang hari.</p>
  <p><strong>Intinya:</strong> pada認知症, jangan langsung membantah. Dengarkan riwayat hidup dan cari makna di balik perilaku.</p>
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
console.log(`Updated ${updated} explanations for 2018 batch 011-020.`);
