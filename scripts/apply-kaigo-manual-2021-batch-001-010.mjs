import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2021-001': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Richmond merangkum “What is Social Case Work?” dan memengaruhi perkembangan kesejahteraan sosial serta介護福祉 saat ini.</strong></p>
  <p>Mary Richmond dikenal sebagai tokoh penting dalam case work. Pemikirannya menjadi dasar pekerjaan sosial modern dan masih berpengaruh dalam bidang kesejahteraan sosial dan介護福祉.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 2 salah karena “The Origin of Species” adalah karya Darwin, bukan Freud.</p>
  <p>Pilihan 3 salah karena “Introductory Lectures on Psychoanalysis” adalah karya Freud, bukan Malthus.</p>
  <p>Pilihan 4 salah karena “Notes on Nursing” ditulis oleh Nightingale, bukan Helen Keller.</p>
  <p>Pilihan 5 salah karena “Essay on the Principle of Population” adalah karya Malthus, bukan Darwin.</p>
  <p>Jadi, pasangan tokoh dan karya yang benar pada soal ini adalah Richmond dan social case work.</p>
</section>`,

  '2021-002': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. “Aさん sendiri berpikir bagaimana?”</strong></p>
  <p>Masalah gastrostomi memang berkaitan dengan medis, tetapi keputusan itu akan memengaruhi kehidupan Aさん sendiri.</p>
  <p>Dalam etika profesi介護福祉職, yang paling penting adalah menghormati keinginan dan martabat pengguna layanan. Karena itu, sebelum mengikuti pendapat istri, anak, atau dokter, perlu memastikan pikiran Aさん sendiri.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 terlalu menutup diri.介護福祉職 tidak menentukan tindakan medis, tetapi tetap bisa mendukung proses pengambilan keputusan.</p>
  <p>Pilihan 2 terlalu mengikuti dokter tanpa mempertimbangkan kehendak Aさん.</p>
  <p>Pilihan 4 mengutamakan istri dibanding anak, padahal yang utama adalah Aさん.</p>
  <p>Pilihan 5 mendengar penjelasan dokter bersama anak bisa berguna, tetapi sebelum itu perlu menegaskan keinginan Aさん.</p>
  <p>Jadi, respons etis dimulai dari pertanyaan tentang kehendak本人.</p>
</section>`,

  '2021-003': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Keluarga caregiver bingung apakah bisa memenuhi harapan untuk bekerja sambil merawat.</strong></p>
  <p>Role conflict atau konflik peran terjadi ketika seseorang memiliki beberapa peran dengan tuntutan yang saling bertabrakan.</p>
  <p>Dalam pilihan 2, orang tersebut memiliki peran sebagai pekerja dan sebagai caregiver keluarga. Ia merasa bingung karena harus memenuhi dua tuntutan sekaligus.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 lebih dekat dengan role expectation, yaitu mencoba memenuhi harapan orang lain.</p>
  <p>Pilihan 3 adalah role playing atau memainkan peran.</p>
  <p>Pilihan 4 menunjukkan role distance, yaitu menjauh dari peran yang sedang dijalankan dengan bercanda.</p>
  <p>Pilihan 5 menunjukkan pembentukan atau pengambilan peran baru, bukan konflik peran.</p>
  <p>Jadi, konflik peran muncul ketika tuntutan dari dua peran membuat seseorang bimbang atau tertekan.</p>
</section>`,

  '2021-004': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Pesan nonverbal menyampaikan isi yang bertentangan dengan pesan verbal.</strong></p>
  <p>Bさん berkata “大丈夫” atau “tidak apa-apa”. Itu adalah pesan verbal.</p>
  <p>Namun wajahnya tampak cemas. Ekspresi wajah adalah pesan nonverbal. Karena isi ucapan dan ekspresi tidak sama, berarti pesan nonverbal bertentangan dengan pesan verbal.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 dan 2 salah karena nonverbal tidak sedang memperkuat ucapan “baik-baik saja”.</p>
  <p>Pilihan 3 salah karena Bさん tetap memakai kata-kata, bukan hanya nonverbal.</p>
  <p>Pilihan 5 salah karena ekspresi cemas bukan untuk mengatur alur pembicaraan.</p>
  <p>Jadi,介護福祉職 perlu memperhatikan bukan hanya kata-kata, tetapi juga wajah, nada suara, dan sikap tubuh.</p>
</section>`,

  '2021-005': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Dalam keluarga inti, rumah tangga “orang tua tunggal dan anak belum menikah” meningkat.</strong></p>
  <p>Setelah 2015, keluarga di Jepang terus berubah karena penuaan, menikah lebih lambat, tidak menikah, perceraian, dan perubahan bentuk rumah tangga.</p>
  <p>Dalam keluarga inti, rumah tangga orang tua tunggal dengan anak yang belum menikah meningkat.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 salah karena rata-rata jumlah anggota per rumah tangga nasional sudah di bawah 3,5 orang.</p>
  <p>Pilihan 3 salah karena proporsi belum menikah pada usia 50 lebih tinggi pada laki-laki daripada perempuan.</p>
  <p>Pilihan 4 salah karena pada rumah tangga dengan orang usia 65 tahun ke atas, pasangan suami-istri adalah bentuk yang sangat banyak; single household bukan yang paling tinggi pada data yang dimaksud.</p>
  <p>Pilihan 5 salah karena perceraian pasangan yang sudah menikah lama cenderung meningkat, bukan menurun.</p>
  <p>Jadi, perubahan keluarga perlu dilihat dari jumlah anggota rumah tangga, penuaan, status menikah, dan bentuk keluarga inti.</p>
</section>`,

  '2021-006': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Kelompok pasien.</strong></p>
  <p>Self-help group adalah kelompok orang yang memiliki pengalaman, masalah, penyakit, atau situasi yang sama, lalu saling mendukung.</p>
  <p>Kelompok pasien cocok dengan pengertian ini karena anggotanya sama-sama mengalami penyakit atau masalah kesehatan tertentu dan berbagi pengalaman.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1町内会 adalah organisasi lingkungan.</p>
  <p>Pilihan 2 organisasi mahasiswa adalah organisasi sekolah atau kampus.</p>
  <p>Pilihan 4 organisasi profesi berisi tenaga profesional.</p>
  <p>Pilihan 5 organisasi relawan membantu orang lain, tetapi bukan selalu kelompok orang dengan masalah yang sama.</p>
  <p>Jadi, kata kunci self-help group adalah “sesama orang dengan pengalaman atau masalah yang sama saling membantu”.</p>
</section>`,

  '2021-007': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Undang-Undang Kesejahteraan Lansia.</strong></p>
  <p>福祉三法 awalnya mencakup旧生活保護法, 児童福祉法, dan身体障害者福祉法.</p>
  <p>Kemudian ditambahkan精神薄弱者福祉法, 老人福祉法, dan母子福祉法 sehingga menjadi福祉六法.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1社会福祉法 bukan salah satu tambahan dalam福祉六法 yang dimaksud.</p>
  <p>Pilihan 2地域保健法 adalah hukum kesehatan masyarakat, bukan福祉六法.</p>
  <p>Pilihan 3介護保険法 dibuat jauh kemudian dan bukan bagian dari福祉六法 klasik.</p>
  <p>Pilihan 5障害者基本法 juga bukan salah satu hukum yang ditambahkan menjadi福祉六法.</p>
  <p>Jadi, dari pilihan yang ada, hukum yang termasuk tambahan menuju福祉六法 adalah老人福祉法.</p>
</section>`,

  '2021-008': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Manfaat terkait pensiun melebihi 40% dari keseluruhan.</strong></p>
  <p>Dalam pengeluaran jaminan sosial Jepang tahun fiskal 2017, bagian terbesar adalah pensiun, lalu medis, kemudian kesejahteraan dan lainnya termasuk perawatan.</p>
  <p>Manfaat pensiun melebihi 40% dari total pengeluaran jaminan sosial.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 salah karena total pengeluaran jaminan sosial lebih besar daripada anggaran awal akun umum negara.</p>
  <p>Pilihan 2 salah karena manfaat perawatan tidak melebihi 30% dari total.</p>
  <p>Pilihan 4 salah karena manfaat medis tidak menurun dari tahun sebelumnya pada data tersebut.</p>
  <p>Pilihan 5 salah karena manfaat kesejahteraan dan lainnya juga tidak menurun pada data tersebut.</p>
  <p>Jadi, urutan besar yang perlu diingat adalah pensiun paling besar, lalu medis.</p>
</section>`,

  '2021-009': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Pemerintah kota/desa dan distrik khusus.</strong></p>
  <p>Dalam sistem asuransi perawatan Jepang, insurer atau保険者 adalah市町村 dan特別区.</p>
  <p>Karena介護保険 dekat dengan kehidupan warga, pemerintah daerah setempat memegang peran sebagai penyelenggara utama.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1社会保険診療報酬支払基金 berkaitan dengan pembayaran klaim medis dan sistem lain.</p>
  <p>Pilihan 3国民健康保険団体連合会 memeriksa klaim介護給付 dan menangani keluhan, tetapi bukan保険者.</p>
  <p>Pilihan 4厚生労働省 membuat kebijakan nasional, tetapi bukan insurer langsung.</p>
  <p>Pilihan 5日本年金機構 mengelola pensiun.</p>
  <p>Jadi, untuk介護保険, jawabannya selalu市町村 dan特別区.</p>
</section>`,

  '2021-010': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Pembuatan rencana layanan rumah pada prinsipnya dilakukan setelah認定要介護.</strong></p>
  <p>居宅サービス計画 atau care plan rumah dibuat berdasarkan tingkat要介護 dan kebutuhan pengguna layanan.</p>
  <p>Karena tingkat認定 menentukan jenis dan batas layanan, rencana biasanya dibuat setelah hasil要介護認定 keluar.</p>
  <p><strong>Mengapa pilihan lain kurang tepat?</strong></p>
  <p>Pilihan 1 salah karena要介護認定 dilakukan setelah seseorang menjadi peserta dan memiliki kartu asuransi perawatan.</p>
  <p>Pilihan 2 salah karena pendapat dokter utama diperlukan dalam proses認定.</p>
  <p>Pilihan 3 salah karena pemeriksaan dan penilaian dilakukan oleh介護認定審査会, bukan lembaga medis yang ditunjuk saja.</p>
  <p>Pilihan 5 salah karena rencana layanan fasilitas untuk要介護者 dibuat oleh care manager fasilitas, bukan地域包括支援センター.</p>
  <p>Jadi, urutannya adalah pengajuan,認定調査 dan pendapat dokter, penilaian, hasil認定, lalu care plan konkret.</p>
</section>`
};

let updated = 0;
for (const q of data) {
  if (Object.prototype.hasOwnProperty.call(explanations, q.id)) {
    q.explanationHtml = explanations[q.id];
    updated++;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Expected ${Object.keys(explanations).length} updates, got ${updated}`);
}

fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
console.log(`Updated ${updated} explanations for 2021 batch 001-010.`);
