import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2016-061', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Memberikan individual care yang berdasar sesuai kebutuhan pengguna.</strong></p>
  <p>Tujuan介護過程 adalah memahami kebutuhan pengguna dan memberikan care yang sesuai dengan dasar atau alasan yang jelas.</p>
  <p>Care tidak boleh hanya berdasarkan kebiasaan petugas atau efisiensi kerja.</p>
  <p>Pilihan 1 salah karena dalam team care, berbagai profesi harus berbagi tujuan akhir yang sama.</p>
  <p>Pilihan 2 salah karena介護 bukan bantuan satu kali saja; prosesnya berkelanjutan dan selalu dievaluasi.</p>
  <p>Pilihan 4 salah karena tujuan utama adalah kehidupan yang diinginkan pengguna, bukan hanya yang diinginkan keluarga.</p>
  <p>Pilihan 5 salah karena efisiensi kerja介護福祉職 tidak boleh mengalahkan kebutuhan dan harapan pengguna.</p>
</section>`],
  ['2016-062', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Informasi dikumpulkan secara multi-sudut dan berkelanjutan.</strong></p>
  <p>Informasi pengguna harus dikumpulkan dari berbagai sudut, misalnya kondisi tubuh, perasaan, lingkungan, keluarga, kebiasaan, dan perubahan harian.</p>
  <p>Informasi juga perlu dikumpulkan terus-menerus karena kondisi pengguna dapat berubah.</p>
  <p>Pilihan 2 salah karena semua informasi tidak perlu dicatat tanpa seleksi. Petugas harus memilih informasi yang penting dan relevan.</p>
  <p>Pilihan 3 salah karena informasi yang dikumpulkan dengan alat ukur adalah informasi objektif, bukan subjektif.</p>
  <p>Pilihan 4 salah karena kata-kata pengguna harus dicatat sebagaimana diucapkan, tanpa tambahan subjektif petugas.</p>
  <p>Pilihan 5 salah karena informasi privasi tidak boleh dikumpulkan dalam wawancara kelompok.</p>
</section>`],
  ['2016-063', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Assessment.</strong></p>
  <p>Assessment adalah proses menganalisis dan mengintegrasikan berbagai informasi tentang pengguna.</p>
  <p>Tujuannya adalah memperjelas masalah, kebutuhan, dan kekuatan pengguna.</p>
  <p>Team approach berarti berbagai profesi bekerja sama dalam memberi dukungan.</p>
  <p>Monitoring berarti menilai kondisi layanan dan perubahan pengguna setelah rencana dijalankan.</p>
  <p>Outreach berarti mendatangi langsung orang yang membutuhkan bantuan, termasuk orang yang sulit dijangkau atau menolak bantuan.</p>
  <p>Intake adalah wawancara awal untuk menerima相談 dan memahami kondisi awal.</p>
  <p>Karena definisi pada soal adalah analisis untuk menemukan課題, needs, dan strengths, jawabannya adalah assessment.</p>
</section>`],
  ['2016-064', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Pekerjaan anak perempuan yang tinggal bersama menjadi sibuk.</strong></p>
  <p>Dalam ICF, faktor lingkungan mencakup lingkungan fisik, sosial, keluarga, alat bantu, layanan, dan dukungan di sekitar orang tersebut.</p>
  <p>Anak perempuan yang tinggal bersama adalah bagian dari lingkungan sosial dan dukungan keluarga.</p>
  <p>Jika pekerjaannya menjadi sibuk, dukungan yang dapat diberikan kepada Dさん dapat berubah. Karena itu termasuk環境因子.</p>
  <p>Pilihan 1, usia dan jenis kelamin, termasuk faktor pribadi.</p>
  <p>Pilihan 2, 3, dan 4 berkaitan dengan kondisi tubuh atau fungsi mental, sehingga masuk ke心身機能・身体構造.</p>
</section>`],
  ['2016-065', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Dapat menjaga kebersihan rongga mulut.</strong></p>
  <p>Masalah utama Eさん adalah setelah makan ia mulai tidak bisa menyikat gigi seperti sebelumnya.</p>
  <p>Akibatnya mulut menjadi tidak bersih, bau mulut kuat, orang lain menghindari percakapan, dan cucunya berkomentar hingga Eさん tampak sedih.</p>
  <p>Akar masalahnya adalah kebersihan mulut, sehingga prioritasnya adalah membuat rongga mulut tetap bersih.</p>
  <p>Pilihan 1 tidak akan tercapai jika bau mulut belum diatasi.</p>
  <p>Pilihan 2 hanya memberi semangat dan tidak menyelesaikan penyebab utama.</p>
  <p>Pilihan 3 bisa penting, tetapi hubungan dengan cucu juga terganggu karena masalah kebersihan mulut.</p>
  <p>Pilihan 5 kurang tepat sebagai prioritas karena Eさん mengalami penurunan kognitif, sehingga mungkin perlu sebagian bantuan, bukan ditargetkan langsung menyikat gigi sendirian.</p>
</section>`],
  ['2016-066', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Di dalam lemari terdapat jaket dengan tumpahan makanan.</strong></p>
  <p>Informasi objektif adalah fakta yang dapat diamati atau diukur.</p>
  <p>Catatan介護 harus menulis fakta secara ringkas, tanpa dugaan atau imajinasi penulis.</p>
  <p>Pilihan 1 adalah fakta yang diamati: ada jaket dengan tumpahan makanan di dalam lemari.</p>
  <p>Pilihan 2 dan 3 adalah dugaan tentang perasaan atau penyebab.</p>
  <p>Pilihan 4 mencampurkan fakta dengan reaksi penulis, yaitu “terkejut”.</p>
  <p>Pilihan 5 adalah rencana tindakan, bukan catatan informasi objektif.</p>
</section>`],
  ['2016-067', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Perlu meninjau kembali latihan berdiri dan berjalan menggunakan handrail.</strong></p>
  <p>Tujuan jangka panjang Fさん adalah dapat pergi belanja dengan aman.</p>
  <p>Walaupun latihan di dalam事業所 berjalan lancar, informasi dari tetangga menunjukkan Fさん kesulitan di tangga menuju supermarket.</p>
  <p>Artinya, latihan yang ada belum cukup untuk situasi nyata saat pergi belanja.</p>
  <p>Karena itu, isi latihan perlu ditinjau bersama profesi terkait agar sesuai dengan lingkungan sebenarnya.</p>
  <p>Pilihan 1 salah karena informasi dari tetangga adalah informasi penting untuk evaluasi.</p>
  <p>Pilihan 2 salah karena tujuan “aman pergi belanja” belum tercapai.</p>
  <p>Pilihan 4 salah karena meskipun latihan di dalam berjalan baik, masalah tetap terjadi di luar.</p>
  <p>Pilihan 5 salah karena air mata Fさん tidak dapat langsung dinilai sebagai kepuasan.</p>
</section>`],
  ['2016-068', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Menjelaskan secara konkret kondisi perpindahan Fさん sehari-hari.</strong></p>
  <p>Tujuan conference kali ini adalah membahas kondisi berjalan Fさん dan penyesuaian dukungan ke depan.</p>
  <p>Peran介護福祉職 adalah melaporkan kondisi sehari-hari yang diamati secara konkret.</p>
  <p>Informasi seperti cara Fさん berdiri, berjalan, memakai tongkat, dan kesulitan saat bergerak penting untuk keputusan tim.</p>
  <p>Pilihan 2 salah karena perasaan Fさん tetap perlu didengar dengan cara yang tepat.</p>
  <p>Pilihan 3 terlalu cepat karena sebelum mengusulkan layanan tambahan, tim harus memahami kondisi Fさん terlebih dahulu.</p>
  <p>Pilihan 4 salah karena banyak informasi hanya bisa diperoleh dari Fさん sendiri.</p>
  <p>Pilihan 5 tidak sesuai tujuan conference ini karena fokusnya adalah masalah berjalan Fさん, bukan dukungan untuk ibunya.</p>
</section>`],
  ['2016-069', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Usia sekitar 3 sampai 6 tahun adalah tahap belajar rasa inisiatif melalui tindakan spontan.</strong></p>
  <p>Erikson membagi perkembangan manusia menjadi delapan tahap.</p>
  <p>Masa bayi berkaitan dengan basic trust atau rasa percaya dasar.</p>
  <p>Masa toddler berkaitan dengan autonomy atau kemandirian.</p>
  <p>Masa sekitar 3 sampai 6 tahun berkaitan dengan initiative atau inisiatif, yaitu belajar bertindak secara aktif dan memiliki rasa sebagai pelaku.</p>
  <p>Masa sekolah berkaitan dengan industry atau ketekunan.</p>
  <p>Masa remaja berkaitan dengan identity atau identitas diri.</p>
  <p>Masa dewasa awal berkaitan dengan intimacy, masa dewasa tengah dengan generativity, dan masa lansia dengan integrity.</p>
  <p>Karena itu, pilihan 2 paling tepat.</p>
</section>`],
  ['2016-070', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mengonsumsi protein efektif untuk mempertahankan massa otot.</strong></p>
  <p>Bahan utama otot adalah protein.</p>
  <p>Untuk mempertahankan massa otot, penting mengonsumsi protein dari makanan seperti ikan, daging, telur, kedelai, dan sumber lain yang sesuai.</p>
  <p>Pilihan 1 salah karena massa otot tidak tetap sampai usia 70-an; massa otot menurun sedikit demi sedikit seiring penuaan.</p>
  <p>Pilihan 3 salah karena olahraga pada usia lanjut tetap dapat membantu mempertahankan bahkan meningkatkan massa otot jika dilakukan dengan aman.</p>
  <p>Pilihan 4 salah karena penyebab utama penurunan massa otot pada lansia bukan tumor ganas, tetapi penurunan aktivitas dan penuaan.</p>
  <p>Pilihan 5 salah karena penurunan massa otot lebih jelas pada tungkai bawah daripada lengan atas.</p>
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
console.log(`Updated ${updated} explanations for 2016 batch 061-070.`);
