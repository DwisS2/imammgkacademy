import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2010-011': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 医療保険に加入していない40歳以上65歳未満の者は、給付を受ける事ができない。</strong></p>
  <p>Soal ini menanyakan pemberian manfaat dalam <strong>介護保険</strong>.</p>
  <p>Orang usia 40 sampai sebelum 65 tahun menjadi <strong>第2号被保険者</strong> hanya jika mereka ikut dalam asuransi kesehatan atau <strong>医療保険</strong>. Jadi, jika tidak ikut医療保険, mereka tidak menjadi第2号被保険者 dan tidak dapat menerima manfaat介護保険.</p>
  <p><strong>Pilihan 1 benar</strong> karena orang usia 40-64 tahun yang tidak terdaftar dalam医療保険 tidak bisa menerima給付介護保険.</p>
  <p>Pilihan 2 salah karena ada konsep住所地特例. Orang yang tinggal di fasilitas tertentu di luar wilayah保険者 asal tetap bisa menerima manfaat dari保険者 asal.</p>
  <p>Pilihan 3 salah karena menunggak保険料 lebih dari satu tahun tidak langsung berarti tidak bisa menerima manfaat sama sekali. Biasanya bentuk pembayaran berubah, misalnya harus membayar dulu lalu mendapat penggantian.</p>
  <p>Pilihan 4 kurang tepat karena setelah dinyatakan要介護 barulah介護給付 dapat digunakan, tetapi proses dan jenis認定 perlu dipahami. Pernyataan paling tepat dalam soal ini adalah pilihan 1.</p>
  <p>Pilihan 5 salah karena予防給付 diberikan kepada orang yang mendapat認定 <strong>要支援</strong>, bukan要介護認定.</p>
  <p>Jadi, syarat penting bagi usia 40-64 tahun adalah keikutsertaan dalam医療保険.</p>
</section>`,

  '2010-012': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 訪問介護は、「介護福祉士その他政令で定める者」によって行なわれる。</strong></p>
  <p>Soal ini menanyakan posisi介護福祉士 dalam sistem介護保険.</p>
  <p><strong>Pilihan 1 benar</strong> karena訪問介護 dilakukan oleh <strong>介護福祉士その他政令で定める者</strong>, yaitu介護福祉士 atau orang lain yang ditentukan oleh peraturan, seperti home helper dengan kualifikasi tertentu.</p>
  <p>Pilihan 2 salah karena特定事業所加算 tidak berarti wajib selalu menempatkan介護福祉士 sebagai syarat tunggal. Ada beberapa syarat terkait kualitas, pelatihan, sistem, dan proporsi tenaga tertentu.</p>
  <p>Pilihan 3 salah karena ada加算 atau evaluasi dalam介護報酬 yang mempertimbangkan penempatan tenaga berkualifikasi seperti介護福祉士 pada layanan/fasilitas tertentu.</p>
  <p>Pilihan 4 salah karena小規模多機能型居宅介護 tidak mensyaratkan mutlak harus ada minimal satu介護福祉士 sebagai ketentuan dasar yang disebut di opsi.</p>
  <p>Pilihan 5 salah karena介護福祉士 dapat menjadi福祉用具専門相談員 tanpa harus mengikuti講習指定 tertentu seperti orang yang belum memiliki kualifikasi relevan.</p>
  <p>Jadi, definisi yang tepat adalah訪問介護 dilakukan oleh介護福祉士 dan orang yang ditentukan peraturan.</p>
</section>`,

  '2010-013': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 市町村介護保険事業計画には、各年度における介護保険サービスの種類ごとの見込量を定めることとされている。</strong></p>
  <p>Soal ini membahas <strong>市町村介護保険事業計画</strong>, yaitu rencana pemerintah kota/desa untuk layanan介護保険.</p>
  <p><strong>Pilihan 2 benar</strong> karena rencana ini harus memuat perkiraan jumlah layanan介護保険 menurut jenis layanan untuk setiap tahun. Ini penting untuk menyiapkan kebutuhan layanan dan biaya.</p>
  <p>Pilihan 1 salah karena市町村介護保険事業計画 bukan wajib dibuat sebagai satu dokumen yang menyatu dengan市町村地域福祉計画.</p>
  <p>Pilihan 3 salah karena参酌標準 ditetapkan oleh pemerintah pusat, bukan oleh都道府県知事.</p>
  <p>Pilihan 4 salah karena saat menyusun rencana, pendapat被保険者 harus dipertimbangkan melalui langkah-langkah tertentu.</p>
  <p>Pilihan 5 salah karena rencana介護保険 umumnya ditinjau setiap tiga tahun, bukan lima tahun.</p>
  <p>Jadi, poin utama rencana ini adalah menghitung perkiraan kebutuhan layanan per jenis layanan dan per tahun.</p>
</section>`,

  '2010-014': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 介護をしている家族に、介護の様子や家族の心身の状況を聞いた。</strong></p>
  <p>訪問介護員 menemukan luka tekan atau <strong>褥瘡</strong> di area sakrum pengguna. Respons pertama harus tenang, mengamati, melaporkan, dan memahami kondisi perawatan di rumah.</p>
  <p><strong>Pilihan 4 benar</strong> karena menanyakan bagaimana keluarga melakukan介護 dan bagaimana kondisi fisik-mental keluarga dapat membantu memahami penyebab, beban keluarga, dan kebutuhan dukungan.</p>
  <p>Pilihan 1 salah karena langsung menuduh介護 tidak cukup dan mengancam keluarga dengan高齢者虐待防止法 tidak tepat. Harus asesmen dulu, bukan menyalahkan.</p>
  <p>Pilihan 2 kurang tepat karena訪問介護員 tidak langsung meminta訪問看護ステーション untuk melakukan pengobatan atas keputusan sendiri. Perlu melapor ke事業所, care manager, dan bekerja sama dengan tenaga medis.</p>
  <p>Pilihan 3 salah karena tidak semua褥瘡 langsung perlu rawat inap. Perlu penilaian medis.</p>
  <p>Pilihan 5 kurang tepat karenaサービス担当者会議 dapat diperlukan nanti, tetapi訪問介護員 sendiri tidak langsung “mengumpulkan rapat” sebagai langkah pertama.</p>
  <p>Jadi, langkah paling tepat adalah memahami kondisi介護 keluarga dan keadaan keluarga, lalu melapor dan berkoordinasi.</p>
</section>`,

  '2010-015': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 利用者に特定のサービスを利用させることの対償として、居宅サービス事業者から金品の収受をしてはならない。</strong></p>
  <p>Soal ini membahas <strong>介護支援専門員</strong> atau care manager.</p>
  <p><strong>Pilihan 5 benar</strong> karena care manager tidak boleh menerima uang atau barang dari penyedia layanan sebagai imbalan karena mengarahkan pengguna memakai layanan tertentu. Ini melanggar netralitas dan kepentingan pengguna.</p>
  <p>Pilihan 1 salah karena介護支援専門員 bukan国家資格 dalam arti資格 nasional seperti介護福祉士. Ini adalah資格 berbasis ujian dan pendaftaran/pelatihan dalam sistem介護保険.</p>
  <p>Pilihan 2 salah karena syarat menjadi介護支援専門員 tidak hanya pengalaman相談業務 5 tahun. Ada kategori pengalaman kerja tertentu pada bidang kesehatan, medis, dan福祉.</p>
  <p>Pilihan 3 salah karena資格更新 tidak otomatis hanya dengan申請. Perlu mengikuti pelatihan更新研修 sesuai ketentuan.</p>
  <p>Pilihan 4 salah karena kewajiban menjaga rahasia atau <strong>秘密保持義務</strong> tetap berlaku meskipun sudah tidak lagi menjadi介護支援専門員.</p>
  <p>Jadi, prinsip penting care manager adalah netral, tidak menerima imbalan dari事業者, dan menjaga kepentingan pengguna.</p>
</section>`,

  '2010-016': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 厚生年金と共済年金は、基礎年金に上乗せして給付する制度である。</strong></p>
  <p>Soal ini membahas sistem pensiun publik Jepang atau <strong>公的年金制度</strong>.</p>
  <p><strong>Pilihan 3 benar</strong> karena厚生年金 dan共済年金 adalah bagian tambahan di atas基礎年金. Gambaran sederhananya:基礎年金 adalah lantai pertama, lalu厚生年金/共済年金 menjadi tambahan di atasnya.</p>
  <p>Pilihan 1 salah karena基礎年金 terdiri dari老齢基礎年金, 障害基礎年金, dan遺族基礎年金. Opsi hanya menyebut老齢 dan障害.</p>
  <p>Pilihan 2 salah karena pada konteks aturan lama, syarat老齢基礎年金 umumnya 25 tahun masa kualifikasi, bukan 20 tahun.</p>
  <p>Pilihan 4 salah karena国庫負担基礎年金 dinaikkan menuju 1/2, bukan menjadi 1/3 pada平成21年度.</p>
  <p>Pilihan 5 salah karena第3号被保険者 adalah pasangan yang ditanggung oleh被用者年金の被保険者, bukan pekerja yang menjadi被保険者 itu sendiri.</p>
  <p>Jadi,厚生年金 dan共済年金 adalah tambahan di atas基礎年金.</p>
</section>`,

  '2010-017': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 生活支援員は、利用者の依頼によって、日常の金銭管理に伴う預貯金の払い戻し等行なう事ができる。</strong></p>
  <p>Soal ini membahas <strong>日常生活自立支援事業</strong>, yaitu layanan untuk membantu orang yang kemampuan menilai/kelolanya mulai lemah agar tetap bisa hidup mandiri di komunitas.</p>
  <p><strong>Pilihan 4 benar</strong> karena生活支援員 dapat membantu penarikan tabungan atau pengelolaan uang sehari-hari berdasarkan permintaan pengguna, sesuai rencana bantuan.</p>
  <p>Pilihan 1 salah karena pelaksana utamanya adalah社会福祉協議会, bukan地域包括支援センター.</p>
  <p>Pilihan 2 salah karena専門員 tidak membuat kontrak menggantikan pengguna begitu saja. Pengguna sendiri membuat kontrak jika masih memiliki kemampuan kontrak.</p>
  <p>Pilihan 3 salah karena支援計画 dibuat oleh専門員, bukan生活支援員.</p>
  <p>Pilihan 5 salah karena利用料 bukan ditentukan bebas oleh市町村 sebagai pernyataan umum. Ada ketentuan penyelenggara/pedoman layanan.</p>
  <p>Jadi,生活支援員 dapat membantu pengelolaan uang harian seperti penarikan tabungan atas permintaan pengguna.</p>
</section>`,

  '2010-018': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 医療専門職は、退院後もリーダーシップをとり続ける。</strong></p>
  <p>Soal ini menanyakan pernyataan yang <strong>tidak tepat</strong> tentang kolaborasi tenaga介護 dan medis dalam dukungan kehidupan rumah setelah pulang dari rumah sakit.</p>
  <p>Setelah pulang, dukungan harus berpusat pada kehidupan Eさん di rumah. Tenaga medis dan介護 bekerja sama sebagai tim, bukan satu profesi terus memimpin secara sepihak.</p>
  <p><strong>Pilihan 5 tidak tepat</strong> karena setelah退院,医療専門職 tidak harus terus mengambil kepemimpinan. Peran kepemimpinan dan koordinasi disesuaikan dengan kebutuhan, termasuk介護支援専門員 dan tim layanan rumah.</p>
  <p>Pilihan 1 tepat karena semua profesi perlu memiliki tujuan dan理念 yang sama.</p>
  <p>Pilihan 2 tepat karena masing-masing profesi memberi dukungan berdasarkan keahliannya.</p>
  <p>Pilihan 3 tepat karena lingkungan yang memungkinkan profesi saling menyampaikan pendapat penting untuk kerja tim.</p>
  <p>Pilihan 4 tepat karena介護専門職 memiliki informasi penting tentang kehidupan sehari-hari Eさん dan perlu membaginya kepada profesi lain.</p>
  <p>Jadi, kolaborasi bukan berarti profesi medis selalu memimpin, tetapi semua profesi bekerja setara sesuai peran.</p>
</section>`,

  '2010-019': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 身体的発達の遅れ</strong></p>
  <p>Soal ini menanyakan yang <strong>tidak termasuk</strong> 発達障害 menurut <strong>発達障害者支援法</strong>.</p>
  <p>Dalam hukum ini,発達障害 mencakup autisme, Asperger dan gangguan perkembangan pervasif lainnya, gangguan belajar, ADHD, dan gangguan sejenis yang terkait fungsi otak.</p>
  <p><strong>Pilihan 1 benar sebagai jawaban</strong> karena keterlambatan perkembangan fisik saja atau <strong>身体的発達の遅れ</strong> tidak termasuk kategori発達障害 yang dimaksud hukum tersebut.</p>
  <p>Pilihan 2 termasuk karenaアスペルガー症候群 dan広汎性発達障害 masuk dalam発達障害.</p>
  <p>Pilihan 3 termasuk karena学習障害 adalah salah satu発達障害.</p>
  <p>Pilihan 4 termasuk karena自閉症 adalah発達障害.</p>
  <p>Pilihan 5 termasuk karena注意欠陥多動性障害 atau ADHD adalah発達障害.</p>
  <p>Jadi, yang tidak termasuk adalah keterlambatan perkembangan fisik semata.</p>
</section>`,

  '2010-020': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 精神障害者保健福祉手帳は、障害等級が1級から3級の3段階に分かれている。</strong></p>
  <p>Soal ini membahas kartu identitas/keterangan disabilitas atau <strong>障害者の手帳</strong>.</p>
  <p><strong>Pilihan 5 benar</strong> karena <strong>精神障害者保健福祉手帳</strong> memiliki tingkat障害等級 dari 1級 sampai 3級.</p>
  <p>Pilihan 1 salah karena療育手帳 berkaitan dengan disabilitas intelektual dan tidak ditetapkan oleh身体障害者福祉法.</p>
  <p>Pilihan 2 salah karena身体障害者手帳 juga dapat diberikan kepada orang di bawah 18 tahun jika memenuhi kriteria.</p>
  <p>Pilihan 3 salah karena klasifikasi untuk gangguan pendengaran dalam身体障害者手帳 bukan 1級 sampai 5級 lima tahap seperti disebutkan. Klasifikasinya berbeda menurut jenis dan berat gangguan.</p>
  <p>Pilihan 4 salah karena精神障害者保健福祉手帳 ditujukan untuk gangguan mental, bukan memasukkan disabilitas intelektual sebagai target utama. Disabilitas intelektual menggunakan療育手帳.</p>
  <p>Jadi,精神障害者保健福祉手帳 dibagi menjadi tiga tingkat: 1級, 2級, dan 3級.</p>
</section>`
};

let updated = 0;
for (const question of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations in ${file}`);
