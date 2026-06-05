import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2017-021', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Rehabilitation memiliki makna pemulihan kehormatan.</strong></p>
  <p>Rehabilitation bukan hanya latihan agar bisa kembali bergerak. Maknanya lebih luas, yaitu mengembalikan seseorang ke keadaan yang sesuai atau keadaan yang seharusnya, termasuk pemulihan martabat dan kehormatan.</p>
  <p><strong>Pilihan 1 salah:</strong> Rehabilitasi tidak harus menunggu disabilitas menjadi tetap. Dalam medis modern, rehabilitasi justru diberikan intensif sejak awal.</p>
  <p><strong>Pilihan 2 salah:</strong> Jika perlu, alat bantu福祉用具 digunakan. Tujuannya bukan mandiri tanpa alat apa pun.</p>
  <p><strong>Pilihan 4 salah:</strong> Recreation dan rehabilitation bukan konsep yang berlawanan. Aktivitas rekreasi juga bisa memiliki efek rehabilitasi.</p>
  <p><strong>Pilihan 5 salah:</strong> Rehabilitasi tidak terbatas pada layanan fasilitas. Bisa diberikan melalui day service, home visit, outpatient, dan bentuk lain.</p>
  <p><strong>Intinya:</strong> Rehabilitation adalah pemulihan fungsi, peran, martabat, dan kehidupan orang secara menyeluruh.</p>
</section>`],
  ['2017-022', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Menganjurkan olahraga untuk mencegah deep vein thrombosis atau economy class syndrome.</strong></p>
  <p>Jika seseorang lama tidak bergerak atau terus dalam posisi yang sama, aliran darah memburuk dan risiko thrombosis vena dalam meningkat. Di pengungsian, gerakan ringan penting untuk mencegah hal ini.</p>
  <p><strong>Pilihan 1 salah:</strong> Terlalu banyak berbaring dapat menyebabkan廃用症候群 atau disuse syndrome.</p>
  <p><strong>Pilihan 2 salah:</strong> Di pengungsian tetap perlu care sesuai individu, bukan hanya mengutamakan "keseluruhan" sampai kebutuhan pribadi diabaikan.</p>
  <p><strong>Pilihan 3 salah:</strong> Jika masih bisa berjalan dengan tongkat, sebaiknya tetap berjalan sesuai kemampuan. Bantuan berlebihan bisa menurunkan fungsi tubuh.</p>
  <p><strong>Pilihan 4 salah:</strong> Membatasi cairan berbahaya karena dapat menyebabkan dehidrasi.</p>
  <p><strong>Intinya:</strong> Di pengungsian, lansia perlu cukup cairan, tetap bergerak, dan dicegah dari komplikasi karena imobilitas.</p>
</section>`],
  ['2017-023', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mempertimbangkan agar keluarga dan teman dapat berkunjung dan menginap dengan mudah.</strong></p>
  <p>Dalam standar operasional unit型地域密着型介護老人福祉施設, fasilitas harus memperhatikan agar keluarga dan teman sebisa mungkin mudah datang berkunjung atau menginap.</p>
  <p><strong>Pilihan 2 salah:</strong> Pada siang hari diperlukan penempatan 1 staf介護常勤 untuk tiap 1 unit, bukan tiap 2 unit.</p>
  <p><strong>Pilihan 3 salah:</strong> Waktu makan tidak dipaksa selesai dalam waktu yang ditentukan fasilitas. Kehidupan pengguna harus dihargai.</p>
  <p><strong>Pilihan 4 salah:</strong> Dalam keadaan seperti bencana, jumlah pengguna dapat melebihi kapasitas dalam batas yang dibenarkan.</p>
  <p><strong>Pilihan 5 salah:</strong> Fasilitas tidak harus membuat semua kehidupan selesai di dalam fasilitas dengan banyak hiburan. Hubungan dengan luar tetap penting.</p>
  <p><strong>Intinya:</strong> Unit care harus mendekati kehidupan biasa, termasuk hubungan dengan keluarga dan teman.</p>
</section>`],
  ['2017-024', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Pada prinsipnya pengguna adalah penduduk市町村 tempat事業所 berada.</strong></p>
  <p>指定認知症対応型通所介護 adalah layanan地域密着型. Karena itu, pada prinsipnya pengguna adalah warga市町村 tempat事業所 berada.</p>
  <p><strong>Pilihan 1 salah:</strong> Tidak terbatas hanya usia 65 tahun ke atas. Yang penting adalah orang dengan認知症 dan memenuhi ketentuan介護認定 yang relevan.</p>
  <p><strong>Pilihan 2 salah:</strong> Pengantaran dan penjemputan biasanya dilakukan oleh staf layanan, bukan prinsipnya keluarga.</p>
  <p><strong>Pilihan 3 salah:</strong> Rencana認知症対応型通所介護 dibuat oleh penanggung jawab事業所, bukan psikiater.</p>
  <p><strong>Pilihan 5 salah:</strong> Batas waktu layanan bukan 8 jam, tetapi dapat sampai 9 jam sesuai kategori.</p>
  <p><strong>Intinya:</strong> Layanan地域密着型 berprinsip untuk warga daerah tempat layanan itu berada.</p>
</section>`],
  ['2017-025', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mengelilingi empat sisi tempat tidur dengan pagar agar pengguna tidak bisa turun sendiri termasuk tindakan yang dilarang.</strong></p>
  <p>Dalam panduan身体拘束ゼロ, contoh身体拘束 adalah mengelilingi tempat tidur dengan pagar agar seseorang tidak dapat turun sendiri. Ini membatasi kebebasan gerak pengguna.</p>
  <p><strong>Pilihan 2 salah:</strong> Syarat身体拘束 darurat adalah切迫性, 非代替性, dan一時性. Bukan永続性.</p>
  <p><strong>Pilihan 3 salah:</strong> Dalam keadaan darurat yang benar-benar tidak dapat dihindari dan prosedurnya sangat hati-hati, persetujuan本人 tidak selalu menjadi syarat mutlak saat itu.</p>
  <p><strong>Pilihan 4 salah:</strong> Walaupun sudah ada penjelasan sebelumnya, saat身体拘束 benar-benar dilakukan tetap perlu penjelasan individual.</p>
  <p><strong>Pilihan 5 salah:</strong> Jika身体拘束 terpaksa dilakukan, ada kewajiban mencatat, tetapi tidak wajib setiap kali melapor kepada保険者.</p>
  <p><strong>Intinya:</strong> 身体拘束 hanya boleh dalam kondisi sangat terbatas, sementara, tercatat, dan dengan prosedur hati-hati.</p>
</section>`],
  ['2017-026', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Static stretching efektif.</strong></p>
  <p>Static stretching relatif aman, membantu melemaskan otot yang kaku, memperbaiki aliran darah, dan membantu pemulihan kelelahan. Ini berguna untuk pencegahan nyeri pinggang pada介護福祉職.</p>
  <p><strong>Pilihan 1 salah:</strong> Postur setengah membungkuk harus dihindari karena membebani pinggang.</p>
  <p><strong>Pilihan 2 salah:</strong> Pemeriksaan berkala khusus nyeri pinggang tidak cukup hanya setahun sekali sebagai prinsip pencegahan utama.</p>
  <p><strong>Pilihan 3 salah:</strong> Korset tidak perlu dipakai semua orang secara seragam. Jika tidak ada nyeri, penggunaan berlebihan dapat menurunkan kekuatan otot batang tubuh.</p>
  <p><strong>Pilihan 5 salah:</strong> Transfer dan mobilisasi tidak dilakukan dengan mengangkat pengguna. Gunakan kemampuan sisa pengguna dan alat bantu bila perlu.</p>
  <p><strong>Intinya:</strong> Pencegahan nyeri pinggang dilakukan dengan postur benar, stretching, alat bantu, dan tidak mengangkat berlebihan.</p>
</section>`],
  ['2017-027', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Mendengarkan sambil memperhatikan bukan hanya kata-kata, tetapi juga ekspresi dan gerak tubuh.</strong></p>
  <p>Dasar komunikasi介護 adalah menerima pengguna dan mendengarkan secara utuh. Informasi penting sering muncul dari ekspresi wajah, nada, posisi tubuh, dan gerakan, bukan hanya kata-kata.</p>
  <p><strong>Pilihan 2 salah:</strong> Jika tidak memahami cerita, perlu bertanya atau mengonfirmasi, bukan diam tanpa respons.</p>
  <p><strong>Pilihan 3 salah:</strong> Jangan mendengarkan sambil menilai benar atau salah terlebih dahulu. Dengarkan keluhan dan perasaan pengguna.</p>
  <p><strong>Pilihan 4 salah:</strong> Hubungan baik tidak dibangun dengan介護福祉職 banyak bicara. Pengguna perlu merasa mudah berbicara.</p>
  <p><strong>Pilihan 5 salah:</strong> Jika pendapat pengguna dan keluarga berbeda, pendapat本人 tetap menjadi prioritas utama.</p>
  <p><strong>Intinya:</strong> Komunikasi yang baik dimulai dari mendengarkan aktif dan menerima pengguna sebagai pusat dukungan.</p>
</section>`],
  ['2017-028', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Merespons cerita Gさん sambil memastikan perasaannya.</strong></p>
  <p>Untuk menunjukkan empati, langkah pertama adalah mendengarkan dengan baik dan mengonfirmasi perasaan Gさん. Setelah situasi dan perasaannya dipahami, barulah dapat dibahas pilihan hidup atau informasi layanan.</p>
  <p><strong>Pilihan 1 salah:</strong> Langsung menyuruh membayangkan perasaan ayah dapat membuat perasaan Gさん sendiri tidak diterima.</p>
  <p><strong>Pilihan 3 salah:</strong> Informasi tentang hidup sendiri mungkin berguna nanti, tetapi belum menunjukkan empati pada saat ia sedang mencurahkan perasaan.</p>
  <p><strong>Pilihan 4 salah:</strong> Mendorong self-determination penting, tetapi sebelum itu perlu mendengarkan perasaan dan kekhawatirannya.</p>
  <p><strong>Pilihan 5 salah:</strong> Mengalihkan ke topik positif dapat membuat masalah dan perasaan Gさん terabaikan.</p>
  <p><strong>Intinya:</strong> Empati berarti hadir, mendengarkan, merespons, dan memastikan perasaan sebelum memberi solusi.</p>
</section>`],
  ['2017-029', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Meminta orang memilih dari beberapa gambar dengan menunjuk.</strong></p>
  <p>Pada aphasia berat, penggunaan informasi visual seperti gambar lebih mudah daripada huruf atau tulisan. Memilih gambar dengan menunjuk dapat membantu menyampaikan maksud.</p>
  <p><strong>Pilihan 1 salah:</strong> Orang dengan aphasia berat sering sulit memahami tabel五十音.</p>
  <p><strong>Pilihan 2 salah:</strong> Aphasia bukan berarti suara tidak keluar. Masalahnya adalah bahasa, bukan sekadar membuka mulut dan bersuara.</p>
  <p><strong>Pilihan 3 salah:</strong> Alat komunikasi untuk disabilitas berat lebih cocok untuk orang yang tidak bisa menggerakkan tubuh dan tidak bisa bicara, bukan untuk semua kasus aphasia.</p>
  <p><strong>Pilihan 4 salah:</strong> Menulis kata dalam hiragana sulit bagi orang dengan aphasia berat.</p>
  <p><strong>Intinya:</strong> Pada aphasia berat, gunakan gambar, pilihan konkret, ekspresi, dan cara komunikasi nonverbal yang mudah dipahami.</p>
</section>`],
  ['2017-030', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menganjurkan agar memperhatikan mulut pembicara.</strong></p>
  <p>Pada presbycusis sedang, orang dapat terbantu dengan melihat gerakan bibir dan ekspresi wajah pembicara. Informasi visual ini membantu menebak isi percakapan.</p>
  <p><strong>Pilihan 1 salah:</strong> Membiasakan diri dengan alat bantu dengar bisa membutuhkan waktu, tidak selalu singkat.</p>
  <p><strong>Pilihan 2 salah:</strong> Walaupun ada demensia, alat bantu dengar bisa membantu komunikasi. Tidak otomatis harus dihindari.</p>
  <p><strong>Pilihan 4 salah:</strong> Berbicara sangat keras di dekat telinga tidak tepat. Bicaralah perlahan dengan suara yang jelas dan mudah didengar.</p>
  <p><strong>Pilihan 5 salah:</strong> Mendekat dari belakang dapat mengejutkan. Datang dari arah yang terlihat dan mulai berbicara setelah mendapat perhatian.</p>
  <p><strong>Intinya:</strong> Untuk lansia dengan gangguan dengar, bicara jelas, perlahan, terlihat wajahnya, dan jangan mengejutkan.</p>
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
console.log(`Updated ${updated} explanations for 2017 batch 021-030.`);
