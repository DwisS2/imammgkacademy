import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = new Map([
  ['2021-011', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Pada saat masuk ke Uグループホーム, membuat rencana pelayanan認知症対応型共同生活介護.</strong></p>
  <p>Soal ini menanyakan siapa yang tepat membuat rencana layanan ketika Cさん masuk keグループホーム untuk lansia dengan demensia.</p>
  <p><strong>Intinya:</strong> jika seseorang tinggal di認知症対応型共同生活介護, rencana layanannya dibuat oleh介護支援専門員 yang ada diグループホーム tersebut.</p>
  <p><strong>Pilihan 1 salah.</strong> 訪問介護 yang sebelumnya digunakan tidak dilanjutkan dengan menghubungi地域包括支援センター. Setelah tinggal diグループホーム, layanan utama diberikan di dalamグループホーム.</p>
  <p><strong>Pilihan 2 benar.</strong> Saat Cさん masuk ke Uグループホーム,介護支援専門員 di tempat itu perlu membuat認知症対応型共同生活介護計画. Rencana ini menjadi dasar bantuan sehari-hari sesuai kondisi dan kebutuhan Cさん.</p>
  <p><strong>Pilihan 3 salah.</strong> Rencana tidak dibuat oleh事業所居宅介護支援 di luar. Untuk penghuniグループホーム, rencana dibuat oleh pihakグループホーム.</p>
  <p><strong>Pilihan 4 salah.</strong> Walaupun Cさん memiliki認知症, penjelasan dan persetujuan tetap perlu diupayakan sesuai kemampuan pemahaman Cさん. Tidak boleh langsung dihilangkan hanya karena ada demensia.</p>
  <p><strong>Pilihan 5 salah.</strong> 通所介護 di daerah tidak dimasukkan sebagai layanan utama dalam rencanaグループホーム. Kebutuhan harian Cさん ditangani melalui layanan diグループホーム.</p>
  <p><strong>Kesimpulan:</strong> ketika pengguna masuk ke認知症対応型共同生活介護, rencana layanan dibuat oleh介護支援専門員 di施設 tersebut. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-012', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menata kondisi agar orang dengan disabilitas dapat hidup sebagai anggota masyarakat di daerahnya.</strong></p>
  <p>Soal ini menanyakan artiノーマライゼーション atau normalization.</p>
  <p><strong>Intinya:</strong> normalization adalah pemikiran bahwa orang dengan disabilitas juga berhak hidup di masyarakat dengan kehidupan yang sebisa mungkin biasa dan wajar seperti warga lain.</p>
  <p><strong>Pilihan 1 salah.</strong> Mengatur penggunaan layanan福祉,保健,医療 secara menyeluruh lebih dekat denganケアマネジメント, bukan definisi normalization.</p>
  <p><strong>Pilihan 2 salah.</strong> Membuat jaringan keluarga, tetangga, dan relawan adalah dukungan informal atau dukungan komunitas. Itu penting, tetapi bukan arti utama normalization.</p>
  <p><strong>Pilihan 3 salah.</strong> Membantu pengguna memperoleh kekuatan untuk menyelesaikan masalah sendiri adalahエンパワメント.</p>
  <p><strong>Pilihan 4 benar.</strong> Orang dengan disabilitas tidak dipisahkan dari masyarakat, tetapi didukung agar bisa hidup sebagai bagian dari地域社会. Inilah inti dari normalization.</p>
  <p><strong>Pilihan 5 salah.</strong> Memahami kondisi fisik, mental, dan kebutuhan pengguna adalahアセスメント atau pemantauan, bukan normalization.</p>
  <p><strong>Kesimpulan:</strong> kata kunci normalization adalah “hidup di masyarakat”, “kehidupan yang wajar”, dan “sebagai anggota masyarakat”. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-013', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Layanan yang sedang digunakan sekarang dapat terus digunakan.</strong></p>
  <p>Soal ini membahas pengguna障害福祉サービス yang akan berusia 65 tahun dan hubungannya dengan共生型サービス.</p>
  <p><strong>Intinya:</strong>共生型サービス dibuat agar layanan untuk障害福祉 dan介護保険 dapat lebih mudah tersambung, sehingga pengguna tidak tiba-tiba kehilangan tempat layanan yang sudah dikenalnya.</p>
  <p><strong>Pilihan 1 salah.</strong> Tidak berarti Dさん harus pindah ke layanan yang seluruhnya baru hanya karena berusia 65 tahun.</p>
  <p><strong>Pilihan 2 salah.</strong> Tidak tepat mengatakan bahwa layanan saat ini pasti tidak bisa digunakan setelah 65 tahun. Justru共生型サービス mendukung kelanjutan layanan.</p>
  <p><strong>Pilihan 3 benar.</strong> Karena事業所 yang digunakan adalah共生型サービス, Dさん dapat terus menggunakan layanan yang sama setelah masuk usia 65 tahun, selama sesuai dengan ketentuan dan kebutuhan layanan.</p>
  <p><strong>Pilihan 4 salah.</strong> Tidak tepat meminta Dさん langsung mencari施設. Kebutuhan Dさん adalah kelanjutan layanan di rumah.</p>
  <p><strong>Pilihan 5 salah.</strong> Tidak tepat mengatakan bahwa setelah 65 tahun semua layanan障害者総合支援法 otomatis berhenti total dalam konteks ini. Perlu melihat sistem介護保険 dan layanan共生型.</p>
  <p><strong>Kesimpulan:</strong> kalau soal menyebut共生型サービス, pikirkan “layanan bisa berlanjut lintas sistem”. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2021-014', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Orang berusia 18 tahun ke atas.</strong></p>
  <p>Soal ini menanyakan definisi障害者 menurut障害者総合支援法.</p>
  <p><strong>Intinya:</strong> dalam障害者総合支援法, “障害者” pada dasarnya mengacu pada orang berusia 18 tahun ke atas yang memiliki disabilitas tertentu.</p>
  <p><strong>Pilihan 1 benar.</strong> Usia 18 tahun ke atas adalah bagian penting dari definisi障害者 dalam hukum ini.</p>
  <p><strong>Pilihan 2 salah.</strong> Tidak ada batas bahwa orang harus berusia di bawah 65 tahun. Orang yang lebih tua juga dapat termasuk, walaupun hubungan dengan介護保険 perlu diperhatikan.</p>
  <p><strong>Pilihan 3 salah.</strong> Orang dengan難病 tertentu tidak dikecualikan. Mereka juga dapat menjadi対象 layanan sesuai ketentuan.</p>
  <p><strong>Pilihan 4 salah.</strong> 発達障害 tidak dikecualikan dari対象.</p>
  <p><strong>Pilihan 5 salah.</strong> Gangguan karena zat psikoaktif termasuk dalam bidang精神障害, sehingga tidak otomatis dikecualikan.</p>
  <p><strong>Kesimpulan:</strong> untuk definisi障害者 dalam障害者総合支援法, poin yang paling tepat pada pilihan adalah “18歳以上”. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-015', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 市町村審査会.</strong></p>
  <p>Soal ini menanyakan lembaga yang melakukan penilaian untuk障害支援区分.</p>
  <p><strong>Intinya:</strong>障害支援区分 adalah dasar untuk menilai seberapa besar kebutuhan bantuan seseorang. Penilaian akhirnya dilakukan melalui市町村審査会.</p>
  <p><strong>Pilihan 1 salah.</strong> 身体障害者更生相談所 berkaitan dengan相談 dan判定 tertentu untuk penyandang disabilitas fisik, tetapi bukan lembaga penilai障害支援区分.</p>
  <p><strong>Pilihan 2 salah.</strong> 協議会 adalah tempat koordinasi dan pembahasan課題 daerah dalam sistem障害福祉. Bukan lembaga penilai障害支援区分.</p>
  <p><strong>Pilihan 3 salah.</strong> 基幹相談支援センター berperan dalam相談支援 dan dukungan koordinasi, tetapi tidak menjadi審査会 untuk障害支援区分.</p>
  <p><strong>Pilihan 4 salah.</strong> 居宅介護事業所 menyediakan layanan, bukan menilai障害支援区分.</p>
  <p><strong>Pilihan 5 benar.</strong> 市町村審査会 menilai dan memeriksa tingkat kebutuhan bantuan berdasarkan data dan hasil investigasi.</p>
  <p><strong>Kesimpulan:</strong> kalau ditanya penilaian障害支援区分, jawabannya adalah市町村審査会. Jadi pilihan yang tepat adalah 5.</p>
</section>`],
  ['2021-016', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Yang termasuk adalah tindakan oleh養護者 dan oleh従事者施設介護等.</strong></p>
  <p>Soal ini membahas isi高齢者虐待防止法 atau hukum pencegahan kekerasan terhadap lansia.</p>
  <p><strong>Intinya:</strong> kekerasan terhadap lansia dapat dilakukan oleh keluarga/pengasuh di rumah maupun oleh petugas fasilitas atau layanan介護.</p>
  <p><strong>Pilihan 1 benar.</strong> Hukum ini mencakup虐待 oleh養護者 dan juga oleh介護施設従事者等. Jadi pelaku tidak hanya keluarga, tetapi juga bisa petugas layanan.</p>
  <p><strong>Pilihan 2 salah.</strong> Jenis虐待 tidak hanya身体的,心理的, dan経済的. Termasuk juga性的虐待 dan介護・世話の放棄 atauネグレクト.</p>
  <p><strong>Pilihan 3 salah.</strong> Jika menemukan dugaan虐待, laporan dilakukan ke市町村, bukan hanya ke direktur fasilitas.</p>
  <p><strong>Pilihan 4 salah.</strong> Saat立入調査, kehadiran polisi tidak selalu wajib. Polisi dapat diminta membantu jika diperlukan untuk keselamatan.</p>
  <p><strong>Pilihan 5 salah.</strong> Tidak perlu memastikan semua fakta sampai final sebelum melapor. Jika ada dugaan虐待, harus segera melapor agar perlindungan bisa dilakukan.</p>
  <p><strong>Kesimpulan:</strong> dalam虐待, prinsipnya cepat melapor saat ada dugaan. Hukum ini mencakup pengasuh dan petugas fasilitas. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-017', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Penyakit atau介護 keluarga.</strong></p>
  <p>Soal ini menanyakan hasil調査国民生活基礎調査 tahun 2016 tentang penyebab悩み danストレス pada主な介護者 yang tinggal bersama要介護者.</p>
  <p><strong>Intinya:</strong> bagi orang yang merawat anggota keluarga di rumah, beban terbesar sering berkaitan langsung dengan penyakit dan介護 keluarga.</p>
  <p><strong>Pilihan 1 benar.</strong> Dalam hasil調査 tersebut, penyebab terbesar悩み atauストレス adalah家族の病気や介護. Ini sesuai dengan situasi pengasuh utama yang tinggal bersama orang yang membutuhkan介護.</p>
  <p><strong>Pilihan 2 salah.</strong> Penyakit atau介護 diri sendiri juga dapat menjadi beban, tetapi bukan yang paling besar dalam pertanyaan ini.</p>
  <p><strong>Pilihan 3 salah.</strong> Hubungan keluarga dapat menjadi sumber stres, tetapi bukan jawaban nomor satu dalam data yang ditanyakan.</p>
  <p><strong>Pilihan 4 salah.</strong> Pendapatan, ekonomi rumah tangga, dan utang juga penting, tetapi bukan penyebab terbesar pada konteks ini.</p>
  <p><strong>Pilihan 5 salah.</strong> Tidak punya waktu bebas juga sering dialami介護者, tetapi bukan hasil terbesar dalam pilihan ini.</p>
  <p><strong>Kesimpulan:</strong> saat soal menanyakan stres pengasuh utama yang tinggal bersama, fokusnya adalah beban penyakit dan介護 keluarga. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-018', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. ヴォルフェンスベルガー（Wolfensberger, W.）.</strong></p>
  <p>Soal ini menanyakan tokoh yang mengusulkanソーシャルロール・バロリゼーション, yaitu memperoleh peran sosial yang bernilai.</p>
  <p><strong>Intinya:</strong>ソーシャルロール・バロリゼーション dikaitkan denganヴォルフェンスベルガー.</p>
  <p><strong>Pilihan 1 salah.</strong> バンク・ミケルセン dikenal dengan konsepノーマライゼーション, bukan Social Role Valorization.</p>
  <p><strong>Pilihan 2 benar.</strong> ヴォルフェンスベルガー mengembangkan Social Role Valorization, yaitu gagasan bahwa orang yang rentan atau disabilitas perlu didukung agar memiliki peran sosial yang dihargai.</p>
  <p><strong>Pilihan 3 salah.</strong> メイヤロフ dikenal dengan konsepケアリング atau caring.</p>
  <p><strong>Pilihan 4 salah.</strong> キットウッド dikenal denganパーソン・センタード・ケア dalam bidang認知症ケア.</p>
  <p><strong>Pilihan 5 salah.</strong> ニィリエ dikenal dengan “8 prinsip normalization”.</p>
  <p><strong>Kesimpulan:</strong> Social Role Valorization = Wolfensberger. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2021-019', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Putrinya tinggal dekat dan datang berkunjung setiap hari.</strong></p>
  <p>Soal ini menanyakan faktor環境因子 dalamICF.</p>
  <p><strong>Intinya:</strong> dalamICF,環境因子 adalah faktor di sekitar orang tersebut, misalnya keluarga, bantuan, layanan, rumah, alat bantu, dan lingkungan sosial.</p>
  <p><strong>Pilihan 1 salah.</strong> アルツハイマー型認知症 adalah kondisi kesehatan atau penyakit, bukan lingkungan.</p>
  <p><strong>Pilihan 2 salah.</strong> Obat diabetes berkaitan dengan kondisi kesehatan dan pengobatan, bukan faktor lingkungan dalam pilihan yang paling tepat.</p>
  <p><strong>Pilihan 3 salah.</strong> Tidak suka dokter adalah sikap atau faktor pribadi, bukan環境因子.</p>
  <p><strong>Pilihan 4 salah.</strong> Pernah menjadi ketua町内会 adalah riwayat hidup atau faktor pribadi.</p>
  <p><strong>Pilihan 5 benar.</strong> Putri yang tinggal dekat dan berkunjung setiap hari adalah dukungan keluarga. Ini termasuk環境因子 karena berada di sekitar orang tersebut dan memengaruhi kehidupan sehari-hari.</p>
  <p><strong>Kesimpulan:</strong> kalau pilihan menunjukkan keluarga, dukungan, atau lingkungan sekitar, itu kuat sebagai環境因子. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-020', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengingatkan minum obat dan memastikan di dekatnya.</strong></p>
  <p>Soal ini menanyakan bantuan見守り的援助, yaitu bantuan dengan cara mengawasi, mengingatkan, dan mendukung agar pengguna tetap melakukan sendiri sebanyak mungkin.</p>
  <p><strong>Intinya:</strong>見守り的援助 bukan berarti semua pekerjaan dilakukan oleh介護職. Pengguna tetap menjadi pelaku utama, sementara介護職 memberi isyarat, konfirmasi, atau pengawasan.</p>
  <p><strong>Pilihan 1 salah.</strong> Memilah sampah untuk pengguna berarti介護職 melakukan tugasnya. Ini bukan見守り的援助.</p>
  <p><strong>Pilihan 2 salah.</strong> Merapikan isi kulkas untuk pengguna juga berarti tugasnya diambil alih oleh介護職.</p>
  <p><strong>Pilihan 3 salah.</strong> Mengganti尿パッド tanpa berbicara dengan pengguna bukan bantuan yang mendukung kemandirian. Ini juga kurang menghargai keterlibatan pengguna.</p>
  <p><strong>Pilihan 4 benar.</strong> Mengingatkan waktu minum obat lalu memastikan di dekatnya adalah contoh見守り. Pengguna tetap melakukan tindakan utama,介護職 hanya mendukung agar aman dan tidak lupa.</p>
  <p><strong>Pilihan 5 salah.</strong> Melipat cucian sementara pengguna menonton TV berarti介護職 mengerjakan tugas tersebut. Ini bukan contoh dukungan untuk mempertahankan kemandirian.</p>
  <p><strong>Kesimpulan:</strong> kata kunci見守り的援助 adalah “tidak langsung mengambil alih”, tetapi mendampingi agar pengguna bisa melakukan sendiri. Jadi jawaban yang tepat adalah pilihan 4.</p>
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
console.log(`Updated ${updated} explanations for 2021 batch 011-020.`);
