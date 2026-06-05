import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2016-031', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. Kerja sama pekerja terhadap langkah pencegahan kecelakaan kerja.</strong></p>
  <p>労働安全衛生法 bertujuan menjaga keselamatan dan kesehatan pekerja serta menciptakan lingkungan kerja yang nyaman.</p>
  <p>Dalam hukum ini, pekerja harus mematuhi hal-hal yang diperlukan untuk mencegah kecelakaan kerja.</p>
  <p>Pekerja juga harus berusaha bekerja sama dengan langkah pencegahan kecelakaan kerja yang dilakukan oleh perusahaan dan pihak terkait.</p>
  <p>Pilihan 2 salah karena cuti介護 diatur dalam育児介護休業法.</p>
  <p>Pilihan 3 salah karena larangan perlakuan merugikan terhadap pekerja perempuan karena menikah, hamil, atau melahirkan diatur dalam男女雇用機会均等法.</p>
  <p>Pilihan 4 salah karena衛生委員会 didirikan pada tempat kerja dengan 50 pekerja atau lebih, bukan 20 orang.</p>
  <p>Pilihan 5 salah karena jam kerja legal per hari diatur dalam労働基準法.</p>
</section>`],
  ['2016-032', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Memiliki cara menghadapi stres yang sesuai dengan diri sendiri.</strong></p>
  <p>Cara mengurangi stres berbeda untuk setiap orang.</p>
  <p>Karena itu, stress management yang baik adalah menemukan cara mengatasi stres yang cocok untuk diri sendiri.</p>
  <p>Pilihan 1 kurang tepat karena tenggelam dalam pekerjaan justru bisa memperbesar stres.</p>
  <p>Pilihan 2 salah karena menganggap diri tidak pernah stres membuat seseorang tidak menyadari tanda bahaya.</p>
  <p>Pilihan 3 salah karena berkonsultasi dengan orang lain penting. Dalam kondisi tertentu, perlu juga berkonsultasi dengan dokter atau profesional.</p>
  <p>Pilihan 4 salah karena menghindari kenyataan sulit dan membenarkan diri sendiri bukan cara sehat menghadapi stres.</p>
</section>`],
  ['2016-033', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. Mendengarkan dengan tenang tanpa mengganggu kata-kata lawan bicara.</strong></p>
  <p>傾聴 berarti mendengarkan dengan sungguh-sungguh agar lawan bicara merasa aman untuk berbicara.</p>
  <p>Dalam傾聴, petugas fokus mendengarkan, tidak buru-buru memotong, menghakimi, atau memberi solusi.</p>
  <p>Pilihan 1 salah karena tidak harus selalu memulai dengan memeriksa fakta objektif.</p>
  <p>Pilihan 3 salah karena menatap mata terus-menerus dapat membuat lawan bicara merasa tertekan. Kontak mata harus natural.</p>
  <p>Pilihan 4 salah karena anggukan yang terlalu cepat membuat suasana tidak tenang.</p>
  <p>Pilihan 5 salah karena menawarkan solusi sambil mendengar dapat mengganggu proses mendengarkan dan membuat pembicara merasa tidak didengar penuh.</p>
</section>`],
  ['2016-034', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. “Hari ini perasaan Anda lebih meningkat dari biasanya.”</strong></p>
  <p>Gさん sedang dalam episode mania, sehingga banyak ide muncul tanpa hubungan jelas dan ia menjadi banyak bicara.</p>
  <p>Pada kondisi seperti ini, petugas perlu membantu pengguna menyadari bahwa suasana hatinya sedang meningkat tanpa menyalahkan atau memanas-manasi.</p>
  <p>Pilihan 3 menyampaikan kondisi secara tenang dan objektif.</p>
  <p>Pilihan 1 dapat terasa menyalahkan dan memicu reaksi defensif.</p>
  <p>Pilihan 2 menakut-nakuti dengan rawat inap dan tidak membantu menenangkan.</p>
  <p>Pilihan 4 membuat pengguna merasa tidak dipahami.</p>
  <p>Pilihan 5 dapat membuat pembicaraan makin meningkat dan memperkuat kondisi mania.</p>
</section>`],
  ['2016-035', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. “Apakah Anda lapar?”</strong></p>
  <p>Jさん sudah sarapan, tetapi karena demensia ia lupa dan mulai menyiapkan sarapan lagi.</p>
  <p>Jika petugas menyangkal langsung seperti “tadi sudah makan”, Jさん bisa merasa dibantah dan menjadi gelisah.</p>
  <p>Respons pertama yang tepat adalah memastikan kebutuhan atau perasaannya, misalnya apakah ia lapar.</p>
  <p>Jika ia memang ingin makan, petugas dapat mempertimbangkan makanan ringan seperti buah, sambil membantu ia kembali tenang.</p>
  <p>Pilihan 2, 3, dan 4 cenderung mengoreksi atau menyudutkan.</p>
  <p>Pilihan 5 hanya mengalihkan aktivitas tanpa memahami kebutuhan Jさん.</p>
</section>`],
  ['2016-036', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. “Itu suami Anda. Senang ya beliau datang.”</strong></p>
  <p>Kさん tampak cemas karena tidak mengenali suaminya yang datang menjenguk.</p>
  <p>Dalam situasi ini, petugas perlu memberi informasi yang membuat Kさん aman dan tenang.</p>
  <p>Mengatakan bahwa orang itu adalah suaminya dan menyampaikan kedatangannya sebagai hal positif membantu mengurangi kecemasan.</p>
  <p>Petugas juga sebaiknya mendekat, menyamakan tinggi pandangan, dan berbicara dengan nada lembut.</p>
  <p>Pilihan 1 dan 3 menekan Kさん untuk mengingat, sehingga dapat menambah kecemasan.</p>
  <p>Pilihan 2 menebak isi pikirannya dan tidak langsung memberi rasa aman.</p>
  <p>Pilihan 5 dapat memperkuat rasa bersalah Kさん, padahal ia sudah sering merasa menyusahkan suaminya.</p>
</section>`],
  ['2016-037', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menyampaikan dengan kata pendek: “besok, jalan-jalan”.</strong></p>
  <p>Lさん mengalami gangguan pemahaman auditori dan visual akibat stroke.</p>
  <p>Ia masih memahami kata-kata yang biasa digunakan dalam percakapan sehari-hari, tetapi kalimat panjang membuatnya sulit memahami isi.</p>
  <p>Karena itu, cara paling tepat adalah menyampaikan dengan kata-kata pendek dan sederhana.</p>
  <p>Pilihan 1 dan 2 salah karena masalahnya bukan gangguan pendengaran, sehingga mengulang dengan suara rendah atau keras tidak menyelesaikan masalah.</p>
  <p>Pilihan 4 salah karena ia juga memiliki gangguan pemahaman visual, sehingga tulisan hiragana belum tentu membantu.</p>
  <p>Pilihan 5 salah karena memisahkan setiap bunyi satu per satu justru membuat kata lebih sulit dikenali. Lebih baik memisahkan dalam kata atau frasa pendek.</p>
</section>`],
  ['2016-038', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Informasi visual dirapikan dan disampaikan secara lisan.</strong></p>
  <p>Mさん buta pada mata kanan dan mata kiri hanya sedikit melihat, tetapi pendengaran, bahasa, dan kognisinya tidak bermasalah.</p>
  <p>Karena itu, informasi yang biasanya diterima lewat penglihatan perlu dijelaskan secara lisan dengan jelas dan konkret.</p>
  <p>Pilihan 1 salah karena jika didekati dari kanan, Mさん dapat terkejut karena mata kanan tidak melihat.</p>
  <p>Pilihan 2 salah karena menyentuh tubuh sebelum memberi salam dapat mengejutkan.</p>
  <p>Pilihan 3 salah karena terlalu diam dapat membuat pengguna dengan gangguan penglihatan menjadi lebih cemas.</p>
  <p>Pilihan 4 salah karena kata seperti “di sana” atau “ini” tidak jelas bagi orang dengan gangguan penglihatan. Penjelasan harus konkret.</p>
</section>`],
  ['2016-039', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Pengguna memasang earphone pada telinga yang relatif lebih dapat mendengar.</strong></p>
  <p>Pada box-type hearing aid, earphone dipasang pada telinga yang pendengarannya lebih baik agar suara lebih mudah diterima.</p>
  <p>Saat berkomunikasi dengan pengguna alat bantu dengar, pilih tempat yang terang dan tenang.</p>
  <p>Bicaralah dengan suara biasa, pelan, dan jelas. Jangan berteriak.</p>
  <p>Sebelum berbicara, pastikan pengguna siap mendengarkan, misalnya dengan mendekat dari depan atau memberi tanda ringan.</p>
  <p>Pilihan 1 kurang tepat karena tidak perlu berbicara langsung ke telinga dengan earphone; yang penting adalah posisi wajah terlihat dan suara jelas.</p>
  <p>Pilihan 2 salah karena suara terlalu keras dapat mengganggu.</p>
  <p>Pilihan 4 salah karena alat bantu dengar digunakan dalam kehidupan sehari-hari, bukan hanya saat percakapan tertentu.</p>
  <p>Pilihan 5 salah karena menaikkan volume di tempat bising juga memperbesar suara bising. Dalam kondisi bising, volume sering perlu diturunkan atau pindah ke tempat tenang.</p>
</section>`],
  ['2016-040', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Pengguna dan keluarga dapat melihat catatan介護.</strong></p>
  <p>介護記録 wajib dapat dibuka kepada pengguna dan keluarga jika ada permintaan yang sesuai.</p>
  <p>Karena itu, catatan harus disimpan dengan baik dan ditulis secara objektif.</p>
  <p>Pilihan 1 salah karena catatan tidak boleh berpusat pada opini介護福祉職. Catatan harus mudah dipahami oleh tim dan berdasarkan fakta.</p>
  <p>Pilihan 2 salah karena catatan介護 juga dapat digunakan untuk tujuan penelitian dan pengembangan介護福祉 dengan aturan yang tepat.</p>
  <p>Pilihan 3 kurang tepat karena catatan terutama berupa alat komunikasi verbal atau tertulis, meskipun dapat mendukung komunikasi tim secara luas.</p>
  <p>Pilihan 5 salah karena介護保険法 tidak menyeragamkan satu format catatan untuk semua tempat.</p>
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
console.log(`Updated ${updated} explanations for 2016 batch 031-040.`);
