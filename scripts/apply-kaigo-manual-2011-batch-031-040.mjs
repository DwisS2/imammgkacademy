import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2011-031', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. スーパービジョン memiliki fungsi教育的,管理的, dan支持的.</strong></p>
  <p>スーパービジョン adalah proses membimbing援助者 agar praktiknya lebih baik, bertanggung jawab, dan tetap sehat secara emosional.</p>
  <p>Pilihan 4 benar karena fungsi utamaスーパービジョン adalah教育的機能,管理的機能, dan援助的・支持的機能.</p>
  <p>Pilihan 1 salah karena itu lebih mirip saling melatih antarスーパーバイザー, bukan pengertianスーパービジョン.</p>
  <p>Pilihan 2 salah karenaスーパービジョン tidak dikembangkan hanya untuk事例研究.</p>
  <p>Pilihan 3 salah karena bukan sekadar menyampaikan pengalamanスーパーバイザー. Perlu proses refleksi, evaluasi, dan dukungan.</p>
  <p>Pilihan 5 salah karena個人スーパービジョン bukanカウンセリング. Fokusnya tetap pada praktik profesional援助者.</p>
  <p>Intinya:スーパービジョン membantu pekerja belajar, bekerja sesuai aturan, dan mendapat dukungan.</p>
</section>`],
  ['2011-032', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Datang bersama相談支援専門員 yang mengenal Eさん.</strong></p>
  <p>Pada初回訪問, tujuan utama adalah membangun安心感 dan信頼関係. Eさん memiliki知的障害 ringan dan situasi keluarganya sedang berubah karena ibunya masuk rumah sakit.</p>
  <p>Pilihan 2 benar karena同行 dengan相談支援専門員 yang sudah mengenal Eさん dapat membuat Eさん lebih tenang dan informasi支援 lebih tepat.</p>
  <p>Pilihan 1 salah karena memanggil dengan “ちゃん” kepada orang dewasa 50 tahun tidak menghormati martabatnya.</p>
  <p>Pilihan 3 salah karena支援 harus mendengar本人 Eさん, bukan hanya mengikuti kehendak ibu yang sedang dirawat.</p>
  <p>Pilihan 4 salah karena照会 informasi ke福祉事務所 harus melalui prosedur dan kebutuhan yang tepat, bukan langsung olehM従業者 sesuka hati.</p>
  <p>Pilihan 5 salah karena justru perlu mendengar informasi dari Eさん dengan cara yang mudah dipahami dan tidak memaksa.</p>
  <p>Intinya: kunjungan pertama harus aman, hormat, dan didampingi pihak yang sudah dipercaya bila perlu.</p>
</section>`],
  ['2011-033', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Meng確認 kondisi心身 dan生活 Eさん dari本人 dan bibi.</strong></p>
  <p>Ibu Eさん meninggal, lalu Eさん menjadi murung, ritme hidup kacau, nafsu makan turun, dan sering mengurung diri. Ini perubahan besar yang perluアセスメント.</p>
  <p>Pilihan 5 benar karenaM従業者 perlu確認 kondisi tubuh, mental, dan生活 dari Eさん sendiri serta叔母 yang mendukung kehidupannya.</p>
  <p>Pilihan 1 salah karena sekadar mengatakan “tidak apa-apa” mengabaikan kesedihan dan masalah nyata.</p>
  <p>Pilihan 2 makan memang penting, tetapi langsung menyuruh makan tanpa memahami kondisi bukan langkah terbaik.</p>
  <p>Pilihan 3 terlalu cepat meminta施設利用. Harus menilai kebutuhan dan mendengar本人 dulu.</p>
  <p>Pilihan 4 salah karena ekspresi dan ucapan Eさん justru informasi penting. Tidak boleh hanya fokus pekerjaan rumah.</p>
  <p>Intinya: saat ada kehilangan besar, pertama pahami kondisi dan kebutuhan, baru rencanakan支援.</p>
</section>`],
  ['2011-034', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Memberi tahu Eさん bahwa M従業者 juga ikut, lalu mengajak Eさん hadir.</strong></p>
  <p>ケアカンファレンス membahas masa depan Eさん. Karena menyangkut hidup Eさん sendiri, partisipasi本人 sangat penting.</p>
  <p>Pilihan 4 benar karena kehadiranM従業者 yang sudah dikenal dapat memberi安心感 dan mendorong Eさん ikut menyampaikan keinginan.</p>
  <p>Pilihan 1 salah karena M従業者 tetap diminta hadir sebagai pihak yang mengenal kehidupan harian Eさん.</p>
  <p>Pilihan 2 salah karena M従業者 juga perlu menyampaikan informasi yang relevan, bukan menyerahkan semua keサービス提供責任者.</p>
  <p>Pilihan 3 salah karena semua記録 tidak perlu diserahkan. Informasi pribadi harus dibagikan seperlunya.</p>
  <p>Pilihan 5 salah karena叔母 adalah dukungan penting dalam kehidupan Eさん. Dengan persetujuan dan aturan privasi, perlu dilibatkan sesuai kebutuhan.</p>
  <p>Intinya: konferensi harus berpusat pada本人 dan menggunakan dukungan orang yang dipercaya.</p>
</section>`],
  ['2011-035', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. レクリエーション adalah pemulihan dan penciptaan kembali kemanusiaan berdasarkan kesenangan.</strong></p>
  <p>レクリエーション bukan hanya permainan. Dalam介護, ini adalah kegiatan bermakna yang memberi楽しみ, hubungan, ekspresi diri, dan rasa hidup.</p>
  <p>Pilihan 5 benar karena konsepレクリエーション berakar pada楽しみ dan再創造 manusia.</p>
  <p>Pilihan 1 kurang tepat karena「生活のレクリエーション化」bukan hanya praktik余暇活動 secara mandiri.</p>
  <p>Pilihan 2 salah karenaレクリエーション tidak terbatas padaゲーム,ソング,ダンス dalam grup.</p>
  <p>Pilihan 3 salah karenaリハビリテーション danレクリエーション bukan sama-sama berarti fungsi pemulihan secara sempit.</p>
  <p>Pilihan 4 salah karena「レクリエーションの生活化」bukan sekadar membuat lingkungan衣食住 nyaman.</p>
  <p>Intinya:レクリエーション adalah kegiatan yang membuat hidup terasa bermakna dan menyenangkan bagi orangnya.</p>
</section>`],
  ['2011-036', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Membuat semua anggota ikut sampai akhir.</strong></p>
  <p>Soal ini meminta pilihan yang <strong>tidak tepat</strong>. Dalamレクリエーション kelompok, partisipasi perlu menyenangkan dan sukarela, bukan dipaksa.</p>
  <p>Pilihan 4 tidak tepat karena kondisi, kelelahan, minat, dan suasana hati anggota berbeda. Tidak boleh memaksa semua orang ikut sampai akhir.</p>
  <p>Pilihan 1 tepat karena suasana menyenangkan dan rileks membantu anggota mau ikut.</p>
  <p>Pilihan 2 tepat karena interaksi antar anggota adalah nilai penting活動 kelompok.</p>
  <p>Pilihan 3 tepat karena仲間意識 membantu rasa memiliki dan kontinuitas kelompok.</p>
  <p>Pilihan 5 tepat karena bentukオープングループ atauクローズドグループ dipilih sesuai tujuan dan kondisi anggota.</p>
  <p>Intinya: ajak dan dukung, tetapi jangan memaksa. レクリエーション harus tetap berdasarkan楽しみ.</p>
</section>`],
  ['2011-037', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mengatur難易度 sesuai kemampuan aktivitas pengguna.</strong></p>
  <p>難易度 yang tepat membuat pengguna merasa “bisa”, menikmati kegiatan, dan tetap tertantang secara aman.</p>
  <p>Pilihan 2 benar karena難易度 harus disesuaikan dengan活動能力 masing-masing利用者.</p>
  <p>Pilihan 1 salah karena terlalu sulit bisa membuat frustrasi atau gagal.</p>
  <p>Pilihan 3 kurang tepat karena dalam kelompok, bukan berarti semua kegiatan harus selalu mengikuti orang dengan kemampuan paling rendah. Bisa dibuat variasi peran dan tingkat kesulitan.</p>
  <p>Pilihan 4 salah karena認知症高齢者 juga個人差 besar. Tidak boleh otomatis dibuat serendah mungkin untuk semua.</p>
  <p>Pilihan 5 salah karena orang dengan kemampuan rendah tidak diberi難易度 tinggi yang membebani.</p>
  <p>Intinya: kesulitan kegiatan harus pas, bukan terlalu mudah dan bukan terlalu sulit.</p>
</section>`],
  ['2011-038', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Mendengarkan perasaan Fさん terhadap書道.</strong></p>
  <p>Fさん punya生活歴 kuat dengan書道: pernah menjadi guru, pernah pameran, dan punya cara sendiri. Sekarang muncul認知症 dan ia mulai kesulitan.</p>
  <p>Pilihan 5 benar karena sebelum mengganti atau memaksa kegiatan,介護職 perlu memahami思い Fさん terhadap書道. Ini menghormati identitas dan pengalaman hidupnya.</p>
  <p>Pilihan 1 salah karena langsung menyarankan kegiatan selain書道 mengabaikan minat dan sejarah Fさん.</p>
  <p>Pilihan 2 salah karenaレクリエーション bukan hanyaリハビリ tangan kanan. Fokusnya楽しみ dan makna.</p>
  <p>Pilihan 3 salah karena Gさん tidak berminat. Tidak boleh memaksa Gさん agar Fさん ikut.</p>
  <p>Pilihan 4 salah karenaボランティア membantu活動, bukan diminta membantu生活全般 Fさん.</p>
  <p>Intinya: aktivitas bermakna harus dimulai dari cerita, kebanggaan, dan keinginan pengguna.</p>
</section>`],
  ['2011-039', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Membantu書道 sambil berbicara tentang kenangan書道.</strong></p>
  <p>Fさん mengalami gejala認知症 dan kadang berhenti di depan半紙 lalu kesal. Dukungan yang baik adalah memakai kenangan dan minat yang sudah akrab.</p>
  <p>Pilihan 1 benar karena思い出話 tentang書道 dapat membantu Fさん merasa aman, mengingat peran lamanya, dan kembali masuk ke aktivitas secara alami.</p>
  <p>Pilihan 2 salah karena menyuruh cepat menulis sebelum tinta kering bisa menekan dan membuatnya makin kesal.</p>
  <p>Pilihan 3 salah karena kalau ia meninggalkan aktivitas, perlu lihat alasan dan kondisinya, bukan langsung menyuruh kembali.</p>
  <p>Pilihan 4 kurang tepat karena Fさん punyaこだわり dan pengalaman書道. Alat yang sesuai dirinya mungkin penting, bukan harus sama seperti orang lain.</p>
  <p>Pilihan 5 salah karena mengganti keゲーム hanya karena “stimulasi otak” mengabaikan makna書道 bagi Fさん.</p>
  <p>Intinya: pada認知症, gunakanなじみ dan生活歴 untuk mendukung aktivitas.</p>
</section>`],
  ['2011-040', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Dengan kerja samaボランティア, ikut pameran書道 di daerah.</strong></p>
  <p>書道サークル berjalan dengan bantuan地域ボランティア. Kegiatan terbaik adalah yang memperluas makna aktivitas dan menghubungkan pengguna dengan地域.</p>
  <p>Pilihan 3 benar karena出展 ke地域の書道展 membuat活動 lebih bermakna, memberi tujuan, dan memperkuat hubungan dengan masyarakat.</p>
  <p>Pilihan 1 salah karena運営 tidak seharusnya dipimpin penuh olehボランティア. Fasilitas dan職員 tetap bertanggung jawab.</p>
  <p>Pilihan 2 salah karena jikaボランティア tiba-tiba tidak hadir,活動 tidak harus langsung dihentikan. Perlu rencana cadangan.</p>
  <p>Pilihan 4 salah karena keputusan ikut地域の書道教室 harus mempertimbangkan pengguna dan tim, bukan ditentukanボランティア.</p>
  <p>Pilihan 5 salah karena berkurangnya jumlahボランティア tidak otomatis berarti kegiatan diganti. Cari cara menyesuaikan.</p>
  <p>Intinya:ボランティア adalah mitra, tetapi kegiatan tetap harus berpusat pada pengguna dan terhubung dengan地域.</p>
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
console.log(`Updated ${updated} explanations for 2011 batch 031-040.`);
