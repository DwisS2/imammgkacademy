import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = new Map([
  ['2020-001', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. “Pembicaraan untuk memastikan keinginan dapat dilakukan berkali-kali.”</strong></p>
  <p>Soal ini membahas keputusan tentang perawatan akhir hayat dan perubahan keinginan Aさん.</p>
  <p><strong>Intinya:</strong> rencana tentang延命治療 atau care akhir hayat bukan sesuatu yang sekali dibuat lalu tidak bisa berubah. Keinginan本人 dapat berubah dan perlu dibicarakan ulang.</p>
  <p><strong>Pilihan 1 salah.</strong> Rencana keputusan seperti ini bukan hanya dibuat oleh tenaga medis. 本人 dan keluarga juga menjadi pihak utama dalam menyusun dan memikirkan keinginan.</p>
  <p><strong>Pilihan 2 salah.</strong> Mengatakan rencana sulit diubah tidak menghormati perubahan perasaan Aさん. Tidak ada dasar untuk menolak perubahan keinginan pribadi.</p>
  <p><strong>Pilihan 3 benar.</strong> Keinginan Aさん perlu dikonfirmasi melalui話合い berkali-kali sesuai perubahan kondisi dan perasaan. Ini sesuai dengan dukungan意思決定.</p>
  <p><strong>Pilihan 4 salah.</strong> Aさん ingin menghabiskan waktu terakhir dengan tenang di rumah. Menyarankan特別養護老人ホーム mengabaikan keinginannya.</p>
  <p><strong>Pilihan 5 salah.</strong> Rencana tersebut tidak hanya untuk perawatan di rumah sakit. Yang utama adalah menghormati keinginan本人, termasuk perawatan di rumah.</p>
  <p><strong>Kesimpulan:</strong> keputusan akhir hayat harus dapat dibicarakan ulang kapan pun. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2020-002', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. アドボカシー（advocacy）.</strong></p>
  <p>Soal ini menanyakan istilah untuk mewakili atau menyuarakan意思 pengguna.</p>
  <p><strong>Intinya:</strong> jika pengguna sulit menyampaikan keinginan atau haknya,支援者 membantu menyuarakan dan melindungi hak tersebut. Itulah advocacy.</p>
  <p><strong>Pilihan 1 salah.</strong> インフォームドコンセント berarti persetujuan setelah menerima informasi yang cukup.</p>
  <p><strong>Pilihan 2 salah.</strong> ストレングス berarti kekuatan, kemampuan, atau sisi positif yang dimiliki pengguna.</p>
  <p><strong>Pilihan 3 salah.</strong> パターナリズム berarti支援者 terlalu mengatur atau memutuskan untuk pengguna dari posisi lebih kuat.</p>
  <p><strong>Pilihan 4 salah.</strong> エンパワメント berarti membantu pengguna mengeluarkan kemampuan dan kekuatan yang dimilikinya.</p>
  <p><strong>Pilihan 5 benar.</strong> アドボカシー berarti mendukung自己決定, menyuarakan意思, dan melindungi権利 pengguna ketika ia sulit menyampaikan sendiri.</p>
  <p><strong>Kesimpulan:</strong> “mewakili意思 pengguna” = advocacy. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2020-003', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menginsight gerakan emosi diri sendiri dan latar belakangnya.</strong></p>
  <p>Soal ini membahas自己覚知 melalui komunikasi dengan orang lain.</p>
  <p><strong>Intinya:</strong>自己覚知 berarti memahami emosi, nilai, kekuatan, kelemahan, dan kecenderungan diri sendiri agar hubungan bantuan tidak dipengaruhi secara tidak sadar.</p>
  <p><strong>Pilihan 1 salah.</strong> Dalam自己覚知, kekuatan dan kelemahan sama-sama perlu dipahami. Tidak cukup hanya menekankan kekuatan.</p>
  <p><strong>Pilihan 2 benar.</strong> Memahami emosi yang muncul dan alasan di baliknya adalah bagian penting dari自己覚知.</p>
  <p><strong>Pilihan 3 salah.</strong> Analisis diri tidak boleh hanya subjektif. Perlu sudut pandang objektif juga.</p>
  <p><strong>Pilihan 4 salah.</strong> Membuka kehidupan pribadi bukan inti自己覚知 dan tidak harus dilakukan.</p>
  <p><strong>Pilihan 5 salah.</strong>自己覚知 bukan menyesuaikan nilai diri dengan orang lain, tetapi menyadari nilai diri dan memahami nilai orang lain.</p>
  <p><strong>Kesimpulan:</strong>自己覚知 adalah sadar pada perasaan dan latar belakang reaksi diri. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2020-004', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Berbicara pada posisi yang memungkinkan saling menatap mata.</strong></p>
  <p>Soal ini membahas perhatian saat berkomunikasi dengan lansia.</p>
  <p><strong>Intinya:</strong> komunikasi yang baik membutuhkan posisi sejajar, ekspresi terlihat, suara mudah didengar, dan jarak yang nyaman.</p>
  <p><strong>Pilihan 1 benar.</strong> Berbicara pada posisi yang sejajar dengan pandangan menunjukkan sikap menghormati dan memudahkan komunikasi.</p>
  <p><strong>Pilihan 2 salah.</strong> Jika pengguna duduk dan介護職 berdiri, pengguna bisa merasa ditekan dan sulit menatap sejajar.</p>
  <p><strong>Pilihan 3 salah.</strong> Jarak terlalu dekat sejak pertama bertemu dapat membuat lawan bicara waspada atau tidak nyaman.</p>
  <p><strong>Pilihan 4 salah.</strong> Tempat redup membuat ekspresi wajah sulit terlihat dan komunikasi bisa terganggu.</p>
  <p><strong>Pilihan 5 salah.</strong> Tempat ramai membuat suara sulit didengar, terutama jika pendengaran lansia menurun.</p>
  <p><strong>Kesimpulan:</strong> untuk komunikasi lansia, pilih posisi sejajar, terang, tenang, dan jarak nyaman. Jadi jawaban yang tepat adalah pilihan 1.</p>
</section>`],
  ['2020-005', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 公助 menangani kemiskinan hidup dan masalah yang tidak dapat ditangani oleh自助・互助・共助.</strong></p>
  <p>Soal ini membahas自助・互助・共助・公助 dalam地域包括ケアシステム.</p>
  <p><strong>Intinya:</strong>自助 adalah usaha diri sendiri,互助 adalah saling bantu informal,共助 adalah sistem asuransi sosial, dan公助 adalah bantuan publik berbasis pajak/hukum.</p>
  <p><strong>Pilihan 1 salah.</strong> Menggunakan公的扶助 adalah公助, bukan自助.</p>
  <p><strong>Pilihan 2 salah.</strong> Bantuan saling menolong yang dilembagakan seperti社会保険 adalah共助, bukan互助.</p>
  <p><strong>Pilihan 3 salah.</strong> 共助 termasuk dalam sistem社会保障, misalnya介護保険 dan医療保険.</p>
  <p><strong>Pilihan 4 salah.</strong> Saling bantu antar tetangga adalah互助, bukan共助.</p>
  <p><strong>Pilihan 5 benar.</strong> 公助 adalah bantuan administratif berdasarkan hukum untuk masalah yang tidak cukup ditangani oleh自助・互助・共助.</p>
  <p><strong>Kesimpulan:</strong> 公助 = dukungan publik terakhir untuk kehidupan sulit. Jadi jawaban yang tepat adalah pilihan 5.</p>
</section>`],
  ['2020-006', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Mewujudkan masyarakat tempat pekerja dapat memilih berbagai cara kerja sesuai kebutuhan.</strong></p>
  <p>Soal ini membahas konsep働き方改革.</p>
  <p><strong>Intinya:</strong>働き方改革 bertujuan mengurangi kerja berlebihan, memperbaiki kesenjangan perlakuan, mendorong cuti, dan membuat cara kerja lebih beragam.</p>
  <p><strong>Pilihan 1 salah.</strong> Batas lembur sudah ditetapkan secara hukum, misalnya prinsip bulanan dan tahunan tertentu.</p>
  <p><strong>Pilihan 2 salah.</strong> Pengambilan cuti berbayar juga didorong dan untuk pekerja tertentu ada kewajiban minimal pengambilan cuti tahunan.</p>
  <p><strong>Pilihan 3 benar.</strong> Ini sesuai arah働き方改革, yaitu masyarakat yang memungkinkan pilihan kerja beragam sesuai kebutuhan pekerja.</p>
  <p><strong>Pilihan 4 salah.</strong> Kesenjangan perlakuan antara正規 dan非正規 bukan dianggap wajar; justru ingin dikurangi melalui同一労働同一賃金.</p>
  <p><strong>Pilihan 5 salah.</strong>働き方改革 juga berlaku untuk中小企業, dengan pengaturan jadwal penerapan tertentu.</p>
  <p><strong>Kesimpulan:</strong>働き方改革 = pilihan kerja beragam dan perlakuan kerja lebih adil. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2020-007', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menyarankan相談 ke福祉事務所.</strong></p>
  <p>Soal ini membahas対応生活相談員 saat Bさん ingin berhentiデイサービス karena kesulitan ekonomi.</p>
  <p><strong>Intinya:</strong> masalah utama Bさん bukan layananデイサービス itu sendiri, tetapi kesulitan hidup dan biaya. Maka perlu menghubungkan ke相談公的支援.</p>
  <p><strong>Pilihan 1 salah.</strong> Langsung meminta penghentianデイサービス dapat memperburuk kehidupan Bさん dan tidak menyelesaikan masalah ekonomi.</p>
  <p><strong>Pilihan 2 salah.</strong> Membahas penghentian layanan saja tetap tidak menyelesaikan kesulitan hidup dan sewa.</p>
  <p><strong>Pilihan 3 benar.</strong> 福祉事務所 adalah tempat相談 untuk生活保護 dan dukungan kehidupan, sehingga sesuai dengan masalah Bさん.</p>
  <p><strong>Pilihan 4 salah.</strong> Membujuk agar tetap memakai layanan tidak menyelesaikan masalah biaya.</p>
  <p><strong>Pilihan 5 salah.</strong> Mencari layanan gratis saja tidak cukup dan belum tentu tersedia. Masalah kemiskinan perlu ditangani melalui institusi yang tepat.</p>
  <p><strong>Kesimpulan:</strong> jika masalahnya生活困窮, hubungkan ke福祉事務所. Jadi jawaban yang tepat adalah pilihan 3.</p>
</section>`],
  ['2020-008', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Proporsi費用社会保障関係 dalam anggaran umum negara melebihi 30%.</strong></p>
  <p>Soal ini membahas keuangan社会保障 setelah tahun fiskal 2015.</p>
  <p><strong>Intinya:</strong> dalam anggaran umum nasional Jepang, pengeluaran terkait社会保障 sangat besar dan biasanya melebihi 30%.</p>
  <p><strong>Pilihan 1 salah.</strong> Sumber terbesar後期高齢者医療制度 bukan premi lansia後期高齢者, tetapi公費.</p>
  <p><strong>Pilihan 2 salah.</strong> Dalam財源社会保障給付費, bagian besar berasal dari社会保険料, bukan pajak sebagai yang terbesar.</p>
  <p><strong>Pilihan 3 salah.</strong> 財源生活保護費 tidak berasal dari社会保険料. Ini menggunakan公費.</p>
  <p><strong>Pilihan 4 benar.</strong> Biaya社会保障関係 dalam国の一般会計予算 memang berada di atas 30%.</p>
  <p><strong>Pilihan 5 salah.</strong> Dalam給付額社会保障給付費, proporsi terbesar adalah年金, bukan医療費.</p>
  <p><strong>Kesimpulan:</strong> anggaran社会保障 dalam一般会計 sangat besar, lebih dari 30%. Jadi jawaban yang tepat adalah pilihan 4.</p>
</section>`],
  ['2020-009', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 第一号被保険者 adalah orang berusia 65 tahun ke atas.</strong></p>
  <p>Soal ini membahas被保険者 dalam介護保険制度.</p>
  <p><strong>Intinya:</strong>介護保険 wajib untuk usia 40 tahun ke atas. 第一号 adalah 65 tahun ke atas, 第二号 adalah 40-64 tahun yang ikut医療保険.</p>
  <p><strong>Pilihan 1 salah.</strong> Keikutsertaan bukan任意. Orang berusia 40 tahun ke atas wajib masuk sistem介護保険.</p>
  <p><strong>Pilihan 2 benar.</strong> 第一号被保険者 adalah orang berusia 65 tahun ke atas.</p>
  <p><strong>Pilihan 3 salah.</strong> 第二号被保険者 bukan 20-64 tahun, tetapi 40-64 tahun yang ikut医療保険.</p>
  <p><strong>Pilihan 4 salah.</strong> Premi第一号 dikumpulkan oleh市町村 dan特別区, bukan都道府県.</p>
  <p><strong>Pilihan 5 salah.</strong> Premi第二号 dikumpulkan bersama医療保険料 melalui asuransi kesehatan, bukan langsung oleh negara.</p>
  <p><strong>Kesimpulan:</strong> hafalan kunci: 65+ = 第一号, 40-64 = 第二号. Jadi jawaban yang tepat adalah pilihan 2.</p>
</section>`],
  ['2020-010', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 第一号訪問事業（訪問型サービス）.</strong></p>
  <p>Soal ini menanyakan layanan yang termasuk介護予防・日常生活支援総合事業.</p>
  <p><strong>Intinya:</strong>総合事業 mencakup layanan untuk介護予防 dan生活支援 bagi要支援者等, termasuk訪問型サービス dan通所型サービス.</p>
  <p><strong>Pilihan 1 salah.</strong> 家族介護支援事業 bukan bagian yang ditanyakan sebagai layanan dalam介護予防・日常生活支援総合事業.</p>
  <p><strong>Pilihan 2 salah.</strong> 予防給付 adalah kategori tersendiri dalam介護保険, bukan jawaban untuk総合事業 ini.</p>
  <p><strong>Pilihan 3 salah.</strong> 介護給付 adalah layanan untuk要介護者, bukan総合事業.</p>
  <p><strong>Pilihan 4 salah.</strong> 権利擁護事業 bukan layanan utama yang termasuk dalam介護予防・日常生活支援総合事業.</p>
  <p><strong>Pilihan 5 benar.</strong> 第一号訪問事業 atau訪問型サービス termasuk dalam介護予防・日常生活支援総合事業.</p>
  <p><strong>Kesimpulan:</strong>総合事業 mencakup第一号訪問事業 dan通所型サービス. Jadi jawaban yang tepat adalah pilihan 5.</p>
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
console.log(`Updated ${updated} explanations for 2020 batch 001-010.`);
