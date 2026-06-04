import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = new Map([
  ['2021-121', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. エンパワメント.</strong></p>
  <p>Soal ini menanyakan dasar pemikiran ketika介護福祉職 ingin menarik keluar kekuatan Aさん dari ketertarikannya pada makanan ringan dan uang.</p>
  <p><strong>Intinya:</strong>エンパワメント berarti membantu seseorang menyadari dan menggunakan kekuatan yang sebenarnya sudah dimiliki.</p>
  <p><strong>Pilihan 1 benar.</strong> Aさん menunjukkan perhatian pada kemasanお菓子 dan硬貨. Menggunakan ketertarikan itu sebagai kekuatan untuk belajar adalah pendekatanエンパワメント.</p>
  <p><strong>Pilihan 2 salah.</strong> アドボカシー adalah membela atau menyuarakan hak/keinginan orang yang sulit menyampaikan sendiri.</p>
  <p><strong>Pilihan 3 salah.</strong> ピアサポート adalah dukungan antar orang dengan pengalaman atau posisi serupa.</p>
  <p><strong>Pilihan 4 salah.</strong> ノーマライゼーション adalah gagasan agar orang dengan disabilitas dapat hidup wajar di masyarakat seperti warga lain.</p>
  <p><strong>Pilihan 5 salah.</strong> インクルージョン adalah masyarakat yang merangkul semua orang dan memungkinkan partisipasi bersama di地域.</p>
  <p><strong>Kesimpulan:</strong> menarik kekuatan yang dimiliki本人 = エンパワメント. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2021-122', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Dapat mengoperasikan kursi roda listrik sendiri.</strong></p>
  <p>Soal ini membahas kehidupan Bさん setelah cedera頸髄 dengan fungsi tersisa sampai第5頸髄節（C5）.</p>
  <p><strong>Intinya:</strong> pada C5, gerakan menekuk siku dapat tersisa, tetapi fungsi tangan halus dan berjalan mandiri sulit. Kursi roda listrik dapat menjadi pilihan mobilitas.</p>
  <p><strong>Pilihan 1 salah.</strong> Cedera頸髄 C5 tidak memungkinkan自力歩行 sebagai gambaran umum.</p>
  <p><strong>Pilihan 2 salah.</strong> Mengoperasikan自走式標準型車いす sendiri untuk keluar rumah memerlukan fungsi lengan/tangan lebih kuat daripada C5.</p>
  <p><strong>Pilihan 3 salah.</strong> C5 biasanya masih memungkinkan呼吸自発, tidak langsung berarti kehidupan dengan ventilator seperti cedera C1-C3.</p>
  <p><strong>Pilihan 4 benar.</strong> Dengan fungsi sampai C5, Bさん dapat dilatih mengoperasikan電動車いす sesuai kemampuan.</p>
  <p><strong>Pilihan 5 salah.</strong> Pekerjaan halus dengan jari membutuhkan fungsi yang lebih rendah/lebih baik dari C5.</p>
  <p><strong>Kesimpulan:</strong> C5 = kemungkinan mengoperasikan電動車いす, bukan jalan mandiri atau kerja jari halus. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2021-123', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mengajukan ke loket市町村 untuk menerima認定障害支援区分.</strong></p>
  <p>Soal ini menanyakan prosedur yang perlu dilakukan Bさん untuk masuk障害者支援施設.</p>
  <p><strong>Intinya:</strong> untuk menggunakan障害福祉サービス seperti障害者支援施設, diperlukan認定障害支援区分.</p>
  <p><strong>Pilihan 1 salah.</strong> 居宅サービス計画 dibuat untuk layanan介護保険 di rumah, bukan prosedur utama障害福祉サービス ini.</p>
  <p><strong>Pilihan 2 salah.</strong> 要介護認定 adalah untuk介護保険, bukan untuk masuk障害者支援施設 dalam konteks障害福祉.</p>
  <p><strong>Pilihan 3 salah.</strong> 施設サービス計画 juga istilah dalam layanan施設介護保険.</p>
  <p><strong>Pilihan 4 salah.</strong> サービス等利用計画 memang penting, tetapi sebelum itu perlu認定障害支援区分 sebagai dasar penggunaan layanan.</p>
  <p><strong>Pilihan 5 benar.</strong> Untuk menggunakan障害者支援施設, Bさん perlu mengajukan認定障害支援区分 ke市町村.</p>
  <p><strong>Kesimpulan:</strong>障害福祉サービス membutuhkan障害支援区分, bukan要介護認定. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2021-124', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Bekerja sama dengan理学療法士 untuk mempertahankan dan memperbaiki fungsi gerak.</strong></p>
  <p>Soal ini menanyakan職種 yang tepat untuk mendukung Bさん agar bisa meningkatkan hal yang dapat dilakukan sendiri dan kelak hidup di地域.</p>
  <p><strong>Intinya:</strong>理学療法士 berfokus pada fungsi gerak dasar, latihan fisik, mobilitas, dan kemampuan bergerak.</p>
  <p><strong>Pilihan 1 salah.</strong> Pemulihan fungsi melalui aktivitas seperti kerajinan lebih dekat dengan作業療法士, bukan看護師.</p>
  <p><strong>Pilihan 2 benar.</strong> 理学療法士 adalah職種 yang tepat untuk維持・改善運動機能.</p>
  <p><strong>Pilihan 3 salah.</strong> 管理栄養士 berfokus pada gizi, bukan menambah kegiatan hobi.</p>
  <p><strong>Pilihan 4 salah.</strong> Mencari dan memanfaatkanインフォーマルサービス地域 lebih dekat dengan社会福祉士, bukan義肢装具士.</p>
  <p><strong>Pilihan 5 salah.</strong> Peningkatan kesehatan dari sisi栄養状態 adalah peran管理栄養士, bukan社会福祉士.</p>
  <p><strong>Kesimpulan:</strong> untuk fungsi gerak, kolaborasi utamanya dengan理学療法士. Jadi jawaban yang tepat adalah pilihan 2.</p>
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
console.log(`Updated ${updated} explanations for 2021 batch 121-124.`);
