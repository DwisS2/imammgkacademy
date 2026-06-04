import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = new Map([
  ['2020-011', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menteri Kesehatan, Tenaga Kerja, dan Kesejahteraan harus menetapkan pedoman dasar.</strong></p>
  <p>Soal ini membahas障害福祉計画.</p>
  <p><strong>Intinya:</strong>障害福祉計画 dibuat oleh都道府県 dan市町村 berdasarkan指針 dasar nasional.</p>
  <p><strong>Pilihan 1 benar.</strong> 厚生労働大臣 harus menetapkan基本的な指針 sebagai dasar penyusunan rencana.</p>
  <p><strong>Pilihan 2 salah.</strong> Penyusunan oleh都道府県 bukan sekadar努力義務, tetapi kewajiban.</p>
  <p><strong>Pilihan 3 salah.</strong> 市町村 juga wajib menyusun障害福祉計画, biasanya dengan periode 3 tahun.</p>
  <p><strong>Pilihan 4 salah.</strong> Periode障害児福祉計画 dan障害福祉計画 sama, bukan berbeda.</p>
  <p><strong>Pilihan 5 salah.</strong> Target tentang promosi budaya, seni, dan olahraga tidak menjadi kewajiban utama dalam pilihan ini.</p>
  <p><strong>Kesimpulan:</strong> dasar rencana障害福祉 dimulai dari pedoman厚生労働大臣. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2020-012', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mengajukan permohonan支給障害福祉サービス（居宅介護） ke loket市町村 tempat tinggal.</strong></p>
  <p>Soal ini menanyakan prosedur pertama untuk memakai居宅介護 dalam障害者総合支援法.</p>
  <p><strong>Intinya:</strong> langkah awal memakai障害福祉サービス adalah mengajukan申請 ke市町村, bukan langsung kontrak dengan事業所.</p>
  <p><strong>Pilihan 1 salah.</strong> 地域包括支援センター terutama相談 untuk介護保険 lansia, bukan prosedur awal layanan障害福祉 ini.</p>
  <p><strong>Pilihan 2 salah.</strong> Surat dokter bisa diperlukan dalam proses, tetapi bukan langkah pertama yang paling tepat.</p>
  <p><strong>Pilihan 3 salah.</strong> Kontrak dengan事業所 dilakukan setelah申請, penilaian, dan rencana layanan.</p>
  <p><strong>Pilihan 4 salah.</strong> 審査会 terlibat setelah認定調査 dan proses penilaian, bukan tempat pertama mengajukan penggunaan layanan.</p>
  <p><strong>Pilihan 5 benar.</strong> Pertama, Dさん mengajukan支給申請 ke担当窓口市町村 tempat tinggal.</p>
  <p><strong>Kesimpulan:</strong> untuk mulai障害福祉サービス, langkah awal adalah申請 ke市町村. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2020-013', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 通所介護（デイサービス）.</strong></p>
  <p>Soal ini membahas共生型サービス yang dibuat pada 2018.</p>
  <p><strong>Intinya:</strong>共生型サービス memungkinkan layanan介護保険 dan障害福祉 diberikan di tempat yang sama untuk layanan tertentu, seperti home help, day service, dan short stay.</p>
  <p><strong>Pilihan 1 salah.</strong> 訪問看護 bukan contoh utama対象共生型サービス dalam pilihan ini.</p>
  <p><strong>Pilihan 2 salah.</strong> 共同生活援助 atauグループホーム bukan jawaban yang diminta di sini.</p>
  <p><strong>Pilihan 3 salah.</strong> 同行援護 bukan layanan対象 utama dalam daftar ini.</p>
  <p><strong>Pilihan 4 benar.</strong> 通所介護（デイサービス） termasuk layanan対象共生型サービス.</p>
  <p><strong>Pilihan 5 salah.</strong> 通所リハビリテーション bukan jawaban yang sesuai dalam pilihan ini.</p>
  <p><strong>Kesimpulan:</strong>共生型サービス yang sering diingat:ホームヘルプ, デイサービス, ショートステイ. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2020-014', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. “Majalah yang ingin dibaca, kita simpan ya.”</strong></p>
  <p>Soal ini membahas dukungan untuk Eさん dengan自閉症 danこだわり kuat terhadap majalah.</p>
  <p><strong>Intinya:</strong> dari sudut障害者虐待防止法,介護職 perlu menghindari sikap memaksa, menolak, atau mengabaikan perasaan pengguna.</p>
  <p><strong>Pilihan 1 salah.</strong> “Karena aturan, saya buang” menolakこだわり Eさん dan dapat memicu panik.</p>
  <p><strong>Pilihan 2 benar.</strong> Kalimat ini menerima keinginan Eさん dan memberi rasa aman. Ini membantu kestabilan emosi.</p>
  <p><strong>Pilihan 3 salah.</strong> Mengatakan akan didaur ulang tanpa persetujuan Eさん tetap tidak menghormati perasaannya.</p>
  <p><strong>Pilihan 4 salah.</strong> “Tidak bisa memberikan majalah ini” menolak kebutuhan/keinginan Eさん secara langsung.</p>
  <p><strong>Pilihan 5 salah.</strong> Majalah baru tidak otomatis menggantikan majalah yang menjadi objekこだわり.</p>
  <p><strong>Kesimpulan:</strong> padaこだわり自閉症, terima dulu perasaannya dan kurangi pemicu panik. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2020-015', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Dalam statistik nasional 2018, permohonan terbanyak di antara補助・保佐・後見 adalah後見.</strong></p>
  <p>Soal ini membahas成年後見制度 dan statistik nasional 2018.</p>
  <p><strong>Intinya:</strong> dalam成年後見制度, kategori後見 digunakan saat kemampuan menilai sangat kurang, dan pada statistik tersebut permohonannya paling banyak.</p>
  <p><strong>Pilihan 1 benar.</strong> Dari補助,保佐,後見, yang paling banyak diajukan adalah後見.</p>
  <p><strong>Pilihan 2 salah.</strong> 親族後見人 bukan 70%; dalam statistik sekitar seperempat, bukan mayoritas besar.</p>
  <p><strong>Pilihan 3 salah.</strong> 成年後見人 melakukan pengelolaan hukum/keuangan dan kontrak, tetapi tidak melakukan介護 fisik langsung.</p>
  <p><strong>Pilihan 4 salah.</strong> Dalam任意後見制度,本人 memilih calon任意後見人 melalui kontrak. Bukan家庭裁判所 memilih dari kandidat seperti法定後見.</p>
  <p><strong>Pilihan 5 salah.</strong> 成年後見制度利用支援事業 dapat membantu biaya報酬後見人 sesuai ketentuan.</p>
  <p><strong>Kesimpulan:</strong> statistik 2018: permohonan paling banyak adalah後見. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2020-016', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Perlindungan diberikan setelah memanfaatkan aset dan kemampuan yang ada.</strong></p>
  <p>Soal ini membahas補足性の原理 dalam生活保護法.</p>
  <p><strong>Intinya:</strong>生活保護 melengkapi bagian yang masih kurang setelah orang menggunakan aset, kemampuan, dan bantuan lain yang dapat dipakai.</p>
  <p><strong>Pilihan 1 salah.</strong> Perlindungan oleh tanggung jawab negara adalah国家責任の原理.</p>
  <p><strong>Pilihan 2 salah.</strong> Perlindungan tanpa diskriminasi untuk semua warga adalah無差別平等の原理.</p>
  <p><strong>Pilihan 3 salah.</strong> Menjamin kehidupan minimum yang sehat dan berbudaya adalah最低生活保障の原理.</p>
  <p><strong>Pilihan 4 benar.</strong> Menggunakan aset dan kemampuan terlebih dahulu, lalu生活保護 menutupi kekurangannya, adalah補足性の原理.</p>
  <p><strong>Pilihan 5 salah.</strong> Perlindungan sesuai kebutuhan individu/rumah tangga lebih dekat ke必要即応の原則, bukan補足性.</p>
  <p><strong>Kesimpulan:</strong>補足性 berarti生活保護 “melengkapi yang kurang” setelah sumber lain digunakan. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2020-017', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. “Bagaimana kalau Anda berada di dekatnya dan membuat kopi bersama Fさん?”</strong></p>
  <p>Soal ini membahas dukungan keluarga untuk Fさん dengan認知症 yang masih ingin menjalankan rutinitas membuat kopi.</p>
  <p><strong>Intinya:</strong> jangan langsung mengambil alih kegiatan yang bermakna bagi pengguna. Dukung agar ia tetap bisa melakukannya dengan aman dan percaya diri.</p>
  <p><strong>Pilihan 1 benar.</strong> Suami mendampingi dan membuat kopi bersama Fさん. Ini menghormati日課,意欲, dan peran Fさん.</p>
  <p><strong>Pilihan 2 salah.</strong> Pergi ke kafe tidak menjawab keinginan Fさん untuk “membuat kopi”.</p>
  <p><strong>Pilihan 3 salah.</strong> Membeli kopi siap minum juga menghilangkan kesempatan Fさん melakukan rutinitasnya.</p>
  <p><strong>Pilihan 4 salah.</strong>介護職 belajar dari Fさん dapat menyenangkan, tetapi peran pendamping utama di rumah adalah suami dan tujuannya mendukung Fさん.</p>
  <p><strong>Pilihan 5 salah.</strong> Alat baru bisa membuat Fさん makin bingung karena認知症. Tidak otomatis menyelesaikan masalah.</p>
  <p><strong>Kesimpulan:</strong> dukungan terbaik adalah mempertahankan rutinitas bermakna dengan pendampingan. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2020-018', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menganjurkan ikut klub haiku di fasilitas sambil berdandan.</strong></p>
  <p>Soal ini membahas生活支援 berdasarkanノーマライゼーション untuk Gさん.</p>
  <p><strong>Intinya:</strong> normalization berarti membantu orang tetap menjalani kehidupan yang bermakna dan mendekati kebiasaan sebelumnya, bukan hanya aman secara fisik.</p>
  <p><strong>Pilihan 1 salah.</strong> Menyarankan memotong rambut panjang demi kemudahan洗髪 mengabaikan kesukaan Gさん terhadap gaya rambut.</p>
  <p><strong>Pilihan 2 salah.</strong> Memaksa mengikuti jam fasilitas mengabaikan個別支援.</p>
  <p><strong>Pilihan 3 salah.</strong> Karena sedih, justru perlu kesempatan beraktivitas dan berhubungan dengan orang lain, bukan hanya tinggal di kamar.</p>
  <p><strong>Pilihan 4 benar.</strong> Gさん dulu menikmati美容院 dan俳句教室. Berdandan dan ikut俳句クラブ mempertahankan minat dan kehidupan bermakna.</p>
  <p><strong>Pilihan 5 salah.</strong> Menggunakan kursi roda hanya untuk pencegahan jatuh dapat menurunkanADL jika sebenarnya masih bisa dilatih/ditopang.</p>
  <p><strong>Kesimpulan:</strong> normalization mendukung “hidup seperti dirinya sendiri”. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2020-019', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Jika permukaan lantai lembut, keseimbangan mudah hilang.</strong></p>
  <p>Soal ini menanyakan hubungan環境因子 dan心身機能 dalamICF.</p>
  <p><strong>Intinya:</strong> lingkungan dapat memengaruhi fungsi tubuh. Pada pilihan benar, lantai adalah環境因子 dan keseimbangan adalah心身機能.</p>
  <p><strong>Pilihan 1 salah.</strong> Lampu meja adalah環境因子, tetapi membaca adalah参加/aktivitas bermakna, bukan心身機能.</p>
  <p><strong>Pilihan 2 salah.</strong> Kursi roda adalah環境因子, pergi ke museum adalah参加.</p>
  <p><strong>Pilihan 3 salah.</strong> Penurunan pendengaran berkaitan dengan心身機能/身体構造, sedangkan komunikasi adalah活動.</p>
  <p><strong>Pilihan 4 salah.</strong> Stres lebih dekat ke健康状態/心理, dan penurunan vitalitas adalah心身機能, tetapi bukan hubungan環境因子 dan心身機能.</p>
  <p><strong>Pilihan 5 benar.</strong> Sifat permukaan lantai adalah環境因子. Kehilangan keseimbangan berkaitan dengan心身機能.</p>
  <p><strong>Kesimpulan:</strong> lantai lembut memengaruhi fungsi keseimbangan. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2020-020', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Memastikan keinginan Hさん dan melanjutkan penggunaan futon di tatami seperti sebelumnya.</strong></p>
  <p>Soal ini membahas対応ホームヘルパー untuk Hさん denganアルツハイマー型認知症 yang ingin mempertahankan kehidupan sebelumnya.</p>
  <p><strong>Intinya:</strong> pada認知症, perubahan lingkungan dan kebiasaan dapat membuat bingung. Kebiasaan lama yang aman sebaiknya dipertahankan sambil memastikan keinginan本人.</p>
  <p><strong>Pilihan 1 benar.</strong> Mengonfirmasi keinginan Hさん lalu tetap memakai布団 di畳 seperti sebelumnya menghormati生活歴 dan安心感.</p>
  <p><strong>Pilihan 2 salah.</strong> Mengganti手ぬぐい menjadiバスタオル tanpa kebutuhan jelas mengubah kebiasaan Hさん.</p>
  <p><strong>Pilihan 3 salah.</strong> Memakaikan apron berdasarkan keputusanホームヘルパー saja tidak menghormati意思 Hさん.</p>
  <p><strong>Pilihan 4 salah.</strong> Memindahkan vacuum tanpa確認 bisa membuat Hさん bingung karena barang tidak berada di tempat biasa.</p>
  <p><strong>Pilihan 5 salah.</strong> Mengubah tata letak furnitur dapat mengganggu orientasi dan rasa aman Hさん.</p>
  <p><strong>Kesimpulan:</strong> untuk認知症, pertahankan kebiasaan dan lingkungan familiar jika aman. Jadi jawaban yang tepat adalah pilihan 1.</p>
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
console.log(`Updated ${updated} explanations for 2020 batch 011-020.`);
