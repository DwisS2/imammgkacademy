import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2012-001', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menyediakan kesempatan karaoke bersama pengguna lain.</strong></p>
  <p>Aさん sebelumnya mengalamiせん妄 karena perubahan lingkungan, makan sedikit karena aktivitas menurun, dan ada risiko jatuh. Namun sekarangせん妄 sudah hilang dan ia mulai mengatakan ingin karaoke.</p>
  <p>Pilihan 4 benar karena memenuhi keinginan本人 dan sekaligus memberi kesempatan berinteraksi dengan pengguna lain.</p>
  <p>Pilihan 1 salah karena jumlah makanan tidak boleh dikurangi hanya berdasarkan penilaian介護職. Perlu melihat kondisi aktivitas, nafsu makan, dan bekerja sama dengan栄養士 atau看護職.</p>
  <p>Pilihan 2 salah karena mengelilingi tempat tidur dengan pagar demi keamanan dapat menjadi身体拘束.</p>
  <p>Pilihan 3 salah karena全介助 saat移動 mengabaikan kemampuan yang masih bisa dilakukan Aさん. Bantuan harus sesuai kemampuan.</p>
  <p>Pilihan 5 salah karena perubahan nama rekening/tabungan adalah urusan aset pribadi yang penting.介護職 tidak tepat memberi saran seperti itu.</p>
  <p>Jadi, dukungan yang baik adalah menghormati keinginan dan kemampuan Aさん sambil menjaga keamanan secara wajar.</p>
</section>`],
  ['2012-002', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Keputusan kebijakan dipimpin oleh介護福祉士.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong>. Dalam menjaga尊厳 dan自立支援,介護福祉士 harus menjaga rahasia, menjaga kepercayaan, meningkatkan pengetahuan, dan bekerja sama dengan profesi lain.</p>
  <p>Pilihan 5 tidak tepat karena方針決定 tidak dilakukan secara sepihak oleh介護福祉士. Rencana dukungan diputuskan melalui担当者会議 dengan本人, keluarga,介護支援専門員,介護福祉士, dan profesi lain.</p>
  <p>Pilihan 1 tepat karena informasi yang diketahui dalam pekerjaan harus dijaga.</p>
  <p>Pilihan 2 tepat karena介護福祉士 tidak boleh melakukan tindakan yang merusak kepercayaan profesi.</p>
  <p>Pilihan 3 tepat karena peningkatan pengetahuan介護 diperlukan untuk memberi layanan baik.</p>
  <p>Pilihan 4 tepat karena連携 dengan関係者福祉サービス adalah bagian penting dari支援.</p>
  <p>Jadi, yang salah adalah gagasan bahwa介護福祉士 memimpin keputusan kebijakan secara sendiri.</p>
</section>`],
  ['2012-003', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Komunikasi bukan penyampaian kehendak satu arah.</strong></p>
  <p>Dalam対人援助, komunikasi adalah proses saling memahami. Bukan hanya介護職 berbicara, tetapi juga mendengar, menerima, dan menanggapi pengguna.</p>
  <p>Pilihan 1 benar karena komunikasi bukan意思表示 sepihak. Komunikasi membutuhkan hubungan dua arah.</p>
  <p>Pilihan 2 salah karena cara hidup dan pengalaman seseorang sangat memengaruhi komunikasi.</p>
  <p>Pilihan 3 salah karena komunikasi juga menyampaikan perasaan, bukan hanya informasi.</p>
  <p>Pilihan 4 salah karena salah satu tujuan komunikasi adalah menyampaikan dan menerima informasi.</p>
  <p>Pilihan 5 salah karena komunikasi sangat berkaitan dengan pembentukan hubungan manusia.</p>
  <p>Jadi, komunikasi dalam介護 adalah mendengar dan merespons orangnya, bukan hanya menyampaikan pesan.</p>
</section>`],
  ['2012-004', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menjadikan kontak fisik seperti merangkul bahu sebagai pusat pendekatan.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong>. Bさん baru 3 hari masuk施設, wajahnya masih kaku, dan belum bicara dengan orang lain. Artinya, ia belum merasa aman di lingkungan baru.</p>
  <p>Pilihan 4 tidak tepat karena kontak fisik seperti merangkul bahu bisa membuat tidak nyaman atau tidak percaya, terutama saat hubungan belum terbentuk.</p>
  <p>Pilihan 1 tepat karena mengamati ekspresi dan perilaku membantu memahami minat Bさん.</p>
  <p>Pilihan 2 tepat karena percakapan ringan dapat membantu membangun hubungan.</p>
  <p>Pilihan 3 tepat karena mengamati tempat duduk atau situasi yang dipilih Bさん membantu memahami rasa aman dan kebiasaannya.</p>
  <p>Pilihan 5 tepat karena senyum dan anggukan membantu komunikasi nonverbal yang lembut.</p>
  <p>Prinsip awal hubungan: jangan langsung menyentuh tubuh. Bangun rasa aman dulu.</p>
</section>`],
  ['2012-005', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Terdiri dari pasangan suami istri, suami istri dan anak, atau orang tua tunggal dan anak.</strong></p>
  <p>核家族 adalah bentuk keluarga dasar yang lebih kecil dibanding keluarga besar atau拡大家族.</p>
  <p>Pilihan 4 benar karena核家族 terdiri dari pasangan saja, pasangan dengan anak yang belum menikah, atau satu orang tua dengan anak.</p>
  <p>Pilihan 1 salah karena kerja sama ekonomi tetap bisa ada dalam keluarga inti.</p>
  <p>Pilihan 2 salah karena生殖 atau memiliki anak bisa ada dalam keluarga inti.</p>
  <p>Pilihan 3 salah karena核家族 justru dianggap salah satu unit dasar keluarga.</p>
  <p>Pilihan 5 salah karena keluarga inti dapat menjadi bagian dari keluarga besar jika tinggal atau terhubung dengan kerabat lain.</p>
  <p>Jadi,核家族 = pasangan dan/atau anak yang belum menikah dalam unit keluarga kecil.</p>
</section>`],
  ['2012-006', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. パブリックコメント dilakukan agar kebijakan自治体 mempertimbangkan pendapat warga.</strong></p>
  <p>パブリックコメント adalah prosedur ketika行政 mempublikasikan rancangan aturan atau kebijakan, lalu meminta pendapat masyarakat sebelum ditetapkan.</p>
  <p>Pilihan 5 benar karena sistem ini digunakan untuk mendengar suara warga dan menjadi bahan keputusan kebijakan.</p>
  <p>Pilihan 1 salah karena過疎化 di desa tidak dapat dikatakan sudah mereda begitu saja.</p>
  <p>Pilihan 2 salah karena限界集落 bukan hanya masalah大都市部. Justru sering dibahas di daerah pedesaan dan過疎地域.</p>
  <p>Pilihan 3 salah karena職住一体型 belum menjadi gaya hidup mayoritas hanya karenaワーク・ライフ・バランス.</p>
  <p>Pilihan 4 salah karena masalah待機児童 di kota belum sepenuhnya terselesaikan.</p>
  <p>Jadi, perubahan masyarakat modern mendorong administrasi melibatkan warga melaluiパブリックコメント.</p>
</section>`],
  ['2012-007', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. ソーシャルインクルージョン bertujuan membangun kembali “keterhubungan” dengan mengatasi isolasi dan eksklusi sosial.</strong></p>
  <p>ソーシャルインクルージョン adalah gagasan agar orang yang terpinggirkan, terisolasi, atau dikeluarkan dari masyarakat dapat kembali ikut serta dan terhubung.</p>
  <p>Pilihan 5 benar karena menjelaskan intiソーシャルインクルージョン.</p>
  <p>Pilihan 1 salah karena itu menjelaskanバリアフリー, bukanナショナルミニマム. ナショナルミニマム adalah jaminan hidup minimum yang sehat dan berbudaya.</p>
  <p>Pilihan 2 salah karena itu menjelaskanジェンダー. リハビリテーション bertujuan pemulihan fungsi dan全人間的復権.</p>
  <p>Pilihan 3 salah karena ituナショナルミニマム, bukanユニバーサルデザイン. ユニバーサルデザイン adalah desain yang mudah digunakan semua orang.</p>
  <p>Pilihan 4 salah karenaアドボカシー berarti membela atau mewakili hak orang yang sulit menyampaikan haknya sendiri.</p>
  <p>Jadi, kata kunciソーシャルインクルージョン adalah tidak membiarkan orang terisolasi dari masyarakat.</p>
</section>`],
  ['2012-008', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 推進地域福祉.</strong></p>
  <p>社会福祉法 mengatur dasar penyelenggaraan福祉 dan salah satu konsep pentingnya adalah mendorong地域福祉.</p>
  <p>Pilihan 3 benar karena地域福祉の推進 diatur dalam社会福祉法.</p>
  <p>Pilihan 1 salah karena福祉サービス tidak didasarkan pada集団主義. Dukungan harus sesuai kebutuhan individu.</p>
  <p>Pilihan 2 salah karena介護 tidak dibebankan hanya sebagai tanggung jawab keluarga.</p>
  <p>Pilihan 4 salah karena sanksi untuk profesi専門職 seperti社会福祉士・介護福祉士 berkaitan dengan社会福祉士及び介護福祉士法, bukan社会福祉法 secara umum.</p>
  <p>Pilihan 5 salah karena penyedia layanan福祉 tidak disatukan hanya pada社会福祉法人. Ada berbagai主体 penyedia layanan.</p>
  <p>Jadi, jawaban paling sesuai dengan社会福祉法 adalah地域福祉の推進.</p>
</section>`],
  ['2012-009', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 労働保険 terdiri dari雇用保険 dan労働者災害補償保険.</strong></p>
  <p>労働保険 adalah sistem asuransi untuk pekerja. Di dalamnya ada雇用保険 dan労災保険.</p>
  <p>Pilihan 4 benar karena労働保険 mencakup雇用保険 dan労働者災害補償保険.</p>
  <p>Pilihan 1 salah karena社会保障制度 mencakup社会保険.</p>
  <p>Pilihan 2 salah karena di Jepang公的医療保険 adalah sistem wajib, dikenal sebagai国民皆保険.</p>
  <p>Pilihan 3 salah karena国民年金 juga wajib bagi対象者.</p>
  <p>Pilihan 5 salah karena公的年金制度 mencakup国民年金 dan厚生年金保険.</p>
  <p>Ringkasnya: bekerja = 雇用保険 dan労災保険; kesehatan =公的医療保険; pensiun =公的年金.</p>
</section>`],
  ['2012-010', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Revisi社会福祉法 tahun Heisei 12 menetapkan tanggung jawab negara dan pemerintah daerah untuk memastikan sistem penyediaan layanan福祉.</strong></p>
  <p>Soal ini menanyakan sejarah sosial福祉 Jepang. Pilihan 5 benar karena revisi sosial福祉 tahun 2000 menekankan penyediaan layanan福祉 dan tanggung jawab国 serta地方公共団体.</p>
  <p>Pilihan 1 salah karena日本国憲法 yang diumumkan tahun Showa 21 sudah memakai istilah社会福祉 dalam Pasal 25.</p>
  <p>Pilihan 2 salah karena福祉三法 pada Showa 20-an adalah生活保護法,児童福祉法, dan身体障害者福祉法. 知的障害者福祉法 belum termasuk.</p>
  <p>Pilihan 3 salah karena児童福祉法 sudah termasuk福祉三法. Yang kemudian menambah menjadi福祉六法 adalah精神薄弱者福祉法,老人福祉法, dan母子福祉法.</p>
  <p>Pilihan 4 salah karena障害者自立支援法 ditetapkan tahun Heisei 17, bukan sampai Heisei 10.</p>
  <p>Jadi, jawaban yang sesuai sejarah reformasi sosial福祉 adalah pilihan 5.</p>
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
console.log(`Updated ${updated} explanations for 2012 batch 001-010.`);
