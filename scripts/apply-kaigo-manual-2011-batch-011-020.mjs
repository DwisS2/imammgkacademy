import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2011-011', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 基本方針 memuat penyediaan rumah sewa dan sistem layanan kesehatan/福祉.</strong></p>
  <p>「高齢者の居住の安定確保に関する法律」 bertujuan membuat lansia lebih mudah memperoleh tempat tinggal yang aman dan dukungan yang diperlukan.</p>
  <p>Pilihan 3 benar karena基本方針 membahas整備賃貸住宅 untuk lansia serta sistem penyediaan保健医療サービス dan福祉サービス.</p>
  <p>Pilihan 1 salah karena高齢者円滑入居賃貸住宅 bukan didaftarkan ke市町村 seperti pernyataan itu.</p>
  <p>Pilihan 2 salah karena ada sistem yang menjamin家賃 kepada pemilik rumah dalam kondisi tertentu, misalnya ketika pembayaran terhambat.</p>
  <p>Pilihan 4 salah karena高齢者専用賃貸住宅 bukan dilaporkan ke有料老人ホーム協会.</p>
  <p>Pilihan 5 salah karena軽費老人ホーム bukan jenis賃貸住宅 yang menerima指定 sebagai高齢者円滑入居賃貸住宅.</p>
  <p>Intinya: hukum ini bukan hanya soal bangunan, tetapi juga stabilitas tempat tinggal dan kaitannya dengan layanan kesehatan/福祉.</p>
</section>`],
  ['2011-012', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Biaya makan dan tempat tinggal di介護保険施設 dapat diberi給付 dengan mempertimbangkan pendapatan dan kondisi lain.</strong></p>
  <p>介護保険 memiliki aturan tentang siapa被保険者, layanan apa yang bisa dipakai, serta biaya yang dibayar pengguna.</p>
  <p>Pilihan 5 benar karena untuk食費 dan居住費 di介護保険施設, ada pemberian補足給付 bagi orang dengan所得 rendah sesuai kondisi.</p>
  <p>Pilihan 1 salah karena第1号被保険者 adalah65歳以上 tanpa syarat harus ikut医療保険, sedangkan第2号 adalah40〜64歳 yang ikut医療保険.</p>
  <p>Pilihan 2 salah karena第2号被保険者 hanya mendapat給付 jika原因 terkait特定疾病. Jadi tidak selalu tanpa melihat penyebab.</p>
  <p>Pilihan 3 salah karena施設サービス dan介護予防サービス tidak dipakai bersamaan oleh orang yang sama.</p>
  <p>Pilihan 4 salah dalam konteks saat soal dibuat karena利用者負担 pada介護費用 dasarnya adalah proporsi biaya layanan, bukan ditentukan langsung oleh所得. Ada制度 tambahan untuk beban tertentu.</p>
  <p>Intinya: bedakan biaya layanan介護,食費・居住費, dan bantuan untuk所得 rendah.</p>
</section>`],
  ['2011-013', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Yang dapat memakai layanan adalah被保険者 dari市町村 yang menunjuk事業所 tersebut.</strong></p>
  <p>地域密着型サービス dibuat agar pengguna mendapat layanan dekat dengan komunitasnya sendiri. Karena itu kewenangan utama ada pada市町村.</p>
  <p>Pilihan 1 benar karena layanan ini pada prinsipnya digunakan oleh被保険者 dari市町村 yang指定事業所 tersebut.</p>
  <p>Pilihan 2 kurang tepat karena地域密着型サービス tidak hanya “居宅サービス”. Ada juga layanan住まい seperti認知症対応型共同生活介護.</p>
  <p>Pilihan 3 salah karena夜間対応型訪問介護 adalah layanan yang merespons pada夜間, bukan layanan訪問介護 24 jam penuh.</p>
  <p>Pilihan 4 tidak tepat untuk konteks 2011 karena地域密着型通所介護 sebagai kategori untuk通所介護 skala kecil muncul dalam perubahan制度 yang lebih baru.</p>
  <p>Pilihan 5 salah karena認知症対応型共同生活介護 termasuk地域密着型サービス.</p>
  <p>Intinya:地域密着型 = dekat dengan daerah,指定 oleh市町村, digunakan oleh warga市町村 tersebut.</p>
</section>`],
  ['2011-014', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 介護報酬 dibayar bulanan dengan定額.</strong></p>
  <p>小規模多機能型居宅介護 menggabungkan通い,訪問, dan泊まり secara fleksibel agar pengguna tetap hidup di rumah.</p>
  <p>Pilihan 4 benar karena介護報酬 pada layanan ini memakai月単位の定額. Pengguna dapat menerima kombinasi layanan sesuai kebutuhan dalam satu paket.</p>
  <p>Pilihan 1 salah karena泊まり tersedia, tetapi bukan長期間の宿泊 sebagai isi utama layanan.</p>
  <p>Pilihan 2 salah karena rencana dibuat oleh介護支援専門員 di事業所小規模多機能, bukan berdasarkan居宅サービス計画 dari居宅介護支援事業者 luar.</p>
  <p>Pilihan 3 salah karena layanan訪問 sudah termasuk dalam小規模多機能. Tidak digunakan bersama訪問介護 dari事業所 lain secara biasa.</p>
  <p>Pilihan 5 salah karena指定 dilakukan oleh市町村長, bukan都道府県知事.</p>
  <p>Tips: 小規模多機能 =通い中心 +訪問 +泊まり, satu事業所,月額定額.</p>
</section>`],
  ['2011-015', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menjadi pusat informasi terpadu保健・医療・福祉 dan jaringan関連機関 daerah.</strong></p>
  <p>地域包括支援センター adalah pusat dukungan lansia di daerah. Perannya bukan hanya membuat rencana, tetapi juga相談,権利擁護,介護予防, dan jaringan.</p>
  <p>Pilihan 4 benar karena pusat ini menjadi拠点 untuk informasi terpadu danネットワーク lembaga terkait di daerah.</p>
  <p>Pilihan 1 salah karena jumlahnya tidak selalu satu per市町村. Bisa lebih dari satu sesuai日常生活圏域 dan kebutuhan daerah.</p>
  <p>Pilihan 2 salah karena pusat ini tidak harus langsung menyediakan semua介護予防サービス sebagai penyedia layanan.</p>
  <p>Pilihan 3 salah karena地域包括支援センター terutama指定介護予防支援事業者, bukan wajib menjadi居宅介護支援 juga.</p>
  <p>Pilihan 5 salah karena職種 dasar adalah保健師等,社会福祉士,主任介護支援専門員. Bukan介護福祉士 sebagai salah satu tiga profesi wajib.</p>
  <p>Intinya:地域包括支援センター adalah pusat koordinasi dan相談, bukan sekadar penyedia layanan langsung.</p>
</section>`],
  ['2011-016', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Orang 70 tahun ke atas dengan pendapatan setara現役並み membayar sendiri 30% biaya medis.</strong></p>
  <p>公的医療保険 mengatur beban biaya medis. Beban pasien berubah menurut usia dan pendapatan.</p>
  <p>Pilihan 2 benar karena orang70歳以上 dengan所得現役並み memiliki本人負担3割.</p>
  <p>Pilihan 1 salah karena民間生命保険会社 tidak menjadi pengelola公的医療保険.</p>
  <p>Pilihan 3 salah karena kelompok dengan加入者 paling banyak bukan組合管掌健康保険. Ada国民健康保険 dan協会けんぽなど.</p>
  <p>Pilihan 4 salah karena平成19年度の一人当たり医療費 bukan sekitar10万円; nilainya lebih tinggi.</p>
  <p>Pilihan 5 salah karena診療報酬 adalah biaya yang ditetapkan untuk layanan medis yang dibayar kepada医療機関, bukan sekadar一部負担 yang dibayar pasien di loket.</p>
  <p>Intinya: 医療費の自己負担 dipengaruhi usia dan pendapatan; 診療報酬 adalah harga layanan medis dalam sistem.</p>
</section>`],
  ['2011-017', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Dalam世帯類型別の被保護世帯数, 高齢者世帯 paling banyak.</strong></p>
  <p>Soal ini memakai data statistik pada masa ujian. Pilihan yang benar adalah tentang生活保護 dan jenis keluarga penerima.</p>
  <p>Pilihan 5 benar karena menurut福祉行政報告例, jumlah被保護世帯 menurut jenis世帯 paling banyak adalah高齢者世帯.</p>
  <p>Pilihan 1 salah karena partisipasi高齢者 dalamグループ活動 tidak digambarkan sedang terus menurun seperti itu.</p>
  <p>Pilihan 2 salah karena dalam自殺 data, laki-laki lebih banyak daripada perempuan pada banyak kelompok usia, termasuk60歳代.</p>
  <p>Pilihan 3 salah karena割合世帯 dengan高齢親族 tidak paling tinggi di首都圏 atau近畿圏; daerah dengan penuaan tinggi cenderung lebih banyak di wilayah rural.</p>
  <p>Pilihan 4 salah karena一人暮らし高齢者 lebih banyak perempuan daripada laki-laki.</p>
  <p>Intinya: dalam statistik lansia Jepang, perempuan lansia hidup sendiri banyak, dan高齢者世帯 menonjol dalam生活保護.</p>
</section>`],
  ['2011-018', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 看護師 melakukan療養上の世話 dan補助診療.</strong></p>
  <p>Soal ini menanyakan peran職種 medis. Setiap profesi punya batas kewenangan.</p>
  <p>Pilihan 1 benar karena業務看護師 adalah療養上の世話 dan診療の補助.</p>
  <p>Pilihan 2 salah karena処方 dilakukan dokter/dokter gigi, bukan薬剤師. 薬剤師 menyiapkan, mengelola, dan memberi penjelasan obat.</p>
  <p>Pilihan 3 salah karena回復基本的動作能力 terutama fokus理学療法士. 作業療法士 lebih menekankan応用動作 dan活動 kehidupan.</p>
  <p>Pilihan 4 salah karena管理栄養士 mengatur栄養指導 dan栄養管理, bukan mengembangkan teknik memasak secara umum.</p>
  <p>Pilihan 5 salah karena柔道整復師 menangani cedera seperti骨折,脱臼,捻挫 dengan teknik tertentu, bukan memberi薬剤.</p>
  <p>Tips: PT = gerak dasar, OT = aktivitas kehidupan, nurse = perawatan dan bantuan tindakan medis.</p>
</section>`],
  ['2011-019', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. じん臓機能障害.</strong></p>
  <p>身体障害者手帳 diberikan untuk kategori障害 tertentu, termasuk障害 fisik, penglihatan, pendengaran, bahasa,肢体不自由, dan beberapa内部障害.</p>
  <p>Pilihan 1 benar karenaじん臓機能障害 termasuk内部障害 yang menjadi対象身体障害者手帳.</p>
  <p>Pilihan 2嗅覚機能障害 tidak termasuk kategori対象 utama身体障害者手帳.</p>
  <p>Pilihan 3食道機能障害 bukan kategori対象 yang disebut dalam pilihan ini.</p>
  <p>Pilihan 4甲状腺機能障害 tidak menjadi kategori internal障害対象身体障害者手帳.</p>
  <p>Pilihan 5膵臓機能障害 juga bukan kategori対象 seperti ginjal, jantung, pernapasan, kandung kemih/rectum, usus kecil, HIV, dan hati.</p>
  <p>Intinya: internal障害 yang sering keluar:心臓,腎臓,呼吸器,ぼうこう・直腸,小腸,HIV,肝臓.</p>
</section>`],
  ['2011-020', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Setelah国連・障害者の十年, PBB mengadopsi標準規則 tentang機会均等化.</strong></p>
  <p>Sejarah hak障害者 berkembang dari deklarasi, tahun internasional, dekade PBB, aturan standar, sampai条約 tentang hak障害者.</p>
  <p>Pilihan 3 benar karena setelah「国連・障害者の十年」berakhir,「障害者の機会均等化に関する標準規則」diadopsi oleh国連総会.</p>
  <p>Pilihan 1 salah karena「障害者権利宣言」diadopsi tahun1975, bukan1960.</p>
  <p>Pilihan 2 salah karena「アジア太平洋障害者の十年」dimulai setelah「国連・障害者の十年」, bukan paralel.</p>
  <p>Pilihan 4 salah karenaパラリンピック di Jepang tidak diadakan sebagai akibat langsung dari国連障害者年; Tokyo Paralympic pernah diadakan tahun1964.</p>
  <p>Pilihan 5 salah karena Jepang telah menandatangani「障害者の権利に関する条約」.</p>
  <p>Tips urutan besar: 1975権利宣言, 1981国際障害者年, 1983-1992国連・障害者の十年, 1993標準規則.</p>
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
console.log(`Updated ${updated} explanations for 2011 batch 011-020.`);
