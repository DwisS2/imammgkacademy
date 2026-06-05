import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2012-031', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 職員 yang demam tetap bekerja memakai masker.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong>. Dalam施設介護, pencegahan infeksi penting karena banyak pengguna lansia memiliki daya tahan tubuh rendah.</p>
  <p>Pilihan 4 tidak tepat karena職員 yang demam mungkin sedang mengalami infeksi. Walaupun memakai masker, ia tidak seharusnya tetap bekerja dan berisiko menularkan kepada pengguna.</p>
  <p>Pilihan 1 tepat karena手洗い perlu dilakukan setiap tindakan介護.</p>
  <p>Pilihan 2 tepat karena cuci tangan dasar dilakukan dengan sabun dan air mengalir.</p>
  <p>Pilihan 3 tepat karena pengamatan kesehatan harian pengguna membantu mendeteksi infeksi lebih awal.</p>
  <p>Pilihan 5 tepat karena gagang pintu toilet dan area sering disentuh perlu disinfeksi dengan kain yang diberi disinfektan.</p>
  <p>Intinya: kalau職員 demam, langkah pencegahan terbaik adalah tidak masuk kerja dan melapor sesuai aturan.</p>
</section>`],
  ['2012-032', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Jika pekerja terluka karena pekerjaan, pemberi kerja harus menanggung biaya療養 yang diperlukan.</strong></p>
  <p>Kesehatan pekerja介護 juga dilindungi oleh aturan tenaga kerja. Cedera kerja tidak boleh dibebankan begitu saja kepada pekerja.</p>
  <p>Pilihan 3 benar karena ketika労働者 mengalami cedera karena業務,使用者 memiliki kewajiban terkait biaya療養 sesuai sistem hukum.</p>
  <p>Pilihan 1 salah karena労働基準法 menetapkan standar minimum kondisi kerja, bukan hanya standar yang “diinginkan”.</p>
  <p>Pilihan 2 salah karena衛生委員会 wajib pada職場 dengan 50 orang atau lebih, bukan 20 orang atau lebih.</p>
  <p>Pilihan 4 salah karena jam kerja法定 1 hari diatur oleh労働基準法, bukan労働安全衛生法, dan bukan khusus介護従事者 saja.</p>
  <p>Pilihan 5 salah karenaメンタルヘルス bukan sekadar masalah pribadi. Tempat kerja perlu membangun sistem kesehatan mental.</p>
  <p>Jadi, keselamatan kerja mencakup cedera fisik dan juga perhatian pada kesehatan mental.</p>
</section>`],
  ['2012-033', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. パーソナル・スペース selalu sama tanpa melihat kedekatan hubungan.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong>. パーソナル・スペース adalah jarak pribadi yang jika dimasuki orang lain dapat membuat tidak nyaman.</p>
  <p>Pilihan 5 tidak tepat karena jarak nyaman berubah tergantung hubungan, budaya, suasana, dan kondisi orang. Jarak dengan orang dekat tentu berbeda dari orang yang baru dikenal.</p>
  <p>Pilihan 1 tepat karena pertanyaan “mengapa/kenapa” bisa terasa seperti interogasi.</p>
  <p>Pilihan 2 tepat karena hubungan dasar harus dibangun lebih dulu.</p>
  <p>Pilihan 3 tepat karena perilaku nonverbal介護職 juga membawa pesan.</p>
  <p>Pilihan 4 tepat karena merasa “sudah kenal” dapat membuat kita tidak melihat perasaan sebenarnya lawan bicara.</p>
  <p>Jadi, selalu perhatikan jarak, ekspresi, dan reaksi orang yang diajak bicara.</p>
</section>`],
  ['2012-034', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Saat kata-kata lawan bicara sulit keluar, terus berbicara bertubi-tubi.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong>. Dalam komunikasi介護, penting mengikuti tempo orang yang diajak bicara.</p>
  <p>Pilihan 3 tidak tepat karena saat kata-kata sulit keluar,介護職 harus menunggu, memberi waktu, dan membantu dengan pertanyaan yang mudah, bukan terus menyerbu dengan ucapan.</p>
  <p>Pilihan 1 tepat karena menyadari emosi diri sendiri membantu komunikasi tetap tenang.</p>
  <p>Pilihan 2 tepat karena pesan perlu disampaikan jelas.</p>
  <p>Pilihan 4 tepat karena teknik komunikasi dipilih sesuai situasi.</p>
  <p>Pilihan 5 tepat karena menerima lawan bicara apa adanya adalah dasar対人援助.</p>
  <p>Prinsipnya: jangan terburu-buru. Tunggu tempo pengguna, terutama jika ada麻痺,認知症, atau kesulitan bicara.</p>
</section>`],
  ['2012-035', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 筆談.</strong></p>
  <p>中途失聴者 adalah orang yang kehilangan pendengaran setelah sebelumnya bisa mendengar. Jika terjadi pada usia lanjut, metode yang paling mudah digunakan segera adalah tulisan.</p>
  <p>Pilihan 2 benar karena筆談 tidak membutuhkan pembelajaran sistem baru yang berat dan bisa langsung dipakai.</p>
  <p>Pilihan 1 salah karena俗話 berarti obrolan/cerita biasa, bukan metode komunikasi untuk失聴.</p>
  <p>Pilihan 3点字 digunakan untuk gangguan penglihatan, bukan pendengaran.</p>
  <p>Pilihan 4手話 dan pilihan 5指文字 bisa berguna, tetapi perlu belajar dari awal. Untuk lansia yang baru失聴, ini bisa menjadi beban.</p>
  <p>Jadi, untuk高齢の中途失聴者, mulai dari cara yang familiar: tulisan, gerak bibir, ekspresi, dan lingkungan tenang.</p>
</section>`],
  ['2012-036', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Untuk運動性失語, ajukan pertanyaan yang bisa dijawab “ya” atau “tidak”.</strong></p>
  <p>失語症 dibagi kasar menjadi感覚性失語 dan運動性失語. 感覚性失語 sulit memahami kata. 運動性失語 memahami kata, tetapi sulit mengucapkan.</p>
  <p>Pilihan 5 benar karena orang dengan運動性失語 lebih mudah menjawab pertanyaan sederhana seperti「はい」「いいえ」.</p>
  <p>Pilihan 1 sampai 3 salah karena pada感覚性失語, masalah utamanya adalah pemahaman bahasa.五十音表,絵カード, atau手話 tidak otomatis menyelesaikan kesulitan memahami kata.</p>
  <p>Pilihan 4 salah karena運動性失語 bukan gangguan pendengaran. Berbicara keras tidak membantu.</p>
  <p>Tips: 運動性失語 = mengerti tapi sulit bicara. Maka buat jawaban mudah, beri waktu, jangan memaksa.</p>
</section>`],
  ['2012-037', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Catatan介護 dibuat pada hari pelaksanaan介護.</strong></p>
  <p>介護記録 harus dibuat segera dan akurat. Menunda terlalu lama membuat detail mudah lupa dan menurunkan kualitas informasi.</p>
  <p>Pilihan 1 benar karena catatan sebaiknya dibuat pada hari tindakan dilakukan.</p>
  <p>Pilihan 2 salah karena koreksi catatan tidak memakai correction fluid. Gunakan garis dua, cap/keterangan koreksi, lalu tulis yang benar sesuai aturan.</p>
  <p>Pilihan 3 salah karena email berisiko bocor dan bukan otomatis aman untuk informasi pengguna.</p>
  <p>Pilihan 4 salah karena dokumen tidak boleh dibiarkan terbuka di meja. Simpan di tempat terkunci saat tidak digunakan.</p>
  <p>Pilihan 5 salah karena membawa catatan ke rumah berisiko dilihat keluarga atau hilang.</p>
  <p>Jadi, catatan harus cepat, benar, dapat ditelusuri, dan dijaga kerahasiaannya.</p>
</section>`],
  ['2012-038', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. “Hari ini pukul 6 pagi muntah sedikit cairan lambung.”</strong></p>
  <p>申し送り harus menyampaikan fakta penting secara singkat, objektif, dan jelas. Waktu, jumlah, dan kondisi perlu disebutkan sebisa mungkin.</p>
  <p>Pilihan 1 benar karena berisi fakta: kapan, apa yang terjadi, dan sifat muntah.</p>
  <p>Pilihan 2 salah karena kebutuhan obat lambung adalah keputusan medis, bukan penilaian介護職 dalam申し送り.</p>
  <p>Pilihan 3 salah karena perasaan “kasihan”介護職 tidak perlu masuk laporan kondisi.</p>
  <p>Pilihan 4 kurang tepat karena “sedikit” saja terlalu minim informasi.</p>
  <p>Pilihan 5 salah karena menyimpulkan “tidak masalah” karena排泄 baik adalah penilaian pribadi dan bisa mengabaikan risiko.</p>
  <p>Jadi, laporkan fakta. Penilaian medis diserahkan kepada看護師 atau医師.</p>
</section>`],
  ['2012-039', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mendengarkan perlahan sambil mengangguk pada ucapan Hさん.</strong></p>
  <p>Ini kunjungan pertama. Hさん baru kehilangan suami, mengalami脳梗塞, dan memiliki構音障害 ringan. Yang paling penting adalah membangun rasa aman dan hubungan percaya.</p>
  <p>Pilihan 4 benar karena sikap mendengar perlahan dengan anggukan menunjukkan penerimaan dan membuat Hさん lebih mudah bicara.</p>
  <p>Pilihan 1 salah karena介護職 membicarakan riwayat hidup sendiri bukan prioritas pada kunjungan awal.</p>
  <p>Pilihan 2 salah karena menanyakan kematian suami secara detail pada awal hubungan bisa terlalu berat.</p>
  <p>Pilihan 3 salah karena pura-pura mengerti dapat merusak kepercayaan. Jika tidak paham,確認 dengan sopan.</p>
  <p>Pilihan 5 salah karena memaksakan pertanyaan yang sudah disiapkan membuat percakapan berpusat pada介護職, bukan Hさん.</p>
  <p>Jadi, pada初回訪問, mulai dari傾聴 dan rasa aman.</p>
</section>`],
  ['2012-040', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Walaupun ada perbedaan pendapat antar peserta, tetap berdiskusi dan mencari titik kesepakatan.</strong></p>
  <p>カンファレンス dilakukan agar berbagai profesi melihat masalah dari sudut yang berbeda dan mencari dukungan terbaik untuk pengguna.</p>
  <p>Pilihan 4 benar karena kerja tim membutuhkan diskusi terbuka dan pencarian合意点.</p>
  <p>Pilihan 1 salah karena介護福祉士 tidak harus menyesuaikan semua ucapan dengan施設長. Ia harus menyampaikan observasi介護.</p>
  <p>Pilihan 2 salah karena pendapat minoritas juga bisa penting.</p>
  <p>Pilihan 3 salah karena hal yang tidak jelas sebaiknya ditanyakan dalam会議 agar semua punya pemahaman sama.</p>
  <p>Pilihan 5 salah karena meskipun低栄養 berkaitan dengan医療,介護福祉士 tetap punya informasi kehidupan harian seperti makan, posisi, suasana, dan bantuan.</p>
  <p>Jadi, konferensi bukan mengikuti jabatan tertinggi, tetapi menggabungkan専門性 semua pihak.</p>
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
console.log(`Updated ${updated} explanations for 2012 batch 031-040.`);
