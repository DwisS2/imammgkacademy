import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2019-001': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. "Apakah Anda merasa mungkin akan jatuh lagi?"</strong></p>
  <p>Aさん ingin tetap tinggal di rumah dan sebisa mungkin melakukan hal sendiri. Saat ia mengatakan cemas hidup sendiri, respons pertama home helper adalah memahami isi kecemasannya.</p>
  <p>Dalam kasus ini, Aさん pernah jatuh saat malam ke toilet dan mengalami fraktur leher femur. Jadi sangat mungkin kecemasannya berkaitan dengan takut jatuh lagi.</p>
  <p><strong>Opsi 1 salah.</strong> Menyarankan memakai訪問介護 setiap hari terlalu cepat. Sebelum memberi solusi, dengarkan dulu perasaan dan alasan cemasnya.</p>
  <p><strong>Opsi 2 salah.</strong> Menyarankan tinggal bersama anak bertentangan dengan keinginan Aさん untuk tetap tinggal di rumah dan hidup mandiri.</p>
  <p><strong>Opsi 3 benar.</strong> Pertanyaan ini menangkap kemungkinan perasaan Aさん dan membuka kesempatan baginya menjelaskan kecemasannya.</p>
  <p><strong>Opsi 4 salah.</strong> Menyarankan group home bertentangan dengan keinginan Aさん untuk melanjutkan hidup di rumah.</p>
  <p><strong>Opsi 5 salah.</strong> Mengatakan "tidak akan jatuh" tidak punya dasar. Handrail dan penghilangan tangga membantu, tetapi risiko tetap harus dievaluasi.</p>
  <p><strong>Intinya:</strong> saat pengguna menyampaikan kecemasan, jangan langsung memberi solusi. Mulai dari mendengarkan dan memastikan apa yang membuatnya cemas.</p>
</section>`,

  '2019-002': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Dalam situasi hidup yang sangat terbatas, sikap apa yang diambil seseorang.</strong></p>
  <p>Frankl adalah psikiater dan psikolog yang menulis <strong>Night and Fog</strong> berdasarkan pengalamannya di kamp konsentrasi Nazi pada Perang Dunia II.</p>
  <p>Dari pengalaman ekstrem itu, Frankl menekankan bahwa manusia tetap dapat menemukan makna melalui sikap yang diambil, bahkan ketika kebebasan dan hidupnya sangat dibatasi.</p>
  <p><strong>Opsi 1 salah.</strong> Gerakan hak sipil di Amerika berkaitan dengan penghapusan diskriminasi, terutama terhadap orang kulit hitam. Tokoh terkait adalah Martin Luther King Jr.</p>
  <p><strong>Opsi 2 benar.</strong> Ini sesuai dengan gagasan Frankl tentang nilai sikap: bagaimana seseorang bersikap dalam situasi penderitaan yang tidak dapat dihindari.</p>
  <p><strong>Opsi 3 salah.</strong> Jaminan standar hidup minimum adalah national minimum, terkait Webb夫妻.</p>
  <p><strong>Opsi 4 salah.</strong> Pengalaman perkembangan normal sepanjang life cycle berkaitan dengan normalization, tokoh terkait Bengt Nirje.</p>
  <p><strong>Opsi 5 salah.</strong> Penghapusan apartheid di Afrika Selatan berkaitan dengan Nelson Mandela.</p>
  <p><strong>Intinya:</strong> pada Frankl, kata kuncinya adalah makna hidup dan sikap manusia saat menghadapi penderitaan yang tidak bisa dihindari.</p>
</section>`,

  '2019-003': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Interaksi dua arah.</strong></p>
  <p>Bさん baru masuk施設 dan tampak bingung untuk berbicara dengan orang lain.介護福祉職 memberi aizuchi dan mencoba menarik ucapannya agar komunikasi tidak satu arah.</p>
  <p>Tujuannya adalah membuat komunikasi menjadi dialog, bukan hanya staf yang terus berbicara.</p>
  <p><strong>Opsi 1 benar.</strong> Aizuchi dan usaha menarik ucapan Bさん menunjukkan komunikasi dua arah.</p>
  <p><strong>Opsi 2 salah.</strong> Perhatian terhadap penurunan fungsi sensorik lebih terkait alat bantu dengar, kacamata, atau cara menyampaikan informasi, bukan inti kasus ini.</p>
  <p><strong>Opsi 3 salah.</strong> Menghormati riwayat hidup penting, tetapi soal menekankan cara berkomunikasi saat pengguna sulit mulai bicara.</p>
  <p><strong>Opsi 4 salah.</strong> Perbaikan fungsi kognitif seperti latihan orientasi tidak menjadi fokus tindakan ini.</p>
  <p><strong>Opsi 5 salah.</strong> Dalam kasus ini,介護福祉職 justru menahan diri agar tidak terlalu banyak berbicara tentang dirinya.</p>
  <p><strong>Intinya:</strong> komunikasi介護 bukan ceramah satu arah. Pengguna perlu diberi ruang untuk merespons dan berbicara.</p>
</section>`,

  '2019-004': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menggunakan kata kunci untuk menyampaikan isi.</strong></p>
  <p>Soal ini membahas筆談, yaitu komunikasi tertulis dengan pengguna yang memiliki gangguan pendengaran.</p>
  <p>筆談 membutuhkan waktu jika semua kalimat ditulis panjang. Karena itu, gunakan kata kunci, kalimat pendek, dan jika perlu gambar atau simbol.</p>
  <p><strong>Opsi 1 salah.</strong>筆談 juga efektif untuk orang yang kehilangan pendengaran di tengah kehidupan.</p>
  <p><strong>Opsi 2 salah.</strong> Jika tidak ada kertas, menulis di udara juga dapat digunakan, asal dilakukan pelan dan jelas.</p>
  <p><strong>Opsi 3 salah.</strong>筆談 tidak cocok untuk komunikasi dua arah banyak orang karena hanya orang yang melihat tulisan yang dapat memahami.</p>
  <p><strong>Opsi 4 salah.</strong> Gambar dan ilustrasi kadang lebih mudah dipahami daripada tulisan panjang, jadi tidak harus hanya memakai huruf.</p>
  <p><strong>Opsi 5 benar.</strong> Menulis kata kunci membuat komunikasi lebih cepat, ringkas, dan mudah dipahami.</p>
  <p><strong>Intinya:</strong>筆談 yang baik itu singkat, jelas, memakai kata kunci, dan boleh dibantu gambar.</p>
</section>`,

  '2019-005': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Fungsi keluarga yang mendukung anggota yang membutuhkan介護 adalah care function.</strong></p>
  <p>Soal ini membahas fungsi keluarga: fungsi mempertahankan hidup, mempertahankan kehidupan, pembentukan/stabilisasi kepribadian, dan care function.</p>
  <p><strong>Opsi 1 salah.</strong> Menjaga standar hidup seperti pakaian, makanan, dan tempat tinggal adalah fungsi mempertahankan kehidupan, bukan fungsi mempertahankan hidup.</p>
  <p><strong>Opsi 2 salah.</strong> Pemenuhan kebutuhan dasar seperti makan, seksualitas, dan rasa aman adalah fungsi mempertahankan hidup.</p>
  <p><strong>Opsi 3 salah.</strong> Sosialisasi anak melalui pengasuhan adalah fungsi pembentukan kepribadian, bukan stabilisasi kepribadian.</p>
  <p><strong>Opsi 4 salah.</strong> Fungsi tempat santai yang dibagi dalam keluarga termasuk stabilisasi kepribadian.</p>
  <p><strong>Opsi 5 benar.</strong> Mendukung anggota keluarga yang sulit hidup mandiri, seperti bayi, orang sakit, lansia, atau orang yang membutuhkan介護, adalah care function.</p>
  <p><strong>Intinya:</strong> jika keluarga merawat anggota yang tidak bisa memenuhi kebutuhan sendiri, itu disebut fungsi care.</p>
</section>`,

  '2019-006': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Menciptakan komunitas tempat semua penduduk saling mendukung dan dapat berperan sesuai dirinya.</strong></p>
  <p>地域共生社会 adalah masyarakat tempat semua orang dapat ikut serta, saling mendukung, dan hidup sesuai dirinya tanpa dibatasi bidang, usia, atau status.</p>
  <p>Konsep ini tidak hanya berfokus pada satu masalah atau satu profesi, tetapi pada partisipasi seluruh masyarakat.</p>
  <p><strong>Opsi 1 salah.</strong> Double care, yaitu merawat anak dan lansia sekaligus, memang penting tetapi bukan satu-satunya tujuan地域共生社会.</p>
  <p><strong>Opsi 2 benar.</strong> Ini menggambarkan tujuan utama地域共生社会: semua penduduk saling mendukung dan dapat aktif sebagai diri sendiri.</p>
  <p><strong>Opsi 3 salah.</strong> Tidak hanya memperkuat相談支援 untuk bidang lansia.</p>
  <p><strong>Opsi 4 salah.</strong>地域共生社会 tidak hanya menekankan layanan publik, tetapi juga berbagai pihak di masyarakat.</p>
  <p><strong>Opsi 5 salah.</strong> Sistem dukungan tidak hanya berpusat pada profesi spesialis, tetapi juga melibatkan warga dan sumber daya beragam.</p>
  <p><strong>Intinya:</strong>地域共生社会 = semua orang ikut, saling mendukung, dan hidup sesuai dirinya di komunitas.</p>
</section>`,

  '2019-007': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. NPO法人 tersertifikasi dapat menerima perlakuan pajak yang menguntungkan.</strong></p>
  <p>NPO法人 adalah badan hukum berdasarkan 特定非営利活動促進法. Walaupun non-profit, bukan berarti tidak boleh memiliki pendapatan.</p>
  <p>Yang penting, keuntungan tidak dibagikan kepada anggota, tetapi digunakan untuk kegiatan organisasi.</p>
  <p><strong>Opsi 1 salah.</strong> NPO法人 memperoleh status badan hukum berdasarkan 特定非営利活動促進法, bukan社会福祉法.</p>
  <p><strong>Opsi 2 salah.</strong> NPO boleh memperoleh pendapatan, tetapi pendapatan digunakan untuk kegiatan, bukan dibagi sebagai keuntungan pribadi.</p>
  <p><strong>Opsi 3 salah.</strong> Bidang kegiatan yang paling banyak adalah kesejahteraan, bukan promosi pendidikan sosial.</p>
  <p><strong>Opsi 4 benar.</strong>認定NPO法人 dapat menerima keuntungan pajak, misalnya donatur mendapat pengurangan pajak.</p>
  <p><strong>Opsi 5 salah.</strong> Kegiatan bantuan bencana termasuk bidang kegiatan NPO. Yang dikecualikan adalah aktivitas agama atau politik tertentu.</p>
  <p><strong>Intinya:</strong> NPO boleh punya pemasukan, tetapi tidak boleh membagikan laba kepada pengurus/anggota.</p>
</section>`,

  '2019-008': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Pasangan, orang tua, anak, dan orang tua pasangan termasuk keluarga対象 untuk介護休業.</strong></p>
  <p>Soal ini membahas 育児・介護休業法, yaitu undang-undang cuti pengasuhan anak dan cuti perawatan keluarga.</p>
  <p><strong>Opsi 1 salah.</strong> Pekerja kontrak juga dapat mengambil育児休業 jika memenuhi syarat. Tidak hanya karyawan tetap.</p>
  <p><strong>Opsi 2 salah.</strong>介護休業 dapat diambil sampai 93 hari untuk satu anggota keluarga対象 dan dapat dibagi sampai 3 kali.</p>
  <p><strong>Opsi 3 salah.</strong> Sistem育児休業 lebih dulu berkembang, sedangkan介護休業 dimasukkan ke hukum pada 1995.</p>
  <p><strong>Opsi 4 salah.</strong> Perusahaan tidak wajib membayar gaji selama育児休業 menurut hukum. Ada manfaat dari雇用保険 sebagai pengganti.</p>
  <p><strong>Opsi 5 benar.</strong> Pasangan, orang tua, anak, orang tua pasangan, juga kakek-nenek, saudara kandung, dan cucu termasuk対象 keluarga untuk介護休業.</p>
  <p><strong>Intinya:</strong>介護休業 dapat digunakan untuk merawat keluarga対象 dan bisa dibagi, tidak harus diambil sekaligus.</p>
</section>`,

  '2019-009': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Meminta care manager yang bertanggung jawab untuk melakukan penyesuaian ulang.</strong></p>
  <p>Cさん menikmati day service, tetapi menjadi sulit hadir karena harus menjaga cucu akibat perubahan kondisi keluarga.</p>
  <p>D管理者 dari指定通所介護事業所 perlu melaporkan相談 ini kepada care manager, karena perubahan layanan harus dikoordinasikan dalam care plan.</p>
  <p><strong>Opsi 1 salah.</strong> Rencana通所介護 tidak boleh langsung diubah berdasarkan keputusan satu pihak tanpa koordinasi.</p>
  <p><strong>Opsi 2 salah.</strong> Menyuruh anak perempuan libur kerja pada hari day service terlalu mencampuri kehidupan keluarga.</p>
  <p><strong>Opsi 3 benar.</strong> Care manager perlu diberi tahu agar dapat mengoordinasikan ulang layanan dan sumber daya yang cocok.</p>
  <p><strong>Opsi 4 salah.</strong>児童相談所 bukan tempat pertama untuk masalah ini. Masalahnya adalah penyesuaian layanan介護 dan dukungan keluarga.</p>
  <p><strong>Opsi 5 salah.</strong> Menyarankan anak perempuan pindah kerja tidak tepat dan terlalu jauh dari peran管理者.</p>
  <p><strong>Intinya:</strong> jika masalah keluarga membuat layanan介護 sulit digunakan, hubungi care manager untuk koordinasi ulang.</p>
</section>`,

  '2019-010': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Pekerja part-time dan arubaito juga menjadi対象 manfaat asuransi.</strong></p>
  <p>労災保険 adalah asuransi kompensasi kecelakaan kerja untuk pekerja.対象nya mencakup pekerja dalam berbagai bentuk kerja.</p>
  <p><strong>Opsi 1 benar.</strong> Part-time dan arubaito juga termasuk pekerja, sehingga dapat menjadi対象労災保険.</p>
  <p><strong>Opsi 2 salah.</strong> Premi労災保険 dibayar seluruhnya oleh pemberi kerja, bukan dibagi dengan pekerja.</p>
  <p><strong>Opsi 3 salah.</strong> Kecelakaan saat perjalanan kerja termasuk通勤災害 dan対象労災保険.</p>
  <p><strong>Opsi 4 salah.</strong> Gangguan mental akibat beban psikologis dalam pekerjaan juga dapat menjadi対象労災.</p>
  <p><strong>Opsi 5 salah.</strong> Wiraswasta tanpa pegawai pada prinsipnya bukan pekerja dalam hubungan kerja, tetapi dapat ikut secara khusus jika memenuhi syarat melalui special enrollment.</p>
  <p><strong>Intinya:</strong>労災保険 melindungi semua pekerja, termasuk part-time dan arubaito, dari kecelakaan kerja dan perjalanan kerja.</p>
</section>`,
};

let updated = 0;
for (const question of questions) {
  if (Object.hasOwn(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Expected ${Object.keys(explanations).length} updates, got ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2019 batch 001-010.`);
