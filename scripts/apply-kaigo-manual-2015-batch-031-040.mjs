import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2015-031', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Urutan mandi pengguna yang terinfeksi dibuat paling terakhir.</strong></p>
  <p>疥癬 atau scabies adalah penyakit kulit akibat ヒゼンダニ, bukan kutuマダニ.</p>
  <p>Scabies dapat menular dari orang ke orang melalui kontak kulit, pakaian, atau tempat tidur.</p>
  <p>Karena itu, saat pengguna terinfeksi mandi, urutannya sebaiknya dibuat paling terakhir agar risiko penularan ke pengguna lain berkurang.</p>
  <p>Pilihan 1 salah karena penyebab scabies adalahヒゼンダニ yang masuk ke kulit.</p>
  <p>Pilihan 2 salah karena biasanya ada perubahan kulit seperti ruam, gatal kuat, atau lesi mirip alergi.</p>
  <p>Pilihan 3 salah karena selama masa infeksi sebaiknya kamar dipisahkan atau dilakukan tindakan isolasi sesuai instruksi.</p>
  <p>Pilihan 4 salah karena pakaian dan linen sebaiknya dipisahkan. Tungau dapat bertahan beberapa hari di luar tubuh manusia.</p>
  <p>Pakaian dan linen juga perlu dicuci atau diproses dengan panas sesuai prosedur fasilitas.</p>
</section>`],
  ['2015-032', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Membahas end-of-life care bersama tim.</strong></p>
  <p>Gさん baru pertama kali mengalami看取り dalam shift malam dan merasa tidak berdaya.</p>
  <p>Perasaan sedih, bingung, atau tidak berdaya setelah mendampingi kematian pengguna layanan adalah hal yang perlu ditangani oleh tim.</p>
  <p>Respons tempat kerja yang tepat adalah membicarakan看取りケア bersama tim, mengevaluasi pengalaman, dan saling mendukung.</p>
  <p>Pilihan 2 hanya mengalihkan perasaan sementara dengan hadiah, tetapi tidak membantu Gさん memahami pengalaman profesionalnya.</p>
  <p>Pilihan 3 kurang tepat karena親睦会 bertujuan mempererat hubungan, bukan forum utama untuk membahas pengalaman看取り secara profesional.</p>
  <p>Pilihan 4 salah karena menyuruh melupakan pengalaman tidak menyelesaikan masalah. Pengalaman itu perlu dipahami dan diolah.</p>
  <p>Pilihan 5 terlalu cepat dan dapat membuat masalah dibebankan kepada Gさん sendiri. Tempat kerja perlu mendukung agar pekerjaan tidak terganggu.</p>
</section>`],
  ['2015-033', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Non-judgmental attitude berarti tidak menilai pengguna layanan berdasarkan nilai pribadi介護福祉職.</strong></p>
  <p>Biestek memiliki 7 prinsip bantuan, salah satunya 非審判的態度.</p>
  <p>非審判的態度 berarti pemberi bantuan tidak menghakimi orang dengan standar moral atau nilai pribadinya sendiri.</p>
  <p>介護福祉職 perlu memahami keadaan pengguna layanan tanpa langsung memberi label "salah", "buruk", atau "tidak pantas".</p>
  <p>Pilihan 1 salah karena個別化 berarti melihat pengguna sebagai individu dan memberi dukungan sesuai situasinya, bukan memberi instruksi konkret.</p>
  <p>Pilihan 2 salah karena意図的な感情表出 berarti membantu pengguna layanan mengungkapkan perasaannya, bukan mengutamakan ekspresi perasaan介護福祉職.</p>
  <p>Pilihan 3 salah karena統制された情緒的関与 berarti pemberi bantuan mengendalikan emosinya sendiri saat terlibat, bukan mengontrol emosi pengguna.</p>
  <p>Pilihan 4 salah karena受容 berarti menerima pengguna apa adanya, bukan sekadar mendapatkan persetujuan.</p>
</section>`],
  ['2015-034', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mendengarkan keluhan subjektif pengguna layanan.</strong></p>
  <p>Dasar komunikasi dalam介護 adalah mendengarkan orang tersebut dengan hormat.</p>
  <p>Keluhan subjektif seperti "saya sakit", "saya takut", atau "saya tidak nyaman" tetap penting meskipun belum terlihat bukti objektif.</p>
  <p>Dengan mendengarkan keluhan subjektif,介護福祉職 dapat memahami kebutuhan dan perasaan pengguna layanan.</p>
  <p>Pilihan 1 kurang tepat karena sikap tubuh yang rapi memang baik, tetapi tujuan komunikasi bukan membuat ketegangan terasa.</p>
  <p>Pilihan 2 kurang tepat karena memanggil dengan nama panggilan tidak selalu sopan. Dasarnya adalah memanggil dengan hormat, misalnya "さん".</p>
  <p>Pilihan 3 salah karena共感 tidak sama dengan賛同. Kita bisa memahami perasaan tanpa harus menyetujui isi ucapan yang keliru.</p>
  <p>Pilihan 4 salah karena介護福祉職 harus tetap tenang dan tidak bereaksi emosional terhadap ucapan pengguna layanan.</p>
</section>`],
  ['2015-035', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Membuat tempat agar pengguna layanan dan keluarga dapat menyampaikan pikiran masing-masing.</strong></p>
  <p>Ketika pengguna layanan dan keluarga bertentangan, respons awal bukan memihak salah satu pihak.</p>
  <p>介護福祉職 perlu menciptakan ruang dialog agar masing-masing dapat menyampaikan perasaan, harapan, dan alasan.</p>
  <p>Dari situ, kebutuhan sebenarnya dapat dipahami dan solusi dapat dicari bersama.</p>
  <p>Pilihan 2 salah karena介護福祉職 tidak seharusnya langsung memutuskan siapa yang benar sebagai hakim.</p>
  <p>Pilihan 3 bisa berguna nanti, tetapi bukan langkah awal. Pertama perlu mendengar kedua pihak dulu.</p>
  <p>Pilihan 4 salah karena bahkan jika pengguna tampak keliru, mendukung keluarga secara sepihak dapat merusak hubungan dan hak pengguna.</p>
  <p>Pilihan 5 salah karena konflik seperti ini tidak boleh ditangani sendirian. Perlu kerja sama dengan tim dan pihak terkait.</p>
</section>`],
  ['2015-036', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Berbicara mengikuti isi cerita Hさん.</strong></p>
  <p>Hさん memiliki Alzheimer type dementia dan sulit memahami beberapa topik atau isi yang kompleks.</p>
  <p>Ia sering mengulang cerita yang sama.</p>
  <p>Bagi Hさん, cerita itu bisa terasa seperti baru pertama kali disampaikan.</p>
  <p>Respons yang tepat adalah mengikuti isi cerita dan berbicara sesuai alurnya, bukan memotong atau memaksa mengganti topik.</p>
  <p>Pilihan 1 salah karena orang dengan demensia dapat mengalami gangguan orientasi waktu, sehingga sulit diminta bercerita sesuai urutan waktu.</p>
  <p>Pilihan 2 kurang tepat karena menyediakan topik baru tidak diperlukan jika ia sedang ingin menyampaikan cerita tersebut.</p>
  <p>Pilihan 4 tidak sesuai karena tidak ada keterangan Hさん sulit mengucapkan kata dengan jelas.</p>
  <p>Pilihan 5 salah karena memotong cerita dapat membuatnya tidak dihargai dan menurunkan rasa aman.</p>
</section>`],
  ['2015-037', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Menerima ucapan "orang yang sudah meninggal berdiri di sana".</strong></p>
  <p>BPSD adalah gejala perilaku dan psikologis pada demensia, seperti kecemasan, halusinasi, delusi, wandering, atau penolakan.</p>
  <p>Ketika orang dengan demensia melihat atau meyakini sesuatu, membantah keras sering membuatnya semakin takut atau marah.</p>
  <p>Respons yang lebih tepat adalah menerima dunia yang sedang ia rasakan, lalu menenangkan dan menjaga keselamatan.</p>
  <p>Pilihan 1 kurang tepat karena saat orang mengatakan tidak punya semangat, sekadar menyemangati bisa terasa menekan.</p>
  <p>Pilihan 2 salah karena saat orang takut gagal, mengurangi keterlibatan justru dapat memperkuat rasa ditinggalkan.</p>
  <p>Pilihan 3 kurang tepat karena tuduhan dompet dicuri sebaiknya tidak diperdebatkan. Lebih baik menerima kecemasan dan membantu mencari bersama.</p>
  <p>Pilihan 5 salah karena memerintah "jangan pulang" dapat membuat orang makin gelisah. Perlu memahami alasan ingin pulang dan mengalihkan dengan tenang.</p>
</section>`],
  ['2015-038', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Laporan atas pekerjaan yang diperintahkan disampaikan kepada orang yang memberi instruksi.</strong></p>
  <p>Dalam organisasi, 報告 harus jelas kepada pihak yang tepat.</p>
  <p>Jika seseorang memberi instruksi pekerjaan, hasil atau perkembangan pekerjaan itu dilaporkan kembali kepada pemberi instruksi.</p>
  <p>Pilihan 1 salah karena laporan sebaiknya dimulai dari kesimpulan, lalu detail penting.</p>
  <p>Pilihan 2 salah karena laporan harus berdasarkan fakta objektif, bukan pendapat subjektif sebagai pusat laporan.</p>
  <p>Pilihan 3 salah karena jika laporan mendesak, timing tidak boleh hanya mengikuti kenyamanan atasan; perlu segera disampaikan dengan menyebut urgensinya.</p>
  <p>Pilihan 5 salah karena laporan harus konkret dan mudah dipahami, bukan dibuat abstrak.</p>
</section>`],
  ['2015-039', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Ada keluhan yang diterima dan masalahnya belum selesai.</strong></p>
  <p>Dalam kasus ini, keluarga Kさん meminta pakaian dirapikan.</p>
  <p>J介護福祉職 merapikan berdasarkan penilaiannya sendiri, tetapi seminggu kemudian keluarga masih mengeluh bahwa belum cukup rapi.</p>
  <p>Isi laporan kepada atasan harus berupa fakta objektif dan hal yang perlu ditangani.</p>
  <p>Fakta paling penting adalah "keluhan sudah diterima dan belum terselesaikan".</p>
  <p>Pilihan 1 terlalu melebar karena kehidupan sehari-hari Kさん bukan inti laporan keluhan ini.</p>
  <p>Pilihan 2 adalah pembelaan subjektif dari J介護福祉職, bukan laporan objektif.</p>
  <p>Pilihan 3 salah karena keluhan harus ditangani sebagai tim atau fasilitas, bukan ditanggung sendiri oleh staf tahun pertama.</p>
  <p>Pilihan 5 adalah dugaan penyebab yang belum terbukti, sehingga tidak tepat menjadi laporan utama.</p>
</section>`],
  ['2015-040', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. "Mari kita pikirkan bersama."</strong></p>
  <p>J介護福祉職 adalah staf tahun pertama dan baru pertama kali menerima keluhan keluarga.</p>
  <p>Keluhan keluarga tidak boleh diabaikan dan tidak boleh dibebankan kepada satu staf saja.</p>
  <p>Atasan perlu mendampingi, membantu berpikir, dan menangani sebagai bagian dari tanggung jawab tim.</p>
  <p>Pilihan 1 salah karena keluhan keluarga harus diterima dengan serius.</p>
  <p>Pilihan 2 salah karena merapikan pakaian adalah bagian dari dukungan fasilitas; tidak tepat langsung meminta keluarga dan Kさん yang menyelesaikan.</p>
  <p>Pilihan 3 terlalu cepat karena belum jelas bahwa penyebabnya adalah jumlah pakaian terlalu banyak.</p>
  <p>Pilihan 4 salah karena atasan tidak boleh melepas tanggung jawab dengan menyuruh staf memikirkan sendiri, terutama pada kasus keluhan.</p>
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
console.log(`Updated ${updated} explanations for 2015 batch 031-040.`);
