import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2017-011', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Care manager atau介護支援専門員.</strong></p>
  <p>指定介護老人福祉施設 adalah特別養護老人ホーム dengan kapasitas 30 orang atau lebih. Dalam standar penempatan staf, perlu ada介護支援専門員, misalnya 1 orang untuk 100 penghuni.</p>
  <p><strong>Pilihan 2 salah:</strong> 主任介護支援専門員 wajib ditempatkan di地域包括支援センター.</p>
  <p><strong>Pilihan 3 salah:</strong> 訪問介護員 ditempatkan di事業所訪問介護, bukan fasilitas入所 ini.</p>
  <p><strong>Pilihan 4 salah:</strong> サービス提供責任者 juga wajib di事業所訪問介護.</p>
  <p><strong>Pilihan 5 salah:</strong> 福祉用具専門相談員 diperlukan pada事業所福祉用具貸与.</p>
  <p><strong>Intinya:</strong> Hafalkan hubungan dasar antara jenis fasilitas dan profesi yang wajib ditempatkan.</p>
</section>`],
  ['2017-012', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Melarang perlakuan diskriminatif yang tidak adil oleh lembaga administratif dan pelaku usaha.</strong></p>
  <p>障害者差別解消法 bertujuan mewujudkan masyarakat共生 dengan mencegah diskriminasi terhadap orang dengan disabilitas dan mendorong reasonable accommodation atau合理的配慮.</p>
  <p><strong>Pilihan 1 salah:</strong> Undang-undang ini tidak secara langsung merinci semua bentuk diskriminasi konkret dalam pekerjaan.</p>
  <p><strong>Pilihan 2 salah:</strong> Tidak ada ketentuan hukuman langsung untuk tindakan diskriminasi oleh individu seperti yang disebutkan.</p>
  <p><strong>Pilihan 4 salah:</strong> Ada mekanisme atau forum konsultasi, tetapi市町村 tidak selalu wajib membentuk障害者差別解消支援地域協議会.</p>
  <p><strong>Pilihan 5 salah:</strong> 相談支援事業所 tidak ditetapkan sebagai satu-satunya loket konsultasi diskriminasi.</p>
  <p><strong>Intinya:</strong> Kata kunci undang-undang ini adalah larangan perlakuan diskriminatif tidak adil dan pemberian合理的配慮.</p>
</section>`],
  ['2017-013', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Short stay atau短期入所.</strong></p>
  <p>Dalam障害者総合支援法, layanan yang dapat digunakan ditentukan oleh障害支援区分, bukan hanya oleh tingkat buku disabilitas. Dさん memiliki障害支援区分3.</p>
  <p>短期入所 dapat digunakan mulai区分1 ke atas, sehingga Dさん dapat menggunakannya.</p>
  <p><strong>Pilihan 1 salah:</strong> 療養介護 umumnya memerlukan区分5 ke atas.</p>
  <p><strong>Pilihan 2 salah:</strong> 重度訪問介護 umumnya memerlukan区分4 ke atas.</p>
  <p><strong>Pilihan 3 salah:</strong> 重度障害者等包括支援 memerlukan区分6.</p>
  <p><strong>Pilihan 5 salah:</strong> 行動援護 pada prinsipnya memerlukan区分4 ke atas, dengan ketentuan tertentu untuk usia 50 tahun ke atas.</p>
  <p><strong>Intinya:</strong> Untuk soal layanan障害福祉, lihat障害支援区分 dan syarat tiap layanan.</p>
</section>`],
  ['2017-014', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Berbagi informasi tentang masalah sistem dukungan untuk penyandang disabilitas di daerah.</strong></p>
  <p>協議会 dalam障害者総合支援法 berfungsi mempertemukan lembaga terkait agar saling berkomunikasi, berbagi masalah dukungan di daerah, memperkuat kerja sama, dan membahas pengembangan sistem sesuai kondisi setempat.</p>
  <p><strong>Pilihan 1 salah:</strong> Penyusunan障害福祉計画 adalah peran pemerintah daerah seperti都道府県 atau市町村, bukan fungsi utama協議会 dalam pilihan ini.</p>
  <p><strong>Pilihan 2 salah:</strong> Mengevaluasi相談支援事業所 bukan fungsi utama協議会.</p>
  <p><strong>Pilihan 3 salah:</strong> 個別支援計画 dibuat oleh penyedia layanan, bukan協議会.</p>
  <p><strong>Pilihan 4 salah:</strong> Menyelesaikan keluhan individu bukan fungsi utama協議会.</p>
  <p><strong>Intinya:</strong> 協議会 adalah tempat berbagi informasi dan membahas sistem dukungan地域, bukan membuat rencana individu.</p>
</section>`],
  ['2017-015', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mengusulkan pemanfaatan成年後見制度 kepada care manager.</strong></p>
  <p>Eさん mengalami perkembangan demensia dan sudah tidak bisa mengelola pendapatan sewa apartemen. Karena ini menyangkut pengelolaan harta dan kemampuan判断 yang menurun,成年後見制度 lebih tepat dipertimbangkan.</p>
  <p><strong>Pilihan 1 salah:</strong> Menyerahkan pengelolaan apartemen ke agen properti belum menyelesaikan masalah kemampuan Eさん membuat keputusan hukum dan mengelola harta.</p>
  <p><strong>Pilihan 2 salah:</strong> 日常生活自立支援事業 membutuhkan kemampuan pengguna untuk memahami isi kontrak. Jika demensia sudah berkembang,成年後見制度 lebih sesuai.</p>
  <p><strong>Pilihan 3 salah:</strong> 訪問介護事業所 tidak boleh mengambil alih penagihan sewa.</p>
  <p><strong>Pilihan 5 salah:</strong> Meminta tetangga mengawasi tidak cukup untuk pengelolaan pendapatan sewa dan perlindungan hak.</p>
  <p><strong>Intinya:</strong> Jika pengelolaan harta sulit karena demensia, pertimbangkan成年後見制度 melalui koordinasi care manager.</p>
</section>`],
  ['2017-016', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Bertujuan memperkuat dukungan kemandirian bagi orang yang mengalami kesulitan hidup dan mendorong kemandirian mereka.</strong></p>
  <p>生活困窮者自立支援法 bertujuan memperkuat langkah dukungan bagi orang yang hidupnya困窮 dan mendorong mereka menuju kemandirian.</p>
  <p><strong>Pilihan 2 salah:</strong> 就労準備支援事業 adalah program opsional, bukan wajib.</p>
  <p><strong>Pilihan 3 salah:</strong> 自立相談支援事業 adalah program wajib, bukan opsional.</p>
  <p><strong>Pilihan 4 salah:</strong> Jika perlu mengamankan tempat tinggal,住居確保給付金 diprioritaskan sebelum住宅扶助 dari生活保護 dalam konteks ini.</p>
  <p><strong>Pilihan 5 salah:</strong> Program tertentu dapat委託 kepada NPO dan organisasi lain.</p>
  <p><strong>Intinya:</strong> Undang-undang ini berfokus pada相談, dukungan kerja, tempat tinggal, dan pencegahan jatuh ke kemiskinan yang lebih berat.</p>
</section>`],
  ['2017-017', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menekankan peran市町村.</strong></p>
  <p>Laporan "今後の社会福祉のあり方について" tahun 1989 memuat arah penting seperti peninjauan ruang lingkup sosial welfare, bentuk penyedia layanan, penguatan welfare di rumah dan kerja sama dengan fasilitas, serta penekanan peran市町村.</p>
  <p>Gagasan menekankan peran市町村 kemudian berkaitan dengan sistem介護保険, karena市町村 menjadi保険者.</p>
  <p><strong>Pilihan 1 salah:</strong> Yang dibahas adalah peninjauan ruang lingkup social welfare, bukan penguatan regulasi.</p>
  <p><strong>Pilihan 3 salah:</strong> Legalization fasilitas welfare service bukan poin yang dimaksud.</p>
  <p><strong>Pilihan 4 salah:</strong> Dukungan kerja bukan inti理念介護保険.</p>
  <p><strong>Pilihan 5 salah:</strong> Penciptaan budaya welfare bukan poin utama yang mengarah langsung ke介護保険.</p>
  <p><strong>Intinya:</strong> Untuk介護保険, kata kunci penting adalah市町村 sebagai pihak yang memegang peran besar.</p>
</section>`],
  ['2017-018', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Korban lansia paling banyak tinggal hanya bersama pelaku虐待.</strong></p>
  <p>Dalam hasil survei虐待 lansia, situasi tinggal bersama yang paling banyak adalah korban tinggal hanya dengan pelaku虐待. Ini menunjukkan risiko tinggi ketika hubungan perawatan tertutup dan beban keluarga terkonsentrasi.</p>
  <p><strong>Pilihan 2 salah:</strong> Dilihat dari hubungan pelaku dengan korban, yang paling banyak adalah anak laki-laki, bukan suami. Suami berada setelahnya.</p>
  <p><strong>Pilihan 3 salah:</strong> Bentuk keluarga paling banyak bukan tinggal bersama pasangan anak, tetapi tinggal hanya dengan pelaku.</p>
  <p><strong>Pilihan 4 salah:</strong> Untuk虐待 oleh staf fasilitas, pelapor paling banyak adalah staf fasilitas tersebut, bukan keluarga atau kerabat.</p>
  <p><strong>Pilihan 5 salah:</strong> Jenis fasilitas dengan kasus terbanyak bukan有料老人ホーム, tetapi特別養護老人ホーム.</p>
  <p><strong>Intinya:</strong> Data虐待 lansia sering keluar di ujian. Perhatikan siapa pelaku, kondisi tinggal, dan siapa pelapor.</p>
</section>`],
  ['2017-019', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Melihat kebutuhan dan lingkungan hidup pengguna secara menyeluruh, lalu mempertimbangkan arah介護.</strong></p>
  <p>Untuk meningkatkan QOL,介護福祉職 perlu melihat kondisi fisik, situasi hidup, kebutuhan, perasaan, dan lingkungan pengguna secara menyeluruh. Arah介護 sebaiknya dibahas bersama profesi lain melalui konferensi atau koordinasi tim.</p>
  <p><strong>Pilihan 1 salah:</strong> Mempertahankan atau meningkatkan ADL penting, tetapi bukan selalu prioritas tertinggi. Tujuan utamanya adalah QOL pengguna.</p>
  <p><strong>Pilihan 2 salah:</strong> Tidak semua pengguna bisa diberi介護 dengan cara yang sama. Dukungan harus individual.</p>
  <p><strong>Pilihan 3 salah:</strong> Aspek mental sangat penting dalam QOL dan tidak boleh diabaikan.</p>
  <p><strong>Pilihan 4 salah:</strong> Pada akhir hayat, barang pribadi tidak boleh cepat dibuang. Harus menghormati martabat dan perasaan pengguna/keluarga.</p>
  <p><strong>Intinya:</strong> QOL meningkat jika介護 melihat orang secara utuh, bukan hanya tubuh atau ADL.</p>
</section>`],
  ['2017-020', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Saat mulai berjalan, beri satu aba-aba agar Fさん dapat mengambil ritme.</strong></p>
  <p>Pada Parkinson, ada gejalaすくみ足, yaitu kaki sulit melangkah saat mulai berjalan. Aba-aba dari petugas dapat membantu pengguna mendapatkan ritme dan lebih mudah memulai langkah.</p>
  <p><strong>Pilihan 2 salah:</strong> Jika masih bisa berjalan, sebaiknya tetap didukung berjalan untuk mempertahankan fungsi. Menggunakan kursi roda selalu dan mengikat tubuh tidak tepat.</p>
  <p><strong>Pilihan 3 salah:</strong> Karena ada tremor, cangkir yang terlalu penuh mudah tumpah dan berisiko luka bakar.</p>
  <p><strong>Pilihan 4 salah:</strong> Karena posisi duduk tidak stabil, pengguna harus tetap diawasi saat berendam.</p>
  <p><strong>Pilihan 5 salah:</strong> Saat berdiri dari kursi, dagu ditarik dan tubuh condong ke depan, bukan dagu dimajukan dengan batang tubuh diekstensi.</p>
  <p><strong>Intinya:</strong> Pada Parkinson, cue atau aba-aba ritmis membantu gerakan, terutama saat memulai berjalan.</p>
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
console.log(`Updated ${updated} explanations for 2017 batch 011-020.`);
